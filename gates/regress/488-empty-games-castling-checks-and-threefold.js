'use strict';
// GEOMETRY [PL14, batch 18 B11]: the card that calls a game off is read where it has the most and the least room: his phone (kunal761, 375x761 with insets, R19),
// the small phone (se, 320x568), his phone held sideways (812x375 with its real insets, 47 at each side and 21 at the foot) and a computer window (1280x800).
// What is counted, written and called a draw does not depend on the screen, so those lines run at his phone. CT_G488_GEOS picks the sizes, CT_G488_ONLY the blocks.
// THE ENGINE BRANCH, STATED: no launch names ct_pool. The computer is Pip, the app's own engine.
// gates/regress/488-empty-games-castling-checks-and-threefold.js - A GAME HE HAS NOT MOVED IN IS CALLED OFF, A CASTLE THAT CHECKS SAYS SO, AND A THIRD REPETITION
// IS CALLED WHEN IT HAPPENS. TC-PL14-01..07.
//
// WHY [PL14, batch 18; jobs/called-off-games-castling-checks-and-threefold-2026-12-23, his pick B on question 267, 23 Dec 2026; the audit's A2-05, A2-09, A2-10]:
// (1) resigning before any move was played read "Resigned, You lose" and made Pip weaker, 500 to 450 and to 400 after a second empty game; (2) castling with check
// was written O-O-O while the line above the board said Check!; (3) after 1.e4 e5 and the knights out and back twice the draw came one move late, because the app
// took a pawn's two-square move for a different position although no pawn could make the capture in passing.
//
// THE LINES
//  TC-PL14-01  AGAINST THE COMPUTER AS WHITE, NO MOVE PLAYED: the More sheet's row says Leave game, not Resign; one tap ends the game with "Game called off" alone on
//              the card - nobody wins or loses - and the board stays where it is; two empty games leave Pip at 500. After one move of his the row says Resign,
//              asks for a second tap, and counts as before: "Resigned, You lose", 450.
//  TC-PL14-02  AS BLACK, when only the computer has moved: Leave game again, and a second tap, because a move is on the board; called off, the strength as it was;
//              the game is not offered back on Home.
//  TC-PL14-03  AS BLACK ON A CLOCK, his first move never comes: called off when his time runs out, and the card and the line above the board say why.
//  TC-PL14-04  PASS AND PLAY: Leave game before the first move, nobody named; after one move it is Resign and the other side wins.
//  TC-PL14-05  A POSITION HE SET UP: Leave game asks for a second tap, because the position is lost with it.
//  TC-PL14-06  THE MOVES: in 42 positions (the audit's game move by move, and castles, captures in passing, promotions, pins and mates) the app writes every legal move
//              exactly as python chess does; a move that mates has its # also right after a two-square pawn step, in the list and in every line (the comparison of the finished
//              screens, 24 Dec 2026: the line cards wrote Qh4+ beside Qh4# in the move list); and on the board 6.O-O-O+ is in the moves row and in the copied game, under "Check!".
//  TC-PL14-07  THE RULE OF THREE: five lines are called on the ply python chess calls them on; on the board the audit's line is a draw after 5...Ng8 and not before, and
//              a position in which the capture in passing could really be made is not the same position (a rule that only drops the square would call it early).
//
// WHERE python chess's ANSWERS COME FROM: gates/fixtures/488-moves-by-python-chess.json, written once by python chess 2.0.0 (board.san for every legal move;
// board.is_repetition(3) after every ply); its last four positions by the same version on 24 Dec 2026. The gate needs no python. The audit did not list its 29 positions; its own game is among these.
// The opposite mistake, a rule that drops every such square, was tried by hand (23 Dec 2026): the fourth line reads ply 12 where python chess says 13.
// LIMITS: online games are not driven (an online game that ends before a move is the service's to settle). The strength is read off the bar and ct_elo.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=82 red=21 scope=trial:595d41c38c49 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/called-off-games-castling-checks-and-threefold-2026-12-23.json, break an-empty-game-counts-as-a-loss: the tree before: leaving a game nobody has moved in is a resignation, and Pip loses 50 - red: TC-PL14-01, TC-PL14-02, TC-PL14-04, TC-PL14-05; the real code (bundle 32613734c569) 82 of 82 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=82 red=3 scope=trial:8d1e9fd469fe how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/called-off-games-castling-checks-and-threefold-2026-12-23.json, break a-castle-loses-its-check-mark: the tree before: O-O-O while the line above the board says Check! - red: TC-PL14-06; the real code (bundle 32613734c569) 82 of 82 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=82 red=2 scope=trial:d424af9cb0e3 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/called-off-games-castling-checks-and-threefold-2026-12-23.json, break the-key-keeps-every-en-passant-square: the tree before: after 1.e4 e5 the draw comes a move late - red: TC-PL14-07; the real code (bundle 32613734c569) 82 of 82 in the same run
const L=require('../lib');
const P=require('../drive/play');
const S=require('../drive/scan');
const K=require('../drive/kept');
const fs=require('fs'),path=require('path');
const SIZE={kunal761:{geo:'kunal761',n:'375x761'},se:{geo:'se',n:'320x568'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47',n:'812x375 sideways'},w1280h800:{geo:'w1280h800',n:'1280x800'}};
const GEOS=(process.env.CT_G488_GEOS||'kunal761,se,w812h375,w1280h800').split(',').filter(Boolean);
const ONLY=(process.env.CT_G488_ONLY||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const FULL='kunal761';const SHOTS=process.env.CT_SHOTDIR||null;
const errs=(b,T)=>L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));
const start=async(geo,name,store)=>{const z=SIZE[geo];const b=await L.launch(Object.assign({geo:z.geo,name:'pl14-'+name},z.realInsets?{realInsets:z.realInsets}:{},store?{store}:{}));return b;};
const shot=async(b,n)=>{if(SHOTS)await b.page.screenshot({path:path.join(SHOTS,n+'.png')}).catch(()=>{});};

// ── readings ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the rows of the More sheet, and the one that ends the game: the last of them that is Leave game or Resign, armed or not
const rowsOf=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="more-sheet"]');if(!s)return [];return [...s.querySelectorAll('button')].map(e=>{const r=e.getBoundingClientRect();return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),x:r.left+r.width/2,y:r.top+r.height/2,h:Math.round(r.height*10)/10,in:r.top>=-0.5&&r.bottom<=innerHeight+0.5&&r.left>=-0.5&&r.right<=innerWidth+0.5,cut:e.scrollWidth>e.clientWidth+1};});});
const ENDS=/^(Leave game|Resign|Tap again to (leave|resign))$/;
const look=(b)=>b.page.evaluate(()=>{const q=(k)=>[...document.querySelectorAll('[data-ct="'+k+'"]')].find(x=>x.getBoundingClientRect().width>0)||null;const box=(e)=>{const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom};};
  const c=q('result-card'),s=q('play-opening'),g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,z)=>z.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  let card=null;if(c){const B=box(c),G=g?box(g):null;const ink=[...c.children].map(k=>{const w=document.createRange();w.selectNodeContents(k);const r=w.getBoundingClientRect();return {t:(k.innerText||'').trim(),l:r.left,r:r.right,b:r.bottom};});
    card={t:(c.innerText||'').replace(/\s+/g,' ').trim(),n:c.children.length,whole:ink.every(i=>i.l>=B.l+4&&i.r<=B.r-4&&i.b<=B.b),onBoard:!!G&&B.l>=G.l-0.5&&B.r<=G.r+0.5&&B.t>=G.t-0.5&&B.b<=G.b+0.5,w:Math.round(B.r-B.l),board:G?Math.round(G.r-G.l):null};}
  const btn=(n)=>{const e=[...document.querySelectorAll('button[aria-label="'+n+'"]')].find(x=>x.getBoundingClientRect().width>1);return e?(e.disabled?'dead':'live'):null;};const bar=q('pbar-top');
  return {card,line:s?{t:(s.innerText||'').replace(/\s+/g,' ').trim(),cut:s.scrollWidth>s.clientWidth+1||s.scrollHeight>s.clientHeight+1}:null,elo:localStorage.getItem('ct_elo'),bar:bar?(bar.innerText||'').replace(/\s+/g,' ').trim():'',review:btn('Review'),rematch:btn('Rematch'),hint:btn('Hint'),
    board:g?[g.getBoundingClientRect().left,g.getBoundingClientRect().top,g.getBoundingClientRect().width].map(v=>Math.round(v*100)/100):null};});
