'use strict';
// gates/regress/337-puzzle-count-in-the-top-row-and-go-to-a-number.js (placeholder number; the lead numbers it)
// TC-R555pt (jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18 part (c), his q17 with his q13 A)
// and TC-R555go (jobs/tap-the-puzzle-count-to-type-a-puzzle-number-2026-12-04, his ask of 2 Dec).
//
// TC-R555pt  on EVERY upright phone (kunal761, 390x844, 375x679 and 320x568) Previous puzzle, 'Puzzle N of M' and Next puzzle sit in the
//            Puzzles top row: each inside the row's own box, the triangles 44x44, the count's text whole (scrollWidth within clientWidth),
//            and no second count anywhere on the screen (the count row under the step row is the sideways rail's alone). Taller than 700
//            and wider than 340 the rating follows the tier on the count's second line (pz-count-rating, '· <rating>' or '· ✓'), drawn whole.
//            The board is as wide as the screen and the count's move did not move it: it sits at the ONE BOARD HEIGHT gate 344 pins (TC-R555bh,
//            jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his q18 pick, his rule that the board is as big as it
//            can be): taller than 700 its top is BOARD_AT (226, within 1); under 700 tall its top is where the one-height slot puts it on that
//            screen (SHORT_AT: 226 at 375x679, where the room still reaches it; 188 at 320x568, where the board-size rule outranks the height
//            and the full-width board plus the button row leave 188 above it - measured on 082ecd92's trial 821f79912402) and the Puzzles button
//            row (pz-row) ends on the screen. Under 700 tall a count row back in the column takes the slot's room and lifts the board (138 at
//            320x568 and 193.5 at 375x679 on the control below), which gate 344's looser 'at or above 226' would let through - hence the pin.
//            A short geometry with no SHORT_AT entry falls back to gate 344's rule (at or above 226, the button row on the screen).
//            [#555 B2 wrap-up re-key: this line pinned the board's top to the tree before part (c) (173 at kunal761, 217 at 390, 104 at 375x679
//            and 320x568). The one board height (gate 344) then put every upright board at 226 on a tall phone and at the fit's own top on a
//            short one (188 at 320x568), so the old pins went red on the real code at kunal761 and se. The question they asked - did moving the
//            count move the board - is now answered against the place the board is meant to be, gate 344's, not against a superseded number.]
// TC-R555go  a tap on the count opens the number box (pz-go); 0 and M+1 are refused with a note naming 1 to M and the box stays up on the
//            same puzzle; 3 goes to puzzle 3 (the count reads 3 of M) and the box closes; the box's Close shuts it with nothing changed.
// CONTROL-RECORD: b38e5f25 2026-12-09 total=35 red=10 scope=trial:7f94a964327a how=(run at ba71a05f) #555 B2 seat 4, THE TREE BEFORE (a4f2898a's chess.jsx): at kunal761 and 390 Previous, the count and Next are under the board (TC-R555pt row and 44x44 red - the count row's triangles are 68.6 and 71.6 wide - and no rating line), and at all four phones a tap on the count opens nothing (TC-R555go red; its later lines unrun, so total 35 of 49); the change (trial 611bc2d0ab72) 49/0 with the 390 board-top pin at 217
// CONTROL-RECORD: 3fbaac87 2026-12-11 total=25 red=6 scope=trial:64505aaaa384 how=#555 B2 wrap-up, the one-height re-key, CT_G990_GEOS=kunal,se: the count row BACK UNDER THE BOARD on every upright phone (the top row's count branch never taken, the count row's condition !wide||rail) on 082ecd92's chess.jsx - the board-top line red at both (it LIFTS the board: 193.5 against 226 at 375x679, 138 against 188 at 320x568, the slot's room taken by the row), with the row and 44x44 lines; the head (trial 821f79912402) 25/0 there and 51/0 at all four
// CONTROL-RECORD: 3fbaac87 2026-12-11 total=51 red=14 scope=trial:3d6ad65810a4 how=#555 B2 wrap-up, the one-height re-key: the same count row under the board AND the one-height slot (pz-above-board) given no room - the board-top line red at all four (173 at kunal761, 217 at 390, 104 at 375x679 and 320x568 against 226/226/226/188); at kunal761 and 390 the slot alone holds the board at 226 when only the count row moves (the first record's tree reads 226 there), so this is the tall-phone line shown able to fail
// SELECTOR-OPENED: pz-count-rating reading=presence B6 batch 17: TC-R555pt (over 700 tall, over 340 wide) matches the rating's words read through this hook
// SELECTOR-OPENED: pz-go reading=presence B6 batch 17: TC-R555go needs the number box present after the tap (g1.go); the closed reads (r3, rc) sit behind that presence
// SELECTOR-OPENED: pz-go-note reading=presence B6 batch 17: TC-R555go matches the refusal note's words (1 to M) read through this hook
// SELECTOR-OPENED: pz-go-num reading=nav B6 batch 17: filled; on absence page.fill throws and the go lines never pass
// SELECTOR-OPENED: pz-go-btn reading=nav B6 batch 17: clicked; on absence the click throws and the go lines never pass
// SELECTOR-OPENED: pz-go-close reading=nav B6 batch 17: clicked; on absence the click throws and the Close line never passes
const L=require('../lib');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G990_GEOS||'kunal761,390,kunal,se').split(',');
/* the one board height (gate 344's TARGET, chess.jsx BOARD_AT): the board's top on a tall phone; a short phone keeps it at or above */
const BOARD_AT=226;
const SHORT_AT={kunal:193.5,se:138};   /* batch 18 #557 B2, LY24's short-phone part (his Desk 227 answer): the count row under the buttons takes its 50 out of the slot above the board, so the board moves up (226 -> 193.5 at 375x679, 188 -> 138 at 320x568) at the same width; was {kunal:226,se:188} */   /* under 700 tall: the one height's place on that screen, measured at 082ecd92 (see the header) */
const read=(b)=>b.page.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,r:r.right,b:r.bottom,t:(e.innerText||'').replace(/\s+/g,' ').trim(),sw:e.scrollWidth,cw:e.clientWidth};};
  const q=s=>R(document.querySelector(s));const vis=[...document.querySelectorAll('[data-ct="pz-count"]')].filter(e=>e.getBoundingClientRect().width>0);
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const tt=document.querySelector('[data-ct="pz-toprow"] [data-ct="top-title"]');
  return {vw:innerWidth,vh:innerHeight,crow:q('[data-ct="pz-count-row"]'),title:tt?(tt.textContent||'').trim():null,row:q('[data-ct="pz-toprow"]'),prev:q('[data-ct="pz-prev"]'),next:q('[data-ct="pz-next"]'),count:q('[data-ct="pz-count"]'),txt:q('[data-ct="pz-count-txt"]'),
    tier:q('[data-ct="pz-count-tier"]'),rating:q('[data-ct="pz-count-rating"]'),nCount:vis.length,board:R(g),pzRow:q('[data-ct="pz-row"]'),go:q('[data-ct="pz-go"]'),note:q('[data-ct="pz-go-note"]')};});
