'use strict';
// GEOMETRY [PL10, batch 18 B11]: what is kept, held and put back does not depend on the screen, so those blocks run at his phone (kunal761, 375x761 with
// insets, R19). Home's row does: block (home) reads it at kunal761, at the small phone (se, 320x568), sideways (761x375 and 568x320) and in two computer
// windows (1280x800, and 1280x600, the shortest gate 141 holds). CT_G450_GEOS picks those sizes; the first is where the other blocks run.
// THE ENGINE BRANCH, STATED: no launch names ct_pool. The computer is Pip (the app's built-in engine) and, in one arm of (computer), Astrid (Stockfish).
// gates/regress/450-a-game-in-progress-survives-closing-the-app.js - A GAME IN PROGRESS IS NEVER LOST. TC-PL10-01..11.
//
// WHY [PL10, batch 18; jobs/a-game-in-progress-survives-closing-the-app-2026-12-23, his pick of 23 Dec 2026, bug 1 of 11; the audit's A2-01 and A2-12]: four
// moves into a game against the computer, closing and opening the app lost it - Home said nothing and New game had no Resume row - and a game left for
// Home said nothing either while its clock ran on unseen. Now the game is kept on the phone as it is played (ct_keptgame); a row at the top of Home and
// the row on New game both go straight back to the board as it was; its clocks hold and the computer waits while he is away from it; and it goes when
// the game ends or another game takes its place, never before he has said so.
//
// THE FIVE THINGS THAT MUST NEVER HAPPEN, each with its lines (red on the tree before, which keeps nothing):
//   a kept game that opens a broken board ....... 01 (the same 64 squares, moves, sides, clocks, opponent) and 02 (records it cannot trust are not offered)
//   a clock that ran while the app was closed ... 03
//   a computer that moves twice, or never ....... 04
//   a finished game offered back ................ 05
//   a Home that scrolls or jumps ................ 07
// THE LINES
//  TC-PL10-01  THE JOB'S OWN CASE: four moves against Pip on a 10 minute clock, the app closed for 3 seconds and opened again: Home's row says "Game in
//              progress, your move" and the time left; New game's row says how many moves; a tap on either is the same position, moves, sides, clocks,
//              opponent and strength; he plays on and the computer answers; resigned, nothing is left, there or after opening again. Then the
//              same for Pass and Play with a clock, and as Black.
//  TC-PL10-02  a record it cannot trust - another version, none, not JSON, a move that is not legal, moves that do not lead to the position written, a clock at
//              zero, no clocks, a missing king, a game already over, an opponent it does not know - gives no row, no Resume and no error; the good one does.
//  TC-PL10-03  the clock holds while the app is closed, on Home, under New game and in a lesson, and runs on from there when he is back; and while the
//              game is in front of him it runs (so the holds are not a dead clock).
//  TC-PL10-04  closed with the computer to move: Home says so and it does not move behind Home; back on the board it moves once - the count of plies a
//              good while later is still one more - and the game goes on. With the app's own engine and with Stockfish.
//  TC-PL10-05  a game that ended - mate, resigned, out of time, a draw agreed, a draw by the material left - leaves no row, on Home or New game, there or
//              after opening again.
//  TC-PL10-06  every door that would put another game in its place asks first ("Tap again to discard your game") and does it on the second tap: Start game after
//              the app was opened again, the menu's Game setup, a game from a photo, a lesson's Play this position.
//  TC-PL10-07  HOME: it opens; the row is the first thing in the column, says the whole sentence, is 44 tall (on a phone) and 12 points or more; it does not scroll; and from the
//              first frame that shows it nothing on Home moves - opened cold, and arriving from the board. AND THE COACH IS STILL ONE TAP AWAY [#557, B11, 23 Dec 2026]:
//              where the row has taken the coach line's place, the Coach button stands in the foot row, on the screen, under the finger, 44 tall on a phone, its word
//              12 points or more. Until then that Home had no way to the coach's page at all (gate 525 TC-LS27-04, red on the merged tree).
//  TC-PL10-08  a lesson or a puzzle over the board: the game is still offered, and opens as it was.
//  TC-PL10-09  a takeback, a takeback to the first move, the promotion picker, a promotion, a set-up position, a game from a photo and Coach mode's note are
//              all as they were after closing.
//  TC-PL10-10  two tabs: this tab's Home follows the other; closing this one does not write its older game over the other's, nor bring back one it ended.
//  TC-PL10-11  it is the phone's own: a signed-in account's backup does not carry it; an online game leaves it; the preview gallery's scripted game leaves it.
//
// HOW AN APP IS CLOSED HERE: the page goes to about:blank (the browser fires pagehide, as closing does), time passes, and the app is opened from its address
// again in the same browser, so the phone's storage is what it left. A crash that fires nothing is not driven: the last clock written is then up to 5
// seconds old (the record is written on every move and every 5 seconds while a clock runs).
// THE ELEMENTS are found by what they say or by hooks older than this job; the two exceptions are Home's row (home-kept) and its clock, and every absence line
// of theirs has a presence line before it.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=67 red=9 scope=trial:c7d59e9a71c6 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-game-in-progress-survives-closing-the-app-2026-12-23--home.json, break the-row-comes-late: the kept game is read after Home is painted, so the row pushes in a moment later and Home jumps - red: TC-PL10-07; the real code (bundle 04773baa79c6) 67 of 67 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=67 red=4 scope=trial:e0102430d316 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-game-in-progress-survives-closing-the-app-2026-12-23--home.json, break the-coach-line-keeps-its-place: the row is added and nothing gives way for it, so on a small or sideways phone Home scrolls - red: TC-PL10-07; the real code (bundle 04773baa79c6) 67 of 67 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=58 red=7 scope=trial:7300cf82a1a1 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-game-in-progress-survives-closing-the-app-2026-12-23.json, break a-finished-game-is-kept: the end of a game no longer clears what was kept, so Home and New game offer a finished game back - red: TC-PL10-01, TC-PL10-05; the real code (bundle e16a9b537869) 58 of 58 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=58 red=9 scope=trial:9af26abb8f49 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-game-in-progress-survives-closing-the-app-2026-12-23.json, break the-clock-runs-while-he-is-away: his clock goes on under Home as it did before, and the time the app was closed is taken off it - red: TC-PL10-01, TC-PL10-02, TC-PL10-03; the real code (bundle e16a9b537869) 58 of 58 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=58 red=1 scope=trial:2d1b4acf4876 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-game-in-progress-survives-closing-the-app-2026-12-23.json, break a-record-is-not-checked: a kept game is opened without checking that its moves lead to the position written beside them, or that it is not already over - red: TC-PL10-02; the real code (bundle e16a9b537869) 58 of 58 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');
const P=require('../drive/play');
const S=require('../drive/scan');
// ── TWO ARMS AT A TIME, THE ONES A CLOCK JUDGES ALONE [batch 18 QA51, #557] ── this gate read 418 s when it last ran: some thirty browsers one after another, nearly all of it
// fixed settles with the machine idle. The arms that read a settled screen or a stored record go on gates/drive/stage.js now, two wide, through the same steps and settles: the
// case without a clock (01, as Black), the two computers (04), the four doors (06), 09, the two tabs (10) and the account (11). The others run one after another when the stage is
// empty (`alone`): every arm that compares a running chess clock to a second or two (01 with a time, 02, 03, 08), the app closed while Stockfish thinks (04), the result card that
// fades (05), Home read on every frame (07) and the gallery's game that plays itself (11). No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one arm at a time.
const ST=require('../drive/stage')(L,{width:2});const alone=[];
const GEOS=(process.env.CT_G450_GEOS||'kunal761,se,w761h375,w568h320,w1280h800,w1280h600').split(',').filter(Boolean);
const ONLY=(process.env.CT_G450_ONLY||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const FULL=GEOS[0];
const {KEY,ROW,row,tapRow,resumeTxt,tapResume,rec,seen,secs,same,diff,until,nMoves,closeApp,reopen,goHome,newGame,clockGame}=require('../drive/kept');
const errs=(b,T)=>L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));

