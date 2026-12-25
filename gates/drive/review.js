// gates/drive/review.js - drives the Review screen (game review: list, import, summary, move screen, analysis
// board) of the live bundle from a launched+opened gates/lib browser. Every state function takes `b` and puts
// the app into that state from wherever it is (it imports the game itself when it has to). Reused by the
// regression suite; names are plain and the steps deterministic (the eval cache makes a repeat import take
// seconds; seed store {ct_pool:'3'} for a first analysis of ~20-60 s).
//
// STATES
//   list-empty        the Review list with nothing stored (Import from ... / OR PASTE A PGN / Analyze Game)
//   list-stored       the list with two stored accounts (ct_accts + ct_acctgames), one game with long names
//   summary           the Opera Game imported through the textarea (headers: long names, WhiteElo/BlackElo):
//                     the accuracy table, the Skills panel (rev-skills), the pinned footer (rev-summary-foot)
//   summary-scrolled  the same, scrolled to the bottom (is the Skills panel reachable above the footer?)
//   moves-ply0        'Start review' -> the move screen at the start position
//   moves-ply5 / moves-ply10   mid-game plies (tapped on the move strip)
//   moves-ply31       16.Qb8+ (a verdict badge on b8, rank 8)
//   moves-last        17.Rd8# (eval label must read 1-0, bar white), engine line off
//   moves-last-engine 17.Rd8# with the engine line switched on from the ⋯ sheet (the label must still read 1-0)
//   evalgraph-last    the graph on, at 17.Rd8# (where the current-ply line ends)
//   why-open          a Brilliant/Great move with its 'Play it out' (rev-playout; '▶ why' until RV64) pressed: the reason grows by two lines
//   analysis          the round Analyze button (rev-fab) at ply 0, then 1.e4 e5 on the analysis board
//   analysis-undo     ... then ↶ Undo (one move left)
//   analysis-exit     ... then ✕ Exit analysis (back on the review at ply 0; '✕ Exit' in the 206 column of 568x320, batch 18 WB6)
//   more-sheet        the ⋯ sheet (rev-more -> rev-sheet)
//   flipped           the review flipped from the sheet ('Flip board'), at 17.Rd8#
//   evalgraph         ct_evalgraph='1' (reload + re-import from the cache), the move screen at ply 10 with
//                     the graph (eval-graph) in the bottom player bar
//   back-summary      the back arrow (rev-back) from the move screen -> the summary
//   back-list         '‹ Back to games' from the summary -> the list (the textarea still holds the PGN)
//   fab-corner-last   a 7-ply game whose last move is 4.Rh1: the round button must step to the bottom-left
//   fab-corner-mid    the same game at 3...Rb8 (last move on b8): the button is back at the bottom-right
//   stored-review     a stored account row tapped (pickCcGame) -> the summary of that game
//   own-summary       [RV69] the summary of a game of his own, lost as Black (the Opera Game, from recorded engine numbers): his side known
//   own-move-10       [RV69] the same game's move screen at ply 10: the board his way round, his bar below
//
// HIS OWN GAMES [batch 18 RV69]: launch with store ownStore(), then openOwn(b,'wonW'|'lostB'|'wonB'|'lostW') - see OWN_GAMES below. A gate that reads a
// review only on the pasted game never sees what the app draws when it knows his side.
//
// HELPERS exported for the audit: gradeSheet, PGN_OPERA, PGN_CORNER, SEED, goPly, importPgn, toList, inMoves, ensureReview
'use strict';
const PGN_OPERA=`[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.09.01"]
[White "Jfiddler1112"]
[Black "DukeKarlCountIsouard99"]
[Result "1-0"]
[WhiteElo "1523"]
[BlackElo "1487"]
[TimeControl "600"]
[ECO "C41"]

1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0`;
// the last move lands on h1 (4.Rh1): the round Analyze button must step aside; 3.Rg1 is a corner move too, 3...Rb8 is not
const PGN_CORNER=`[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.09.02"]
[White "Jfiddler1112"]
[Black "DukeKarlCountIsouard99"]
[Result "*"]
[WhiteElo "1523"]
[BlackElo "1487"]

1. e4 e5 2. Nf3 Nc6 3. Rg1 Rb8 4. Rh1 *`;
const OPERA_PLIES=33, CORNER_PLIES=7;
const DAY=86400000;
// two stored accounts; shape from chess.jsx acctStore/mergeGames: map acctId -> [{src,acct,pgn,white,black,wr,tc,date}]
const SEED={
  ct_acctask_swept:'1',ct_accts:['cc:jfiddler1112','li:kunalchess'],
  ct_acctgames:{
    'cc:jfiddler1112':[
      {src:'cc',acct:'jfiddler1112',pgn:PGN_OPERA,white:'Jfiddler1112',black:'DukeKarlCountIsouard99',wr:'win',tc:'blitz',date:Date.now()-1*DAY},
      {src:'cc',acct:'jfiddler1112',pgn:PGN_CORNER,white:'Jfiddler1112',black:'DukeKarlCountIsouard99',wr:'agreed',tc:'rapid',date:Date.now()-2*DAY}
    ],
    'li:kunalchess':[
      {src:'li',acct:'kunalchess',pgn:'[White "Morphy"] [Black "kunalchess"] 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7',white:'Morphy',black:'kunalchess',wr:'checkmated',tc:'bullet',date:Date.now()-3*DAY}
    ]
  }
};
const vis=(b,sel)=>b.page.locator(sel).last().isVisible().catch(()=>false);
const onSummary=(b)=>vis(b,'[data-ct="rev-summary"]');
// batch 18 RV42 (his Desk 232 B): at 568x320 sideways the moves strip and the graph share one slot (rev-side-slot), the graph by default, so the
// moves screen there is told by the slot as well as by the strip.
// batch 18 LY40 (his A on question 285, 'the moves are written once'): on an iPad held sideways and a computer the full list (rev-list) stands in the strip's place, so there the list is the sign
async function inMoves(b){return ((await vis(b,'[data-ct="strip-row"]'))||(await vis(b,'[data-ct="rev-side-slot"]'))||(await vis(b,'[data-ct="rev-list-rows"]')))&&!(await onSummary(b));}
// RV41 (#557, batch 18): with games stored, the PGN box is folded into the Add games row, so the list is the box OR that row
async function onList(b){return ((await vis(b,'textarea'))||(await vis(b,'[data-ct="add-games-toggle"]')))&&!(await onSummary(b))&&!(await vis(b,'[data-ct="strip-row"]'))&&!(await vis(b,'[data-ct="rev-list-rows"]'));}
// RV41: open the Add games row when it is folded (with games stored it starts folded), so the PGN box, the import row and the account chips are on screen
async function openAdd(b){if(await vis(b,'textarea'))return false;const t=b.page.locator('[data-ct="add-games-toggle"]');if(await t.count()===0)return false;if((await t.first().getAttribute('aria-expanded'))==='true')return false;await t.first().click();await b.settle(400);return true;}
// the Review list from anywhere (summary -> Back to games; move screen -> back arrow, then Back to games)
async function toList(b){
  if(await onList(b))return;
  if(await inMoves(b)){if(await vis(b,'[data-ct="rev-more"]')){ /* a sheet may be open: close it first */ }
    if(await vis(b,'[data-ct="rev-sheet"]')){await b.page.mouse.click(8,8);await b.settle(600);}
    await tapBack(b);await b.settle(400);}
  if(await onSummary(b)){if(await vis(b,'[data-ct="rev-summary-foot"]'))await b.tapText(/^‹ Back to games$/);else await b.tapCt('rev-summary-back');   /* RV43 (#557): sideways the summary has no footer; its top row's back arrow goes back to the games */await b.settle(500);}
  if(await onList(b))return;
  await b.home();await b.tile('Review');await b.settle(600);
  if(!(await onList(b)))throw new Error('toList: the Review list did not open');
}
// ── THE SHARED ANALYSIS, OPT-IN PER GATE [batch 13; jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18].
// A gate that calls shareAnalysis() BEFORE the launches that only stand on a reviewed game gets each game analysed once: the
// first import of a game analyses it from nothing, as before, and leaves its engine output in the app's own ct_evalcache;
// that one entry is kept (in this process, and in gates/logs/analysis-cache/ for any later gate of the same suite), and every
// later import of the same game is seeded with it before Analyze is tapped, so the app takes its own cache path - the one a
// player takes on reopening a game. WHAT KEYS IT, so no gate is handed a stale game: the bundle's md5 (another build never
// reuses it), the PGN text, and the store values that change what the engine computes (ct_pool, ct_engdet, ct_gdepth). WHAT IS
// KEPT: only a COMPLETE fresh pass - one new cache entry, every position searched, det 1, and engine path not 'cache' - the
// same bar gate 20's TC-R238a holds its own share to. A gate that never calls it, and any gate run alone with an empty cache,
// analyses from nothing exactly as before. Do NOT turn it on for a launch whose subject is the analysis itself (its timing,
// its workers, its progress line): there the fresh pass IS the case. Each import says which it took in a note line.
// ONE BROWSER LEFT OUT [batch 18 QA3]: a launched browser with b._ctFreshAnalysis set true is never seeded and its analysis is not
// kept, whatever the switch says - for a gate that drives two browsers at once (gates/drive/stage.js, width 2), where the
// process-wide switch cannot be turned off for one launch without turning it off for the launch beside it.
// TWO BROWSERS AT ONCE, ONE GAME [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23]: where a gate drives two
// browsers at once and both import the same game before either has its analysis, nothing was shared: both analysed it, side by side, each at half
// the speed. The second one now waits for the first one's import to end and is seeded with it, as it would have been one after the other. A game
// is waited for only while an import of it is running (_shareBusy); if that import fails or its analysis is not kept, the second analyses from
// nothing. A gate that drives one browser at a time never waits.
const _crypto=require('crypto'),_fs=require('fs'),_path=require('path');
const _shareDir=_path.join(__dirname,'..','logs','analysis-cache');const _shareMem=new Map(),_shareBusy=new Map();let _shareOn=false;
function shareAnalysis(on){_shareOn=on!==false;}
async function _shareKey(b,pgn){const st=await b.page.evaluate(()=>({pool:localStorage.getItem('ct_pool'),det:localStorage.getItem('ct_engdet'),gd:localStorage.getItem('ct_gdepth')}));
  return (b.bundleMd5||'nobundle').slice(0,12)+'-'+_crypto.createHash('sha1').update(JSON.stringify([pgn,st.pool,st.det,st.gd])).digest('hex').slice(0,16);}
