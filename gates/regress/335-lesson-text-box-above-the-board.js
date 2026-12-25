'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; nothing here reads an engine number -
// what is read is the lesson screen's rows, its text box, its board and its foot.
// gates/regress/335-lesson-text-box-above-the-board.js - THE UPRIGHT LESSON, TOP TO BOTTOM: THE TOP ROW (CLOSE AND THE NAME), THE LESSON N OF M
// ROW, THE TEXT BOX AT SIX LINES, THE BOARD, THE MOVES LINE, THE ROOM LEFT OVER, THE ICON ROW. TC-R555q1a..i.
//
// WHY [#555 B2; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18; his q1 final answer, run-answers
// build__1796689671409-q1-answer-final-tue-8-dec, Desk question 149 A, 6:55pm EST Tue 8 Dec 2026]: 'the top row as on main (Close and the
// lesson's name); the Lesson N of M row (previous, the count over the group, next) as its own row under it; the lesson's text box at six lines
// of today's type (131 points at kunal761, where today it is 75 points and 3 lines); the board right under the text box (its top goes from 48 to
// about 229 at kunal761); the moves line under the board; then any height left over, empty (70 points at kunal761); then the icon row at the
// foot. Where the screen is too short for six lines, the text box takes what is left, never less than today's three. Undo the q17 merge ...;
// sideways goes back to how main has it.' The fix: chess.jsx _lessonTop (main's), _lessonCountRow (put back as its own row), the note box drawn
// above the board on an upright phone, and the noteL effect (six lines where the room allows, never under three, never at the board's width).
// WHAT IT READS: the bundle under test at kunal761 (his phone), 390x844, 375x679 (kunal) and 320x568 (se), in the Italian Game (the first
// opening: Lesson 1 of M, the previous lesson switched off) at demo-m0, demo-end, practice-m0 and practice-complete; and sideways at 761x375.
//  TC-R555q1a the top row (lesson-top) holds Close and the lesson's name and NO previous or next lesson button; its top within 4 of the page top;
//  TC-R555q1b the Lesson N of M row (lesson-count-row) is its own row right under the top row (its top within 2 of the top row's bottom), 44
//             tall, reads 'Lesson 1 of N' over the group word 'Openings', its previous lesson switched off and its next lesson on;
//  TC-R555q1c the text box (lesson-note) is under the Lesson row and above the board: its top within 6 of the row's bottom, its bottom within 4
//             of the board's top;
//  TC-R555q1d [since LS13: the note BUBBLE, which can show six whole lines before it scrolls - its height cap less its padding - see READ]
//             the text box holds SIX lines (its scroll window's height is six of its line heights, to 1px) at kunal761 and 390x844, and never
//             fewer than THREE anywhere; at 320x568 it is three (the screen is too short for more);
//  TC-R555q1e the board: at kunal761 and 390x844 and 375x679 it is the screen's width (to 1px), at kunal761 its top is between 222 and 236
//             (his 'about 229'); at 320x568 at least 300 wide (the three-line box costs it 9: 310.88, was 320);
//  TC-R555q1f the moves line is right under the board (its top within 4 of the board's bottom), the icon row (lesson-footer) ends at the
//             screen's foot, the room between them is not negative, and at kunal761 it is at least 50 (his 'about 70');
//  TC-R555q1g nothing is over the screen and nothing scrolls sideways;
//  TC-R555q1h the board, the text box and the rows do not move between the four states (each top and the board's width to 0.5px);
//  TC-R555q1i sideways (761x375) the top row and the Lesson row right of the board (LS12, take 3; was 'none, as main'), the board the screen's height; zero app errors at every geometry.
// RE-KEYED [#555 B2 wrap-up, seat B2; his rule of 9 Dec, run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec,
// "The board size should always be maximized", built at 6a0b9ce6 (q14's option B, lessonCountFold = vp.h < 700)]: UNDER 700 TALL (320x568 se and
// 375x679 kunal) the Lesson N of M row is the More sheet's first row, not a row in the column, so the board is the screen's width. This gate
// predated that and went red at se on the shipped tree (13 of 31: q1b no row on screen, q1c measured against the missing row, q1d 4.02 lines
// against three, q1h the row's top null). There, now: q1b - no Lesson row on screen, and the More sheet ("More for this lesson") carries it as
// its own 44 row reading 'Lesson 1 of N Openings', previous off, next on; q1c - the box right under the TOP row (within 6) and on the board;
// q1d - the lines pinned per geometry to what the shipped layout gives (WANT_L: six at kunal761, 390x844 and 375x679, four at 320x568, measured
// 4.02 on 2d9ac21f: box 48..142.1); q1e - at 320x568 the board is the screen's width (320, top 144.1), no longer 'at least 300'; q1h - the row
// stays off screen in every state. 700 and over (kunal761, 390x844) is unchanged.
// KNOW ITS LIMIT: headless Chromium with ct_safe's numbers at kunal761 (they pad nothing); one lesson (the Italian Game) - a group's last
// lesson (next switched off) is not driven; the type is this container's fonts, not his phone's.
// CONTROL-RECORD: 62d084e5 2026-12-09 total=69 red=34 scope=env:CT_G997_GEOS=kunal761,se how=(run at 18640564) #555 B2: THE TREE BEFORE (the head before q1, 048f2296's chess.jsx, trial 6c20eb607dd4: q17's merged top row, the note box under the board) - TC-R555q1a (prev and next in the top row), q1b (no Lesson row), q1c (the box at 458..533 under the board) in every state at both phones, q1d (2.98 lines, six wanted) and q1e (board top 48) at kunal761, q1h at kunal761; q1f, q1g, q1i and the error lines green. The fix (trial b0d2c35a2c44) 135/0 at its four phones and sideways
// CONTROL-RECORD: a1c2cf89 2026-12-11 total=69 red=28 scope=trial:892e31614b20 how=#555 B2 wrap-up, the under-700 re-key, CT_G997_GEOS=se,kunal: THE TREE BEFORE THE BOARD-MAX FOLD (e96a3dde's chess.jsx, 6a0b9ce6's parent: the Lesson row wrongly back in the column under 700 tall) - TC-R555q1b (row on screen at 46, none in the More sheet), q1c (box 92..167 / 92..205.3 under the row), q1d (2.98 lines at se, 5.02 at kunal) in all four states at both, q1e (310.9 at 169) at se; the head (trial ca58a996cb93) 69/0 there, 135/0 at its four phones and sideways
// CONTROL-RECORD: 318cae6f 2026-12-21 total=135 red=16 scope=trial:af5efc5dcbf0 how=batch 18 B4, the LS13 follow-up re-key of TC-R555q1d to the note bubble: ee0357ef's chess.jsx with the close fix and the bubble's room cut by 40 (lnBubRoom from br.height-7-2-40) - TC-R555q1d red in all 16 states (4.05 lines against six at kunal761, 390x844 and 375x679; 2.05 against four at 320x568), every other line green; the fix (trial f61426f2b937) 135/0
// CONTROL-RECORD: 31c983eb 2026-12-22 total=135 red=16 scope=trial:8ebfbf139afe how=batch 18 B3 LY21, THE TREE BEFORE (3ec8dbf9's chess.jsx: lessons under 700 tall keep the Lesson row in More) on the re-keyed gate (fold under 600, four lines at 375x679, the row's words allowed): TC-R555q1b, c, d and f red at 375x679 in all four states (no Lesson row in the column, the moves line under the board, 6.16 lines); the LY21 tree (trial 05e32227a583) 135/0
// CONTROL-RECORD: 1a285998 2026-12-23 total=69 red=8 scope=env:CT_G997_GEOS=kunal761,se,trial:32bdcdfefcff how=batch 18 B8, LY21's audit gap 1 (the upright count box is a button with the small arrow), the re-key of TC-R555q1b to the count's arrow: THE TREE BEFORE (b6eb08c4's chess.jsx) - TC-R555q1b red in demo-m0, demo-end, practice-m0 and practice-complete at kunal761 (the row reads 'Previous Lesson 1 of 92 Openings Next', no arrow) and in the same four states at se (the More sheet's row reads 'Lesson 1 of 92 Openings'); 61/8.
// CONTROL-RECORD: 18fa806c 2026-12-23 total=36 red=12 scope=env:CT_G997_GEOS=kunal,trial:edf09b74e178 how=batch 18 B8, THE NOTE LOSES A LINE (8b4d97b7's chess.jsx, b36d59a1's spacer in it): at 375x679 TC-R555q1c (38.5 empty between the top row and the note's room) and TC-R555q1d (3.16 lines, four wanted) red in all four states, and TC-R555q1b four times (the count's arrow that tree does not have); 24/12. The same on b6eb08c4's chess.jsx (trial 32bdcdfefcff)
const L=require('../lib');const LS=require('../drive/lesson');
const GEOS=(process.env.CT_G997_GEOS||'kunal761,390,kunal,se').split(',');
const STATES=['demo-m0','demo-end','practice-m0','practice-complete'];
const WANT_L={kunal761:6,'390':6,kunal:5/* RE-KEYED batch 18, the last round of #557: LS34 lets the bubble grow up to 4 under the top row, one line more here (5.03) */,se:4};   /* RE-KEYED batch 18 LY21 (his Desk 230 A, 'the text box gives the room', and Desk 244 B, C2 from about 600 tall): at 375x679 the lesson is C2 now - the moves line above the board and the Lesson row under the icon row - so the bubble holds four lines (4.16 on trial 49aa72c0c5fe), not six; the board stays 375 wide */   /* the text box's lines per geometry on the shipped layout (see RE-KEYED above): six where the room allows, four at 320x568 */
const READ=()=>{const r=s=>{const e=document.querySelector(s);if(!e)return null;const q=e.getBoundingClientRect();return {top:q.top,bottom:q.bottom,h:q.height,w:q.width};};
  const top=document.querySelector('[data-ct="lesson-top"]'),cr=document.querySelector('[data-ct="lesson-count-row"]');
  /* RE-KEYED [batch 18 B4, the LS13 follow-up; jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: since LS13 the note the user
     sees is RV39's white bubble in the room (lesson-bubble), and the box's old scroller is a hidden measuring copy (aria-hidden, visibility
     hidden) - '[data-ct="lesson-note"] .scroll' then found the bubble's own content-sized text (1.00 / 3.00 / 3.11 / 4.00 lines, 15 red on
     11048cf2 and after). The same meaning, on what is drawn: the lines of the note's type the BUBBLE can show before it scrolls - its height
     cap (the room it may grow into) less its own top and bottom padding, in its text's line height. Its move header is a line of the note
     (the move was the first words of the text box's note before LS13), so it is counted inside the six. */
  const bub=document.querySelector('[data-ct="lesson-bubble"]'),btx=bub&&bub.querySelector('[data-ct="lesson-bubble-txt"]');
  const lh=btx?parseFloat(getComputedStyle(btx).lineHeight):null;
  let win=null;if(bub){const cs=getComputedStyle(bub);const mh=parseFloat(cs.maxHeight);if(isFinite(mh))win=mh-parseFloat(cs.paddingTop||0)-parseFloat(cs.paddingBottom||0);}
  const de=document.scrollingElement||document.documentElement;const root=document.getElementById('root');
  return {top:r('[data-ct="lesson-top"]'),topClose:!!(top&&top.querySelector('[data-ct="lesson-close"]')),topName:!!(top&&top.querySelector('[data-ct="lesson-name"]')),
    topNav:!!(top&&top.querySelector('[data-ct="lesson-prev-lesson"],[data-ct="lesson-next-lesson"]')),
    count:r('[data-ct="lesson-count-row"]'),countTxt:cr?cr.innerText.replace(/\s+/g,' ').trim():null,
    prevOff:cr?!!(cr.querySelector('[data-ct="lesson-prev-lesson"]')||{}).disabled:null,nextOn:cr?(cr.querySelector('[data-ct="lesson-next-lesson"]')||{disabled:true}).disabled===false:null,
    note:r('[data-ct="lesson-note"]'),win,lh,line:r('[data-ct="lesson-moves-line"]'),foot:r('[data-ct="lesson-footer"]'),icon:r('[data-ct="lesson-icon-row"]'),flow:!!document.querySelector('[data-ct="lesson-footer"][data-flow="1"]'),
    sideways:Math.max(de.scrollWidth-de.clientWidth,root?root.scrollWidth-root.clientWidth:0)};};