// ── 01 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function theCase(){
  const pick=(process.env.CT_G450_CASE||'').split(',').filter(Boolean).map(Number);   // one of the three by number, so a part ends sooner
  for(const o of [{bot:'Pip',time:'10 min',say:'your move'},{pp:1,time:'5 min',say:'White to move'},{bot:'Pip',black:1,say:'your move'}].filter((x,i)=>!pick.length||pick.includes(i))){const one=async()=>{
    const T='TC-PL10-01 '+FULL+' '+(o.pp?'Pass and Play':'against Pip')+(o.black?' as Black':'')+(o.time?', '+o.time:', no clock')+': ';
    const b=await L.launch({geo:FULL,name:'pl10-case'});await b.open();
    try{
      await clockGame(b,o);
      if(o.pp)for(const [f,t] of [['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6']])await b.move(f,t,300);
      else if(o.black){await until(b,9000,async()=>(await P.plies(b))>=1);await b.move('g8','f6',0);await until(b,9000,async()=>(await P.plies(b))>=3);}
      else{await b.move('e2','e4',0);await until(b,9000,async()=>(await P.plies(b))>=2);await b.move('g1','f3',0);await until(b,9000,async()=>(await P.plies(b))>=4);}
      await b.settle(600);const n0=await P.plies(b),s0=await seen(b);
      L.say(n0===(o.black?3:4)&&!!s0&&s0.n===32&&(!o.time||(secs(s0.ct)>0&&secs(s0.cb)>0)),T+'DENOMINATOR the game is live after '+n0+' plies'+(o.time?', both clocks showing':''),{n0,ct:s0&&s0.ct,cb:s0&&s0.cb});
      await reopen(b,3000);
      const r=await row(b);const mine=o.pp?s0.cb:s0.cb;   // his bar is at the foot; in Pass and Play the board is turned to the side to move, whose bar is there
      L.say(!!r&&r.say==='Game in progress, '+o.say,T+'closed for 3 seconds and opened again, Home says "Game in progress, '+o.say+'"',r);
      L.say(!!r&&(o.time?Math.abs(secs(r.clock)-secs(mine))<=1:r.clock===null),T+(o.time?'with the time left, as it was ('+mine+')':'and no time, as the game has no clock'),{row:r&&r.clock,board:mine});
      await newGame(b);const w=await resumeTxt(b);
      L.say(!!w&&w.indexOf('(2 moves played)')>0,T+'New game offers it too, with the moves played',{w});
      await tapResume(b);await P.ensureMovesShown(b);await b.settle(250);
      const s1=await seen(b);
      L.say(same(s0,s1),T+'New game\'s row opens the same position, moves, way round, players and strength',{diff:diff(s0,s1)});
      if(o.time)L.say(!!s1&&Math.abs(secs(s1.ct)-secs(s0.ct))<=1&&secs(s0.cb)-secs(s1.cb)>=0&&secs(s0.cb)-secs(s1.cb)<=2,T+'and the same clocks',{was:[s0.ct,s0.cb],now:[s1&&s1.ct,s1&&s1.cb]});
      await reopen(b,300);await tapRow(b);await P.ensureMovesShown(b);await b.settle(250);const s2=await seen(b);
      L.say(same(s0,s2),T+'and so does Home\'s row, in one tap',{diff:diff(s0,s2)});
      // it plays on
      const f=o.black?['b8','c6']:['f1','c4'];await b.move(f[0],f[1],0);const on=await until(b,9000,async()=>(await nMoves(b))>=(o.pp?n0+1:n0+2));
      L.say(!!on,T+'the game goes on: his move is taken'+(o.pp?'':' and the computer answers'),{plies:await nMoves(b)});
      // and ends
      await P.tapBtn(b,/^More$/,500);await P.tapBtn(b,/^Resign$/,600);await P.tapBtn(b,/^Tap again to resign$/,900);
      const gone=await rec(b);await goHome(b);const r2=await row(b);await reopen(b,300);const r3=await row(b);await newGame(b);const w2=await resumeTxt(b);
      L.say(gone===null&&r2===null&&r3===null&&w2===null,T+'resigned, nothing is left of it: not on Home, not after opening again, not on New game',{gone,r2,r3,w2});
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();
  };if(o.time)alone.push(one);else ST.play('01 no clock',one);}
}

