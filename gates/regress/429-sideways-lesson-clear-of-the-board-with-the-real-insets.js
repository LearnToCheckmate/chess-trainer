'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; a lesson's board, rows and sheets use no engine number here.
// gates/regress/429-sideways-lesson-clear-of-the-board-with-the-real-insets.js - A PHONE HELD SIDEWAYS WITH ITS REAL SAFE-AREA INSETS: THE LESSON'S
// FOOT STARTS RIGHT OF THE BOARD, THE COLUMN AND ITS ROWS FIT ABOVE AND INSIDE IT, AND EVERY SHEET OPENS OVER IT; AND THE COUNT'S LABEL
// ('Lesson N of M') LIES INSIDE ITS OWN BUTTON AT EVERY SIDEWAYS SIZE. TC-LS12j..v.
//
// WHY [#557 batch 18 B5; jobs/sideways-lessons-take-3-the-footer-under-the-right-column-the-note-in-the-bubble-and-the-lesson-row-2026-12-20,
// field auditGap_2026_12_23 - the orchestrator's app audit of Wed 23 Dec 2026, docs/run-answers-2 v95 items 1 and 2]. LS12 was merged with gate
// 398 green, and on his phone held sideways (812x375, insets top 0, bottom 21, left 47, right 47) the foot still covered the board: the board ran
// x 50..425 and [data-ct="lesson-footer"] began at x 393, 32 points across and 123 down; a tap on h1 landed on the foot (as Black: a8). And the
// More sheet opened UNDER the foot: its Flip board row had 405 of its points covered. RE-MEASURED before the fix on a trial of b6eb08c4
// (7988c501ed7a) with this gate's own launches: exactly those numbers, in the demo, at its end, in practice and at Complete!.
// WHY GATE 398 DID NOT SEE IT, SO THIS GATE DOES NOT REPEAT IT: every one of gate 398's sideways cells was a bare GEOS key (no realInsets), so
// env(safe-area-inset-left) was 0 and the board began at x 3. The foot is position:fixed with a left edge worked out as a number that never
// counted that inset, while the board sits inside the root's padding, which does - with the inset 0 the two agree, with 47 they are 47 apart.
// The comparison was sound and only ever ran where the defect cannot show (its header said so under NOT COVERED).
//
// GEOMETRY, AND WHICH CELLS ARE BARE: sideways only; the insets are L.launch's realInsets '<top>,<bottom>,<left>,<right>' (Chromium itself
// reports env(safe-area-inset-*), so the page pads as on the phone). EVERY CELL THAT STANDS FOR A PHONE WITH A NOTCH RUNS WITH THEM:
//   812x375+0,21,47,47   his phone held sideways (iPhone 15 Pro Max at Larger Text; the X, XS, 11 Pro and the minis are this size too)
//   844x390+0,21,47,47   the iPhone 12, 13 and 14 held sideways
//   761x375+0,21,47,47   the gate library's 'his page turned' column with the same insets: no phone is this size, and it is here because
//                        it is the one named size where the old arithmetic said the foot had 365 (seven icons) and the real foot has 318
//                        (five): the cell that shows the icon row follows the foot's MEASURED width (TC-LS12n)
// BARE, AND WHY:
//   761x375              the size LS12's pictures and gate 398 were measured at, kept so this gate reads the same screen with and without
//   667x375              an iPhone 6, 7, 8 or SE held sideways: no notch and no home bar, iOS reports 0 on every side
//   568x320              an iPhone 5 or first SE held sideways: the same, 0 on every side
// AND ONE CELL THAT IS NO DEVICE: 1280x600+0,0,47,0 - a window with spare width and an inset on ONE side only. The foot's left edge is the
// greater of two places (chess.jsx _lessonFoot): the board hard against the root's padding, and the group centred in a wider window, which
// moves by half the difference of the side insets. Every phone above takes the first; this cell is the only one that takes the second with
// an inset in it, so a wrong sign there has a line that reddens (the demo's first move only).
//
// HOW: ONE launch per cell, walked the way a player does - Discover, Openings, the Italian Game, Got it, the demo paused and stepped to its
// first move (demo-m1); stepped to its end (demo-end); Now I'll try it (practice-m0); the five moves played to Complete! (practice-end). In
// each of the four states the board is read as White and, after Flip board, as Black. At the demo's end the three sheets a player can open
// over a sideways lesson are each opened and read: More (the three dots), the lesson list (a tap on Lesson N of M) and the menu; More again
// in practice, where it carries other rows. Lines are prefixed with the cell and the state.
//  TC-LS12j PRECONDITION / DENOMINATOR per state: the lesson is up sideways - a board of 64 squares, the foot with data-side, the column - and
//            both sides were read (the flip took: the corner square reads h1 as White and a8 as Black).
//  TC-LS12k  nothing over the board, per state and per side: the foot's box starts at or right of the board's right edge and the two boxes do
//            not cross; so do the column, its top row and its More below chip; and the element under the centre of h1 and of h2 (a8 and a7
//            as Black) is THAT SQUARE - the square or something inside it, never the board's container (CLAUDE.md, 'an overlay rendered
//            inside the thing it covers') - and the same holds for every one of the 64, each named when it does not.
//  TC-LS12l  the column gives up the bottom inset: it ends at or above the foot's top, and its More below chip, when one is drawn, sits
//            between the two and is the element under its own centre (with the 21 inset the foot is 21 taller; the chip sat under it).
//            Its denominator is a line of its own per cell: the chip was drawn in at least one state.
//  TC-LS12m  the rows fit at the insets: every button of the icon row and of the lesson row is 44 tall and at least 44 wide, inside the foot's
//            box, the element under its own centre, clear of the others, and ends at or above the bottom inset (the home bar's band); the
//            lesson row is under the icon row; the foot ends at the window's foot and inside its right edge. The line gives the last
//            button's box: on his phone it lay inside the right inset band, as his picture 5c drew it, until batch 18 LY30 (his 263 B) took every
//            button out of both side strips: gate 466 holds that, for whichever side has a strip.
//  TC-LS12n  the icon row follows the foot's MEASURED width: 360 or more of foot - the demo's seven [Back a move, Now I'll try it, Play or
//            pause, Analyze this line, More for this lesson, Flip board, Forward a move]; from 310 - six, with Analyze this line in the More
//            sheet [RE-KEYED batch 18 LY30, his 263 B; it went from seven straight to five]; under 310 - five, with Flip board there too; practice [Hints, Try again, Analyze this line, More for this lesson, Flip board]
//            at every width; and once practice is over [RE-KEYED #557 B5, LS22, jobs/one-set-of-move-buttons-in-lessons-2026-12-23: the row steps the
//            run too] Back a move, Hints, Next lesson, Analyze this line, More for this lesson, Flip board, Forward a move from 360 of foot, without
//            Analyze from 310 and without Flip under it, as the demo's; the words Previous and Next are drawn on the same line, from 360 of foot. [RE-KEYED by the label fix below: the words were
//            drawn from 330, where Previous had no room for its own arrow - at 720x360 the 22 arrow was squeezed to 6. No cell of the walk has a
//            foot between 330 and 360, so no verdict of this line changed; block 2 reads 720x360, whose foot is 339.]
//  TC-LS12o  the More sheet is over the foot: each of its rows - every button in it, named in the line - is the element under its own centre
//            and under a point 6 in from its right end. A row in view when the sheet opens is read where it lies; a row under the fold is
//            brought just into view first (the least scroll that shows it, which leaves it at the sheet's foot - the band the foot covered).
//            The Flip board row is named apart, because it is the row the audit found covered.
//            AND EVERY ROW CAN BE REACHED BY A FINGER [the lead's note of 23 Dec, from LY29's picture of the tree before]: the sheet itself is
//            the thing that scrolls (overflow auto - a script can scroll a box a finger cannot), each row brought into view lies whole between the
//            sheet's header and its foot, and the sheet shows more of its rows at once than one that ended above the foot could (the foot's top is
//            all such a sheet would have), unless it has nothing to scroll.
//  TC-LS12p  the lesson list (Lesson N of M): the same for every lesson row in it and its close button.
//  TC-LS12v  the More sheet (in the demo and in practice) and the lesson list close where he can see it: each carries its own Close, 44 by 44, that
//            is on screen and the element under its own centre as the sheet opens AND with the sheet scrolled to its end, its header then standing
//            at the sheet's very top (a strip above it, the sheet's own padding, let the rows show over the header as they went by); a tap closes the
//            sheet, the three dots take their own tap again and the board is where it was. (Over the foot, the dots that opened the More sheet are
//            under it; the list opens scrolled to the lesson on the board, so a Close that scrolls away is not there to see.)
//  TC-LS12q  the menu: the same for every button in the menu sheet.
//  TC-LS12r  the board does not move: at every reading of the walk it is the rectangle the tree before measured (b6eb08c4, trial 7988c501ed7a).
//  and zero app errors.
//
// BLOCK 2, THE COUNT'S LABEL [#557 batch 18 B5, 23 Dec; found by this seat's own label probe while the audit's gap was being closed, on the same
// merged job]. In the sideways lesson's second row the count's box was the row's 1.35 share less its neighbours' padding: 89 wide at 667x375 and
// 568x320, with 128 of 'Lesson 1 of 92' (138 of 'Lesson 92 of 92') in it - so the words lay 13 to 18 over Previous and over Next; on his phone
// 'Lesson 92 of 92' stood 4.6 out of its box at each end; and 'Gambits & Traps', the line under it, was cut with an ellipsis wherever the foot is
// under 340. RE-MEASURED before the fix on trial b480d07df6e4: 29 of 36 readings outside the box, 19 of 36 over a neighbour, 5 of 9 cut.
// HOW: ONE launch; the window and the insets are changed in place (setViewportSize; Chromium's own setSafeAreaInsetsOverride), each reading taken
// when two in a row agree. Four lessons - the first of Openings, and the last of Openings, of Gambits & Traps and of Endgames, reached as a
// player does (the count's tap, the list's last row) - each at every cell of the walk and at two more phones with no notch, held sideways:
//   720x360, 640x360     small Android phones; the first is the one named size whose foot (339) is between the old words line (330) and 360
//  TC-LS12s  the label: it reads 'Lesson N of M' with its arrow, the numbers of the lesson that was opened; its ink (a Range over its text, not the
//            box) keeps at least 3.5 from each end of its own button (the box's own 4 of padding, less the half point the app allows), and is clear of
//            Previous and of Next; the element under its first and last letters is its own button; it is 13.5 or more (his smallest text is 12: at
//            these sizes it never needs the steps under 13.5); and it is no smaller than it has to be - one step larger would not fit.
//  TC-LS12t  every other word in the row is whole: the group's name is the group's own and is not cut; Previous and Next are drawn with their words
//            from 360 of foot and as arrows alone under it; each one's ink is inside its own button and its arrow is not squeezed (as wide as it is
//            tall, 19 or more: on the tree before it was 15 by 22 beside 'Previous' on his phone, and 6 by 22 at 720x360); no text under 12;
//            the three boxes are 44 tall and at least 44 wide, and stand as picture 5c draws them from 360 (102, 144 and 101 wide: the count 1.42 of
//            Previous, and Next the width of Previous), and under 360 with the arrows in the icon row's first and last columns.
//  TC-LS12u  nothing moves: at each cell the board, the icon row and the lesson row are the same rectangles for all four lessons, the board and
//            the rows' tops are the tree before's (trial b480d07df6e4), and lesson 1's three boxes are where the walk's fresh launch measured
//            them (so changing the window in place reads what a launch at that size reads).
//  The walk reads TC-LS12s for lesson 1 as well, on its fresh launch, in each of its states (one line per cell).
// THE SHEET ROWS ARE FOUND BY WHAT THIS BUILD DID NOT ADD (#432's rule): the More sheet through its Flip board row (data-ct lesson-more-flip,
// there since #554), the list through lesson-pick (LS12) and the menu through menu-sheet (#373); the fix adds no hook.
// KNOW ITS LIMIT, SAID PLAINLY: rects and elementFromPoint in headless Chromium - a real phone's rounded corners and its Dynamic Island are
// not drawn here; what is in or out of the side strips is gate 466's (LY30); one lesson
// (the Italian Game, played as White), four states of it; the note's bubble is gate 398's (TC-LS12d/e) and is not re-read; upright is not
// read (nothing in the fix is reached there: gate 398 TC-LS12i, gates 387 and 409 hold it).
// CT_G429_CELLS narrows a run to some cells, separated by ';' (the insets carry commas), e.g. 'w812h375+0,21,47,47;w568h320', and
// CT_G429_BLOCK=walk or label runs one of the two blocks - a subset is never the whole gate.
// CONTROLS: gates/pairs/jobs/sideways-lessons-take-3-the-footer-under-the-right-column-the-note-in-the-bubble-and-the-lesson-row-2026-12-20--the-audit-gap-of-23-dec.json
// (breaks foot-left-ignores-the-inset, more-sheet-under-the-foot, column-keeps-the-bottom-inset, foot-width-worked-out and, for the two lines the
// tree before cannot redden because the lesson list and the menu were never under the foot, list-and-menu-under-the-foot; and, for the sheet's
// own Close, more-sheet-close-scrolls-away), its sister
// ...--the-count-label-of-23-dec.json for block 2 (breaks label-over-its-neighbours, never-steps-down and stays-small-when-the-foot-grows),
// and the trees before:
// CONTROL-RECORD: bff5f9d5 2026-12-23 total=195 red=53 scope=trial:7988c501ed7a how=#557 B5, THE TREE BEFORE (b6eb08c4's chess.jsx; this gate as at bff5f9d5, whose L.say lines are today's): TC-LS12k red at 812x375, 844x390 and 761x375 with the insets in all four states and on both sides (the foot 32 across and 123 down over the board; h1, h2 and h3 - a8, a7 and a6 as Black - under it) and at 1280x600 with a left inset only (8.5 over); TC-LS12l red at those three inset cells in all four states (the More below chip 250..270 under a foot whose top is 252); TC-LS12o red at all six full cells at the demo's end and in practice, the bare cells too (the sheet z 470 under the foot's 471: Flip board's right end, and on his phone its centre, under the foot's buttons) - 50 reds; the other 3 are TC-LS12r at the three cells whose board pin was read from this very run and written after it; j, m, n, p, q and every zero-errors line green there. The fixed tree (trial ef17ff7d63df, this gate at b195f12c): 195 pass, 0 fail
// CONTROL-RECORD: 591676d8 2026-12-23 total=84 red=67 scope=trial:b480d07df6e4 how=#557 B5, THE TREE BEFORE THE LABEL FIX (bd1d2925's chess.jsx: the audit's gap closed and LY21's upright step-down merged, the sideways row as it was), CT_G429_BLOCK=label: TC-LS12s red in 31 of 36 (every lesson at every phone size but 'Lesson 1 of 92' at 844x390: over Previous and Next by 3.8 to 18.7 in 19 of them, all with a foot under 340; outside its box or on its edge in the rest), TC-LS12t red in 36 of 36 (the row's old shares everywhere; 'Gambits & Traps' cut at the five sizes with a foot under 340; the arrow beside Previous 15.3 by 22 on his phone and 6.4 by 22 at 720x360), TC-LS12u green at all nine (the board and the rows were where they are); the fixed tree (trial 1dfc21a310e6) 84 pass, 0 fail
// CONTROL-RECORD: a8584e54 2026-12-23 total=115 red=18 scope=trial:f9b07766f676 how=#557 B5, pairs break foot-left-ignores-the-inset, the foot's left edge never counts the left inset, the tree before the audit's gap: TC-LS12k red in all four states and on both sides at the two phone cells with insets and at 1280x600; CT_G429_BLOCK=walk at 812x375 and 761x375 with the insets, 568x320 and 1280x600 with a left inset (the real tree, trial afc69474d3d3, 115/0)
// CONTROL-RECORD: a8584e54 2026-12-23 total=115 red=6 scope=trial:268043720616 how=#557 B5, pairs break more-sheet-under-the-foot, the More sheet stacked under the foot again, the tree before the audit's gap: TC-LS12o red in the demo and in practice at the three phone cells; CT_G429_BLOCK=walk at 812x375 and 761x375 with the insets, 568x320 and 1280x600 with a left inset (the real tree, trial afc69474d3d3, 115/0)
// CONTROL-RECORD: a8584e54 2026-12-23 total=115 red=6 scope=trial:1edc7bd70686 how=#557 B5, pairs break more-sheet-close-scrolls-away, the More sheet's header goes off with its rows: TC-LS12v red in the demo and in practice at the three phone cells; CT_G429_BLOCK=walk at 812x375 and 761x375 with the insets, 568x320 and 1280x600 with a left inset (the real tree, trial afc69474d3d3, 115/0)
// CONTROL-RECORD: a8584e54 2026-12-23 total=115 red=6 scope=trial:02d21ef115d0 how=#557 B5, pairs break list-and-menu-under-the-foot, the lesson list and the menu stacked under the foot: TC-LS12p and q red at the three phone cells; CT_G429_BLOCK=walk at 812x375 and 761x375 with the insets, 568x320 and 1280x600 with a left inset (the real tree, trial afc69474d3d3, 115/0)
// CONTROL-RECORD: a8584e54 2026-12-23 total=115 red=8 scope=trial:4e688fb89c9a how=#557 B5, pairs break column-keeps-the-bottom-inset, the column keeps the height it has with no bottom inset: TC-LS12l red in all four states at the two cells with it; CT_G429_BLOCK=walk at 812x375 and 761x375 with the insets, 568x320 and 1280x600 with a left inset (the real tree, trial afc69474d3d3, 115/0)
// CONTROL-RECORD: a8584e54 2026-12-23 total=115 red=7 scope=trial:c1153d49ac40 how=#557 B5, pairs break foot-width-worked-out, the foot's width from the arithmetic, not its own box: TC-LS12n (four states), m (two) and the walk's s red at 761x375 with the insets; CT_G429_BLOCK=walk at 812x375 and 761x375 with the insets, 568x320 and 1280x600 with a left inset (the real tree, trial afc69474d3d3, 115/0)
const L=require('../lib');const D=require('../drive/lesson');
const INS='0,21,47,47';
const CELLS=[{g:'w812h375',ins:INS},{g:'w844h390',ins:INS},{g:'w761h375',ins:INS},{g:'w761h375'},{g:'w667h375'},{g:'w568h320'},{g:'w1280h600',ins:'0,0,47,0',quick:true}];
// block 2's cells, in the order the window takes them: 761x375 bare comes before 761x375 with the insets, so there the foot changes width and the
// window does not - the one step that shows the label starts again from its full size when only the foot's width changed
const LCELLS=[{g:'w812h375',ins:INS},{g:'w844h390',ins:INS},{g:'w761h375'},{g:'w761h375',ins:INS},{g:'w720h360'},{g:'w667h375'},{g:'w640h360'},{g:'w568h320'},{g:'w1280h600',ins:'0,0,47,0'}];
const BLOCK=process.env.CT_G429_BLOCK||'';if(BLOCK&&BLOCK!=='walk'&&BLOCK!=='label')throw new Error('CT_G429_BLOCK is walk or label, not '+BLOCK);
const key=C=>C.g+(C.ins?'+'+C.ins:'');
const label=C=>C.g.replace(/^w(\d+)h(\d+)$/,'$1x$2')+(C.ins?'+'+C.ins:'');
const ONLY=(process.env.CT_G429_CELLS||'').split(';').map(s=>s.trim()).filter(Boolean);
// the board as the tree before (b6eb08c4, trial 7988c501ed7a) measured it at each cell, [left, top, width]
const BOARD={'w812h375+0,21,47,47':[50,0,375],'w844h390+0,21,47,47':[50,0,390],'w761h375+0,21,47,47':[50,0,375],'w761h375':[3,0,375],'w667h375':[3,0,375],'w568h320':[3,0,320],'w1280h600+0,0,47,0':[96.5,0,600],
  'w720h360':[3,0,360],'w640h360':[3,0,360]};   /* these two: the tree before the label fix, trial b480d07df6e4 */
