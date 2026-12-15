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
// upright at kunal761. LIMIT: sideways the viewport height; a sideways game keeps a 300pt rail from 600 wide (its six 44pt controls), so
// there it is min(vp.h, vp.w-340); sideways Review keeps 292 for its column, min(vp.h, vp.w-292); a sideways lesson keeps 290 for its footer, min(vp.h, vp.w-290); Puzzles keeps its 196 rail (beside the 62 tab rail until #555, which takes the tab rail off board screens), min(vp.h, vp.w-216) at 568; Tactics keeps a 240 column beside the 62 tab rail, min(vp.h, vp.w-318); upright the viewport width. Every screen must also not scroll the page and keep its buttons on screen.
// KNOW ITS LIMIT: the short upright screens (320x568, 375x667) are not asserted - their job is open (short-upright-boards-sized-to-height).
// batch 17 ON1 (jobs/online-game-board-full-size-2026-11-12, Kunal's q42 B): the ONLINE game upright IS asserted at 375x667, 320x568 and 390x844
// (TC-R204i) - it takes the other games' order (moves box above with the turn in its head row, five icons at the foot) and their fixed steps.
// TC-R204f/g/h: on his phone the board's top equals Pass and Play's (226), 'Your move' is at the top, and the board holds when the game ends.
// KNOW ITS LIMIT (ON1): the stand-in cloud at move 0 and after the result is pushed; the draw-offer, resign-confirm and rematch-offer cards
// (taller than the one row) and a live or ringing call are not driven; the waiting screen keeps its own panel and is not asserted here.
// CONTROL-RECORD: 53dd89b 2026-11-12 total=86 red=22 scope=trial:075881d048e1 how=#550 a38: the tree before the full-height boards - all sixteen TC-R204a lines red (Review 216, the game 344, Puzzles 360, Tactics 176, lessons 280, online 216), TC-R204b and TC-R204d (online 192, its 2x2 panel) and the overflow lines it caused; on t113 86/0
// CONTROL-RECORD: 98d67ef 2026-11-12 total=172 red=9 scope=trial:68f5d4c48fd9 how=#550 the antagonist pair's tree before their fixes (t118): the TC-R204c player-bar lines red - Review's bottom bar under the engine line, the top bar cutting captured pieces at 667 and 568 - and TC-R204a Review at 568x320 (320 against 276); on t123 cad11bccef38 the gate is green
// CONTROL-RECORD: 8ae08b39 2026-12-14 total=210 red=11 scope=trial:292011995a53 how=batch 17 ON1, THE SUBJECT REMOVED: the #556 bundle before this change (the lead's app.js, the online board under the top bar) - TC-R204f 103 against Pass and Play's 226; TC-R204d the row is four, Chat & video call not in it; TC-R204g no turn in the head row and 'vs Them / Your move' under the board; TC-R204h the board 103 -> 102 at the end; TC-R204i 283 of 375 at 375x667 and 208 of 320 at 320x568, both growing at the end (331, 256); the se and kunal five-action PRECONDITIONs (four found). Green there as guards: TC-R204b (375 wide), Analyze/Copy on screen, the sheet opens with Video call, the finished game's buttons on screen, 390x844 at 390, no scroll. Trial 60b7774a3389: 210 pass, 0 fail
const L=require('../lib');
const P=require('../drive/play'),R=require('../drive/review'),Z=require('../drive/puzzles'),D=require('../drive/lesson');
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'103-online-flag-auto-end.js'),'utf8');
const STUB=new Function('return ('+src.slice(src.indexOf('const STUB=')+'const STUB='.length,src.indexOf('\nconst results=')).trim().replace(/;$/,'')+')')();
const SCREENS=[['Review',b=>R.states['moves-ply10'](b),'rev'],['Review engine line',b=>R.states['moves-last-engine'](b),'rev'],['Review analysis',b=>R.states['analysis'](b),'rev'],['Play vs computer',b=>P.states['cpu-4ply'](b),'game'],
  ['Pass and Play',b=>P.states['pp-1'](b),'game'],['Puzzles',b=>Z.states['train'](b),'pz'],['Tactics',b=>D.states['tactics'](b),'tac'],['Lesson',b=>D.states['demo-end'](b),'les'],['Online game',null,'game']];
