'use strict';
// GEOMETRY [PL12, batch 18 B11]: what is kept and given back does not depend on the screen, so blocks (case), (moves), (leave), (fail), (stop) and (pp) run at his
// phone (kunal761, 375x761 with insets, R19). Where the way back stands does: block (sizes) reads it at the small phone (se, 320x568), sideways (761x375
// and 568x320, where the summary's foot is gone and the way back is the arrow at the top left) and in a computer window (1280x800). CT_G451_GEOS picks them.
// THE ENGINE BRANCH, STATED: no launch names ct_pool, so the review runs as it does on a phone of this machine's cores. The opponent is Pip (the app's own
// engine) or, in (moves), Astrid (Stockfish), so the game goes on after a review has had the engine. (fail) makes every review search fail; (stop) swallows
// the engine's 'go', so the review is still working when it is stopped.
// gates/regress/451-analyze-during-a-live-game-keeps-the-game.js - ANALYZE IN THE MIDDLE OF A GAME KEEPS THE GAME. TC-PL12-01..07.
//
// WHY [PL12, batch 18; jobs/analyze-during-a-live-game-keeps-the-game-2026-12-23, his pick B on question 253, 23 Dec 2026; the audit's A2-03]: one tap on
// Analyze in the More sheet of a game against the computer opened the review of the moves so far and threw the game away. Its only ways out were Back to games
// and the tabs, and New game had no Resume row after it; a 3 minute game with its clock running went the same way. Now the game waits: its clocks hold,
// and Back to your game stands where Back to games is and goes back to the board as it was. Built on the kept game (PL10, gate 450).
//
// THE LINES
//  TC-PL12-01  THE JOB'S OWN CASE: four moves into a 3 minute game against Pip, More, Analyze: the review of the moves so far opens; both its ways back (the arrow
//              at the top left and the button at the foot) say Back to your game and nothing says Back to games; the time he spends there is not taken off his
//              clock; one tap gives back the same position, moves, clocks, sides and strength; he plays on and the computer answers, once.
//  TC-PL12-02  as Black against Stockfish, from the review's own moves screen: back to its summary, then the arrow at the top left, and the game is as it was.
//  TC-PL12-03  leaving the review another way keeps the game: by its own More sheet for the list of games, and by closing the app while it is open, Home's
//              row says "Game in progress, your move" with the time he had, New game offers it too, and the row opens it as it was. When the game is
//              ended in another tab, its review here says Back to games again and goes to the list: there is no game to go back to.
//  TC-PL12-04  the review fails: its panel says Back to your game, and goes there.
//  TC-PL12-05  the review is stopped while it works: he is back at his game.
//  TC-PL12-06  Pass and Play is as it was: the review says Back to games and goes to the list; the game is on Home (that is PL10's).
//  TC-PL12-07  at the other sizes the way back is whole, on the screen, 44 tall and what is under the finger, and goes back to the game.
//
// LIMITS: an online game has its own Analyze as before (not driven here: it needs the service). Closed while the computer is thinking is gate 450's: it comes
// back through the same row.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=51 red=20 scope=trial:b5fdc7f7f1a4 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-during-a-live-game-keeps-the-game-2026-12-23.json, break the-review-does-not-know-the-game: the tree before: the review is not told which game it is of, so its ways back say Back to games and go to the list - red: TC-PL12-01, TC-PL12-02, TC-PL12-03, TC-PL12-04, TC-PL12-05, TC-PL12-07; the real code (bundle 42363deb5e7c) 51 of 51 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=51 red=9 scope=trial:c89ef98f5a0e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-during-a-live-game-keeps-the-game-2026-12-23.json, break back-to-your-game-only-closes-the-review: the button says Back to your game and only closes the review: he is left on the list of games - red: TC-PL12-01, TC-PL12-02, TC-PL12-07; the real code (bundle 42363deb5e7c) 51 of 51 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=51 red=2 scope=trial:ccffd195dc98 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-during-a-live-game-keeps-the-game-2026-12-23.json, break pass-and-play-too: the change reaches Pass and Play, which his answer left as it is - red: TC-PL12-06; the real code (bundle 42363deb5e7c) 51 of 51 in the same run
const L=require('../lib');
const P=require('../drive/play');
const R=require('../drive/review');
const {KEY,row,tapRow,resumeTxt,rec,seen,secs,same,diff,until,nMoves,reopen,newGame,clockGame}=require('../drive/kept');
const GEOS=(process.env.CT_G451_GEOS||'kunal761,se,w761h375,w568h320,w1280h800').split(',').filter(Boolean);
const ONLY=(process.env.CT_G451_ONLY||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const FULL=GEOS[0];
const errs=(b,T)=>L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));