// RE-KEYED batch 18 WB6 (B5, 24 Dec 2026): the board takes the whole height at every size here - 568x320 was [3,21,278] and 640x360 [3,5,350] while a lesson's column kept 270 of the width; it keeps 226 now. The foot's rows below hold, they stand on the window's edge.
// the tops of the foot's two rows on the tree before the label fix (trial b480d07df6e4): [the icon row, the lesson row]; each row is 44 tall
const ROWS={'w812h375+0,21,47,47':[259,306],'w844h390+0,21,47,47':[274,321],'w761h375+0,21,47,47':[259,306],'w761h375':[280,327],'w720h360':[265,312],'w667h375':[280,327],'w640h360':[265,312],'w568h320':[225,272],'w1280h600+0,0,47,0':[482,538] /* LY39: [505,552] until then */};
// RE-KEYED batch 18 LY39 (B20; his A on question 284, 'yes, one right column on every screen with a board'; gate 593): in a window 600 or more tall, an iPad's or a computer's, each of the two rows
// is 50 tall and the last ends 12 over the edge
const ROWH=(vh)=>vh>=600?50:44;
const READ=()=>{const r1=v=>Math.round(v*10)/10;
  const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1&&r.height<1)return null;return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none';};
  const q=k=>document.querySelector('[data-ct="'+k+'"]');
  const who=e=>{if(!e)return 'nothing';for(let p=e;p&&p.nodeType===1;p=p.parentElement){const c=p.getAttribute('data-ct');if(c)return c;const a=p.getAttribute('aria-label');if(a)return a;}return e.tagName.toLowerCase();};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const sq=g?[...g.children].slice(0,64):[];
  const bl=sq[56]?(sq[56].innerText||''):'',br=sq[63]?(sq[63].innerText||''):'';const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const nm=i=>{const c=i%8,row=Math.floor(i/8);const f=flip?7-c:c,r=flip?row:7-row;return String.fromCharCode(97+f)+(r+1);};
  // THE SQUARE ITSELF, NOT ITS CONTAINER: the element under a square's centre must be that square or inside it
  const hits=sq.map((s,i)=>{const r=s.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);const ok=!!e&&s.contains(e);return {sq:nm(i),ok,by:ok?'':who(e),x:r1(r.left+r.width/2),y:r1(r.top+r.height/2)};});
  const foot=[...document.querySelectorAll('[data-ct="lesson-footer"]')].filter(vis)[0]||null;
  const chipEl=q('rail-more');let chip=null;if(chipEl&&vis(chipEl)){const r=chipEl.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);const ok=!!e&&chipEl.contains(e);chip={...R(chipEl),own:ok,by:ok?'':who(e)};}
  const btns=el=>el?[...el.querySelectorAll('button')].filter(vis).map(x=>{const r=x.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);const ok=!!e&&x.contains(e);
    return {a:x.getAttribute('aria-label')||(x.innerText||'').trim(),tx:(x.innerText||'').replace(/\s+/g,' ').trim(),own:ok,by:ok?'':who(e),...R(x)};}):[];
  const bb=q('lesson-bubble');const note=((bb||q('lesson-note')||{}).innerText||'').replace(/\s+/g,' ').trim().slice(0,90);
  return {vw:innerWidth,vh:innerHeight,flip,nsq:sq.length,board:R(g),foot:R(foot),side:foot?foot.getAttribute('data-side'):null,col:R(document.querySelector('.ctside')),top:R(q('lesson-top')),chip,
    miss:hits.filter(h=>!h.ok).map(h=>h.sq+' under '+h.by),c1:hits[63]||null,c2:hits[55]||null,ib:btns(q('lesson-icon-row')),cb:btns(q('lesson-count-row')),irow:R(q('lesson-icon-row')),crow:R(q('lesson-count-row')),note};};
