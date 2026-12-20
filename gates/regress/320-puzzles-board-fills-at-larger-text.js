'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool, so the app runs its POOLED Stockfish path; the assertions do not
// depend on the engine (a puzzle is solved against its stored line).
// gates/regress/320-puzzles-board-fills-at-larger-text.js - THE PUZZLES BOARD IS AS BIG AS HIS SCREEN ALLOWS AT A LARGER TEXT SIZE, AND A SOLVE DOES
// NOT SHRINK IT. US-R555P / TC-R555a..f.
//
// WHY [#555 batch 16, seat B1; jobs/boards-are-narrower-than-his-screen-on-his-phone-puzzles-329-and-review-313-2026-12-04, the PUZZLES half; his
// rule: the board is as big as the screen allows on every screen, everything else gives way first, messages come and go as overlays so no box
// reserves room for them, and the page never jumps]. His Layout readout of 7:49am Fri 4 Dec read the Puzzles board 329 wide on his 375 phone, and
// antagonist B of the #555 run reproduced 329 with larger text in his installed app. MEASURED here on #554's bundle (6fb0fcd83928's source),
// installed (375 page on the 812 shell, insets 51/31), text made larger with gates/drive/textscale.js: 375 at 100% and 125%, then 352, 323 and 312
// at 150%, 175% and 200%; after solving puzzle 1 it shrank again (352 -> 332, 323 -> 311, 312 -> 292) because the count row's 'solved' line made
// that row taller than its 44. The tall-phone layout keeps a 38px slot under the goal card for messages, the motif and level chips and the count
// row, and all of them grow with the text. The fix (chess.jsx pzFold / pzShort) gives a tall phone whose column cannot hold the board at its width
// the short-phone layout his and the lead's rulings already settled (#550 a42, #554 item 117): chips behind the Hint, messages as overlays, the
// count in the top row - decided once per screen size, so the board never switches layout under him.
//
// THE INPUT: gates/drive/textscale.js (every text-owning element's font-size and px line-height x S). NOT iOS Larger Text and not
// -webkit-text-size-adjust, which this Chromium (chromium-1243) computes and does not apply: measured, the board and every row read the same at
// 100% and 200% with it, so it cannot reach the quantity this gate reads. The gate proves its input moved the text before reading under it.
// THE SCREENS: the Puzzles trainer on a fresh store (Start training, PZ[0], mate in 2: Re8+ Rf8 Rxf8#), then solved, then Next puzzle.
// THE GEOMETRIES: his phone as the installed app (gate 252's launch: a 375x761 page on a 375x812 screen, navigator.standalone true, the insets
// 51/31 reaching env() after the app has loaded), kunal761 (375x761 with ct_safe 51,31), each at text x1, x1.5, x1.75 and x2; and 320x568 at x1 and
// x1.75 (a short phone, already on the short-phone layout: the no-shrink and room lines hold there too).
// WHAT IT ASSERTS, per cell and state:
//  a (TC-R555a) PRECONDITION the board is on screen and the scaler reached the text; at x>1, the text height grew.
//  b (TC-R555b) the board takes the room it has: a board narrower than the screen has no blank above it (from the last painted thing over it,
//    less its 10 margin) or between the controls and the tab bar that, added to its side, would make it wider: blank above + blank below <= 24.
//  c (TC-R555c) on his phone (installed and kunal761) the board is the screen's width (>= 374) at every text size.
//  d (TC-R555d) a solve does not move or shrink the board: width and top the same before and after (0.5).
//  e (TC-R555e) the next puzzle keeps it: width and top the same as on the first puzzle.
//  f (TC-R555f) the board is the same over two settles, and zero app errors.
// KNOW ITS LIMIT: rects in Chromium, not his iPhone; the closing evidence is his own Layout readout after the landing (the job's whatWouldCloseIt).
// CT_G320_ONLY=<regex on 'cell'> runs only matching cells (a subset is never the whole gate).
// CONTROL-RECORD: f7e85247 2026-12-08 total=106 red=23 scope=trial:e9b192d8b959 how=#555 B1: the tree before the fix (the run's head c186c214, #554's Puzzles layout) - TC-R555b/c/d red at 375x812 installed x1.5 (352, 332 solved), x1.75 (331, 319 solved) and x2 (312, 292 solved); kunal761 x1.5 (375 -> 371 on the solve), x1.75 (370 -> 342) and x2 (343 -> 323); se x1.75 (293 at 152.6 -> 320 at 122.6 on the solve: 'Solved' dropped the two-line goal's height); x1 cells and the denominators green. The fixed tree reads 106/0 (8cb60b17, trial dd21c620eb5c; be8b51c5 with the text-size guard, trial 682d06aab2a8, in the #555 subset) [cited at f7e85247, the first commit carrying the gate under its number; run at c186c214, the head before the gate was committed; its L.say lines are identical at every commit of its history (log --follow), #555 B2 batch 16]
const L=require('../lib');
const TS=require('../drive/textscale');
const Z=require('../drive/puzzles');
const ONLY=process.env.CT_G320_ONLY?new RegExp(process.env.CT_G320_ONLY):null;
const CELLS=[];
for(const S of [1,1.5,1.75,2])CELLS.push({g:'installed',S,his:true});
for(const S of [1,1.5,1.75,2])CELLS.push({g:'kunal761',S,his:true});
for(const S of [1,1.75])CELLS.push({g:'se',S,his:false});
const rd=(b)=>b.page.evaluate(()=>{const gs=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).gridTemplateColumns.split(' ').length===8&&d.getBoundingClientRect().width>100).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);
  const top=document.querySelector('[data-ct="pz-top"]'),bot=document.querySelector('[data-ct="pz-bottom"]'),bar=document.querySelector('[data-ct="tabbar"]');
  if(!gs.length||!top||!bot)return null;const r=gs[0].getBoundingClientRect();
  // the last PAINTED thing above the board: a visible box inside pz-top with text, a background or a border (an empty reserved slot is not painted)
  let above=0;for(const e of top.querySelectorAll('*')){const q=e.getBoundingClientRect();if(!(q.width>0&&q.height>0)||q.bottom>r.top+0.5)continue;const cs=getComputedStyle(e);if(cs.visibility!=='visible'||cs.position==='fixed')continue;
    let own=false;for(const c of e.childNodes)if(c.nodeType===3&&c.nodeValue.trim()){own=true;break;}
    const bg=cs.backgroundColor&&!/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor),bd=parseFloat(cs.borderTopWidth)>0||parseFloat(cs.borderBottomWidth)>0;
    if(own||bg||bd||e.tagName==='BUTTON'||e.tagName==='svg')above=Math.max(above,q.bottom);}
  let below=0;for(const e of bot.querySelectorAll('*')){const q=e.getBoundingClientRect();if(q.width>0&&q.height>0&&getComputedStyle(e).visibility==='visible')below=Math.max(below,q.bottom);}
  const floor=bar&&bar.getBoundingClientRect().height>0?bar.getBoundingClientRect().top:(window.__ctFullH||innerHeight);
  const R=x=>Math.round(x*10)/10;const hint=document.querySelector('[data-ct="pz-hint"]');
  return {w:R(r.width),top:R(r.top),bottom:R(r.bottom),above:R(above),below:R(below),floor:R(floor),iw:innerWidth,solved:!!(hint&&hint.disabled),
    count:!!document.querySelector('[data-ct="pz-count"]'),root:[document.getElementById('root').scrollHeight,document.getElementById('root').clientHeight]};});
