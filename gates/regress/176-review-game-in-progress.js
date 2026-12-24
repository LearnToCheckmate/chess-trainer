// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: it reviews a game in progress with the live review.
// gates/regress/176-review-game-in-progress.js
// batch 13, jobs/review-a-chess-com-game-while-it-is-being-played-kept-private-2026-11-16 (Kunal, 16 Nov 2026): IN REVIEW, BEHIND A
// DEVELOPER SWITCH THAT IS OFF IN THE PUBLIC APP, A CHESS.COM GAME STILL BEING PLAYED OPENS AS A REVIEW THAT GROWS AS ITS MOVES ARRIVE.
// US-R173 / TC-R247a..h, and TC-R261 (his own games reviewed live, his answer of 19 Nov 2026). Graded on a trial bundle at 375x761 with his insets (kunal761) and at 320x568 (se), after the game is opened.
//
// WHAT IT DRIVES. Three launches per geometry, every chess.com request answered by this gate's own route (nothing leaves the
// container; the in-progress answers are gates/fixtures/chesscom-current-daily-games.json, built from the API's documented shape):
//   1 SWITCH OFF  the developer tools on (the harness default) and the switch not set - how the app ships for him and for everyone
//   2 PLAYER      the switch's key written by hand ('1') in a browser WITHOUT the developer tools - a player who found the key
//   3 SWITCH ON   the developer tools on and the switch on
// The followed accounts are gateme (his: the name in the Chess.com box) and gatefriend (marked "not yours"). In progress:
//   A gatefriend vs Stranger99  (nobody of his plays)   6 plies, then 8, then 10 as the gate moves the fixture on
//   B gatefriend vs GateMe      (HIS account plays; it comes in on the FRIEND's list too)
//   C GateMe vs OtherPerson     (his)
// a/b: with the switch off, and for a player with the key, nothing of it shows and no request goes to the in-progress list.
// c: with it on the three games are listed, from one request per followed account. d: HIS OWN GAMES ARE REVIEWED LIVE (his Desk answer
// to run-question q24 call (1), 11:22pm EST Thu 19 Nov 2026, "Review my own games live as well"; until then they waited for the end):
// B and C read like any game in progress, with no wait line, and a tap on each opens its review, the summary naming its players and
// reading In progress with its moves so far, and its positions reach a Stockfish worker; the gate goes back to the list after each,
// and nothing of either is kept (read in e against the list as first shown). e: A opens as a review and
// nothing of it is stored. f: THE REVIEW GROWS - after the fixture gains a move the open summary reads 8 moves with no tap, and
// (kunal761) on the move screen at the last move it follows to 10 with the board where it was. g: POLITE - no two requests about one
// account within 30 s, none to /games/to-move or to a chess.com page, and (kunal761) none at all for 50 s once the review is closed.
// h: the list's layout (inside the screen, 44px rows, text 13.5px or more) and zero app errors.
// i (batch 14, the job's listed limit "the games box squeezed to about 88px"): with the switch on, the games box starts where it does in launch 1
// (switch off), is no scroller of its own, and the games in progress are its top, above the finished games (re-pinned at #553 for card 69; it
// read the box's scroller height and 'the page does not scroll' until then).
// j (batch 14, the job's listed limit "the summary line wraps at 375"): the open review's "In progress ... so far" and "checked h:mm AM" each
// sit whole on one line, uncut, at 6 moves and at 8, and their block keeps its height. At 375 the old one-line wording ran 352px into 351
// at 12:29 AM, so whether IT wrapped there depended on the clock (a one-digit hour fits); its pairs breaks are graded at 320x568, where it always does.
// o (batch 17 RV37, jobs/a-game-in-progress-review-opens-at-its-last-move-2026-12-15, his pick A on question 200, games in progress only): at
// each geometry, e's A OPENS ON THE MOVE SCREEN AT ITS LAST MOVE - not the summary - read as the board's painted pieces matching the review's
// last position and no other position of the game; every other line that reads the summary then reaches it by Back (openSum), and f still
// follows the game from the last move. Block o (kunal761): a FINISHED game still opens on its summary, not live, and Start review shows move 1
// (all 32 pieces; the game ends with 30). CT_G176_RV37=only runs block o alone.
// NOT COVERED: a real chess.com response (the network is closed here); the "This game has ended" line; the review of a game that
// ends while open; a Chess960 Daily game (left out of the list by its rules field); the Menu switch row's own tap (gate 47 owns the
// Menu; this gate sets the key the row writes); his phone.
//
// A REQUEST IS COUNTED BY THE ROUTE, NOT BY THE APP, and the own-game check reads the messages posted to the Stockfish workers
// (a wrapper installed before the page's scripts), so neither reads a hook this build adds. The list rows are found by the
// players' names in the page's text first; the data-ct hooks are used for geometry only.
// CONTROL-RECORD: ab9d2eea 2026-11-20 total=9 red=1 scope=trial:5d8f7a318212 how=batch 13, THE SUBJECT REMOVED: the tree before the change (3fb41a07's chess.jsx built as a trial), CT_G176_GEO=kunal761 - with the switch's key set there is no list, so TC-R247c is red and nothing after it is read; the six lines of a and b pass, as they must on a tree with no such feature
// CONTROL-RECORD: ab9d2eea 2026-11-20 total=42 red=4 scope=trial:8217d029b597 how=batch 13, pairs break list-shows-with-the-switch-off (liveOn no longer asks for the switch), both geometries, run by the grading machine: both TC-R247a lines red at each - the games are listed with the switch never turned on and the in-progress list was asked for
// CONTROL-RECORD: ab9d2eea 2026-11-20 total=40 red=2 scope=trial:bb504d512e0a how=batch 13, pairs break review-does-not-grow (the open review asks and never takes the new move in), both geometries, run by the grading machine: the TC-R247f summary line red at each after its 80 s wait - still 6 moves; the move-screen growth and the silence after closing are then not read
// CONTROL-RECORD: ab9d2eea 2026-11-20 total=31 red=8 scope=trial:9a2fc9b0f25b how=batch 13, BEFORE HIS 19 NOV ANSWER (the wait was the rule then and that break is now the fix; kept as history), pairs break own-game-reviewed-live (LIVE_OWN_GAMES_WAIT false), both geometries, run by the grading machine: at each the three TC-R247d lines red - no row says its review waits and a tap on B opens its review - and TC-R247e red behind them
// CONTROL-RECORD: ab9d2eea 2026-11-20 total=23 red=2 scope=trial:3767dee77109 how=batch 13, liveOn reads the switch's key alone and not the developer tools, CT_G176_GEO=kunal761: both TC-R247b lines red - a player who set the key by hand gets the list and the request
// CONTROL-RECORD: ab9d2eea 2026-11-20 total=23 red=1 scope=trial:62cc0f13e312 how=batch 13, liveAsk spaces its requests by 4 s instead of LIVE_POLL_MS, CT_G176_GEO=kunal761: the TC-R247g spacing line red (gaps 16, 5, 5 s)
// CONTROL-RECORD: ab9d2eea 2026-11-20 total=21 red=2 scope=trial:579ac2646155 how=batch 13, the list is asked for on a timer whether or not the Review screen or a review is open, CT_G176_GEO=kunal761: the TC-R247g line for the 50 s after closing red (6 requests before, 8 after), and TC-R247f red because the timer spends the open game's turn to ask
// CONTROL-RECORD: 9b557e2b 2026-11-21 total=46 red=6 scope=trial:1e27a8d5bea5 how=batch 13, pairs break own-game-waits-again (LIVE_OWN_GAMES_WAIT true), both geometries, run by the grading machine: at each the three TC-R247d TC-R261 lines red - the rows say the review waits, and a tap on B and on C opens no review
// CONTROL-RECORD: 9b557e2b 2026-11-21 total=22 red=1 scope=trial:1671a51ee20b how=batch 13, liveOpen gives the live import a stored key (cc:0:<white>:<black>), CT_G176_GEO=se: the TC-R247e TC-R261 nothing-kept line red - the review tally gained cc:0:gatefriend:gateme, cc:0:gateme:otherperson and cc:0:gatefriend:stranger99; B's key names neither Stranger99 nor OtherPerson, so only the new key check sees his own game kept
// CONTROL-RECORD: 63a7a111 2026-11-25 total=7 red=3 scope=env:CT_G176_REC=only how=#553 B3, job 18 item 1, THE SUBJECT REMOVED: the recorded fixture with its first game in progress taken out (fixture md5 9ad743f2f58a, bundle 1984ad7647a1) - the two-games precondition, game 1's row and its review red; game 2 still listed. With the recording as committed 7/0, and the whole gate 58/0 on the same bundle
// CONTROL-RECORD: 7e57a377 2026-12-01 total=43 red=13 scope=trial:949cc16e8ff6 how=#554 n75: the tree before (the list and the in-progress review count plies) - every 'moves played' and 'moves so far' line red at kunal761 and se (82-style counts: 6, 4, 2, 46, 59 where 3, 2, 1, 23, 30 are moves), the rest green
// CONTROL-RECORD: c423eab5 2026-12-01 total=62 red=3 scope=trial:ecaad7ba1098 how=#554 n81: the tree before (no depth button on the in-progress cards) - the three TC-R247m lines red (no button, no menu, the review at Quick); every other line green
// CONTROL-RECORD: d76455f2 2026-12-03 total=63 red=1 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - TC-R247f 'on the move screen, at the last move' red (the move line null); the re-key 63/0 on 47c224e35e5c
// CONTROL-RECORD: fec1aa5e 2026-12-08 total=63 red=6 scope=trial:b3cda9bced50 how=#555 lead, re-control after B3's a7c61558 changed the assertion text: pairs job games-in-progress-count-moves-as-chess-com-does-2026-12-01 break the-list-counts-plies (the list prints the PGN's ply count) CAUGHT at base fec1aa5e - TC-R247c and TC-R247d red at kunal761 and se, TC-R247k recorded games 1 and 2 red at kunal761; the real copy (bundle d45c497846cd) PASSED
// CONTROL-RECORD: ff4ebcf3 2026-12-14 total=10 red=2 scope=env:CT_G176_RV2=only how=batch 17 RV2, THE SUBJECT REMOVED: the #556 bundle before the change (app.js 292011995a53, no prefix reuse) - the growth line red (re-searches 7 of the 7 positions it had, 9 posted) and the opened-again line red (the waiting screen shown, 9 of 9 re-searched); the preconditions, the no-panel growth, the kept grades and the equal-to-a-fresh-review line green there as guards. Trial 720b324612d9: 10 pass, 0 fail
// (not control records) batch 13, 2026-11-21: the whole gate with 9b557e2b on the #552 bundle 73249bd45e30 reads 46/0 at both geometries. Before 9b557e2b the same bundle read 44/2: with ebffce55's baseline taken at the list as first shown, ct_gamestats compared as a string went red at each geometry because the background pass estimates the held game gatefriend:oldfoe after it - the gate's own fault, fixed by reading the tally's keys against the two held games.
// A mutant that stayed GREEN, kept so it is not mistaken for a control: the open review's timer never cleared when the review closes
// (trial bf1652419fe6, 23 lines, 0 red at kunal761). The tick also checks that a review of a game in progress is open, so nothing is asked;
// two guards overlap there, and the line for the 50 s after closing is shown able to fail by the timer control above instead.
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');
// ── TWO LAUNCHES AT A TIME [batch 18 QA51, #557] ── this gate read 349 s when it last ran, most of it real clocks waited out one after another with the machine idle: the app asks
// chess.com about one account every 45 s at most, and this gate waits for those answers, and then 50 s for none. Its launches go on gates/drive/stage.js now, two wide, each with its
// own browser, store and stand-in for chess.com, through the same steps, settles and polls; the launch with the switch on waits for its own size's launch with the switch off, whose
// games box it is held to. READ FOR CLOCKS: what is timed has room - the requests must be 30 s apart and come 45 to 50 s apart, and game A is read some 11 s after its account was
// last asked for, 34 before it can be asked for again. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one launch at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','chesscom-current-daily-games.json'),'utf8'));
const T=(y,mo,d,h)=>Math.floor(Date.UTC(y,mo-1,d,h||12,0,0)/1000);
const donePgn=(w,b)=>['[Event "Live Chess"]','[Site "Chess.com"]','[Date "2026.10.12"]','[Round "-"]','[White "'+w+'"]','[Black "'+b+'"]','[Result "1-0"]','[TimeControl "600"]','[Termination "'+w+' won by resignation"]','','1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 1-0'].join('\n');
const doneGame=(u,opp,id)=>({url:'https://www.chess.com/game/live/'+id,pgn:donePgn(u,opp),time_control:'600',end_time:T(2026,10,12),rated:true,time_class:'rapid',rules:'chess',white:{username:u,result:'win',rating:1400},black:{username:opp,result:'resigned',rating:1390}});
// the finished game each account already holds (the stored row's shape), which is also what its October archive answers
const heldRow=(u,opp)=>({src:'cc',acct:u,white:u,black:opp,wr:'win',tc:'rapid',date:T(2026,10,12)*1000,pgn:donePgn(u,opp)});
const STORE={ct_ccuser:'gateme',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:gateme','cc:gatefriend'],ct_acctmine:{'cc:gatefriend':false},ct_acctasked:{'cc:gateme':1,'cc:gatefriend':1},ct_acctgames:{'cc:gateme':[heldRow('gateme','oldrival')],'cc:gatefriend':[heldRow('gatefriend','oldfoe')]},ct_pool:'3',ct_bril_reset_v1:'1'};
// the rank-4 strings of every position of B (1.d4 d5 2.c4 e6) and C (1.c4 e5) after its first move; A and the finished games open 1.e4
const OWN_RANK4=['3P4','2PP4','2P5'];
// records every position posted to a Stockfish worker: window.__ctPos is the list of FEN board fields
function recordPos(){try{const RW=window.Worker;if(!RW||window.__ctPos)return;window.__ctPos=[];
  const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const pm=w.postMessage.bind(w);w.postMessage=function(m){try{const x=/^position fen (\S+)/.exec(String(m));if(x)window.__ctPos.push(x[1]);}catch(e){}return pm.apply(null,arguments);};return w;};
  W.prototype=RW.prototype;window.Worker=W;}catch(e){}}
