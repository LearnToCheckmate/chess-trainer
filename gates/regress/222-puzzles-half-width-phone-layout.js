'use strict';
// gates/regress/222-puzzles-half-width-phone-layout.js - PUZZLES IN A HALF-WIDTH COMPUTER WINDOW SHOW THE PHONE LAYOUT; A WIDE ONE THE
// COMPUTER LAYOUT; AND RESIZING ACROSS THE SWITCH DOES NOT FLICKER. TC-R368..TC-R370 (US-R233). #553 B3,
// jobs/puzzles-in-a-computer-window-at-half-width-switch-to-the-phone-layout-below-a-set-width-2026-11-18 (Kunal's pick on questions/FB-15,
// 17 Nov: "Below a set width, switch to the phone layout").
// THE SWITCH, MEASURED RATHER THAN CHOSEN: the app has one layout switch for every page, DSK-12's rule (chess.jsx, search 'wideMemRef'):
// the two-sided computer layout only when the window is wider than tall (outside a 4 percent dead band at square, where it keeps the layout
// it had) and there is room for a rail beside a board of at least min(360, 0.75 x height). So for a window of height H the set width is H
// (plus 4 percent coming from the narrow side). WHY THERE: the two sides draw a bigger board than the phone layout wherever the window is
// wider than tall (1000x900: 718 two-sided, about 520 stacked), and every half of a common screen is TALLER than wide (960x1080, 840x1050,
// 720x900), so each of them gets the phone layout. Measured on e38269df5c30 and on the bundle main served on 16 Nov (e26a2b329de9, the day of
// his report): the phone layout at all three half widths on both, so the report is not reproduced at these sizes.
// WHAT IT READS: the bundle under test (CT_APP). Home -> Puzzles -> Start training, settled; the board (lib's widest 8-column grid) and the
// five controls found by their names (Previous puzzle, Hint, Show, Reset, Next puzzle).
// TC-R368 PHONE LAYOUT at 960x1080, 840x1050, 720x900 and 375x761 (kunal761): RE-PINNED AGAIN [#557 B4, batch 18]: Hint, Show and Reset lie under the board and inside its width, and
//         Previous and Next puzzle are in the COUNT ROW UNDER THE BUTTONS, level with each other and inside the board's width. #555 B1's part (c) had
//         put them in the top row above the board; batch 18 LY24 (78f58995, jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his picture A2,
//         'the puzzle's tier and the motif move into the count box under the buttons', and his Desk 227 answer 'Previous, the count and Next stay in
//         the row under the buttons') moved them there on every upright phone 700 tall and over, which all four sizes here are - so the 9 reds this
//         gate read from 78f58995 on (24/9) were a stale pin, not a regression. Gate 378 TC-LY24e pins the same row. What is pinned is what the design
//         promises: all five on screen, each at least 44 tall, none overlapping another or the board, the page does not scroll, the board's top where
//         gate 378 and this gate measure it (145 at the three half widths since LY37, 219 before it; 226 at his phone), and a tap on Next puzzle at its measured centre moves the
//         count on and leaves the board where it was (the row reserves its space).
// TC-R369 COMPUTER LAYOUT at 1280x800 and 1920x1080: every control lies to the right of the board, on screen, none overlapping, no scroll.
// TC-R370 RESIZE: one window walked from 1000x1080 to 1180x1000 in 20px steps and back - the layout changes exactly once each way; and
//         jiggled 10px either side of square (1000x1000 <-> 1010x1000 <-> 990x1000, four times) it never changes.
// CONTROL-RECORD: 8b321011 2026-12-01 total=33 red=8 scope=trial:a1ecb57a548e how=#554 B2 item 38 back-fill from the grading machine (gates/pairs/jobs/puzzles-in-a-computer-window-at-half-width-switch-to-the-phone-layout-below-a-set-width-2026-11-18.json): break half-widths-keep-two-sides, the switch moved so low (wider than 3/4 of the height) that 960x1080, 840x1050 and 720x900 keep the two-sided computer layout - his report - situation ? of: half widths 6 FAIL, resize 2 FAIL; real half widths 15/15, kunal761 5/5, computer windows 8/8, resize 4/4
// CONTROL-RECORD: 8b321011 2026-12-01 total=33 red=3 scope=trial:52a04f549bac how=#554 B2 item 38 back-fill from the grading machine (gates/pairs/jobs/puzzles-in-a-computer-window-at-half-width-switch-to-the-phone-layout-below-a-set-width-2026-11-18.json): break wide-windows-get-the-phone-layout, the switch moved so high (1.7 times the height) that a 1280x800 window gets the phone layout - situation ? of: computer windows 1 FAIL, resize 2 FAIL; real half widths 15/15, kunal761 5/5, computer windows 8/8, resize 4/4
// CONTROL-RECORD: 8b321011 2026-12-01 total=33 red=1 scope=trial:1ee55904684f how=#554 B2 item 38 back-fill from the grading machine (gates/pairs/jobs/puzzles-in-a-computer-window-at-half-width-switch-to-the-phone-layout-below-a-set-width-2026-11-18.json): break no-dead-band-at-square, DSK-12's dead band gone, so a 10px drag either side of square flips the whole page back and forth - situation ? of: resize 1 FAIL; real half widths 15/15, kunal761 5/5, computer windows 8/8, resize 4/4
// CONTROL-RECORD: 5eaba686 2026-12-09 total=33 red=9 scope=trial:7e48510b7978 how=#555 B1 (Sonnet), THE TREE BEFORE (a4f2898a's chess.jsx): the re-pinned phone layout (Hint, Show and Reset under the board, Previous and Next puzzle above it) reads 'mixed' at 960x1080, 840x1050, 720x900 and 375x761 - TC-R368 layout, board-width and the resize walk's precondition red - 24 of 33 pass; the head (trial d6fa9f1d28d8) 33/0
// CONTROL-RECORD: ceea9532 2026-12-22 total=45 red=16 scope=trial:04d10df32761 how=#557 B4 re-pin, THE ROW MISPLACED BACK TO THE TOP ROW (chess.jsx pzShort 'vp.h<700' -> 'vp.h<7000', so every upright phone takes the short-phone layout with Previous and Next above the board, #555 part (c)'s place): TC-R368 layout, row-under-the-buttons and tap-on-Next red at all four phone sizes, board-top red at the three half widths, and the resize walk's precondition; every TC-R369 line, the 44-tall and no-overlap lines and the resize flip and jiggle lines green; the head (trial f2e641adff4a) 45/0
// CONTROL-RECORD: ceea9532 2026-12-22 total=45 red=18 scope=trial:21cf574a38ca how=#557 B4 re-pin, THE COUNT ROW PULLED OVER THE BOARD (pz-count-row given marginTop -80 when not wide; gates/pairs/breaks/222-count-row-over-the-board.diff): TC-R368 layout, row-under-the-buttons, tap-on-Next and on-screen/no-overlap red at all four phone sizes, board-top red at 960x1080, and the resize walk's precondition; every TC-R369 line and the resize flip and jiggle lines green
// CONTROL-RECORD: b48ad83e 2026-12-26 total=45 red=1 scope=trial:afafdb332b7a how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/puzzles-in-a-computer-window-at-half-width-switch-to-the-phone-layout-below-a-set-width-2026-11-18.json, break no-dead-band-at-square: DSK-12's dead band gone, so a 10px drag either side of square flips the whole page back and forth - red: TC-R370; each of them passes on the code as it stands (45 of 45 in the checks' own run, q)
const L=require('../lib');
const Z=require('../drive/puzzles');
const PHONE=[['960x1080',{w:960,h:1080,safe:'',label:'960x1080 half of 1920x1080'}],['840x1050',{w:840,h:1050,safe:'',label:'840x1050 half of 1680x1050'}],['720x900',{w:720,h:900,safe:'',label:'720x900 half of 1440x900'}],['375x761','kunal761']];
const COMPUTER=[['1280x800',{w:1280,h:800,safe:'',label:'1280x800'}],['1920x1080',{w:1920,h:1080,safe:'',label:'1920x1080'}]];
const NAMES=[['prev',/Previous puzzle/],['hint',/Hint/],['show',/Show/],['reset',/Reset/],['next',/Next puzzle/]];
const read=(b)=>b.page.evaluate((names)=>{const out={};for(const [k,src] of names){const re=new RegExp(src);const e=[...document.querySelectorAll('button')].find(x=>re.test((x.getAttribute('aria-label')||'')+' '+(x.innerText||''))&&x.getBoundingClientRect().width>0);
    out[k]=e?(q=>({l:q.left,t:q.top,r:q.right,b:q.bottom}))(e.getBoundingClientRect()):null;}
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0];
  const q=g&&g.getBoundingClientRect();const root=document.getElementById('root');
  const ct=document.querySelector('[data-ct="pz-count-txt"]');
  return {cnt:ct?(ct.innerText||'').trim():null,c:out,bd:q?{l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width}:null,vw:innerWidth,vh:innerHeight,scroll:root?root.scrollHeight-root.clientHeight:0};},NAMES.map(([k,re])=>[k,re.source]));
