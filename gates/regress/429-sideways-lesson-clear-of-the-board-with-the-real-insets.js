'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; a lesson's board, rows and sheets use no engine number here.
// gates/regress/429-sideways-lesson-clear-of-the-board-with-the-real-insets.js - A PHONE HELD SIDEWAYS WITH ITS REAL SAFE-AREA INSETS: THE LESSON'S
// FOOT STARTS RIGHT OF THE BOARD, THE COLUMN AND ITS ROWS FIT ABOVE AND INSIDE IT, AND EVERY SHEET OPENS OVER IT. TC-LS12k..q.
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
//            button's box: on his phone it lies inside the right inset band, as his picture 5c draws it (see KNOW ITS LIMIT).
//  TC-LS12n  the icon row follows the foot's MEASURED width: 360 or more of foot - the demo's seven [Back a move, Now I'll try it, Play or
//            pause, Analyze this line, More for this lesson, Flip board, Forward a move]; under 360 - five, with Flip board and Analyze this
//            line in the More sheet; practice [Hints, Try again (Next lesson at Complete!), Analyze this line, More for this lesson, Flip
//            board]; the words Previous and Next are drawn from 330 of foot.
//  TC-LS12o  the More sheet is over the foot: each of its rows - every button in it, named in the line - is the element under its own centre
//            and under a point 6 in from its right end. A row in view when the sheet opens is read where it lies; a row under the fold is
//            brought just into view first (the least scroll that shows it, which leaves it at the sheet's foot - the band the foot covered).
//            The Flip board row is named apart, because it is the row the audit found covered.
//  TC-LS12p  the lesson list (Lesson N of M): the same for every lesson row in it and its close button.
//  TC-LS12q  the menu: the same for every button in the menu sheet.
//  TC-LS12r  the board does not move: at every reading of the walk it is the rectangle the tree before measured (b6eb08c4, trial 7988c501ed7a).
//  and zero app errors.
// THE SHEET ROWS ARE FOUND BY WHAT THIS BUILD DID NOT ADD (#432's rule): the More sheet through its Flip board row (data-ct lesson-more-flip,
// there since #554), the list through lesson-pick (LS12) and the menu through menu-sheet (#373); the fix adds no hook.
// KNOW ITS LIMIT, SAID PLAINLY: rects and elementFromPoint in headless Chromium - a real phone's rounded corners and its Dynamic Island are
// not drawn here, so 'the last button lies in the right inset band' is his look on his phone, not something this gate can clear; one lesson
// (the Italian Game, played as White), four states of it; the note's bubble is gate 398's (TC-LS12d/e) and is not re-read; upright is not
// read (nothing in the fix is reached there: gate 398 TC-LS12i, gates 387 and 409 hold it).
// CT_G429_CELLS narrows a run to some cells, separated by ';' (the insets carry commas), e.g. 'w812h375+0,21,47,47;w568h320' - a subset is
// never the whole gate.
// CONTROLS: gates/pairs/jobs/sideways-lessons-take-3-the-footer-under-the-right-column-the-note-in-the-bubble-and-the-lesson-row-2026-12-20--the-audit-gap-of-23-dec.json
// (breaks foot-left-ignores-the-inset, more-sheet-under-the-foot, column-keeps-the-bottom-inset, foot-width-worked-out and, for the two lines the
// tree before cannot redden because the lesson list and the menu were never under the foot, list-and-menu-under-the-foot), and the tree before:
// CONTROL-RECORD: bff5f9d5 2026-12-23 total=195 red=53 scope=trial:7988c501ed7a how=#557 B5, THE TREE BEFORE (b6eb08c4's chess.jsx; this gate as at bff5f9d5, whose L.say lines are today's): TC-LS12k red at 812x375, 844x390 and 761x375 with the insets in all four states and on both sides (the foot 32 across and 123 down over the board; h1, h2 and h3 - a8, a7 and a6 as Black - under it) and at 1280x600 with a left inset only (8.5 over); TC-LS12l red at those three inset cells in all four states (the More below chip 250..270 under a foot whose top is 252); TC-LS12o red at all six full cells at the demo's end and in practice, the bare cells too (the sheet z 470 under the foot's 471: Flip board's right end, and on his phone its centre, under the foot's buttons) - 50 reds; the other 3 are TC-LS12r at the three cells whose board pin was read from this very run and written after it; j, m, n, p, q and every zero-errors line green there. The fixed tree (trial ef17ff7d63df, this gate at b195f12c): 195 pass, 0 fail
const L=require('../lib');const D=require('../drive/lesson');
const INS='0,21,47,47';
const CELLS=[{g:'w812h375',ins:INS},{g:'w844h390',ins:INS},{g:'w761h375',ins:INS},{g:'w761h375'},{g:'w667h375'},{g:'w568h320'},{g:'w1280h600',ins:'0,0,47,0',quick:true}];
const key=C=>C.g+(C.ins?'+'+C.ins:'');
const label=C=>C.g.replace(/^w(\d+)h(\d+)$/,'$1x$2')+(C.ins?'+'+C.ins:'');
const ONLY=(process.env.CT_G429_CELLS||'').split(';').map(s=>s.trim()).filter(Boolean);
// the board as the tree before (b6eb08c4, trial 7988c501ed7a) measured it at each cell, [left, top, width]
const BOARD={'w812h375+0,21,47,47':[50,0,375],'w844h390+0,21,47,47':[50,0,390],'w761h375+0,21,47,47':[50,0,375],'w761h375':[3,0,375],'w667h375':[3,0,375],'w568h320':[3,21,278],'w1280h600+0,0,47,0':[96.5,0,600]};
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
  const rows=[...panel.querySelectorAll('button')].filter(vis);const out=[];
  for(const e of rows){const p0=panel.getBoundingClientRect();let r=e.getBoundingClientRect();
    const inView=r.top>=Math.max(0,p0.top)-0.5&&r.bottom<=Math.min(innerHeight,p0.bottom)+0.5;let moved=false;
    if(!inView){e.scrollIntoView({block:'nearest',inline:'nearest'});r=e.getBoundingClientRect();moved=true;}
    const at=(x,y)=>{if(x<0||y<0||x>=innerWidth||y>=innerHeight)return {ok:false,by:'off the window'};const h=document.elementFromPoint(x,y);const ok=!!h&&e.contains(h);return {ok,by:ok?'':who(h)};};
    const c=at(r.left+r.width/2,r.top+r.height/2),en=at(r.right-Math.min(6,r.width/4),r.top+r.height/2);
    out.push({name:((e.innerText||'').replace(/\s+/g,' ').trim()||e.getAttribute('aria-label')||e.getAttribute('data-ct')||'?').slice(0,30),ct:e.getAttribute('data-ct')||'',l:r1(r.left),r:r1(r.right),t:r1(r.top),b:r1(r.bottom),moved,c:c.ok,cBy:c.by,e:en.ok,eBy:en.by});}
  const pr=panel.getBoundingClientRect(),fr=foot?foot.getBoundingClientRect():null;
  return {open:true,rows:out,panel:{l:r1(pr.left),t:r1(pr.top),r:r1(pr.right),b:r1(pr.bottom)},z:getComputedStyle(back).zIndex,footZ:foot?getComputedStyle(foot).zIndex:null,footTop:fr?r1(fr.top):null};};