// AN OPEN SHEET'S ROWS. kind 'more': the panel that holds the Flip board row; 'pick': the lesson list's dialog; 'menu': the menu sheet. Every
// visible button in it, in page order: a row inside the sheet's visible box is read where it lies; a row outside it is brought just into view
// (block 'nearest', the least scroll) and then read. The element under its centre and under a point 6 in from its right end must be the row
// or inside it.
const SHEET=(kind)=>{const r1=v=>Math.round(v*10)/10;
  const who=e=>{if(!e)return 'nothing';for(let p=e;p&&p.nodeType===1;p=p.parentElement){const c=p.getAttribute('data-ct');if(c)return c;const a=p.getAttribute('aria-label');if(a)return a;}return e.tagName.toLowerCase();};
  const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none';};
  let panel=null,back=null;
  if(kind==='more'){const f=document.querySelector('[data-ct="lesson-more-flip"]');panel=f?f.parentElement:null;back=panel?panel.parentElement:null;}
  else if(kind==='pick'){back=document.querySelector('[data-ct="lesson-pick"]');panel=back?back.querySelector('[role="dialog"]'):null;}
  else{panel=document.querySelector('[data-ct="menu-sheet"]');back=panel?panel.parentElement:null;}
  if(!panel||!vis(panel))return {open:false};
  const foot=[...document.querySelectorAll('[data-ct="lesson-footer"]')].filter(vis)[0]||null;
  const closeBtn=()=>[...panel.querySelectorAll('button')].filter(vis).find(x=>/^(Close|\u2715)$/.test(x.getAttribute('aria-label')||(x.innerText||'').trim()))||null;
  const closeOf=()=>{const e=closeBtn();if(!e)return null;const r=e.getBoundingClientRect(),q=panel.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const h=(x>=0&&y>=0&&x<innerWidth&&y<innerHeight)?document.elementFromPoint(x,y):null;
    return {l:r1(r.left),t:r1(r.top),w:r1(r.width),h:r1(r.height),x:r1(x),y:r1(y),own:!!h&&e.contains(h),on:r.top>=q.top-0.5&&r.bottom<=Math.min(innerHeight,q.bottom)+0.5};};
  // what covers the top of the rows: the header that holds the Close, when it stays in place; and whether a finger can scroll the sheet
  const cb0=closeBtn();const head=cb0?[...panel.children].find(c=>c.contains(cb0))||null:null;const sticks=!!head&&getComputedStyle(head).position==='sticky';
  const lim=()=>sticks?head.getBoundingClientRect().bottom:panel.getBoundingClientRect().top;const floor=()=>Math.min(innerHeight,panel.getBoundingClientRect().bottom);
  const closeOpen=closeOf();const rowsH=r1(floor()-lim());const finger=/^(auto|scroll)$/.test(getComputedStyle(panel).overflowY),needs=panel.scrollHeight>panel.clientHeight+1;
  const rows=[...panel.querySelectorAll('button')].filter(vis);const out=[];
  for(const e of rows){const p0=panel.getBoundingClientRect();let r=e.getBoundingClientRect();
    const inView=r.top>=Math.max(0,p0.top)-0.5&&r.bottom<=Math.min(innerHeight,p0.bottom)+0.5;let moved=false;
    if(!inView){e.scrollIntoView({block:'nearest',inline:'nearest'});r=e.getBoundingClientRect();moved=true;}
    const at=(x,y)=>{if(x<0||y<0||x>=innerWidth||y>=innerHeight)return {ok:false,by:'off the window'};const h=document.elementFromPoint(x,y);const ok=!!h&&e.contains(h);return {ok,by:ok?'':who(h)};};
    const c=at(r.left+r.width/2,r.top+r.height/2),en=at(r.right-Math.min(6,r.width/4),r.top+r.height/2);
    out.push({name:((e.innerText||'').replace(/\s+/g,' ').trim()||e.getAttribute('aria-label')||e.getAttribute('data-ct')||'?').slice(0,30),ct:e.getAttribute('data-ct')||'',l:r1(r.left),r:r1(r.right),t:r1(r.top),b:r1(r.bottom),moved,c:c.ok,cBy:c.by,e:en.ok,eBy:en.by,whole:e===cb0||(r.top>=lim()-1&&r.bottom<=floor()+1)});}
  panel.scrollTop=panel.scrollHeight;const endTop=r1(panel.scrollTop);const closeEnd=closeOf();
  // the strip of sheet above that header, its border apart: with the sheet scrolled a row would show in it as it goes by
  const strip=head?r1(head.getBoundingClientRect().top-panel.getBoundingClientRect().top-(parseFloat(getComputedStyle(panel).borderTopWidth)||0)):null;
  const pr=panel.getBoundingClientRect(),fr=foot?foot.getBoundingClientRect():null;
  return {open:true,rows:out,panel:{l:r1(pr.left),t:r1(pr.top),r:r1(pr.right),b:r1(pr.bottom)},z:getComputedStyle(back).zIndex,footZ:foot?getComputedStyle(foot).zIndex:null,footTop:fr?r1(fr.top):null,closeOpen,closeEnd,rowsH,finger,needs,endTop,sticks,strip};};