// every way back out of a review that is painted, by what it says (its words, or the name of an arrow that has none), whole or not, and whether a finger on its middle lands on it
const ways=(b)=>b.page.evaluate(()=>{const nm=(e)=>((e.innerText||'').trim()||e.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim();const lab=(e)=>(e.getAttribute('aria-label')||'').trim();
  return [...document.querySelectorAll('button')].filter(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden'&&(/Back to (your game|games)$/.test(nm(e))||/^Back to (your game|games)$/.test(lab(e)));}).map(e=>{const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
    return {n:/Back to/.test(nm(e))?nm(e):lab(e),foot:/Back to/.test((e.innerText||'')),x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,in:r.left>=-0.5&&r.top>=-0.5&&r.right<=innerWidth+0.5&&r.bottom<=innerHeight+0.5,cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,hit:!!h&&(h===e||e.contains(h))};});});
const yours=(w)=>w.length>0&&w.every(x=>/Back to your game$/.test(x.n));
const tapWay=async(b,foot)=>{const w=(await ways(b)).find(x=>x.foot===foot);if(!w)throw new Error('no way back '+(foot?'at the foot':'at the top left'));await b.page.mouse.click(w.x+w.w/2,w.y+w.h/2);await b.settle(500);await P.ensureMovesShown(b).catch(()=>{});await b.settle(250);};
// More, then Review this game (batch 18 PL17: the row's name, it was Analyze), as he does it; then the review's summary
const analyze=async(b)=>{await P.tapBtn(b,/^More$/,500);await P.tapBtn(b,/^Review this game$/,150);};
const summary=async(b,ms)=>{const ok=await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:ms||150000}).then(()=>true,()=>false);await b.settle(500);return ok;};
// four moves into a game against Pip (two of his, two of the computer's), his move
const fourIn=async(b,o)=>{await clockGame(b,o);await b.move('e2','e4',0);await until(b,9000,async()=>(await P.plies(b))>=2);await b.move('g1','f3',0);await until(b,9000,async()=>(await P.plies(b))>=4);await b.settle(500);return P.plies(b);};

