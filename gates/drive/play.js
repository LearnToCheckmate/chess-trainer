// gates/drive/play.js - drives the Play screen (setup sheet, vs Computer, Pass & Play, game over by resign and
// by checkmate) on the bundle under test. Every state function takes a launched+opened `b` from gates/lib.js and
// puts the app into that state from wherever it is (each one starts at Home and composes the previous states),
// so the regression suite can call any state on its own and get the same screen every time.
//
//   const P=require('./drive/play');  await P.states['cpu-4ply'](b);  const m=await b.metrics();
//
// THREE THINGS THE APP REMEMBERS INSIDE A SESSION (so the states normalise them): the opponent tile, the colour
// chip and the time control on the setup sheet, and whether the move list under the control row is shown (the
// 'Moves' button; shown on a fresh load, and a hidden list survives Rematch, Home and a new game). A bot once
// picked stays picked (there is no 'no bot' tile), so 'setup' shows whichever bot the session last chose.
//
// STATES:
//   setup                 the New Game sheet, Computer + White + No clock, sheet scrolled to its top
//   setup-bot-pip|rosa|milo|astrid|viktor   a bot tile tapped (the row scrolls sideways; sheet scrolled back to top)
//   setup-black           Computer + Black chip
//   setup-clock           Computer + '1 min' time control
//   setup-passplay        Pass & Play + No clock
//   setup-online          Online selected (no network here)
//   online-continue       Online -> 'Continue' (the sign-in screen; there is no way back but a reload)
//   cpu-m0                vs Pip as White, move 0, move list shown
//   cpu-1e4               ... 1.e4 played (measured before the reply is waited for)
//   cpu-reply             ... the engine has answered (2 plies)
//   cpu-4ply              ... 2.Nf3 and the reply (4 plies)
//   cpu-moves-hidden      ... 'Moves' tapped once: the move list is hidden (the app's movesOpen=false)
//   cpu-moves-shown       ... 'Moves' tapped again: the list is back
//   cpu-back / cpu-forward   Back one ply / Forward again (4 plies on the board)
//   cpu-hint              Hint tapped at 4 plies
//   cpu-flip              Flip tapped at 4 plies (board flipped)
//   cpu-more              the More sheet open at 4 plies
//   cpu-resigned          More -> Resign: game over by resignation
//   cpu-resigned-more     the More sheet open after the resignation
//   cpu-resigned-with-moves  the SAME ending, asked for by name: a FOUR-PLY game resigned (see the note at
//                         the state - 'cpu-resigned' has always had moves on the board, and a gate that wants
//                         a non-board ending with a ply to step should ask for this rather than compose it)
//   cpu-rematch           Rematch from the resigned game (a fresh game, move 0)
//   cpu-black             vs Pip as Black: the engine has moved first, board flipped
//   cpu-clock-m0          vs Pip, 1 min clock, move 0 (the clock pills are in the bars)
//   cpu-black-clock       vs Pip as Black, 1 min clock: the engine has moved first AND the clock is running
//   cpu-viktor-1e4        vs Viktor (2350), 1.e4 just played - the state to sample the 'thinking' status line
//   pp-m0                 Pass & Play, move 0
//   pp-1                  ... 1.f3 (the board turns to Black)
//   pp-mate               ... fool's mate 1.f3 e5 2.g4 Qh4#: game over by checkmate
//   pp-mate-more          the More sheet open on the mated game
//   pp-mate-back          Back one ply from the mate
//   pp-rematch            Rematch from the mated game
//   pp-captures           Pass & Play, 18 plies with nine captures (the taken-pieces rows are full)
//   k10                   the gallery card k10 (Scholar's mate game over) - the reference numbers
'use strict';