const read=(b)=>b.page.evaluate(()=>{const t=document.querySelector('[data-ct="tactics-board"]');const bd=t?t.getBoundingClientRect():[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
  const off=[...document.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();if(!(q.width>0&&q.height>0))return false;let e=x;while(e&&e!==document.body){const s=getComputedStyle(e);if(/(auto|scroll)/.test(s.overflowY)&&e.id!=='root'&&e.scrollHeight>e.clientHeight+1)return false;e=e.parentElement;}return q.bottom>innerHeight+0.5||q.right>innerWidth+0.5||q.top<-0.5;}).map(x=>(x.getAttribute('aria-label')||x.innerText||'').trim().slice(0,16));
  const root=document.getElementById('root');const pb=[...document.querySelectorAll('[data-ct^="pbar-"]')].filter(e=>/^pbar-(top|bottom)$/.test(e.dataset.ct)).map(e=>{const q=e.getBoundingClientRect();let sc=false,x=e.parentElement;while(x&&x!==document.body){const cs=getComputedStyle(x);if(/(auto|scroll)/.test(cs.overflowY)&&x.id!=='root'&&x.scrollHeight>x.clientHeight+1){sc=true;break;}x=x.parentElement;}return {ct:e.dataset.ct,sc,t:Math.round(q.top),b:Math.round(q.bottom),r:Math.round(q.right),sp:[...e.querySelectorAll('[data-ct^="pbar-takenpc-"]')].map(x=>x.scrollWidth-x.clientWidth).reduce((a,c)=>Math.max(a,c),0)};});return {pb,board:bd?{w:Math.round(bd.width*100)/100,h:Math.round(bd.height*100)/100,t:Math.round(bd.top),b:Math.round(bd.bottom)}:null,sh:root.scrollHeight,ch:root.clientHeight,sw:document.documentElement.scrollWidth,vw:innerWidth,vh:innerHeight,off};});
const open=async(geo,go)=>{const b=await L.launch({geo:L.geoKey(geo),name:'board-max',store:{ct_pool:'3'}});let ok=true;
  if(!go){await b.ctx.addInitScript(STUB,{meWhite:true,sinceMs:1000});await b.open('index.html?g=ABCDE');await b.settle(4000);}
  else{await b.open();try{await go(b);}catch(e){ok=false;}await b.settle(2000);}return {b,ok};};
