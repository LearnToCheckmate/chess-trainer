'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; nothing here reads an engine number -
// what is read is whether the tab bar is drawn, where the back button sits, the board's box and the page's overflow.
// gates/regress/333-board-screens-draw-no-tab-bar.js - A SCREEN WITH A BOARD DRAWS NO TAB BAR: THE PUZZLES BOARD (TRAINING AND FREE PLAY), THE
// MISTAKES DRILL AND THE TACTICS AND STRATEGY PAGE, UPRIGHT AND SIDEWAYS; EACH KEEPS ITS WAY BACK IN THE TOP ROW. TC-R555tb-a..g.
//
// WHY [#555 B2; jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: his note of 2 Dec, taken as his answer to B14-Q29: 'The
// bottom row with the home icon etc can go. Thought we decided that row would not be shown on screens with [a board] on it.' Play, Review's move
// screens and lessons already hid it (chess.jsx _hideTabs); the Puzzles board, the drill and the Tactics and Strategy page still drew it - the
// bottom bar upright (top 705 at his phone, 56 tall) and the right-hand rail sideways (63 wide). The fix (chess.jsx, search boardNoTabs) adds
// those screens to _hideTabs and takes the rail's width out of the sideways reserves, so the side column gains it.
// WHAT IT READS: the bundle under test at kunal761, 320x568 (se) and 761x375 (w761h375, sideways), on five screens: Puzzles training (fresh store,
// Start training), Free play, the mistakes drill (two stored blunders, layout.js's fixture), and the Tactics page with each of its two tabs.
//  TC-R555tb-a DENOMINATOR on the page each screen is entered from (the Puzzles roadmap, Discover, the Review list) the tab bar IS drawn - so the
//              selector can see a bar where one exists - and the screen is reached with its 8-column board on screen;
//  TC-R555tb-b on the board screen no [data-ct="tabbar"] is in the page (neither the bottom bar nor the sideways rail);
//  TC-R555tb-c the screen's back button (accessible name starting 'Back') is on screen in the top row: its top within 20px of the page's top,
//              at least 44 tall;
//  TC-R555tb-d the board fills the screen's short side as before: upright its width is the screen's width (to 1px), sideways its height is the
//              screen's height (to 1px) - so hiding the bar cost the board nothing;
//  TC-R555tb-e nothing is over the screen (the bottom-most laid-out box) and nothing scrolls sideways;
//  TC-R555tb-f the back button leads off the board screen to a page that draws the tab bar again (Puzzles and the drill), or to Discover (Tactics);
//  TC-R555tb-g zero app errors.
// KNOW ITS LIMIT: headless Chromium with ct_safe's numbers at kunal761 (they pad nothing); online puzzles (pzView 'online') take the same flag
// (boardNoTabs) but need the network and are not driven; a real phone's home indicator is not modelled.
// CONTROL-RECORD: 8f7d86e1 2026-12-08 total=94 red=15 scope=trial:3f90c335d9dd how=(run at 42c30636) #555 B2: THE TREE BEFORE (4b19a401's chess.jsx, the bar drawn on the board screens) - TC-R555tb-b red on all five screens at all three geometries (the bottom bar at 705 and 512 upright, the 63-wide rail sideways); every denominator, back-button, board and overflow line green. The fix (trial ae5c10b7f4db, ba9c9e66's chess.jsx) 94/0
const L=require('../lib');const Z=require('../drive/puzzles');const LS=require('../drive/lesson');
const GEOS=(process.env.CT_G995_GEOS||'kunal761,se,w761h375').split(',');
const DF=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1'],DU=['b2b7','c2c7'];
const READ=()=>{const tb=document.querySelector('[data-ct="tabbar"]');let tab=null;if(tb){const r=tb.getBoundingClientRect();tab={top:Math.round(r.top),left:Math.round(r.left),w:Math.round(r.width),h:Math.round(r.height),side:tb.dataset.side||''};}
  const back=[...document.querySelectorAll('button')].filter(x=>/^Back/.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>1).map(x=>{const r=x.getBoundingClientRect();return {name:x.getAttribute('aria-label'),top:Math.round(r.top),left:Math.round(r.left),h:Math.round(r.height),w:Math.round(r.width)};});
  const de=document.scrollingElement||document.documentElement;const root=document.getElementById('root');
  return {tab,back,sideways:Math.max(de.scrollWidth-de.clientWidth,root?root.scrollWidth-root.clientWidth:0)};};