// tap the smallest BUTTON whose text matches, scrolled into view on both axes first (the bot row scrolls
// sideways; the Computer sheet scrolls down). lib's tapText matches any element and can pick the player bar
// that sits BEHIND the setup sheet, so the sheet is driven through buttons only.
async function tapBtn(b,re,wait){
  const h=await b.page.evaluateHandle((src)=>{const re=new RegExp(src[0],src[1]);let best=null,ba=1e12;for(const el of document.querySelectorAll('button')){const t=(el.innerText||'').trim();/* batch 13 (icons-only rows): a wordless button also answers to its aria-label */if(!re.test(t)&&!(!/[A-Za-z0-9]/.test(t)&&re.test(el.getAttribute('aria-label')||'')))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const a=r.width*r.height;if(a<ba){ba=a;best=el;}}if(best)best.scrollIntoView({block:'center',inline:'center'});return best;},[re.source,re.flags]);
  const el=h.asElement();if(!el)throw new Error('tapBtn: no button matches '+re);
  await b.page.waitForTimeout(150);const box=await el.boundingBox();
  await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(wait==null?500:wait);return box;
}
// START A GAME FROM THE SETUP SHEET, HANDLING THE #469 CONFIRM. Use this and never tapBtn(/^Start game$/)
// directly from a state that may already have a game on the board.
//
// WHY IT EXISTS, measured rather than reasoned. #469 made the primary button ARM when a game is already in
// progress - one tap sets a confirm state and relabels to "Tap again to discard your game and start", a second
// tap starts the new game - which is the #375 Resign pattern and the whole point of that build: one tap must
// not be able to destroy a game you are playing. Every start state here tapped the button ONCE, so after that
// change any state that follows a live game left the sheet UP with the label changed, and the walk carried on
// measuring the setup sheet while believing it was on the next screen.
//
// WHAT THAT COST, so the next person does not re-derive it: gate 26's walk runs many states in ONE browser and
// `play-captures` (18 plies, game still live) runs immediately before `play-gameover`. Measured at #469 over
// three complete runs of gates/regress/26-invariants.js - origin/main's source scores 364 PASS / 0 FAIL, and
// #469's bundle af44e6a3b231 scores 357 PASS / 7 FAIL TWICE, the same seven, six of them on play-gameover and
// one of them listing `setup-resume` among 36 controls "excluded as occluded". 364 = 357 + 7 exactly. The gate
// was right and the DRIVER was wrong: it modelled a one-tap interaction the app no longer has.
//
// THE FIRST TAP IS UNCONDITIONAL because the label is still "▶ Start game" before it arms; only the second is
// conditional. The check reads the button's own TEXT rather than a flag the fix added, so it works on a bundle
// that does not arm at all - which is what keeps this helper usable against older bundles as a control.
async function tapStart(b,wait){
  const box=await tapBtn(b,/^Start game$/,wait);
  const armed=await b.page.evaluate(()=>{
    const e=document.querySelector('[data-ct="setup-start"]');
    return !!e&&/tap again/i.test((e.innerText||'').trim());
  });
  if(armed)await tapBtn(b,/^Tap again to discard your game( and start)?$/,wait);   // #550 item (75): the shared words; the old form kept so an older bundle still drives
  return box;
}
// plies on the board, read from the live move row ("1. e4 1… e5 2. Nf3" -> 3)
async function plies(b){return b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');if(!e)return -1;const t=(e.innerText||'').trim();const m=[...t.matchAll(/(\d+)(\.|…)\s*(\S+)/g)];if(!m.length)return 0;const last=m[m.length-1];return last[2]==='.'?2*(+last[1])-1:2*(+last[1]);});}
async function waitPlies(b,n,ms){const t0=Date.now();while(Date.now()-t0<(ms||20000)){if((await plies(b))>=n)return Date.now()-t0;await b.page.waitForTimeout(50);}throw new Error('waitPlies('+n+') timed out, have '+(await plies(b)));}
// the status line above the board (data-ct play-context / play-opening)
async function status(b){return b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-opening"]');const c=document.querySelector('[data-ct="play-context"]');return {txt:e?(e.innerText||'').trim():null,h:c?Math.round(c.getBoundingClientRect().height*10)/10:null};});}
// the move list under the control row is shown when its MOVES head is in the DOM
// #387: this used to read !!document.querySelector('[data-ct="moves-head"]'), and it was BLIND. #373 made the
// MOVES panel ALWAYS laid out and merely visibility:hidden when Moves is off (chess.jsx:5885) - precisely so the
// fit loop could not hand its height to the board - so the head never leaves the DOM and the old helper returned
// TRUE IN BOTH STATES. ensureMovesShown() could therefore never restore a hidden list, and S['cpu-moves-hidden']
// did not reach the state its name claims. Found by the Play lane authoring pass, measured at 320x568 and
// 375x730. The computed visibility is the honest measurement.
async function movesShown(b){return b.page.evaluate(()=>{const p=document.querySelector('[data-ct="side-moves"]')/* LY39: on an iPad held sideways and a computer the list has a box of its own, open from the start of a game */||document.querySelector('[data-ct="moves-panel"]');return p?getComputedStyle(p).visibility==='visible':false;});}
// batch 13 (jobs/short-upright-boards-sized-to-height-2026-11-12, Play): on a short phone (320x568 at normal text) the move list of a
// game against the computer is a SHEET over the board's foot (position fixed, data-sheet="1"), closed until Moves is tapped - the app's
// fresh state there. ensureMovesShown leaves that sheet closed (opening it would cover the board the next move is played on);
// movesSheet() says whether the panel is the sheet. cpu-moves-hidden / cpu-moves-shown still tap Moves once / twice, which in the sheet
// layout opens and then closes the sheet.
async function movesSheet(b){return b.page.evaluate(()=>{const p=document.querySelector('[data-ct="moves-panel"]');return !!p&&p.getAttribute('data-sheet')==='1';});}
// batch 18 WB6: on the narrowest phone held sideways (568x320, a game against the computer) the button row has no Moves button and the list
// always stands (chess.jsx ctlNoMoves), so there is nothing to tap. And with the graph on, a sideways phone's game has ONE place for the graph and the list (gameSlot): a new game shows the graph, and
// Moves would swap it for the list, so this leaves it as the player finds it.
async function ensureMovesShown(b){if(await movesSheet(b))return false;if(!(await movesShown(b))){if(!(await b.page.evaluate(()=>!!document.querySelector('[data-ct="play-moves"]')&&!document.querySelector('[data-ct="play-graph"]'))))return false;await tapBtn(b,/^Moves$/,400);return true;}return false;}
// every scrolling box on screen (the setup sheet is one): scrollHeight vs clientHeight
async function scrollers(b){return b.page.evaluate(()=>{const r=[];for(const el of document.querySelectorAll('div')){const st=getComputedStyle(el);if((st.overflowY==='auto'||st.overflowY==='scroll')&&el.scrollHeight>el.clientHeight+1){const rc=el.getBoundingClientRect();r.push({top:Math.round(rc.top),h:Math.round(rc.height),sh:el.scrollHeight,ch:el.clientHeight,pos:st.position,scrollTop:Math.round(el.scrollTop)});}}return r;});}
async function scrollSheetTop(b){await b.page.evaluate(()=>{for(const el of document.querySelectorAll('div')){const st=getComputedStyle(el);if((st.overflowY==='auto'||st.overflowY==='scroll')&&el.scrollHeight>el.clientHeight+1){el.scrollTop=0;if(el.scrollLeft)el.scrollLeft=0;}}window.scrollTo(0,0);});await b.page.waitForTimeout(150);}
// rect of the smallest element whose text matches (any element)
async function textRect(b,re){return b.page.evaluate((src)=>{const re=new RegExp(src[0],src[1]);let best=null,ba=1e12;for(const el of document.querySelectorAll('button,[role=button],a,div,span,label')){const t=(el.innerText||'').trim();if(!re.test(t))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const a=r.width*r.height;if(a<ba){ba=a;best={x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,bottom:Math.round(r.bottom*10)/10,text:t.slice(0,60),tag:el.tagName,sw:el.scrollWidth,cw:el.clientWidth};}}return best;},[re.source,re.flags]);}
async function btnRects(b){return b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;}).map(x=>{const r=x.getBoundingClientRect();return {t:(x.innerText||x.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim().slice(0,30),x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)};}));}
// #548 item (92): (8,8) IS NOW THE TOP ROW'S HOME BUTTON on a phone (Home and Menu left the player bar for a row of their own), so a
// blind tap there with no sheet open takes the player Home. The backdrop tap is made only while the More sheet is up, which is the
// only thing this helper was ever closing.
/* #548 item (92), corrected in round 1: tap (8,8) whenever what is UNDER it is not the Home button - i.e. some sheet's backdrop covers it (the
   More sheet OR the Menu sheet). The first version tapped only when the More sheet was up, so gate 70's I block left the Menu sheet open and
   read its own still-armed pill as the arm surviving a close. With nothing open, (8,8) is the phone's Home button, which must not be tapped. */