function _shareGet(k){if(_shareMem.has(k))return _shareMem.get(k);try{const v=JSON.parse(_fs.readFileSync(_path.join(_shareDir,k+'.json'),'utf8'));if(v&&v.key&&v.entry){_shareMem.set(k,v);return v;}}catch(e){}return null;}
function _sharePut(k,v){_shareMem.set(k,v);try{_fs.mkdirSync(_shareDir,{recursive:true});const f=_path.join(_shareDir,k+'.json');_fs.writeFileSync(f+'.'+process.pid,JSON.stringify(v));_fs.renameSync(f+'.'+process.pid,f);}catch(e){}}
// paste a PGN and analyse it; waits for the summary (a cached game takes seconds, a fresh one 20-60 s)
// operaBlack(name) [#553 B2, gate 26 TC-INV-04c at kunal730]: the reference game's Black name as PASTED, for a gate that needs the
// Review player bar's name to run past its box at a width where 'DukeKarlCountIsouard99' fits. The game, its moves and its
// 'opera' identity are unchanged; null restores the default. Gate 315 calls it. Gate 26 walks two sizes at once since batch
// 18 QA50, so it sets the name on the browser instead (b._ctOperaBlack, null for the default), which importPgn reads before this switch.
let _operaBlack=null;
function operaBlack(name){_operaBlack=name||null;}
async function importPgn(b,pgn,timeout){
  await toList(b);
  const isOpera=pgn===PGN_OPERA;
  const _ob=b._ctOperaBlack!==undefined?b._ctOperaBlack:_operaBlack;   // [batch 18 QA50] a browser's own name first, for a gate that walks two sizes at once (gate 26); operaBlack() is the process's
  if(isOpera&&_ob)pgn=pgn.replace('[Black "DukeKarlCountIsouard99"]','[Black "'+_ob+'"]');
  let sk=null,seeded=false,before=null,free=null;
  try{
  if(_shareOn&&b.bundleMd5&&!b._ctFreshAnalysis){sk=await _shareKey(b,pgn);
    if(_shareBusy.has(sk)){const t=Date.now();while(_shareBusy.has(sk))await _shareBusy.get(sk);console.log('     shared analysis: waited '+Math.round((Date.now()-t)/1000)+' s for the same game, which another browser of this gate was analysing');}
    const v=_shareGet(sk);if(!v)_shareBusy.set(sk,new Promise(r=>{free=()=>{_shareBusy.delete(sk);r();};}));
    before=await b.page.evaluate(()=>{try{return Object.keys(JSON.parse(localStorage.getItem('ct_evalcache')||'{}')||{});}catch(e){return [];}});
    if(v&&!before.includes(v.key)){seeded=await b.page.evaluate((v)=>{try{const all=JSON.parse(localStorage.getItem('ct_evalcache')||'{}')||{};all[v.key]=Object.assign({},v.entry,{at:Date.now()});localStorage.setItem('ct_evalcache',JSON.stringify(all));return true;}catch(e){return false;}},v);}}
  await openAdd(b);
  await b.page.locator('textarea').fill(pgn);await b.settle(150);
  await b.tapText(/^⚡ Analyze [Gg]ame$/);
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:timeout||180000});
  await b.settle(900);b._ctReview=isOpera?'opera':(pgn===PGN_CORNER?'corner':'other');
  if(sk){const r=await b.page.evaluate((was)=>{let o={};try{o=JSON.parse(localStorage.getItem('ct_evalcache')||'{}')||{};}catch(e){}const nk=Object.keys(o).filter(k=>!was.includes(k));
      const rv=window.__ctReview;return {nk,entry:nk.length===1?o[nk[0]]:null,path:rv&&rv.engine&&rv.engine.path,plies:rv&&rv.plies?rv.plies.length:-1};},before);
    b._ctShared={key:sk,seeded,path:r.path};
    if(seeded)console.log('     shared analysis: '+b._ctReview+' seeded from '+sk+' -> engine path '+r.path);
    else if(r.path!=='cache'&&r.entry&&r.entry.det===1&&r.entry.evW&&r.entry.evW.length===r.plies+1){_sharePut(sk,{key:r.nk[0],entry:r.entry});console.log('     shared analysis: '+b._ctReview+' analysed from nothing (engine path '+r.path+') and kept as '+sk);}
    else console.log('     shared analysis: '+b._ctReview+' analysed (engine path '+r.path+'), NOT kept - not one complete fresh pass');}
  }finally{if(free)free();}
}
// the summary of `which` ('opera'|'corner') on screen, importing when it is not the current review
// Back out of the moves, as a player goes: on a phone held sideways a long sentence's bubble grows up over the top row for as long as it is open (batch 18 RV42, his
// Desk 231 A), so where it stands over Back its own close is tapped first. Without this the tap on Back lands on the bubble and the summary never comes (gate 455 at
// 568x320, after 9...b5).
async function tapBack(b){const over=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-back"]')].find(x=>x.getBoundingClientRect().width>1);if(!e)return false;const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!(h&&h.closest('[data-ct="rev-side-bubble"]'));});
  if(over){await b.tapCt('rev-side-bubble-close');await b.settle(250);}await b.tapCt('rev-back');}
