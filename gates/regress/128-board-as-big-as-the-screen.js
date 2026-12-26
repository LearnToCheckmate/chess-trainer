'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures board sizes on each screen.
// gates/regress/128-board-as-big-as-the-screen.js - THE BOARD IS AS BIG AS THE SCREEN ALLOWS, SIDEWAYS ON EVERY SCREEN AND ON THE ONLINE GAME
// UPRIGHT. US-R136 / TC-R204a..d.
//
// WHY [#550, run-answers build__1794388896663-a38; decisions/the-board-is-as-big-as-the-screen-allows-on-every-screen-2026-11-11;
// docs/board-size-audit-2026-11-12]: Kunal, 11 Nov: "The prime guidance on every screen is to maximize the chessboard size." The audit
// measured sideways boards of 216 (Review, analysis, the online game), 176 (Tactics & Strategy), 280 (lessons), 344 (the game, Pass and
// Play) and 360 (Puzzles) against a 375 limit at 761x375, and the online game upright at 192 of 375 on his phone.
// WHAT IT READS: the bundle under test (CT_APP). The board is the widest repeat(8,...) grid, or [data-ct=tactics-board] on Tactics. Each
// screen is reached by its driver (the online game by gate 103's stand-in cloud, ?g=ABCDE) at 761x375 and 667x375, and the online game
// upright at kunal761. LIMIT: sideways the viewport height, on every screen and at every size here [RE-KEYED batch 18 WB6, B5: the orchestrator's read of 24 Dec 2026 beside his approved pictures]. A game's column
// kept 340 of the width, Review's 292, a lesson's 290 and Tactics' 256, so at 667x375 a game's board was 327 of 375 and at 568x320 the boards were 228, 276, 278 and 312 of 320, and this gate said so was
// right; the column gives way now (chess.jsx SIDE_COL_MIN, sideBoardOf). Upright the viewport width. Every screen must also not scroll the page and keep its buttons on screen.
// KNOW ITS LIMIT: the short upright screens (320x568, 375x667) are not asserted - their job is open (short-upright-boards-sized-to-height).
// batch 17 ON1 (jobs/online-game-board-full-size-2026-11-12, Kunal's q42 B): the ONLINE game upright IS asserted at 375x667, 320x568 and 390x844
// (TC-R204i) - it takes the other games' order (moves box above with the turn in its head row, five icons at the foot) and their fixed steps.
// TC-R204f/g/h: on his phone the board's top equals Pass and Play's (226), 'Your move' is at the top, and the board holds when the game ends.
// KNOW ITS LIMIT (ON1): the stand-in cloud at move 0 and after the result is pushed; the draw-offer, resign-confirm and rematch-offer cards
// (taller than the one row) and a live or ringing call are not driven; the waiting screen keeps its own panel and is not asserted here.
// batch 18 B4 (Thu 24 Dec 2026; seen by B2 in a game over days at 375x761 and by B3 at 360x640): A LOW PLAYER BAR HOLDS ONE LINE. A bar under 40 tall held the name over the captured pieces, 34 in 32, and the
// name stood on the bar's edge. TC-R204k reads what stands in each bar by its own ink: the online game over days on his phone, with twelve captured pieces and two long names; the online game with a clock at
// 375x667 and 320x568, the same; Pass and Play at 320x568; the game against the computer at 360x640. Name, rating, pieces, count and clock level with the bar's middle, inside it, in that order, none over
// another, no word cut, nothing painted over the name, the picture in both bars or in neither; the bar still 32 and the board the screen's width. The low bar of Review is gate 315's (TC-R566g).
// NOT RUN YET: TC-R204k and the break g128-a-low-bar-holds-two-lines. Seen painted once, at 360x640, 320x568 and 375x761.
// NO CONTROL HAS RUN YET for the full height at 667x375 and 568x320 (RE-KEYED 24 Dec 2026): its two breaks are in gates/pairs/jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23--the-sideways-board.json.
// CONTROL-RECORD: 53dd89b 2026-11-12 total=86 red=22 scope=trial:075881d048e1 how=#550 a38: the tree before the full-height boards - all sixteen TC-R204a lines red (Review 216, the game 344, Puzzles 360, Tactics 176, lessons 280, online 216), TC-R204b and TC-R204d (online 192, its 2x2 panel) and the overflow lines it caused; on t113 86/0
// CONTROL-RECORD: 98d67ef 2026-11-12 total=172 red=9 scope=trial:68f5d4c48fd9 how=#550 the antagonist pair's tree before their fixes (t118): the TC-R204c player-bar lines red - Review's bottom bar under the engine line, the top bar cutting captured pieces at 667 and 568 - and TC-R204a Review at 568x320 (320 against 276); on t123 cad11bccef38 the gate is green
// CONTROL-RECORD: 8ae08b39 2026-12-14 total=210 red=11 scope=trial:292011995a53 how=batch 17 ON1, THE SUBJECT REMOVED: the #556 bundle before this change (the lead's app.js, the online board under the top bar) - TC-R204f 103 against Pass and Play's 226; TC-R204d the row is four, Chat & video call not in it; TC-R204g no turn in the head row and 'vs Them / Your move' under the board; TC-R204h the board 103 -> 102 at the end; TC-R204i 283 of 375 at 375x667 and 208 of 320 at 320x568, both growing at the end (331, 256); the se and kunal five-action PRECONDITIONs (four found). Green there as guards: TC-R204b (375 wide), Analyze/Copy on screen, the sheet opens with Video call, the finished game's buttons on screen, 390x844 at 390, no scroll. Trial 60b7774a3389: 210 pass, 0 fail
// CONTROL-RECORD: 58659cf7 2026-12-14 total=231 red=9 scope=trial:6683d709c9a5 how=batch 17 LY2, THE SUBJECT REMOVED: this branch's chess.jsx with landRev off for a drill's analysis (&&!(review&&review.fromDrill)) - the nine Drill analysis lines red: TC-R204a 216 of 375 at 761x375 and 667x375, 192 of 276 at 568x320; TC-R204c the bars above and below the board; TC-R204j the bars at x 25, left of the board's right edge (219, 195). Every other line green. Trial 843bb0fc8a6b (the branch tree, unchanged): 231 pass, 0 fail
// CONTROL-RECORD: 5ee4c614 2026-12-25 total=38 red=3 scope=env:CT_G128_ONLY=low,trial:4728efa9ceae how=#557 batch 18 WB6, B50: the break g128-a-game-over-days-is-not-asked-again: TC-R204k over days at 375x667 red three times, the board 336 of 375 under full bars
// CONTROL-RECORD: 0b642105 2026-12-26 total=277 red=1 scope=trial:174f4ff3949a how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--128.json, break the-magnifier-stands-in-a-running-online-game: an online game that is still running has the magnifier in its head row, with the engine one tap away - red: TC-R204g; each of them passes on the code as it stands (277 of 277 in the checks' own run, k5)
const L=require('../lib');
const P=require('../drive/play'),R=require('../drive/review'),Z=require('../drive/puzzles'),D=require('../drive/lesson');const LY=require('../drive/layout');   /* batch 17 LY2: the drill-analysis state (gate 177's driver: three stored blunders, the first card solved, its Analyze button) */
// ── TWO SCREENS AT A TIME [batch 18 QA51, #557] ── this gate read 408 s when it last ran: some forty-five browsers, one a screen and size, one after another, nearly all of it fixed
// settles with the machine idle, and the Opera Game analysed again for each of its nine Review screens. Each launch goes on gates/drive/stage.js now, two wide, in the order they
// always ran in, through the same steps and settles, and the game is analysed once and shared (drive/review.js shareAnalysis: nothing here is about the analysis). No L.say line and
// no wait is changed. CT_STAGE_SERIAL=1 drives one screen at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});R.shareAnalysis();
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'103-online-flag-auto-end.js'),'utf8');
const STUB=new Function('return ('+src.slice(src.indexOf('const STUB=')+'const STUB='.length,src.indexOf('\nconst results=')).trim().replace(/;$/,'')+')')();
const SCREENS=[['Review',b=>R.states['moves-ply10'](b),'rev'],['Review engine line',b=>R.states['moves-last-engine'](b),'rev'],['Review analysis',b=>R.states['analysis'](b),'rev'],['Play vs computer',b=>P.states['cpu-4ply'](b),'game'],
  ['Pass and Play',b=>P.states['pp-1'](b),'game'],['Puzzles',b=>Z.states['train'](b),'pz'],['Tactics',b=>D.states['tactics'](b),'tac'],['Lesson',b=>D.states['demo-end'](b),'les'],['Online game',null,'game'],
  ['Drill analysis',b=>LY.drivers.own.states['drill-analysis'](b),'rev']];   /* batch 17 LY2 (jobs/landscape-review-board-full-height-2026-11-12, the checker's gap 1): Analysis opened from a solved mistakes-drill card is sideways Review's layout (landRev), so the same limit min(h, w-292) */