// ── 01 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function theCase(){
  const T='TC-PL12-01 '+FULL+' a 3 minute game against Pip: ';const b=await L.launch({geo:FULL,name:'pl12-case'});await b.open();
  try{
    const n0=await fourIn(b,{bot:'Pip',time:'3 min'});const s0=await seen(b);
    L.say(n0===4&&!!s0&&secs(s0.ct)>0&&secs(s0.cb)>0,T+'DENOMINATOR four moves in, both clocks showing, his move',{n0,ct:s0&&s0.ct,cb:s0&&s0.cb});
    const t0=Date.now();await analyze(b);const ok=await summary(b);const w=await ways(b);const k0=await rec(b);
    L.say(ok,T+'Review this game opens the review of the moves so far');
    L.say(yours(w)&&w.some(x=>x.foot)&&w.some(x=>!x.foot),T+'its ways back, the arrow at the top left and the button at the foot, both say Back to your game; none says Back to games',w.map(x=>x.n));
    await b.settle(5000);const k1=await rec(b);const away=Math.round((Date.now()-t0)/1000);
    L.say(!!k0&&!!k1&&JSON.stringify(k0.clk)===JSON.stringify(k1.clk)&&k1.mv.length===4,T+'while he reads it the game waits, its clocks held',{k0:k0&&k0.clk,k1:k1&&k1.clk});
    await tapWay(b,true);const s1=await seen(b);
    L.say(same(s0,s1),T+'the button at the foot gives back the same position, moves, sides, players and strength',{diff:diff(s0,s1)});
    const lost=s1?secs(s0.cb)-secs(s1.cb):null;L.say(away>=5&&!!s1&&s1.ct===s0.ct&&lost>=0&&lost<=3,T+'and the same clocks: '+away+' seconds away cost him '+lost,{was:[s0.ct,s0.cb],now:[s1&&s1.ct,s1&&s1.cb],away});
    await b.move('f1','c4',0);const on=await until(b,9000,async()=>(await nMoves(b))>=6);await b.settle(2500);const n1=await nMoves(b);
    L.say(!!on&&n1===6,T+'he plays on and the computer answers, once',{n1});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 02 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function theMovesScreen(){
  const T='TC-PL12-02 '+FULL+' as Black against Stockfish (Astrid): ';const b=await L.launch({geo:FULL,name:'pl12-moves'});await b.open();
  try{
    await clockGame(b,{bot:'Astrid',black:1});await until(b,12000,async()=>(await P.plies(b))>=1);await b.move('e7','e5',0);await until(b,12000,async()=>(await P.plies(b))>=3);await b.settle(500);const s0=await seen(b),n0=await P.plies(b);
    L.say(n0===3&&!!s0&&/^h/.test(s0.files),T+'DENOMINATOR three moves in, the board turned to Black, his move',{n0,files:s0&&s0.files});
    await analyze(b);const ok=await summary(b);await R.startReview(b);const N=await R.goPly(b,999);const m=await seen(b);
    L.say(ok&&N===3,T+'its review holds the three moves played',{ok,N});
    await b.tapCt('rev-back',600);const w=await ways(b);L.say(yours(w),T+'back on its summary the way back still says Back to your game',w.map(x=>x.n));
    await tapWay(b,false);const s1=await seen(b);L.say(same(s0,s1)&&!!m,T+'the arrow at the top left gives back the game as it was',{diff:diff(s0,s1)});
    await b.move('d7','d6',0);const on=await until(b,15000,async()=>(await nMoves(b))>=5);await b.settle(2500);const n1=await nMoves(b);
    L.say(!!on&&n1===5,T+'he plays on and the computer answers, once, after the review had the engine',{n1});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 03 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function leaving(){
  const T='TC-PL12-03 '+FULL+' ';const b=await L.launch({geo:FULL,name:'pl12-leave'});await b.open();
  const isList=()=>b.page.locator('textarea').first().isVisible().catch(()=>false);
  try{
    await fourIn(b,{bot:'Pip',time:'3 min'});let s0=await seen(b);
    // the summary covers the tabs, so the other ways off a review are its own More sheet (New game: another game to review) and closing the app
    for(const [how,leave] of [['left by its More sheet for the list of games',async()=>{await R.startReview(b);await b.tapCt('rev-more',500);await b.tapText(/^New game$/,{wait:900});const l=await isList();await b.home();await b.settle(400);return l;}],
      ['open when the app was closed',async()=>{await reopen(b,1500);return true;}]]){
      await analyze(b);const ok=await summary(b),left=await leave();
      const r=await row(b);L.say(ok&&left&&!!r&&r.say==='Game in progress, your move'&&secs(s0.cb)-secs(r.clock)<=3&&secs(s0.cb)-secs(r.clock)>=0,T+'the review '+how+': Home says "Game in progress, your move" with the time he had ('+s0.cb+')',{ok,left,r});
      await newGame(b);const w=await resumeTxt(b);L.say(!!w&&w.indexOf('(2 moves played)')>0,T+'the review '+how+': New game offers it too',{w});
      await b.home();await b.settle(400);await tapRow(b);await P.ensureMovesShown(b);await b.settle(250);const s1=await seen(b);
      L.say(same(s0,s1)&&secs(s0.cb)-secs(s1.cb)<=4,T+'the review '+how+': the row opens the game as it was',{diff:diff(s0,s1),clocks:[s0.cb,s1&&s1.cb]});s0=s1||s0;
    }
    // the game ends in another tab while its review is open here
    await analyze(b);const ok=await summary(b),w0=await ways(b);const p2=await b.ctx.newPage();await p2.goto(b.url+'index.html',{waitUntil:'domcontentloaded'});await p2.evaluate((k)=>localStorage.removeItem(k),KEY);await b.settle(500);await p2.close();
    const w1=await ways(b);await tapWay(b,true);const l=await isList();
    L.say(ok&&yours(w0)&&w1.length>0&&w1.every(x=>/Back to games$/.test(x.n))&&l,T+'the game ended in another tab: its review here says Back to games again, and goes to the list',{before:w0.map(x=>x.n),after:w1.map(x=>x.n),list:l});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 04 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function itFails(){
  const T='TC-PL12-04 '+FULL+' the review stops by itself: ';const b=await L.launch({geo:FULL,name:'pl12-fail',engineFail:'review'});await b.open();
  try{
    await fourIn(b,{bot:'Pip',time:'3 min'});const s0=await seen(b);await analyze(b);
    const up=await b.page.locator('[data-ct="ana-fail"]').waitFor({state:'visible',timeout:120000}).then(()=>true,()=>false);await b.settle(300);const f=await b.engineFail(),w=await ways(b);
    L.say(up&&!!f&&f.failed>0,T+'DENOMINATOR its engine was made to fail and the panel says the review stopped',{up,f});
    L.say(yours(w)&&w.every(x=>x.in&&!x.cut&&x.h>=44),T+'the panel\'s way back says Back to your game, whole',w);
    await tapWay(b,true);const s1=await seen(b);L.say(same(s0,s1)&&secs(s0.cb)-secs(s1.cb)<=3,T+'and goes there, the game as it was',{diff:diff(s0,s1),clocks:[s0.cb,s1&&s1.cb]});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 05 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function stopped(){
  const T='TC-PL12-05 '+FULL+' the review stopped while it works: ';const b=await L.launch({geo:FULL,name:'pl12-stop'});
  await b.ctx.addInitScript(()=>{const pm=Worker.prototype.postMessage;Worker.prototype.postMessage=function(m,...a){if(window.__holdGo&&typeof m==='string'&&/^go /.test(m))return;return pm.call(this,m,...a);};});await b.open();
  try{
    await fourIn(b,{bot:'Pip',time:'3 min'});const s0=await seen(b);await b.page.evaluate(()=>{window.__holdGo=1;});await analyze(b);
    const up=await b.page.locator('[data-ct="ana-stop"]').waitFor({state:'visible',timeout:30000}).then(()=>true,()=>false);await b.settle(900);const sum=!!(await b.rect('[data-ct="rev-summary"]'));
    L.say(up&&!sum,T+'DENOMINATOR the review is still working',{up,sum});
    await b.tapCt('ana-stop',400);await P.tapBtn(b,/^Stop review$/,700);await P.ensureMovesShown(b).catch(()=>{});await b.settle(250);const s1=await seen(b);
    L.say(same(s0,s1)&&secs(s0.cb)-secs(s1.cb)<=3,T+'he is back at his game, as it was',{diff:diff(s0,s1),clocks:[s0.cb,s1&&s1.cb]});
    await b.move('f1','c4',0);const on=await until(b,9000,async()=>(await nMoves(b))>=6);L.say(!!on,T+'and it goes on',{n:await nMoves(b)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 06 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function passAndPlay(){
  const T='TC-PL12-06 '+FULL+' Pass and Play: ';const b=await L.launch({geo:FULL,name:'pl12-pp'});await b.open();
  try{
    await clockGame(b,{pp:1});for(const [f,t] of [['e2','e4'],['e7','e5'],['g1','f3']])await b.move(f,t,300);await analyze(b);const ok=await summary(b);const w=await ways(b);
    L.say(ok&&w.length>0&&w.every(x=>/Back to games$/.test(x.n)),T+'its review says Back to games, as before',w.map(x=>x.n));
    await tapWay(b,true);const list=await b.page.locator('textarea').first().isVisible().catch(()=>false);L.say(list,T+'and goes to the list of games');
    await b.home();await b.settle(400);const r=await row(b);L.say(!!r&&r.say==='Game in progress, Black to move',T+'the game itself is on Home, as any game in progress is',r);
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 07 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function sizes(){
  for(const geo of GEOS.slice(1)){
    const T='TC-PL12-07 '+geo+' ';const b=await L.launch({geo,name:'pl12-size-'+geo});await b.open();
    try{
      const n0=await fourIn(b,{bot:'Pip',time:'3 min'});const s0=await seen(b);await analyze(b);const ok=await summary(b);const w=await ways(b);
      L.say(n0===4&&ok&&yours(w),T+'DENOMINATOR four moves in, the review is open and its way back says Back to your game',{n0,ok,w:w.map(x=>x.n)});
      L.say(w.length>0&&w.every(x=>x.in&&!x.cut&&x.hit&&x.h>=43.5&&x.w>=43.5),T+'it is whole, on the screen, 44 or more each way and what is under the finger',w);
      await tapWay(b,w.some(x=>x.foot));const s1=await seen(b);L.say(same(s0,s1)&&secs(s0.cb)-secs(s1.cb)<=3,T+'and it goes back to the game as it was',{diff:diff(s0,s1),clocks:[s0&&s0.cb,s1&&s1.cb]});
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();
  }
}

L.run(async()=>{
  if(runs('case'))await theCase();
  if(runs('moves'))await theMovesScreen();
  if(runs('leave'))await leaving();
  if(runs('fail'))await itFails();
  if(runs('stop'))await stopped();
  if(runs('pp'))await passAndPlay();
  if(runs('sizes'))await sizes();
},'451-analyze-during-a-live-game-keeps-the-game');