async function ensureReview(b,which){
  which=which||'opera';
  const inRev=(await onSummary(b))||(await inMoves(b));
  if(inRev&&b._ctReview===which){if(await inMoves(b)){if(await vis(b,'[data-ct="rev-sheet"]')){await b.page.mouse.click(8,8);await b.settle(600);/* HM14: two taps in one corner within 350 ms are a double tap, and its second does not fall through */}await tapBack(b);await b.settle(400);}return;}
  await importPgn(b,which==='corner'?PGN_CORNER:PGN_OPERA);
}
async function startReview(b){if(await inMoves(b))return;await b.tapText(/^Start review ›$/);await b.page.locator('[data-ct="strip-row"],[data-ct="rev-side-slot"],[data-ct="rev-list-rows"]').last().waitFor({state:'visible',timeout:8000});await b.settle(600);}
// #550 a21: the streamlined review's toolbar is Back, Analyze, Key move, Forward - First move and Last move live in the more sheet
// (data-ct rev-sheet-nav). A visible titled button is tapped where there is one; otherwise the sheet is opened and its button tapped.
// batch 18 RV61: First at the start and Last at the last move are switched off (disabled), and a click waits for a disabled button until it times out: the position asked for is the one on
// screen then, so nothing is tapped.
async function navTap(b,title){const off=(p)=>b.page.evaluate(([p,t])=>{const e=[...document.querySelectorAll(p+'button[title="'+t+'"]')].filter(x=>x.getClientRects().length).pop();return !!(e&&e.disabled);},[p,title]);
  const v=b.page.locator('button[title="'+title+'"]:visible');if(await v.count()){if(await off(''))return;await v.last().click();return;}
  await b.tapCt('rev-more',400);const s='[data-ct="rev-sheet-nav"] ';if(await off(s)){await closeSheet(b);return;}await b.page.locator(s+'button[title="'+title+'"]').click();}