const stub=async(b,S)=>{await b.ctx.route(/chess\.com/,async(route)=>{const u=route.request().url();S.hits.push({u,t:Date.now()});
  const j=(o,st)=>route.fulfill({status:st||200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(o)});
  let m=u.match(/api\.chess\.com\/pub\/player\/([^/]+)\/games\/archives$/);if(m)return j({archives:['https://api.chess.com/pub/player/'+m[1]+'/games/2026/10']});
  m=u.match(/api\.chess\.com\/pub\/player\/([^/]+)\/games\/2026\/10$/);if(m)return j({games:[doneGame(m[1],m[1]==='gateme'?'oldrival':'oldfoe',m[1]==='gateme'?7001:7002)]});
  m=u.match(/api\.chess\.com\/pub\/player\/([^/]+)\/games$/);if(m){const a=FX.accounts[m[1]];if(!a)return j({games:[]});return j(a.stages[String(S.plies)]||a.stages['6']);}
  return j({},404);});};
const inProg=(S,u)=>S.hits.filter(h=>/\/pub\/player\/[^/]+\/games$/.test(h.u)&&(!u||h.u.indexOf('/player/'+u+'/')>=0));
const toMove=(S)=>S.hits.filter(h=>/\/games\/to-move/.test(h.u)).length;
const pages=(S)=>S.hits.filter(h=>!/^https:\/\/api\.chess\.com\/pub\//.test(h.u)).length;
const read=(b)=>b.page.evaluate(()=>{const q=e=>{const x=e.getBoundingClientRect();return {l:x.left,t:x.top,r:x.right,b:x.bottom,w:x.width,h:x.height};};const body=document.body.innerText||'';
  // a game in progress is found by its players' names in a button's text, whatever hook it carries (a button or, since #554 gave each card a
  // depth button inside it, a div with a button's role, as the finished cards are)
  const btns=[...document.querySelectorAll('button,[role="button"]')].filter(e=>e.getBoundingClientRect().width>0);
  const rowOf=(re)=>{const e=btns.find(x=>re.test((x.innerText||'').replace(/\s+/g,' ')));if(!e)return null;const texts=[...e.querySelectorAll('span')].map(s=>({t:s.textContent.trim(),fs:parseFloat(getComputedStyle(s).fontSize),cut:s.scrollWidth>s.clientWidth+1,ell:getComputedStyle(s).textOverflow==='ellipsis'}));
    return {text:(e.innerText||'').replace(/\s+/g,' ').trim(),rect:q(e),texts,off:e.getAttribute('aria-disabled')==='true'};};
  const sec=document.querySelector('[data-ct="live-section"]');const rv=window.__ctReview;const sum=document.querySelector('[data-ct="rev-summary"]');
  let ls={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ls[k]=localStorage.getItem(k)||'';}}catch(e){}
  return {vw:innerWidth,vh:innerHeight,body:body.replace(/\s+/g,' '),said:/Games in progress|developer only|review opens when it ends/i.test(body),section:sec?q(sec):null,
    A:rowOf(/gatefriend vs Stranger99/),B:rowOf(/gatefriend vs GateMe/),C:rowOf(/GateMe vs OtherPerson/),
    games:document.querySelectorAll('[data-ct="game-row"]').length,summary:!!sum&&sum.getBoundingClientRect().width>0,onMoves:!(sum&&sum.getBoundingClientRect().width>0)&&[...document.querySelectorAll('[data-ct="strip-row"]')].some(e=>e.getBoundingClientRect().width>0),lastSan:rv&&rv.plies&&rv.plies.length?String(rv.plies[rv.plies.length-1].san):null,atPly:(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g||!rv||!rv.positions)return null;
      const occ=[...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0);const key=a=>a.slice().sort((x,y)=>x-y).join(',');const of=(pos,fl)=>{const o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(pos.board[r][c])o.push(fl?63-(r*8+c):r*8+c);return o;};
      const hit=[];rv.positions.forEach((p,i)=>{if(key(of(p,false))===key(occ)||key(of(p,true))===key(occ))hit.push(i);});return hit;})(),pieces:(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];return g?[...g.children].slice(0,64).filter(k=>k.querySelector('img')).length:null;})(),sumText:sum?(sum.innerText||'').replace(/\s+/g,' ').slice(0,260):'',analyzing:/Analyzing your game/.test(body),
    plies:rv&&rv.plies?rv.plies.length:null,moveLine:(()=>{const e=[...document.querySelectorAll('[data-ct="rev-move-line"]')].pop();return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;})(),rvWhite:rv&&rv.headers?rv.headers.White:null,pos:(window.__ctPos||[]).slice(),
    starInStore:Object.keys(ls).filter(k=>/Stranger99|stranger99|OtherPerson|otherperson|Result \\?"\*/.test(ls[k])&&k!=='ct_country'),gs:ls.ct_gamestats||'',mm:ls.ct_mymistakes||'',mb:ls.ct_mybrilliancies||''};});
const rank4=(f)=>String(f).split('/')[4];
// the review tally (ct_gamestats) is keyed by stored game (src:date:white:black); the background pass estimates the two HELD finished
// games while the gate runs, so the tally may gain their keys - and must never hold any other, a game in progress having no key
const gsKeys=(t)=>{try{return Object.keys(JSON.parse(t||'{}')||{});}catch(e){return ['<unreadable>'];}};
const HELD_KEY=/^cc:\d+:(gateme:oldrival|gatefriend:oldfoe)$/i;
/* RV37 (batch 17, B6; jobs/a-game-in-progress-review-opens-at-its-last-move-2026-12-15, his pick A on question 200): A REVIEW OF A GAME IN PROGRESS
   OPENS ON THE MOVE SCREEN AT ITS LAST MOVE. openSum waits for the opened review (cond, on either screen), records where it landed - the move
   screen or the summary, and the move line there against the review's last move, with the board's piece count - and, when it landed on the move
   screen, taps Back (rev-back) to its summary, where the lines that read the summary's words then read them as before. land is null if it never opened. */
const openSum=async(b,cond,ms)=>{const w=await until(b,r=>r.plies!=null&&cond(r)&&(r.summary||r.onMoves),ms);if(!w.ok)return Object.assign(w,{land:null});
  await b.settle(900);const r0=await read(b);const land={moves:!!r0.onMoves,summary:!!r0.summary,line:r0.moveLine,last:r0.lastSan,pieces:r0.pieces,plies:r0.plies,atPly:r0.atPly};
  if(r0.summary)return Object.assign(w,{r:r0,land});
  try{await b.page.locator('[data-ct="rev-back"]').first().click({timeout:4000});}catch(e){}
  const w2=await until(b,r=>r.summary&&cond(r),20000);return Object.assign(w2,{land});};
const atLast=(l)=>!!l&&l.moves&&!l.summary&&Array.isArray(l.atPly)&&l.atPly.length===1&&l.atPly[0]===l.plies;   /* the board's pieces sit where the review's LAST position has them, and on no other position of the game */
const until=async(b,fn,ms)=>{const t0=Date.now();for(;;){const r=await read(b);if(fn(r))return {ok:true,r,ms:Date.now()-t0};if(Date.now()-t0>ms)return {ok:false,r,ms:Date.now()-t0};await b.settle(1000);}};
const boardRect=(b)=>b.page.evaluate(()=>{let best=null;document.querySelectorAll('div').forEach(d=>{const g=getComputedStyle(d).gridTemplateColumns;if(g&&g.split(' ').length===8){const r=d.getBoundingClientRect();if(!best||r.width>best.w)best={l:Math.round(r.left*10)/10,t:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};}});return best;});
const stripCount=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="strip-row"]');return s?(s.innerText||'').replace(/\s+/g,' ').trim():null;});

