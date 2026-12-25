'use strict';
// CONTROL-RECORD: ccf11f83 2026-12-20 total=49 red=16 scope=trial:572a88614809 how=batch 18 B3 re-run: break gates/pairs/breaks/388-banner-back-over-the-top-row.diff (the card back over the top row, built as a trial, CT_APP) - TC-R557rr1 (card over the board's middle, inside the board), rr3 (top row clear) and rr5 (stays until tapped) red at 375x761 among 16 reds; 33 lines green
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 1, so the app runs its POOLED Stockfish path with one worker;
// the single-worker and built-in fallbacks are not exercised. The subject is where the ready card sits, not the analysis, and one worker keeps
// the review long enough to leave Review before it finishes.
// gates/regress/388-review-ready-card-on-the-board.js - "YOUR REVIEW IS READY" IS A CARD OVER THE MIDDLE OF THE BOARD, NOT A BANNER OVER THE
// TOP ROW. TC-R557rr1..rr7.
//
// WHY [#557 LY22, batch 18 B6; jobs/review-ready-card-sits-over-the-middle-of-the-board-2026-12-20]. His #556 recording of Sat 19 Dec: the
// "Your review is ready" banner sat over the top row of every screen for 74 s until he opened Review. His answer on picture 1: "Put it on the
// middle of the board. Easy to miss otherwise." and "Yes, as drawn" on picture 1b: a card over the middle of the board with "Your review is
// ready", the game ("Game vs <opponent> · Blitz · you won"), Open the review and Later; it stays until he taps one; the top row stays clear.
// Upright and sideways.
//
// HOW: two stored games (gates/drive/review SEED); the newest (the Opera Game, Blitz, he had White and won) is tapped on the Review list, so
// the review starts from his list exactly as he starts one (pickCcGame: the meta carries his colour and the time class). While it runs the
// gate goes to Discover -> Tactics, a board screen with a top row (the screen of his picture), and waits for the card.
// WHAT IT ASSERTS, each line prefixed with its geometry (375x761 his phone, 320x568, 844x390 sideways, 1280x800 a laptop window):
//  TC-R557rr1 the card's centre is the board's centre (within 3 px both ways) and the card lies inside the board's painted rectangle.
//  TC-R557rr2 it carries two buttons, "Open the review" and "Later", each at least 44 x 44, inside the card and on screen.
//  TC-R557rr3 the top row stays clear: the card's top is below the board's top, every control of the top row (tactics-bar's buttons; sideways
//             the screen's own top row if it has one) hit-tests to itself at its centre, and no point of the band from the top inset to the
//             board's top hit-tests into the card.
//  TC-R557rr4 the words: "Your review is ready", then "Game vs DukeKarlCountIsouard99 · Blitz · you won", that line whole (not cut).
//  TC-R557rr5 it stays until tapped: 8 s later, and after a tap on the top row (upright Next motif, sideways the Tactics tab), it is still
//             there, still over the board's middle.
//  TC-R557rr6 the board does not move when the card comes (its rectangle before and after, within 0.5 px).
//  TC-R557rr7 on a screen with no board (the Discover list, by Tactics' Back) it sits in the middle of the screen, clear of the top 64 px below the inset.
//  TC-R557rr8 Later puts it away (gone, and still gone 2 s later) - at 375x761 and 844x390; Open the review goes to the finished review
//             (rev-summary) and the card is gone - at 320x568 and 1280x800.
//  TC-R557rr9 A GAME WITH A CLOCK (the final read of batch 18, puzzles-tactics-1: the card lay over the board of his three minutes and the clock went on; a game with a clock is the same): a review that ends
//             while the clocks of a game in front of him run brings no card; none lies over the result either; it is there when the result has gone. In Pass and Play, 5 minutes, fool's mate, at 375x761.
//  TC-R557rr10 ON HOME: he starts a review from his list and goes Home while it runs. When it has ended the card lies over Home, and Home alone: the review's summary, as wide as the window, stood in front of Home
//             from that moment on (seen by gate 568's TC-DR14q, 25 Dec 2026: Home's own line could not be tapped after Later). After Later its four tiles are under his finger, and Review opens the summary.
//  and zero app errors at each geometry.
// CONTROLS: gates/pairs/jobs/review-ready-card-sits-over-the-middle-of-the-board-2026-12-20.json (the banner back over the top row; the card
// that goes by itself after 3 s; buttons under 44).
// CONTROL-RECORD: 672406b8 2026-12-20 total=49 red=16 scope=trial:696a5237e765 how=pairs break banner-back-over-the-top-row (the card in the banner's place, safeTop+56): rr1 and rr3 red at every size, rr5 and rr6 where the board sits low
// CONTROL-RECORD: 672406b8 2026-12-20 total=49 red=12 scope=trial:46467c2338b5 how=pairs break card-goes-by-itself (the card puts itself away after 3 s): rr5 red in all four situations
// CONTROL-RECORD: 672406b8 2026-12-20 total=49 red=4 scope=trial:6f212fc89702 how=pairs break buttons-under-44 (Open the review and Later 36 tall): rr2 red in all four situations
// CONTROL-RECORD: 2b3c5213 2026-12-25 total=6 red=3 scope=env:CT_G388_BLOCKS=clock,trial:c8882632ac11 how=#557 the final read (batch 18, B45): gates/pairs/breaks/388-the-card-lies-over-a-game-with-a-clock.diff - red: TC-R557rr9 (the card is up while his clock runs, and the steps after it are not reached); the real bundle 6 of 6
// CONTROL-RECORD: a4e59275 2026-12-25 total=6 red=3 scope=env:CT_G388_BLOCKS=home,trial:ac462416494c how=#557 (batch 18, B45): the tree 70457bb1, before the mend, which is what gates/pairs/breaks/388-the-summary-stands-in-front-of-home.diff brings back - red: TC-R557rr10 (the summary stands in front of Home behind the card, after Later none of the four tiles is under his finger, and Review cannot be tapped); the real bundle 6 of 6
// HOW TO RUN A PART: CT_G388_BLOCKS=card, clock or home (all by default); CT_G388_GEOS for the card's sizes.
const L=require('../lib');const RV=require('../drive/review');const D=require('../drive/lesson'),K=require('../drive/kept');
const BLOCKS=(process.env.CT_G388_BLOCKS||'card,clock,home').split(',');
const GEOS=(process.env.CT_G388_GEOS||'kunal761,se,w844h390,w1280h800').split(',');
const LBL={kunal761:'375x761',se:'320x568',w844h390:'844x390',w1280h800:'1280x800'};
const LATER={kunal761:1,w844h390:1};
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return null;return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const q=s=>document.querySelector(s);const card=q('[data-ct="rev-ready"]');
  const boards=[...document.querySelectorAll('[data-ct="tactics-board"]')].map(R).filter(x=>x&&x.w>=120);const board=boards.sort((a,b)=>b.w*b.h-a.w*a.h)[0]||null;
  const _sf=(i)=>{try{const v=+(localStorage.getItem('ct_safe')||'').split(',')[i];return v>=0&&v<120?v:0;}catch(e){return 0;}};const safeTop=_sf(0),safeBot=_sf(1);
  const btn=(ct)=>{const e=q('[data-ct="'+ct+'"]');return e?{r:R(e),t:(e.innerText||'').trim(),inCard:!!(card&&card.contains(e))}:null;};
  const bar=q('[data-ct="tactics-bar"]');const barBtns=bar?[...bar.querySelectorAll('button')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;}).map(e=>{const r=e.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const h=document.elementFromPoint(x,y);return {ct:e.getAttribute('data-ct')||e.getAttribute('aria-label')||'',self:!!(h&&(e===h||e.contains(h))),inCard:!!(h&&card&&card.contains(h))};}):[];
  return {vw:innerWidth,vh:innerHeight,card:R(card),at:card?card.getAttribute('data-at'):null,title:(q('[data-ct="rev-ready-title"]')||{}).innerText||'',gameCut:(e=>!e||e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1)(q('[data-ct="rev-ready-game"]')),game:(q('[data-ct="rev-ready-game"]')||{}).innerText||'',
    open:btn('rev-ready-open'),later:btn('rev-ready-later'),board,bar:R(bar),barBtns,safeTop,safeBot};};
