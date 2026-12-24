'use strict';
// GEOMETRY [PL11, batch 18 B11]: the rule does not depend on the screen, so its arms run at his phone (kunal761, 375x761 with insets, R19).
// The sentence it puts on the card and in the result line does: the lone-king arm is read again at the small phone (se, 320x568), where the
// line has the least room, and in a laptop window (w1280h800), where the line is one row in the side column. CT_G449_GEOS picks the sizes.
// THE ENGINE BRANCH, STATED: no launch names ct_pool. The computer is Pip (the app's built-in engine) except in the two arms where the
// COMPUTER's clock runs out: those play Astrid (the app's Stockfish) and swallow the engine's 'go' message, so the computer never answers and its clock runs down.
// gates/regress/449-out-of-time-against-a-side-that-cannot-mate.js - A CLOCK THAT RUNS OUT AGAINST A SIDE THAT CANNOT MATE IS A DRAW.
//
// WHY [PL11 with PL5, batch 18; jobs/out-of-time-against-a-side-that-cannot-mate-is-a-draw-2026-12-23, his pick of 23 Dec 2026; the audit's
// A2-02]: with a queen against a lone king on a 1 minute clock, his clock ran out and the app said "Time! You lose" and lowered the computer
// from 800 to 750. The clock ended the game for the other side without looking at what that side had left.
//
// THE RULE IT HOLDS, AND WHOSE IT IS. One test, mateLeft(board,side) in chess.jsx, is read by the draw rule (insufficientMaterial), by both
// local clocks and by the online flag. A lone king, a king and one bishop, a king and one knight have too little left. Two knights, and
// everything else, still win on time: FIDE article 6.9 and lichess treat two knights that way (chess.com calls two knights against a bare
// king a draw). One minor piece never wins on time, whatever the loser still has, as his record says and chess.com plays it.
//
// THE LINES
//  TC-PL11-01  (node) mateLeft over a table for each colour, flagEnd for each side of it, and what the online record gets (onlineFlagEnd).
//  TC-PL11-02  (node) insufficientMaterial, rebuilt on that test, answers exactly as before over 40000 random boards (the old function is
//              copied below as the reference), with both answers well represented.
//  TC-PL11-03  AGAINST THE COMPUTER, his clock runs out: against a lone king, a king and bishop, a king and knight the card says Draw and why,
//              the result line says so once the card has gone, whole (in fewer words: 'cannot mate'); the computer's strength stays 800 and the note says so. Against a
//              king and pawn it is still "Time! You lose" and 750.
//  TC-PL11-04  AGAINST THE COMPUTER, the computer's clock runs out: with a lone king of his own it is a draw that says "you have only a king"
//              and the strength stays; with his queen on the board he wins on time and it goes up 50.
//  TC-PL11-05  PASS AND PLAY: White's clock against Black's lone king is a draw that names Black; Black's clock against White's queen is still a
//              win on time for White. The game's review says how it ended.
//  TC-PL11-06  ONLINE, on gate 103's stand-in cloud: White's flag fell 20 s before the game was opened; this phone records the ending once. With
//              Black on a lone king, a king and knight or a king and bishop it records 1/2-1/2 and the card says Draw and why; with a king
//              and pawn it records 0-1. Inside the 15 s the winner's button says Claim draw, and records the draw.
//  TC-PL11-07  the sentence on the card and in the line is whole at 320x568 and in a laptop window.
//
// HOW THE CLOCK RUNS OUT IN SECONDS. The app's clock takes 100 ms off on every tick of a 100 ms interval. Playwright's page clock drives those
// ticks (page.clock.runFor fires every one), so 61 seconds of the app's own clock pass in a second or two. The engine workers are not touched.
// LIMITS: the online half is a stand-in with one phone (his two-phone check is QA47's); two real phones racing the same write write the same
// record, because both read it off the game's own moves.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=84 red=24 scope=trial:e6745483eaa1 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/out-of-time-against-a-side-that-cannot-mate-is-a-draw-2026-12-23.json, break a-fallen-flag-ignores-the-men: the tree before: a clock that runs out loses the game whatever the other side has left, so a queen against a lone king is 'Time! You lose' and the computer is lowered 50 points - red: TC-PL11-03, TC-PL11-07, TC-PL11-04, TC-PL11-05; the real code (bundle 9112a72c73a1) 84 of 84 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=84 red=8 scope=trial:4b246f9dacb3 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/out-of-time-against-a-side-that-cannot-mate-is-a-draw-2026-12-23.json, break one-knight-counts-as-enough: a king and one knight is taken to be able to mate, so it wins on time, on this phone and online - red: TC-PL11-01, TC-PL11-02, TC-PL11-03, TC-PL11-06; the real code (bundle 9112a72c73a1) 84 of 84 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=84 red=10 scope=trial:aaae5a31991d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/out-of-time-against-a-side-that-cannot-mate-is-a-draw-2026-12-23.json, break the-online-flag-records-the-loss: the phones keep the rule for a game on one phone but still write a loss on time into an online game against a lone king - red: TC-PL11-01, TC-PL11-06; the real code (bundle 9112a72c73a1) 84 of 84 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');
const P=require('../drive/play');
const S=require('../drive/scan');
const R=require('../drive/review');
const fs=require('fs'),path=require('path');
const GEOS=(process.env.CT_G449_GEOS||'kunal761,se,w1280h800').split(',').filter(Boolean);
const ONLY=(process.env.CT_G449_ONLY||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const FULL=GEOS[0];
// one run of the whole gate is several minutes; CT_G449_ARMS picks arms of the main block by number (0 the lone king, 1 bishop, 2 knight, 3 pawn), so a part ends sooner
const PICK=(process.env.CT_G449_ARMS||'').split(',').filter(Boolean).map(Number);

// ── the unit layer: the functions as they ship, read out of chess.jsx by name ──────────────────────────────────────────────────────────────
const SRC=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8');
function fns(){
  const want=['fromFEN','mateLeft','flagEnd','insufficientMaterial'].map(n=>[n,new RegExp('^function '+n+'\\([a-z,]*\\)\\{.*\\}$','m').exec(SRC)]);
  const on=/^const onlineFlagEnd=.*;$/m.exec(SRC),words=/^const MATE_LEFT_WORDS=\{.*\};$/m.exec(SRC),txt=/^const flagDrawTxt=.*;$/m.exec(SRC);
  const miss=want.filter(w=>!w[1]).map(w=>w[0]).concat(on?[]:['onlineFlagEnd'],words?[]:['MATE_LEFT_WORDS'],txt?[]:['flagDrawTxt']);
  if(miss.length)return {miss};
  return Object.assign({miss},Function("const FILES='abcdefgh';\n"+want.map(w=>w[1][0]).join('\n')+'\n'+on[0]+'\n'+words[0]+'\n'+txt[0]+'\nreturn {fromFEN,mateLeft,flagEnd,insufficientMaterial,onlineFlagEnd,flagDrawTxt};')());
}
// the draw rule as #547 shipped it, the reference for TC-PL11-02 (copied, so a change to the shipped one shows)
function oldInsufficient(board){const minors=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=board[r][c];if(!p||p.t==='k')continue;if(p.t==='p'||p.t==='r'||p.t==='q')return false;minors.push({t:p.t,sq:(r+c)%2});}if(minors.length<=1)return true;if(minors.every(m=>m.t==='b')){const s0=minors[0].sq;return minors.every(m=>m.sq===s0);}return false;}
function unit(){
  const F=fns();
  L.say(F.miss.length===0,'TC-PL11-01 the one test and what reads it are in chess.jsx, each on one line (mateLeft, flagEnd, insufficientMaterial, onlineFlagEnd, the words)',{missing:F.miss});
  if(F.miss.length)return;
  // Black's men beside its king -> what is left ('' = Black can still mate). d6 and f4 are dark squares, c6 and e6 light.
  const T=[['a lone king','8/8/8/4k3/8/8/3Q4/4K3','k'],['one bishop','8/8/3b4/4k3/8/8/3Q4/4K3','kb'],['one knight','8/8/3n4/4k3/8/8/3Q4/4K3','kn'],
    ['two bishops on dark squares','8/8/3b4/4k3/5b2/8/3Q4/4K3','kbs'],['bishops on both colours','8/8/2bb4/4k3/8/8/3Q4/4K3',''],['two knights','8/8/2nn4/4k3/8/8/3Q4/4K3',''],
    ['a knight and a bishop','8/8/2nb4/4k3/8/8/3Q4/4K3',''],['a pawn','8/8/3p4/4k3/8/8/3Q4/4K3',''],['a rook','8/8/3r4/4k3/8/8/3Q4/4K3',''],['a queen','8/8/3q4/4k3/8/8/3Q4/4K3','']];
  const swap=(pl)=>pl.split('/').reverse().join('/').split('').map(x=>/[a-z]/.test(x)?x.toUpperCase():x.toLowerCase()).join('');   // the same position with the colours changed over
  const bad=[];let n=0;
  for(const [name,pl,want] of T)for(const side of ['b','w']){const b=F.fromFEN((side==='b'?pl:swap(pl))+' w - - 0 1').board;const other=side==='b'?'w':'b';n++;
    const got=F.mateLeft(b,side),fe=F.flagEnd(b,other),on=F.onlineFlagEnd(b,other);
    const okFe=want?(fe.reason==='draw'&&fe.by==='time'&&fe.side===side&&fe.left===want):(fe.reason==='time'&&fe.winner===side);
    const okOn=on.status==='over'&&on.endBy==='time'&&on.result===(want?'1/2-1/2':(other==='w'?'0-1':'1-0'));
    if(got!==want||!okFe||!okOn)bad.push({name,side,want,got,fe,on});}
  L.say(T.filter(x=>x[2]).length===4&&T.filter(x=>!x[2]).length===6,'TC-PL11-01 DENOMINATOR the table holds four sides that cannot mate and six that can, each read for both colours ('+n+' readings)',{n});
  L.say(bad.length===0,'TC-PL11-01 what is left decides it: a lone king, one bishop, bishops on one colour and one knight cannot win on time; a pawn, a rook, a queen, two knights, a knight and a bishop, bishops on both colours can - for either colour, on this phone and in the online record',{bad:bad.slice(0,4)});
  L.say(F.flagDrawTxt('Pip','k')==='Time ran out, but Pip has only a king'&&F.flagDrawTxt('you','kb')==='Time ran out, but you have only a king and bishop'&&F.flagDrawTxt('Black','kn')==='Time ran out, but Black has only a king and knight',
    'TC-PL11-01 the words: who, and what they have left',{a:F.flagDrawTxt('Pip','k'),b:F.flagDrawTxt('you','kb'),c:F.flagDrawTxt('Black','kn'),d:F.flagDrawTxt('White','kbs')});
  // 02: random boards, weighted to few men so both answers come up often
  let seed=20261223;const rnd=()=>{seed=(Math.imul(seed,1103515245)+12345)&0x7fffffff;return seed/0x7fffffff;};
  let diff=0,yes=0,no=0,first=null;const kinds='bbbbnnpqr';
  for(let i=0;i<40000;i++){const b=Array(8).fill(null).map(()=>Array(8).fill(null));const put=(t,c)=>{for(let k=0;k<20;k++){const r=Math.floor(rnd()*8),q=Math.floor(rnd()*8);if(!b[r][q]){b[r][q]={t,c};return;}}};
    put('k','w');put('k','b');const m=Math.floor(rnd()*4);for(let k=0;k<m;k++)put(kinds[Math.floor(rnd()*kinds.length)],rnd()<0.5?'w':'b');
    const a=oldInsufficient(b),z=F.insufficientMaterial(b);if(a)yes++;else no++;if(a!==z){diff++;if(!first)first=b.map(r=>r.map(p=>p?(p.c==='w'?p.t.toUpperCase():p.t):'.').join('')).join('/');}}
  L.say(yes>4000&&no>4000,'TC-PL11-02 DENOMINATOR 40000 random boards: '+yes+' drawn by material, '+no+' not',{yes,no});
  L.say(diff===0,'TC-PL11-02 the draw by insufficient material answers exactly as it did before it was rebuilt on the one test',{diff,first});
}