const read=(b)=>b.page.evaluate(()=>{const t=document.querySelector('[data-ct="tactics-board"]');const bd=t?t.getBoundingClientRect():[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
  const off=[...document.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();if(!(q.width>0&&q.height>0))return false;let e=x;while(e&&e!==document.body){const s=getComputedStyle(e);if(/(auto|scroll)/.test(s.overflowY)&&e.id!=='root'&&e.scrollHeight>e.clientHeight+1)return false;e=e.parentElement;}return q.bottom>innerHeight+0.5||q.right>innerWidth+0.5||q.top<-0.5;}).map(x=>(x.getAttribute('aria-label')||x.innerText||'').trim().slice(0,16));
  const root=document.getElementById('root');const pb=[...document.querySelectorAll('[data-ct^="pbar-"]')].filter(e=>/^pbar-(top|bottom)$/.test(e.dataset.ct)).map(e=>{const q=e.getBoundingClientRect();let sc=false,x=e.parentElement;while(x&&x!==document.body){const cs=getComputedStyle(x);if(/(auto|scroll)/.test(cs.overflowY)&&x.id!=='root'&&x.scrollHeight>x.clientHeight+1){sc=true;break;}x=x.parentElement;}return {ct:e.dataset.ct,sc,t:Math.round(q.top),b:Math.round(q.bottom),l:Math.round(q.left),r:Math.round(q.right),sp:[...e.querySelectorAll('[data-ct^="pbar-takenpc-"]')].map(x=>x.scrollWidth-x.clientWidth).reduce((a,c)=>Math.max(a,c),0)};});return {pb,board:bd?{w:Math.round(bd.width*100)/100,h:Math.round(bd.height*100)/100,t:Math.round(bd.top),b:Math.round(bd.bottom),r:Math.round(bd.right)}:null,sh:root.scrollHeight,ch:root.clientHeight,sw:document.documentElement.scrollWidth,vw:innerWidth,vh:innerHeight,off};});