// points across the band from the top inset to the board's top (or the top 64 px when there is no board): none may land in the card
const BAND=(a)=>{const card=document.querySelector('[data-ct="rev-ready"]');const hits=[];const y0=a.top,y1=a.bot;if(!(y1>y0+1))return {n:0,hits};let n=0;
  for(let i=0;i<5;i++){const y=y0+(y1-y0)*(i+.5)/5;for(let j=0;j<13;j++){const x=innerWidth*(j+.5)/13;n++;const h=document.elementFromPoint(x,y);if(h&&card&&card.contains(h))hits.push([Math.round(x),Math.round(y)]);}}return {n,hits};};
const near=(a,b,d)=>Math.abs(a-b)<=d;
// rr9: a game with a clock in front of him. The page itself says when the review has ended (window.__ctReview)
async function clock(){const P='375x761 ';const b=await L.launch(L.geoOpts({geo:'kunal761',name:'388-clock',store:{ct_pool:'1',ct_demodone:'1'}}));
  const until=async(f,ms)=>{const t=Date.now();while(Date.now()-t<ms){if(await b.page.evaluate(f))return true;await b.page.waitForTimeout(100);}return false;},read=()=>b.page.evaluate(()=>{const on=(s)=>[...document.querySelectorAll('[data-ct="'+s+'"]')].some(e=>e.getBoundingClientRect().height>0);return {card:on('rev-ready'),result:on('result-card')};}),sec=(s)=>s?K.secs(s.ct)+K.secs(s.cb):NaN;
  try{await b.open();await RV.seed(b,RV.SEED);await b.open();await b.tile('Review');await b.settle(600);await b.page.locator('[data-ct="game-row"]').nth(1).click();const began=await until(()=>!!document.querySelector('[data-ct="ana-wait"]'),12000);
    await b.home();await K.clockGame(b,{pp:1,time:'5 min'});await b.move('f2','f3',450);await b.move('e7','e5',450);const s0=await K.seen(b),early=await b.page.evaluate(()=>!!window.__ctReview);
    const ended=await until(()=>!!window.__ctReview,75000);await b.settle(900);const x=await read(),s1=await K.seen(b);if(process.env.CT_G388_SHOT)await b.shot(process.env.CT_G388_SHOT+'-clock');
    L.say(began&&!early&&ended&&sec(s1)<sec(s0),P+'TC-R557rr9 DENOMINATOR a review was running when the clocks of a game began to run, and it ended while they ran ('+(s0&&s0.cb)+' and '+(s0&&s0.ct)+', then '+(s1&&s1.cb)+' and '+(s1&&s1.ct)+')',{began,early,ended});
    L.say(ended&&!x.card,P+'TC-R557rr9 no card over the board while his clock runs',x);
    await b.move('g2','g4',450);await b.move('d8','h4',700);const m=await read();const back=await until(()=>!!document.querySelector('[data-ct="rev-ready"]'),6000),z=await read();
    L.say(ended&&m.result&&!m.card,P+'TC-R557rr9 nor over the result of the game',m);
    L.say(ended&&back&&!z.result,P+'TC-R557rr9 and it is there when the result has gone from the board',{back,z});
  }catch(e){L.say(false,P+'TC-R557rr9 could not be read to its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220));}
  L.say(b.errs.length===0,P+'TC-R557rr9 zero app errors',b.errs.slice(0,3));await b.close();}
// rr10: Home under the card, by what lies under the middle of each of its four tiles
async function home(){const P='375x761 ';const b=await L.launch(L.geoOpts({geo:'kunal761',name:'388-home',store:{ct_pool:'1',ct_demodone:'1'}}));
  const until=async(f,ms)=>{const t=Date.now();while(Date.now()-t<ms){if(await b.page.evaluate(f))return true;await b.page.waitForTimeout(100);}return false;},see=()=>b.page.evaluate(()=>{const on=(s)=>[...document.querySelectorAll('[data-ct="'+s+'"]')].some(e=>e.getBoundingClientRect().height>0),tile=(k)=>{const e=document.querySelector('[data-ct="tile-ic-'+k+'"]');if(!e)return false;const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&!!h.closest('[data-ct="home-scroller"]');};
    return {card:on('rev-ready'),home:on('home-scroller'),summary:on('rev-summary'),tiles:['learn','puzzle','analyze','play'].filter(tile).length};});
  try{await b.open();await RV.seed(b,RV.SEED);await b.open();await b.tile('Review');await b.settle(600);await b.page.locator('[data-ct="game-row"]').nth(1).click();const began=await until(()=>!!document.querySelector('[data-ct="ana-wait"]'),12000);await b.home();await b.settle(500);
    const early=await b.page.evaluate(()=>!!window.__ctReview),s0=await see(),ended=await until(()=>!!document.querySelector('[data-ct="rev-ready"]'),75000);await b.settle(700);const s1=await see();if(process.env.CT_G388_SHOT)await b.shot(process.env.CT_G388_SHOT+'-home');
    L.say(began&&!early&&ended&&s0.home&&s0.tiles===4,P+'TC-R557rr10 DENOMINATOR a review was running when he was on Home, with its four tiles under his finger, and it ended while he was there',{began,early,ended,s0});
    L.say(s1.card&&s1.home&&!s1.summary,P+'TC-R557rr10 the card lies over Home, and the review\'s summary does not stand in front of Home',s1);
    await b.tapCt('rev-ready-later',900);const s2=await see();L.say(!s2.card&&s2.home&&!s2.summary&&s2.tiles===4,P+'TC-R557rr10 after Later he is on Home as it was: '+s2.tiles+' of its four tiles are under his finger',s2);
    await b.tile('Review');await b.settle(900);const s3=await see();L.say(s3.summary&&!s3.home&&!s3.card,P+'TC-R557rr10 and the tile Review opens the finished review',s3);
  }catch(e){L.say(false,P+'TC-R557rr10 could not be read to its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220));}
  L.say(b.errs.length===0,P+'TC-R557rr10 zero app errors',b.errs.slice(0,3));await b.close();}
L.run(async()=>{
  if(BLOCKS.includes('clock'))await clock();
  if(BLOCKS.includes('home'))await home();
  if(BLOCKS.includes('card'))for(const G of GEOS){const P=(LBL[G]||G)+' ';
    const b=await L.launch(L.geoOpts({geo:G,name:'388-'+G,store:{ct_pool:'1'}}));
    await b.open();await RV.seed(b,RV.SEED);await b.open();
    let started=false,onTac=false,before=null,s=null;
    try{await b.tile('Review');await b.settle(700);await b.page.locator('[data-ct="game-row"]').first().click();
      const t0=Date.now();while(Date.now()-t0<20000){if(await b.page.locator('[data-ct="ana-wait"]').count()){started=true;break;}await b.page.waitForTimeout(150);}
      await D.states['tactics'](b);await b.settle(900);
      before=await b.page.evaluate(READ);onTac=!!before.board&&!before.card;
      const tw=Date.now();while(Date.now()-tw<180000){if(await b.page.locator('[data-ct="rev-ready"]').count())break;await b.page.waitForTimeout(300);}
      await b.settle(400);s=await b.page.evaluate(READ);if(process.env.CT_G388_SHOT)await b.shot(process.env.CT_G388_SHOT+'-'+G);
    }catch(e){L.note(P+'drive: '+String(e).slice(0,200));}
    s=s||{card:null,board:null,barBtns:[],title:'',game:''};
    L.say(started&&onTac,P+'TC-R557rr1 DENOMINATOR a review was running from his list and he was on Tactics, the board painted, no card yet ('+JSON.stringify({started,onTac})+')');
    L.say(!!s.card,P+'TC-R557rr1 DENOMINATOR the ready card is on the Tactics screen once the review finishes');
    const C=s.card,B=s.board;
    const cx=C?C.l+C.w/2:NaN,cy=C?C.t+C.h/2:NaN,bx=B?B.l+B.w/2:NaN,by=B?B.t+B.h/2:NaN;
    L.say(!!(C&&B)&&near(cx,bx,3)&&near(cy,by,3)&&s.at==='board',P+'TC-R557rr1 the card sits over the middle of the board: card centre '+(C?cx.toFixed(1)+','+cy.toFixed(1):'-')+', board centre '+(B?bx.toFixed(1)+','+by.toFixed(1):'-')+' (data-at '+s.at+')',{C,B});
    L.say(!!(C&&B)&&C.l>=B.l-0.5&&C.r<=B.r+0.5&&C.t>=B.t-0.5&&C.b<=B.b+0.5,P+'TC-R557rr1 the card lies inside the board ('+JSON.stringify(C)+' in '+JSON.stringify(B)+')');
    const okBtn=(x,re)=>!!(x&&x.r&&re.test(x.t)&&x.inCard&&x.r.w>=44&&x.r.h>=44&&x.r.t>=0&&x.r.b<=s.vh&&x.r.l>=0&&x.r.r<=s.vw);
    L.say(okBtn(s.open,/^Open the review$/)&&okBtn(s.later,/^Later$/),P+'TC-R557rr2 two buttons in the card, each 44 or more: Open the review '+(s.open&&s.open.r?s.open.r.w+'x'+s.open.r.h:'-')+', Later '+(s.later&&s.later.r?s.later.r.w+'x'+s.later.r.h:'-'),{open:s.open,later:s.later});
    const band=C?await b.page.evaluate(BAND,{top:1,bot:B?B.t-1:s.safeTop+64}):{n:0,hits:[]};
    const barOk=s.barBtns.length>0?s.barBtns.every(x=>x.self&&!x.inCard):true;
    L.say(!!(C&&B)&&C.t>B.t&&barOk&&band.hits.length===0&&(band.n>0||s.barBtns.length>0),P+'TC-R557rr3 the top row stays clear: card top '+(C?C.t:'-')+' below board top '+(B?B.t:'-')+'; '+s.barBtns.length+' top-row controls hit themselves ('+barOk+'); '+band.hits.length+' of '+band.n+' band points in the card',{bar:s.barBtns,band});
    L.say(s.title==='Your review is ready'&&!s.gameCut&&s.game==='Game vs DukeKarlCountIsouard99 \u00b7 Blitz \u00b7 you won',P+'TC-R557rr4 the words, whole (not cut: '+!s.gameCut+'): "'+s.title+'" / "'+s.game+'"');
    const bb=before&&before.board;
    L.say(!!(bb&&B)&&['l','t','w','h'].every(k=>near(bb[k],B[k],0.5)),P+'TC-R557rr6 the board does not move when the card comes ('+JSON.stringify(bb)+' -> '+JSON.stringify(B)+')');
    // rr5: it stays, 8 s, and after a tap on the top row
    let s2=null,tapped='';
    if(C){await b.page.waitForTimeout(8000);
      /* upright the top row's Next motif; sideways the top row is Back, Tactics, Strategy, Menu, so its Tactics tab (the one showing) */
      try{if(await b.page.locator('[data-ct="tactics-next"]').count()){await b.tapCt('tactics-next',700);tapped='Next motif';}
        else{const t=b.page.locator('[data-ct="tactics-bar"] button',{hasText:/^Tactics$/}).first();if(await t.count()){const bx=await t.boundingBox();await b.page.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);await b.page.waitForTimeout(700);tapped='Tactics';}}}catch(e){L.note(P+'tap the top row: '+String(e).slice(0,100));}
      await b.settle(400);s2=await b.page.evaluate(READ);}
    const C2=s2&&s2.card,B2=s2&&s2.board;
    L.say(!!(C2&&B2)&&near(C2.t+C2.h/2,B2.t+B2.h/2,3)&&near(C2.l+C2.w/2,B2.l+B2.w/2,3)&&!!tapped,P+'TC-R557rr5 it stays until tapped: 8 s on'+(tapped?' and after '+tapped+' in the top row':'')+', still over the board\'s middle',{C2,B2,tapped});
    // rr7: back to the Discover list, a screen with no board: the middle of the screen, clear of the top row
    let h=null,hb={n:0,hits:[]};
    if(C2){try{await b.tapCt('tactics-back',700);await b.settle(500);h=await b.page.evaluate(READ);hb=await b.page.evaluate(BAND,{top:1,bot:h.safeTop+64});}catch(e){L.note(P+'back: '+String(e).slice(0,100));}}
    const HC=h&&h.card;const midY=h?(h.safeTop+h.vh-h.safeBot)/2:0;
    L.say(!!HC&&h.at==='screen'&&!h.board&&near(HC.l+HC.w/2,h.vw/2,3)&&near(HC.t+HC.h/2,midY,3)&&hb.n>0&&hb.hits.length===0,P+'TC-R557rr7 on the Discover list (no board) the card is in the middle of the screen ('+(HC?(HC.l+HC.w/2).toFixed(1)+','+(HC.t+HC.h/2).toFixed(1):'-')+' against '+(h?(h.vw/2)+','+midY.toFixed(1):'-')+') and clear of the top row ('+hb.hits.length+' of '+hb.n+')',{HC});
    // rr8: Later or Open the review
    if(LATER[G]){let gone=false;
      try{if(HC){await b.tapCt('rev-ready-later',500);gone=!(await b.page.locator('[data-ct="rev-ready"]').count());await b.page.waitForTimeout(2000);gone=gone&&!(await b.page.locator('[data-ct="rev-ready"]').count());}}catch(e){L.note(P+'later: '+String(e).slice(0,100));}
      L.say(gone,P+'TC-R557rr8 Later puts the card away, and it stays away (2 s)');}
    else{let opened=false;
      try{if(HC){await b.tapCt('rev-ready-open',500);await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:5000});opened=!(await b.page.locator('[data-ct="rev-ready"]').count());}}catch(e){L.note(P+'open: '+String(e).slice(0,100));}
      L.say(opened,P+'TC-R557rr8 Open the review goes to the finished review, and the card is gone');}
    L.say(b.errs.length===0,P+'TC-R557rr zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'388-review-ready-card-on-the-board');
