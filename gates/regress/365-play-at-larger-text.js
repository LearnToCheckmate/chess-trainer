'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3', so the app runs its POOLED Stockfish path; the reply to the
// two moves played is whatever the engine says and nothing here reads it beyond "four plies are on the board" (the layout is what is measured).
// gates/regress/365-play-at-larger-text.js (placeholder number; the lead numbers it) - A GAME AGAINST THE COMPUTER AT LARGER TEXT: THE BOARD STAYS
// WHOLE AND STEADY, NO ROW IS PUSHED OFF THE SCREEN AND THE PAGE DOES NOT SCROLL. TC-R555pl1..pl5.
// WHY [#555 B1, job 118, jobs/the-suite-varies-seven-geometries-and-exactly-one-font-so-no-gate-covers-a-larger-accessibility-font-2026-10-06]:
// gates 205, 241, 320, 352 and 361 put the larger-text input (gates/drive/textscale.js) under the Puzzles trainer, the mistakes drill, the lesson,
// Review and the tab labels; Play against the computer had no gate under it at all (gate 241 names it "not covered": its board is sized by
// playFit's row floors and not by the text above it). His bar is 125% (orchestrator-B13-Q25-2026-11-19 part 2), so x1.25 is the cell that matters;
// x1 is the baseline it is compared with and x1.75 is the cheap step past his bar.
// THE INPUT is gate 205's, not iOS Larger Text: every element that owns text has its font-size and px line-height multiplied by S from the first
// paint and after every re-render, fixed px boxes keep their heights. The gate proves the text grew before it reads anything under it.
// WHAT IT READS: the bundle under test (CT_APP), vs Pip as White (drive/play cpu-4ply: 1.e4, the reply, 2.Nf3, the reply - it waits for four plies and throws if they never come, which the gate reports as the game not on screen), settled
// twice, at kunal761 (his phone, 375x761 with insets 51/31) and 320x568, at text x1, x1.25 and x1.75.
//  TC-R555pl1 DENOMINATOR the game is on screen (four plies, the 8-column board, both player bars, the eval bar and the button row found) and at
//             S>1 the scaler reached the text and the summed text height grew by at least 30% of (S-1).
//  TC-R555pl2 the board's right edge is inside the viewport and its left edge is not left of it.
//  TC-R555pl3 the board is the same width and place across two settles (no jump), at S>1 no narrower than at x1, AND the full width of the
//             screen (within 1.5px; gate 183's (a) at x1) - the absolute is needed because a row forced taller makes playFit trim the board at EVERY
//             S alike, and the comparison with x1 alone then reads the trimmed board as the baseline (measured on the two controls: 289 and 345
//             wide at kunal761, and 37/0 on both until the absolute was added). Measured on the head: 375 and 320 at every S.
//  TC-R555pl4 no row is pushed off the screen and none overlaps another: top bar, eval bar, board, bottom bar, button row stack in that order with
//             the foot of the button row at or above the viewport's foot, and no tab bar is drawn over them (Play draws none; if one shows, the
//             button row ends above it).
//  TC-R555pl5 #root has nothing to scroll (scrollHeight within clientHeight + 1) and the page itself is not scrolled; zero app errors.
// KNOW ITS LIMIT: Chromium with a text scaler, not his iPhone at Larger Text; one game, four plies, the live game only (not game over, not the
// Moves sheet open, not Black, not a clock); the control-row budget of gate 48 is not asserted here.
// CONTROL-RECORD: 27c91727 2026-12-10 total=37 red=6 scope=trial:3a37d4b79e02 how=(run at d2f81eba) #555 B1 job 118 on b650ec4f: the button row under the board given 160px of top margin (play-toolbar marginTop 5 -> 160; gates/pairs/breaks/365-play-toolbar-pushed-down.diff), so Play's own fit trims the board to 289 of 375 at kunal761 and 192 of 320 at 320x568 - TC-R555pl3 red at both phones at x1, x1.25 and x1.75, every other line green; the real tree's trial 5140f5ea78c6 reads 37/0
// CONTROL-RECORD: 27c91727 2026-12-10 total=37 red=6 scope=trial:4172b4ab2a15 how=(run at d2f81eba) #555 B1 job 118 on b650ec4f: the horizontal eval bar forced 120px tall instead of 17 (gates/pairs/breaks/365-play-eval-bar-forced-tall.diff) - the board trimmed to 345 of 375 at kunal761 and 248 of 320 at 320x568, TC-R555pl3 red at both phones at x1, x1.25 and x1.75, every other line green; the real tree's trial 5140f5ea78c6 reads 37/0. Both breaks first read 37/0 (BLIND) while pl3 only compared the board with the x1 board on the SAME bundle, which a break that trims at every text size moves with; the full-screen-width clause was added for that
const L=require('../lib');const TS=require('../drive/textscale');const P=require('../drive/play');
const GEOS=['kunal761','se'],SCALES=[1,1.25,1.75];
const ONLY=process.env.CT_G997_ONLY?new RegExp(process.env.CT_G997_ONLY):null;
const rd=(b)=>b.page.evaluate(()=>{
  const R1=x=>Math.round(x*10)/10;
  const gs=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).gridTemplateColumns.split(' ').length===8&&d.getBoundingClientRect().width>100).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);
  const vis=e=>{if(!e)return null;const q=e.getBoundingClientRect();if(!(q.height>0&&q.width>0)||getComputedStyle(e).visibility==='hidden')return null;return {t:R1(q.top),b:R1(q.bottom),l:R1(q.left),r:R1(q.right),w:R1(q.width)};};
  const g=vis(gs[0]);const root=document.getElementById('root');
  const rows={top:vis(document.querySelector('[data-ct="pbar-top"]')),eval:vis(document.querySelector('[data-ct="eval-bar-h"]')),bottom:vis(document.querySelector('[data-ct="pbar-bottom"]')),tool:vis(document.querySelector('[data-ct="play-toolbar"]')),tabbar:vis(document.querySelector('[data-ct="tabbar"]'))};
  return {board:g,rows,iw:innerWidth,ih:innerHeight,sh:root.scrollHeight,ch:root.clientHeight,pageY:(document.scrollingElement||document.documentElement).scrollTop};});