// after a sheet's own Close was tapped: the three dots under their own centre, and the board
const AFTER=()=>{const r1=v=>Math.round(v*10)/10;const f=[...document.querySelectorAll('[data-ct="lesson-footer"]')].find(e=>e.getBoundingClientRect().width>1);const d=f?[...f.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='More for this lesson'):null;let own=false;
  if(d){const r=d.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);own=!!e&&d.contains(e);}
  const g=[...document.querySelectorAll('div')].filter(x=>/repeat\(8,/.test(x.style.gridTemplateColumns||'')&&getComputedStyle(x).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];const B=g?g.getBoundingClientRect():null;
  return {dots:own,board:B?[r1(B.left),r1(B.top),r1(B.width)]:null};};
// THE LESSON ROW'S OWN INK. The label is a Range over the text of lesson-count-txt (its words and its arrow); `up` is that label's width one step
// larger (a copy laid out in its own box and taken out again), so a label smaller than it has to be can be told from one that needed the step.
const LABEL=()=>{const r1=v=>Math.round(v*10)/10;const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none';};
  const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const foot=[...document.querySelectorAll('[data-ct="lesson-footer"]')].filter(vis)[0]||null;const row=foot?[...foot.querySelectorAll('[data-ct="lesson-count-row"]')].filter(vis)[0]||null:null;if(!row)return null;
  const q=k=>row.querySelector('[data-ct="'+k+'"]');const texts=el=>{const o=[];const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(n.nodeValue.trim())o.push(n);return o;};
  const ink=(el,svg)=>{if(!el)return null;let l=1e9,t=1e9,r=-1e9,b=-1e9,n=0;const add=x=>{if(x.width<0.01||x.height<0.01)return;l=Math.min(l,x.left);t=Math.min(t,x.top);r=Math.max(r,x.right);b=Math.max(b,x.bottom);n++;};
    for(const x of texts(el)){const g=document.createRange();g.selectNodeContents(x);for(const y of g.getClientRects())add(y);}if(svg)for(const k of el.querySelectorAll('svg'))add(k.getBoundingClientRect());return n?{l:r1(l),t:r1(t),r:r1(r),b:r1(b),w:r1(r-l)}:null;};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const cnt=q('lesson-count'),tx=q('lesson-count-txt'),pv=q('lesson-prev-lesson'),nx=q('lesson-next-lesson');if(!cnt||!tx||!pv||!nx)return null;
  const cs=getComputedStyle(cnt);const room=cnt.clientWidth-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0);const fs=parseFloat(getComputedStyle(tx).fontSize);const words=(tx.innerText||'').replace(/\s+/g,' ').trim();
  const label=ink(tx);const larger=/^Lesson/.test(words)?[14.5,13.5,12].filter(x=>x>fs+0.01).pop():12;let up=null;
  if(larger){const c=tx.cloneNode(true);c.style.fontSize=larger+'px';c.style.position='absolute';c.style.visibility='hidden';if(!/^Lesson/.test(words))c.insertBefore(document.createTextNode('Lesson '),c.firstChild);tx.parentElement.appendChild(c);up={fs:larger,w:r1(c.getBoundingClientRect().width)};c.remove();}
  const own=(x,y)=>{const e=document.elementFromPoint(x,y);return !!e&&cnt.contains(e);};const ly=label?(label.t+label.b)/2:0;
  const grp=[...cnt.children].find(c=>c!==tx&&(c.innerText||'').trim())||null;const side=e=>({...R(e),tx:(e.innerText||'').replace(/\s+/g,' ').trim(),ink:ink(e,true),svg:R(e.querySelector('svg')),dis:!!e.disabled});
  const irow=foot.querySelector('[data-ct="lesson-icon-row"]');const icons=irow?[...irow.querySelectorAll('button')].filter(vis).map(R):[];
  return {vw:innerWidth,vh:innerHeight,board:R(g),foot:R(foot),irow:R(irow),crow:R(row),icons,prev:side(pv),next:side(nx),cnt:R(cnt),room:r1(room),label,words,fs,up,ends:label?[own(label.l+1.5,ly),own(label.r-1.5,ly)]:[false,false],
    group:grp?{tx:(grp.innerText||'').trim(),ink:ink(grp),sw:grp.scrollWidth,cw:grp.clientWidth}:null,fonts:texts(row).map(n=>parseFloat(getComputedStyle(n.parentElement).fontSize))};};
// TC-LS12s's own reading: is the label inside its button, clear of its neighbours, and no smaller than it has to be
const labelRead=(m,exp)=>{const o={ok:false,tx:'NOT READ - the lesson row and its label are not on screen'};if(!m||!m.label)return o;const d=v=>Math.round(v*10)/10;
  const t=/^Lesson (\d+) of (\d+) ?\u25be$/.exec(m.words);const right=!!t&&+t[2]>1&&(exp.last?t[1]===t[2]:t[1]==='1')&&(!exp.of||+t[2]===exp.of);
  const a=d(m.label.l-m.cnt.l),z=d(m.cnt.r-m.label.r),p=d(m.label.l-m.prev.r),n=d(m.next.l-m.label.r);const inside=a>=3.5&&z>=3.5,clear=p>=0&&n>=0,ends=m.ends[0]&&m.ends[1],step=!m.up||m.up.w>m.room+0.5;
  /* batch 18 WB6: at 568x320 the board has the whole height and the foot beside it is 227 wide, so the three middle columns hold 'Lesson 88 of 88' at 12, the app's smallest size, and `step` still says 13.5 would not go in */
  const least=m.foot&&m.foot.w<230?11.99:13.49;o.ok=right&&inside&&clear&&ends&&m.fs>=least&&step;
  o.tx='"'+m.words+'"'+(right?'':' (NOT the '+(exp.last?'last':'first')+' lesson\'s numbers'+(exp.of?' of '+exp.of:'')+')')+' at '+m.fs+' lies inside its own button: '+m.label.l+'..'+m.label.r+' in '+m.cnt.l+'..'+m.cnt.r+', '+a+' and '+z+' from its ends'+(inside?'':' - NO: LESS THAN 3.5'+(a<0||z<0?', AND OUTSIDE IT':''))+'; '+(clear?p+' clear of Previous, '+n+' of Next':'IT LIES OVER '+[p<0?'Previous by '+(-p):'',n<0?'Next by '+(-n):''].filter(Boolean).join(' and '))+'; under its first and last letters '+(ends?'is its own button':'IS NOT ALWAYS ITS OWN BUTTON')+(m.fs>=least?'':'; UNDER '+(least>13?13.5:12))+'; '+(m.up?(step?'one step larger ('+m.up.fs+') it would take '+m.up.w+' of the '+m.room+' it has':'IT IS SMALLER THAN IT HAS TO BE: at '+m.up.fs+' it takes '+m.up.w+' of the '+m.room+' it has'):'its full size');
  return o;};