// ply n of the current review: 0 = first, the strip's n-th move span otherwise (title buttons for first/last)
// #554 q19 C: a gate that reads the move's grade row, its explanation, the engine line or the best-move chips (all in the grade sheet on an
// upright phone now) calls keepGradeOpen(true) once; goPly and startReview then leave that sheet up after they land. Off by default, so a gate
// measuring the band, the graph or the strip sees the screen as a player does.
let _keepGrade=false;function keepGradeOpen(on){_keepGrade=on!==false;}
// #555 B2 seat 4 [the run's landing blocker; c892eb83, gate 951 TC-951e]: the app now CLOSES the grade sheet whenever Review shows its summary
// (it used to outlive its screen and sit over the summary). A gate that seeds ct_revgrade '1' to read the sheet at every graded move therefore
// lost it on every summary -> moves trip (gate 20: 302/43 at c892eb83, 345/0 at a9ac4366). REOPEN_AFTER_SUMMARY is a page init script that does
// what the player does: if the sheet was open when the summary came up, it taps the why chip once on the way back, as soon as the chip is
// shown (it is hidden at the start position, where there is nothing to grade). A sheet the gate closes itself stays closed. Pass it to
// b.page.addInitScript before b.open().
const REOPEN_AFTER_SUMMARY=()=>{try{let want=localStorage.getItem('ct_revgrade')==='1',pend=false;
  setInterval(()=>{try{const sum=document.querySelector('[data-ct="rev-summary"]');const c=document.querySelector('[data-ct="rev-why-chip"]');
    if(sum){if(!pend)pend=want;return;}
    if(!c)return;const open=c.getAttribute('aria-expanded')==='true';
    if(pend){if(open){pend=false;return;}const st=getComputedStyle(c);if(st.visibility!=='hidden'&&st.display!=='none'&&c.getBoundingClientRect().width>0){c.click();}return;}
    want=open;}catch(e){}},40);}catch(e){}};