const kind=(m)=>{const cs=Object.values(m.c);if(!m.bd||cs.some(x=>!x))return 'unknown';if(cs.every(x=>x.l>=m.bd.r-0.5))return 'computer';if(['hint','show','reset'].every(k=>{const x=m.c[k];return x.t>=m.bd.b-0.5&&x.l>=m.bd.l-0.5&&x.r<=m.bd.r+0.5;})&&['prev','next'].every(k=>{const x=m.c[k];return x.t>=Math.max(m.c.hint.b,m.c.show.b,m.c.reset.b)-0.5&&x.l>=m.bd.l-0.5&&x.r<=m.bd.r+0.5;}))return 'phone';
  /* WB6 (batch 18): on a short, square or low page the board comes first: Previous, the count and Next stand in the top row, and the board has the window's whole width */if(['hint','show','reset'].every(k=>m.c[k].t>=m.bd.b-0.5)&&['prev','next'].every(k=>m.c[k].b<=m.bd.t+0.5&&m.c[k].l>=m.bd.l-0.5&&m.c[k].r<=m.bd.r+0.5)&&m.bd.w>=m.vw-0.5)return 'phone, count on top';return 'mixed';};   /* #557 B4: since LY24 the phone layout's Previous and Next are in the count row under the buttons (was: the top row above the board) */   // computer first: there the controls can also sit below the board's bottom edge (1180x1000: board 862 tall, Hint at 903), so 'under' alone does not make a phone layout
