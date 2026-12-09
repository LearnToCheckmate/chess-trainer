'use strict';
// gates/regress/337-puzzle-count-in-the-top-row-and-go-to-a-number.js (placeholder number; the lead numbers it)
// TC-R555pt (jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18 part (c), his q17 with his q13 A)
// and TC-R555go (jobs/tap-the-puzzle-count-to-type-a-puzzle-number-2026-12-04, his ask of 2 Dec).
//
// TC-R555pt  on EVERY upright phone (kunal761, 390x844, 375x679 and 320x568) Previous puzzle, 'Puzzle N of M' and Next puzzle sit in the
//            Puzzles top row: each inside the row's own box, the triangles 44x44, the count's text whole (scrollWidth within clientWidth),
//            and no second count anywhere on the screen (the count row under the step row is the sideways rail's alone). Taller than 700
//            and wider than 340 the rating follows the tier on the count's second line (pz-count-rating, '· <rating>' or '· ✓'), drawn whole.
//            The board is as wide as the screen and its top is where it was before (BOARD_TOP, measured on the tree before the change, which
//            had the count row UNDER the board - so moving the count up must not move the board).
// TC-R555go  a tap on the count opens the number box (pz-go); 0 and M+1 are refused with a note naming 1 to M and the box stays up on the
//            same puzzle; 3 goes to puzzle 3 (the count reads 3 of M) and the box closes; the box's Close shuts it with nothing changed.
// CONTROL-RECORD: b38e5f25 2026-12-09 total=35 red=10 scope=trial:7f94a964327a how=(run at ba71a05f) #555 B2 seat 4, THE TREE BEFORE (a4f2898a's chess.jsx): at kunal761 and 390 Previous, the count and Next are under the board (TC-R555pt row and 44x44 red - the count row's triangles are 68.6 and 71.6 wide - and no rating line), and at all four phones a tap on the count opens nothing (TC-R555go red; its later lines unrun, so total 35 of 49); the change (trial 611bc2d0ab72) 49/0 with the 390 board-top pin at 217
const L=require('../lib');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G990_GEOS||'kunal761,390,kunal,se').split(',');
/* the board's top in Start training on the tree before (a4f2898a, trial 7f94a964327a), measured - the change must not move it */
const BOARD_TOP={kunal761:173,'390':217,kunal:104,se:104};
const read=(b)=>b.page.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,r:r.right,b:r.bottom,t:(e.innerText||'').replace(/\s+/g,' ').trim(),sw:e.scrollWidth,cw:e.clientWidth};};
  const q=s=>R(document.querySelector(s));const vis=[...document.querySelectorAll('[data-ct="pz-count"]')].filter(e=>e.getBoundingClientRect().width>0);
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  return {vw:innerWidth,vh:innerHeight,row:q('[data-ct="pz-toprow"]'),prev:q('[data-ct="pz-prev"]'),next:q('[data-ct="pz-next"]'),count:q('[data-ct="pz-count"]'),txt:q('[data-ct="pz-count-txt"]'),
    tier:q('[data-ct="pz-count-tier"]'),rating:q('[data-ct="pz-count-rating"]'),nCount:vis.length,board:R(g),go:q('[data-ct="pz-go"]'),note:q('[data-ct="pz-go-note"]')};});
const inRow=(e,row)=>!!e&&!!row&&e.y>=row.y-0.5&&e.b<=row.b+0.5&&e.x>=row.x-0.5&&e.r<=row.r+0.5;
const NofM=(t)=>{const m=/(?:Puzzle\s+)?(\d+)\s*(?:of|\/)\s*(\d+)/.exec(t||'');return m?{n:+m[1],m:+m[2]}:null;};
L.run(async()=>{
  for(const geo of GEOS){const b=await L.launch({geo,name:'g990-'+geo});await b.open();let err=null,m=null;
    try{await Z.states['train'](b);await b.settle(1200);m=await read(b);}catch(e){err=String(e).slice(0,160);}
    L.say(!err&&!!m&&!!m.row&&!!m.board,geo+': TC-R555pt DENOMINATOR Start training reached with the top row and a board',{err});
    if(!m||!m.row){await b.close();continue;}
    const tall=m.vh>=700,wideTxt=m.vw>340;
    L.say(inRow(m.prev,m.row)&&inRow(m.count,m.row)&&inRow(m.next,m.row),geo+': TC-R555pt Previous puzzle, the count and Next puzzle are all inside the top row',{row:m.row&&[m.row.y,m.row.b],prev:m.prev&&[m.prev.y,m.prev.b],count:m.count&&[m.count.y,m.count.b],next:m.next&&[m.next.y,m.next.b]});
    L.say(!!m.prev&&!!m.next&&Math.abs(m.prev.w-44)<0.6&&Math.abs(m.prev.h-44)<0.6&&Math.abs(m.next.w-44)<0.6&&Math.abs(m.next.h-44)<0.6,geo+': TC-R555pt the two triangles are 44x44',{prev:m.prev&&[m.prev.w,m.prev.h],next:m.next&&[m.next.w,m.next.h]});
    L.say(!!NofM(m.txt&&m.txt.t)&&m.txt.sw<=m.txt.cw+1,geo+': TC-R555pt the count reads N of M, whole ('+(m.txt&&m.txt.t)+')',m.txt);
    L.say(m.nCount===1,geo+': TC-R555pt exactly one count on the screen - none under the board ('+m.nCount+')',{n:m.nCount});
    if(tall&&wideTxt)L.say(!!m.rating&&/^·\s*(\d{3,4}|✓|🔥)/.test(m.rating.t)&&!!m.tier&&m.tier.sw<=m.tier.cw+1,geo+': TC-R555pt taller than 700 and wider than 340 the rating follows the tier, whole ('+(m.tier&&m.tier.t)+')',{tier:m.tier,rating:m.rating});
    L.say(Math.abs(m.board.w-m.vw)<1,geo+': TC-R555pt the board is the screen\'s width ('+Math.round(m.board.w*100)/100+' of '+m.vw+')',m.board);
    if(BOARD_TOP[geo]!=null)L.say(Math.abs(m.board.y-BOARD_TOP[geo])<1,geo+': TC-R555pt the board\'s top is where it was before the change ('+Math.round(m.board.y*10)/10+', was '+BOARD_TOP[geo]+')',{y:m.board.y});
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