/* TC-R204k: what a player's bar holds, each word by its own ink and each captured piece by its slot */
const inBar=(b)=>b.page.evaluate(()=>['pbar-top','pbar-bottom'].map(k=>{const e=document.querySelector('[data-ct="'+k+'"]');if(!e)return null;const q=e.getBoundingClientRect(),r1=(v)=>Math.round(v*10)/10,box=(c)=>({l:r1(c.left),r:r1(c.right),t:r1(c.top),b:r1(c.bottom)});
  const words=[...e.querySelectorAll('[data-pcol] *')].filter(x=>x.children.length===0&&(x.textContent||'').trim()&&!x.closest('[data-ct^="pbar-takenpc-"]')).map(x=>{const g=document.createRange();g.selectNodeContents(x);return {s:x.textContent.trim(),...box(g.getBoundingClientRect()),cut:x.scrollWidth-x.clientWidth};});
  const men=[...e.querySelectorAll('[data-ct^="pbar-takenpc-"]>span')].map(x=>box(x.getBoundingClientRect())),ck=e.querySelector('[data-ct="pbar-clock"]'),n=words[0],pc=e.querySelector('[data-pcol]').previousElementSibling;
  const over=n?[.1,.5,.9].filter(f=>{const h=document.elementFromPoint(n.l+(n.r-n.l)*f,n.t+1.5);return !(h&&e.contains(h));}).length:3;
  return {k,h:r1(q.height),...box(q),words,men,clock:ck?box(ck.getBoundingClientRect()):null,over,pic:!!pc&&!!pc.querySelector('img,svg,span')};}));
const oneLine=(x)=>{if(!x||!x.words.length)return 'nothing read';const mid=(x.t+x.b)/2,all=x.words.concat(x.clock?[x.clock]:[]),bad=[];
  for(const w of all){const y=(w.t+w.b)/2;if(w.t<x.t-0.5||w.b>x.b+0.5)bad.push((w.s||'the clock')+' leaves the bar');if(Math.abs(y-mid)>3)bad.push((w.s||'the clock')+' '+Math.round((y-mid)*10)/10+' off the middle');if(w.cut>0)bad.push(w.s+' cut by '+w.cut);}
  for(const m of x.men)if(Math.abs((m.t+m.b)/2-mid)>3)bad.push('a piece off the middle');
  if(x.over)bad.push('something is painted over the name');const n=x.words[0],ls=x.men.map(m=>m.l),end=Math.min(...(x.clock?[x.clock.l]:[]),x.r);
  if(x.men.length&&(ls[0]<n.r+4||ls.some((l,i)=>i&&l<ls[i-1]+2.5)||x.men[x.men.length-1].r>end))bad.push('the pieces run into the words');
  if(all.some((w,i)=>i&&w.l<all[i-1].r))bad.push('two words over each other');return bad.join(', ');};
const lowSay=(tag,bs,more)=>{const h=bs.map(x=>x&&x.h);
  L.say(bs.length===2&&h.every(v=>v>0&&v<40),'TC-R204k '+tag+' PRECONDITION both player bars are low ones ('+h.join(' and ')+' tall)',h);
  const w=bs.map(oneLine);L.say(w.every(x=>!x)&&(!more||bs.some(x=>x&&x.men.length>=more)),'TC-R204k '+tag+': each low bar holds one line inside it, nothing cut and nothing over the name ('+bs.map((x,i)=>x?x.words.map(y=>y.s).join(' ')+(x.men.length?', '+x.men.length+' pieces':'')+(x.clock?', a clock':'')+(w[i]?': '+w[i]:''):'no bar').join('; ')+')',bs);
  L.say(!!bs[0]&&!!bs[1]&&bs[0].pic===bs[1].pic,'TC-R204k '+tag+': the picture stands in both bars or in neither ('+bs.map(x=>x&&x.pic?'there':'not there').join(', ')+')');};
/* a legal game in which White has taken twelve pieces, for the stand-in cloud, with two long names */
const TAKEN='f3 Nh6 a4 Rg8 c4 Nf5 a5 Nh4 b3 Nxf3+ Nxf3 c5 h3 b5 axb6 g6 bxa7 d6 axb8=Q Qa5 Rxa5 Ra7 Rxa7 g5 Rxe7+ Kxe7 Nxg5 d5 Nxh7 Bh6 cxd5 Rg6 Qxc8 Bf4 Qxc5+ Kd7'.split(' ');
const twelve=(b,o)=>b.page.evaluate(([mv,o])=>window.__vc.push(Object.assign({moves:mv,moveAt:Date.now(),w:{uid:'u-me',name:'RobinHoodChess',rating:1523},b:{uid:'u-them',name:'MagnusTheThird',rating:1487}},o)),[TAKEN,o||{}]);
const DAYS={tc:{kind:'corr',days:3,label:'3 days'},clk:null};
const open=async(geo,go,friend,days)=>{const b=await L.launch({geo:L.geoKey(geo),name:'board-max',store:{ct_pool:'3'}});let ok=true;
  if(!go){await b.ctx.addInitScript(STUB,{meWhite:true,sinceMs:1000,friend:!!friend});if(days)await b.ctx.addInitScript((d)=>{Object.assign(window.__vc.doc,d);},DAYS);   /* over days from its first move, as a game is: one that changes its kind while it is played is no game a player can have, and its rows were counted for the other kind */await b.open('index.html?g=ABCDE');await b.settle(4000);}
  else{await b.open();try{await go(b);}catch(e){ok=false;}await b.settle(2000);}return {b,ok};};
