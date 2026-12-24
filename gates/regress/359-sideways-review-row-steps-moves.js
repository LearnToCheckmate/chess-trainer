'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing here reads an engine number, only the row's buttons.
// gates/regress/359-sideways-review-row-steps-moves.js (placeholder number; the lead numbers it) - SIDEWAYS, GAME REVIEW'S BUTTON ROW STEPS ONE
// MOVE EACH WAY; AUTO-PLAY IS IN THE ... SHEET, AS IT IS UPRIGHT. TC-R555sw1..sw5.
// WHY [#555 B2, item 3 of jobs/antagonist-b-554-p2-set-larger-text-landscape-insets-taps-and-the-result-badge-2026-12-08; his q30 A, 12:06pm EST
// Thu 10 Dec 2026]: the sideways row held First, Auto-play, Last and the key-moment star - no way to step one move. It now holds First, Previous
// move, Next move, Last and the star (and the move count); Auto-play joins First and Last in the ... sheet's top row, as upright. The column is
// 272 wide at 667x375, so something had to move: Auto-play.
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game at ply 10, sideways at 844x390, 667x375 and 932x430 (L.GEOS w844h390, w667h375,
// w932h430), the review's own row ([data-ct="rev-row1"]) and sheet ([data-ct="rev-sheet"]).
//  TC-R555sw1 DENOMINATOR the sideways review is on screen with its row (the move count reads 10/33).
//  TC-R555sw2 the row holds First move, Previous move, Next move, Last move (by aria-label) and no Auto-play.
//  TC-R555sw3 every button in the row is at least 44 tall (sideways the row's buttons are drawn 48) and fits: inside the row's box, inside the window, no two overlapping.
//  TC-R555sw4 Previous move steps 10 -> 9 and Next move 9 -> 10 (the count, read after each tap).
//  TC-R555sw5 the ... sheet's top row holds First move, Auto-play and Last move, and Auto-play is on screen as the sheet opens, a 44 tap that
//             hit-tests to itself. The sheet's own scroll is PRINTED, not asserted (see the note at the line).
//  TC-R555sw6 (batch 17 LY5 part 1, his Desk 196 B) the row is the four steps and the move count with no key-moment star: each step 44 or more
//             wide, the count whole, nothing past the column - at 568x320 too (added to the geometries; since batch 18 LY41, B5, the count stands under
//             the title in the top row there, as the column is 206 wide beside the full board).
//  TC-R555sw7 (same) the star is in the ... sheet, 44 or more, and a tap on it jumps to the next key moment and closes the sheet.
// CONTROL-RECORD: c54ab4ee 2026-12-10 total=19 red=9 scope=trial:3b847e668ab5 how=(run at b8774e6c) #555 B2, the tree before (0cc97027's chess.jsx): the sideways row is First, Auto-play, Last and the star - TC-R555sw2, sw4 and sw5 red at 844x390, 667x375 and 932x430. The tree at b8774e6c (trial 9862c64800d8) reads 19 pass, 0 fail
// CONTROL-RECORD: 8532e572 2026-12-15 total=33 red=8 scope=trial:292011995a53 how=batch 17 LY5 part 1, THE SUBJECT REMOVED: ae6eae65's app.js (the star still in the sideways row, none in the sheet) - TC-R555sw6 red at all four geometries (five buttons: 35.9 each at 667x375 and 568x320, the star among them at 844x390 and 932x430) and TC-R555sw7 red at all four (no star in the sheet); every other line green. Trial 54e92738ffca: 33 pass, 0 fail
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G993_GEOS||'w844h390,w667h375,w932h430,w568h320').split(',');   /* batch 17 LY5 part 1: 568x320 added, the other 250-wide column */
const READ=()=>{const row=document.querySelector('[data-ct="rev-row1"]');const R=(e)=>{const q=e.getBoundingClientRect();return {l:+q.left.toFixed(1),r:+q.right.toFixed(1),t:+q.top.toFixed(1),b:+q.bottom.toFixed(1),h:+q.height.toFixed(1),w:+q.width.toFixed(1)};};
  if(!row)return null;const bs=[...row.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>0).map(e=>({lab:e.getAttribute('aria-label')||'',box:R(e)}));
  const cnt=document.querySelector('[data-ct="rev-count"]');const col=document.querySelector('.ctside');return {row:R(row),bs,count:cnt?(cnt.innerText||'').trim():null,cnt:cnt?{...R(cnt),whole:cnt.scrollWidth<=cnt.clientWidth+0.5}:null,col:col?R(col):null,vw:innerWidth,vh:innerHeight};};
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';
    const b=await L.launch({geo,name:'g993-'+geo,store:{ct_pool:'3'}});await b.open();
    let ok=true;try{await R.importPgn(b,R.PGN_OPERA);await R.startReview(b);await R.goPly(b,10);}catch(e){ok=false;L.note(T+'drive failed: '+String(e).slice(0,120));}
    let m=ok?await b.page.evaluate(READ):null;
    if(!L.say(!!m&&m.count==='10/33',T+'TC-R555sw1 DENOMINATOR the sideways review is on screen with its row at ply 10 ('+(m&&m.count)+')',m&&{count:m.count,n:m.bs.length})){await b.close();continue;}
    const labs=m.bs.map(x=>x.lab);
    L.say(['First move','Previous move','Next move','Last move'].every(x=>labs.includes(x))&&!labs.some(x=>/^(Auto-play|Pause)$/.test(x)),T+'TC-R555sw2 the row holds First, Previous, Next and Last move and no Auto-play: '+labs.join(', '),labs);
    const fits=m.bs.every(x=>x.box.l>=m.row.l-0.5&&x.box.r<=m.row.r+0.5&&x.box.l>=-0.5&&x.box.r<=m.vw+0.5&&x.box.b<=m.vh+0.5)&&m.bs.every((x,i)=>i===0||x.box.l>=m.bs[i-1].box.r-0.5);
    L.say(m.bs.every(x=>x.box.h>=43.5)&&fits,T+'TC-R555sw3 every button is at least 44 tall and fits the row and the window, none overlapping (heights '+m.bs.map(x=>x.box.h).join(',')+'; widths '+m.bs.map(x=>x.box.w).join(',')+'; row '+m.row.l+'..'+m.row.r+')',m.bs);
    /* batch 17 LY5 part 1, his Desk 196 B (1:51am EST Tue 15 Dec 2026): the key-moment star left the sideways row for the ... sheet, so the four
       steps keep their width - 35.9 each with five at 667x375 and 568x320, 46.3 with four (measured on the trial before the change, B option). */
    const colR=m.col?m.col.r:m.vw;
    L.say(!labs.some(x=>/^Next key moment/.test(x))&&m.bs.length===4&&m.bs.every(x=>x.box.w>=43.5)&&!!m.cnt&&m.cnt.whole&&m.cnt.r<=colR+0.5&&m.bs.every(x=>x.box.r<=colR+0.5),T+'TC-R555sw6 the row is the four steps and the move count, with no key-moment star: each step 44 or more wide ('+m.bs.map(x=>x.box.w).join(', ')+'), the count whole ('+(m.cnt&&m.cnt.w)+' wide) and nothing past the column ('+colR+')',{bs:m.bs,cnt:m.cnt,col:m.col});
    const tapLab=async(lab)=>{const l=b.page.locator('[data-ct="rev-row1"] button[aria-label="'+lab+'"]');if(!(await l.count()))return false;await l.first().click();await b.settle(500);return true;};
    const p1=await tapLab('Previous move');const c1=(await b.page.evaluate(READ)).count;
    const n1=await tapLab('Next move');const c2=(await b.page.evaluate(READ)).count;
    L.say(p1&&n1&&c1==='9/33'&&c2==='10/33',T+'TC-R555sw4 Previous move steps 10 -> '+c1+' and Next move steps back to '+c2,{p1,n1,c1,c2});
    let sh=null;try{await b.tapCt('rev-more',600);sh=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-sheet"]');const n=document.querySelector('[data-ct="rev-sheet-nav"]');
      const ap=n&&n.querySelector('button[aria-label="Auto-play"]');const q=ap&&ap.getBoundingClientRect();const h=q&&document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
      return s?{nav:n?[...n.querySelectorAll('button')].map(e=>e.getAttribute('aria-label')):[],apOnScreen:!!q&&q.top>=0&&q.bottom<=innerHeight&&!!h&&(h===ap||ap.contains(h)),apH:q?+q.height.toFixed(1):null,sh:s.scrollHeight,ch:s.clientHeight}:null;});}catch(e){L.note(T+'sheet not opened: '+String(e).slice(0,80));}
    L.say(!!sh&&JSON.stringify(sh.nav.slice(0,3))===JSON.stringify(['First move','Auto-play','Last move'])&&sh.apOnScreen&&sh.apH>=43.5,T+'TC-R555sw5 the ... sheet\'s top row is First move, Auto-play, Last move (batch 17 LY5: then the key-moment star), and Auto-play is on screen as the sheet opens, a 44 tap that hit-tests to itself ('+(sh?sh.nav.join(', ')+'; '+sh.apH:'no sheet')+')',sh);
    /* KNOWN AND ROUTED, NOT ASSERTED: the sheet gains the 46 row, so it scrolls a little more. Measured on the tree before (trial 3b847e668ab5):
       406 in 377 at 844x390 and 447 in 366 at 667x375 (both already scrolling) and 406 in 406 at 932x430 (fitting); printed here every run. */
    if(sh)L.note(T+'the ... sheet reads '+sh.sh+' in '+sh.ch+(sh.sh>sh.ch+1?' (it scrolls by '+(sh.sh-sh.ch)+')':' (it fits)'));
    /* batch 17 LY5 part 1: the star is in the sheet and still jumps to the next key moment (from ply 10 of the Opera game, the first key ply after 10) */
    {const k=await b.page.evaluate(()=>{const n=document.querySelector('[data-ct="rev-sheet-nav"]');const e=n&&[...n.querySelectorAll('button')].find(x=>/^Next key moment/.test(x.getAttribute('aria-label')||''));if(!e)return null;const q=e.getBoundingClientRect();return {lab:e.getAttribute('aria-label'),w:+q.width.toFixed(1),h:+q.height.toFixed(1),on:q.top>=0&&q.bottom<=innerHeight};});
     const c0=(await b.page.evaluate(READ)).count;let c3=null,shut=null;
     if(k){await b.page.locator('[data-ct="rev-sheet-nav"] button[aria-label^="Next key moment"]').first().click().catch(()=>{});await b.settle(600);c3=(await b.page.evaluate(READ)).count;shut=await b.page.evaluate(()=>!document.querySelector('[data-ct="rev-sheet"]'));}
     const p0=c0?parseInt(c0):null,p3=c3?parseInt(c3):null;
     L.say(!!k&&k.on&&k.h>=43.5&&k.w>=43.5&&p0!=null&&p3!=null&&p3>p0&&shut,T+'TC-R555sw7 the key-moment star is in the ... sheet ('+(k&&k.lab)+', '+(k&&(k.w+'x'+k.h))+') and a tap on it jumps to the next key moment ('+c0+' -> '+c3+') and closes the sheet',{k,c0,c3,shut});}
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'zero app errors',b.errs.slice(0,2));
    await b.close();
  }
},'359-sideways-review-row-steps-moves');