// ── readings off the screen ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const read=(b)=>b.page.evaluate(()=>{const q=(k)=>{const e=[...document.querySelectorAll('[data-ct="'+k+'"]')].find(x=>x.getBoundingClientRect().width>0);if(!e)return null;const r=e.getBoundingClientRect();
    return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),x:Math.round(r.left*10)/10,r:Math.round(r.right*10)/10,cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,op:+getComputedStyle(e).opacity};};
  return {card:q('result-card'),line:q('play-opening'),elo:localStorage.getItem('ct_elo'),vw:innerWidth,
    clocks:['pbar-top','pbar-bottom'].map(k=>{const e=document.querySelector('[data-ct="'+k+'"]');const m=e&&(e.innerText||'').match(/\d+:\d\d(\.\d)?/);return m?m[0]:null;})};});
const plies=async(b)=>{const p=await S.played(b);return p?p.length:0;};
async function until(b,ms,ok){for(let t=0;t<ms;t+=200){const v=await ok();if(v)return v;await b.settle(200);}return null;}
// the app's own clock, driven: page time runs on with every 100 ms tick fired, all but the last 9 s in one go and then in halves of a second until the result
// card is up - it leaves again by itself after a few seconds of page time, so a run past the end could miss it - or `ms` are gone
async function runClock(b,ms){await b.page.clock.runFor(ms-9000);for(let t=0;t<9000&&!(await read(b)).card;t+=500)await b.page.clock.runFor(500);await b.settle(350);}
async function launch(geo,name,store){const b=await L.launch({geo,name:'pl11-'+name,store:Object.assign({ct_elo:'800'},store||{})});await b.page.clock.install();
  // the engine's 'go' can be swallowed (window.__holdGo), so the computer never answers and its own clock runs down
  await b.ctx.addInitScript(()=>{const pm=Worker.prototype.postMessage;Worker.prototype.postMessage=function(m,...a){if(window.__holdGo&&typeof m==='string'&&/^go /.test(m))return;return pm.call(this,m,...a);};});
  await b.open();return b;}