const inter=(a,b)=>!!a&&!!b&&a.l<b.r-0.5&&b.l<a.r-0.5&&a.t<b.b-0.5&&b.t<a.b-0.5;
const inBox=(x,o)=>!!x&&!!o&&x.l>=o.l-0.5&&x.r<=o.r+0.5&&x.t>=o.t-0.5&&x.b<=o.b+0.5;
const overlap=a=>{for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];if(p.l<q.r-0.5&&q.l<p.r-0.5&&p.t<q.b-0.5&&q.t<p.b-0.5)return p.a+' / '+q.a;}return null;};
const sameB=(a,b)=>!!a&&!!b&&['l','t','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);
const DEMO7=['Back a move',"Now I'll try it",'Play or pause','Analyze this line','More for this lesson','Flip board','Forward a move'];
const DEMO6=['Back a move',"Now I'll try it",'Play or pause','More for this lesson','Flip board','Forward a move'];   // batch 18 LY30: from 310 of foot
const DEMO5=['Back a move',"Now I'll try it",'Play or pause','More for this lesson','Forward a move'];
const PRAC=['Hints','Try again','Analyze this line','More for this lesson','Flip board'];
const END7=['Back a move','Hints','Next lesson','Analyze this line','More for this lesson','Flip board','Forward a move'];   // #557 B5, LS22: Back and Forward step the run once it is over
const END6=END7.filter(x=>x!=='Analyze this line'),END5=END6.filter(x=>x!=='Flip board');
const box=x=>x?(x.l+'..'+x.r+' x '+x.t+'..'+x.b):'none';
// a tap at a button's centre, by its accessible name, inside one part of the page; never a wait on the button being uncovered (on the tree
// before some of what is tapped here lies under the foot, and a tap that waits would hang the walk instead of reading it)
const tapIn=async(b,scope,name)=>{const p=await b.page.evaluate(([scope,name])=>{const root=scope?document.querySelector(scope):document;if(!root)return null;
  const e=[...root.querySelectorAll('button')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&(x.getAttribute('aria-label')===name||x.getAttribute('data-ct')===name);});
  if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},[scope,name]);
  if(!p)return false;await b.page.mouse.click(p.x,p.y);await b.settle(450);return true;};
const sheetOpen=(b,kind)=>b.page.evaluate((k)=>k==='more'?!!document.querySelector('[data-ct="lesson-more-flip"]'):k==='pick'?!!document.querySelector('[data-ct="lesson-pick"]'):!!document.querySelector('[data-ct="menu-sheet"]'),kind);
const closeSheet=async(b,kind)=>{if(!(await sheetOpen(b,kind)))return;
  if(kind==='more'){await b.page.mouse.click(Math.round(b.geo.w/2),12);await b.settle(350);}
  else await b.page.evaluate((k)=>{const e=k==='pick'?document.querySelector('[data-ct="lesson-pick-close"]'):document.querySelector('[data-ct="menu-sheet"] button[aria-label="Close"]');if(e)e.click();},kind);
  await b.settle(350);if(await sheetOpen(b,kind)){await b.page.mouse.click(6,6);await b.settle(350);}};