// batch 14 (the job's two listed limits). THE GAMES BOX: the scroller around the finished games (found from a game card, the nearest ancestor that
// scrolls, never #root) and what #root would still scroll - the Review list is a fixed page (q45), so with the switch on the box must keep
// the height it has with the switch off and the page must not scroll. Read the same way in both launches, so the switch is the only difference.
// #553 B1 RE-PIN [jobs/the-review-list-scrolls-the-whole-page-or-the-list-under-a-fixed-top-decided-on-the-desk-with-pictures-first-2026-11-22,
// his card-69 pick 'whole-page']: the games box is no scroller any more and the PAGE scrolls, so 'not squeezed' is read as: the games box
// starts where it starts with the switch off (the section does not push it down), it is no scroller of its own, and the games in progress
// are inside it, above the first finished game - they scroll with his games, as batch 14 built it. Until #553 it read the box's scroller
// height and asserted the page did not scroll.
const boxRead=(b)=>b.page.evaluate(()=>{const box=document.querySelector('[data-ct="glist-box"]');const row=document.querySelector('[data-ct="game-row"]');
  const live=[...document.querySelectorAll('button,[role="button"]')].find(e=>/moves played/.test(e.innerText||''));
  if(!box)return {top:null,flat:null,liveIn:null};const q=box.getBoundingClientRect();
  return {top:Math.round(q.top*10)/10,flat:box.scrollHeight<=box.clientHeight+1,oy:getComputedStyle(box).overflowY,liveIn:live?(box.contains(live)&&!!row&&live.getBoundingClientRect().bottom<=row.getBoundingClientRect().top+0.5):null};});