const f1=(x)=>x==null?'none':Math.round(x*10)/10;
L.run(async()=>{
  for(const gn of GEOS){const seen={};
    for(const st of STATES){const T=gn+' '+st+': ';let err=null,R=null,bd=null,m=null;const b=await L.launch({geo:gn,name:'g997-'+gn+'-'+st,store:{ct_pool:'3'}});
      try{await b.open();await LS.states[st](b);await b.settle(1200);R=await b.page.evaluate(READ);bd=await b.board();m=await b.metrics();}catch(e){err=String(e.message||e).slice(0,200);}
      const vw=m?m.vw:null,vh=m?m.vh:null;
      L.say(!err&&!!R&&!!R.top&&R.topClose&&R.topName&&!R.topNav&&R.top.top<=4,T+'TC-R555q1a the top row holds Close and the name and no previous or next lesson (top '+f1(R&&R.top&&R.top.top)+', nav in it '+(R&&R.topNav)+')',err);
      const fold=vh!=null&&vh<600;   /* RE-KEYED batch 18 LY21 (Desk 244 B): the Lesson row is in the More sheet under 600 tall only (was 700) */
      /* batch 18 LS14 RE-KEY (jobs/upright-lesson-buttons-and-the-lesson-row-sit-right-under-the-board-with-the-moves-line-above-2026-12-20, his
         picture C2): at 700 tall and up the Lesson row is the row 6 under the icon row, under the board (Puzzles' place); the text box (the
         bubble's room) sits between the top row and the moves line, which is right ABOVE the board; the foot starts at the board's bottom. The
         'room' between the moves line and the icon row (his 'about 70') is the empty gap C2 removes. Under 700 tall every line is as before. */
      if(!fold)L.say(!!R&&!!R.count&&!!R.icon&&Math.abs(R.count.top-(R.icon.bottom+6))<=1&&Math.abs(R.count.h-44)<=0.5&&/^(Previous )?Lesson 1 of \d+\u25be Openings( Next)?$/.test(R.countTxt||'') /* RE-KEYED batch 18 LY21 (his Desk 229 A): the ends carry the words Previous and Next where they fit */ /* RE-KEYED batch 18 #557 B8 (LY21's gap, the app audit of 23 Dec 2026; his picture C2): the count is a button with the small arrow; WAS no arrow */&&R.prevOff===true&&R.nextOn===true,
        T+'TC-R555q1b the Lesson row is its own 44 row 6 under the icon row (at '+f1(R&&R.count&&R.count.top)+' against '+f1(R&&R.icon&&R.icon.bottom)+'), reads "'+(R&&R.countTxt)+'", previous off '+(R&&R.prevOff)+', next on '+(R&&R.nextOn));
      else{let S=null,serr=null;if(R&&R.count===null){try{const fc=b.page.locator('[data-ct="lesson-finish-close"]');if(await fc.count()){await fc.first().click({timeout:3000});await b.settle(400);}   /* at practice-complete the finish card is over the foot: closed first, as he would, to reach More */
          await b.page.click('button[aria-label="More for this lesson"]',{timeout:3000});await b.settle(600);S=await b.page.evaluate(READ);}catch(e){serr=String(e.message||e).slice(0,160);}}
        L.say(!!R&&R.count===null&&!!S&&!!S.count&&Math.abs(S.count.h-44)<=0.5&&/^Lesson 1 of \d+\u25be Openings$/.test(S.countTxt||'') /* RE-KEYED batch 18 #557 B8 (LY21's gap): the More sheet's count is the same button with the small arrow; WAS no arrow */&&S.prevOff===true&&S.nextOn===true,
          T+'TC-R555q1b under 700 tall the Lesson row is not in the column (on screen: '+(R&&R.count?'at '+f1(R.count.top):'none')+') and is the More sheet\'s own 44 row ('+f1(S&&S.count&&S.count.h)+'), reads "'+(S&&S.countTxt)+'", previous off '+(S&&S.prevOff)+', next on '+(S&&S.nextOn),serr);}
      const _above=fold?(R&&R.top):(R&&R.top);const _below=fold?(bd&&bd.y):(R&&R.line&&R.line.top);
      L.say(!!R&&!!R.note&&!!_above&&!!bd&&_below!=null&&R.note.top>=_above.bottom-0.5&&R.note.top-_above.bottom<=(fold?6:6+19.2) /* LS14: the spacer that brings the board to 226 sits above the room, under a line's height */&&Math.abs(_below-R.note.bottom)<=4,
        T+'TC-R555q1c the text box sits between the '+(fold?'top row (the Lesson row is in the More sheet)':'top row')+' and the '+(fold?'board':'moves line above the board')+' (box '+f1(R&&R.note&&R.note.top)+'..'+f1(R&&R.note&&R.note.bottom)+', above it '+f1(_above&&_above.bottom)+', board top '+f1(bd&&bd.y)+')');
      const lines=R&&R.win&&R.lh?R.win/R.lh:null;const wantL=WANT_L[gn]||null;
      L.say(lines!=null&&lines>=3-0.05&&(!wantL||Math.floor(lines+0.01)===wantL) /* RE-KEYED (LS13 follow-up): whole lines the bubble holds - wantL and not wantL+1 (the old box: its window within 1px of wantL lines) */,
        T+'TC-R555q1d the note bubble holds '+(lines==null?'?':lines.toFixed(2))+' lines before it scrolls'+(wantL?' ('+wantL+' wanted'+(gn==='se'?': under 700 tall the Lesson row is in the More sheet, so the box keeps four':'')+')':' (three or more)'));
      const full=!!bd&&vw!=null&&Math.abs(bd.w-vw)<=1;
      L.say(!!bd&&full&&(gn!=='kunal761'||(bd.y>=222&&bd.y<=236)),T+'TC-R555q1e the board '+(bd?f1(bd.w)+' wide at '+f1(bd.y):'none')+' (the screen\'s width'+(gn==='kunal761'?', top 222..236':'')+')');
      const room=R&&R.line&&R.foot?R.foot.top-R.line.bottom:null;
      if(!fold)L.say(!!R&&!!R.line&&!!bd&&!!R.foot&&R.flow&&R.line.bottom<=bd.y+0.5&&bd.y-R.line.bottom<=4&&Math.abs(R.foot.top-(bd.y+bd.h))<=1&&R.foot.bottom<=vh+0.5,
        T+'TC-R555q1f the moves line right above the board ('+f1(R&&R.line&&R.line.top)+'..'+f1(R&&R.line&&R.line.bottom)+', board top '+f1(bd&&bd.y)+'), the foot in the column from the board\'s bottom ('+f1(R&&R.foot&&R.foot.top)+' against '+f1(bd&&bd.y+bd.h)+') to '+f1(R&&R.foot&&R.foot.bottom)+' of '+vh);
      else L.say(!!R&&!!R.line&&!!bd&&!!R.foot&&Math.abs(R.line.top-(bd.y+bd.h))<=4&&Math.abs(R.foot.bottom-vh)<=1&&room>=-0.5&&(gn!=='kunal761'||room>=50),
        T+'TC-R555q1f the moves line under the board (at '+f1(R&&R.line&&R.line.top)+', board ends '+f1(bd&&bd.y+bd.h)+'), the icon row at the foot (ends '+f1(R&&R.foot&&R.foot.bottom)+' of '+vh+'), room between '+f1(room));
      L.say(!!m&&m.over.over<=0.5&&!!R&&R.sideways<=0,T+'TC-R555q1g nothing over the screen ('+(m&&m.over.over)+') and nothing scrolls sideways ('+(R&&R.sideways)+')');
      if(R&&bd)seen[st]={board:bd.y,bw:bd.w,note:R.note&&R.note.top,nh:R.note&&R.note.h,count:R.count&&R.count.top};
      L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
      await b.close();}
    const vals=Object.values(seen);const same=(k)=>vals.length===STATES.length&&vals.every(v=>(k==='count'&&v[k]===null&&vals[0][k]===null)||(v[k]!=null&&vals[0][k]!=null&&Math.abs(v[k]-vals[0][k])<=0.5));   /* count null in every state: the Lesson row is in the More sheet (under 700 tall) */
    L.say(same('board')&&same('bw')&&same('note')&&same('nh')&&same('count'),gn+': TC-R555q1h the board, the text box and the Lesson row do not move between '+STATES.join(', ')+' '+JSON.stringify(seen));
  }
  {const gn='w761h375';const b=await L.launch({geo:gn,name:'g997-'+gn,store:{ct_pool:'3'}});let R=null,bd=null,m=null,err=null;
    let LX=null;try{await b.open();await LS.states['demo-end'](b);await b.settle(1200);R=await b.page.evaluate(READ);bd=await b.board();m=await b.metrics();
      LX=await b.page.evaluate(()=>{const l=s=>{const e=document.querySelector(s);return e?Math.round(e.getBoundingClientRect().left*10)/10:null;};return {top:l('[data-ct="lesson-top"]'),count:l('[data-ct="lesson-count-row"]')};});}catch(e){err=String(e.message||e).slice(0,200);}
    /* RE-KEYED [#557 LS12, batch 18 B6; jobs/sideways-lessons-take-3-...-2026-12-20, his 'Yes, take 3' on picture 5c]: sideways the lesson HAS a top row (the back
       chevron, the name, the menu) heading the right column and a Lesson row (Previous, Lesson N of M, Next) in the foot under it - both to the board's right,
       so the board keeps the screen's height. It read 'no Lesson row and no top row, as on main' (#555 q1), which take 3 replaces. */
    const bR=bd?bd.x+bd.w:null;
    L.say(!err&&!!R&&!!R.count&&!!R.top&&!!LX&&LX.top!=null&&LX.count!=null&&bR!=null&&LX.top>=bR-0.5&&LX.count>=bR-0.5&&!!bd&&Math.abs(bd.h-m.vh)<=1,gn+' demo-end: TC-R555q1i sideways the top row and the Lesson row sit right of the board (left '+(LX&&LX.top)+' and '+(LX&&LX.count)+' against its right '+(bR!=null?f1(bR):'none')+'; take 3), and the board is the screen\'s height ('+(bd?f1(bd.h):'none')+' of '+(m&&m.vh)+')',err||LX);
    L.say(b.errs.length===0,gn+': TC-R555q1i zero app errors',b.errs.slice(0,3));
    await b.close();}
},'335-lesson-text-box-above-the-board');