const cardUp=async(b)=>await K.until(b,3000,async()=>{const r=await look(b);return r.card?r:null;})||await look(b);
// end the game from the More sheet, whatever the row is called on the bundle under test, and say what it asked for: {label, armed, taps, live}
async function end(b,shotName){
  await P.tapBtn(b,/^More$/,500);const rows=await rowsOf(b);const r=rows.find(x=>ENDS.test(x.t));if(shotName)await shot(b,shotName);
  if(!r)return {label:null,rows:rows.map(x=>x.t),taps:0};
  await b.page.mouse.click(r.x,r.y);await b.settle(500);const a=(await rowsOf(b)).find(x=>ENDS.test(x.t));const o={label:r.t,h:r.h,in:r.in,cut:r.cut,rows:rows.map(x=>x.t),armed:a?a.t:null,taps:1};
  if(a){o.live=!(await look(b)).card;await b.page.mouse.click(a.x,a.y);o.taps=2;await b.settle(250);}
  return o;}
const again=async(b)=>{await P.tapBtn(b,/^Rematch$/,800);await P.ensureMovesShown(b).catch(()=>{});};
const nobody=(t)=>!/win|won|los|lost|resign|strength| is now \d| stays at \d|a little (easier|harder)/i.test(t||'');

// ── 01 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function asWhite(geo){
  const T='TC-PL14-01 '+SIZE[geo].n+' against Pip as White: ';const b=await start(geo,'white-'+geo);await b.open();
  try{
    await K.clockGame(b,{bot:'Pip'});const r0=await look(b);
    L.say(r0.elo==='500'&&/500/.test(r0.bar)&&!r0.card&&r0.hint==='live'&&!!r0.board,T+'DENOMINATOR a live game, no move played, Pip at 500',{elo:r0.elo,bar:r0.bar,hint:r0.hint});
    const e1=await end(b,geo===FULL?'557-pl14-more-375x761':null);const r1=await cardUp(b);if(geo===FULL||geo==='w812h375')await shot(b,'557-pl14-called-off-'+(geo===FULL?'375x761':'812x375'));
    L.say(e1.label==='Leave game'&&!e1.rows.some(t=>/resign/i.test(t)),T+'the row that ends the game says Leave game, and nothing says Resign',e1.rows);
    L.say(e1.label==='Leave game'&&e1.h>=44&&e1.in&&!e1.cut&&e1.taps===1,T+'it is a whole row, 44 tall or more, and one tap is enough: nothing is lost',e1);
    L.say(!!r1.card&&r1.card.t==='Game called off'&&nobody(r1.card.t)&&nobody(r1.line&&r1.line.t),T+'the card says Game called off and names no winner; the line above the board says nothing about strength',{card:r1.card,line:r1.line});
    L.say(!!r1.card&&r1.card.n===1&&r1.card.whole&&r1.card.onBoard,T+'the card is its one line, whole, on the board',r1.card);
    L.say(!!r0.board&&!!r1.board&&r0.board.every((v,i)=>Math.abs(v-r1.board[i])<=0.6),T+'the board has not moved',{before:r0.board,after:r1.board});
    L.say(r1.rematch==='live'&&r1.review==='dead'&&r1.hint===null,T+'the row under it is the finished game\'s: Rematch, and a Review that is off because there is nothing to review',{rematch:r1.rematch,review:r1.review,hint:r1.hint});
    await b.settle(3600);const r2=await look(b);
    if(geo==='kunal761'||geo==='se')L.say(!r2.card&&!!r2.line&&r2.line.t==='Game called off'&&!r2.line.cut,T+'when the card has gone the line above the board says it',{line:r2.line,card:r2.card&&r2.card.t});
    else L.note(T+'sideways the result is only the card (Desk 233 B): the line reads '+JSON.stringify(r2.line&&r2.line.t));
    await again(b);const e2=await end(b);const r3=await cardUp(b);
    L.say(e2.label==='Leave game'&&r3.elo==='500'&&/500/.test(r3.bar),T+'two empty games leave Pip at 500',{label:e2.label,elo:r3.elo,bar:r3.bar});
    await again(b);await b.move('e2','e4',0);const n=await K.until(b,9000,async()=>(await P.plies(b))>=2);await b.settle(300);const e3=await end(b);const r4=await cardUp(b);
    L.say(!!n&&e3.label==='Resign'&&!e3.rows.includes('Leave game')&&e3.armed==='Tap again to resign'&&e3.live===true,T+'after one move of his the row says Resign and asks for a second tap, the game still going',e3);
    L.say(!!r4.card&&/^Resigned You lose$/.test(r4.card.t)&&r4.elo==='450',T+'and resigning counts as before: Resigned, You lose, Pip at 450',{card:r4.card&&r4.card.t,elo:r4.elo});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 02 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function asBlack(){
  const T='TC-PL14-02 '+SIZE[FULL].n+' against Pip as Black: ';const b=await start(FULL,'black');await b.open();
  try{
    await K.clockGame(b,{bot:'Pip',black:1});const n=await K.until(b,9000,async()=>(await P.plies(b))>=1);await b.settle(400);const n0=await P.plies(b),k0=await K.rec(b);
    L.say(!!n&&n0===1,T+'DENOMINATOR the computer has made the first move and he has not answered',{n0,kept:!!k0});
    const e=await end(b);const r=await cardUp(b);
    L.say(e.label==='Leave game'&&e.armed==='Tap again to leave'&&e.live===true&&e.taps===2,T+'the row still says Leave game, and asks for a second tap: a move is on the board',e);
    L.say(!!r.card&&r.card.t==='Game called off'&&r.elo==='500',T+'called off, and Pip stays at 500',{card:r.card&&r.card.t,elo:r.elo});
    const k=await K.rec(b);await b.home();await b.settle(400);const h=await K.row(b);
    L.say(!k&&!h,T+'a game called off is not offered back on Home',{kept:k&&k.mv,row:h});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 03 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function onAClock(geo){
  const T='TC-PL14-03 '+SIZE[geo].n+' as Black on a 1 minute clock: ';const b=await start(geo,'clock-'+geo);await b.page.clock.install();await b.open();
  try{
    await K.clockGame(b,{bot:'Pip',black:1,time:'1 min'});const n=await K.until(b,9000,async()=>(await P.plies(b))>=1);const s0=await K.seen(b),r0=await look(b);
    L.say(!!n&&!!s0&&K.secs(s0.cb)>40&&!r0.card&&r0.elo==='500',T+'DENOMINATOR the computer has moved and his clock is running',{ct:s0&&s0.ct,cb:s0&&s0.cb,elo:r0.elo});
    // the app's own clock, every 100 ms tick of it: all but the last 9 seconds in one go, then in halves of a second until the card is up (gate 449's way)
    await b.page.clock.runFor(52000);for(let t=0;t<12000&&!(await look(b)).card;t+=500)await b.page.clock.runFor(500);await b.settle(350);const r=await cardUp(b);
    L.say(!!r.card&&r.card.t==='Game called off Time ran out before your first move',T+'his time runs out before he has moved: the game is called off, and the card says why',{card:r.card&&r.card.t});
    L.say(!!r.card&&r.card.whole&&r.card.onBoard&&r.elo==='500',T+'the card is whole, on the board, and Pip stays at 500',{card:r.card,elo:r.elo});
    await b.page.clock.runFor(4000);await b.settle(400);const r2=await look(b);
    L.say(!r2.card&&!!r2.line&&r2.line.t==='Game called off \u00b7 Time ran out before your first move'&&!r2.line.cut,T+'when the card has gone the line above the board says it, whole',{line:r2.line,card:r2.card&&r2.card.t});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 04 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function passAndPlay(){
  const T='TC-PL14-04 '+SIZE[FULL].n+' Pass and Play: ';const b=await start(FULL,'pp');await b.open();
  try{
    await P.states['pp-m0'](b);const e=await end(b);const r=await cardUp(b);
    L.say(e.label==='Leave game'&&e.taps===1&&!!r.card&&r.card.t==='Game called off',T+'before the first move the row says Leave game, and the card names no winner',{e,card:r.card&&r.card.t});
    await again(b);await b.move('e2','e4',500);const e2=await end(b);const r2=await cardUp(b);
    L.say(e2.label==='Resign'&&e2.armed==='Tap again to resign'&&!!r2.card&&r2.card.t==='Resigned White wins',T+'after White\'s first move the row says Resign, and Black resigning gives White the game',{e:e2,card:r2.card&&r2.card.t});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 05 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function setUp(){
  const T='TC-PL14-05 '+SIZE[FULL].n+' a position he set up: ';const b=await start(FULL,'set');await b.open();
  try{
    const st=await S.through(b,{fen:'8/8/3r4/4k3/8/8/3Q4/6K1 w - - 0 1',turn:'w',side:'w',kind:'Play',settle:900});const s0=await K.seen(b),e0=(await look(b)).elo;
    L.say(st==='ok'&&!!s0&&s0.n===4,T+'DENOMINATOR the game against the computer stands on the four men he set up, no move played',{st,n:s0&&s0.n});
    const e=await end(b);const r=await cardUp(b);
    L.say(e.label==='Leave game'&&e.armed==='Tap again to leave'&&e.live===true&&!!r.card&&r.card.t==='Game called off'&&r.elo===e0,T+'Leave game asks for a second tap, because the position goes with it; then it is called off and the strength stays',{e,card:r.card&&r.card.t,elo:[e0,r.elo]});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 06 and 07, in node: the app's own rules, read out of chess.jsx ──────────────────────────────────────────────────────────────────────────
function rules(){
  const E=require('../engine-extract');const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8');
  const F=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','488-moves-by-python-chess.json'),'utf8'));
  const bad=[];let n=0,marked=0;
  for(const p of F.positions){const want=p.sans?p.sans.split(' '):[];const g=E.fromFEN(p.fen);const got=E.getLegal(g).map(m=>E.toSAN(g,m,E.applyMove(g.board,m)));n+=want.length;marked+=want.filter(s=>/^O-O(-O)?[+#]$/.test(s)).length;
    const a=got.filter(x=>!want.includes(x)),z=want.filter(x=>!got.includes(x));if(a.length||z.length||got.length!==want.length)bad.push({in:p.name,app:a,python:z});}
  L.say(F.positions.length>=29&&n>700&&marked>=9,'TC-PL14-06 (node, chess.jsx '+E.SOURCE_MD5+') DENOMINATOR '+F.positions.length+' positions, '+n+' legal moves as '+F.by.split(' (')[0]+' writes them, '+marked+' of them a castle with check or mate',{positions:F.positions.length,n,marked});
  L.say(n>0&&bad.length===0,'TC-PL14-06 the app writes every one of them the same way, castles with their + or # too',{differ:bad.length,first:bad.slice(0,4)});
  /* batch 18 (B12): the four positions whose mark turns on the square behind a pawn that has just gone two: 3...Qh4# and 3.Qh5#, which read as a check on every line because the square of the move before
     was still open, and 1.g4+, which read as mate because its own square was not. As toSAN writes the move and as the game's own list has it. */
  const two=F.positions.filter(p=>/^(?:after 1\.f3 e5|after 1\.e4 f6|2\.g4 checks|the same with no pawn)/.test(p.name)).map(p=>{const g=E.fromFEN(p.fen),w=p.sans.split(' ').find(s=>/^(?:Qh4#|Qh5#|g4[+#])$/.test(s)),m=w&&E.findMoveBySAN(g,w);return {w,line:m?E.toSAN(g,m,E.applyMove(g.board,m)):null,list:m?E.makeMove(g,m).history.slice(-1)[0].san:null};});
  L.say(two.length===4&&two.map(x=>x.w).join(' ')==='Qh4# Qh5# g4+ g4#'&&two.every(x=>x.line===x.w&&x.list===x.w),'TC-PL14-06 a move that mates has its # and a check its +, on a line and in the move list, right after a two-square pawn step too: '+two.map(x=>x.line+(x.list===x.line?'':' (list '+x.list+')')).join(', '),two);
  // the key drawBy counts by: whatever it names, run from the same file
  const by=/const keys=\[\.\.\.playHist,game\]\.map\((\w+)\);/.exec(src),rk=/^function repKey\(game\)\{.*\}$/m.exec(src);
  const key=by&&(by[1]==='toFEN'?E.toFEN:rk&&by[1]==='repKey'?Function('toFEN','getLegal',rk[0]+'\nreturn repKey;')(E.toFEN,E.getLegal):null);
  L.say(!!key&&F.lines.length>=5,'TC-PL14-07 (node) DENOMINATOR what the draw rule compares positions by was found and runs ('+(by&&by[1])+'), and there are '+F.lines.length+' lines to try it on',{by:by&&by[1]});if(!key)return;
  const late=[];for(const l of F.lines){let g=E.initGame(),at=0;const ks=[key(g)];l.sans.split(' ').forEach((w,i)=>{const m=E.getLegal(g).find(x=>E.cleanSAN(E.toSAN(g,x,E.applyMove(g.board,x)))===E.cleanSAN(w));if(!m)throw new Error(l.name+': no move '+w);g=E.makeMove(g,m);const k=key(g);ks.push(k);if(!at&&ks.filter(x=>x===k).length>=3)at=i+1;});if(at!==l.drawAt)late.push({in:l.name,app:at,python:l.drawAt});}
  L.say(late.length===0,'TC-PL14-07 each of the '+F.lines.length+' lines is a draw on the ply python chess calls it on: two-square pawn moves, a capture in passing that is really on, a king that has given up castling',{wrong:late});
}

async function castling(){
  const T='TC-PL14-06 '+SIZE[FULL].n+' Pass and Play, 6.O-O-O with check: ';const b=await start(FULL,'castle');await b.open();
  try{
    await P.states['pp-m0'](b);for(const [f,t] of [['d2','d4'],['d7','d5'],['b1','c3'],['e7','e5'],['d4','e5'],['d5','d4'],['c1','f4'],['d4','c3'],['d1','d8'],['e8','d8']])await b.move(f,t,260);const n=await P.plies(b);
    await b.move('e1','c1',700);const m=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';});const r=await look(b);
    L.say(n===10&&/O-O-O/.test(m)&&!!r.line&&r.line.t==='Check!',T+'DENOMINATOR the audit\'s ten moves are on the board, he has castled long, and the line above the board says Check!',{n,line:r.line});
    L.say(/6\.\s*O-O-O\+/.test(m),T+'the moves row says 6.O-O-O+',{row:m.slice(-60)});
    await b.page.evaluate(()=>{window.__copied=null;try{navigator.clipboard.writeText=(t)=>{window.__copied=t;return Promise.resolve();};}catch(e){}});await P.tapBtn(b,/^More$/,500);await b.tapCt('moves-copy',500);const c=await b.page.evaluate(()=>window.__copied);
    L.say(!!c&&/6\.\s*O-O-O\+/.test(c),T+'and so does the copied game',{copied:c&&c.slice(-90)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}
async function threefold(){
  for(const [name,moves,at,before] of [['1.e4 e5 and the knights out and back twice',[['e2','e4'],['e7','e5'],['g1','f3'],['g8','f6'],['f3','g1'],['f6','g8'],['g1','f3'],['g8','f6'],['f3','g1'],['f6','g8']],10,'after 5.Ng1, the second time round, it goes on'],
    ['1.e4 Nf6 2.e5 d5, where White could take in passing',[['e2','e4'],['g8','f6'],['e4','e5'],['d7','d5'],['g1','f3'],['f6','g8'],['f3','g1'],['g8','f6'],['g1','f3'],['f6','g8'],['f3','g1'],['g8','f6'],['g1','f3']],13,'after 6...Nf6 the men stand as after 2...d5 for the third time, but then a pawn could take in passing, so it goes on']]){
    const T='TC-PL14-07 '+SIZE[FULL].n+' '+name+': ';const b=await start(FULL,'three');await b.open();
    try{
      await P.states['pp-m0'](b);let was=null;for(let i=0;i<moves.length;i++){await b.move(moves[i][0],moves[i][1],220);if(i===moves.length-2)was=await look(b);}await b.settle(300);const n=await P.plies(b),r=await cardUp(b);
      L.say(n===at&&!!was&&!was.card&&was.rematch===null&&was.hint!==null,T+before,{plies:n,card:was&&was.card&&was.card.t,rematch:was&&was.rematch,hint:was&&was.hint});   // Hint is there and dimmed in Pass and Play; a finished game has Rematch in its place
      L.say(!!r.card&&r.card.t==='Draw Same position three times',T+'the draw is called on move '+Math.ceil(at/2)+(at%2?'':'...')+', when it happens',{card:r.card&&r.card.t,line:r.line&&r.line.t});
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();
  }
}

L.run(async()=>{
  if(runs('rules'))rules();
  if(runs('white'))for(const g of GEOS)await asWhite(g);
  if(runs('black'))await asBlack();
  if(runs('clock'))for(const g of GEOS.filter(g=>g===FULL||g==='se'))await onAClock(g);
  if(runs('pp'))await passAndPlay();
  if(runs('set'))await setUp();
  if(runs('castle'))await castling();
  if(runs('three'))await threefold();
},'488-empty-games-castling-checks-and-threefold');