L.run(async()=>{
  for(const [nm,go,kind] of SCREENS)for(const [w,h] of [[761,375],[667,375],[568,320]]){   /* 568x320 added on antagonist A F1/F2: the SE sideways is where the rails ran out */const tag=nm+' '+w+'x'+h;
    const {b,ok}=await open({w,h,safe:'',label:w+'x'+h},go);const r=await read(b);
    const lim=kind==='game'?Math.min(h,w-340):kind==='les'?Math.min(h,w-290):kind==='rev'?Math.min(h,w-292):kind==='pz'?Math.min(h,w-Math.max(196,Math.round(w*0.2))-20):kind==='tac'?Math.min(h,Math.floor(w-16-240)):h;   /* #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): Puzzles and Tactics draw no tab rail now, so neither keeps its 62 */   // Tactics keeps a 240 column beside the 62 tab rail
    L.say(ok&&!!r.board&&r.board.w>100,'TC-R204 '+tag+' PRECONDITION the screen is open with its board ('+(r.board&&r.board.w)+')',r.board);
    L.say(!!r.board&&Math.abs(r.board.w-lim)<=1,'TC-R204a '+tag+' sideways the board is as big as the screen allows: '+(r.board&&r.board.w)+' against '+lim+(lim<h?' (the screen height less what the right-hand column needs)':' (the screen height)'),r.board);
    L.say(r.sh<=r.ch+1&&r.sw<=r.vw,'TC-R204c '+tag+' the page does not scroll ('+r.sh+' of '+r.ch+')',{sh:r.sh,ch:r.ch,sw:r.sw});
    L.say(r.off.length===0,'TC-R204c '+tag+' no button is off the screen outside a scroller'+(r.off.length?(': '+r.off.join(', ')):''),r.off);
    L.say(r.pb.every(p=>(p.sc||(p.t>=-0.5&&p.b<=r.vh+0.5))&&p.r<=r.vw+0.5&&p.sp<=0),'TC-R204c '+tag+' every player bar is on screen (or inside the column\'s own scroller, as the buttons are) and shows all its captured pieces (antagonist B F1/F2: the engine line pushed the bottom bar 18px off; the top bar cut the pieces with no ellipsis)'+(r.pb.length?(': '+r.pb.map(p=>p.ct+' '+p.t+'-'+p.b+(p.sc?' (in a scroller)':'')+(p.sp>0?' cut '+p.sp:'')).join(', ')):' (no player bar on this screen)'),r.pb);
    L.say(b.errs.length===0,'TC-R204 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  /* batch 17 ON1 (jobs/online-game-board-full-size-2026-11-12; Kunal's q42 pick B, Thu 10 Dec 2026): upright the online game takes the other
     games' order - the moves box above the opponent's bar with 'Your move' in its head row, the board at the one height (BOARD_AT, 226 on his
     phone), and one row of FIVE icons at the foot, Chat & video call the fifth. TC-R204f reads Pass and Play's board on the same bundle and
     geometry rather than a literal, so the comparison follows the other games; the 226 is asserted beside it as the target they share. */
  {const pp=await open('kunal761',b=>P.states['pp-1'](b));const rp=await read(pp.b);await pp.b.close();
   const {b,ok}=await open('kunal761',null);const r=await read(b);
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
   L.say(!!m.an&&!!m.cp&&[m.an,m.cp].every(q=>q.t>=0&&q.b<=m.vh&&q.r<=m.vw+0.5)&&m.an.t===m.cp.t,'TC-R204g online game 375x761: Analyze and Copy stay on screen in that row',{an:m.an,cp:m.cp});
   await b.page.click('[data-ct="online-talk-open"]').catch(()=>{});await b.settle(500);
   const s=await b.page.evaluate(()=>{const v=document.querySelector('[data-ct="vc-start"]');const q=v&&v.getBoundingClientRect();return {vc:!!q&&q.height>0&&q.bottom<=innerHeight};});
   L.say(s.vc,'TC-R204d online game 375x761: the fifth button opens chat and video call, with Video call on screen',s);
   await b.page.click('[data-ct="online-talk-close"]').catch(()=>{});await b.settle(400);
   /* the end of the game: the board holds - the finished game's six are one row of icons and the rating change takes the turn's place at the top */
   await b.page.evaluate(()=>window.__vc.push({result:'1-0',status:'over',endBy:'resign',w:Object.assign({},window.__vc.doc.w,{rating:1500}),b:Object.assign({},window.__vc.doc.b,{rating:1480})}));await b.settle(2500);
   const r2=await read(b);const g=await b.page.evaluate(()=>{const a=document.querySelector('[data-ct="online-over-actions"]');const bs=a?[...a.querySelectorAll('button')]:[];const rc=document.querySelector('[data-ct="rating-change"]');const q=rc&&rc.getBoundingClientRect();
     return {n:bs.length,on:bs.every(x=>{const q=x.getBoundingClientRect();return q.height>=43.5&&q.top>=0&&q.bottom<=innerHeight+0.5;}),names:bs.map(x=>x.getAttribute('aria-label')),rating:!!q&&q.height>0&&q.top>=0&&q.bottom<=innerHeight?rc.textContent:null};});
   L.say(g.n>=4&&g.names.includes('Rematch')&&g.names.includes('Leave')&&!!g.rating,'TC-R204h online game 375x761 PRECONDITION the game is over: its buttons and the rating change are up ('+g.names.join(', ')+'; '+g.rating+')',g);
   L.say(!!r.board&&!!r2.board&&r2.board.t===r.board.t&&Math.abs(r2.board.w-r.board.w)<=0.5,'TC-R204h online game 375x761: the board does not move when the game ends ('+(r.board&&r.board.t)+'/'+(r.board&&r.board.w)+' -> '+(r2.board&&r2.board.t)+'/'+(r2.board&&r2.board.w)+')',{live:r.board,over:r2.board});
   L.say(g.on&&r2.sh<=r2.ch+1&&r2.off.length===0,'TC-R204h online game 375x761: the finished game\'s buttons are all on screen and the page does not scroll ('+r2.sh+' of '+r2.ch+')',{g,off:r2.off});
   L.say(b.errs.length===0,'TC-R204 online game 375x761 zero app errors',b.errs.slice(0,3));await b.close();}
  /* batch 17 ON1: the shorter and wider phones - the online board reaches the width by the other games' fixed steps (bars at 32, gaps and the
     card's frame closed); it was 283 at 375x667 and 208 at 320x568 before. */
  for(const geo of ['w375h667','se','390']){const {b,ok}=await open(geo,null);const r=await read(b);
   L.say(ok&&!!r.board&&r.board.w>100,'TC-R204 online game '+geo+' PRECONDITION the stand-in game is open with its board ('+(r.board&&r.board.w)+')',r.board);
   L.say(!!r.board&&Math.abs(r.board.w-r.vw)<=1,'TC-R204i online game upright '+geo+': the board is the screen width ('+(r.board&&r.board.w)+' of '+r.vw+')',r.board);
   L.say(r.sh<=r.ch+1&&r.sw<=r.vw&&r.off.length===0,'TC-R204i online game upright '+geo+': the page does not scroll and no button is off the screen ('+r.sh+' of '+r.ch+(r.off.length?'; off: '+r.off.join(', '):'')+')',{sh:r.sh,ch:r.ch,off:r.off});
   await b.page.evaluate(()=>window.__vc.push({result:'1-0',status:'over',endBy:'resign',w:Object.assign({},window.__vc.doc.w,{rating:1500}),b:Object.assign({},window.__vc.doc.b,{rating:1480})}));await b.settle(2500);
   const r2=await read(b);const ov=await b.page.evaluate(()=>{const a=document.querySelector('[data-ct="online-over-actions"]');return a?[...a.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.height>=43.5&&q.top>=0&&q.bottom<=innerHeight+0.5;}).length:0;});
   L.say(ov>=4,'TC-R204i online game upright '+geo+' PRECONDITION the game is over and its buttons are on screen ('+ov+')',ov);
   L.say(!!r.board&&!!r2.board&&r2.board.t===r.board.t&&Math.abs(r2.board.w-r.board.w)<=0.5&&r2.sh<=r2.ch+1&&r2.off.length===0,'TC-R204i online game upright '+geo+': the board does not move when the game ends and nothing goes off the screen ('+(r.board&&r.board.t)+'/'+(r.board&&r.board.w)+' -> '+(r2.board&&r2.board.t)+'/'+(r2.board&&r2.board.w)+')',{live:r.board,over:r2.board,off:r2.off});
   L.say(b.errs.length===0,'TC-R204 online game '+geo+' zero app errors',b.errs.slice(0,3));await b.close();}
  /* #550 short upright boards (BSA-P-27/36, BSA-L-22..24; q42): where the board is sized to the height, Pass and Play and Puzzles at 375x667
     reach the width; what still falls short (Puzzles and lessons at 320x568, Tactics) is his call in q42 and is not asserted here. */
  for(const [nm,go,geos] of [['Pass and Play',b=>P.states['pp-1'](b),[[320,568],[375,667]]],['Puzzles',b=>Z.states['train'](b),[[375,667]]]])for(const [w,h] of geos){const tag=nm+' upright '+w+'x'+h;
    const {b,ok}=await open({w,h,safe:'',label:w+'x'+h},go);const r=await read(b);
    L.say(ok&&!!r.board&&r.board.w>100,'TC-R204 '+tag+' PRECONDITION the screen is open with its board ('+(r.board&&r.board.w)+')',r.board);
    L.say(!!r.board&&Math.abs(r.board.w-w)<=1,'TC-R204e '+tag+': upright on a short phone the board is the screen width ('+(r.board&&r.board.w)+' of '+w+')',r.board);
    L.say(r.sh<=r.ch+1&&r.sw<=r.vw&&r.off.length===0,'TC-R204e '+tag+': the page does not scroll and no button is off the screen ('+r.sh+' of '+r.ch+(r.off.length?'; off: '+r.off.join(', '):'')+')',{sh:r.sh,ch:r.ch,off:r.off});
    L.say(b.errs.length===0,'TC-R204 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  for(const geo of ['se','kunal']){const {b,ok}=await open(geo,null);   /* antagonist A F3: at 320x568 the four words spilled their buttons by up to 17px; batch 17 ON1: five, as icons */
   const q=await b.page.evaluate(()=>{const a=document.querySelector('[data-ct="online-actions"]')||[...document.querySelectorAll('div')].find(d=>/Resign/.test(d.innerText||'')&&d.querySelectorAll('button').length>=4);if(!a)return null;return [...a.querySelectorAll('button')].map(x=>{const r=x.getBoundingClientRect();return {n:(x.getAttribute('aria-label')||x.innerText).trim(),w:Math.round(r.width),h:Math.round(r.height),sp:x.scrollWidth-x.clientWidth}});});
   L.say(ok&&!!q&&q.length===5&&q.some(x=>/^Chat & video call/.test(x.n)),'TC-R204d online game '+geo+' PRECONDITION the five in-game actions (batch 17 ON1: Chat & video call the fifth) are found by their words or names',q);
   L.say(!!q&&q.every(x=>x.w>=43.5&&x.h>=43.5&&x.sp<=0),'TC-R204d online game '+geo+': each action is 44pt or more and its label fits inside it ('+(q&&q.map(x=>x.n+' '+x.w+'x'+x.h+(x.sp>0?' spills '+x.sp:'')).join(', '))+')',q);
   await b.close();}
},'128-board-as-big-as-the-screen');
// SELECTOR-OPENED: online-actions reading=fallback round 2: the row is also found by its Resign button and four buttons
// SELECTOR-OPENED: online-talk-open reading=presence round 2: the talk button must be at least 43.5 tall; missing is red
