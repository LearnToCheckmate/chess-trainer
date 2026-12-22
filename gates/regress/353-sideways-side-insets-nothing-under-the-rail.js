'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: sideways only (844x390 and 932x430, the wide phones turned, where side insets exist): it reads the landscape rail's layout against the insets.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3', so the app runs its POOLED Stockfish path; the assertions
// read the layout only.
// gates/regress/353-sideways-side-insets-nothing-under-the-rail.js - A PHONE HELD SIDEWAYS WITH REAL SIDE INSETS: THE PUZZLES, REVIEW AND GAME
// SCREENS KEEP EVERY BUTTON AND EVERY WORD CLEAR OF THE TAB RAIL (OR DRAW NO RAIL). TC-R555si1..si4.
// WHY [#555 B2, jobs/landscape-puzzles-panel-runs-7px-under-the-tab-rail-with-real-side-insets-2026-12-08, a filed P1]: measured by an antagonist
// on #554's bundle at 844x390 with insets left 47, right 47, bottom 21 (every notched iPhone sideways): the tab rail grew to 110 wide from x 725
// while the Puzzles column still ran to x 732 - a 7px overlap; elementFromPoint at the right edges of Menu, Next move and Next puzzle returned
// the rail, and 'rating 600' was cut to 'rating 60('. With no insets the rail started at 772 and nothing overlapped, which is all gate 114 runs.
// RE-MEASURED at #555 (seat B2) with this gate's reading: on the #554 tree (61b1c57e's chess.jsx, trial 1b01ed533983) the Puzzles rail is at
// 725..835 at 844x390 and 813..923 at 932x430, and Menu, Next move and Next puzzle each lose their right edge to it; Review and the game draw
// no rail there. On the head (4e3c6dd0, trial 46fc4a4e6749) no screen with a board draws the rail (gate 333's hiding), so nothing can run
// under it. This gate holds that with the insets gate 114 never had.
// THE INSETS: L.launch's realInsets '<top>,<bottom>,<left>,<right>' (CDP Emulation.setSafeAreaInsetsOverride; the left and right values are
// new at #555 B2), so env(safe-area-inset-left/right/bottom) report 47/47/21 and the page pads as on the phone.
// WHAT IT ASSERTS at 844x390 and 932x430 (his 15 Pro Max sideways) with insets 0/21/47/47, on the first puzzle, Review at ply 10 of the Opera
// game, and a new game against the computer:
//  TC-R555si1 DENOMINATOR the screen is reached, the board is measured, and at least 6 buttons are drawn outside the rail.
//  TC-R555si2 the content column ends at or left of the rail's left edge, or no rail is drawn: every button's right edge <= the rail's left.
//  TC-R555si3 every button's whole box hit-tests to itself: its centre and points 2px inside its left, right, top and bottom edges.
//  TC-R555si4 no word is cut: every line box of every visible text (outside a scroller, whose overflow is reached by scrolling) lies inside
//             the screen and clear of the rail.
//  TC-R555si5 zero app errors.
// CT_G991SI_ONLY=<regex on the cell tag, e.g. '844x390 .* puzzles'> runs some cells only.
// KNOW ITS LIMIT: rects in Chromium; corner rounding is not probed (2px in from each edge's middle, not the corners); one state per screen.
// CONTROL-RECORD: cb003dc4 2026-12-10 total=31 red=4 scope=trial:1b01ed533983 how=(run at 33a8a9a4) #555 B2 job B: the #554 tree (61b1c57e's chess.jsx, where the P1 was measured) - TC-R555si2 and TC-R555si3 red on Puzzles at 844x390 (the rail at 725, Menu, Next move and Next puzzle to 732) and 932x430 (the rail at 813, the three to 820); Review and the game green there (no rail). The head 4e3c6dd0 (trial 46fc4a4e6749) reads 31/0
const L=require('../lib');const R=require('../drive/review');
const INS='0,21,47,47';
const ONLY=process.env.CT_G991SI_ONLY?new RegExp(process.env.CT_G991SI_ONLY):null;   // runs the matching cells only (a subset is never the whole gate)
const read=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const bar=document.querySelector('[data-ct="tabbar"]');const rq=bar?bar.getBoundingClientRect():null;const rail=rq&&rq.width>0&&rq.height>innerHeight*0.6?{l:Math.round(rq.left*10)/10,r:Math.round(rq.right*10)/10}:null;
  const vis=(e)=>{const s=getComputedStyle(e);return s.visibility==='visible'&&s.display!=='none'&&parseFloat(s.opacity)>0;};
  const btns=[...document.querySelectorAll('button')].filter(e=>{const q=e.getBoundingClientRect();return q.width>2&&q.height>2&&vis(e)&&!e.closest('[data-ct="tabbar"]');}).map(e=>{const q=e.getBoundingClientRect();
    const pts=[[q.left+2,q.top+q.height/2],[q.right-2,q.top+q.height/2],[q.left+q.width/2,q.top+2],[q.left+q.width/2,q.bottom-2],[q.left+q.width/2,q.top+q.height/2]];
    const miss=pts.filter(([x,y])=>{if(x<0||y<0||x>innerWidth||y>innerHeight)return true;const h=document.elementFromPoint(x,y);return !h||!(h===e||e.contains(h));}).length;
    return {lab:(e.getAttribute('aria-label')||e.innerText||'').replace(/\s+/g,' ').trim().slice(0,20),l:Math.round(q.left),r:Math.round(q.right*10)/10,miss};});
  const inScroller=(e)=>{for(let a=e.parentElement;a&&a.id!=='root';a=a.parentElement){const s=getComputedStyle(a);if(/auto|scroll/.test(s.overflowX)||/auto|scroll/.test(s.overflowY))return true;}return false;};
  const cut=[];
  for(const e of document.querySelectorAll('#root *')){let own=false;for(const c of e.childNodes)if(c.nodeType===3&&c.nodeValue.trim()){own=true;break;}if(!own||!vis(e)||e.closest('[data-ct="tabbar"]')||inScroller(e))continue;
    const rg=document.createRange();rg.selectNodeContents(e);for(const q of rg.getClientRects()){if(!(q.width>0&&q.height>0))continue;
      if(q.left<-0.5||q.right>innerWidth+0.5||(rail&&q.right>rail.l+0.5&&q.left<rail.r)){cut.push((e.innerText||'').trim().slice(0,24)+' '+Math.round(q.left)+'..'+Math.round(q.right));break;}}}
  return {vw:innerWidth,vh:innerHeight,board:g?Math.round(g.getBoundingClientRect().width):0,rail,btns,cut};});