// a 1 minute game against `bot` from a scanned position (gates/drive/scan.js: the sheet's own clock and opponent go with it)
async function scanGame(b,bot,fen,side){
  await P.states['setup-clock'](b);if(bot)await P.pickBot(b,bot);await P.scrollSheetTop(b);await S.signIn(b);await b.settle(250);
  await S.stub(b,{fen});await S.feed(b);   // RE-KEYED batch 18 SC5: the phone reads the picture itself (gates/drive/scan.js)
  await until(b,6000,()=>S.check(b));
  if(!(await S.check(b)))return 'no check screen';
  const n=await S.next(b);if(n!=='ok')return 'next '+n;
  await S.answer(b,'turn','White');await S.answer(b,'side',side==='b'?'Black':'White');
  const st=await S.start(b,'Play');await b.settle(700);return st;
}
const Q='8/8/%/4k3/8/8/3Q4/4K3 w - - 0 1';
// the first and the last arm are the audit's own game: no opponent card picked, so the strength is the default 800 and the computer has no name
const ARMS=[['a lone king',Q.replace('%','8'),'only a king',null],['a king and bishop',Q.replace('%','2b5'),'only a king and bishop','Astrid'],['a king and knight',Q.replace('%','n7'),'only a king and knight','Pip'],['a king and pawn',Q.replace('%','8').replace('8/8','8/p7'),null,null]];