// batch 18 RV42: where the slot shows the graph (568x320), goPly does what a player does to pick a move from the list - shows the moves with the
// slot's switch, taps the move, and puts the graph back (so the kept choice is unchanged).
const slotShow=async(b,want)=>{const r=await b.page.evaluate((w)=>{const s=document.querySelector('[data-ct="rev-side-slot"]');if(!s||s.getAttribute('data-show')===w)return false;const k=s.querySelector('[data-ct="rev-side-slot-switch"]');if(!k)return false;k.click();return true;},want);if(r)await b.settle(300);return r;};
async function goPly(b,n){
  const _flip=await slotShow(b,'moves');
  // LY40: with no strip on the page (an iPad held sideways, a computer) the moves are the rows of the list, all of them or only the key ones; the count is the review's own
  const S=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-compact"]');return {strip:document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]').length,plies:c?(+c.getAttribute('data-plies')||0):0,list:!!document.querySelector('[data-ct="rev-list-rows"]')};});
  const N=S.strip||(S.list?S.plies:0);
  if(n<=0){await navTap(b,'First move');}
  else if(n>=N){await navTap(b,'Last move');}
  else if(!S.strip&&S.list){const all=await b.page.evaluate((i)=>!!document.querySelector('[data-ct="rev-list-row"][data-ply="'+i+'"]'),n);if(!all){await b.page.click('[data-ct="rev-list-all"]');await b.settle(500);}
    await b.page.evaluate((i)=>document.querySelector('[data-ct="rev-list-row"][data-ply="'+i+'"]').click(),n);}
  else{await b.page.evaluate((i)=>{const s=document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]');s[i-1].click();},n);}
  await b.settle(700);if(_flip)await slotShow(b,'graph');if(_keepGrade)await gradeSheet(b,true);return N;
}
async function movesAt(b,n,which){await ensureReview(b,which||'opera');await startReview(b);await goPly(b,n);}
async function closeSheet(b){if(await vis(b,'[data-ct="rev-sheet"]')){await b.page.mouse.click(8,8);await b.settle(350);}}
async function exitAnalysis(b){if(await vis(b,'[data-ct="rev-row1"]')){const t=await b.texts();if(t.some(x=>/\u2715 Exit/.test(x))){await b.tapText(/\u2715 Exit( analysis)?$/);await b.settle(400);}}}
async function seed(b,obj){await b.page.evaluate((o)=>{for(const k in o)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));},obj);}
// the engine line (⋯ sheet: 'Analyze with the engine' / 'Engine line: on') set on or off on the move screen
// #554 q19 C: on an upright phone the engine line is in the grade-and-explanation sheet (the 'why' chip at the end of the move strip), so its
// state is read from rev-compact's data-eng, and switching it ON also opens that sheet, so a reader of rev-engline finds it where it now is
// (the sheet stays up across plies; gradeSheet(b,false) closes it). Off an upright phone nothing changed.
async function gradeSheet(b,open){const q=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-why-chip"]');return {q19:!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'),up:!!document.querySelector('[data-ct="rev-grade-sheet"]'),chip:!!c&&getComputedStyle(c).visibility!=='hidden'};});   /* the chip is hidden (and the sheet not drawn) at the start position: nothing to grade there */
  if(!q.q19||q.up===!!open)return q.up;if(open){if(q.chip){await b.page.click('[data-ct="rev-why-chip"]');await b.settle(400);}}else{await b.page.click('[data-ct="rev-grade-close"]');await b.settle(300);}
  return b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-grade-sheet"]'));}
// batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23), written with the reds of gates 169, 22 and 26: UPRIGHT, PLAY IT OUT, THE BEST MOVE AND ASK WHY
// STAND IN THE WHY BUBBLE, and where the bubble has less than 143 of room under the board (his phone in a browser tab: 89) they come AFTER the text, in the part of the bubble that
// scrolls (rev-grade-body). b.tapCt presses the middle of a control's box wherever that box is, so there it pressed what stood under the bubble's foot, the button row (measured at
// kunal761 on 1.e4, trial 4d40ebb7b586: the button's box 686 to 730 in a scroller that ends at 696, its middle at 708 on Previous move, whose row starts at 703): gate 169 read no
// play-out words there, and gate 26's why-open state stood on the move before the one it names. gradeTap does what a finger does: it scrolls the bubble's own scroller, and
// nothing else, until the control's middle is inside it, and presses only where the page says the press lands on the control itself. Otherwise it throws, so a press on something else
// is never taken for one. Where the control is not in the bubble's scroller (the buttons that stand still under the text, a tablet, sideways) it is pressed where it stands.
async function gradeTap(b,ct,wait){
  const sc=await b.page.evaluate((ct)=>{const e=[...document.querySelectorAll('[data-ct="'+ct+'"]')].filter(x=>x.getClientRects().length).pop();if(!e)return null;const s=e.closest('[data-ct="rev-grade-body"]');if(!s)return 'where it stands';
    const v=s.getBoundingClientRect(),r=e.getBoundingClientRect(),m=(r.top+r.bottom)/2;if(m>v.top+1&&m<v.bottom-1)return 'in view in the bubble';s.scrollTop+=m-(v.top+v.bottom)/2;return 'after the bubble was scrolled';},ct);
  if(sc===null)throw new Error('gradeTap: no '+ct+' is drawn');
  if(/scrolled/.test(sc))await b.settle(250);
  const at=await b.page.evaluate((ct)=>{const e=[...document.querySelectorAll('[data-ct="'+ct+'"]')].filter(x=>x.getClientRects().length).pop();if(!e)return null;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);
    const c=h&&h.closest('[data-ct]');return {x,y,hit:!!h&&(h===e||e.contains(h)),by:h?((c&&c.getAttribute('data-ct'))||h.tagName):'nothing'};},ct);
  if(!at)throw new Error('gradeTap: '+ct+' went away');
  if(!at.hit)throw new Error('gradeTap: '+ct+' ('+sc+') is under '+at.by+' at '+Math.round(at.x)+','+Math.round(at.y)+', so a press there is not a press on it');
  await b.page.mouse.click(at.x,at.y);await b.page.waitForTimeout(wait==null?500:wait);return Object.assign(at,{how:sc});
}
async function engineSet(b,on){await closeSheet(b);const st=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-compact"][data-eng]');return c?c.getAttribute('data-eng'):null;});
  const isOn=st!=null?st==='1':await vis(b,'[data-ct="rev-engline"]');if(!!isOn!==!!on){await b.tapCt('rev-more',400);await b.tapText(on?/^Show the engine\u2019s line$/:/^Hide the engine\u2019s line$/) /* HM21: the row read 'Analyze with the engine' and 'Engine line: on' */;await b.settle(on?2500:500);}
  if(on)await gradeSheet(b,true);}