async function launch(c){
  const name='g320-'+c.g+'-'+c.S;let b;
  if(c.g==='installed'){
    b=await L.launch({geo:L.geoKey({w:375,h:761,safe:''}),screen:{w:375,h:812},name,store:{ct_pool:'1'}});
    await b.ctx.addInitScript(()=>{try{Object.defineProperty(Navigator.prototype,'standalone',{get(){return true;},configurable:true});}catch(e){}});
  }else b=await L.launch(L.geoOpts({geo:c.g,name,store:{ct_pool:'1'}}));
  await TS.install(b,c.S);await b.open();
  if(c.g==='installed'){const cdp=await b.ctx.newCDPSession(b.page);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:51,bottom:31,left:0,right:0}});await b.settle(900);}
  return b;
}
L.run(async()=>{
  const base={};
  for(const c of CELLS){const tag=(c.g==='installed'?'375x812 installed':c.g)+' text x'+c.S;if(ONLY&&!ONLY.test(tag))continue;
    const b=await launch(c);let err='',m0=null,m0b=null,m1=null,m2=null;
    try{await Z.states['train'](b);await b.settle(1200);m0=await rd(b);await b.settle(700);m0b=await rd(b);}catch(e){err='train: '+String(e.message||e).slice(0,140);}
    const st=await TS.stats(b);
    if(c.S===1){base[c.g]=st.textHeight;base[c.g+'#n']=st.textBoxes;}
    L.say(!!m0&&!!m0b&&st.scaled>=10,'TC-R555a PRECONDITION '+tag+': the puzzle board is on screen ('+(m0&&m0.w)+') and the text scaler reached '+st.scaled+' elements'+(err?' - '+err:''),{m0,st});
    /* RE-KEYED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20): the count row under the buttons is back on a tall phone, and
       at a larger text a tall phone whose column cannot hold the board takes the short layout (pzFold, #555 B1), which puts the tier and the chips away -
       so the NUMBER of text boxes differs between x1 and the larger text (24 against 20 at kunal761 x1.5) and their summed height undercounts the
       growth (386.2 -> 429.1). The quantity is read per text box (the mean height), which the fold does not change; the bar is the same 30% of the step. */
    const avg=(h,n)=>n>0?h/n:0;const bAvg=avg(base[c.g],base[c.g+'#n']),sAvg=avg(st.textHeight,st.textBoxes);
    if(c.S>1)L.say(!!base[c.g]&&bAvg>0&&sAvg>=bAvg*(1+(c.S-1)*0.3),'TC-R555a PRECONDITION '+tag+': the larger text moved the quantity - the mean text box grew '+bAvg.toFixed(1)+' -> '+sAvg.toFixed(1)+' (summed '+base[c.g]+' over '+base[c.g+'#n']+' -> '+st.textHeight+' over '+st.textBoxes+')',{base:base[c.g],st});
    if(m0&&m0b){
      const full=m0.iw-1,blank=Math.max(0,m0.top-10-m0.above)+Math.max(0,m0.floor-m0.below);
      L.say(m0.w>=full||blank<=24,'TC-R555b '+tag+': the board takes the room it has - '+m0.w+' wide of '+m0.iw+', with '+Math.round(blank)+'px blank above it ('+m0.above+' to '+m0.top+') and under the controls ('+m0.below+' to '+m0.floor+')',m0);
      if(c.his)L.say(m0.w>=374,'TC-R555c '+tag+': on his phone the board is the screen\'s width ('+m0.w+' of '+m0.iw+')',m0);
      L.say(Math.abs(m0.w-m0b.w)<=0.5&&Math.abs(m0.top-m0b.top)<=0.5,'TC-R555f '+tag+': the board is the same over two settles ('+m0.w+' at '+m0.top+', then '+m0b.w+' at '+m0b.top+')',{m0,m0b});
    }
    // the solve: Re8+, Black's reply, Rxf8#
    try{await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);
      const t0=Date.now();while(Date.now()-t0<4000){const s=await rd(b);if(s&&s.solved)break;await b.page.waitForTimeout(80);}
      await b.settle(1600);m1=await rd(b);}catch(e){err='solve: '+String(e.message||e).slice(0,140);}
    L.say(!!m1&&m1.solved,'TC-R555d DENOMINATOR '+tag+': the puzzle was solved (Hint switched off)'+(err?' - '+err:''),m1);
    if(m0b&&m1){
      L.say(Math.abs(m1.w-m0b.w)<=0.5&&Math.abs(m1.top-m0b.top)<=0.5,'TC-R555d '+tag+': a solve does not move or shrink the board ('+m0b.w+' at '+m0b.top+' -> '+m1.w+' at '+m1.top+')',{m0b,m1});
      const blank=Math.max(0,m1.top-10-m1.above)+Math.max(0,m1.floor-m1.below);
      L.say(m1.w>=m1.iw-1||blank<=24,'TC-R555b '+tag+' solved: the board takes the room it has - '+m1.w+' wide of '+m1.iw+', '+Math.round(blank)+'px blank',m1);}
    try{await Z.tapAria(b,'Next puzzle',700);await b.settle(1200);m2=await rd(b);}catch(e){err='next: '+String(e.message||e).slice(0,140);}
    L.say(!!m2&&!m2.solved,'TC-R555e DENOMINATOR '+tag+': Next puzzle opened an unsolved puzzle'+(err?' - '+err:''),m2);
    if(m0b&&m2)L.say(Math.abs(m2.w-m0b.w)<=0.5&&Math.abs(m2.top-m0b.top)<=0.5,'TC-R555e '+tag+': the next puzzle keeps the board ('+m0b.w+' at '+m0b.top+' -> '+m2.w+' at '+m2.top+')',{m0b,m2});
    L.say(b.errs.length===0,'TC-R555f '+tag+' zero app errors',b.errs.slice(0,3));
    await b.close();}
},'320-puzzles-board-fills-at-larger-text');