async function closeSheet(b){const up=await b.page.evaluate(()=>{const h=document.elementFromPoint(8,8);if(!h)return false;const home=document.querySelector('[data-ct="play-home"]');return !(home&&(h===home||home.contains(h)));});if(up){await b.page.mouse.click(8,8);await b.page.waitForTimeout(300);}}
// #550 helper B, Kunal's q44: the time control is ONE dropdown ([data-ct="setup-time"] select, values '' / 't:<label>' / 'c:<days>'), and the
// computer's opponent cards live on their own 'Choose your opponent' screen, opened by the Computer tile, left by '‹ Back' (data-ct bot-back).
async function selectTime(b,label){const v=label==null||label==='No clock'?'':(/day/.test(label)?'c:'+parseInt(label,10):'t:'+label);
  await b.page.locator('[data-ct="setup-time"] select').selectOption(v);await b.page.waitForTimeout(250);}
async function noClock(b){try{await selectTime(b,null);}catch(e){}}
async function botBack(b){const up=await b.page.evaluate(()=>!!document.querySelector('[data-ct="bot-back"]'));if(up){await tapBtn(b,/^‹ Back$/,300);}}
async function pickBot(b,name){const open=await b.page.evaluate(()=>!!document.querySelector('[data-ct="bot-row"]'));if(!open)await tapBtn(b,/^Computer$/,400);
  await tapBtn(b,new RegExp('^'+name+'\n'),300);await botBack(b);}

