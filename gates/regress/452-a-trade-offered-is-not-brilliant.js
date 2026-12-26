'use strict';
// gates/regress/452-a-trade-offered-is-not-brilliant.js - BR14. TC-BR452a..TC-BR452m.
//
// WHY [batch 18, jobs/a-trade-offered-is-not-brilliant-2026-12-23; Kunal's answer on Desk question 262, option 1, both tests, about 10am ET Wed 23 Dec 2026,
// chosen on docs/run-questions build__1797783639411-q18]. Chess.com calls a move Brilliant when it is a good piece sacrifice. Ours also did when the move only
// offered a trade: 18...Bd5 leaves a rook to be taken and takes a rook back (Chess.com: Best). TWO TESTS were added to the picked rule, both read off the board:
//   THE SWAP TEST   a piece LEFT where it can be taken does not count when taking it costs the taker as much or more through a capture the move set up, with
//                   what the move itself took counted for the mover;
//   THE QUEEN TEST  a queen PUT where it can be taken does not count when, with the captures on that square played out and a pawn that queens counted as a
//                   queen, the mover ends level or ahead.
// A move that loses its Brilliant must also lose what was made from it: the sentence that speaks of a sacrifice, the drill's card, the count on the tile.
//
// HOW IT READS. No review search and no network: gates/fixtures/452-a-trade-offered-is-not-brilliant.json holds six of his reviewed games with the numbers a
// saved Quick review holds, each game's tally (grade version 16) and the drill's cards, as the tree before would have saved them. The phone is seeded with them
// and the BUNDLE UNDER TEST opens on them. What is read is what he sees: the 'Grading changed' sheet's lines, the grade chip on the move's line, the sentence in
// the grade sheet, the missed-Brilliant button, the drill tile's counts, the library's shelves - and the two stores the drill reads (ct_mybrilliancies, ct_gamestats).
// The board side of each test is read in node from chess.jsx (gates/engine-extract.js), so CT_SRC controls those lines and CT_APP the rest.
//
//   TC-BR452a node  PRECONDITION the six games replay, and the cards the fixture holds are the tree before's (10 played, 8 missed).
//   TC-BR452b node  THE SWAP TEST on both sides of its edge: 18...Bd5, 20...Ra8, 15.b5 and 30.Qf6+ leave a piece whose taker loses as much (no sacrifice; one
//                   without the test), and 30.Rae1 (v Opponent5), which leaves a rook for less, is still one.
//   TC-BR452c node  WHAT THE MOVE TOOK COUNTS: 23...exf4 takes a pawn and leaves the queen to a queen trade (9 against 8 and 1).
//   TC-BR452d node  THE QUEEN TEST: 24...Qxf1+ (a queen for two rooks) and 24...Qc1+ of his 19 Dec game (a queen for a rook and a new queen) are no
//                   sacrifice; 26...Qxa2 (a queen for a rook) is.
//   TC-BR452e       WHEN THE APP OPENS the missed chances that only offered a trade are gone from the drill (8 missed to 4) and no card of a move he PLAYED is.
//   TC-BR452f       THE SHEET lists his five moves, each 'is no longer Brilliant' with the grade it has now, and nothing else; nothing he played has changed yet.
//   TC-BR452g       UPDATE: the five cards leave (10 played to 5), each game's count of Brilliants falls by its own moves, the tile says so.
//   TC-BR452h       NOT NOW keeps the five cards; opening ONE of the games takes that game's two out and leaves the other three.
//   TC-BR452i       IN THE REVIEW the five read Excellent, Excellent, Excellent, Excellent and Great, and 33.Reg6+ and 25.Nxf7 still read Brilliant.
//   TC-BR452j       THEIR WORDS: no sentence of the five says he gave up or left a piece; 33.Reg6+'s still does.
//   TC-BR452k       THE MARKER: 23...Rf8, 18.Bxg6 and 14.Be4 carry no missed-Brilliant button any more; 25.Bb4 (Qa4) and 17.Ne5 (Bxf5) still do.
//   TC-BR452l       A CHANCE OPEN FOR TWO MOVES (BR13) whose first move only offered a trade: its card goes, and the later chance, 15.Bg5, has a card of its own
//                   once the game's review has been opened.
//   TC-BR452m       A FOLLOWED PLAYER'S card that only offered a trade is not on his shelf and one that gave something up is; no review search was asked of the
//                   engine in this gate ('go depth 16' or deeper), and zero app errors.
// SITUATIONS: his phone 375x761 (Update, the reviews, the marker), 320x568 (Not now, one review, the followed shelf). NOT covered: a live search (gates 356 and
// 424 hold the server's grader to the app's), the deeper levels (both tests are read off the board, so they cannot differ; gate 417 reads 24...Qc1+ and
// 26...Qxa2 at all four), the table over his 42 games (claude/agents/brilliant/br14/table.js).
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no review search runs on it (TC-BR452m): the grades come from saved numbers, and the board's own short reading decides none of them. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=52 red=28 scope=trial:911199c395e9 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-trade-offered-is-not-brilliant-2026-12-23.json, break the-swap-test-asks-only-a-queen: the swap test is asked of a queen only, as before (#554's item 69): 18...Bd5, 20...Ra8, 15.b5 and 30.Qf6+ are Brilliant again, with their sentences, and the missed swaps stay in the drill - red: TC-BR452b, TC-BR452c, TC-BR452e, TC-BR452f, TC-BR452g, TC-BR452i, TC-BR452j, TC-BR452k, TC-BR452l, TC-BR452h; the real code (bundle 47cc28e03a30) 52 of 52 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=52 red=11 scope=trial:4c9aa24957bb how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-trade-offered-is-not-brilliant-2026-12-23.json, break the-queen-test-is-not-asked: a queen put where it can be taken counts however the captures on that square end: 24...Qxf1+ (a queen for two rooks) stays Brilliant and the sheet does not list it - red: TC-BR452d, TC-BR452f, TC-BR452g, TC-BR452i, TC-BR452j, TC-BR452l, TC-BR452m; the real code (bundle 47cc28e03a30) 52 of 52 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=52 red=6 scope=trial:daa000a3f695 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-trade-offered-is-not-brilliant-2026-12-23.json, break the-piece-the-move-took-is-not-counted: what the move itself took is left out of the swap: 23...exf4, a queen trade with a pawn on top, is still marked as a missed Brilliant and keeps its card - red: TC-BR452c, TC-BR452e, TC-BR452g, TC-BR452k, TC-BR452h; the real code (bundle 47cc28e03a30) 52 of 52 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=52 red=5 scope=trial:5a14a7e656dc how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-trade-offered-is-not-brilliant-2026-12-23.json, break a-saved-trade-card-stays-in-the-drill: the cards already saved are never asked: the app opens with the four missed chances that only offered a trade still in the drill, each with a sentence about a piece left to be taken - red: TC-BR452e, TC-BR452g, TC-BR452l, TC-BR452h; the real code (bundle 47cc28e03a30) 52 of 52 in the same run
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','452-a-trade-offered-is-not-brilliant.json'),'utf8'));
const F17=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','417-brilliant-at-every-depth.json'),'utf8'));
const GEOS=(process.env.CT_G452_GEOS||'node,kunal761,se').split(',');
const G=(id)=>FX.games.find(g=>g.id===id),GV=E.GRADE_VER;
/* THE PINS, by hand. ply: the move's index; from the rule before it was Brilliant; now: what it reads with the two tests. */
const FIVE=[{id:'g36',ply:35,name:'18...Bd5',say:'18... Bd5',now:'Excellent'},{id:'g36',ply:39,name:'20...Ra8',say:'20... Ra8',now:'Excellent'},{id:'g15',ply:28,name:'15.b5',say:'15. b5',now:'Excellent'},
  {id:'g27',ply:47,name:'24...Qxf1+',say:'24... Qxf1+',now:'Great'},{id:'g32',ply:58,name:'30.Qf6+',say:'30. Qf6+',now:'Excellent'}];