L.run(async()=>{
  for(const g of GEOS){
    const base={};
    for(const S of SCALES){
      const tag=g+' text x'+S;if(ONLY&&!ONLY.test(g+' '+S))continue;
      const b=await L.launch(L.geoOpts({geo:g,name:'g997-'+g+'-'+S,store:{ct_pool:'3'}}));await TS.install(b,S);await b.open();let ok=true,err='';
      try{await P.states['cpu-4ply'](b);await b.settle(900);}catch(e){ok=false;err=String(e.message||e).slice(0,160);}
      const m1=ok?await rd(b):null;await b.settle(900);const m2=ok?await rd(b):null;const st=await TS.stats(b);
      if(S===1){base.th=st.textHeight;base.w=m1&&m1.board?m1.board.w:0;}
      const found=!!m1&&!!m2&&!!m1.board&&!!m1.rows.top&&!!m1.rows.eval&&!!m1.rows.bottom&&!!m1.rows.tool;
      L.say(found&&st.scaled>=10&&(S===1||st.textHeight>=base.th*(1+(S-1)*0.3)),'TC-R555pl1 DENOMINATOR '+tag+': the game is on screen (board, both player bars, eval bar, button row) and the text scaler reached '+st.scaled+' elements, the text height '+base.th+' -> '+st.textHeight+(err?' - '+err:''),{m1,st,base});
      if(found){
        const bd=m2.board;
        L.say(bd.r<=m2.iw+0.5&&bd.l>=-0.5&&m1.board.r<=m1.iw+0.5,'TC-R555pl2 '+tag+': the board is inside the viewport (left '+bd.l+', right '+bd.r+' of '+m2.iw+')',{m1,m2});
        L.say(Math.abs(m1.board.w-bd.w)<=0.5&&Math.abs(m1.board.t-bd.t)<=0.5&&bd.w>=base.w-0.5&&bd.w>=m2.iw-1.5,'TC-R555pl3 '+tag+': the board is steady across two settles ('+m1.board.w+' at '+m1.board.t+' then '+bd.w+' at '+bd.t+'), no narrower than at x1 ('+base.w+') and the full width of the screen ('+m2.iw+')',{m1,m2,base});
        const r=m2.rows,foot=r.tabbar?r.tabbar.t:m2.ih;
        const order=r.top.b<=r.eval.t+0.5&&r.eval.b<=bd.t+0.5&&bd.b<=r.bottom.t+0.5&&r.bottom.b<=r.tool.t+0.5;
        L.say(order&&r.tool.b<=foot+0.5&&r.top.t>=-0.5,'TC-R555pl4 '+tag+': no row is off the screen or overlapped: top bar '+r.top.t+'-'+r.top.b+', eval bar '+r.eval.t+'-'+r.eval.b+', board '+bd.t+'-'+bd.b+', bottom bar '+r.bottom.t+'-'+r.bottom.b+', buttons '+r.tool.t+'-'+r.tool.b+', foot '+foot+(r.tabbar?' (tab bar drawn)':' (no tab bar)'),{m1,m2});
        L.say(m1.sh<=m1.ch+1&&m2.sh<=m2.ch+1&&m2.pageY===0,'TC-R555pl5 '+tag+': #root holds its content ('+m2.sh+' of '+m2.ch+') and the page is not scrolled ('+m2.pageY+')',{m1,m2});}
      L.say(b.errs.length===0,'TC-R555pl5 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}}
},'365-play-at-larger-text');