// THE SUMMARY'S IN-PROGRESS WORDS, found by what they say (no hook): the moves ("In progress ... so far") and the time it was checked
// ("checked h:mm AM"), each read as a Range - how many lines its glyphs sit on, and whether its right edge passes its block's (cut) - and the
// height of the smallest element holding both. Base: one string, 352px into 351, so "AM" alone took a second line.
const liveLine=(b)=>b.page.evaluate(()=>{const sum=document.querySelector('[data-ct="rev-summary"]');if(!sum)return null;const tw=document.createTreeWalker(sum,NodeFilter.SHOW_TEXT);const out={};let n;
  const rd=(nd,a,z)=>{const r=document.createRange();r.setStart(nd,a);r.setEnd(nd,z);const rs=[...r.getClientRects()].filter(x=>x.width>0);let blk=nd.parentElement;while(blk&&getComputedStyle(blk).display==='inline')blk=blk.parentElement;const br=blk.getBoundingClientRect();
    return {t:nd.textContent.slice(a,z),lines:new Set(rs.map(x=>Math.round(x.top))).size,right:Math.round(Math.max(...rs.map(x=>x.right))*10)/10,edge:Math.round(br.right*10)/10,cut:rs.some(x=>x.right>br.right+0.5)};};
  while((n=tw.nextNode())){const t=n.textContent;let m=/In progress[^]*?so far/.exec(t);if(m&&!out.moves){out.moves=rd(n,m.index,m.index+m[0].length);out.mn=n;}
    m=/checked\s+\d{1,2}:\d\d(\s?[AP]M)?/i.exec(t);if(m&&!out.at){out.at=rd(n,m.index,m.index+m[0].length);out.an=n;}}
  if(out.mn&&out.an){let e=out.mn.parentElement;while(e&&!e.contains(out.an))e=e.parentElement;out.h=e?Math.round(e.getBoundingClientRect().height*10)/10:null;}delete out.mn;delete out.an;return out;});