async function vsComputer(geo,arms,id){
  for(const [name,fen,left,bot] of arms){const who=bot||'the computer';
    const T=id+' '+geo+' against the computer, '+name+': ';
    const b=await launch(geo,'cpu');
    try{
      const st=await scanGame(b,bot,fen,'w');await b.move('d2','a2',300);
      const got=await until(b,9000,async()=>(await plies(b))>=2);const r0=await read(b),e0=+r0.elo,elo=left?e0:Math.max(400,e0-50);
      L.say(st==='ok'&&!!got&&!r0.card&&(bot?e0>0:e0===800)&&r0.clocks.filter(Boolean).length===2,T+'DENOMINATOR a live 1 minute game on the set position, he plays White with a queen, one move each, his clock running',{st,plies:await plies(b),clocks:r0.clocks,card:r0.card,elo:r0.elo});
      await runClock(b,61000);const r1=await until(b,4000,async()=>{const r=await read(b);return r.card?r:null;})||await read(b);
      if(left){
        L.say(!!r1.card&&/^Draw /.test(r1.card.t)&&r1.card.t==='Draw Time ran out, but '+who+' has '+left,T+'his clock runs out and it is a draw, and the card says why',{card:r1.card&&r1.card.t});
        L.say(!!r1.card&&!r1.card.cut&&r1.card.x>=-0.5&&r1.card.r<=r1.vw+0.5,T+'the card is whole and on the screen',r1.card);
        L.say(new RegExp('^Draw: \\S+ stays at '+e0+'$').test((r1.line&&r1.line.t)||''),T+'the line above the board says the strength stays at '+e0,{line:r1.line&&r1.line.t});
      }else L.say(!!r1.card&&/^Time! You lose$/.test(r1.card.t),T+'his clock runs out and it is still a loss on time',{card:r1.card&&r1.card.t});
      await b.page.clock.runFor(4000);await b.settle(400);const r2=await read(b);
      L.say(r2.elo===String(elo),T+'the computer\'s strength '+(left?'is unchanged':'goes down as after any loss')+' ('+e0+' to '+r2.elo+')',{from:e0,to:r2.elo,want:elo});
      const want=left?('Draw \u00b7 Time ran out, but '+who+' cannot mate'):'Time! \u00b7 You lose';   // the line has two short rows; what is left is on the card (cut at 320 wide in the first whole run, 23 Dec 2026)
      if(L.GEOS[geo].w<1024||r2.line&&/Time/.test(r2.line.t))L.say(!r2.card&&!!r2.line&&r2.line.t===want&&!r2.line.cut&&r2.line.op===1,T+'and when the card has gone the line above the board says it, whole',{line:r2.line,card:r2.card&&r2.card.t});
      else L.note(T+'sideways the line keeps the strength; the result is the card (Desk 233 B): '+JSON.stringify(r2.line&&r2.line.t));
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
    await b.close();
  }
}

// the computer's clock: it never answers
async function computersClock(geo){
  for(const [name,fen,f,t,card,elo] of [['he has a lone king','8/8/8/4k3/8/8/3q4/6K1 w - - 0 1','g1','h1','Draw Time ran out, but you have only a king',800],['he has a queen','8/8/3r4/4k3/8/8/3Q4/6K1 w - - 0 1','d2','a2','Time! You win! \ud83c\udf89',850]]){
    const T='TC-PL11-04 '+geo+' the computer\'s clock runs out, '+name+': ';
    const b=await launch(geo,'cpuclk');
    try{
      const st=await scanGame(b,'Astrid',fen,'w');await b.page.evaluate(()=>{window.__holdGo=1;});const e0=(await read(b)).elo;
      await b.move(f,t,300);const n=await plies(b),r0=await read(b);
      L.say(st==='ok'&&n===1&&!r0.card,T+'DENOMINATOR he has moved and the computer has not answered',{st,plies:n,card:r0.card,elo:e0});
      await runClock(b,61500);const r1=await until(b,4000,async()=>{const r=await read(b);return r.card?r:null;})||await read(b);
      L.say(!!r1.card&&r1.card.t===card,T+'the card reads "'+card+'"',{card:r1.card&&r1.card.t});
      const want=elo===800?+e0:+e0+50;
      L.say(+r1.elo===want,T+'the computer\'s strength '+(elo===800?'is unchanged':'goes up as after any win')+' ('+e0+' to '+r1.elo+')',{from:e0,to:r1.elo,want});
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
    await b.close();
  }
}

// Pass and Play from a set-up position with a clock: Review's 'Play from here' (gate 29's route), then the sheet's 1 min
const pgnOf=(fen,mv)=>'[Event "T"]\n[White "A"]\n[Black "B"]\n[Result "*"]\n[SetUp "1"]\n[FEN "'+fen+'"]\n\n1. '+mv+' *';
async function passAndPlay(geo){
  const T='TC-PL11-05 '+geo+' Pass and Play: ';const fen=Q.replace('%','8');
  const b=await launch(geo,'pp',{ct_pool:'3'});
  try{
    await R.importPgn(b,pgnOf(fen,'Qa2'),180000);await R.startReview(b);await R.goPly(b,0);
    const start=async()=>{await b.tapCt('rev-more',500);await b.tapText(/^(Play the computer from here|Play vs Computer)$/,{wait:900});await b.tapText(/^Pass & Play$/,{wait:600});await P.selectTime(b,'1 min');await b.tapText(/^Play this position$/,{wait:1500});};
    await start();
    await b.move('d2','a2',500);await b.move('e5','d6',500);const r0=await read(b);
    L.say(!r0.card&&(await plies(b))===2&&r0.clocks.filter(Boolean).length===2,T+'DENOMINATOR a live 1 minute game from the set position, one move each, White to move',{plies:await plies(b),clocks:r0.clocks});
    await runClock(b,61000);const r1=await until(b,4000,async()=>{const r=await read(b);return r.card?r:null;})||await read(b);
    L.say(!!r1.card&&r1.card.t==='Draw Time ran out, but Black has only a king',T+'White\'s clock runs out against a lone king and it is a draw that names Black',{card:r1.card&&r1.card.t});
    await b.page.clock.runFor(4000);await b.settle(400);const r2=await read(b);
    L.say(!!r2.line&&r2.line.t==='Draw \u00b7 Time ran out, but Black cannot mate'&&!r2.line.cut,T+'and the line above the board says it, whole',{line:r2.line});
    // its review says how it ended
    await b.page.clock.resume().catch(()=>{});await P.tapBtn(b,/^Review$/,800);
    const ended=await until(b,60000,()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-ended"]');return e&&e.getBoundingClientRect().width>0?{t:(e.innerText||'').trim(),cut:e.scrollWidth>e.clientWidth+1}:null;}));
    L.say(!!ended&&ended.t==='Draw: White ran out of time, but Black had only a king'&&!ended.cut,T+'and its review says how it ended',ended);
  }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
  await b.close();
  const c=await launch(geo,'pp2',{ct_pool:'3'});const T2='TC-PL11-05 '+geo+' Pass and Play, Black out of time: ';
  try{
    await R.importPgn(c,pgnOf(fen,'Qa2'),180000);await R.startReview(c);await R.goPly(c,0);
    await c.tapCt('rev-more',500);await c.tapText(/^(Play the computer from here|Play vs Computer)$/,{wait:900});await c.tapText(/^Pass & Play$/,{wait:600});await P.selectTime(c,'1 min');await c.tapText(/^Play this position$/,{wait:1500});
    await c.move('d2','a2',500);const n=await plies(c);await runClock(c,61000);const r1=await until(c,4000,async()=>{const r=await read(c);return r.card?r:null;})||await read(c);
    L.say(n===1&&!!r1.card&&r1.card.t==='Time! White wins',T2+'White has a queen, so White still wins on time',{plies:n,card:r1.card&&r1.card.t});
  }catch(e){L.say(false,T2+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
  await c.close();
}

// ── online: gate 103's stand-in cloud, seeded with a legal game (each made with the app's own move generator) that leaves Black with one thing ───
const SEEDS={
  'a lone king':["Na3","Nf6","Nb5","h5","Nxa7","Ng8","Nxc8","f5","Nxe7","d5","Nxg8","c5","g4","Ra6","gxf5","Kd7","f6","Ra7","fxg7","Be7","gxh8=Q","Ra8","Nxe7","Kd6","Qxd8+","Nd7","Qxa8","d4","Qxb7","Ke6","Qxd7+","Kf7","Qxd4","Ke6","Qxc5","Kf6","Qxh5","Kg7"],
  'a king and knight':["d4","Nh6","Bxh6","d6","Bxg7","Bh3","Bxh8","b6","gxh3","Bg7","Bxg7","Kd7","Bg2","c5","Bxa8","Kc8","dxc5","Qh8","Bxh8","a5","cxb6","h6","Qxd6","h5","Qxe7","Na6","Qxf7","Kb8","Qxh5","Kc8","Qxa5","Kb8"],
  'a king and bishop':["e4","a6","Bxa6","h5","Bxb7","c6","Bxa8","Na6","Bxc6","Rh6","Bxd7+","Qxd7","Qxh5","Rg6","Qxg6","Qa4","Qxa6","Bb7","Qxa4+","Kd8","Qd4+","Kc7","Qxg7","Kc6","Qxf8","Nf6","Qxe7","Kb5","Qxf6","Ba8","Qxf7","Bc6"],
  'a king and pawn':["e4","b6","a3","f5","exf5","c5","Ra2","Na6","Bxa6","b5","Bxc8","c4","Bxd7+","Kf7","Bxb5","Qd5","Bxc4","a6","Bxd5+","Ke8","Bxa8","h5","Qxh5+","Kd7","Qxh8","Nf6","Qxf8","g5","Qxf6","Kc7","Qxe7+","Kb6","Qxg5","Ka7"]};
const STUB=(cfg)=>{
  const me={uid:'u-me',name:'Me'},them={uid:'u-them',name:'Them'};const meW=cfg.meWhite;
  const doc={id:'g1',code:'ABCDE',status:'active',moves:cfg.moves,chat:[],tc:{kind:'blitz',init:60,inc:0,label:'1 min'},clk:{w:60000,b:60000},moveAt:Date.now()-cfg.sinceMs,w:meW?{uid:me.uid,name:me.name}:{uid:them.uid,name:them.name},b:meW?{uid:them.uid,name:them.name}:{uid:me.uid,name:me.name}};
  const watchers=[];const pushes=[];const deliver=()=>{const snap=JSON.parse(JSON.stringify(doc));for(const cb of watchers)try{cb(snap);}catch(e){}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:meW?'w':'b'}),gameWatch(id,cb){watchers.push(cb);setTimeout(deliver,30);return ()=>{};},
    gamePush:async(id,d)=>{pushes.push(JSON.parse(JSON.stringify(d)));Object.assign(doc,d);setTimeout(deliver,20);return true;}};
  window.__vc={doc,pushes};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
};
const results=(b)=>b.page.evaluate(()=>window.__vc.pushes.filter(p=>p.result).map(p=>({result:p.result,status:p.status,endBy:p.endBy})));
const boardMen=(b)=>b.page.evaluate(()=>{const els=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));let g=null,w=0;for(const e of els){const r=e.getBoundingClientRect();if(r.width>w){w=r.width;g=e;}}return g?[...g.children].slice(0,64).filter(s=>s.querySelector('img')).length:0;});
const cardText=(b,re)=>b.page.evaluate((src)=>{const re=new RegExp(src);const e=[...document.querySelectorAll('div')].filter(d=>d.children.length===0&&re.test((d.innerText||'').trim())&&d.getBoundingClientRect().width>0)[0];if(!e)return null;const h=e.previousElementSibling;return {head:h?(h.innerText||'').trim():'',sub:(e.innerText||'').trim()};},re.source);
async function online(geo){
  for(const [name,meWhite,want,sub] of [['a lone king',true,'1/2-1/2',/^Time ran out, but Them has only a king$/],['a lone king',false,'1/2-1/2',/^Time ran out, but you have only a king$/],['a king and knight',true,'1/2-1/2',/^Time ran out, but Them has only a king and knight$/],['a king and bishop',true,'1/2-1/2',/^Time ran out, but Them has only a king and bishop$/],['a king and pawn',true,'0-1',/^on time$/]]){
    const T='TC-PL11-06 '+geo+' online, White out of time against '+name+' ('+(meWhite?'White':'Black')+'\'s phone): ';
    const b=await L.launch({geo,name:'pl11-on',store:{}});await standIn(b.ctx,STUB,{meWhite,sinceMs:80000,moves:SEEDS[name]});await b.open('index.html?g=ABCDE');
    try{
      await until(b,20000,()=>b.page.evaluate(()=>!!(window.__vc&&window.__vc.pushes.some(p=>p.result))));await b.settle(700);
      const men=await boardMen(b),r=await results(b),c=await cardText(b,sub);
      L.say(men>3,T+'DENOMINATOR the game is on the board ('+men+' men)',{men});
      L.say(r.length===1&&r[0].result===want&&r[0].status==='over'&&r[0].endBy==='time',T+'the ending is recorded once, '+want,r);
      L.say(!!c&&(want==='0-1'?/^You (lost|won!)$/.test(c.head):c.head==='Draw'),T+'the card says '+(want==='0-1'?'who won':'Draw and why'),c);
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
    await b.close();
  }
  // inside the 15 s: the button that claims it says what it claims
  for(const [name,label,want] of [['a lone king',/^Claim draw \(Them ran out of time\)$/,'1/2-1/2'],['a king and pawn',/^Claim win \(Them ran out of time\)$/,'0-1']]){
    const T='TC-PL11-06 '+geo+' online, claimed 3 s after White\'s flag, Black has '+name+': ';
    const b=await L.launch({geo,name:'pl11-claim',store:{}});await standIn(b.ctx,STUB,{meWhite:false,sinceMs:63000,moves:SEEDS[name]});await b.open('index.html?g=ABCDE');
    try{
      const has=await until(b,9000,()=>b.page.evaluate((s)=>[...document.querySelectorAll('button')].some(x=>new RegExp(s).test((x.innerText||'').trim())&&x.getBoundingClientRect().height>0),label.source));
      L.say(!!has&&(await results(b)).length===0,T+'the button reads '+label.source.replace(/[\\^$]/g,'')+', and nothing is recorded yet',{has});
      if(has){await b.tapText(label,{wait:700});const r=await results(b);L.say(r.length===1&&r[0].result===want&&r[0].endBy==='time',T+'the tap records '+want,r);}
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
    await b.close();
  }
}

L.run(async()=>{
  if(runs('unit'))unit();
  if(runs('cpu')&&FULL)await vsComputer(FULL,ARMS.filter((a,i)=>!PICK.length||PICK.includes(i)),'TC-PL11-03');
  if(runs('size'))for(const g of GEOS.slice(1))await vsComputer(g,[[ARMS[1][0],ARMS[1][1],ARMS[1][2],null]],'TC-PL11-07');   // the computer with no name, and a bishop: the longest words the card and the line can have
  if(runs('cpuclk')&&FULL)await computersClock(FULL);
  if(runs('pp')&&FULL)await passAndPlay(FULL);
  if(runs('online')&&FULL)await online(FULL);
},'449-out-of-time-against-a-side-that-cannot-mate');