const states={
  'list-empty':async(b)=>{await seed(b,{ct_accts:'[]',ct_acctgames:'{}'});await b.open();b._ctReview=null;await b.tile('Review');await b.settle(600);},
  'list-stored':async(b)=>{await seed(b,SEED);await b.open();b._ctReview=null;await b.tile('Review');await b.settle(700);},
  'summary':async(b)=>{await ensureReview(b,'opera');},
  'summary-scrolled':async(b)=>{await ensureReview(b,'opera');await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-summary"] .scroll');if(s)s.scrollTop=s.scrollHeight;});await b.settle(500);},
  'moves-ply0':async(b)=>{await exitAnalysis(b);await movesAt(b,0);},
  'moves-ply5':async(b)=>{await exitAnalysis(b);await movesAt(b,5);},
  'moves-ply10':async(b)=>{await exitAnalysis(b);await movesAt(b,10);},
  'moves-ply31':async(b)=>{await exitAnalysis(b);await movesAt(b,31);},
  'moves-last':async(b)=>{await exitAnalysis(b);await movesAt(b,OPERA_PLIES);await engineSet(b,false);},
  'moves-last-engine':async(b)=>{await exitAnalysis(b);await movesAt(b,OPERA_PLIES);await engineSet(b,true);},
  // the first key moment (★) whose move has a '▶ why' button, then the button pressed (the engine plays the move out)
  /* #554 q19 C (65bdd101): on an upright phone the '▶ why' button (rev-playout) and the move line are drawn only in the grade sheet, so each
     key-moment step opens the sheet (gradeSheet, a no-op off q19) and looks for rev-playout INSIDE it; a step that finds none closes the sheet
     again - but only if this state opened it: a sheet the walk found already open (rev-why-chip aria-expanded, e.g. gate 26 after
     moves-last-engine) is left as it was, so the states after this one see the screen they saw before. The found sheet stays up for the tap. */
  'why-open':async(b)=>{await exitAnalysis(b);await movesAt(b,0);let found=false;
    const pre=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-why-chip"]');return !!c&&c.getAttribute('aria-expanded')==='true';});
    for(let i=0;i<14;i++){await b.page.locator('button[title^="Next key moment"]').last().click();await b.settle(450);
      await gradeSheet(b,true);
      if(await vis(b,'[data-ct="rev-playout"]')){found=true;break;}
      if(!pre)await gradeSheet(b,false);}
    if(!found)throw new Error('why-open: no Brilliant/Great move with a why button in 14 key moments');
    b._ctWhyPly=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="rev-move-line"]');const m=(t&&t.innerText||'').match(/(\d+)\/\d+/);return m?+m[1]:null;});
    await gradeTap(b,'rev-playout',300) /* RE-KEYED RV64 (batch 18, B4): it was b.tapCt, the middle of the button's box wherever that is. On his phone the button comes after the text in the bubble's own scroller, the press landed on the button row under it, and this state then stood on the move before (6...Nf6, a slip with a best move) with nothing played out. gradeTap scrolls the bubble as a finger does and presses the button itself */;await b.page.locator('[data-ct="rev-engline"]').last().waitFor({state:'visible',timeout:12000}).catch(()=>{console.log('     NOTE: rev-engline did not appear within 12 s of rev-playout. This state CONTINUES without it, so any assertion about the engine line below is not measuring what it says. Raised from 6 s at #382: the test lane measured this line taking up to 8 s on a real device, and the old timeout SWALLOWED its own expiry, which is the worst of both - too short AND silent. In this container it appears in 8 ms.');});await b.settle(2500);},
  'analysis':async(b)=>{await exitAnalysis(b);await movesAt(b,0);await b.tapCt('rev-fab',600);await b.move('e2','e4',600);await b.move('e7','e5',600);},
  'analysis-undo':async(b)=>{if(!(await b.texts()).some(x=>/Undo/.test(x)))await states['analysis'](b);await b.tapText(/^↶ Undo$/);await b.settle(500);},
  'analysis-exit':async(b)=>{if(!(await b.texts()).some(x=>/\u2715 Exit/.test(x)))await states['analysis'](b);await b.tapText(/\u2715 Exit( analysis)?$/);await b.settle(600);},
  'more-sheet':async(b)=>{await exitAnalysis(b);await movesAt(b,10);await b.tapCt('rev-more',500);await b.page.locator('[data-ct="rev-sheet"]').waitFor({state:'visible',timeout:5000});},
  'flipped':async(b)=>{await exitAnalysis(b);await movesAt(b,OPERA_PLIES);await engineSet(b,false);/* #556 landing (LY20): Review's row carries a wordless Flip (rev-flip) at 375 and wider, and tapText picks the smallest match, so the sheet route tapped the row button under the open sheet; flip by the row where it is, by the ... sheet at 320 */await (async()=>{if(await b.page.locator('[data-ct="rev-flip"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-flip',400);}else{await b.tapCt('rev-more',400);await b.tapText(/^Flip board$/);}})();await b.settle(700);},
  'flipped-off':async(b)=>{const bd=await b.board();if(bd&&bd.flip){await closeSheet(b);await (async()=>{if(await b.page.locator('[data-ct="rev-flip"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-flip',400);}else{await b.tapCt('rev-more',400);await b.tapText(/^Flip board$/);}})();await b.settle(500);}},
  'evalgraph':async(b)=>{await seed(b,{ct_evalgraph:'1'});await b.open();b._ctReview=null;await movesAt(b,10);},
  'evalgraph-last':async(b)=>{if(!(await vis(b,'[data-ct="eval-graph"]')))await states['evalgraph'](b);await goPly(b,OPERA_PLIES);await engineSet(b,false);},
  'evalgraph-off':async(b)=>{await seed(b,{ct_evalgraph:'0'});await b.open();b._ctReview=null;},
  'back-summary':async(b)=>{await exitAnalysis(b);await movesAt(b,10);await closeSheet(b);await b.tapCt('rev-back',500);await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:5000});},
  'back-list':async(b)=>{await ensureReview(b,'opera');await b.tapText(/^‹ Back to games$/);await b.settle(600);},
  'fab-corner-last':async(b)=>{await exitAnalysis(b);await movesAt(b,CORNER_PLIES,'corner');},
  'fab-corner-mid':async(b)=>{await exitAnalysis(b);await movesAt(b,6,'corner');},
  'own-summary':async(b)=>{await exitAnalysis(b);await ownAsBlack(b);},   /* RV69: his own game, lost as Black */
  'own-move-10':async(b)=>{await exitAnalysis(b);await ownAsBlack(b);await startReview(b);await goPly(b,10);},
  'stored-review':async(b)=>{await seed(b,SEED);await b.open();b._ctReview=null;await b.tile('Review');await b.settle(700);await b.page.locator('[data-ct="game-row"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b.settle(900);b._ctReview='stored';}
};
// ── HIS OWN GAMES, FOUR WAYS [batch 18 RV69; story US-R337]. A pasted game has no side. Every game of his own does (a listed account, or a game played in the app), and the
// app then draws more: his side first and marked, his board way round, his name for the slips - and, until RV69, a second box on the summary that pushed the Skills row off his
// phone held sideways and hid two of the six grade rows upright. Every gate read the summary on a pasted game, so every gate was green.
// One stored account holds four games: won and lost, as White and as Black. Both games open from recorded engine numbers, so no engine is searched and a cell takes about two
// seconds: the Opera Game (White wins with three brilliant moves; Black has one blunder) and the audit's long endgame (Black wins; White's 56.f5 loses it). The names are the
// reference game's two, one of each long, so the players line is as long as it is on the pasted game.
//   const b=await L.launch(L.geoOpts({geo,name,store:R.ownStore()}));await b.open();for(const o of R.OWN_GAMES){await R.openOwn(b,o.id);...}
// THE SWEEPS (gate 26, and 177 and 178 through drive/layout.js) take one of the four, the game he lost as Black, as two states, own-summary and own-move-10: his side marked, the
// board his way round, the two bars swapped.
// openOwn(b,id,{as:'opera'}) marks an own OPERA game (wonW, lostB) as the review the state functions stand on, so states['moves-ply10'] and goPly go on with it.
const OWN_NAME='Jfiddler1112',OPP_NAME='DukeKarlCountIsouard99';
const OWN_GAMES=[{id:'wonW',say:'his game, won as White',side:'w',won:true,game:'opera'},{id:'lostB',say:'his game, lost as Black',side:'b',won:false,game:'opera'},
  {id:'wonB',say:'his game, won as Black',side:'b',won:true,game:'g5-long-endgame'},{id:'lostW',say:'his game, lost as White',side:'w',won:false,game:'g5-long-endgame'}];
function ownPgn(o){const src=o.game==='opera'?PGN_OPERA:require('./audit-games').pgn(o.game);
  return src.replace(/\[White "[^"]*"\]/,'[White "'+(o.side==='w'?OWN_NAME:OPP_NAME)+'"]').replace(/\[Black "[^"]*"\]/,'[Black "'+(o.side==='b'?OWN_NAME:OPP_NAME)+'"]');}
function ownCache(){const opera=JSON.parse(_fs.readFileSync(_path.join(__dirname,'..','fixtures','opera-review-cache.json'),'utf8')).ct_evalcache;return Object.assign({},opera,require('./audit-games').cache(['g5-long-endgame']));}
function ownStore(extra,ids){const acct=OWN_NAME.toLowerCase(),id='cc:'+acct;
  return Object.assign({ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_acctasked:{[id]:1},ct_accts:[id],ct_evalcache:ownCache(),
    ct_acctgames:{[id]:OWN_GAMES.filter(o=>!ids||ids.includes(o.id)).map((o,i)=>({src:'cc',acct,pgn:ownPgn(o),white:o.side==='w'?OWN_NAME:OPP_NAME,black:o.side==='b'?OWN_NAME:OPP_NAME,wr:(o.side==='w')===o.won?'win':'resigned' /* White's result, as chess.com stores it */,tc:'blitz',date:Date.now()-(i+1)*DAY}))}},extra||{});}
// the summary of one of them, opened from its card in the list (his games stand newest first, in the order above)
async function openOwn(b,id,opt){const o=OWN_GAMES.find(x=>x.id===id);const i=(b._ctOwn||OWN_GAMES.map(x=>x.id)).indexOf(id);if(!o||i<0)throw new Error('openOwn: no own game called '+id);
  await toList(b);const row=b.page.locator('[data-ct="game-row"]').filter({hasNotText:'Pasted'}).nth(i);await row.waitFor({state:'visible',timeout:15000});await row.locator('[data-ct="game-opp"]').first().click();
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:60000});await b.settle(800);b._ctReview=(opt&&opt.as)||('own-'+id);return o;}
// the sweeps' one: the app reads its store when it starts, so it is opened again on a store that holds this game; a second state on the same game stands on the review it finds
async function ownAsBlack(b){if(b._ctReview==='own-lostB'&&((await onSummary(b))||(await inMoves(b)))){if(await inMoves(b)){await closeSheet(b);await tapBack(b);await b.settle(400);}return;}
  await seed(b,ownStore(null,['lostB']));await b.open();b._ctReview=null;b._ctOwn=['lostB'];await openOwn(b,'lostB');}