const liveLineOk=(x)=>!!x&&!!x.moves&&!!x.at&&x.moves.lines===1&&x.at.lines===1&&!x.moves.cut&&!x.at.cut;
// ── k [#553 B3, job 18's item 1; orchestrator-B14-CHESSCOM-SAMPLE-FOR-JOB-18-2026-11-25]: A RECORDED CHESS.COM RESPONSE. The fixture
// gates/fixtures/chesscom-current-daily-games-recorded-2026-11-25.json is the body of GET https://api.chess.com/pub/player/kunal2023/games
// as Kunal pasted it on 25 Nov 2026 (tracker 20acb6cb docs/chesscom-in-progress-sample-2026-11-25, 4742 bytes, two Daily games in
// progress), kept byte-exact but for two things, for one reason - so the other player cannot be identified from this repository: the
// opponent's username is replaced by 'opponent-fixture' everywhere it appears (two PGN headers, two player URLs), and the two real game
// ids by 9000000001 and 9000000002 (each in its url field and its Link header; this gate does not read them). With the switch on, at
// kunal761 and his own account followed: both recorded games are listed, each by its players' names, Daily, its moves played and the
// side to move as the response says; and a tap on the first opens its review, the summary naming the players and reading In progress
// with its moves so far. CT_G176_REC=only runs this block alone (controls; never the graded run).
const REC=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','chesscom-current-daily-games-recorded-2026-11-25.json'),'utf8'));
const REC_STORE={ct_ccuser:'kunal2023',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctasked:{'cc:kunal2023':1},ct_acctgames:{'cc:kunal2023':[heldRow('kunal2023','oldrival')]},ct_pool:'3',ct_live_review:'1'};
const REC_GAMES=[{re:/opponent-fixture vs Kunal2023/,np:46,turn:'White to move'},{re:/Kunal2023 vs opponent-fixture/,np:59,turn:'Black to move'}];
async function blockK(){
  const tag='kunal761 TC-R247k RECORDED';const S={hits:[]};const b=await L.launch({geo:'kunal761',name:'liverev-recorded',store:{...REC_STORE}});
  await b.ctx.route(/chess\.com/,async(route)=>{const u=route.request().url();S.hits.push({u,t:Date.now()});
    const j=(o,st)=>route.fulfill({status:st||200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:typeof o==='string'?o:JSON.stringify(o)});
    let m=u.match(/api\.chess\.com\/pub\/player\/([^/]+)\/games\/archives$/);if(m)return j({archives:['https://api.chess.com/pub/player/'+m[1]+'/games/2026/10']});
    m=u.match(/api\.chess\.com\/pub\/player\/([^/]+)\/games\/2026\/10$/);if(m)return j({games:[doneGame(m[1],'oldrival',7003)]});
    m=u.match(/api\.chess\.com\/pub\/player\/([^/]+)\/games$/);if(m)return j(m[1]==='kunal2023'?fs.readFileSync(path.join(__dirname,'..','fixtures','chesscom-current-daily-games-recorded-2026-11-25.json'),'utf8'):{games:[]});
    return j({},404);});
  await b.open();await b.tile('Review');
  L.say(REC.games.length===2,tag+' PRECONDITION the recorded response holds two games in progress ('+REC.games.length+')');
  const rowTxt=(r,re)=>{const e=(r._rows||[]).find(t=>re.test(t));return e||null;};
  const rd=async()=>{const r=await read(b);r._rows=await b.page.evaluate(()=>[...document.querySelectorAll('button,[role="button"]')].filter(e=>e.getBoundingClientRect().width>0).map(e=>(e.innerText||'').replace(/\s+/g,' ').trim()));return r;};
  let r0=null,ok0=false;for(let i=0;i<25;i++){r0=await rd();if(REC_GAMES.every(g=>rowTxt(r0,g.re)))break;await b.settle(1000);}
  const rows=REC_GAMES.map(g=>rowTxt(r0,g.re));
  L.say(r0.games>=1&&inProg(S,'kunal2023').length>=1,tag+' DENOMINATOR the Review screen is up with his finished game ('+r0.games+') and chess.com was asked for his games in progress ('+inProg(S,'kunal2023').length+')',{requests:S.hits.map(h=>h.u.replace('https://api.chess.com/pub/player/',''))});
  REC_GAMES.forEach((g,i)=>L.say(!!rows[i]&&/Daily/.test(rows[i])&&new RegExp('\\b'+Math.ceil(g.np/2)+' moves played\\b').test(rows[i])&&rows[i].indexOf(g.turn)>=0,tag+' recorded game '+(i+1)+' is listed by its players\' names, Daily, '+Math.ceil(g.np/2)+' moves played ('+g.np+' plies; #554 counts moves as Chess.com does), '+g.turn+': "'+(rows[i]||'absent')+'"',{row:rows[i]}));
  let tapped=false;try{const el=b.page.locator('button,[role="button"]',{hasText:REC_GAMES[0].re}).first();await el.evaluate(e=>e.scrollIntoView({block:'center'}));await b.settle(400);const bx=await el.boundingBox();const cx=bx.x+bx.width/2,cy=bx.y+bx.height/2;
    const hit=await el.evaluate((e,p)=>{const h=document.elementFromPoint(p[0],p[1]);return !!h&&e.contains(h);},[cx,cy]);if(hit){await b.page.mouse.click(cx,cy);tapped=true;}}catch(e){L.note(tag+' tap: '+String(e).replace(/\s+/g,' ').slice(0,200));}
  const w=await openSum(b,r=>r.plies!=null,180000);const r=w.r;
  L.say(tapped&&w.ok&&r.plies===46&&/opponent-fixture vs Kunal2023/i.test(r.sumText)&&/In progress/.test(r.sumText)&&/\b23 moves so far/.test(r.sumText),tag+' a tap on recorded game 1 opens its review: '+r.plies+' plies graded, the summary "'+r.sumText.replace(/Checked \d{1,2}:\d\d\s?[AP]M/,'Checked <time>').slice(0,120)+'"',{tapped,ok:w.ok,plies:r.plies});   /* #555 jobs/suite-compare-reads-a-month-name-or-am-pm-as-a-difference: the time of day the summary was checked is left out of the assertion text (it shifted the 120-character cut by a letter between runs); the assertions above test the whole sumText */
  L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();
}
// ── n [batch 17 RV2, jobs/a-game-in-progress-review-adds-only-the-new-moves-2026-12-14; Kunal, 13 Dec 2026: "every time another move is played
// in the game, it has to go through the whole review. That shouldn't happen. It should be automatic."]: A GROWING REVIEW SEARCHES ONLY WHAT IT
// DOES NOT HOLD. kunal761, game A. Read by the worker recorder (the board field of every position posted to Stockfish), not by a hook:
//   n1 the 6-ply review opens (its positions S6 posted); n2 the fixture gains two plies and the open review grows to 8 with no waiting panel;
//   n3 the growth posts the two new positions and re-searches at most REV_TBLK (4) of the old ones - the table group holding the first new
//      position is searched whole from its cleared start and the last old position is searched for its best move (base: all 7 again);
//   n4 the grades of the six earlier plies are unchanged; n5 after a reload, with the game at 10 plies, a tap on A shows NO waiting screen and
//      re-searches at most 4 of the 9 positions already reviewed (base: the waiting screen, every position again); n6 and that review's grades and
//      evaluations equal a review of the 10 plies from nothing in a clean browser (the answer is a function of the game, #377).
// CT_G176_RV2=only runs this block alone (controls; never the graded run).
const rvRead=(b)=>b.page.evaluate(()=>{const rv=window.__ctReview;return {plies:rv&&rv.plies?rv.plies.length:null,grades:rv&&rv.analysis?rv.analysis.map(a=>a&&a.cls&&a.cls.label):null,ev:rv&&rv.analysis?rv.analysis.map(a=>a&&a.evalAfter):null};});
async function blockN(){const tag='kunal761 TC-R247n';
  const S={hits:[],plies:6};const b=await L.launch({geo:'kunal761',name:'liverev-rv2',store:{...STORE,ct_live_review:'1'}});await b.ctx.addInitScript(recordPos);await stub(b,S);await b.open();await b.tile('Review');
  const w0=await until(b,r=>!!r.A,20000);let tapped=false;
  const tapA=async()=>{try{const el=b.page.locator('button,[role="button"]',{hasText:/gatefriend vs Stranger99/}).first();await el.scrollIntoViewIfNeeded();await el.click({timeout:5000});return true;}catch(e){L.note(tag+' tap A: '+String(e).replace(/\s+/g,' ').slice(0,200));return false;}};
  if(w0.ok)tapped=await tapA();
  const w1=await openSum(b,r=>r.plies===6,150000);await b.settle(2500);const r1=await read(b);const S6=new Set(r1.pos);const g1=await rvRead(b);
  L.say(tapped&&w1.ok&&S6.size>=7&&!!g1.grades&&g1.grades.length===6,tag+' PRECONDITION A opens as a 6-ply review and the recorder saw its '+S6.size+' positions posted to Stockfish',{ok:w1.ok,posted:S6.size});
  const n1=r1.pos.length;S.plies=8;let sawWait=false;const t0=Date.now();let r2=null;
  for(;;){r2=await read(b);if(r2.analyzing)sawWait=true;if(r2.plies===8||Date.now()-t0>120000)break;await b.settle(300);}
  await b.settle(1500);r2=await read(b);const G=new Set(r2.pos.slice(n1));const reS=[...G].filter(f=>S6.has(f)).length,newS=[...G].filter(f=>!S6.has(f)).length;const g2=await rvRead(b);
  L.say(r2.plies===8&&!sawWait&&r2.summary,tag+' the open review grows to 8 plies with no tap and no waiting panel ('+Math.round((Date.now()-t0)/1000)+'s)',{plies:r2.plies,sawWait});
  L.say(r2.plies===8&&newS===2&&reS<=4&&S6.size-reS>=3,tag+' the growth searches the 2 new positions and re-searches '+reS+' of the '+S6.size+' it already had (at most 4: the table group holding the first new position, from its cleared start), not the whole game ('+G.size+' posted)',{newS,reS,posted:G.size,had:S6.size});
  L.say(!!g1.grades&&!!g2.grades&&g2.grades.length===8&&g1.grades.every((x,i)=>x===g2.grades[i]),tag+' the six earlier plies keep their grades ('+(g1.grades||[]).join(',')+' -> '+((g2.grades||[]).slice(0,6).join(','))+')',{before:g1.grades,after:g2.grades});
  // n5: the game is now at 10; after a reload, opened again from the list
  S.plies=10;await b.open();await b.tile('Review');let listed=false;for(let i=0;i<120&&!listed;i++){listed=/\b5 moves played/.test((await b.page.locator('button,[role="button"]',{hasText:/gatefriend vs Stranger99/}).first().innerText().catch(()=>'')));if(!listed)await b.settle(1000);}
  const had=new Set([...S6,...G]);const r4a=await read(b);const n4=r4a.pos.length;let sawW2=false;let r4=null;
  if(listed&&await tapA()){const t1=Date.now();for(;;){r4=await read(b);if(r4.analyzing)sawW2=true;if(((r4.summary||r4.onMoves)&&r4.plies===10)||Date.now()-t1>150000)break;await b.settle(250);}await b.settle(1500);r4=await read(b);}
  const P=r4?new Set(r4.pos.slice(n4)):new Set();const re4=[...P].filter(f=>had.has(f)).length,new4=[...P].filter(f=>!had.has(f)).length;
  L.say(listed&&!!r4&&r4.plies===10&&new4===2,tag+' PRECONDITION after a reload the list shows A at 5 moves and a tap opens its 10-ply review, the recorder seeing the 2 new positions posted ('+new4+')',{listed,plies:r4&&r4.plies,new4});
  L.say(!!r4&&r4.plies===10&&!sawW2&&re4<=4&&had.size-re4>=5,tag+' opened again a few moves on, it shows no waiting screen and re-searches '+re4+' of the '+had.size+' positions already reviewed, not the whole game',{sawWait:sawW2,re4,had:had.size,posted:P.size});
  const g4=await rvRead(b);L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();
  // n6: the same 10 plies reviewed from nothing
  const S2={hits:[],plies:10};const b2=await L.launch({geo:'kunal761',name:'liverev-rv2-fresh',store:{...STORE,ct_live_review:'1'}});await stub(b2,S2);await b2.open();await b2.tile('Review');
  const w5=await until(b2,r=>!!r.A,20000);let t5=false;if(w5.ok){try{const el=b2.page.locator('button,[role="button"]',{hasText:/gatefriend vs Stranger99/}).first();await el.scrollIntoViewIfNeeded();await el.click({timeout:5000});t5=true;}catch(e){}}
  const w6=await openSum(b2,r=>r.plies===10,150000);const g6=await rvRead(b2);
  L.say(t5&&w6.ok&&!!g4.grades&&!!g6.grades&&JSON.stringify(g4.grades)===JSON.stringify(g6.grades)&&JSON.stringify(g4.ev)===JSON.stringify(g6.ev),tag+' and its grades and evaluations are the ones a review of the 10 plies from nothing gives ('+(g4.grades||[]).join(',')+' | '+(g6.grades||[]).join(',')+')',{grown:g4,fresh:g6});
  L.say(b2.errs.length===0,tag+' the fresh review: zero app errors',b2.errs.slice(0,3));await b2.close();}