const overlap=(a,c)=>a.l<c.r-0.5&&a.r>c.l+0.5&&a.t<c.b-0.5&&a.b>c.t+0.5;
const tidy=(m)=>{const cs=Object.values(m.c).filter(Boolean);const on=cs.every(x=>x.l>=-0.5&&x.t>=-0.5&&x.r<=m.vw+0.5&&x.b<=m.vh+0.5);let ov=0;for(let i=0;i<cs.length;i++){if(m.bd&&overlap(cs[i],m.bd))ov++;for(let j=i+1;j<cs.length;j++)if(overlap(cs[i],cs[j]))ov++;}return {on,ov,scroll:m.scroll};};
L.run(async()=>{
  for(const [nm,geo,want] of [...PHONE.map(x=>[...x,'phone']),...COMPUTER.map(x=>[...x,'computer'])]){
    const id=want==='phone'?'TC-R368':'TC-R369';
    const b=await L.launch({geo:L.geoKey(geo),name:'g222-'+nm});await b.open();let ok=true;try{await Z.states['train'](b);await b.settle(1200);}catch(e){ok=false;L.note(nm+': drive threw '+String(e).slice(0,120));}
    const m=await read(b);const k=kind(m),t=tidy(m),top=nm==='720x900',lay=top?'phone, count on top':want;
    L.say(ok&&!!m.bd&&Object.values(m.c).every(Boolean),nm+' '+id+' PRECONDITION the puzzle board and its five controls are up',{bd:m.bd,c:m.c});
    L.say(k===lay,nm+' '+id+' the '+lay+' layout: '+(top?'Hint, Show and Reset under the board, Previous and Next puzzle in the top row, and the board as wide as the window':want==='phone'?'Hint, Show and Reset under the board and Previous and Next puzzle in the count row under them':'every control right of the board')+' (read: '+k+')',{bd:m.bd,c:m.c});
    if(want==='phone'){const all=['prev','hint','show','reset','next'].every(k=>m.c[k]);const btm=all?Math.max(m.c.hint.b,m.c.show.b,m.c.reset.b):0;
      L.say(all&&['hint','show','reset'].every(k=>m.c[k].l>=m.bd.l-0.5&&m.c[k].r<=m.bd.r+0.5)&&['prev','next'].every(k=>(top?m.c[k].b<=m.bd.t+0.5:m.c[k].t>=btm-0.5)&&m.c[k].l>=m.bd.l-0.5&&m.c[k].r<=m.bd.r+0.5)&&Math.abs(m.c.prev.t-m.c.next.t)<=0.5,nm+' '+id+' and Hint, Show and Reset are inside the board\'s width, Previous and Next puzzle level '+(top?'in the top row':'in the count row under them')+', inside the board\'s width (buttons end '+btm+'; Previous '+(m.c.prev&&m.c.prev.t)+', Next '+(m.c.next&&m.c.next.t)+')',{bd:m.bd,c:m.c});
      const hs=all?['prev','hint','show','reset','next'].map(k=>Math.round((m.c[k].b-m.c[k].t)*10)/10):[];
      L.say(hs.length===5&&hs.every(h=>h>=43.5),nm+' '+id+' every one of the five is at least 44 tall ('+hs.join(', ')+')',hs);
      const WANT_TOP={'960x1080':145,'840x1050':145,'720x900':120/* WB6: 720 wide, was 645 at 145 */,'375x761':226};   /* RE-KEYED [#557 LY37, B20; his A on question 282, gate 591]: a window of this shape has an upright iPad's rule, where the board is as large as the page lets it be (825, 795 and 645 wide, measured on 661e8dfe069e) and starts right under the task card; 219 was measured on f2e641adff4a. 226 at his phone is gate 378's WANT.puzzle */
      L.say(!!m.bd&&Math.abs(m.bd.t-WANT_TOP[nm])<=0.5,nm+' '+id+' the board\'s top is where it was pinned ('+(m.bd&&m.bd.t)+', want '+WANT_TOP[nm]+')',m.bd);
      if(all){await b.page.mouse.click((m.c.next.l+m.c.next.r)/2,(m.c.next.t+m.c.next.b)/2);await b.settle(1200);}
      const m2=await read(b);const same=!!m.bd&&!!m2.bd&&['l','t','r','b'].every(k=>Math.abs(m.bd[k]-m2.bd[k])<=0.5);
      L.say(all&&!!m.cnt&&!!m2.cnt&&m.cnt!==m2.cnt&&same&&kind(m2)===lay,nm+' '+id+' a tap on Next puzzle at its centre moves the count on ("'+m.cnt+'" -> "'+m2.cnt+'"), the board does not jump ('+JSON.stringify(m.bd)+' -> '+JSON.stringify(m2.bd)+') and the layout stays ('+kind(m2)+')',{m:m.bd,m2:m2.bd});}
    L.say(t.on&&t.ov===0&&t.scroll<=1,nm+' '+id+' all five on screen, none over another or the board, and the page does not scroll ('+JSON.stringify(t)+')',t);
    L.say(b.errs.length===0,nm+' '+id+' zero app errors',b.errs.slice(0,2));await b.close();
  }
  { const b=await L.launch({geo:L.geoKey({w:1000,h:1080,safe:'',label:'1000x1080 resize walk'}),name:'g222-resize'});await b.open();let ok=true;try{await Z.states['train'](b);await b.settle(1000);}catch(e){ok=false;}
    const at=async(w,h)=>{await b.page.setViewportSize({width:w,height:h});await b.settle(1200);const a=kind(await read(b));await b.settle(500);const c=kind(await read(b));return a===c?a:'unsettled';};
    const up=[],down=[];for(let w=1000,h=1080;w<=1180;w+=20,h=Math.max(1000,h-10))up.push(await at(w,h));for(let w=1180,h=1000;w>=1000;w-=20,h=Math.min(1080,h+10))down.push(await at(w,h));
    const flips=(s)=>s.slice(1).filter((x,i)=>x!==s[i]).length;
    L.say(ok&&up[0]==='phone'&&up[up.length-1]==='computer'&&down[down.length-1]==='phone','resize TC-R370 PRECONDITION the walk starts in the phone layout, reaches the computer layout and comes back ('+up.join(',')+' | '+down.join(',')+')',{up,down});
    L.say(!up.includes('unsettled')&&!down.includes('unsettled')&&flips(up)===1&&flips(down)===1,'resize TC-R370 the layout changes exactly once each way and holds still at every step ('+flips(up)+' up, '+flips(down)+' down)',{up,down});
    await b.page.setViewportSize({width:1000,height:1000});await b.settle(600);const j0=kind(await read(b));const js=[];
    for(let i=0;i<4;i++)for(const w of [1010,990,1000])js.push(await at(w,1000));
    L.say(js.length===12&&js.every(x=>x===j0),'resize TC-R370 jiggled 10px either side of square it never changes ('+j0+': '+js.join(',')+')',{j0,js});
    L.say(b.errs.length===0,'resize TC-R370 zero app errors',b.errs.slice(0,2));await b.close();
  }
},'222-puzzles-half-width-phone-layout');