const inRow=(e,row)=>!!e&&!!row&&e.y>=row.y-0.5&&e.b<=row.b+0.5&&e.x>=row.x-0.5&&e.r<=row.r+0.5;
const NofM=(t)=>{const m=/(?:Puzzle\s+)?(\d+)\s*(?:of|\/)\s*(\d+)/.exec(t||'');return m?{n:+m[1],m:+m[2]}:null;};
L.run(async()=>{
  for(const geo of GEOS){const b=await L.launch({geo,name:'g990-'+geo});await b.open();let err=null,m=null;
    try{await Z.states['train-first'](b);await b.settle(1200);m=await read(b);}catch(e){err=String(e).slice(0,160);}
    L.say(!err&&!!m&&!!m.row&&!!m.board,geo+': TC-R555pt DENOMINATOR Start training reached with the top row and a board',{err});
    if(!m||!m.row){await b.close();continue;}
    const tall=m.vh>=700,wideTxt=m.vw>340;
    /* RE-KEYED [batch 18 #557 B2, LY24, jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his picture A2 'A puzzle: one line; Novice 10/10
       moves to the row under the buttons']: 700 tall and over the top row is Back, 'Puzzles', Menu, and Previous puzzle, the count over the tier and
       Next puzzle are the count row under the button row (pz-count-row, its triangles the width of the step arrows' columns above them, 44 tall);
       under 700 tall (375x679, 320x568) they stay in the top row, 44x44, as before. RE-KEYED AGAIN [batch 18 #557 B2, LY24's short-phone part, his Desk 227
       answer 'on phones under 700 tall ... Previous, the count and Next stay in the row under the buttons and the board stays full width']: under 700
       tall too they are the count row under the buttons, so every upright phone reads the count row (the board's place under 700 is SHORT_AT). */
    const home=m.crow;
    L.say(inRow(m.prev,home)&&inRow(m.count,home)&&inRow(m.next,home)&&!!m.pzRow&&!!m.crow&&m.crow.y>=m.pzRow.b-0.5&&m.title==='Puzzles',geo+': TC-R555pt Previous puzzle, the count and Next puzzle are all inside the count row under the buttons (the top row\'s title "'+m.title+'")',{row:home&&[home.y,home.b],prev:m.prev&&[m.prev.y,m.prev.b],count:m.count&&[m.count.y,m.count.b],next:m.next&&[m.next.y,m.next.b]});
    L.say(!!m.prev&&!!m.next&&(m.prev.w>=43.5&&m.next.w>=43.5)&&Math.abs(m.prev.h-44)<0.6&&Math.abs(m.next.h-44)<0.6,geo+': TC-R555pt the two triangles are 44 tall and at least 44 wide',{prev:m.prev&&[m.prev.w,m.prev.h],next:m.next&&[m.next.w,m.next.h]});
    L.say(!!NofM(m.txt&&m.txt.t)&&m.txt.sw<=m.txt.cw+1,geo+': TC-R555pt the count reads N of M, whole ('+(m.txt&&m.txt.t)+')',m.txt);
    L.say(m.nCount===1,geo+': TC-R555pt exactly one count on the screen - none under the board ('+m.nCount+')',{n:m.nCount});
    if(tall&&wideTxt)L.say(!!m.rating&&/^·\s*(level \d{3,4}|✓|🔥)/.test(m.rating.t)&&!!m.tier&&m.tier.sw<=m.tier.cw+1,geo+': TC-R555pt taller than 700 and wider than 340 the rating follows the tier, whole ('+(m.tier&&m.tier.t)+')',{tier:m.tier,rating:m.rating});
    L.say(Math.abs(m.board.w-m.vw)<1,geo+': TC-R555pt the board is the screen\'s width ('+Math.round(m.board.w*100)/100+' of '+m.vw+')',m.board);
    if(tall)L.say(Math.abs(m.board.y-BOARD_AT)<=1,geo+': TC-R555pt the count in the top row did not move the board: its top is the one board height ('+Math.round(m.board.y*10)/10+', 226 within 1, gate 344)',{y:m.board.y});
    else{const want=SHORT_AT[geo];const topOk=want!=null?Math.abs(m.board.y-want)<=1:m.board.y<=BOARD_AT+1;
      L.say(topOk&&!!m.pzRow&&m.pzRow.b<=m.vh+0.5&&!!m.crow&&m.crow.b<=m.vh+0.5 /* and the count row under it */,geo+': TC-R555pt the count in the top row did not move the board: short screen, its top '+Math.round(m.board.y*10)/10+' is '+(want!=null?'the one height\'s place here ('+want+' within 1)':'at or above 226')+' and the button row ends at '+(m.pzRow&&Math.round(m.pzRow.b*10)/10)+' on the '+m.vh+' screen (gate 344)',{y:m.board.y,want,pzRow:m.pzRow});}
    // TC-R555go
    const c0=NofM(m.txt.t);let ok=!!c0;
    if(ok){await b.page.click('[data-ct="pz-count"]');await b.settle(400);}
    const g1=await read(b);L.say(ok&&!!g1.go,geo+': TC-R555go a tap on the count opens the number box',{go:!!g1.go});
    const typeGo=async(v)=>{await b.page.fill('[data-ct="pz-go-num"]',v);await b.page.click('[data-ct="pz-go-btn"]');await b.settle(500);return read(b);};
    if(g1.go){
      for(const v of ['0',String(c0.m+1)]){const r=await typeGo(v);const c=NofM(r.txt&&r.txt.t);
        L.say(!!r.go&&!!r.note&&new RegExp('1 to '+c0.m).test(r.note.t)&&!!c&&c.n===c0.n,geo+': TC-R555go '+v+' is refused with a note naming 1 to '+c0.m+', the box stays up and the puzzle is unchanged ('+(r.note&&r.note.t)+')',{note:r.note&&r.note.t,count:r.txt&&r.txt.t});}
      const r3=await typeGo('3');const c3=NofM(r3.txt&&r3.txt.t);
      L.say(!r3.go&&!!c3&&c3.n===3&&c3.m===c0.m,geo+': TC-R555go 3 goes to puzzle 3 of '+c0.m+' and the box closes ('+(r3.txt&&r3.txt.t)+')',{go:!!r3.go,count:r3.txt&&r3.txt.t});
      await b.page.click('[data-ct="pz-count"]');await b.settle(400);await b.page.fill('[data-ct="pz-go-num"]','7');await b.page.click('[data-ct="pz-go-close"]');await b.settle(400);
      const rc=await read(b);const cc=NofM(rc.txt&&rc.txt.t);
      L.say(!rc.go&&!!cc&&cc.n===3,geo+': TC-R555go Close shuts the box and leaves the puzzle as it was (3, though 7 was typed)',{go:!!rc.go,count:rc.txt&&rc.txt.t});
    }
    await b.close();}
},'337-puzzle-count-in-the-top-row-and-go-to-a-number');
