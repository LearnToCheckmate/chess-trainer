'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; what is read is the grade sheet's
// layout and the line card's close button, not the engine's numbers.
// gates/regress/324-move-sheet-close-on-header-line.js - THE MOVE SHEET'S CLOSE X IS ON ITS HEADER LINE, NOT ON A ROW OF ITS OWN. TC-R555b3h..l.
//
// WHY [#555 B3; jobs/the-move-sheet-close-x-goes-on-its-header-line-2026-12-04]: Kunal, 7:42am Fri 4 Dec, on Game review (33.Bxe8?!): "The cross
// on the moves row takes up an entire row which is a waste of space. We should use the entire rest of the row for text". The grade sheet
// (rev-grade-sheet) drew its X (rev-grade-close) alone in a 44 row above the header line (rev-move-line: the move, its grade, the best move);
// it now sits at that line's right end and the line keeps 38px clear for it. The line cards' close X (rev-line-close, drawn 36x44) was
// checked the same way: it is tapped over 44x44 now (ct-hit44), drawn the same.
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game, at kunal761 (375x761, insets 51/31), the Home Screen app shape
// (L.HOME_SCREEN_APP: 375x812 shell, real CDP-free insets 51/31) and se (320x568). Plies 10 (5...dxe5), 20 (10.Nxb5) and 33 (17.Rd8#).
//  TC-R555b3h DENOMINATOR the sheet is up with its X and its header line, and the line has chips in it.
//  TC-R555b3i the X shares the header line: its vertical centre lies inside the line's FIRST ROW (within 4 of that row's centre; the chips wrap
//      in the sheet, and at 375 10...cxb5's best-move chip and count take a second row before and after), and the line is the
//      first thing in the sheet (its top within 10 of the sheet's top: 8 padding + 1 border), so there is no row above it.
//  TC-R555b3j nothing overlaps or is clipped: no chip or text box in the line intersects the X, every one ends left of the X, and the line does
//      not overflow its own box (scrollWidth <= clientWidth).
//  TC-R555b3k the X takes a tap over at least 44 down its centre line and 44 across it (elementFromPoint, 0.5px steps).
//  TC-R555b3l the line card's close X (a card opened by a tap on line 1) takes a tap over at least 44 by 44, and the Next-move button beside it
//      still takes its own centre.
// KNOW ITS LIMIT: headless Chromium, normal text size; the Opera Game's three plies, not his 33.Bxe8 (his game is not a fixture).
// ON THE REAL TREE: 43 pass, 0 fail on trial c67a8f403a60 (50a15130 + this change), 8 Dec 2026. At kunal761 the sheet is 36 shorter at 5...dxe5
// (127.8 -> 91.8) and 17.Rd8# (110.9 -> 74.9), 28 at 10...cxb5 (its best-move chip and count wrap to a second row, before and after).
// CONTROL-RECORD: 82171a14 2026-12-08 total=43 red=30 scope=trial:6d055e6fa0f0 how=#555 B3, the tree before (the X on a 44 row of its own, marginBottom -14; the line card's X tapped over 36 wide): TC-R555b3i red at all 9 (X centre 30 above the line's, the first row a bare DIV 45 below the sheet's top), TC-R555b3j red at all 9 (at 10...cxb5 the X overlaps 'best Qb4+'), TC-R555b3k red at all 9 (the line covers the X's lower 8: tap 36 tall), TC-R555b3l red at all 3 (36.5 wide) [cited at 82171a14, the first commit carrying the gate under its number; run at 50a15130, the head before the gate was committed; its L.say lines are identical at every commit of its history (log --follow), #555 B2 batch 16]
const L=require('../lib');const RV=require('../drive/review');
const APP=Object.assign({},L.HOME_SCREEN_APP,{store:Object.assign({ct_pool:'3'},L.HOME_SCREEN_APP.store)});
const RUNS=(process.env.CT_G9XX_GEOS||'kunal761,app,se').split(',').map(g=>[g,g==='app'?L.geoOpts(APP):{geo:g,store:{ct_pool:'3'}}]);
const PLIES=[10,20,33];
const readSheet=(b)=>b.page.evaluate(()=>{const R=(e)=>{const q=e.getBoundingClientRect();return {l:+q.left.toFixed(1),t:+q.top.toFixed(1),r:+q.right.toFixed(1),b:+q.bottom.toFixed(1),w:+q.width.toFixed(1),h:+q.height.toFixed(1)};};
  const sh=document.querySelector('[data-ct="rev-grade-sheet"]');if(!sh)return null;const x=sh.querySelector('[data-ct="rev-grade-close"]');const ml=sh.querySelector('[data-ct="rev-move-line"]');
  if(!x||!ml)return {sheet:R(sh),x:x?R(x):null,ml:ml?R(ml):null};
  const xr=x.getBoundingClientRect();const kids=[...ml.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;});
  const hits=kids.filter(e=>{const q=e.getBoundingClientRect();return q.left<xr.right-0.5&&q.right>xr.left+0.5&&q.top<xr.bottom-0.5&&q.bottom>xr.top+0.5;}).map(e=>(e.textContent||e.tagName).trim().slice(0,16));
  const maxR=Math.max(0,...kids.map(e=>e.getBoundingClientRect().right));
  /* the line's FIRST ROW: the chips wrap in the sheet (flexWrap), so the X belongs on the row the move starts, not the box's middle */
  const mt=ml.getBoundingClientRect().top;const row1=[...ml.children].map(e=>e.getBoundingClientRect()).filter(q=>q.height>0&&q.top<mt+16);const r1b=row1.length?Math.max(...row1.map(q=>q.bottom)):mt;
  const first=[...sh.children].find(e=>{const s=getComputedStyle(e);return s.position!=='absolute'&&s.position!=='fixed'&&e.getBoundingClientRect().height>0;});
  const scan=(e,vert)=>{const q=e.getBoundingClientRect();let n=0;if(vert){const cx=q.left+q.width/2;for(let y=q.top-20;y<=q.bottom+20;y+=0.5){const h=document.elementFromPoint(cx,y);if(h&&(h===e||e.contains(h)))n+=0.5;}}else{const cy=q.top+q.height/2;for(let xx=q.left-20;xx<=q.right+20;xx+=0.5){const h=document.elementFromPoint(xx,cy);if(h&&(h===e||e.contains(h)))n+=0.5;}}return n;};
  return {sheet:R(sh),x:R(x),ml:R(ml),nKids:kids.length,hits,maxR:+maxR.toFixed(1),over:ml.scrollWidth-ml.clientWidth,first:first?(first.getAttribute('data-ct')||first.tagName):null,r1:[+mt.toFixed(1),+Math.max(r1b,mt+32).toFixed(1)],tapV:scan(x,true),tapH:scan(x,false),txt:(ml.innerText||'').replace(/\s+/g,' ').slice(0,40)};});
