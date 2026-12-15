// regress/24-opponent-handshake.js  THE OPPONENT'S MOVE SEARCH MUST HANDSHAKE BEFORE IT POSTS.
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: 375x730 (kunal730, the column it was written at, kept since R19): what it asserts is the engine worker's handshake before a search is posted, which the screen size does not change.
//
// #396, Kunal's decision of 2026-09-15: "fix the cause, and add the gate that can see it", chosen over three
// alternatives including doing nothing, explicitly so this project stops building a third fallback for the
// same crash. Found by SIT run 1 against #392.
//
// THE DEFECT. chess.jsx posted `setoption` / `position` / `go` for the opponent's move DIRECTLY on sfRef,
// about 1 ms after a `stop` issued by the Play eval bar's own cleanup. The #356 comment in that same file
// says what that costs: "Sending setoption and position straight after stop is a UCI protocol violation
// while a search is still unwinding, and Stockfish answers it by trapping (RuntimeError: unreachable)."
// The #356 fix was applied to the ANALYSIS callers and never to this one - so #389 and #392 were both spent
// surviving a crash whose cause nobody had touched in five builds.
//
// WHY NO EXISTING GATE COULD SEE IT, which is the part worth more than this one bug. The Stockfish opponent
// branch needs cpuElo >= 1320. EVERY Play gate in this suite uses Pip (500) or the 800 default, and both
// take the homemade-engine branch, which never sends a single UCI message to that worker. Nearly a thousand
// assertions, and not one of them had ever exercised the path. That is asserted here explicitly, as the
// third check below, so the blind spot itself is now guarded: if someone "simplifies" this gate onto a
// weaker bot it goes red rather than quietly testing nothing.
//
// HOW IT MEASURES. Worker.postMessage is wrapped by an init script BEFORE the app builds its workers, so
// this is the real traffic rather than a reading of the source - which is the point, since the source looked
// fine to five builds and to everyone who read it. The assertion is on the ORDER of the real messages.
//
// NOT IN THIS FILE, deliberately. SIT run 1 made three findings and Kunal commissioned ONE. The other two -
// the Preview walk rewriting ct_lastlesson (a SYNC_KEYS key, so it backs over his cloud progress) and a
// card-6 tap removing Home's Preview and feedback buttons for 86 seconds - are real, measured, and still
// unfixed. Landing assertions for them would put RED on main for behaviour nobody has commissioned a fix
// for, and nothing red goes on main. They stay in the SIT log until their fixes ship.
'use strict';
const L=require('../lib');
const D=require('../drive/play');

// Drive to a live game against a named bot, recording every Worker.postMessage from before the app starts.
async function traffic(geo,botName){
  const b=await L.launch(L.geoOpts({geo,name:'handshake-'+botName.toLowerCase()}));
  await b.page.addInitScript(()=>{
    window.__uci=[];
    const P=Worker.prototype.postMessage;
    Worker.prototype.postMessage=function(m){try{window.__uci.push(String(m).slice(0,80));}catch(e){}return P.apply(this,arguments);};
  });
  await b.open();
  /* #550 lead, final suite: since q44 (08f5354) the bot row lives on 'Choose your opponent', which D.states['setup'] leaves by Back,
     so the bot click found no Viktor and the game started on the 800 default. setup-bots stays on that screen, Start game included. */
  await D.states['setup-bots'](b);
  await b.settle(400);
  await b.page.evaluate((n)=>{const v=[...document.querySelectorAll('button')].find(e=>new RegExp(n).test(e.innerText||''));if(v)v.click();},botName);
  await b.settle(300);
  await b.page.evaluate(()=>{const s=[...document.querySelectorAll('button')].find(e=>/Start game/.test(e.innerText||''));if(s)s.click();});
  await b.settle(1200);
  const elo=await b.page.evaluate(()=>localStorage.getItem('ct_elo'));
  await b.page.evaluate(()=>{window.__uci.length=0;});   // from here on is the opponent's turn only
  const bd=await b.board();
  const tap=async(file,rank)=>{await b.page.mouse.click(Math.round(bd.x+(file+0.5)*bd.sq),Math.round(bd.y+(7-rank+0.5)*bd.sq));await b.settle(260);};
  await tap(4,1); await tap(4,3);            // 1.e4, so it is the computer's move
  await b.settle(7000);
  const uci=await b.page.evaluate(()=>window.__uci.slice());
  const errs=b.errs.slice();
  await b.close();
  return {elo:parseInt(elo||'0',10),uci,errs};
}