const inter=(a,b)=>!!a&&!!b&&a.l<b.r-0.5&&b.l<a.r-0.5&&a.t<b.b-0.5&&b.t<a.b-0.5;
const inBox=(x,o)=>!!x&&!!o&&x.l>=o.l-0.5&&x.r<=o.r+0.5&&x.t>=o.t-0.5&&x.b<=o.b+0.5;
const overlap=a=>{for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];if(p.l<q.r-0.5&&q.l<p.r-0.5&&p.t<q.b-0.5&&q.t<p.b-0.5)return p.a+' / '+q.a;}return null;};
const sameB=(a,b)=>!!a&&!!b&&['l','t','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);
const DEMO7=['Back a move',"Now I'll try it",'Play or pause','Analyze this line','More for this lesson','Flip board','Forward a move'];
const DEMO5=['Back a move',"Now I'll try it",'Play or pause','More for this lesson','Forward a move'];
const PRAC=['Hints','Try again','Analyze this line','More for this lesson','Flip board'];
const PRAC_END=['Hints','Next lesson','Analyze this line','More for this lesson','Flip board'];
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
const both=async(b)=>{const o={w:null,bk:null,how:null,err:null};
  try{o.w=await b.page.evaluate(READ);o.how=await flipBoard(b);if(o.how){const m=await b.page.evaluate(READ);if(m&&m.flip!==o.w.flip)o.bk=m;
      await flipBoard(b);const back=await b.page.evaluate(READ);if(back&&back.flip!==o.w.flip){await flipBoard(b);}}}catch(e){o.err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  return o;};
const openSheet=async(b,kind)=>{let s=null,err=null;
  try{const ok=kind==='more'?await tapIn(b,'[data-ct="lesson-footer"]','More for this lesson'):kind==='pick'?await tapIn(b,'[data-ct="lesson-footer"]','lesson-count'):await tapIn(b,'[data-ct="lesson-top"]','Menu and settings');
    if(!ok)err='its opener is not on screen';else{await b.settle(350);s=await b.page.evaluate(SHEET,kind);}}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  try{await closeSheet(b,kind);}catch(e){}
  return {s,err};};
L.run(async()=>{
  for(const C of CELLS){if(ONLY.length&&!ONLY.includes(key(C)))continue;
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
        await b.settle(600);await b.page.waitForFunction(()=>!/Line learned \u00b7 flawless/.test(document.body.innerText||''),null,{timeout:6000}).catch(()=>{});await b.settle(300);rd['practice-end']=await both(b);});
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
      {const all=[...w.ib,...w.cb];const n=all.length;const sized=n>=6&&all.every(x=>Math.abs(x.h-44)<=0.5&&x.w>=43.5);const inside=n>=6&&all.every(x=>inBox(x,w.foot));
        const own=n>=6&&all.every(x=>x.own);const bar=n>=6&&all.every(x=>x.b<=w.vh-botIns+0.5);const ov=overlap(all);const under=!!w.irow&&!!w.crow&&w.crow.t>=w.irow.b-0.5;
        const foot=Math.abs(w.foot.b-w.vh)<=0.5&&w.foot.r<=w.vw+0.5;const last=w.ib[w.ib.length-1];const minW=n?Math.min(...all.map(x=>x.w)):0;
        const bad=all.filter(x=>!(Math.abs(x.h-44)<=0.5&&x.w>=43.5&&inBox(x,w.foot)&&x.own&&x.b<=w.vh-botIns+0.5)).map(x=>x.a.replace(/:.*/,'')+' '+x.w+'x'+x.h+' at '+x.l+'..'+x.r+(x.own?'':' under '+x.by));
        L.say(sized&&inside&&own&&bar&&!ov&&under&&foot,P+'TC-LS12m the rows fit: '+w.ib.length+' icon buttons and '+w.cb.length+' in the lesson row, each 44 tall and at least 44 wide (the narrowest '+minW+'), inside the foot '+box(w.foot)+' ('+w.foot.w+' wide), under their own centres, the lesson row under the icon row, all ending at or above '+(w.vh-botIns)+' (the bottom inset '+botIns+'); the foot ends at the window\'s foot and inside its '+w.vw+'; the last icon button ('+(last?last.a:'?')+') is '+box(last)+(bad.length?' - NOT: '+bad.join('; '):'')+(ov?' - OVERLAP '+ov:''),{ib:w.ib.map(x=>[x.a,x.l,x.r,x.t,x.b]),cb:w.cb.map(x=>[x.a.replace(/:.*/,''),x.l,x.r,x.t,x.b])});}
      // (m) the icon row for the foot's measured width
      {const fw=w.foot.w;const prac=/^practice/.test(st);const want=prac?(st==='practice-end'?PRAC_END:PRAC):(fw>=360?DEMO7:DEMO5);const got=w.ib.map(x=>x.a.replace(/^Next lesson.*$/,'Next lesson'));
        const cb=w.cb;const row3=cb.length===3&&/^Previous lesson/.test(cb[0].a)&&/^Lesson \d+ of \d+, .+: choose a lesson$/.test(cb[1].a)&&/^Next lesson/.test(cb[2].a);
        const words=row3&&cb[0].tx==='Previous'&&cb[2].tx==='Next',noWords=row3&&cb[0].tx===''&&cb[2].tx==='';   /* the arrow alone, or the arrow and exactly its word: anything else is neither */const wordsOk=fw>=330?words:noWords;
        L.say(JSON.stringify(got)===JSON.stringify(want)&&row3&&wordsOk,P+'TC-LS12n the foot measures '+fw+' wide, so the icon row is ['+want.join(', ')+'] - it is ['+got.join(', ')+']; the lesson row is ['+cb.map(x=>x.a.replace(/:.*/,'')).join(', ')+'] with the words Previous and Next '+(fw>=330?'drawn (330 or more of foot)':'not drawn (under 330 of foot)')+' - '+(words?'drawn':noWords?'not drawn':'ONE OF THE TWO'),{fw,got,want});}
    }
    if(!C.quick){
      L.say(chipSeen.length>=1,T+'TC-LS12l DENOMINATOR the More below chip was drawn, so its place was read, in '+chipSeen.length+' of the '+STATES.length+' states ('+(chipSeen.join(', ')||'none')+')',chipSeen);
      // (n) the More sheet, in the demo and in practice
      for(const st of ['demo-end','practice-m0']){const P=T+st+': ';const x=sh[st+' more'];const s=x&&x.s;
        if(!s||!s.open){L.say(false,P+'TC-LS12o NOT READ - the More sheet did not open'+(x&&x.err?' ('+x.err+')':'')+(errs[st]?' - '+errs[st]:''),null);continue;}
        const rows=s.rows;const flip=rows.find(r=>r.ct==='lesson-more-flip');const menu=rows.find(r=>/^Menu and settings$/.test(r.name));const bad=rows.filter(r=>!r.c||!r.e);
        const five=st==='demo-end'&&rd[st]&&rd[st].w&&rd[st].w.ib.length===5;const ana=rows.some(r=>r.ct==='lesson-sheet-analyze');
        L.say(rows.length>=5&&!!flip&&!!menu&&bad.length===0&&(!five||ana)&&(st!=='demo-end'||five||!ana),P+'TC-LS12o the More sheet (z '+s.z+') is over the foot (z '+s.footZ+'): each of its '+rows.length+' rows is the element under its own centre and under a point 6 in from its right end ['+rows.map(r=>r.name).join('; ')+']; the Flip board row '+(flip?flip.l+'..'+flip.r+' x '+flip.t+'..'+flip.b+' '+(flip.c&&flip.e?'takes both':'DOES NOT: its centre is '+(flip.c?'its own':'under '+flip.cBy)+', its right end '+(flip.e?'its own':'under '+flip.eBy)):'IS MISSING')+(st==='demo-end'?(five?'; the icon row being five, the sheet carries Analyze this line ('+(ana?'it does':'IT DOES NOT')+')':'; the icon row being seven, the sheet does not repeat Analyze this line ('+(ana?'IT DOES':'it does not')+')'):'')+(bad.length?' - NOT THEMSELVES: '+bad.map(r=>r.name+' ('+(r.c?'':'centre under '+r.cBy)+(r.c||r.e?'':', ')+(r.e?'':'right end under '+r.eBy)+')').join('; '):''),{z:s.z,footZ:s.footZ,bad:bad.map(r=>[r.name,r.l,r.r,r.t,r.b,r.cBy,r.eBy])});}
      // (o) the lesson list and (p) the menu
      for(const [id,kind,what,min] of [['p','pick','the lesson list',10],['q','menu','the menu',6]]){const P=T+'demo-end: ';const x=sh['demo-end '+kind];const s=x&&x.s;
        if(!s||!s.open){L.say(false,P+'TC-LS12'+id+' NOT READ - '+what+' did not open'+(x&&x.err?' ('+x.err+')':''),null);continue;}
        const rows=s.rows;const bad=rows.filter(r=>!r.c||!r.e);const close=rows.find(r=>kind==='pick'?r.ct==='lesson-pick-close':/^(Close|\u2715)$/.test(r.name));
        const names=rows.length>14?rows.slice(0,4).map(r=>r.name).join('; ')+'; ... '+(rows.length-7)+' more ...; '+rows.slice(-3).map(r=>r.name).join('; '):rows.map(r=>r.name).join('; ');
        L.say(rows.length>=min&&!!close&&bad.length===0,P+'TC-LS12'+id+' '+what+' (z '+s.z+') is over the foot (z '+s.footZ+'): each of its '+rows.length+' buttons is the element under its own centre and under a point 6 in from its right end ['+names+']'+(close?'':' - ITS CLOSE BUTTON IS MISSING')+(bad.length?' - NOT THEMSELVES: '+bad.slice(0,8).map(r=>r.name+' ('+(r.c?'':'centre under '+r.cBy)+(r.c||r.e?'':', ')+(r.e?'':'right end under '+r.eBy)+')').join('; '):''),{z:s.z,n:rows.length,bad:bad.slice(0,8).map(r=>[r.name,r.l,r.r,r.t,r.b,r.cBy,r.eBy])});}
    }
    // (q) the board
    {const b0=boards[0]&&boards[0][1];const moved=boards.filter(x=>!sameB(x[1],b0)).map(x=>x[0]+' '+box(x[1]));const at=!!b0&&(pin?(Math.abs(b0.l-pin[0])<=0.5&&Math.abs(b0.t-pin[1])<=0.5&&Math.abs(b0.w-pin[2])<=0.5):false);
      L.say(boards.length>=(C.quick?2:8)&&moved.length===0&&at,T+'TC-LS12r the board does not move: '+(b0?b0.l+','+b0.t+' '+b0.w+' wide':'UNREAD')+' at each of the '+boards.length+' readings of the walk'+(moved.length?' - MOVED: '+moved.join('; '):'')+(pin?' (the tree before: '+pin.join(',')+')':' (NO PIN FOR THIS CELL)'),{board:b0,pin});}
    L.say(b.errs.length===0,T+'TC-LS12 zero app errors',b.errs.slice(0,3));await b.close();
  }
},'429-sideways-lesson-clear-of-the-board-with-the-real-insets');