const readLineX=(b)=>b.page.evaluate(()=>{const x=document.querySelector('[data-ct="rev-line-close"]');const nx=document.querySelector('[data-ct="rev-line-next"]');if(!x)return null;
  const scan=(e,vert)=>{const q=e.getBoundingClientRect();let n=0;if(vert){const cx=q.left+q.width/2;for(let y=q.top-20;y<=q.bottom+20;y+=0.5){const h=document.elementFromPoint(cx,y);if(h&&(h===e||e.contains(h)))n+=0.5;}}else{const cy=q.top+q.height/2;for(let xx=q.left-20;xx<=q.right+20;xx+=0.5){const h=document.elementFromPoint(xx,cy);if(h&&(h===e||e.contains(h)))n+=0.5;}}return n;};
  const q=x.getBoundingClientRect();let nxOk=false;if(nx){const r=nx.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);nxOk=!!h&&(h===nx||nx.contains(h));}
  return {w:+q.width.toFixed(1),h:+q.height.toFixed(1),tapV:scan(x,true),tapH:scan(x,false),nxOk};});
L.run(async()=>{
  for(const [gn,opts] of RUNS){const b=await L.launch(Object.assign({name:'g324-'+gn},opts));await b.open();
    if(gn===RUNS[0][0])L.note('bundle on the page: '+(await b.stamp()));
    let err=null;try{await RV.importPgn(b,RV.PGN_OPERA,180000);await RV.startReview(b);await b.settle(800);}catch(e){err=String(e.message||e).slice(0,160);}
    for(const p of PLIES){const T=gn+' ply '+p+': ';let m=null;
      try{if(!err){await RV.goPly(b,p);await RV.gradeSheet(b,true);await b.settle(500);m=await readSheet(b);}}catch(e){err=String(e.message||e).slice(0,160);}
      L.say(!err&&!!m&&!!m.x&&!!m.ml&&m.nKids>0,T+'TC-R555b3h DENOMINATOR the grade sheet is up with its X and its header line ('+(m&&m.txt)+'), '+(m?m.nKids:0)+' boxes in the line',err||m);
      if(!m||!m.x||!m.ml)continue;
      const xc=(m.x.t+m.x.b)/2,lc=(m.r1[0]+m.r1[1])/2;
      L.say(xc>=m.r1[0]&&xc<=m.r1[1]&&Math.abs(xc-lc)<=4&&m.first==='rev-move-line'&&m.ml.t-m.sheet.t<=10,T+'TC-R555b3i the X shares the header line: X centre '+xc.toFixed(1)+', the line\'s first row '+m.r1[0]+'-'+m.r1[1]+' (centre '+lc.toFixed(1)+', the line '+m.ml.t+'-'+m.ml.b+'); the first row of the sheet is '+m.first+', its top '+(m.ml.t-m.sheet.t).toFixed(1)+' below the sheet\'s',{x:m.x,ml:m.ml,r1:m.r1,sheet:m.sheet,first:m.first});
      L.say(m.hits.length===0&&m.maxR<=m.x.l+0.5&&m.over<=0,T+'TC-R555b3j nothing in the line overlaps or runs under the X (overlapping '+m.hits.length+', rightmost box ends '+m.maxR+' against the X at '+m.x.l+'), and the line is not cut (overflow '+m.over+')',{hits:m.hits,maxR:m.maxR,x:m.x,over:m.over});
      L.say(m.tapV>=44&&m.tapH>=44,T+'TC-R555b3k the X takes a tap over '+m.tapV+' tall by '+m.tapH+' wide (at least 44 each; drawn '+m.x.w+'x'+m.x.h+')',{tapV:m.tapV,tapH:m.tapH});}
    /* the line card's close X: close the sheet, wait for the three lines, open line 1 */
    let lx=null,lerr=null;
    try{await RV.gradeSheet(b,false);await RV.goPly(b,10);await RV.gradeSheet(b,false);   /* 17.Rd8# has no lines (the game is over): back to ply 10 */
      await b.page.waitForFunction(()=>[...document.querySelectorAll('[data-ct="rev-lines"][data-state="ready"]')].some(e=>e.getBoundingClientRect().height>0),null,{timeout:90000});
      await b.page.locator('[data-ct="rev-line-card"]').first().click();await b.settle(700);lx=await readLineX(b);}catch(e){lerr=String(e.message||e).slice(0,160);}
    L.say(!lerr&&!!lx&&lx.tapV>=44&&lx.tapH>=44&&lx.nxOk,gn+': TC-R555b3l the line card\'s close X takes a tap over '+(lx&&lx.tapV)+' tall by '+(lx&&lx.tapH)+' wide (at least 44 each; drawn '+(lx&&(lx.w+'x'+lx.h))+'), and Next-move beside it still takes its own centre ('+(lx&&lx.nxOk)+')',lerr||lx);
    L.say(b.errs.length===0,gn+': zero app errors',b.errs.slice(0,3));await b.close();}
},'324-move-sheet-close-on-header-line');