const S={};
S['setup']=async(b)=>{await b.home();await b.tile('Play');await b.settle(500);await tapBtn(b,/^Computer$/,300);await botBack(b);await tapBtn(b,/^White$/,200);await noClock(b);await scrollSheetTop(b);};
for(const bot of ['Pip','Rosa','Milo','Astrid','Viktor'])S['setup-bot-'+bot.toLowerCase()]=async(b)=>{await S['setup'](b);await pickBot(b,bot);await scrollSheetTop(b);};
// #550 test-system helper A (jobs/tc-inv-03b-does-not-visit-choose-your-opponent-2026-11-14): the 'Choose your opponent' screen
// itself, where the bot row lives since q44 - the Computer tile tapped and NOT backed out of (S['setup'] taps Back).
S['setup-bots']=async(b)=>{await b.home();await b.tile('Play');await b.settle(500);await tapBtn(b,/^Computer$/,300);
  await b.page.locator('[data-ct="bot-row"]').waitFor({state:'visible',timeout:8000});await b.settle(300);};
S['setup-black']=async(b)=>{await S['setup'](b);await tapBtn(b,/^Black$/,300);await scrollSheetTop(b);};
S['setup-clock']=async(b)=>{await S['setup'](b);await selectTime(b,'1 min');await scrollSheetTop(b);};
S['setup-passplay']=async(b)=>{await b.home();await b.tile('Play');await b.settle(500);await tapBtn(b,/^Pass & Play$/,400);await noClock(b);await scrollSheetTop(b);};
S['setup-online']=async(b)=>{await b.home();await b.tile('Play');await b.settle(500);await tapBtn(b,/^Online$/,500);await scrollSheetTop(b);};
S['online-continue']=async(b)=>{await S['setup-online'](b);await tapBtn(b,/^Continue/,1200);};
// vs Computer (Pip, White)
S['cpu-m0']=async(b)=>{await S['setup'](b);await pickBot(b,'Pip');await tapStart(b,900);await ensureMovesShown(b);};
S['cpu-1e4']=async(b)=>{await S['cpu-m0'](b);await b.move('e2','e4',0);await b.settle(120);};
S['cpu-reply']=async(b)=>{await S['cpu-1e4'](b);await waitPlies(b,2);await b.settle(500);};
S['cpu-4ply']=async(b)=>{await S['cpu-reply'](b);await b.move('g1','f3',0);await waitPlies(b,4);await b.settle(500);};
S['cpu-moves-hidden']=async(b)=>{await S['cpu-4ply'](b);await tapBtn(b,/^Moves$/,500);};
S['cpu-moves-shown']=async(b)=>{await S['cpu-moves-hidden'](b);await tapBtn(b,/^Moves$/,500);};
S['cpu-back']=async(b)=>{await S['cpu-4ply'](b);await tapBtn(b,/^Back$/,400);};
S['cpu-forward']=async(b)=>{await S['cpu-back'](b);await tapBtn(b,/^Forward$/,400);};
S['cpu-hint']=async(b)=>{await S['cpu-4ply'](b);await tapBtn(b,/^Hint$/,700);};
S['cpu-flip']=async(b)=>{await S['cpu-4ply'](b);await tapBtn(b,/^Flip$/,500);};
S['cpu-more']=async(b)=>{await S['cpu-4ply'](b);await tapBtn(b,/^More$/,500);};
// #387: this used to tap Resign ONCE and stop, which since #375 only ARMS it - a 45px row under "New game" was
// ending games on a single tap, so it became a two-tap confirm. Measured on the one-tap version: the control row
// still read Moves-Back-Forward-Hint-Flip-More, the More sheet was still open, and there was no result card, so
// 'cpu-resigned', 'cpu-resigned-more' and 'cpu-rematch' all landed on a LIVE game and anything asserted through
// them was asserting about the wrong screen. Found by the Play lane authoring pass.
S['cpu-resigned']=async(b)=>{await S['cpu-more'](b);await tapBtn(b,/^Resign$/,600);await tapBtn(b,/^Tap again to resign$/,1100);};
S['cpu-resigned-more']=async(b)=>{await S['cpu-resigned'](b);await tapBtn(b,/^More$/,500);};
S['cpu-rematch']=async(b)=>{await S['cpu-resigned'](b);await tapBtn(b,/^Rematch$/,900);};
// RESIGN WITH MOVES ON THE BOARD - A NAME FOR THE ENDING, NOT A NEW COMPOSITION, AND THE REASON IS A
// MEASUREMENT THAT CONTRADICTS TWO COMMENTS IN THIS PROJECT.
//
// jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30's remainder asked PROCESS-BUILD for "a
// resign-with-moves state ... gates/drive/play.js has none", because gates/regress/46-play.js block 11
// resigns at MOVE 0, where Back and Forward are both disabled and there is no ply to step. THAT PREMISE IS
// FALSE AND IS WITHDRAWN HERE [R18]: 'cpu-resigned' composes 'cpu-more' -> 'cpu-4ply', so it has ALWAYS
// resigned a FOUR-PLY game, and since #387 it plays BOTH taps of the #375 arm. The hole was never the
// state; it was that no gate asked for this ending by name and block 11 drove the arm by hand.
//
// MEASURED 2026-10-08T12:41Z, geo kunal730, against origin/main's own committed app.js (bundle md5
// e60f12585339, stamp "#497 - 2026-10-08 00:32 ET"), by driving this state and reading four instruments:
//   plies 4 (moves panel) and 4 (the live move row)      - a game with moves in it, not an empty one
//   result card  "Resigned You lose"                     - the ending is reached, not merely armed
//   row  Moves Back(live) Forward(dead) Review(LIVE) Rematch More
//   board 353 wide at y=93.8                             - the CPU pin for this geometry
// REVIEW IS LIVE HERE AND DEAD IN BLOCK 11's MOVE-0 ENDING, which is what makes that block's empty-state
// assertion falsifiable rather than merely true: the two endings are now distinguishable by one field.
//
// SO THIS IS AN ALIAS AND NOT A COPY, DELIBERATELY. Re-typing the same four taps would be two definitions
// of one path that can drift apart, which is the fault this file's own 'cpu-resigned' comment records from
// #387. What the alias buys is that a gate can ask for the ENDING and stop encoding the composition.
// WHAT IS STILL MISSING, named rather than left to be rediscovered: there is no state for the MOVE-0
// ending (resign with nothing played). Block 11 drives it by hand and says it does so on purpose.
S['cpu-resigned-with-moves']=async(b)=>{await S['cpu-resigned'](b);};
S['cpu-black']=async(b)=>{await S['setup'](b);await pickBot(b,'Pip');await tapBtn(b,/^Black$/,200);await tapStart(b,600);await ensureMovesShown(b);await waitPlies(b,1);await b.settle(500);};
S['cpu-clock-m0']=async(b)=>{await S['setup-clock'](b);await pickBot(b,'Pip');await tapStart(b,900);await ensureMovesShown(b);};
// cpu-black-clock [#548 item (141), from the parked lane-4 patch]: cpu-black AND the 1-minute clock, which cpu-black and
// cpu-clock-m0 each give only half of. setup-clock (which taps the '1 min' chip) in place of setup, then cpu-black byte for byte -
// the Black chip, Start, and a wait for the engine's first move. THE CLOCK THAT RUNS OUT HERE IS BLACK'S, i.e. the HUMAN'S.
S['cpu-black-clock']=async(b)=>{await S['setup-clock'](b);await pickBot(b,'Pip');await tapBtn(b,/^Black$/,200);await tapStart(b,600);await ensureMovesShown(b);await waitPlies(b,1);await b.settle(500);};
S['cpu-viktor-1e4']=async(b)=>{await S['setup'](b);await pickBot(b,'Viktor');await tapStart(b,900);await ensureMovesShown(b);await b.move('e2','e4',0);};
// Pass & Play
S['pp-m0']=async(b)=>{await S['setup-passplay'](b);await tapStart(b,900);await ensureMovesShown(b);};
S['pp-1']=async(b)=>{await S['pp-m0'](b);await b.move('f2','f3');await b.settle(300);};
S['pp-mate']=async(b)=>{await S['pp-1'](b);await b.move('e7','e5');await b.move('g2','g4');await b.move('d8','h4');await b.settle(1000);};
S['pp-mate-more']=async(b)=>{await S['pp-mate'](b);await tapBtn(b,/^More$/,500);};
S['pp-mate-back']=async(b)=>{await S['pp-mate'](b);await tapBtn(b,/^Back$/,400);};
S['pp-rematch']=async(b)=>{await S['pp-mate'](b);await tapBtn(b,/^Rematch$/,900);};
// 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 4.d4 e5 5.dxe5 Bc5 6.Qxd8+ Kxd8 7.Bg5+ f6 8.exf6 gxf6 9.Bxf6+ Nxf6  (nine captures)
const CAPTURES=[['e2','e4'],['d7','d5'],['e4','d5'],['d8','d5'],['b1','c3'],['d5','d8'],['d2','d4'],['e7','e5'],['d4','e5'],['f8','c5'],['d1','d8'],['e8','d8'],['c1','g5'],['f7','f6'],['e5','f6'],['g7','f6'],['g5','f6'],['g8','f6']];
S['pp-captures']=async(b)=>{await S['pp-m0'](b);for(const [f,t] of CAPTURES)await b.move(f,t,220);await b.settle(500);};
// pp-scholar-2ply / pp-scholar-mate [#550; jobs/five-gates-enter-their-state-by-tapping-a-dev-gallery-card-2026-10-01]: the k10
// gallery card's game (Scholar's mate, 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6 4.Qxf7#) played the way a player can play it - Pass & Play, both
// sides by hand - so a gate that needs a mid-game sample and the same game at mate no longer depends on a dev card. SCHOLAR_REST is
// exported so a gate can sample at two plies and then finish the SAME game.
const SCHOLAR_REST=[['f1','c4'],['b8','c6'],['d1','h5'],['g8','f6'],['h5','f7']];
const scholarFinish=async(b)=>{for(const [f,t] of SCHOLAR_REST)await b.move(f,t,350);await b.settle(1500);};
S['pp-scholar-2ply']=async(b)=>{await S['pp-m0'](b);await b.move('e2','e4',350);await b.move('e7','e5',350);await b.settle(600);};
S['pp-scholar-mate']=async(b)=>{await S['pp-scholar-2ply'](b);await scholarFinish(b);};
S['k10']=async(b)=>{await S['pp-scholar-mate'](b);await ensureMovesShown(b);};   // #550: was b.card('k10',12000) - the same game over, by the player's route