const STAY=[{id:'g9',ply:64,name:'33.Reg6+'},{id:'g32',ply:48,name:'25.Nxf7'}];
// the marker: each of these he played another move; `best` is the Brilliant that was there. gone: only offered a trade
const MARK=[{id:'g27',ply:45,name:'23...Rf8',best:'exf4',gone:true},{id:'g9',ply:34,name:'18.Bxg6',best:'Bg5',gone:true},{id:'g6',ply:26,name:'14.Be4',best:'Re4',gone:true},
  {id:'g15',ply:48,name:'25.Bb4',best:'Qa4',gone:false},{id:'g6',ply:32,name:'17.Ne5',best:'Bxf5',gone:false}];
const MISSED_STAY=['d1a4','h6g4','d3f5','e4e5'],MISSED_GO=['e5f4','e1e4','d2g5','e1e6'];   // the missed cards, by their answer: Qa4, Ng4, Bxf5, Rxe5 stay; exf4, Re4, Bg5, Rxe6 go
const PLAYED_STAY=['c5f2','g5f7','f2f3','a1e1','e6g6'],PLAYED_GO=['e6d5','c8a8','b4b5','f6f1','g5f6'];
const BRIL_AFTER={'g36':1,'g15':0,'g27':0,'g32':1,'g6':2,'g9':1};   // his Brilliants, a game: 3 1 1 2 2 1 before
const LBL=[...L.GRADES,'Forced'];const SACR=/\b(give|gives|gave) up\b|\b(leave|leaves|left) the \w+ on\b|to be taken|sacrific/i;
const res={};const rep=(id)=>res[id]||(res[id]=E.loadSANs(E.parsePGN(G(id).pgn)));
const board=(pos,mv,t)=>E.brilliantGate(pos,mv,0,1,1,null,3,Object.assign({lossWin:0,playedIsBest:true},t===false?{tradeTests:false}:null));   // every other test passes, so the answer is the sacrifice alone
const row=(g)=>({src:'cc',acct:'kunal2023',pgn:g.pgn,white:g.white,black:g.black,wr:g.wr,tc:'blitz',date:g.date});
const gk=(g)=>'cc:'+g.date+':'+g.white+':'+g.black;
const store=(o)=>{const cache={},stats={};for(const g of FX.games){cache[g.key]={evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:new Array(g.plies).fill(null),pvU:new Array(g.plies+1).fill(null),thU:{},det:1,at:1766400000000,ag:{i:[],p:{}} /* batch 18 RV73 part 2: a saved review that has had its second look (one that kept no answer). Two of these six ask one, and without this they would be looked at behind the open review, with the engine: this gate is the regrade of saved numbers with no search (TC-BR452m) */};stats[gk(g)]={...g.tally,src:'review',engine:'sf',dp:0,gv:16};}
  return Object.assign({ct_ccuser:'kunal2023',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':FX.games.map(row)},ct_pool:'3',ct_evalcache:cache,ct_gamestats:stats,ct_mybrilliancies:FX.cards,ct_bril_reset_v1:'1'},o||{});};
function recordGo(){try{const RW=window.Worker;if(!RW||window.__ctGo)return;window.__ctGo=[];
  const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const pm=w.postMessage.bind(w);w.postMessage=function(m){try{const x=/^go depth (\d+)\b/.exec(String(m));if(x)window.__ctGo.push(+x[1]);}catch(e){}return pm.apply(null,arguments);};return w;};
  W.prototype=RW.prototype;window.Worker=W;}catch(e){}}
// his 19 Dec game (gate 417's fixture, not one of the six): 24...Qc1+ only offers a queen trade, 26...Qxa2 gives the queen up. Neither is in his own list, which the followed shelf leaves out
const D19=(()=>{const g=F17.games.find(y=>y.id==='qxa2'),q=E.loadSANs(E.parsePGN(g.pgn),E.fromFEN(/\[FEN "([^"]+)"/.exec(g.pgn)[1])),at=(san)=>q.plies.findIndex(p=>p.san===san);return {q,c1:at('Qc1+'),a2:at('Qxa2'),card:(i)=>{const m=q.plies[i].move;return {fen:E.toFEN(q.positions[i]),uci:E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||'')};}};})();
// what the page shows and holds
const cards=(b)=>b.page.evaluate(()=>{let c=[];try{c=JSON.parse(localStorage.getItem('ct_mybrilliancies')||'[]');}catch(e){}return {played:c.filter(x=>!x.missed).map(x=>x.uci),missed:c.filter(x=>x.missed).map(x=>x.uci),list:c.map(x=>({uci:x.uci,missed:!!x.missed,no:x.no,run:x.run||1,played:x.played||null}))};});
const stats=(b)=>b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_gamestats')||'{}');}catch(e){return {};}});
const tile=(b)=>b.page.evaluate(()=>{const t=[...document.querySelectorAll('button')].find(x=>/Brilliant moves/.test(x.textContent||'')&&/ you (found|missed)/.test(x.textContent||'')&&x.getBoundingClientRect().height>0);return t?(t.textContent||'').replace(/\s+/g,' ').trim():null;});
// the sheet is found by its heading and its lines by their words (a hook alone would read 'no sheet' on a tree that renamed it)
const sheet=(b)=>b.page.evaluate(()=>{const leaf=(x)=>typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0;const l=[...document.querySelectorAll('body *')].find(x=>leaf(x)&&(x.textContent||'').trim()==='Grading changed'&&x.getBoundingClientRect().height>0);if(!l)return {shown:false,lines:[]};
  let e=l;while(e&&![...e.querySelectorAll('button')].some(x=>/^Update$/.test((x.innerText||'').trim())))e=e.parentElement;return {shown:true,lines:e?[...e.querySelectorAll('div')].filter(x=>!x.querySelector('div')&&/Brilliant/.test(x.textContent||'')&&/^[−+-] /.test((x.textContent||'').trim())).map(x=>(x.textContent||'').replace(/\s+/g,' ').trim()):[]};});
const answer=(b,word)=>b.page.evaluate((w)=>{const t=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').trim()===w&&x.getBoundingClientRect().height>0);if(!t)return false;t.click();return true;},word);
const waitSheet=async(b)=>{for(let k=0;k<40;k++){const s=await sheet(b);if(s.shown)return s;await b.page.waitForTimeout(250);}return sheet(b);};
const BADGE=(labels)=>{const row=document.querySelector('[data-ct="rev-move-line"]');if(!row)return {err:'no rev-move-line'};const line=(row.innerText||'').replace(/\s+/g,' ').trim();const o={line};
  for(const s of row.querySelectorAll('span')){const t=(s.textContent||'').replace(/\s+/g,'').trim();if(!t)continue;for(const l of labels)if(t===l||(t.length>l.length&&t.length-l.length<=2&&t.slice(-l.length)===l)){o.label=l;break;}if(o.label)break;}
  if(!o.label)for(const s of row.querySelectorAll('span[aria-label]')){const a=s.getAttribute('aria-label');if(labels.indexOf(a)>=0&&s.getAttribute('title')===a){o.label=a;break;}}   /* at 320 the chip may keep its icon alone and name the grade in its aria-label and title (gate 186) */
  const w=document.querySelector('[data-ct="rev-grade-sheet"] [data-ct="rev-why-txt"]')||document.querySelector('[data-ct="rev-why-txt"]');o.words=w?(w.textContent||'').replace(/\s+/g,' ').trim():null;
  const m=[...document.querySelectorAll('button')].find(x=>/^A brilliant move was here: /.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>0);o.marker=m?m.getAttribute('title'):null;return o;};   /* the button's title names the move in chess letters; its name for a screen reader says it in words since LS47 ("queen to a4") [#557, the lead, 26 Dec 2026] */
// THE EAR IS TRIED FIRST [#557 B36, 24 Dec 2026]: "no review search was asked" passed as well with an ear that hears nothing, and it could not hear the second look (RV52), whose command ends in a
// bound ('go depth 21 nodes 3000000'). In every page, before the app has asked anything, a worker of the engine's file is given the two commands a review sends and taken away again, and the ear has
// to have heard both; and over the whole gate it has to have heard the app itself, whose board asks for a reading of its own wherever it stands
const TRY=(b)=>b.page.evaluate(()=>{const g=window.__ctGo;if(!Array.isArray(g))return null;const n=g.length;let w=null;try{w=new window.Worker('./stockfish-18-lite-single.js');w.postMessage('go depth 16');w.postMessage('go depth 21 nodes 3000000');}catch(e){}const got=g.splice(n);if(w)w.terminate();return got.join();});
const openGame=async(b,g)=>{await R.toList(b);await b.settle(250);await b.page.evaluate(()=>{window.__ctReview=null;});const r=b.page.locator('[data-ct="game-row"]',{hasText:g.opp}).first();await r.scrollIntoViewIfNeeded({timeout:4000}).catch(()=>{});await r.click({timeout:6000});
  await b.page.waitForFunction(()=>!!(window.__ctReview&&window.__ctReview.analysis),null,{timeout:60000});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:30000});await b.settle(500);
  const st=await b.page.evaluate(()=>({path:window.__ctReview.engine&&window.__ctReview.engine.path,plies:window.__ctReview.plies.length}));await R.startReview(b);return st;};
const readAt=async(b,ply)=>{await R.goPly(b,ply+1);await R.gradeSheet(b,true);await b.settle(450);return b.page.evaluate(BADGE,LBL);};
const same=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());

L.run(async()=>{
  if(GEOS.includes('node')){
    // ── a. the fixture ──
    {const bad=FX.games.filter(g=>{const r=rep(g.id);return !r.ok||r.plies.length!==g.plies||g.evW.length!==g.plies+1;}).map(g=>g.id);const pl=FX.cards.filter(c=>!c.missed).map(c=>c.uci),mi=FX.cards.filter(c=>c.missed).map(c=>c.uci);
     L.say(FX.games.length===6&&!bad.length&&same(pl,PLAYED_STAY.concat(PLAYED_GO))&&same(mi,MISSED_STAY.concat(MISSED_GO)),'TC-BR452a node PRECONDITION the six games replay with a number at every position, and the drill holds the '+pl.length+' played and '+mi.length+' missed cards the rule before made of them',{bad,pl,mi});}
    // ── b. the swap test ──
    for(const x of FIVE.filter(x=>x.name!=='24...Qxf1+')){const r=rep(x.id),pos=r.positions[x.ply],mv=r.plies[x.ply].move,n=board(pos,mv),o=board(pos,mv,false);
      L.say(r.plies[x.ply].san===x.name.replace(/^\d+\.+/,'')&&o.isSac===true&&o.arm==='hang'&&n.isSac===false&&!!n.take&&n.take.back+0>=0&&n.take.counter===true,'TC-BR452b node '+x.name+' leaves the '+E.PNAME[o.gT]+' on '+o.gSq+' to be taken, and the taker loses as much to a capture the move set up (wins '+(n.take&&n.take.won)+', '+(n.take&&n.take.back)+' comes back): no sacrifice (a sacrifice of '+o.sac+' without the test)',{now:n.isSac,before:o.isSac,take:n.take});}
    {const r=rep('g6'),i=58,n=board(r.positions[i],r.plies[i].move);L.say(r.plies[i].san==='Rae1'&&n.isSac===true&&n.arm==='hang'&&n.gSq==='e4','TC-BR452b node and 30.Rae1 (v Opponent5; Chess.com Brilliant), which leaves the rook on e4 with less to come back, is still a sacrifice ('+n.gT+' on '+n.gSq+', '+n.sac+')',{sac:n.sac,take:n.take});}
    // ── c. what the move took counts ──
    {const m=MARK[0],r=rep(m.id),pos=r.positions[m.ply],mv=E.uciToMove(pos,'e5f4'),n=board(pos,mv),o=board(pos,mv,false),g2=mv&&E.makeMove(pos,mv),rc=E.sq2rc(o.gSq||'f6'),t=mv?E.brilTakeFree(g2,rc[0],rc[1],pos):{};
     L.say(!!mv&&o.isSac===true&&o.gT==='q'&&t.back<t.won&&t.back+1>=t.won&&n.isSac===false,'TC-BR452c node 23...exf4 takes a pawn and leaves the queen: taking it wins '+t.won+', '+t.back+' comes back and the pawn makes it level, so it is a queen trade and no sacrifice (without the count of the pawn it was one)',{t,now:n.isSac,before:o.isSac});}
    // ── d. the queen test ──
    {const x=FIVE[3],r=rep(x.id),n=board(r.positions[x.ply],r.plies[x.ply].move),o=board(r.positions[x.ply],r.plies[x.ply].move,false);
     L.say(r.plies[x.ply].san==='Qxf1+'&&o.isSac===true&&o.gT==='q'&&n.isSac===false&&!!n.take&&n.take.trade===true,'TC-BR452d node 24...Qxf1+ puts the queen where the rook takes it and the other rook takes back: a queen for two rooks, no sacrifice (one of '+o.sac+' without the test)',{now:n.take,before:o.sac});
     const {q,c1,a2}=D19;
     const nc=c1>=0?board(q.positions[c1],q.plies[c1].move):{},oc=c1>=0?board(q.positions[c1],q.plies[c1].move,false):{},na=a2>=0?board(q.positions[a2],q.plies[a2].move):{};
     L.say(oc.isSac===true&&nc.isSac===false&&!!nc.take&&nc.take.trade===true,'TC-BR452d node 24...Qc1+ of his 19 Dec game: the queen is taken, the pawn takes back and becomes a queen, so nothing was given up (a sacrifice of '+oc.sac+' without the test)',{now:nc.take});
     L.say(na.isSac===true&&na.gT==='q','TC-BR452d node 26...Qxa2 of the same game, a queen for a rook, is still a queen sacrifice ('+na.sac+')',{sac:na.sac,take:na.take});}
  }
  const errs=[],go=[],ears=[];
  // ── HIS PHONE: the app opens, the sheet, Update, the six reviews ──
  if(GEOS.includes('kunal761')){const geo='kunal761';const b=await L.launch(L.geoOpts({geo,name:'g452-update',store:store()}));await b.ctx.addInitScript(recordGo);await b.open();ears.push(await TRY(b));await b.settle(600);
   try{const c0=await cards(b);
    L.say(same(c0.missed,MISSED_STAY)&&same(c0.played,PLAYED_STAY.concat(PLAYED_GO)),'TC-BR452e '+geo+' the app opens and the four missed chances that only offered a trade are out of the drill (8 missed cards before, '+c0.missed.length+' now), the four real ones and all 10 played cards are in it ('+c0.played.length+' played)',c0.list);
    await b.tile('Review');const s=await waitSheet(b);const want=FIVE.map(x=>'− '+x.say+' is no longer Brilliant (now '+x.now+')');
    L.say(s.shown&&same(s.lines,want),'TC-BR452f '+geo+' the Grading changed sheet lists his five moves and nothing else, each with the grade it has now: '+(s.lines.join(' | ')||'no sheet'),{want,got:s.lines});
    const c1=await cards(b),st1=await stats(b);L.say(s.shown&&same(c1.played,PLAYED_STAY.concat(PLAYED_GO))&&FX.games.every(g=>(st1[gk(g)]||{}).bril===g.tally.bril),'TC-BR452f '+geo+' and before he answers, no played card and no game\'s count of Brilliants has moved',{played:c1.played.length,bril:FX.games.map(g=>(st1[gk(g)]||{}).bril)});
    const t0=await tile(b);if(s.shown){await answer(b,'Update');await b.settle(700);}
    const c2=await cards(b),st2=await stats(b),t2=await tile(b),s2=await sheet(b);
    L.say(s.shown&&!s2.shown&&same(c2.played,PLAYED_STAY),'TC-BR452g '+geo+' Update takes the five cards out of the drill and leaves the five real ones ('+c1.played.length+' played before, '+c2.played.length+' after)',c2.list);
    L.say(FX.games.every(g=>{const x=st2[gk(g)]||{};return x.bril===BRIL_AFTER[g.id]&&x.gv===GV&&x.src==='review';})&&GV>=17,'TC-BR452g '+geo+' each game\'s count of his Brilliants falls by its own moves and is stamped with the grading now ('+FX.games.map(g=>g.tally.bril+' to '+(st2[gk(g)]||{}).bril).join(', ')+'; stamp '+(st2[gk(FX.games[0])]||{}).gv+')',FX.games.map(g=>st2[gk(g)]));
    L.say(/\b10 brilliant moves you found · 4 you missed\b/.test(t0||'')&&/\b5 brilliant moves you found · 4 you missed\b/.test(t2||''),'TC-BR452g '+geo+' the tile counts what the drill holds: "'+t0+'" before Update, "'+t2+'" after');
    // the reviews, each opened from its saved numbers
    const seen={};
    for(const g of FX.games){let st=null;try{st=await openGame(b,g);}catch(e){L.note(geo+' '+g.opp+' did not open: '+String(e).slice(0,160));}
      L.say(!!st&&st.path==='cache'&&st.plies===g.plies,'TC-BR452i '+geo+' PRECONDITION the review of the game v '+g.opp+' opens from its saved numbers (path '+(st&&st.path)+', '+(st&&st.plies)+' moves)',st);if(!st)continue;
      const at=[...FIVE,...STAY,...MARK].filter(x=>x.id===g.id).sort((x,y)=>x.ply-y.ply);for(const x of at){try{seen[x.name]=await readAt(b,x.ply);}catch(e){seen[x.name]={err:String(e).slice(0,120)};}}
      await R.gradeSheet(b,false).catch(()=>{});}
    const on=(x)=>{const o=seen[x.name]||{};return !!(o.line&&o.line.replace(/[^A-Za-z0-9+#=]/g,'').indexOf(x.name.replace(/^\d+\.+/,'').replace(/[^A-Za-z0-9+#=]/g,''))>=0);};
    for(const x of FIVE){const o=seen[x.name]||{};L.say(on(x)&&o.label===x.now,'TC-BR452i '+geo+' '+x.name+' reads "'+(o.label||o.err)+'", pinned '+x.now+' (Brilliant under the rule before) on the line "'+o.line+'"',o);
      L.say(on(x)&&!!o.words&&o.words.length>10&&!SACR.test(o.words),'TC-BR452j '+geo+' '+x.name+': its sentence says nothing about giving up a piece ("'+o.words+'")',o);}
    for(const x of STAY){const o=seen[x.name]||{};L.say(on(x)&&o.label==='Brilliant','TC-BR452i '+geo+' '+x.name+' still reads "'+(o.label||o.err)+'", pinned Brilliant',o);}
    {const o=seen['33.Reg6+']||{};L.say(!!o.words&&SACR.test(o.words),'TC-BR452j '+geo+' and 33.Reg6+, a real sacrifice, still says so ("'+o.words+'"), so the words above are read where a sacrifice would be named',o);}
    for(const x of MARK){const o=seen[x.name]||{};L.say(on(x)&&(x.gone?!o.marker:!!o.marker&&o.marker.indexOf(x.best)>=0),'TC-BR452k '+geo+' at '+x.name+(x.gone?' no missed Brilliant is marked: '+x.best+' only offered a trade':' the missed Brilliant '+x.best+' is still marked')+' ('+(o.marker||'no button')+')',o);}
    const c3=await cards(b);const own=c3.list.find(c=>c.missed&&c.uci==='c1g5'&&c.no===15);
    L.say(!!own&&own.run===1&&!c3.missed.includes('e1e4'),'TC-BR452l '+geo+' the chance open at moves 14 and 15 (v Opponent5): 14.Re4, which only offered a trade, has no card, and 15.Bg5 has its own now that the review has been opened ('+(own?'card at move '+own.no+', played '+own.played:'no card')+')',c3.list.filter(c=>c.missed));
    L.say(same(c3.played,PLAYED_STAY),'TC-BR452l '+geo+' and no review put a card back for a move that is no longer Brilliant ('+c3.played.length+' played cards)',c3.list);
    go.push(...await b.page.evaluate(()=>(window.__ctGo||[]).slice()));errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
   }finally{await b.close();}}
  // ── 320x568: Not now, one review, the followed player's shelf ──
  if(GEOS.includes('se')){const geo='320x568';const fol=[[D19.c1,24],[D19.a2,26]].map(([i,no])=>({...D19.card(i),label:'Brilliant',who:'followedplayer',acct:'cc:followedplayer',why:'followedplayer gave up the queen.',no,ts:1766000000000}));
   const b=await L.launch(L.geoOpts({geo:'se',name:'g452-notnow',store:store({ct_accts:['cc:kunal2023','cc:followedplayer'],ct_acctmine:{'cc:kunal2023':true,'cc:followedplayer':false},ct_followbril:fol})}));await b.ctx.addInitScript(recordGo);await b.open();ears.push(await TRY(b));await b.settle(600);
   try{const c0=await cards(b);L.say(same(c0.missed,MISSED_STAY)&&c0.played.length===10,'TC-BR452e '+geo+' the app opens and the four missed chances that only offered a trade are out of the drill ('+c0.missed.length+' missed, '+c0.played.length+' played)',c0.list);
    await b.tile('Review');const s=await waitSheet(b);L.say(s.shown&&s.lines.length===5,'TC-BR452f '+geo+' the Grading changed sheet lists his five moves ('+s.lines.length+' lines)',s.lines);
    if(s.shown){await answer(b,'Not now');await b.settle(600);}const c1=await cards(b),st1=await stats(b);
    L.say(s.shown&&!(await sheet(b)).shown&&same(c1.played,PLAYED_STAY.concat(PLAYED_GO))&&FX.games.filter(g=>g.tally.bril!==BRIL_AFTER[g.id]).every(g=>(st1[gk(g)]||{}).bril===g.tally.bril),'TC-BR452h '+geo+' Not now keeps every card of a move he played ('+c1.played.length+') and every count',c1.list);
    const g=G('g36');let st=null;try{st=await openGame(b,g);}catch(e){L.note(geo+' '+g.opp+' did not open: '+String(e).slice(0,160));}
    const c2=await cards(b),st2=await stats(b);L.say(!!st&&st.path==='cache'&&same(c2.played,PLAYED_STAY.concat(PLAYED_GO.filter(u=>u!=='e6d5'&&u!=='c8a8')))&&(st2[gk(g)]||{}).bril===1,'TC-BR452h '+geo+' opening the review v Opponent1 takes its own two cards out, 18...Bd5 and 20...Ra8, and leaves the other games\' three ('+c1.played.length+' played to '+c2.played.length+'; its count '+g.tally.bril+' to '+(st2[gk(g)]||{}).bril+')',c2.list);
    if(st){const o=await readAt(b,35);L.say(o.label==='Excellent'&&!!o.words&&!SACR.test(o.words),'TC-BR452i '+geo+' 18...Bd5 reads "'+(o.label||o.err)+'" and its sentence says nothing about giving up a piece ("'+o.words+'")',o);await R.gradeSheet(b,false).catch(()=>{});}
    await R.toList(b).catch(()=>{});await b.settle(300);if((await sheet(b)).shown){await answer(b,'Not now');await b.settle(400);}
    await b.page.locator('button',{hasText:/Brilliant moves\d+ (found|missed)/}).first().click({timeout:5000}).catch(()=>{});await b.settle(800);
    const lib=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="bril-lib"] div')].filter(x=>!x.querySelector('div')&&/ · \d+$/.test((x.textContent||'').trim())).map(x=>(x.textContent||'').replace(/\s+/g,' ').trim()));
    L.say(lib.some(x=>/^From followedplayer · 1$/i.test(x)),'TC-BR452m '+geo+' the followed player\'s shelf holds the one move that gave the queen up (26...Qxa2), not the one that only offered a trade (24...Qc1+) ('+(lib.join(' | ')||'the library did not open')+')',lib);
    L.say(lib.some(x=>/^You played them · 8$/i.test(x))&&lib.some(x=>/^You missed them · 4$/i.test(x)),'TC-BR452h '+geo+' the library counts the same cards: 8 played, 4 missed',lib);
    go.push(...await b.page.evaluate(()=>(window.__ctGo||[]).slice()));errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
   }finally{await b.close();}}
  if(GEOS.includes('kunal761')||GEOS.includes('se')){const gn=GEOS.includes('kunal761')?'kunal761':'320x568';const deep=go.filter(d=>d>=16),deaf=ears.filter(x=>x!=='16,21').length;
    L.say(ears.length>0&&deaf===0&&go.length>0,'TC-BR452m '+gn+' DENOMINATOR the ear on the engine hears: in each of the '+ears.length+' pages it heard a review\'s search and a second look\'s given on purpose ('+deaf+' did not), and it heard the app ask '+go.length+' times',{ears,go:go.length});
    L.say(deep.length===0,'TC-BR452m '+gn+' no review search was asked of the engine: every grade came from saved numbers ("go depth 16" or deeper, with a bound or without: '+deep.length+'; the board\'s own live readings, which grade nothing: '+(go.length-deep.length)+')',deep.slice(0,5));
    L.say(errs.length===0,'TC-BR452m '+gn+' zero app errors ('+errs.length+')',errs.slice(0,4));}
},'452-a-trade-offered-is-not-brilliant');