async function go(b,scr){
  if(scr==='puzzles'){await b.tile('Puzzles');await b.settle(900);try{await b.tapText(/^(▶ )?(Continue|Start|Solve|Next puzzle)/i,{wait:900});}catch(e){}await b.settle(1200);}
  else if(scr==='review'){await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,10);await b.settle(900);
    /* #557 B4 (RV42, his Desk 231 A): sideways the move's sentence bubble is up on every move and covers the top bar, the move line (its chips) and the
       three best moves until its x - by his design; the rail and inset sweep reads the screen under it, as he sees it once he hides it */
    const _x=b.page.locator('button[aria-label="Hide the sentence"]:visible');if(await _x.count()){await _x.first().click();await b.settle(500);}}
  else{await b.tile('Play');await b.settle(900);await b.tapText(/^Start game$/);await b.settle(1500);}
}
L.run(async()=>{
  for(const geo of ['w844h390','w932h430'])for(const scr of ['puzzles','review','game']){const tag=L.GEOS[geo].label+' insets '+INS+' '+scr;if(ONLY&&!ONLY.test(tag))continue;
    const b=await L.launch({geo,realInsets:INS,name:'g991si-'+geo+'-'+scr,store:{ct_pool:'3'}});await b.open();let err='',r=null;
    try{await go(b,scr);r=await read(b);}catch(e){err=String(e.message||e).slice(0,140);}
    L.say(!!r&&r.board>=200&&r.btns.length>=6,'TC-R555si1 DENOMINATOR '+tag+': the screen is up, the board '+(r&&r.board)+' wide, '+(r&&r.btns.length)+' buttons outside the rail'+(err?' - '+err:''));
    if(r&&r.btns.length){
      const over=r.rail?r.btns.filter(x=>x.r>r.rail.l+0.5):[];
      L.say(over.length===0,'TC-R555si2 '+tag+': '+(r.rail?'the column ends at or left of the rail at '+r.rail.l+' (rightmost button edge '+Math.max(...r.btns.map(x=>x.r))+')':'no tab rail is drawn')+(over.length?' - under the rail: '+over.map(x=>x.lab+' to '+x.r).join(', '):''),{rail:r.rail,over});
      const bad=r.btns.filter(x=>x.miss>0);
      L.say(bad.length===0,'TC-R555si3 '+tag+': every button\'s whole box hit-tests to itself ('+r.btns.length+' buttons)'+(bad.length?' - not: '+bad.map(x=>x.lab+' ('+x.miss+' of 5 points)').join(', '):''),bad);
      L.say(r.cut.length===0,'TC-R555si4 '+tag+': no word runs off the screen or under the rail'+(r.cut.length?' - '+r.cut.slice(0,5).join('; '):''),r.cut);}
    L.say(b.errs.length===0,'TC-R555si5 '+tag+': zero app errors',b.errs.slice(0,3));
    await b.close();}
},'353-sideways-side-insets-nothing-under-the-rail');