// CONTROL-RECORD: 0d38795 2026-10-30 total=8 red=1 scope=full how=gate mutant splices 'go movetime 1' into the recorded UCI traffic between the handshake isready and the UCI_Elo setoption - the fourth assertion goes red while assertion 3 (THE FIX) stays green [#546 item (83)]
L.run(async()=>{
  // ── VIKTOR (2350): the only routinely reachable bot on the Stockfish opponent path ────────────────
  const V=await traffic('kunal730','Viktor');
  L.say(V.elo>=1320,'COMPANION: the opponent really is on the STOCKFISH path (ct_elo '+V.elo+' >= 1320). Without this the order check below passes on air, because the homemade branch sends no UCI at all',V.elo);

  const iElo=V.uci.findIndex(m=>/^setoption name UCI_Elo/.test(m));
  L.say(iElo>=0,'COMPANION: the opponent search actually posted UCI_Elo, so there is a real search to check the order of',{msgs:V.uci.length,first8:V.uci.slice(0,8)});

  // THE ASSERTION. Walking back from the opponent's own setoption block: the most recent control message
  // before it must be `isready`, not `stop`. Recorded traffic, not source.
  let prior=null;
  for(let i=iElo-1;i>=0;i--){ if(/^(isready|stop)$/.test(V.uci[i])){prior=V.uci[i];break;} }
  L.say(prior==='isready','THE FIX: the opponent search handshakes - the last control message before its setoption block is `isready`, not `stop`. Posting setoption straight after stop is the UCI violation the #356 comment says makes Stockfish trap, and it is what #389 and #392 were both built to survive',{prior:prior,window:V.uci.slice(Math.max(0,iElo-4),iElo+2)});

  // AN ASSERTION THAT CAN FAIL ON ITS OWN [#546, item (83); jobs/gate-24-assertion-4-is-true-by-construction-2026-10-01].
  // This line used to read `iReady<iElo` with iReady = lastIndexOf('isready', iElo) - which can only return an index at or
  // before iElo, so it was TRUE BY CONSTRUCTION once the line above had found an isready. What the line above does NOT
  // check is the GAP: it walks back to the nearest isready OR stop and ignores everything else, so a `go` or `position`
  // posted between the handshake and the options would leave it green. So: every message between that isready and the
  // UCI_Elo line is itself a setoption - the options block follows the handshake with nothing in between. MEASURED
  // traffic on 049b41dfb6f1: stop, stop, isready, setoption UCI_LimitStrength, setoption UCI_Elo, ..., position, go.
  const iReady=V.uci.lastIndexOf('isready',iElo);
  const gap=iReady>=0?V.uci.slice(iReady+1,iElo):null;
  L.say(!!gap&&gap.every(m=>/^setoption /.test(m)),'and nothing but setoption lines sits between that isready and the UCI_Elo line - no go, position or stop slips in between the handshake and the options',{isready:iReady,uciElo:iElo,between:gap});

  L.say(V.errs.filter(e=>/RuntimeError: unreachable/.test(e)).length===0,'no engine trap fired during the strong-bot move',V.errs.slice(0,3));

  // ── PIP (500): the reason 27 suites could not see this. Guarding the blind spot itself. ───────────
  const P=await traffic('kunal730','Pip');
  L.say(P.elo<1320,'CONTROL: Pip is below the Stockfish floor (ct_elo '+P.elo+' < 1320)',P.elo);
  const pipElo=P.uci.filter(m=>/^setoption name UCI_Elo/.test(m)).length;
  L.say(pipElo===0,'CONTROL: and on Pip the opponent posts ZERO UCI_Elo messages - it takes the homemade-engine branch. THIS IS WHY NEARLY A THOUSAND ASSERTIONS NEVER SAW THE DEFECT: every Play gate in the suite uses Pip or the 800 default. If someone moves this gate onto a weaker bot to make it faster, this check goes red rather than letting it test nothing',{pipUciElo:pipElo,msgs:P.uci.length});
},'OPPONENT-HANDSHAKE');