// ── o [batch 17 RV37]: A FINISHED GAME STILL OPENS AS BEFORE - its summary, then move 1. kunal761, the switch on (so the games in progress
// are listed too), his finished game gateme vs oldrival (1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6, 30 pieces at its end) tapped from the list:
// the summary is up (not the move screen), the review is not a live one, and Start review shows move 1 - the start position, all 32 pieces.
// CT_G176_RV37=only runs this block and e's opening alone (controls; never the graded run).
async function blockO(){const tag='kunal761 TC-R247o FINISHED';
  const S={hits:[],plies:6};const b=await L.launch({geo:'kunal761',name:'liverev-rv37-done',store:{...STORE,ct_live_review:'1'}});await stub(b,S);await b.open();await b.tile('Review');
  const w0=await until(b,r=>r.games>=1&&!!r.A,20000);let tapped=false;
  if(w0.ok){try{const el=b.page.locator('[data-ct="game-row"]').first();await el.scrollIntoViewIfNeeded();await el.click({position:{x:24,y:20},timeout:5000});tapped=true;}catch(e){L.note(tag+' tap: '+String(e).replace(/\s+/g,' ').slice(0,200));}}
  const w=await until(b,r=>r.plies!=null&&(r.summary||r.onMoves),150000);await b.settle(900);const r=await read(b);
  const live=await b.page.evaluate(()=>{const rv=window.__ctReview;return !!(rv&&rv.meta&&rv.meta.live);});
  L.say(tapped&&w.ok&&r.plies===8&&r.summary&&!r.onMoves&&!live,tag+' a FINISHED game opens on its summary as before, not on the move screen ('+r.plies+' plies, summary '+r.summary+', move screen '+r.onMoves+', live '+live+')',{tapped,ok:w.ok,plies:r.plies});
  let st=false;try{await b.tapText(/^Start review/);st=true;}catch(e){}
  const w2=await until(b,x=>x.onMoves,20000);await b.settle(700);const r2=await read(b);
  L.say(st&&w2.ok&&r2.pieces===32,tag+' and Start review shows move 1: the start position, '+r2.pieces+' pieces on the board (the game ends with 30)',{st,pieces:r2.pieces,line:r2.moveLine});
  L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();}