// ── 02 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const AFTER_E4E5='rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1';
const GOOD={v:1,id:'g450',at:1,opp:'human',pc:'w',elo:800,bot:null,tc:{label:'5 min',init:300,inc:0},clk:{w:200000,b:100000,run:true},start:null,began:true,mv:['e2e4','e7e5'],fen:AFTER_E4E5};
const BAD=[['another version',{...GOOD,v:2}],['no version',{...GOOD,v:undefined}],['not JSON','{"v":1,"id":'],['a move that is not legal',{...GOOD,mv:['e2e4','e2e4']}],['moves that do not lead to the position',{...GOOD,mv:['e2e4','d7d5']}],
  ['a clock at zero',{...GOOD,clk:{w:0,b:5000,run:true}}],['no clocks for a game with one',{...GOOD,clk:null}],['a position without the black king',{...GOOD,start:'8/8/8/8/8/8/8/K7 w - - 0 1',mv:[],fen:'8/8/8/8/8/8/8/K7 w - - 0 1'}],
  ['a game already mated',{...GOOD,mv:['f2f3','e7e5','g2g4','d8h4'],fen:'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 0 1'}],['an opponent it does not know',{...GOOD,opp:'online'}],['a list','[]'],['null','null']];
async function badRecords(){
  const T='TC-PL10-02 '+FULL+' ';const b=await L.launch({geo:FULL,name:'pl10-bad'});await b.open();
  const put=async(v)=>{await b.page.evaluate(([k,v])=>{localStorage.setItem(k,v);},[KEY,typeof v==='string'?v:JSON.stringify(v)]);await b.open();await b.settle(200);};
  try{
    await put(GOOD);const r=await row(b);L.say(!!r&&r.say==='Game in progress, White to move'&&r.clock==='3:20',T+'DENOMINATOR a sound record is offered, with White\'s 3:20',r);
    if(r){await tapRow(b);const s=await seen(b);L.say(!!s&&s.n===32&&s.ct==='1:40'&&/^3:(20|19)$/.test(s.cb||''),T+'and opens on 32 men with both clocks',{n:s&&s.n,ct:s&&s.ct,cb:s&&s.cb});}
    const bad=[];for(const [n,v] of BAD){const e0=b.errs.length;await put(v);const q=await row(b);await newGame(b);const w=await resumeTxt(b);const st=await b.page.evaluate(()=>!!document.querySelector('[data-ct="setup-start"]'));if(q||w||!st||b.errs.length>e0)bad.push({n,q:q&&q.say,w,st,errs:b.errs.slice(e0)});}
    L.say(BAD.length===12&&bad.length===0,T+'a record it cannot trust gives no row on Home, none on New game, and no error ('+BAD.map(x=>x[0]).join('; ')+')',bad);
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 03 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function theClock(){
  const T='TC-PL10-03 '+FULL+' a 1 minute game against Pip: ';const b=await L.launch({geo:FULL,name:'pl10-clock',store:{ct_demodone:'1'}});await b.open();
  try{
    await clockGame(b,{bot:'Pip',time:'1 min'});await b.move('e2','e4',0);await until(b,9000,async()=>(await P.plies(b))>=2);
    const a0=secs((await seen(b)).cb);await b.settle(3000);const a1=secs((await seen(b)).cb);
    L.say(a0-a1>=2&&a0-a1<=5,T+'DENOMINATOR in front of him his clock runs ('+a0+' to '+a1+' in 3 seconds)',{a0,a1});
    await goHome(b);const h0=await row(b);await b.settle(3500);const h1=await row(b);
    L.say(!!h0&&!!h0.clock&&h0.clock===(h1&&h1.clock)&&a1-secs(h0.clock)<=2,T+'on Home it holds: 3.5 seconds later the row still says '+(h0&&h0.clock),{h0:h0&&h0.clock,h1:h1&&h1.clock,board:a1});
    await tapRow(b,150);const c0=secs((await seen(b)).cb);L.say(!!h0&&secs(h0.clock)-c0<=1&&secs(h0.clock)-c0>=0,T+'and the board says the same when he is back',{home:h0&&h0.clock,board:c0});
    await b.settle(2500);const c1=secs((await seen(b)).cb);L.say(c0-c1>=2&&c0-c1<=4,T+'where it runs on ('+c0+' to '+c1+')',{c0,c1});
    await reopen(b,4000);const k0=await row(b);await b.settle(1500);const k1=await row(b);
    L.say(!!k0&&!!k0.clock&&c1-secs(k0.clock)<=2&&c1-secs(k0.clock)>=0&&k1&&k1.clock===k0.clock,T+'closed for 4 seconds, it holds ('+c1+' to '+(k0&&k0.clock)+')',{board:c1,k0:k0&&k0.clock,k1:k1&&k1.clock});
    await tapRow(b,150);const d0=secs((await seen(b)).cb);await goHome(b);await newGame(b);await b.settle(3500);
    await tapResume(b,150);const d1=secs((await seen(b)).cb);
    L.say(d0-d1<=2&&d0-d1>=0,T+'under New game it holds as well ('+d0+' to '+d1+' over 3.5 seconds and three taps)',{d0,d1});
    await goHome(b);await b.tile('Discover');await b.settle(3000);const away=!(await b.onHome());await b.home();await b.settle(300);const e0=await row(b);
    L.say(away&&!!e0&&d1-secs(e0.clock)<=2&&d1-secs(e0.clock)>=0,T+'and while he is in Discover ('+d1+' to '+(e0&&e0.clock)+')',{away,d1,row:e0&&e0.clock});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 04 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function theComputer(){
  const START='rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';
  for(const [name,bot,elo] of [['the app\'s own engine (Pip)','pip',500],['Stockfish (Astrid)','astrid',1900]])ST.play('04 '+bot,async()=>{
    const T='TC-PL10-04 '+FULL+' '+name+': ';const who=bot==='pip'?'Pip':'Astrid';
    const b=await L.launch({geo:FULL,name:'pl10-cpu',store:{[KEY]:{...GOOD,opp:'computer',elo,bot,tc:null,clk:null,mv:['e2e4'],fen:START}}});await b.open();
    try{
      const r=await row(b);await b.settle(3500);const n0=await nMoves(b);
      L.say(!!r&&r.say==='Game in progress, '+who+' to move'&&n0===1,T+'closed with the computer to move, Home says so and it does not move behind Home',{say:r&&r.say,plies:n0});
      await tapRow(b,0);const one=await until(b,9000,async()=>(await nMoves(b))>=2);await b.settle(3500);const n1=await nMoves(b),p1=await P.plies(b);
      L.say(!!one&&n1===2&&p1===2,T+'on the board it moves, once ('+n1+' plies 3.5 seconds later)',{n1,p1});
      await b.move('g1','f3',0);const two=await until(b,12000,async()=>(await nMoves(b))>=4);await b.settle(2500);const n2=await nMoves(b);
      L.say(!!two&&n2===4,T+'and answers his next move, once',{n2});
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();
  });
  // closed while it is really thinking: Stockfish is asked, and the app goes away before it answers
  alone.push(async()=>{
  const T='TC-PL10-04 '+FULL+' closed while Stockfish thinks: ';const b=await L.launch({geo:FULL,name:'pl10-think'});await b.open();
  try{
    await clockGame(b,{bot:'Astrid'});await b.tapSq('e2');const c=await b.sqCenter('e4');await b.page.mouse.click(c.x,c.y);await b.settle(120);const n0=await nMoves(b);await closeApp(b,2500);await b.open();await b.settle(300);
    const r=await row(b);L.say(n0===1&&!!r&&/ to move$/.test(r.say),T+'DENOMINATOR it had not answered when the app went away',{n0,say:r&&r.say});
    await tapRow(b,0);await until(b,12000,async()=>(await nMoves(b))>=2);await b.settle(3500);const n1=await nMoves(b);L.say(n1===2,T+'back on the board it moves, once',{n1});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
  });
}

// ── 05 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function theEnd(){
  const K1='4k3/8/8/8/4p3/4K3/8/1N6 w - - 0 1';   // Kxe4 leaves a king and knight against a king
  const ENDS=[['checkmate',null,async(b)=>{for(const [f,t] of [['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']])await b.move(f,t,250);},/^Checkmate!/,true],
    ['a draw agreed',null,async(b)=>{await b.move('e2','e4',250);await b.move('e7','e5',250);await P.tapBtn(b,/^More$/,500);await b.tapCt('more-draw',600);await b.tapCt('more-draw',700);},/^Draw Draw agreed$/,true],
    ['out of time',{...GOOD,clk:{w:2500,b:100000,run:true}},async(b)=>{await until(b,9000,async()=>!!(await b.rect('[data-ct="result-card"]')));},/^Time! Black wins$/,false],
    ['a draw by the material left',{...GOOD,tc:null,clk:null,start:K1,mv:[],fen:K1},async(b)=>{await b.move('e3','e4',500);},/^Draw Too few pieces left to checkmate$/,false]];
  for(const [name,seed,end,card,own] of ENDS)alone.push(async()=>{
    const T='TC-PL10-05 '+FULL+' '+name+': ';const b=await L.launch({geo:FULL,name:'pl10-end',store:seed?{[KEY]:seed}:{}});await b.open();
    try{
      if(own)await clockGame(b,{pp:1});else await tapRow(b);
      if(own){await b.move('a2','a3',250);await b.move('a7','a6',250);const k=await rec(b);L.say(!!k&&k.mv.length===2,T+'DENOMINATOR the game is kept while it is played',{mv:k&&k.mv});}
      else L.say(!!(await rec(b)),T+'DENOMINATOR the game is kept while it is played');
      await end(b);await b.settle(400);const c=await b.text('[data-ct="result-card"]');
      if(own&&name==='checkmate')L.say(!!c&&card.test(c),T+'the game ended on the board',{c});else L.say(!!c&&card.test(c),T+'the game ended',{c});
      const k=await rec(b);await goHome(b);const r=await row(b);await reopen(b,300);const r2=await row(b);await newGame(b);const w=await resumeTxt(b);
      L.say(k===null&&r===null&&r2===null&&w===null,T+'it is not offered back: not on Home, not after opening again, not on New game',{k,r,r2,w});
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();
  });
}

// ── 06 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function theDoors(){
  const AGAIN='Tap again to discard your game';
  const door=async(name,f)=>{const T='TC-PL10-06 '+FULL+' '+name+': ';const b=await L.launch({geo:FULL,name:'pl10-door',store:{[KEY]:GOOD,ct_demodone:'1'}});await b.open();
    try{const r=await row(b);L.say(!!r,T+'DENOMINATOR a game is kept from before the app was opened',r&&r.say);await f(b,T);}catch(e){arm(T,e);}errs(b,T);await b.close();};
  const go=(name,f)=>ST.play('06 '+name,()=>door(name,f));   // four doors, each its own browser: put in line here, driven two at a time
  const kept=async(b)=>{const k=await rec(b);return !!k&&k.id==='g450';};
  go('Start game',async(b,T)=>{await newGame(b);await P.tapBtn(b,/^Pass & Play$/,400);await P.tapBtn(b,/^Start game$/,500);const s=await b.text('[data-ct="setup-start"]');
    L.say(s===AGAIN&&await kept(b),T+'one tap asks and takes nothing',{s});await b.tapCt('setup-start',800);L.say(await rec(b)===null&&(await P.plies(b))===0,T+'the second starts the new game and the old one is gone',{plies:await P.plies(b)});
    await b.move('d2','d4',400);const k=await rec(b);L.say(!!k&&k.id!=='g450'&&k.mv.join()==='d2d4',T+'which is kept from its first move',{mv:k&&k.mv});});
  go('the menu\'s Game setup',async(b,T)=>{await tapRow(b);await b.tapCt('play-menu',600);const p=async()=>{const e=b.page.locator('[data-ct="setup-clock-3 min"]').last();await e.scrollIntoViewIfNeeded();await e.click();await b.settle(300);};await p();
    const w=await b.text('[data-ct="setup-reset-warn"]');L.say(w===AGAIN&&await kept(b),T+'one tap on a time asks and takes nothing',{w});await p();L.say(!(await kept(b)),T+'the second starts again with that time');});
  go('a game from a photo',async(b,T)=>{const F='4k3/8/8/8/8/8/4P3/4K3 w - - 0 1';await S.scan(b,{fen:F});await S.next(b);await S.answer(b,'turn','White');await S.answer(b,'side','White');await S.tapBtn(b,'Play');const c=await S.check(b);
    L.say(!!c&&c.step===2&&c.line==='Tap Play again to discard your game'&&await kept(b),T+'one tap on Play asks and takes nothing',{line:c&&c.line,step:c&&c.step});L.say(!!c&&!!c.lineBox&&c.lineBox.sh<=c.lineBox.ch+1,T+'and the question is whole',c&&c.lineBox);
    await S.tapBtn(b,'Play');await b.settle(700);const k=await rec(b);L.say(!!k&&k.id!=='g450'&&k.start&&k.start.split(' ')[0]===F.split(' ')[0]&&!!k.scan,T+'the second starts it, and it is kept at once, before a move',{start:k&&k.start,scan:k&&k.scan});});
  go('a lesson\'s Play this position',async(b,T)=>{await require('../drive/lesson').states['practice-more'](b);await b.settle(300);
    const has=await b.rect('[data-ct="learn-play-position"]');L.say(!!has,T+'DENOMINATOR the lesson\'s sheet has it',has&&has.text);
    if(has){await b.tapCt('learn-play-position',500);const t=await b.text('[data-ct="learn-play-position"]');L.say(!!t&&t.indexOf(AGAIN)>=0&&await kept(b),T+'one tap asks and takes nothing',{t});
      await b.tapCt('learn-play-position',800);L.say(!(await kept(b)),T+'the second starts it');}});
}

// ── 07 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// every frame from the first that has Home in it: where the row and each item of the column stand
const FRAMES=()=>{try{const F=window.__fr=[];let t0=performance.now();const tick=()=>{const col=document.querySelector('[data-ct="home-col"]');if(col&&col.children.length){const sc=document.querySelector('[data-ct="home-scroller"]');
    const k=[...col.children].filter(x=>{const r=x.getBoundingClientRect();return r.height>0&&getComputedStyle(x).position!=='fixed';}).map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.top*10)/10,Math.round(r.height*10)/10];});
    const e=[...col.querySelectorAll('button')].find(x=>/^\S*\s*Game in progress, /.test((x.textContent||'').trim()));F.push({t:Math.round(performance.now()-t0),row:!!e,k,st:sc?sc.scrollTop:0});}
  if(performance.now()-t0<4000)requestAnimationFrame(tick);};window.__frGo=()=>{F.length=0;t0=performance.now();requestAnimationFrame(tick);};if(!window.__frHold)requestAnimationFrame(tick);}catch(e){}};
const moved=(F)=>{const a=F.filter(x=>x.row);if(!a.length)return null;const z=a[a.length-1];let worst=0,at=null;for(const f of a){if(f.k.length!==z.k.length){return {worst:999,at:f.t,n:f.k.length,want:z.k.length};}f.k.forEach((p,i)=>{if(!i&&f.k.length>3)return;const d=Math.max(Math.abs(p[0]-z.k[i][0]),Math.abs(p[1]-z.k[i][1]));if(d>worst){worst=d;at={t:f.t,item:i,was:p,is:z.k[i]};}});if(f.st)worst=Math.max(worst,f.st);}return {worst:Math.round(worst*10)/10,at,frames:a.length,first:F.findIndex(x=>x.row)};};
async function onHome(){
  const CPU={...GOOD,opp:'computer',elo:500,bot:'pip',tc:{label:'10 min',init:600,inc:0},clk:{w:581000,b:590000,run:true}};
  const LONG={...GOOD,opp:'computer',elo:800,bot:null,pc:'b',tc:{label:'10 min',init:600,inc:0},clk:{w:581000,b:590000,run:true}};   // he is Black and picked no opponent card: "Game in progress, the computer to move", the longest there is
  for(const geo of GEOS)for(const [who,store] of [['a returning player',{ct_demodone:'1'}],['a new player',{}]]){
    if(who==='a returning player'&&!L.geoIs(geo,375,761)&&!L.geoIs(geo,320,568)&&!L.geoIs(geo,568,320))continue;   // both players on the upright phones and on the smallest sideways; elsewhere the new player's Home, which is the fuller one and holds the longer sentence
    alone.push(async()=>{
    const desk=L.GEOS[geo].w>=1024;const T='TC-PL10-07 '+geo+' '+who+': ';const b=await L.launch({geo,name:'pl10-home-'+geo,dev:false,store:{...store,[KEY]:who==='a new player'?LONG:CPU}});await b.ctx.addInitScript(FRAMES);await b.open();await b.settle(3300);
    try{
      const r=await row(b);const m=await b.page.evaluate(()=>{const sc=document.querySelector('[data-ct="home-scroller"]'),col=document.querySelector('[data-ct="home-col"]');const kids=[...col.children].filter(x=>x.getBoundingClientRect().height>0);
        const t=(s)=>[...col.querySelectorAll('button,div')].some(x=>x.children.length===0&&new RegExp(s).test((x.innerText||'').trim()));const tiles=['Discover','Puzzles','Review','Play'].filter(t2=>[...col.querySelectorAll('div')].some(x=>(x.innerText||'').trim()===t2&&x.getBoundingClientRect().height>0));
        const last=[...document.querySelectorAll('button')].filter(x=>col.contains(x)).map(x=>x.getBoundingClientRect()).filter(q=>q.height>0);return {sh:sc.scrollHeight,ch:sc.clientHeight,sx:sc.scrollWidth-sc.clientWidth,tiles,low:Math.round(Math.max(...last.map(q=>q.bottom))*10)/10,vh:innerHeight,today:/ Today \d of 3|Today \d of 3/.test(col.innerText||''),right:Math.round(Math.max(...last.map(q=>q.right))*10)/10,vw:innerWidth,zoom:parseFloat(getComputedStyle(col).zoom)||1,fresh:/New here\?/i.test(col.innerText||'')};});
      const say='Game in progress, '+(who==='a new player'?'the computer to move':'your move');
      L.say(!!r&&r.say===say&&/^9:\d\d$/.test(r.clock||'')&&!r.cut&&r.x>=0&&r.x+r.w<=m.vw+0.5,T+'the row says the whole sentence and the time left',r);
      L.say(!!r&&(desk||r.h>=43.5)&&r.pt>=12,T+(desk?'its words are':'it is 44 tall and its words')+' 12 points or more ('+(r&&r.h)+', '+(r&&r.pt)+')',{h:r&&r.h,pt:r&&r.pt});   // 44 is for a finger: in a computer window the row scales with Home
      const top=await b.page.evaluate((src)=>{const re=new RegExp(src);const col=document.querySelector('[data-ct="home-col"]');const bs=[...col.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>0).sort((a,c)=>a.getBoundingClientRect().top-c.getBoundingClientRect().top);return re.test(((bs[0]&&bs[0].innerText)||'').replace(/^\S+\s+/,'').trim())||re.test(((bs[0]&&bs[0].innerText)||'').trim());},ROW.source);
      L.say(top,T+'it is the first thing to tap on Home');
      L.say(m.tiles.length===4&&m.today,T+'DENOMINATOR the four tiles and the streak card are all there',{tiles:m.tiles,today:m.today});
      if(who==='a new player'&&L.geoIs(geo,375,761))L.say(m.fresh,T+'and the New here card: it gives its place only where even the smallest scale would scroll (320x568), and there the streak card opens the same first lesson (HM11)',{fresh:m.fresh});
      const cd=await require('../drive/home').coachDoor(b);   // the coach line, or the Coach button where the line gave the row its place
      L.say(!!cd&&cd.line!==cd.button&&cd.hit&&cd.x>=-0.5&&cd.y>=-0.5&&cd.x+cd.w<=m.vw+0.5&&cd.y+cd.h<=m.vh+0.5&&!cd.cut&&(cd.line||((desk||cd.h>=43.5)&&cd.pt>=12)),T+'the coach is still one tap away: '+(cd&&cd.button?'the coach line gave the row its place, and the Coach button stands in the foot row'+(desk?'':', 44 tall')+', its word 12 points or more':'the coach line is there with the row')+', on the screen and under the finger',cd);
      const fits=m.sh<=m.ch+1&&m.low<=m.vh+0.5;const f=moved(await b.page.evaluate(()=>window.__fr));let bare=null;
      if(!fits&&L.geoIs(geo,568,320)&&who==='a new player'){await b.page.evaluate((k)=>localStorage.removeItem(k),KEY);await b.open();await b.settle(900);bare=await b.page.evaluate(()=>{const sc=document.querySelector('[data-ct="home-scroller"]');return {sh:sc.scrollHeight,ch:sc.clientHeight,row:!!document.querySelector('[data-ct="home-kept"]')};});}
      if(bare)L.say(m.sx<=0&&m.right<=m.vw+0.5&&!bare.row&&bare.sh>bare.ch+1&&m.sh<=bare.sh+1,T+'this Home does not fit the smallest sideways screen without a game either ('+bare.sh+' in '+bare.ch+'), and the row makes it no taller ('+m.sh+')',{with:m.sh,without:bare});
      else L.say(fits&&m.sx<=0&&m.right<=m.vw+0.5,T+'Home does not scroll and nothing runs off it ('+m.sh+' in '+m.ch+', scale '+m.zoom+')',m);
      L.say(!!f&&f.first===0&&f.worst<=0.5,T+'opened cold, the row is there from Home\'s first frame and nothing moves after it',f);
      if(geo===FULL&&!bare){await tapRow(b);await b.settle(300);await b.page.evaluate(()=>window.__frGo());await goHome(b);await b.settle(3000);const g=moved(await b.page.evaluate(()=>window.__fr));L.say(!!g&&g.first===0&&g.worst<=0.5,T+'coming from the board, the same',g);}
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();
    });
  }
}

// ── 08 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function otherScreens(){
  for(const where of ['a lesson','a puzzle'])alone.push(async()=>{
    const T='TC-PL10-08 '+FULL+' '+where+' over the board: ';const b=await L.launch({geo:FULL,name:'pl10-over'});await b.open();
    try{
      await clockGame(b,{pp:1,time:'5 min'});for(const [f,t] of [['e2','e4'],['e7','e5'],['g1','f3']])await b.move(f,t,300);await b.settle(300);const s0=await seen(b);
      if(where==='a lesson'){const H=require('../drive/lesson');await goHome(b);await H.states['practice-m0'](b);}
      else{const Z=require('../drive/puzzles');await goHome(b);await Z.startTraining(b);}
      await b.settle(600);const o=await seen(b);L.say(!!o&&!!s0&&o.sq!==s0.sq,T+'DENOMINATOR another position is on the board',{n:o&&o.n});
      await b.home();await b.settle(400);const r=await row(b);L.say(!!r&&r.say==='Game in progress, Black to move',T+'Home still offers the game',r);
      await tapRow(b);await P.ensureMovesShown(b);await b.settle(250);const s1=await seen(b);L.say(same(s0,s1)&&Math.abs(secs(s1.cb)-secs(s0.cb))<=2,T+'and it opens as it was',{diff:diff(s0,s1),clocks:[s0.ct,s0.cb,s1&&s1.ct,s1&&s1.cb]});
      await b.move('b8','c6',500);L.say((await nMoves(b))===4,T+'and plays on',{n:await nMoves(b)});
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();
  });
}

// ── 09 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function asItWas(){
  const T='TC-PL10-09 '+FULL+' ';
  ST.play('09 takeback',async()=>{const b=await L.launch({geo:FULL,name:'pl10-tb'});await b.open();
   try{await clockGame(b,{bot:'Pip',coach:1});await b.move('e2','e4',0);await until(b,9000,async()=>(await nMoves(b))>=2);
     // a note on the last move, then a move, the reply and a takeback
     await P.tapBtn(b,/^More$/,500);await b.tapCt('more-coach-note',500);await b.page.locator('textarea').last().fill('my plan');await P.tapBtn(b,/^Save/,500);
     await b.move('g1','f3',0);await until(b,9000,async()=>(await nMoves(b))>=4);await P.tapBtn(b,/^More$/,500);await b.tapCt('more-takeback',500);const s0=await seen(b);await reopen(b,300);await tapRow(b);await P.ensureMovesShown(b);await b.settle(250);const s1=await seen(b);
     L.say((await nMoves(b))===2&&same(s0,s1),T+'a takeback: the two moves given back stay given back',{n:await nMoves(b),diff:diff(s0,s1)});
     await P.tapBtn(b,/^More$/,500);const note=!!(await b.rect('[data-ct="more-coach-note"]'));const k=await rec(b);const saved=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_coachgames')||'[]').length);
     L.say(note&&!!k.coach&&Object.values(k.coach.notes||{}).join()==='my plan'&&saved===1,T+'Coach mode is on, its note is there, and it is still one saved coach game',{note,notes:k.coach&&k.coach.notes,saved});
     await b.tapCt('more-takeback',500);await reopen(b,300);const r=await row(b);await tapRow(b);const s2=await seen(b);L.say(!!r&&r.say==='Game in progress, your move'&&!!s2&&s2.n===32&&(await P.plies(b))===0,T+'taken back to the first move it is still his game',{r:r&&r.say,plies:await P.plies(b)});
   }catch(e){arm(T,e);}errs(b,T+'(takeback) ');await b.close();});
  ST.play('09 promotion',async()=>{const F='8/P6k/8/8/8/8/8/K7 w - - 0 1';const b=await L.launch({geo:FULL,name:'pl10-promo',store:{[KEY]:{...GOOD,tc:null,clk:null,start:F,began:false,mv:[],fen:F}}});await b.open();
   // the picker as gate 65 finds it: the full-screen layer whose words begin "Promote to"; the middle of each of its pieces
   const pick=()=>b.page.evaluate(()=>{const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');return ov?[...ov.querySelectorAll('button')].filter(x=>x.querySelector('img')&&x.getBoundingClientRect().width>1).map(x=>{const r=x.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];}):[];});
   try{const r=await row(b);L.say(!!r&&r.say==='Game in progress, White to move',T+'a set-up position is kept before a move is played',r);await tapRow(b);await b.move('a7','a8',500);const p=await pick();await reopen(b,300);await tapRow(b);const q=await pick(),s=await seen(b);
     L.say(p.length===4&&q.length===0&&!!s&&s.n===3&&(await nMoves(b))===0,T+'closed on the promotion picker: the pawn is where it was and nothing was chosen for him',{p:p.length,q:q.length,n:s&&s.n});
     await b.move('a7','a8',500);const c=await pick();if(c.length===4){await b.page.mouse.click(c[1][0],c[1][1]);await b.settle(500);}const s1=await seen(b),k=await rec(b);await reopen(b,300);await tapRow(b);const s2=await seen(b);
     L.say(!!k&&k.mv.length===1&&/^a7a8[rbn]$/.test(k.mv[0])&&!!s1&&!!s2&&s1.sq===s2.sq,T+'the piece he promoted to is the piece that comes back',{mv:k&&k.mv});
   }catch(e){arm(T,e);}errs(b,T+'(promotion) ');await b.close();});
  ST.play('09 photo',async()=>{const F='r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1';const b=await L.launch({geo:FULL,name:'pl10-photo'});await b.open();
   try{await S.through(b,{fen:F,turn:'b',side:'b',kind:'Play'});await b.settle(900);const s0=await seen(b);await reopen(b,300);await tapRow(b);await b.settle(700);const s1=await seen(b),best=await S.best(b);
     L.say(!!s0&&!!s1&&s0.sq===s1.sq&&s0.files===s1.files&&/^a/.test(s1.files),T+'a game from a photo comes back the way the photo shows it (White at the foot, he plays Black)',{was:s0&&s0.files,is:s1&&s1.files});
     L.say(!!best&&/^best$/i.test(best.head||''),T+'with its best moves row',best&&best.head);
   }catch(e){arm(T,e);}errs(b,T+'(photo) ');await b.close();});
}

// ── 10 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function twoTabs(){
  const T='TC-PL10-10 '+FULL+' two tabs: ';const b=await L.launch({geo:FULL,name:'pl10-tabs'});await b.open();
  try{
    await clockGame(b,{pp:1});await b.move('e2','e4',300);await b.move('e7','e5',300);await goHome(b);
    const p2=await b.ctx.newPage();await p2.goto(b.url+'index.html',{waitUntil:'domcontentloaded'});await p2.waitForFunction(()=>!!document.querySelector('[data-ct="home-kept"]'),null,{timeout:20000}).catch(()=>{});await b.settle(700);
    await p2.locator('[data-ct="home-kept"]').click({timeout:4000}).catch(()=>{});await b.settle(500);
    const sq=async(s)=>{const g=await p2.evaluate(()=>{const e=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];const r=e.getBoundingClientRect();const fl=/h/.test(e.children[56].innerText||'');return {x:r.left,y:r.top,s:r.width/8,fl};});const f=s.charCodeAt(0)-97,r=+s[1]-1;await p2.mouse.click(g.x+((g.fl?7-f:f)+.5)*g.s,g.y+((g.fl?r:7-r)+.5)*g.s);await b.settle(170);};
    await sq('g1');await sq('f3');await b.settle(500);const r=await row(b);
    L.say((await nMoves(b))===3&&!!r&&r.say==='Game in progress, Black to move',T+'the other tab plays on, and this one\'s Home follows',{n:await nMoves(b),r:r&&r.say});
    await closeApp(b,300);const k=await p2.evaluate((k)=>JSON.parse(localStorage.getItem(k)||'null'),KEY);L.say(!!k&&k.mv.length===3,T+'closing this tab does not write its older game over it',{mv:k&&k.mv});
    await b.open();await b.settle(300);await tapRow(b);   // this tab takes the game up at three moves; the other one ends it
    await p2.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(e=>(e.getAttribute('aria-label')||'')==='More');if(x)x.click();});await b.settle(400);
    for(const re of ['^Resign$','^Tap again to resign$']){await p2.evaluate((s)=>{const x=[...document.querySelectorAll('button')].find(e=>new RegExp(s).test((e.innerText||'').trim()));if(x)x.click();},re);await b.settle(650);}
    const k2=await p2.evaluate((k)=>localStorage.getItem(k),KEY);await goHome(b);const r2=await row(b);await closeApp(b,300);const k3=await p2.evaluate((k)=>localStorage.getItem(k),KEY);
    L.say(k2===null&&r2===null&&k3===null,T+'the other tab ended the game: no row here, and closing this tab does not bring it back',{k2,r2,k3});
    await p2.close();
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 11 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const CLOUD=()=>{const me={uid:'u-me',name:'Me'};const saves=window.__saves=[];const W=[];const doc={id:'g1',code:'ABCDE',status:'active',moves:[],chat:[],tc:null,moveAt:Date.now(),w:{uid:'u-me',name:'Me'},b:{uid:'u-them',name:'Them'}};
  const base={ready:Promise.resolve(true),user:me,onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},load:async()=>null,save:async(d)=>{saves.push(JSON.stringify(d));return true;},gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){W.push(cb);setTimeout(()=>cb(JSON.parse(JSON.stringify(doc))),30);return ()=>{};},gamePush:async(id,d)=>{Object.assign(doc,d);return true;},gameLeave(){},mmCancel(){},gameList:async()=>[]};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