module.exports={states:S,selectTime,pickBot,botBack,scholarFinish,SCHOLAR_REST,tapBtn,tapStart,plies,waitPlies,status,movesShown,movesSheet,ensureMovesShown,scrollers,scrollSheetTop,textRect,btnRects,closeSheet,CAPTURES,
  notes:'Home -> Play tile opens the New Game sheet (a fixed overlay that scrolls; it remembers the last opponent, colour and clock, so every setup state taps them). Bots are buttons "Pip\\n≈ 500 Elo" in a sideways-scrolling row; ▶ Start game sits below the fold on a 679px-tall phone with Computer selected (tapBtn scrolls it into view). In a live game: moves are piece-tap then target-tap (b.move); the engine reply is awaited by counting plies in data-ct play-moverow (waitPlies); Pass & Play flips the board to the side to move after every ply. The Moves button HIDES the move list (shown on a fresh load) and the hidden state persists across games, so the start states call ensureMovesShown. More opens a bottom sheet (New game, Resign while live). RESIGN IS A TWO-TAP ARM AND THIS SENTENCE USED TO SAY "Resign ends the game at once (no confirm)", which is WITHDRAWN [R18]: #375 made it arm on the first tap and relabel to "Tap again to resign", gates/regress/46-play.js block 11 asserts exactly that and is green on main, and the "cpu-resigned" state here plays both taps - so a reader who believed this line would write a one-tap driver and land on a LIVE game, which is the #387 failure this file already records one state above. The New game row in the More sheet does NOT confirm, which is a filed defect and not a licence to copy it. SINCE #469 THE PRIMARY BUTTON ON THE SETUP SHEET ARMS WHEN A GAME IS ALREADY ON THE BOARD: the first tap relabels it "Tap again to discard your game and start" and a second tap starts the new game, so USE tapStart() AND NEVER tapBtn(/^Start game$/) FROM A STATE THAT MAY FOLLOW A LIVE GAME. A one-tap driver leaves the sheet UP with the label changed and the next screen never reached - that is what took gate 26 from 364 PASS to 357 PASS / 7 FAIL at #469. The sheet also carries a "Resume your game in progress (N moves played)" row whenever a game is live, Pass & Play or Computer is selected and the game is not over, so the button SET on that sheet differs between those states by design. Game over keeps the live chrome, Hint/Flip become Review/Rematch. Online -> Continue lands on a sign-in screen with no way back except a reload (b.home() handles it).'};