module.exports={OWN_GAMES,OWN_NAME,OPP_NAME,ownStore,ownPgn,ownCache,openOwn,slotShow,REOPEN_AFTER_SUMMARY,keepGradeOpen,gradeSheet,gradeTap,operaBlack,shareAnalysis,navTap,engineSet,states,PGN_OPERA,PGN_CORNER,SEED,OPERA_PLIES,CORNER_PLIES,goPly,importPgn,openAdd,toList,inMoves,onSummary,onList,ensureReview,startReview,tapBack,closeSheet,exitAnalysis,seed,engineSet,
  notes:'Home tile Review -> the list (textarea + "⚡ Analyze Game"). The summary is a fixed overlay (rev-summary) with a pinned footer (rev-summary-foot: "‹ Back to games" / "Start review ›"). The move screen: top player bar holds rev-back and rev-more, the round rev-fab sits on the board, rev-compact holds the move line, the reason (rev-why/rev-why-txt), the control row (rev-row1: ⏮ ▶ ⏭ ★) and the strip (strip-row: 26px arrows + [data-mstrip] move spans). Plies are reached by clicking the strip spans (goPly). Stored games render as "Review ›" rows from ct_accts/ct_acctgames (SEED). The eval cache (ct_evalcache) makes a repeat import instant; a first analysis of the Opera Game takes ~20-60 s with ct_pool=3. b._ctReview remembers which PGN is loaded.'};