async function itsOwn(){
  const T='TC-PL10-11 '+FULL+' ';
  ST.play('11 account',async()=>{const b=await L.launch({geo:FULL,name:'pl10-cloud',store:{[KEY]:GOOD}});await standIn(b.ctx,CLOUD);await b.open('index.html?g=ABCDE');
   try{await b.settle(1200);const on=await b.page.evaluate(()=>/Them/.test((document.querySelector('[data-ct="pbar-top"]')||{}).innerText||''));const k0=await rec(b);
     L.say(on&&!!k0&&k0.id==='g450',T+'an online game opened from a link does not take the kept game\'s place',{on,id:k0&&k0.id});
     await goHome(b);const r=await row(b);L.say(!!r&&r.say==='Game in progress, White to move',T+'and Home offers it still',r);await tapRow(b);await b.move('g1','f3',500);const s=await seen(b);L.say((await nMoves(b))===3&&!!s&&/White/.test(s.top+s.bot)&&/Black/.test(s.top+s.bot),T+'it opens, and it is the game against the person beside him (White and Black), not the one online',{top:s&&s.top,bot:s&&s.bot});
     await b.settle(4500);const sv=await b.page.evaluate(()=>window.__saves);L.say(sv.length>0,T+'DENOMINATOR the signed-in account was sent a backup',{n:sv.length});L.say(sv.length>0&&!sv.some(x=>/keptgame|g450/.test(x)),T+'and the game is not in it: it stays on this phone');
   }catch(e){arm(T,e);}errs(b,T+'(online) ');await b.close();});
  alone.push(async()=>{const b=await L.launch({geo:FULL,name:'pl10-gallery',store:{[KEY]:GOOD}});await b.open();
   try{await b.card('k8',4500);/* re-keyed batch 18 QA47: card ROW is flushed; the harness's own state card k8 plays a scripted game the same way: 1.e4, the reply, 2.Nf3 */const s=await seen(b);const k=await rec(b);L.say(!!s&&/1\.?e4/.test(s.moves)&&!!k&&k.id==='g450'&&k.mv.length===2,T+'a scripted game in the preview gallery is not kept and leaves his alone',{moves:s&&s.moves.slice(-30),id:k&&k.id,mv:k&&k.mv});
   }catch(e){arm(T,e);}errs(b,T+'(gallery) ');await b.close();});
}

L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  // each of these puts its arms in line: on the stage, or behind it in `alone`
  if(runs('case'))await theCase();
  if(runs('bad'))alone.push(badRecords);
  if(runs('clock'))alone.push(theClock);
  if(runs('computer'))await theComputer();
  if(runs('end'))await theEnd();
  if(runs('doors'))await theDoors();
  if(runs('home'))await onHome();
  if(runs('over'))await otherScreens();
  if(runs('was'))await asItWas();
  if(runs('tabs'))ST.play('10 two tabs',twoTabs);
  if(runs('own'))await itsOwn();
  await ST.all();
  for(const arms of alone)await arms();   // one browser on the machine, in the order they always ran in
},'450-a-game-in-progress-survives-closing-the-app');