// Flip board: the foot's own button where the row carries one (seven icons, and practice), else the More sheet's row
const flipBoard=async(b)=>{if(await tapIn(b,'[data-ct="lesson-footer"]','Flip board'))return 'the row';
  if(!(await tapIn(b,'[data-ct="lesson-footer"]','More for this lesson')))return null;
  const ok=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-more-flip"]');if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true;});await b.settle(450);return ok?'the More sheet':null;};
const both=async(b)=>{const o={w:null,bk:null,lab:null,how:null,err:null};
  try{o.w=await b.page.evaluate(READ);o.lab=await b.page.evaluate(LABEL);o.how=await flipBoard(b);if(o.how){const m=await b.page.evaluate(READ);if(m&&m.flip!==o.w.flip)o.bk=m;
      await flipBoard(b);const back=await b.page.evaluate(READ);if(back&&back.flip!==o.w.flip){await flipBoard(b);}}}catch(e){o.err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  return o;};
const openSheet=async(b,kind)=>{let s=null,err=null,shut=null;
  try{const ok=kind==='more'?await tapIn(b,'[data-ct="lesson-footer"]','More for this lesson'):kind==='pick'?await tapIn(b,'[data-ct="lesson-footer"]','lesson-count'):await tapIn(b,'[data-ct="lesson-top"]','Menu and settings');
    if(!ok)err='its opener is not on screen';else{await b.settle(350);s=await b.page.evaluate(SHEET,kind);
      // the sheet's own Close, tapped where a finger would tap it, with the sheet scrolled to its end; whatever is there takes the tap
      if(s&&s.open&&kind!=='menu'&&s.closeEnd&&s.closeEnd.on){await b.page.mouse.click(s.closeEnd.x,s.closeEnd.y);await b.settle(450);shut={gone:!(await sheetOpen(b,kind)),...(await b.page.evaluate(AFTER))};}}}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  try{await closeSheet(b,kind);}catch(e){}
  return {s,err,shut};};
// TC-LS12v: a sheet's own Close, as it opens and scrolled to its end, and what a tap on it does
const sayClose=(P,what,x,pin)=>{const s=x&&x.s;if(!s||!s.open){L.say(false,P+'TC-LS12v NOT READ - '+what+' did not open'+(x&&x.err?' ('+x.err+')':''),null);return;}
  const fine=c=>!!c&&c.own&&c.on&&c.w>=43.5&&c.h>=43.5;const h=x.shut;const still=!!h&&!!h.board&&(!pin||h.board.every((v,i)=>Math.abs(v-pin[i])<=0.5));const flush=!s.needs||(s.strip!=null&&Math.abs(s.strip)<=0.5);const at=c=>c?c.w+' by '+c.h+' at '+c.l+','+c.t+(fine(c)?'':(c.on?' (UNDER SOMETHING OR SMALL)':' (NOT ON SCREEN)')):'MISSING';
  L.say(fine(s.closeOpen)&&fine(s.closeEnd)&&flush&&!!h&&h.gone&&h.dots&&still,P+'TC-LS12v '+what+' carries its own Close, on screen and under its own centre as it opens ('+at(s.closeOpen)+') and scrolled to its end ('+at(s.closeEnd)+(s.needs?', '+s.endTop+' down, its header '+(flush?'at the sheet\'s top edge, so no row shows above it':s.strip==null?'MISSING':'NOT AT THE SHEET\'S TOP EDGE: '+s.strip+' under it, a strip where the rows show'):', nothing to scroll')+'); a tap on it '+(h?(h.gone?'closes the sheet':'DOES NOT CLOSE THE SHEET')+', the three dots '+(h.dots?'take their own tap again':'DO NOT TAKE THEIR OWN TAP')+' and the board is at '+(h.board?h.board.join(','):'?')+(still?', where it was':', NOT WHERE IT WAS'):'WAS NOT TRIED: it is not on screen'),{open:s.closeOpen,end:s.closeEnd,shut:h});};
const FRESH={};   // lesson 1 as the walk's fresh launch at each cell measured it, for block 2's TC-LS12u
L.run(async()=>{
  for(const C of (BLOCK==='label'?[]:CELLS)){if(ONLY.length&&!ONLY.includes(key(C)))continue;
    const T=label(C)+' ';const botIns=C.ins?(+C.ins.split(',')[1]||0):0;const pin=BOARD[key(C)];
    const b=await L.launch(Object.assign({geo:C.g,name:'g429-'+C.g+(C.ins?'-ins':''),store:{ct_pool:'3'}},C.ins?{realInsets:C.ins}:{}));
    const rd={},sh={},errs={};const STATES=C.quick?['demo-m1']:['demo-m1','demo-end','practice-m0','practice-end'];
    const step=async(name,fn)=>{try{await fn();}catch(e){errs[name]=String(e&&e.message||e).split('\n')[0].slice(0,180);}};
    await step('open',async()=>{await b.open();});
    await step('demo-m1',async()=>{await D.states['demo-m1'](b);await b.settle(900);await b.page.evaluate(()=>{const c=document.querySelector('.ctside');if(c)c.scrollTop=0;});await b.settle(250);rd['demo-m1']=await both(b);});
    if(!C.quick){
      await step('demo-end',async()=>{await D.toEnd(b);await b.settle(700);rd['demo-end']=await both(b);
        sh['demo-end more']=await openSheet(b,'more');sh['demo-end pick']=await openSheet(b,'pick');sh['demo-end menu']=await openSheet(b,'menu');});
      await step('practice-m0',async()=>{if(!(await tapIn(b,'[data-ct="lesson-footer"]',"Now I'll try it")))throw new Error("Now I'll try it is not in the foot");await b.settle(900);rd['practice-m0']=await both(b);
        sh['practice-m0 more']=await openSheet(b,'more');});
      await step('practice-end',async()=>{for(const [f,t] of [['e2','e4'],['g1','f3'],['f1','c4'],['c2','c3'],['d2','d3']]){await b.move(f,t,1100);if(/Complete!/.test((await D.noteText(b))||''))break;}
        await b.settle(600);await b.page.waitForFunction(()=>!/Line learned, no mistakes/.test(document.body.innerText||''),null,{timeout:6000}).catch(()=>{});await b.settle(300);rd['practice-end']=await both(b);});
    }
    const chipSeen=[];const boards=[];
    for(const st of STATES){const P=T+st+': ';const o=rd[st];const w=o&&o.w,k=o&&o.bk;
      const up=!!w&&w.nsq===64&&!!w.board&&!!w.foot&&w.side==='1'&&!!w.col;const flipped=!!k&&!!w&&k.flip!==w.flip&&k.nsq===64;
      const endOk=st!=='practice-end'||(!!w&&/Complete!/.test(w.note));
      L.say(up&&flipped&&endOk,P+'TC-LS12j PRECONDITION the lesson is up sideways - '+(w?w.nsq+' squares, the board '+box(w.board)+', the foot '+box(w.foot)+(w.side==='1'?' (data-side)':' (NOT data-side)')+', the column '+box(w.col):'NOT READ')+' - and both sides were read ('+(flipped?'flipped by '+o.how:'THE FLIP DID NOT TAKE'+(o&&o.how?' by '+o.how:''))+')'+(st==='practice-end'?', the note reads "'+(w?w.note.slice(0,34):'')+'"':'')+(errs[st]?' - '+errs[st]:'')+(o&&o.err?' - '+o.err:'')+(errs.open?' - open: '+errs.open:''),w&&{board:w.board,foot:w.foot});
      for(const [side,m,want] of [['White',w,['h1','h2']],['Black',k,['a8','a7']]]){const Q=T+st+' as '+side+': ';
        if(!m||!m.board||!m.foot){L.say(false,Q+'TC-LS12k NOT READ - the board and the foot were not both measured on this side',null);continue;}
        boards.push([st+' as '+side,m.board]);
        const ovx=Math.round((Math.min(m.board.r,m.foot.r)-Math.max(m.board.l,m.foot.l))*10)/10,ovy=Math.round((Math.min(m.board.b,m.foot.b)-Math.max(m.board.t,m.foot.t))*10)/10;
        const clear=m.foot.l>=m.board.r-0.5&&!inter(m.board,m.foot);
        const parts=[['the column',m.col],['the top row',m.top],['the More below chip',m.chip]].filter(p=>p[1]);const cross=parts.filter(p=>p[1].l<m.board.r-0.5).map(p=>p[0]+' from '+p[1].l);
        const named=!!m.c1&&!!m.c2&&m.c1.sq===want[0]&&m.c2.sq===want[1];const own=named&&m.c1.ok&&m.c2.ok;
        L.say(clear&&cross.length===0&&m.nsq===64&&own&&m.miss.length===0,Q+'TC-LS12k the foot ('+box(m.foot)+') starts at or right of the board\'s right edge ('+m.board.r+')'+(clear?', '+Math.round((m.foot.l-m.board.r)*10)/10+' clear of it':' - NO: it is '+ovx+' across and '+ovy+' down OVER the board')+(cross.length?'; ALSO over the edge: '+cross.join(', '):'; the column, its top row'+(m.chip?' and its chip':'')+' are right of it too')+'; the element under the centre of '+want[0]+' ('+(m.c1?m.c1.x+','+m.c1.y:'?')+') is '+(m.c1&&m.c1.ok?'that square':'NOT that square: '+(m.c1?m.c1.by:'unread'))+', under '+want[1]+' '+(m.c2&&m.c2.ok?'that square':'NOT that square: '+(m.c2?m.c2.by:'unread'))+(named?'':' (THE CORNER SQUARES READ '+(m.c1&&m.c1.sq)+' AND '+(m.c2&&m.c2.sq)+', not '+want.join(' and ')+')')+'; '+(m.nsq-m.miss.length)+' of '+m.nsq+' squares are under their own centres'+(m.miss.length?' - NOT: '+m.miss.join(', '):''),{board:m.board,foot:m.foot,miss:m.miss});}
      if(!w||!w.foot||!w.col){L.say(false,P+'TC-LS12l NOT READ - no column and foot to compare',null);L.say(false,P+'TC-LS12m NOT READ - no foot',null);L.say(false,P+'TC-LS12n NOT READ - no foot',null);continue;}
      // (k) the column and its chip against the foot's top
      {const colOk=w.col.b<=w.foot.t+0.5;const chipOk=!w.chip||(w.chip.own&&w.chip.b<=w.foot.t+0.5&&w.chip.t>=w.col.b-0.5);if(w.chip)chipSeen.push(st);
        L.say(colOk&&chipOk,P+'TC-LS12l the column ends at '+w.col.b+', at or above the foot\'s top ('+w.foot.t+')'+(colOk?'':' - NO: it runs '+Math.round((w.col.b-w.foot.t)*10)/10+' under it')+(w.chip?'; its More below chip ('+w.chip.t+'..'+w.chip.b+') '+((w.chip.b<=w.foot.t+0.5&&w.chip.t>=w.col.b-0.5)?'sits between them':'DOES NOT sit between them')+' and is '+(w.chip.own?'the element under its own centre':'NOT the element under its own centre: that is '+w.chip.by):'; no More below chip is drawn in this state'),{col:w.col,chip:w.chip,footTop:w.foot.t});}
      // (l) the rows fit
      {const all=[...w.ib,...w.cb];const n=all.length;const sized=n>=6&&all.every(x=>Math.abs(x.h-ROWH(w.vh))<=0.5&&x.w>=43.5);const inside=n>=6&&all.every(x=>inBox(x,w.foot));
        const own=n>=6&&all.every(x=>x.own);const bar=n>=6&&all.every(x=>x.b<=w.vh-botIns+0.5);const ov=overlap(all);const under=!!w.irow&&!!w.crow&&w.crow.t>=w.irow.b-0.5;
        const foot=Math.abs(w.foot.b-w.vh)<=0.5&&w.foot.r<=w.vw+0.5;const last=w.ib[w.ib.length-1];const minW=n?Math.min(...all.map(x=>x.w)):0;
        const bad=all.filter(x=>!(Math.abs(x.h-ROWH(w.vh))<=0.5&&x.w>=43.5&&inBox(x,w.foot)&&x.own&&x.b<=w.vh-botIns+0.5)).map(x=>x.a.replace(/:.*/,'')+' '+x.w+'x'+x.h+' at '+x.l+'..'+x.r+(x.own?'':' under '+x.by));
        L.say(sized&&inside&&own&&bar&&!ov&&under&&foot,P+'TC-LS12m the rows fit: '+w.ib.length+' icon buttons and '+w.cb.length+' in the lesson row, each '+ROWH(w.vh)+' tall and at least 44 wide (the narrowest '+minW+'), inside the foot '+box(w.foot)+' ('+w.foot.w+' wide), under their own centres, the lesson row under the icon row, all ending at or above '+(w.vh-botIns)+' (the bottom inset '+botIns+'); the foot ends at the window\'s foot and inside its '+w.vw+'; the last icon button ('+(last?last.a:'?')+') is '+box(last)+(bad.length?' - NOT: '+bad.join('; '):'')+(ov?' - OVERLAP '+ov:''),{ib:w.ib.map(x=>[x.a,x.l,x.r,x.t,x.b]),cb:w.cb.map(x=>[x.a.replace(/:.*/,''),x.l,x.r,x.t,x.b])});}
      // (m) the icon row for the foot's measured width
      {const fw=w.foot.w;const prac=/^practice/.test(st);const want=st==='practice-end'?(fw>=360?END7:fw>=310?END6:END5):prac?PRAC:(fw>=360?DEMO7:fw>=310?DEMO6:DEMO5);const got=w.ib.map(x=>x.a.replace(/^Next lesson.*$/,'Next lesson'));
        const cb=w.cb;const row3=cb.length===3&&/^Previous lesson/.test(cb[0].a)&&/^Lesson \d+ of \d+, .+: choose a lesson$/.test(cb[1].a)&&/^Next lesson/.test(cb[2].a);
        const words=row3&&cb[0].tx==='Previous'&&cb[2].tx==='Next',noWords=row3&&cb[0].tx===''&&cb[2].tx==='';   /* the arrow alone, or the arrow and exactly its word: anything else is neither */const wordsOk=fw>=360?words:noWords;
        L.say(JSON.stringify(got)===JSON.stringify(want)&&row3&&wordsOk,P+'TC-LS12n the foot measures '+fw+' wide, so the icon row is ['+want.join(', ')+'] - it is ['+got.join(', ')+']; the lesson row is ['+cb.map(x=>x.a.replace(/:.*/,'')).join(', ')+'] with the words Previous and Next '+(fw>=360?'drawn (360 or more of foot)':'not drawn (under 360 of foot)')+' - '+(words?'drawn':noWords?'not drawn':'ONE OF THE TWO'),{fw,got,want});}
    }
    if(!C.quick){
      L.say(chipSeen.length>=1,T+'TC-LS12l DENOMINATOR the More below chip was drawn, so its place was read, in '+chipSeen.length+' of the '+STATES.length+' states ('+(chipSeen.join(', ')||'none')+')',chipSeen);
      // (n) the More sheet, in the demo and in practice
      for(const st of ['demo-end','practice-m0']){const P=T+st+': ';const x=sh[st+' more'];const s=x&&x.s;
        if(!s||!s.open){L.say(false,P+'TC-LS12o NOT READ - the More sheet did not open'+(x&&x.err?' ('+x.err+')':'')+(errs[st]?' - '+errs[st]:''),null);continue;}
        const rows=s.rows;const flip=rows.find(r=>r.ct==='lesson-more-flip');const menu=rows.find(r=>/^Menu and settings$/.test(r.name));const bad=rows.filter(r=>!r.c||!r.e||!r.whole);const reach=s.finger||!s.needs,more=!s.needs||s.rowsH>s.footTop;
        const five=st==='demo-end'&&rd[st]&&rd[st].w&&rd[st].w.ib.length<7 /* five, or six since LY30: either way Analyze is the sheet's */;const ana=rows.some(r=>r.ct==='lesson-sheet-analyze');
        L.say(rows.length>=5&&!!flip&&!!menu&&bad.length===0&&reach&&more&&(!five||ana)&&(st!=='demo-end'||five||!ana),P+'TC-LS12o the More sheet (z '+s.z+') is over the foot (z '+s.footZ+'): each of its '+rows.length+' rows is whole in the sheet, the element under its own centre and under a point 6 in from its right end ['+rows.map(r=>r.name).join('; ')+']; '+(s.needs?'the sheet scrolls under a finger'+(reach?'':' - NO, IT CANNOT')+' and shows '+s.rowsH+' of its rows at once, more than the '+s.footTop+' a sheet above the foot would have'+(more?'':' - NO'):'all of it is on screen')+'; the Flip board row '+(flip?flip.l+'..'+flip.r+' x '+flip.t+'..'+flip.b+' '+(flip.c&&flip.e?'takes both':'DOES NOT: its centre is '+(flip.c?'its own':'under '+flip.cBy)+', its right end '+(flip.e?'its own':'under '+flip.eBy)):'IS MISSING')+(st==='demo-end'?(five?'; the icon row being '+rd[st].w.ib.length+', the sheet carries Analyze this line ('+(ana?'it does':'IT DOES NOT')+')':'; the icon row being seven, the sheet does not repeat Analyze this line ('+(ana?'IT DOES':'it does not')+')'):'')+(bad.length?' - NOT THEMSELVES: '+bad.map(r=>r.name+' ('+[r.c?'':'centre under '+r.cBy,r.e?'':'right end under '+r.eBy,r.whole?'':'cut at the sheet\'s edge, '+r.t+'..'+r.b].filter(Boolean).join(', ')+')').join('; '):''),{z:s.z,footZ:s.footZ,bad:bad.map(r=>[r.name,r.l,r.r,r.t,r.b,r.cBy,r.eBy])});}
      for(const [st,kind,what] of [['demo-end','more','the More sheet'],['practice-m0','more','the More sheet'],['demo-end','pick','the lesson list']])sayClose(T+st+': ',what,sh[st+' '+kind],pin);
      // (o) the lesson list and (p) the menu
      for(const [id,kind,what,min] of [['p','pick','the lesson list',10],['q','menu','the menu',6]]){const P=T+'demo-end: ';const x=sh['demo-end '+kind];const s=x&&x.s;
        if(!s||!s.open){L.say(false,P+'TC-LS12'+id+' NOT READ - '+what+' did not open'+(x&&x.err?' ('+x.err+')':''),null);continue;}
        const rows=s.rows;const bad=rows.filter(r=>!r.c||!r.e||!r.whole);const close=rows.find(r=>kind==='pick'?r.ct==='lesson-pick-close':/^(Close|\u2715)$/.test(r.name));
        const names=rows.length>14?rows.slice(0,4).map(r=>r.name).join('; ')+'; ... '+(rows.length-7)+' more ...; '+rows.slice(-3).map(r=>r.name).join('; '):rows.map(r=>r.name).join('; ');
        L.say(rows.length>=min&&!!close&&bad.length===0,P+'TC-LS12'+id+' '+what+' (z '+s.z+') is over the foot (z '+s.footZ+'): each of its '+rows.length+' buttons is the element under its own centre and under a point 6 in from its right end ['+names+']'+(close?'':' - ITS CLOSE BUTTON IS MISSING')+(bad.length?' - NOT THEMSELVES: '+bad.slice(0,8).map(r=>r.name+' ('+(r.c?'':'centre under '+r.cBy)+(r.c||r.e?'':', ')+(r.e?'':'right end under '+r.eBy)+')').join('; '):''),{z:s.z,n:rows.length,bad:bad.slice(0,8).map(r=>[r.name,r.l,r.r,r.t,r.b,r.cBy,r.eBy])});}
    }
    // (s) the count's label on this fresh launch, lesson 1, in every state of the walk
    {const got=STATES.map(st=>[st,labelRead(rd[st]&&rd[st].lab,{last:false})]);const bad=got.filter(x=>!x[1].ok);if(rd['demo-m1']&&rd['demo-m1'].lab)FRESH[key(C)]=rd['demo-m1'].lab;
      L.say(got.length===STATES.length&&bad.length===0,T+'lesson 1, a fresh launch: TC-LS12s the count\'s label in each of the '+STATES.length+' states'+(bad.length?' - NOT in '+bad.map(x=>x[0]+': '+x[1].tx).join('; '):': '+got[0][1].tx),got.map(x=>[x[0],x[1].ok]));}
    // (q) the board
    {const b0=boards[0]&&boards[0][1];const moved=boards.filter(x=>!sameB(x[1],b0)).map(x=>x[0]+' '+box(x[1]));const at=!!b0&&(pin?(Math.abs(b0.l-pin[0])<=0.5&&Math.abs(b0.t-pin[1])<=0.5&&Math.abs(b0.w-pin[2])<=0.5):false);
      L.say(boards.length>=(C.quick?2:8)&&moved.length===0&&at,T+'TC-LS12r the board does not move: '+(b0?b0.l+','+b0.t+' '+b0.w+' wide':'UNREAD')+' at each of the '+boards.length+' readings of the walk'+(moved.length?' - MOVED: '+moved.join('; '):'')+(pin?' (the tree before: '+pin.join(',')+')':' (NO PIN FOR THIS CELL)'),{board:b0,pin});}
    L.say(b.errs.length===0,T+'TC-LS12 zero app errors',b.errs.slice(0,3));await b.close();
  }
  // BLOCK 2, THE COUNT'S LABEL: one launch, four lessons, every cell in place
  const LC=LCELLS.filter(C=>!ONLY.length||ONLY.includes(key(C)));
  if(BLOCK!=='walk'&&LC.length){
    const b=await L.launch({geo:'w812h375',name:'g429-label',store:{ct_pool:'3'},realInsets:INS});const cdp=await b.ctx.newCDPSession(b.page);
    const at=async(C)=>{const m=/^w(\d+)h(\d+)$/.exec(C.g),i=C.ins?C.ins.split(',').map(Number):[0,0,0,0];await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:i[0],bottom:i[1],left:i[2],right:i[3]}});await b.page.setViewportSize({width:+m[1],height:+m[2]});await b.settle(300);};
    const steady=async()=>{let a=null;for(let k=0;k<12;k++){const n=await b.page.evaluate(LABEL);if(a&&n&&JSON.stringify(a)===JSON.stringify(n))return n;a=n;await b.settle(200);}return a&&{...a,unsteady:true};};
    const paused=async()=>{if(await D.hasBtn(b,/^Watch the moves/))await D.tapBtn(b,/^Watch the moves/,120);await D.tapBtn(b,/^Play or pause$/,200).catch(()=>{});await b.settle(300);};
    const lastOf=async()=>{if(!(await tapIn(b,'[data-ct="lesson-footer"]','lesson-count')))throw new Error('the count is not in the foot');
      const n=await b.page.evaluate(()=>{const r=[...document.querySelectorAll('[data-ct="lesson-pick-row"]')];const e=r[r.length-1];if(!e)return 0;e.scrollIntoView({block:'center'});e.click();return r.length;});if(!n)throw new Error('the list has no lessons');await b.settle(800);await paused();return n;};
    const LESSONS=[['Openings, the first lesson','Openings',false,async()=>{await b.open();await D.states['demo-m1'](b);await b.settle(400);return 0;}],
      ['Openings, the last lesson','Openings',true,lastOf],
      ['Gambits & Traps, the last lesson','Gambits & Traps',true,async()=>{await D.openLesson(b,'Gambits',0);await paused();return lastOf();}],
      ['Endgames, the last lesson','Endgames',true,async()=>{await D.openLesson(b,'Endgames',0);await paused();return lastOf();}]];
    const got=[];
    for(const [name,grp,last,go] of LESSONS){const r={name,grp,last,n:0,err:null,m:{}};got.push(r);
      try{r.n=await go();for(const C of LC){await at(C);r.m[key(C)]=await steady();}}catch(e){r.err=String(e&&e.message||e).split('\n')[0].slice(0,180);}
      try{await at(LC[0]);await at({g:'w812h375',ins:INS});}catch(e){}}
    for(const C of LC){const K=key(C),T=label(C)+' ';const all=got.map(r=>r.m[K]);
      for(const r of got){const m=r.m[K];const P=T+r.name+': ';const err=r.err?' ('+r.err+')':'';
        const s=labelRead(m,{last:r.last,of:r.last?r.n:0});L.say(s.ok&&!m.unsteady,P+'TC-LS12s the count\'s label '+s.tx+(m&&m.unsteady?' - THE READING NEVER SETTLED':'')+err,m&&{cnt:m.cnt,label:m.label,prev:m.prev&&[m.prev.l,m.prev.r],next:m.next&&[m.next.l,m.next.r]});
        if(!m||!m.label){L.say(false,P+'TC-LS12t NOT READ - no lesson row'+err,null);continue;}
        const w=m.foot.w>=360;const side=[['Previous',m.prev],['Next',m.next]].map(([nm,x])=>{const word=w?nm:'';const inside=!!x.ink&&x.ink.l>=x.l&&x.ink.r<=x.r;const arrow=!!x.svg&&Math.abs(x.svg.w-x.svg.h)<=0.5&&x.svg.w>=18.5;const size=x.w>=43.9&&Math.abs(x.h-ROWH(m.vh))<=0.5;
          return {ok:x.tx===word&&inside&&arrow&&size,tx:nm+' '+x.w+' wide, '+(x.tx?'"'+x.tx+'"':'the arrow alone')+(x.tx===word?'':' (NOT '+(word?'with its word':'the arrow alone')+')')+(inside?'':' ITS INK '+(x.ink?x.ink.l+'..'+x.ink.r:'?')+' LEAVES ITS BOX '+x.l+'..'+x.r)+', its arrow '+(x.svg?x.svg.w+'x'+x.svg.h:'?')+(arrow?'':' - SQUEEZED OR MISSING')+(size?'':' NOT 44 BY 44')};});
        const g=m.group;const gOk=!!g&&g.tx===r.grp&&g.sw<=g.cw+0.5&&!!g.ink&&g.ink.l>=m.cnt.l+3.5&&g.ink.r<=m.cnt.r-3.5;const minF=m.fonts.length?Math.min(...m.fonts):0;const cs=Math.abs(m.cnt.h-ROWH(m.vh))<=0.5&&m.cnt.w>=43.9;
        const i0=m.icons[0],iz=m.icons[m.icons.length-1];const ends=!w&&Math.abs(m.prev.l-i0.l)<=0.5&&Math.abs(m.next.r-iz.r)<=0.5;const col=ends&&(m.icons.length===5?(Math.abs(m.prev.r-i0.r)<=0.5&&Math.abs(m.next.l-iz.l)<=0.5):(m.icons.length===6&&Math.abs(m.prev.w-m.next.w)<=0.5)) /* batch 18 LY30: with six icons (310 to 359 of foot) the row under them keeps its five shares, so its ends stand at the icon row's ends */;const share=m.prev.w?m.cnt.w/m.prev.w:0;const pic=w&&Math.abs(share-1.42)<=0.03&&Math.abs(m.prev.w-m.next.w)<=0.5;
        L.say(side.every(x=>x.ok)&&gOk&&minF>=12&&cs&&(col||pic),P+'TC-LS12t every other word in the row is whole: "'+(g?g.tx:'?')+'"'+(gOk?' '+g.ink.w+' of the '+m.room+' it has':' IS CUT OR NOT THIS GROUP\'S: '+(g&&g.ink?g.ink.w:'?')+' of ink in '+(g?g.cw:'?'))+'; '+side.map(x=>x.tx).join('; ')+'; the smallest text '+minF+'; the foot '+m.foot.w+' wide, so '+(w?'the three boxes stand as picture 5c draws them (the count '+Math.round(share*100)/100+' of Previous)'+(pic?'':' - NO'):(m.icons.length===6?'the arrows stand at the ends of the icon row\'s 6':'the arrows stand in the icon row\'s first and last of '+m.icons.length+' columns')+(col?'':' - NO: '+m.prev.l+'..'+m.prev.r+' under '+(i0?i0.l+'..'+i0.r:'?')+', '+m.next.l+'..'+m.next.r+' under '+(iz?iz.l+'..'+iz.r:'?'))),{group:g,prev:m.prev,next:m.next});}
      const m0=all[0];const same=k=>all.every(m=>m&&m[k]&&sameB(m[k],m0[k]));const pin=BOARD[K],rows=ROWS[K];
      const okB=!!m0&&['board','irow','crow'].every(same);const atPin=!!m0&&!!pin&&!!rows&&Math.abs(m0.board.l-pin[0])<=0.5&&Math.abs(m0.board.t-pin[1])<=0.5&&Math.abs(m0.board.w-pin[2])<=0.5&&Math.abs(m0.irow.t-rows[0])<=0.5&&Math.abs(m0.crow.t-rows[1])<=0.5&&Math.abs(m0.irow.h-ROWH(m0.vh))<=0.5&&Math.abs(m0.crow.h-ROWH(m0.vh))<=0.5;
      const f=FRESH[K];const like=!f||(!!m0&&['foot','prev','cnt','next'].every(k=>sameB(m0[k],f[k])));
      L.say(okB&&atPin&&like,T+'TC-LS12u nothing moves for a longer label: the board ('+(m0?m0.board.l+','+m0.board.t+' '+m0.board.w+' wide':'UNREAD')+'), the icon row ('+(m0?m0.irow.t+'..'+m0.irow.b:'?')+') and the lesson row ('+(m0?m0.crow.t+'..'+m0.crow.b:'?')+') are the same for the '+all.filter(Boolean).length+' lessons read'+(okB?'':' - NO')+', at the tree before\'s '+(pin?pin.join(','):'?')+' and '+(rows?rows.join(' and '):'?')+(atPin?'':' - NO')+'; '+(f?'lesson 1\'s foot and three boxes are where the fresh launch at this size measured them'+(like?'':' - NO: '+['foot','prev','cnt','next'].map(k=>k+' '+(m0?m0[k].l+'..'+m0[k].r:'?')+' against '+f[k].l+'..'+f[k].r).join(', ')):'no fresh launch at this size in this run'),{board:m0&&m0.board,irow:m0&&m0.irow,crow:m0&&m0.crow});}
    L.say(got.length===4&&got.every(r=>!r.err&&Object.keys(r.m).length===LC.length&&Object.values(r.m).every(Boolean))&&got.slice(1).every(r=>r.n>1),'the count\'s label: TC-LS12s DENOMINATOR four lessons were opened and each was read at each of the '+LC.length+' sizes ('+got.map(r=>r.name+(r.n?' of '+r.n:'')+': '+Object.values(r.m).filter(Boolean).length+(r.err?' '+r.err:'')).join('; ')+')',null);
    L.say(b.errs.length===0,'the count\'s label: TC-LS12 zero app errors',b.errs.slice(0,3));await b.close();
  }
},'429-sideways-lesson-clear-of-the-board-with-the-real-insets');