L.run(async()=>{
  if(process.env.CT_G176_RV37==='only'){L.note('CT_G176_RV37=only: block o alone - a control or a probe, never the graded run');await blockO();return;}
  if(process.env.CT_G176_RV2==='only'){L.note('CT_G176_RV2=only: block n alone - a control or a probe, never the graded run');await blockN();return;}
  if(process.env.CT_G176_REC==='only'){L.note('CT_G176_REC=only: block k alone - a control or a probe, never the graded run');await blockK();return;}
  await L.serve();   // two first launches at once would each start the bundle's server
  for(const geo of (process.env.CT_G176_GEO?process.env.CT_G176_GEO.split(','):['kunal761','se'])){   // CT_G176_GEO=se runs one geometry (a rerun while fixing; never the graded run)
    const tag=geo;const full=L.geoIs(geo,375,761);
    let offBox=null;const off={};
    // ── 1 and 2: the switch off, and a player with the key ──
    for(const [nm,opts,what] of [['a',{store:{...STORE}},'SWITCH OFF (developer tools on, the switch not set)'],['b',{dev:false,store:{...STORE,ct_live_review:'1'}},'A PLAYER WITH THE KEY SET (no developer tools, ct_live_review 1)']])off[nm]=ST.play(geo+' '+nm,async()=>{
      const S={hits:[],plies:6};const b=await L.launch(L.geoOpts({geo,name:'liverev-'+geo+'-'+nm,...opts}));await stub(b,S);await b.open();await b.tile('Review');await b.settle(2500);
      const w=await until(b,r=>r.games>=2,15000);const r=w.r;
      if(L.say(w.ok&&S.hits.some(h=>/games\/archives$/.test(h.u)),tag+' TC-R247'+nm+' DENOMINATOR '+what+': the Review screen is up with the finished games of both accounts ('+r.games+') and chess.com was asked for their archives',{games:r.games,requests:S.hits.map(h=>h.u.replace('https://api.chess.com/pub/player/',''))})){
        await b.settle(3000);const r2=await read(b);
        L.say(!r2.section&&!r2.A&&!r2.B&&!r2.C&&!r2.said&&!/Stranger99|OtherPerson/.test(r2.body),tag+' TC-R247'+nm+' '+what+': nothing of a game in progress shows - no section, no row, no player of one named',{section:r2.section,said:r2.said});
        L.say(inProg(S).length===0&&toMove(S)===0,tag+' TC-R247'+nm+' '+what+': and no request went to chess.com\'s list of games in progress',{inProgress:inProg(S).map(h=>h.u),toMove:toMove(S)});
        if(nm==='a')offBox=await boxRead(b);   // batch 14: the games box with the switch off, for TC-R247i
      }
      await b.close();
    });
    // ── 3: the switch on ──
    ST.play(geo+' switch on',async()=>{await off.a;   // TC-R247i holds the games box to where it stood with the switch off
    const S={hits:[],plies:6};const b=await L.launch(L.geoOpts({geo,name:'liverev-'+geo+'-on',store:{...STORE,ct_live_review:'1'}}));await b.ctx.addInitScript(recordPos);await stub(b,S);await b.open();await b.tile('Review');
    const w0=await until(b,r=>!!(r.A&&r.B&&r.C),20000);const r0=w0.r;await b.shot('g176-'+geo+'-list');
    if(L.say(w0.ok&&r0.games>=2,tag+' TC-R247c SWITCH ON: the three games in progress are listed above the finished games ('+r0.games+'), each by its players\' names',{A:r0.A&&r0.A.text,B:r0.B&&r0.B.text,C:r0.C&&r0.C.text,body:w0.ok?'':r0.body.slice(0,300)})){
      L.say(/Daily/.test(r0.A.text)&&/\b3 moves played\b/.test(r0.A.text)&&/White to move/.test(r0.A.text)&&!r0.A.off,tag+' TC-R247c the game nobody of his plays reads Daily, 3 moves played (6 plies), White to move: "'+r0.A.text+'"',{});
      L.say(inProg(S,'gateme').length===1&&inProg(S,'gatefriend').length===1&&inProg(S).length===2,tag+' TC-R247c from one request per followed account to /pub/player/<u>/games (2), B listed once though both lists carry it',{requests:inProg(S).map(h=>h.u)});
      // layout
      const rows=[r0.A,r0.B,r0.C];const bad=[];rows.forEach((x,i)=>{if(x.rect.l<-0.5||x.rect.r>r0.vw+0.5)bad.push('row '+i+' '+x.rect.l+'..'+x.rect.r);if(x.rect.h<44-0.6)bad.push('row '+i+' height '+x.rect.h);x.texts.forEach(t=>{if(t.fs<13.5-0.01)bad.push('row '+i+' "'+t.t.slice(0,24)+'" '+t.fs+'px');if(t.cut&&!t.ell)bad.push('row '+i+' "'+t.t.slice(0,24)+'" cut with no ellipsis');});});
      L.say(rows.every(x=>x.texts.length>=2)&&bad.length===0&&!!r0.section&&r0.section.l>=-0.5&&r0.section.r<=r0.vw+0.5,tag+' TC-R247h the list is inside the '+r0.vw+'px screen, every row 44px or taller ('+rows.map(x=>x.rect.h.toFixed(0)).join(', ')+'), no text under 13.5px and none cut without an ellipsis',bad.slice(0,5));
      // ── i (batch 14): the games box is not squeezed ──
      await b.settle(1500);const onBox=await boxRead(b);
      L.say(!!offBox&&offBox.top!=null&&onBox.top!=null&&Math.abs(onBox.top-offBox.top)<=1&&onBox.flat===true&&onBox.oy==='visible'&&onBox.liveIn===true,tag+' TC-R247i THE GAMES BOX IS NOT SQUEEZED: with the switch on the games box starts at '+onBox.top+', as with it off ('+(offBox&&offBox.top)+'), it is no scroller of its own ('+onBox.oy+'), and the games in progress sit inside it above the first finished game ('+onBox.liveIn+'), so they scroll with his games [#553 card 69: the page scrolls]',{off:offBox,on:onBox});
      // ── d: his own games are reviewed live (TC-R261) ──
      const WAITS=/review opens when it ends|Your game/i;
      L.say(!WAITS.test(r0.B.text)&&!WAITS.test(r0.C.text)&&!WAITS.test(r0.A.text)&&/Daily/.test(r0.B.text)&&/\b2 moves played\b/.test(r0.B.text)&&/White to move/.test(r0.B.text)&&!r0.B.off&&/Daily/.test(r0.C.text)&&/\b1 move played\b/.test(r0.C.text)&&/White to move/.test(r0.C.text)&&!r0.C.off,tag+' TC-R247d TC-R261 OWN GAME LIVE: each game one of his accounts plays in reads like any game in progress, with no wait line - the one that came in on the friend\'s list ("'+r0.B.text+'") and the one from his own ("'+r0.C.text+'")',{B:r0.B.text,C:r0.C.text,A:r0.A.text});
      for(const [k,re,nm,np,r4] of [['B',/gatefriend vs GateMe/,/gatefriend vs GateMe/i,4,['3P4','2PP4']],['C',/GateMe vs OtherPerson/,/GateMe vs OtherPerson/i,2,['2P5']]]){
        const p0=(await read(b)).pos.length;
        let tapped=false;try{const el=b.page.locator('button,[role="button"]',{hasText:re}).first();await el.evaluate(e=>e.scrollIntoView({block:'center'}));await b.settle(400);const bx=await el.boundingBox();const cx=bx.x+bx.width/2,cy=bx.y+bx.height/2;
          const hit=await el.evaluate((e,p)=>{const h=document.elementFromPoint(p[0],p[1]);return !!h&&e.contains(h);},[cx,cy]);   // the row itself is under the finger (Playwright's own click refuses an aria-disabled button)
          if(hit){await b.page.mouse.click(cx,cy);tapped=true;}else L.note('tap '+k+': the row is not what is under its own centre');}catch(e){L.note('tap '+k+': '+String(e).replace(/\s+/g,' ').slice(0,300));}
        const wk=await openSum(b,r=>r.plies!=null,150000);const r=wk.r;const mine=r.pos.slice(p0).filter(f=>r4.indexOf(rank4(f))>=0).length;
        L.say(tapped&&wk.ok&&r.plies===np&&nm.test(r.sumText)&&/In progress/.test(r.sumText)&&new RegExp('\\b'+Math.ceil(np/2)+(Math.ceil(np/2)===1?' move':' moves')+' so far').test(r.sumText)&&!WAITS.test(r.sumText)&&mine>=1,tag+' TC-R247d TC-R261 OWN GAME LIVE: a tap on game '+k+' (scrolled on screen, tapped where a finger would) opens its review - '+np+' plies graded, the summary names its players and reads In progress, '+Math.ceil(np/2)+' moves so far ('+np+' plies) - and '+mine+' of its positions reached a Stockfish worker',{tapped,ok:wk.ok,plies:r.plies,sum:r.sumText.slice(0,160),mine});
        try{const bk=b.page.locator('[data-ct="rev-back"]');if(await bk.count()){await bk.first().click();await b.settle(700);}await b.tapText(/Back to games/);}catch(e){try{await b.page.locator('[aria-label="Back to games"]').first().click();}catch(e2){L.note('back from '+k+': '+String(e2).slice(0,120));}}
        const wb=await until(b,x=>!x.summary&&!!(x.A&&x.B&&x.C),20000);
        L.say(wb.ok,tag+' TC-R247d TC-R261 and back on the games list from game '+k+'\'s review, the three games in progress are listed again',{summary:wb.r.summary,A:!!wb.r.A,B:!!wb.r.B,C:!!wb.r.C});
      }
      // ── e: A opens ──
      const before=r0;   // the list as first shown, before B, C or A was opened, so e's nothing-kept line covers his own games too
      try{const el=b.page.locator('button,[role="button"]',{hasText:/gatefriend vs Stranger99/}).first();await el.scrollIntoViewIfNeeded();await el.click({timeout:4000});}catch(e){L.note('tap A: '+String(e).replace(/\s+/g,' ').slice(0,900));}
      S.plies=8;   // the next answer about gatefriend carries one more move by each side
      const w1=await openSum(b,r=>r.plies!=null,150000);const r1=w1.r;
      L.say(atLast(w1.land)&&w1.land.plies===6,tag+' TC-R247o A GAME IN PROGRESS OPENS AT ITS LAST MOVE: A opens on the move screen, not the summary, the board showing the position after its last move, '+(w1.land?w1.land.last:'?')+' (the board\'s pieces match position '+(w1.land&&w1.land.atPly?w1.land.atPly.join('/'):'?')+' of 0..'+(w1.land?w1.land.plies:'?')+')',w1.land);
      if(L.say(w1.ok&&r1.plies===6&&r1.rvWhite==='gatefriend'&&/gatefriend vs Stranger99/.test(r1.sumText)&&/In progress/.test(r1.sumText)&&/\b3 moves so far/.test(r1.sumText),tag+' TC-R247e the game in progress opens as a review: 6 plies graded, the summary names the players and reads "In progress · 3 moves so far" (6 plies)',{ok:w1.ok,plies:r1.plies,sum:r1.sumText.slice(0,160)})){
        const e4=r1.pos.filter(f=>/P/.test(rank4(f))&&OWN_RANK4.indexOf(rank4(f))<0).length;
        L.say(e4>=6,tag+' TC-R247e the recorder sees the engine at work on A: '+e4+' positions of games opened 1.e4 were posted to Stockfish workers',{posted:r1.pos.length});
        const ag=await L.acctGames(b.page);const held=[];Object.keys(ag.map||{}).forEach(id=>(ag.map[id]||[]).forEach(g=>{if(/\[Result\s+"\*"\]/.test(g.pgn||'')||/Stranger99|OtherPerson/i.test(JSON.stringify(g)))held.push(id);}));
        L.say(ag.from!=='none'&&held.length===0&&r1.starInStore.length===0&&gsKeys(r1.gs).every(k=>HELD_KEY.test(k))&&r1.mm===before.mm&&r1.mb===before.mb,tag+' TC-R247e TC-R261 and nothing of it, or of his own games B and C reviewed before it, is kept: no held game is in progress or names its players, no stored key carries them (but the player-country cache, which names a player and no game), and the review tally, the mistakes drill and the brilliant moves are as they were',{heldInProgress:held,keys:r1.starInStore,from:ag.from,gsBefore:gsKeys(before.gs),gsAfter:gsKeys(r1.gs),mmSame:r1.mm===before.mm,mbSame:r1.mb===before.mb,mmLen:[before.mm.length,r1.mm.length],mbLen:[before.mb.length,r1.mb.length]});
        const ll1=await liveLine(b);
        L.say(liveLineOk(ll1),tag+' TC-R247j THE SUMMARY\'S IN-PROGRESS WORDS ARE NEVER BROKEN: "'+(ll1&&ll1.moves?ll1.moves.t:'?')+'" sits on one line and "'+(ll1&&ll1.at?ll1.at.t:'?')+'" on one line, neither cut',ll1);
        // ── f: it grows, with no tap ──
        const w2=await until(b,r=>r.plies===8&&/\b4 moves so far/.test(r.sumText),80000);const r2=w2.r;
        L.say(w2.ok&&r2.summary,tag+' TC-R247f THE REVIEW GROWS: with no tap, '+Math.round(w2.ms/1000)+'s after the fixture gained a move by each side the open summary reads 8 moves and the review holds 8 graded plies',{plies:r2.plies,sum:r2.sumText.slice(0,160),waitedMs:w2.ms});
        if(w2.ok){const ll2=await liveLine(b);
          L.say(liveLineOk(ll2)&&!!ll1&&ll1.h!=null&&ll2.h===ll1.h,tag+' TC-R247j and as it grows to 8 moves the words stay whole and their block keeps its height ('+(ll1&&ll1.h)+' then '+(ll2&&ll2.h)+'px)',{before:ll1,after:ll2});}
        if(full&&w2.ok){
          /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19) */ /* the sheet stays up as the review grows and follows the last move */
          let onMoves=false,toEnd=null,gs176=null;try{await R.startReview(b);await R.goPly(b,99);gs176=await gsOpen(R,b);onMoves=await R.inMoves(b);toEnd=(await read(b)).moveLine;}catch(e){L.note('start review: '+String(e).slice(0,160));}
          L.say(gs176!==false,tag+' TC-R247f PRECONDITION the grade sheet holding the move line is open where q19 C draws it there ('+gs176+')',{gs176});
          const bd0=await boardRect(b);const st0=await stripCount(b);
          S.plies=10;
          const w3=await until(b,r=>r.plies===10,80000);await b.settle(1200);const bd1=await boardRect(b);const st1=await stripCount(b);const r3=await read(b);
          L.say(onMoves&&/Nf6/.test(toEnd||'')&&w3.ok&&(await R.inMoves(b))&&/Nf6/.test(st0||'')&&!/Be7/.test(st0||'')&&/O-O/.test(st1||'')&&/Be7/.test(st1||'')&&/Be7/.test(r3.moveLine||''),tag+' TC-R247f and on the move screen, at the last move ('+toEnd+'), the next growth arrives with no tap: the move strip gains 5.O-O Be7, the screen stays on the moves and follows to the new last move ('+r3.moveLine+')',{onMoves,ok:w3.ok,before:st0,after:st1});
          L.say(!!bd0&&!!bd1&&bd0.w>200&&Math.abs(bd0.l-bd1.l)<=0.5&&Math.abs(bd0.t-bd1.t)<=0.5&&Math.abs(bd0.w-bd1.w)<=0.5&&Math.abs(bd0.h-bd1.h)<=0.5,tag+' TC-R247f and the board did not move or change size as the review grew',{before:bd0,after:bd1});
        }
        // ── g: polite ──
        const fr=inProg(S,'gatefriend').map(h=>h.t),me=inProg(S,'gateme').map(h=>h.t);const gaps=[];for(const a of [fr,me])for(let i=1;i<a.length;i++)gaps.push(Math.round((a[i]-a[i-1])/1000));
        L.say(fr.length>=2&&gaps.length>=1&&gaps.every(g=>g>=30)&&toMove(S)===0&&pages(S)===0,tag+' TC-R247g POLITE: '+fr.length+' requests about the open game\'s account, never two about one account within 30 s (gaps '+gaps.join(', ')+' s), none to /games/to-move and none to a chess.com page',{gaps,toMove:toMove(S),pages:S.hits.filter(h=>!/^https:\/\/api\.chess\.com\/pub\//.test(h.u)).map(h=>h.u).slice(0,3)});
        if(full){
          try{const bk=b.page.locator('[data-ct="rev-back"]');if(await bk.count()){await bk.first().click();await b.settle(700);}await b.tapText(/Back to games/);}catch(e){try{await b.page.locator('[aria-label="Back to games"]').first().click();}catch(e2){L.note('back: '+String(e2).slice(0,120));}}
          await b.settle(4000);const rb=await read(b);const n0=inProg(S).length;await b.settle(50000);const n1=inProg(S).length;
          L.say(!rb.summary&&rb.games>=2&&n1===n0,tag+' TC-R247g and once the review is closed nothing more is asked: back on the games list, no request about a game in progress in the next 50 s ('+n0+' before, '+n1+' after)',{summary:rb.summary,games:rb.games});
        }
      }
    }
    L.say(b.errs.length===0,tag+' TC-R247h zero app errors',b.errs.slice(0,3));
    await b.close();
    });
  }
  if(!process.env.CT_G176_GEO||process.env.CT_G176_GEO.split(',').includes('kunal761'))ST.play('k recorded',blockK);
  if(!process.env.CT_G176_GEO||process.env.CT_G176_GEO.split(',').includes('kunal761'))ST.play('n growing',blockN);   /* batch 17 RV2 */
  if(!process.env.CT_G176_GEO||process.env.CT_G176_GEO.split(',').includes('kunal761'))ST.play('o finished',blockO);   /* batch 17 RV37 */
  // ── m [#554, decisions/games-in-progress-get-a-deep-review-choice-2026-11-27; jobs/games-in-progress-the-quick-and-deep-review-choice-2026-12-01]:
  // every card under Games in progress carries the finished cards' depth button; picking Deep on his own game C opens its review at Deep.
  if(!process.env.CT_G176_GEO||process.env.CT_G176_GEO.split(',').includes('kunal761'))ST.play('m depth',async()=>{const tag='kunal761';
    const S={hits:[],plies:6};const b=await L.launch({geo:'kunal761',name:'liverev-depth',store:{...STORE,ct_live_review:'1'}});await stub(b,S);await b.open();await b.tile('Review');
    const w0=await until(b,r=>!!(r.A&&r.B&&r.C),20000);
    const deps=w0.ok?await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="live-row"]')].map(r=>{const d=r.querySelector('[data-ct="live-depth"]');const f=d&&d.querySelector('[data-ct="live-depth-face"]');const q=f&&f.getBoundingClientRect();const t=d&&d.getBoundingClientRect();return {own:r.dataset.own,face:f?f.textContent:'',fw:q?q.width:0,th:t?t.height:0};})):[];
    L.say(w0.ok&&deps.length===3&&deps.every(d=>/^Quick/.test(d.face)&&d.th>=44-0.6),tag+' TC-R247m every game in progress carries the depth button, Quick by default, its tap box 44 tall ('+deps.map(d=>d.face+' '+Math.round(d.th)).join(', ')+')',{deps});
    let picked=false,menu=[];try{const row=b.page.locator('[data-ct="live-row"]',{hasText:/GateMe vs OtherPerson/}).first();await row.scrollIntoViewIfNeeded();await row.locator('[data-ct="live-depth"]').click({timeout:5000});await b.settle(500);
      menu=await b.page.evaluate(()=>[...document.querySelectorAll('[role="menuitem"],[role="menuitemradio"]')].map(e=>(e.innerText||'').replace(/\s+/g,' ').trim()).filter(Boolean));
      await b.page.locator('[role="menuitem"],[role="menuitemradio"]',{hasText:/^Deep\b/}).first().click({timeout:5000});picked=true;}catch(e){L.note(tag+' m: '+String(e).replace(/\s+/g,' ').slice(0,200));}
    L.say(picked&&menu.length>=4,tag+' TC-R247m its menu offers the levels finished games get ('+menu.map(x=>x.split(' ')[0]).join(', ')+') and Deep was picked',{menu});
    const wk=await openSum(b,r=>r.plies!=null,200000);const lv=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{level:r.engine.level,depth:r.engine.depth,live:!!(r.meta&&r.meta.live)}:null;});
    L.say(wk.ok&&!!lv&&lv.level===1&&lv.depth===18&&lv.live&&/In progress/.test(wk.r.sumText),tag+' TC-R247m the game in progress opens its review at Deep (level '+(lv&&lv.level)+', depth '+(lv&&lv.depth)+', in progress)',{lv,sum:wk.r.sumText&&wk.r.sumText.slice(0,120)});
    L.say(b.errs.length===0,tag+' TC-R247m zero app errors',b.errs.slice(0,3));
    await b.close();});
  await ST.all();
},'176-review-game-in-progress');
// SELECTOR-OPENED: live-section reading=presence the layout line (TC-R247h) needs the section's own box, so a missing hook reads null and reds; the two absence lines (a, b) also read the page's words and the route's request count, which no hook feeds
// SELECTOR-OPENED: live-depth reading=presence B6 batch 17: TC-R247m needs the depth button read through this hook on every game in progress, 44 tall; it is also tapped
// SELECTOR-OPENED: live-depth-face reading=presence B6 batch 17: TC-R247m needs Quick read through this hook on every game in progress
// CONTROL-RECORD: 29b18c1f 2026-12-15 total=77 red=2 scope=trial:205fb84a5923 how=batch 17 RV37, THE SUBJECT REMOVED: the whole gate on the tree before the change (8c5aecbc's chess.jsx built as a trial): both TC-R247o in-progress lines red, at kunal761 and se - A opens on its summary and the board after Back shows position 0 of 0..6, not the last; every other line green, block o's finished-game lines included (they hold before and after). Fix trial 8af35ee4d384: 77/0
// CONTROL-RECORD: 29b18c1f 2026-12-15 total=3 red=2 scope=env:CT_G176_RV37=only how=batch 17 RV37, block o on trial 50e5af1cb42d (every review opens at its last move: _liveLast=true) - the finished game opens on the move screen (summary false) and shows 30 pieces, not move 1: both finished-game lines red; zero app errors green