const SCREENS=[
  {name:'Puzzles training',from:'the Puzzles roadmap',pre:async(b)=>{await Z.fresh(b);await b.home();await b.tile('Puzzles');await b.settle(500);},go:async(b)=>{await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,900);},after:'the Puzzles roadmap'},
  {name:'Free play',from:'the Puzzles roadmap',pre:async(b)=>{await Z.states['roadmap'](b);await b.settle(300);},go:async(b)=>{await Z.tapBtn(b,/^🧩 Free play/,800);},after:'the Puzzles roadmap'},
  {name:'the mistakes drill',from:'the Review list',pre:async(b)=>{await b.page.evaluate(([F,U])=>{localStorage.setItem('ct_mymistakes',JSON.stringify(F.map((f,i)=>({fen:f,uci:U[i],label:'Blunder',played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Blunder',drop:25}}))));},[DF,DU]);
      await b.open();await b.tile('Review');await b.settle(700);},
    go:async(b)=>{await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(900);},after:'the Review list'},
  {name:'Tactics',from:'Discover',pre:async(b)=>{await b.home();await b.tile('Discover');await b.settle(500);},go:async(b)=>{await LS.tapBtn(b,/Tactics/,600);await b.page.evaluate(()=>window.scrollTo(0,0));await b.settle(400);},after:'Discover'},
  {name:'Strategy',from:'Discover',pre:async(b)=>{await b.home();await b.tile('Discover');await b.settle(500);},go:async(b)=>{await LS.tapBtn(b,/Tactics/,600);await b.settle(400);await LS.tapBtn(b,/^Strategy$/,500);await b.settle(400);},after:'Discover'},
];
L.run(async()=>{
  for(const gn of GEOS){
    const b=await L.launch({geo:gn,name:'g995-'+gn,store:{ct_pool:'3'}});await b.open();
    for(const sc of SCREENS){const T=gn+' '+sc.name+': ';let err=null,pre=null,on=null,bd=null,m=null,out=null;
      try{await sc.pre(b);pre=await b.page.evaluate(READ);await sc.go(b);await b.settle(500);on=await b.page.evaluate(READ);bd=await b.board();m=await b.metrics();}catch(e){err=String(e.message||e).slice(0,200);}
      const vw=m?m.vw:null,vh=m?m.vh:null;
      L.say(!err&&!!(pre&&pre.tab)&&!!bd&&bd.w>100,T+'TC-R555tb-a DENOMINATOR '+sc.from+' draws the tab bar ('+JSON.stringify(pre&&pre.tab)+') and the screen is reached with its board ('+(bd?Math.round(bd.w)+' wide at '+Math.round(bd.y):'none')+')',{err});
      L.say(!err&&!!on&&on.tab===null,T+'TC-R555tb-b no tab bar is drawn on the board screen (read '+JSON.stringify(on&&on.tab)+')');
      const bk=on&&on.back.find(x=>x.top<=20&&x.top>=-1&&x.h>=44);
      L.say(!!bk,T+'TC-R555tb-c the way back is in the top row ('+JSON.stringify(on&&on.back)+')');
      const wide=vw!=null&&vw>vh;
      const fills=!!bd&&(wide?Math.abs(bd.h-vh)<=1:Math.abs(bd.w-vw)<=1);
      L.say(fills,T+'TC-R555tb-d the board fills the screen\'s '+(wide?'height':'width')+' ('+(bd?Math.round(bd.w*100)/100+'x'+Math.round(bd.h*100)/100:'none')+' in '+vw+'x'+vh+')');
      L.say(!!m&&m.over.over<=0.5&&on&&on.sideways<=0,T+'TC-R555tb-e nothing over the screen (over '+(m&&m.over.over)+') and nothing scrolls sideways ('+(on&&on.sideways)+')');
      if(bk){try{await b.page.mouse.click(bk.left+bk.w/2,bk.top+bk.h/2);await b.settle(700);out=await b.page.evaluate(READ);out.board=!!(await b.board());}catch(e){out={err:String(e.message||e).slice(0,160)};}}
      L.say(!!out&&!out.err&&!!out.tab&&out.board===false,T+'TC-R555tb-f the back button leads off the board to '+sc.after+', which draws the tab bar again ('+JSON.stringify(out&&out.tab)+', board '+(out&&out.board)+')',out&&out.err);
    }
    L.say(b.errs.length===0,gn+': TC-R555tb-g zero app errors',b.errs.slice(0,3));
    await b.close();}
},'333-board-screens-draw-no-tab-bar');