const LOW=process.env.CT_G128_ONLY==='low';   // CT_G128_ONLY=low: the low bars' lines (TC-R204k) and the online games they stand on, for their proof file; never the whole gate
L.run(async()=>{if(LOW)L.note('128 NARROWED by CT_G128_ONLY=low: TC-R204i and TC-R204k only - this run cannot stand for the gate');
  await L.serve();   // two first launches at once would each start the bundle's server
  for(const [nm,go,kind] of LOW?[]:SCREENS)for(const [w,h] of [[761,375],[667,375],[568,320]])ST.play(nm+' '+w+'x'+h,async()=>{   /* 568x320 added on antagonist A F1/F2: the SE sideways is where the rails ran out */const tag=nm+' '+w+'x'+h;
    const {b,ok}=await open({w,h,safe:'',label:w+'x'+h},go);const r=await read(b);
    const lim=h;   /* WB6: the whole height, on every screen (these sizes have no safe strip) */
    L.say(ok&&!!r.board&&r.board.w>100,'TC-R204 '+tag+' PRECONDITION the screen is open with its board ('+(r.board&&r.board.w)+')',r.board);
    L.say(!!r.board&&Math.abs(r.board.w-lim)<=1,'TC-R204a '+tag+' sideways the board is as big as the screen allows: '+(r.board&&r.board.w)+' against '+lim+' (the screen height)',r.board);
    L.say(r.sh<=r.ch+1&&r.sw<=r.vw,'TC-R204c '+tag+' the page does not scroll ('+r.sh+' of '+r.ch+')',{sh:r.sh,ch:r.ch,sw:r.sw});
    L.say(r.off.length===0,'TC-R204c '+tag+' no button is off the screen outside a scroller'+(r.off.length?(': '+r.off.join(', ')):''),r.off);
    L.say(r.pb.every(p=>(p.sc||(p.t>=-0.5&&p.b<=r.vh+0.5))&&p.r<=r.vw+0.5&&p.sp<=0),'TC-R204c '+tag+' every player bar is on screen (or inside the column\'s own scroller, as the buttons are) and shows all its captured pieces (antagonist B F1/F2: the engine line pushed the bottom bar 18px off; the top bar cut the pieces with no ellipsis)'+(r.pb.length?(': '+r.pb.map(p=>p.ct+' '+p.t+'-'+p.b+(p.sc?' (in a scroller)':'')+(p.sp>0?' cut '+p.sp:'')).join(', ')):' (no player bar on this screen)'),r.pb);
    if(nm==='Drill analysis')L.say(!!r.board&&r.pb.length===2&&r.pb.every(p=>p.l>=r.board.r-0.5),'TC-R204j '+tag+' both player bars are in the right-hand column, beside the board and not above or below it (board right '+(r.board&&r.board.r)+'; bars from '+r.pb.map(p=>p.ct+' '+p.l).join(', ')+')',{board:r.board,pb:r.pb});
    /* TC-WB6q (batch 18, B5; the lead's word of 24 Dec 2026, by his Desk 232 B for Review's slot): A BUTTON THAT DOES NOTHING STANDS NOWHERE. Against the computer with the graph on, Moves changed nothing that
       could be seen. The one button for the moves - Moves in the row, or, where the row has none (568x320), the switch in the place itself - swaps the graph for the list of moves and back; the phone keeps
       the choice; the board, the bars, the moves line and the row of buttons stay where they are. */
    if(nm==='Play vs computer'){const at=()=>b.page.evaluate(()=>{const r1=v=>Math.round(v*10)/10,vis=e=>{if(!e)return null;const q=e.getBoundingClientRect(),c=getComputedStyle(e);return q.width>1&&q.height>1&&c.visibility!=='hidden'?[r1(q.left),r1(q.top),r1(q.right),r1(q.bottom)]:null;};
        const bs=[...document.querySelectorAll('button')].filter(x=>/^(Moves|Show the moves|Show the graph)$/.test(x.getAttribute('aria-label')||'')&&vis(x)),p=document.querySelector('[data-ct="moves-panel"]');
        const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0];
        return {graph:vis(document.querySelector('[data-ct="play-graph"]')),list:vis(p),txt:vis(p)?(p.innerText||'').replace(/\s+/g,' ').trim().slice(0,60):'',btn:bs.map(x=>({n:x.getAttribute('aria-label'),box:vis(x)})),still:JSON.stringify([vis(bd),...['pbar-top','play-moverow','pbar-bottom','play-ctlrow'].map(k=>vis(document.querySelector('[data-ct="'+k+'"]')))]),kept:localStorage.getItem('ct_sideslot')};});
      const tap=async o=>{const q=o.btn[0]&&o.btn[0].box;if(q){await b.page.mouse.click((q[0]+q[2])/2,(q[1]+q[3])/2);await b.settle(600);}};
      const a=await at();await tap(a);const m=await at();await tap(m);const z=await at();const say1=a.btn.map(x=>'"'+x.n+'"').join(', ')||'NONE';
      L.say(a.btn.length===1&&a.btn[0].box[2]-a.btn[0].box[0]>=43.5&&a.btn[0].box[3]-a.btn[0].box[1]>=43.5&&!!a.graph&&!a.list,'TC-WB6q '+tag+' PRECONDITION the graph stands ('+a.graph+') and one button of 44 is there for the moves: '+say1,a);
      L.say(!m.graph&&!!m.list&&/1\. ?e4/.test(m.txt)&&m.kept==='moves'&&m.still===a.still,'TC-WB6q '+tag+' a tap on '+say1+' puts the list of moves in the graph\'s place ("'+m.txt+'", '+m.list+'), the phone keeps it ('+m.kept+') and nothing round it moves',{a:a.still,m:m.still,graph:m.graph});
      L.say(!!z.graph&&!z.list&&String(z.graph)===String(a.graph)&&z.kept==='graph'&&z.still===a.still,'TC-WB6q '+tag+' and another tap brings the graph back where it was ('+z.graph+')',{list:z.list,kept:z.kept});}
    L.say(b.errs.length===0,'TC-R204 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  /* batch 17 ON1 (jobs/online-game-board-full-size-2026-11-12; Kunal's q42 pick B, Thu 10 Dec 2026): upright the online game takes the other
     games' order - the moves box above the opponent's bar with 'Your move' in its head row, the board at the one height (BOARD_AT, 226 on his
     phone), and one row of FIVE icons at the foot, Chat & video call the fifth. TC-R204f reads Pass and Play's board on the same bundle and
     geometry rather than a literal, so the comparison follows the other games; the 226 is asserted beside it as the target they share. */
  if(!LOW)ST.play('Online game 375x761',async()=>{const pp=await open('kunal761',b=>P.states['pp-1'](b));const rp=await read(pp.b);await pp.b.close();
   const {b,ok}=await open('kunal761',null,true);const r=await read(b);   /* ON8 (#557): a friend, because the button and the sheet read below are Chat & video call for a friend and Chat for a stranger */
   L.say(ok&&!!r.board,'TC-R204 online game 375x761 PRECONDITION the stand-in game is open with its board',r.board);
   L.say(pp.ok&&!!rp.board&&rp.board.w>300,'TC-R204f PRECONDITION Pass and Play is open on his phone with its board ('+(rp.board&&rp.board.t)+', '+(rp.board&&rp.board.w)+' wide)',rp.board);
   L.say(!!r.board&&Math.abs(r.board.w-r.vw)<=1,'TC-R204b online game upright on his phone: the board is the screen width ('+(r.board&&r.board.w)+' of '+r.vw+'), not its 192 minimum',r.board);
   L.say(!!r.board&&!!rp.board&&Math.abs(r.board.t-rp.board.t)<=1&&Math.abs(rp.board.t-226)<=1,'TC-R204f online game 375x761: the board starts where the other games\' boards do ('+(r.board&&r.board.t)+' against Pass and Play\'s '+(rp.board&&rp.board.t)+', the one height 226)',{on:r.board,pp:rp.board});
   const t=await b.page.evaluate(()=>{const o=document.querySelector('[data-ct="online-talk-open"]'),a=document.querySelector('[data-ct="online-actions"]');const q=a&&a.getBoundingClientRect();const bs=a?[...a.querySelectorAll('button')]:[];
     return {open:!!o&&o.getBoundingClientRect().height>=43.5,inRow:!!a&&!!o&&a.contains(o),name:o&&o.getAttribute('aria-label'),row:q?{h:Math.round(q.height),n:bs.length,tops:[...new Set(bs.map(x=>Math.round(x.getBoundingClientRect().top)))].length,names:bs.map(x=>x.getAttribute('aria-label'))}:null};});
   L.say(r.sh<=r.ch+1&&t.open&&t.inRow&&/^Chat & video call/.test(t.name||'')&&!!t.row&&t.row.n===5&&t.row.tops===1&&t.row.h<=50,'TC-R204d online game 375x761: the page does not scroll ('+r.sh+' of '+r.ch+'), the five actions are one 44pt row and Chat & video call is the fifth of them ('+(t.row&&t.row.names.join(', '))+')',t);
   const m=await b.page.evaluate(()=>{const rc=(s)=>{const e=document.querySelector(s);if(!e)return null;const q=e.getBoundingClientRect();return q.height>0?{t:Math.round(q.top),b:Math.round(q.bottom),l:Math.round(q.left),r:Math.round(q.right)}:null;};
     const tu=document.querySelector('[data-ct="moves-turn"]');const hr=document.querySelector('[data-ct="moves-head-row"]');const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
     const under=[...document.querySelectorAll('div')].filter(d=>{const q=d.getBoundingClientRect();return q.height>0&&bd&&q.top>=bd.bottom&&d.children.length===0&&/^(vs Them|Your move)$/.test((d.textContent||'').trim());}).map(d=>d.textContent.trim());
     return {turn:tu&&tu.textContent,inHead:!!tu&&!!hr&&hr.contains(tu),turnR:rc('[data-ct="moves-turn"]'),top:rc('[data-ct="pbar-top"]'),an:rc('[data-ct="moves-analyze"]'),cp:rc('[data-ct="moves-copy"]'),vw:innerWidth,vh:innerHeight,under};});
   L.say(m.turn==='Your move'&&m.inHead&&!!m.turnR&&!!m.top&&m.turnR.b<=m.top.t,'TC-R204g online game 375x761: \'Your move\' is in the moves box\'s head row, above the opponent\'s bar ('+m.turn+' at '+(m.turnR&&m.turnR.t)+', the bar at '+(m.top&&m.top.t)+')',m);
   L.say(m.turn==='Your move'&&m.under.length===0,'TC-R204g online game 375x761: with the turn shown at the top, the old \'vs Them / Your move\' row under the board is gone ('+(m.under.join(', ')||'none')+')',m.under);
   /* batch 18 PL17 (his rule, Thu 24 Dec 2026: no help from the engine while a game with a person runs): the magnifier is not in that row until the game is over (it was Analyze and Copy, both on screen) */
   L.say(!m.an&&!!m.cp&&m.cp.t>=0&&m.cp.b<=m.vh&&m.cp.r<=m.vw+0.5&&!!m.turnR&&m.turnR.r<=m.cp.l+1,'TC-R204g online game 375x761: while it runs Copy stays on screen in that row, right of \'Your move\', and there is no magnifier',{an:m.an,cp:m.cp,turn:m.turnR});
   await b.page.click('[data-ct="online-talk-open"]').catch(()=>{});await b.settle(500);
   const s=await b.page.evaluate(()=>{const v=document.querySelector('[data-ct="vc-start"]');const q=v&&v.getBoundingClientRect();return {vc:!!q&&q.height>0&&q.bottom<=innerHeight};});
   L.say(s.vc,'TC-R204d online game 375x761: the fifth button opens chat and video call, with Video call on screen',s);
   await b.page.click('[data-ct="online-talk-close"]').catch(()=>{});await b.settle(400);
   await b.page.evaluate(()=>window.__vc.friends(false));await b.settle(300);   /* ON8: and no friend at the end, so the sixth button (Friend) is in the row that is measured */
   /* the end of the game: the board holds - the finished game's six are one row of icons and the rating change takes the turn's place at the top (PL15: a game counts for the rating from two half-moves on) */
   await b.page.evaluate(()=>window.__vc.push({moves:['e4','e5'],moveAt:Date.now(),result:'1-0',status:'over',endBy:'resign',w:Object.assign({},window.__vc.doc.w,{rating:1500}),b:Object.assign({},window.__vc.doc.b,{rating:1480})}));await b.settle(2500);
   const r2=await read(b);const g=await b.page.evaluate(()=>{const a=document.querySelector('[data-ct="online-over-actions"]');const bs=a?[...a.querySelectorAll('button')]:[];const rc=document.querySelector('[data-ct="rating-change"]');const q=rc&&rc.getBoundingClientRect();
     return {n:bs.length,on:bs.every(x=>{const q=x.getBoundingClientRect();return q.height>=43.5&&q.top>=0&&q.bottom<=innerHeight+0.5;}),names:bs.map(x=>x.getAttribute('aria-label')),rating:!!q&&q.height>0&&q.top>=0&&q.bottom<=innerHeight?rc.textContent:null};});
   L.say(g.n>=4&&g.names.includes('Rematch')&&g.names.includes('Leave')&&!!g.rating,'TC-R204h online game 375x761 PRECONDITION the game is over: its buttons and the rating change are up ('+g.names.join(', ')+'; '+g.rating+')',g);
   L.say(!!r.board&&!!r2.board&&r2.board.t===r.board.t&&Math.abs(r2.board.w-r.board.w)<=0.5,'TC-R204h online game 375x761: the board does not move when the game ends ('+(r.board&&r.board.t)+'/'+(r.board&&r.board.w)+' -> '+(r2.board&&r2.board.t)+'/'+(r2.board&&r2.board.w)+')',{live:r.board,over:r2.board});
   const m2=await b.page.evaluate(()=>{const rc=(s)=>{const e=document.querySelector(s);if(!e)return null;const q=e.getBoundingClientRect();return q.height>0?{t:Math.round(q.top),b:Math.round(q.bottom),l:Math.round(q.left),r:Math.round(q.right)}:null;};return {an:rc('[data-ct="moves-analyze"]'),cp:rc('[data-ct="moves-copy"]'),vw:innerWidth,vh:innerHeight};});
   L.say(!!m2.an&&!!m2.cp&&!!m.cp&&[m2.an,m2.cp].every(q=>q.t>=0&&q.b<=m2.vh&&q.r<=m2.vw+0.5)&&m2.an.t===m2.cp.t&&m2.cp.l===m.cp.l&&m2.cp.t===m.cp.t&&m2.an.r<=m2.cp.l+1,'TC-R204g online game 375x761: when it is over the magnifier stands in that row, left of Copy, and Copy has not moved ('+(m.cp&&m.cp.l)+' to '+(m2.cp&&m2.cp.l)+')',{live:m.cp,over:m2});
   L.say(g.on&&r2.sh<=r2.ch+1&&r2.off.length===0,'TC-R204h online game 375x761: the finished game\'s buttons are all on screen and the page does not scroll ('+r2.sh+' of '+r2.ch+')',{g,off:r2.off});
   L.say(b.errs.length===0,'TC-R204 online game 375x761 zero app errors',b.errs.slice(0,3));await b.close();}
  );
  /* batch 17 ON1: the shorter and wider phones - the online board reaches the width by the other games' fixed steps (bars at 32, gaps and the
     card's frame closed); it was 283 at 375x667 and 208 at 320x568 before. */
  /* RE-KEYED [batch 18 WB6, B50; jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23, 24 Dec 2026]: the bars are low where the board needs their room and nowhere else. At 375x667 a game
     with a clock has room for the full bars (46, two lines) and full gaps now, so its low bars are read at 375x647, and those of a game over days at 375x667 (on his phone it has the full bars from the first
     move to the last: they went from 46 to 32 at the first turn and stayed there). */
  const LOWBAR=['w375h647','se'];
  for(const geo of LOW?LOWBAR:['w375h667','w375h647','se','390'])ST.play('Online game '+geo,async()=>{const {b,ok}=await open(geo,null);const r=await read(b);
   L.say(ok&&!!r.board&&r.board.w>100,'TC-R204 online game '+geo+' PRECONDITION the stand-in game is open with its board ('+(r.board&&r.board.w)+')',r.board);
   L.say(!!r.board&&Math.abs(r.board.w-r.vw)<=1,'TC-R204i online game upright '+geo+': the board is the screen width ('+(r.board&&r.board.w)+' of '+r.vw+')',r.board);
   /* batch 18 PL17's look (24 Dec 2026): the picture in each player's bar - the king, or a face - stands inside it. It was 38 in a bar of 32, 3 out at both ends, at 320x568. Found by the king it holds: the stand-in's players have no photo */
   {const pic=await b.page.evaluate(()=>['pbar-top','pbar-bottom'].map(k=>{const e=document.querySelector('[data-ct="'+k+'"]');const g=e&&[...e.querySelectorAll('*')].find(x=>x.children.length===0&&/^[\u2654\u265a]$/.test((x.textContent||'').trim()));if(!g)return {k,pic:false};const p=g.parentElement.getBoundingClientRect(),q=e.getBoundingClientRect();const r1=(v)=>Math.round(v*10)/10;return {k,pic:true,bar:r1(q.height),side:r1(p.height),up:r1(p.top-q.top),down:r1(q.bottom-p.bottom)};}));
    /* RE-KEYED [batch 18 B4]: in a low bar of 320 wide, one line with the clock in it, the picture has no room and gives way, in both bars; at 375x667 and 390x844 it stands in both, as before */
    L.say(pic.length===2&&(geo==='se'?pic.every(x=>!x.pic):pic.every(x=>x.pic&&x.side>=24&&x.up>=0&&x.down>=0)),'TC-R204i online game upright '+geo+': '+(geo==='se'?'no picture where one line of 320 holds the clock too':'the picture in each player\'s bar stands inside it')+' ('+pic.map(x=>x.pic?x.side+' in a bar of '+x.bar+', '+x.up+' and '+x.down+' to its edges':x.k+' HAS NONE').join('; ')+')',pic);}
   if(LOWBAR.includes(geo)){await twelve(b,{clk:{w:59000,b:48000}});await b.settle(900);lowSay('online with a clock, '+geo,await inBar(b),12);const r1=await read(b);
     L.say(!!r1.board&&!!r.board&&r1.board.t===r.board.t&&Math.abs(r1.board.w-r.board.w)<=0.5,'TC-R204k online with a clock, '+geo+': the board has not moved for the long names and the pieces ('+(r1.board&&r1.board.t)+'/'+(r1.board&&r1.board.w)+')',{was:r.board,is:r1.board});}
   L.say(r.sh<=r.ch+1&&r.sw<=r.vw&&r.off.length===0,'TC-R204i online game upright '+geo+': the page does not scroll and no button is off the screen ('+r.sh+' of '+r.ch+(r.off.length?'; off: '+r.off.join(', '):'')+')',{sh:r.sh,ch:r.ch,off:r.off});
   await b.page.evaluate(()=>window.__vc.push({result:'1-0',status:'over',endBy:'resign',w:Object.assign({},window.__vc.doc.w,{rating:1500}),b:Object.assign({},window.__vc.doc.b,{rating:1480})}));await b.settle(2500);
   const r2=await read(b);const ov=await b.page.evaluate(()=>{const a=document.querySelector('[data-ct="online-over-actions"]');return a?[...a.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.height>=43.5&&q.top>=0&&q.bottom<=innerHeight+0.5;}).length:0;});
   L.say(ov>=4,'TC-R204i online game upright '+geo+' PRECONDITION the game is over and its buttons are on screen ('+ov+')',ov);
   L.say(!!r.board&&!!r2.board&&r2.board.t===r.board.t&&Math.abs(r2.board.w-r.board.w)<=0.5&&r2.sh<=r2.ch+1&&r2.off.length===0,'TC-R204i online game upright '+geo+': the board does not move when the game ends and nothing goes off the screen ('+(r.board&&r.board.t)+'/'+(r.board&&r.board.w)+' -> '+(r2.board&&r2.board.t)+'/'+(r2.board&&r2.board.w)+')',{live:r.board,over:r2.board,off:r2.off});
   L.say(b.errs.length===0,'TC-R204 online game '+geo+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  /* TC-R204k, batch 18 B4: a game over days on his phone (B2 saw the low bar there), Pass and Play at 320x568 and the computer at 360x640 (B3's store pictures) */
  for(const [geo,full] of LOW?[['w375h667',0]]:[['w375h667',0],['kunal761',1]])ST.play('Online game over days '+geo,async()=>{const {b,ok}=await open(geo,null,false,true);await twelve(b,DAYS);await b.settle(1200);const r=await read(b),T='TC-R204k over days, '+(full?'375x761':'375x667');
   L.say(ok&&!!r.board&&Math.abs(r.board.w-r.vw)<=1,T+' PRECONDITION the game is open and its board is the screen width ('+(r.board&&r.board.w)+')',r.board);
   if(full){const h=(await inBar(b)).map(x=>x&&x.h);L.say(h.length===2&&h.every(v=>v===46),T+': both player bars are as tall as in his other games ('+h.join(' and ')+' of 46)',h);}else lowSay('over days, 375x667',await inBar(b),12);
   await b.shot('g128-days-'+geo);L.say(b.errs.length===0,T+': zero app errors',b.errs.slice(0,3));await b.close();}
  );
  for(const [nm,go,w,h] of [['Pass and Play',b=>P.states['pp-1'](b),320,568],['against the computer',b=>P.states['cpu-4ply'](b),360,640]])ST.play('low bars '+nm+' '+w+'x'+h,async()=>{const {b,ok}=await open({w,h,safe:'',label:w+'x'+h},go);const r=await read(b);
   L.say(ok&&!!r.board&&Math.abs(r.board.w-w)<=1,'TC-R204k '+nm+', '+w+'x'+h+' PRECONDITION the game is open and its board is the screen width ('+(r.board&&r.board.w)+')',r.board);
   lowSay(nm+', '+w+'x'+h,await inBar(b));L.say(b.errs.length===0,'TC-R204k '+nm+', '+w+'x'+h+': zero app errors',b.errs.slice(0,3));await b.close();}
  );
  /* #550 short upright boards (BSA-P-27/36, BSA-L-22..24; q42): where the board is sized to the height, Pass and Play and Puzzles at 375x667
     reach the width; what still falls short (Puzzles and lessons at 320x568, Tactics) is his call in q42 and is not asserted here. */
  for(const [nm,go,geos] of LOW?[]:[['Pass and Play',b=>P.states['pp-1'](b),[[320,568],[375,667]]],['Puzzles',b=>Z.states['train'](b),[[375,667]]]])for(const [w,h] of geos)ST.play(nm+' upright '+w+'x'+h,async()=>{const tag=nm+' upright '+w+'x'+h;
    const {b,ok}=await open({w,h,safe:'',label:w+'x'+h},go);const r=await read(b);
    L.say(ok&&!!r.board&&r.board.w>100,'TC-R204 '+tag+' PRECONDITION the screen is open with its board ('+(r.board&&r.board.w)+')',r.board);
    L.say(!!r.board&&Math.abs(r.board.w-w)<=1,'TC-R204e '+tag+': upright on a short phone the board is the screen width ('+(r.board&&r.board.w)+' of '+w+')',r.board);
    L.say(r.sh<=r.ch+1&&r.sw<=r.vw&&r.off.length===0,'TC-R204e '+tag+': the page does not scroll and no button is off the screen ('+r.sh+' of '+r.ch+(r.off.length?'; off: '+r.off.join(', '):'')+')',{sh:r.sh,ch:r.ch,off:r.off});
    L.say(b.errs.length===0,'TC-R204 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  for(const geo of LOW?[]:['se','kunal'])ST.play('Online actions '+geo,async()=>{const {b,ok}=await open(geo,null,true);   /* antagonist A F3: at 320x568 the four words spilled their buttons by up to 17px; batch 17 ON1: five, as icons */
   const q=await b.page.evaluate(()=>{const a=document.querySelector('[data-ct="online-actions"]')||[...document.querySelectorAll('div')].find(d=>/Resign/.test(d.innerText||'')&&d.querySelectorAll('button').length>=4);if(!a)return null;return [...a.querySelectorAll('button')].map(x=>{const r=x.getBoundingClientRect();return {n:(x.getAttribute('aria-label')||x.innerText).trim(),w:Math.round(r.width),h:Math.round(r.height),sp:x.scrollWidth-x.clientWidth}});});
   L.say(ok&&!!q&&q.length===5&&q.some(x=>/^Chat & video call/.test(x.n)),'TC-R204d online game '+geo+' PRECONDITION the five in-game actions (batch 17 ON1: Chat & video call the fifth) are found by their words or names',q);
   L.say(!!q&&q.every(x=>x.w>=43.5&&x.h>=43.5&&x.sp<=0),'TC-R204d online game '+geo+': each action is 44pt or more and its label fits inside it ('+(q&&q.map(x=>x.n+' '+x.w+'x'+x.h+(x.sp>0?' spills '+x.sp:'')).join(', '))+')',q);
   await b.close();});
  await ST.all();
},'128-board-as-big-as-the-screen');
// SELECTOR-OPENED: online-actions reading=fallback round 2: the row is also found by its Resign button and four buttons
// SELECTOR-OPENED: online-talk-open reading=presence round 2: the talk button must be at least 43.5 tall; missing is red
