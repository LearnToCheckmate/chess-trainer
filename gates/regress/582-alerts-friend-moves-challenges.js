'use strict';
// GEOMETRY [ON6, batch 18 B19]: the Alerts page and the menu's account card are read at his phone (kunal761, 375x761 with insets, R19) and at the small phone (se, 320x568), where
// the two buttons of the card and the rows' two lines have the least room. What a tap on an alert opens, the open screen's word and what a challenge carries do not depend on the
// screen, so those run at kunal761. The function, the worker and the rules are read in plain Node: no screen.
// THE ENGINE BRANCH: no line here asks an engine for anything (Home, the menu, the Alerts page, Friends, an online game and a Pass and Play game); no launch names ct_pool.
// gates/regress/582-alerts-friend-moves-challenges.js - ALERTS WHEN A FRIEND MOVES, CHALLENGES YOU OR SENDS A REQUEST. TC-ON6-01..26.
//
// WHY [ON6, #557 batch 18; jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23; his answer A to question 279 on the Desk, 3:43pm ET Wed 23 Dec 2026, with its picture]:
// the app is silent when it is closed. An Alerts page opens from the menu with one switch for each kind, all off; the phone is asked for its permission only when he turns one on;
// "Your move" comes for a friend's move in a game over days, "<name> challenges you" for a game made for him, and one for a friend request; never to the mover, never for a live
// game, never for a screen that is open in front of him; at most one a game waits on a phone; a tap opens that game or that request; a switch turned off, a sign-out and a deleted
// account each end them; and the page is hidden behind a flag until he has deployed the functions. NOT LIVE: chess.jsx ALERTS_DEFAULT is false and functions/index.js ALERTS is 'off'.
//
// HOW, AND ITS LIMIT. NOTHING REAL IS ASKED: no push service, no Firebase project, no key.
//  fn     functions/alerts.js (who is sent what, and its words) over a store kept in memory - the function's own code, with stand-ins for Firestore and for the push service.
//         functions/index.js is loaded with a stand-in SDK, as gates 126, 348 and 356 load it.
//  sw     sw.js run in a vm with a stand-in registration, clients and caches: what a push shows and what a tap opens.
//  rules  firestore.rules read as text.
//  kunal761, se   the REAL bridge (index.html's own script) and the app, against gates/drive/alerts-cloud.js: a Firestore in the page with real transactions that applies the rules
//         of the two places the alerts write, a messaging module that hands out this phone's push address, and a Notification that counts how often it was asked and whether that
//         was inside the tap. index.html is served with a stand-in Web Push key (KEY below; the repository's is empty until he makes one), except where a line says "no key".
//         A line reads WHAT IS ON SCREEN (found by its words) and WHAT REACHED THE STORE, never a hook this build added.
// WHAT IT DOES NOT PROVE: that FCM delivers, that an iPhone shows the alert, that Firestore evaluates firestore.rules as modelled (rules-test/firestore.rules.test.js has the
// emulator cases, written and NOT RUN in the build sandbox - no emulator here), or that the deployed triggers fire. Those are his two phones, after his deploy.
//
// THE LINES (each starts with its part: fn, sw, rules, or the geometry)
//  TC-ON6-01  a friend's move in a game over days sends ONE alert to EACH of the other player's phones, "Your move" with the move and the days left; none to the mover.
//  TC-ON6-02  none for a live game, a game with no clock, a write that adds no move, or a game still waiting; a live game's move is answered before anything is read.
//  TC-ON6-03  none when the kind is off: a phone is sent a kind only by its own switch.
//  TC-ON6-04  nothing for a screen that is open in front of him; a screen that was closed without saying so costs one wait and the alert is still sent.
//  TC-ON6-05  the move that ends the game says Game over, never Your move.
//  TC-ON6-06  a challenge tells the friend the game was made for, with the clock and his colour; only between friends; none with the kind off.
//  TC-ON6-07  a friend request tells the player it is addressed to; none with the kind off; a name is put on a lock screen as one cut line.
//  [27 to 30: batch 18 B44, the final read's AO-16, WHOSE WORDS STAND ON A LOCK SCREEN]
//  TC-ON6-27  (must not) a game made with him by somebody he does not know tells him nothing; "Your move" comes from friends, and in a game his own app has listed ("Your opponent").
//  TC-ON6-28  (must not) nothing from a player he has blocked or who has blocked him.
//  TC-ON6-29  (must not) no sentence written as a move, a name or a clock's label; every move the app can write is printed.
//  TC-ON6-30  (must not) a friend request says the sender's @username, never the name in the request.
//  TC-ON6-31  the same through functions/index.js itself: a friendship under its name and an older one under another, his own list of games, blocks both ways, the username claimed last.
//  TC-ON6-08  the daily caps hold; with the parameter off nothing is read, counted or sent.
//  TC-ON6-09  a phone the push service refuses is taken off every list of the account.
//  TC-ON6-10  functions/index.js exports alertGame (games/{code}) and alertRequest (friendReqs/{id}); ALERTS defaults to 'off', and off returns before touching the cloud.
//  TC-ON6-11  the worker shows an alert with its words under its game's tag, a newer one of the same game takes the older one's place, and EVERY push shows something.
//  TC-ON6-12  an alert for an account that is not signed in on this phone is not shown; with nobody signed in the phone takes itself off the push service.
//  TC-ON6-13  a tap opens ./?g=<code> or ./?friends=1 when the app is closed, and tells an open app and brings it to the front; the review's notification is as it was.
//  TC-ON6-14  the rules: pushTokens/{uid} is its owner's alone, in the alerts' shape; games/{code}/call/here_<uid> is its owner's alone.
//  TC-ON6-15  FLAG OFF: no Alerts in the menu, the account card as it was, no page, and a worker's message opens nothing.
//  TC-ON6-16  FLAG ON: Alerts sits beside Sign out and the menu is no taller; the page is his picture's - the title, a row for each kind with its two lines, every switch off,
//             the line under them - and opening it asks the phone nothing and writes nothing.
//  TC-ON6-17  the page fits and reads at both sizes: nothing past the screen, no text cut, none under 12 points, rows 44 or taller, contrast at or over its line.
//  TC-ON6-18  turning one on asks the phone ONCE, inside the tap, and puts this phone under that kind only, in one transaction, in the rules' shape; a second kind asks nothing more.
//  TC-ON6-19  another phone of the same account keeps its own switches through all of it.
//  TC-ON6-20  a switch turned off takes this phone out of that kind, and of nothing else.
//  TC-ON6-21  refused by the phone, a browser tab on an iPhone, and no key: the switch stays off, one line says why, nothing is written (and with no key the phone is not asked).
//  TC-ON6-22  a sign-out takes this phone out of every list, tells the push service to forget it and tells the worker nobody is signed in; deleting the account deletes the document.
//  TC-ON6-23  a tap from closed: ?g=<code> opens that game on the board, ?friends=1 opens Friends with the request.
//  TC-ON6-24  a tap with the app open opens the game from Home and from a game in hand (Pass and Play), which is kept; a live game whose clock is running is not left.
//  TC-ON6-25  the open screen's word: a game over days in front says how many moves it shows, says so again when a move arrives, and takes it back on leaving; a live game says
//             nothing; with the flag off nothing is said.
//  TC-ON6-26  a challenge from Friends names its friend (flag on); with the flag off the game carries no such field.
// ENV: CT_G582_ONLY=fn,x,sw,rules,page,tap runs some parts - a subset, never a push gate. CT_FUNCTIONS=<dir> reads the functions from there, CT_SW=<file> the worker, CT_RULES=<file>
// the rules, CT_INDEX=<file> the page (controls). CT_G582_SHOT=<path prefix> takes the page's pictures and stops.
// THE CONTROLS SO FAR are of the three parts that run in plain Node, each a copy of one file with one thing broken, run on 23 Dec 2026 (ET) on the working tree that became this
// commit, 89044ec0, the first that has this gate (HEAD then: 1ac9c3d9, which the lines named until B17 put them right: a line names a commit that has the test it is about). The md5 in each is the broken file's. THE BROWSER PARTS (page, tap) HAVE NO CONTROL RECORD YET: their controls are the pairs breaks
// (gates/pairs/jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23.json), run by the grading machine on the merged tree.
// CONTROL-RECORD: 89044ec0 2026-12-23 total=32 red=4 scope=env:CT_G582_ONLY=fn how=ON6, CT_FUNCTIONS a copy of functions/ whose alerts.js (3aba378dca16) sends a kind to EVERY phone of the account (the account's `tokens` list instead of the kind's own): TC-ON6-03 both 'kind off' lines red (2 sent; both phones), TC-ON6-06 and TC-ON6-07 'none with the kind off' red
// CONTROL-RECORD: 89044ec0 2026-12-23 total=32 red=16 scope=env:CT_G582_ONLY=fn how=ON6, alerts.js (3b3792ddc4d6) tells the MOVER instead of the other player: all five TC-ON6-01 lines red (1 sent, to TOK-SAM; 'Kunal played 14...Nf6'), and with them TC-ON6-03, the four TC-ON6-04, both TC-ON6-05, TC-ON6-07's first-name line, two of TC-ON6-08 and TC-ON6-09
// CONTROL-RECORD: 89044ec0 2026-12-23 total=32 red=2 scope=env:CT_G582_ONLY=fn how=ON6, alerts.js (4b30f4ac5b34) alerts for a live game too (the 'game over days' test removed): both TC-ON6-02 lines red (a live game: 2 sent; 5 reads before the answer)
// CONTROL-RECORD: 89044ec0 2026-12-23 total=32 red=3 scope=env:CT_G582_ONLY=fn how=ON6, alerts.js (89b780804111) never asks whether his screen is open: three TC-ON6-04 lines red (2 sent for a screen that shows the move; no wait); the fourth, the mover's open screen, stays green as it should
// CONTROL-RECORD: 89044ec0 2026-12-23 total=32 red=1 scope=env:CT_G582_ONLY=fn how=ON6, alerts.js (47fc421c1758) with no daily cap for an account: TC-ON6-08 'at most 60 a day' red (61 of 61 sent)
// CONTROL-RECORD: 89044ec0 2026-12-23 total=32 red=1 scope=env:CT_G582_ONLY=fn how=ON6, alerts.js (d73762d17885) lets anyone challenge (the friendship is not asked): TC-ON6-06 'only between friends' red (2 sent)
// CONTROL-RECORD: 89044ec0 2026-12-23 total=13 red=1 scope=env:CT_G582_ONLY=sw how=ON6, CT_SW a copy of sw.js (d342cb6f92db) that shows nothing for a push it does not know (as the worker before ON6 did): TC-ON6-11 'EVERY push shows something' red (0 shown of 4)
// CONTROL-RECORD: 89044ec0 2026-12-23 total=13 red=2 scope=env:CT_G582_ONLY=sw how=ON6, sw.js (5c1db5392e72) does not close the alert still waiting for the game: TC-ON6-11 'takes the older one's place' red (2 waiting) and 'each wait beside it' red (g-DAYS3 twice)
// CONTROL-RECORD: 89044ec0 2026-12-23 total=13 red=2 scope=env:CT_G582_ONLY=sw how=ON6, sw.js (bdb38a0de9be) never asks who is signed in on the phone: both TC-ON6-12 'not shown' lines red ("Your move" shown to a signed-out phone and under another account, 0 unsubscribe)
// CONTROL-RECORD: 89044ec0 2026-12-23 total=13 red=1 scope=env:CT_G582_ONLY=sw how=ON6, sw.js (e4eec0525d32) opens the app's front page for every alert: TC-ON6-13 'with the app closed' red (./, ./, ./)
// CONTROL-RECORD: 89044ec0 2026-12-23 total=3 red=1 scope=env:CT_G582_ONLY=rules how=ON6, CT_RULES a copy of firestore.rules (330efd5151a8) whose pushTokens create/update lost 'me() == uid' (any signed-in player writes another's): TC-ON6-14 'its signed-in owner only' red; with the keys opened to anything (96a0dfefb0ed) the 'holds only' line red alone; with mine() taken off the call folder's create/update (761470636c70) the 'here_<uid>' line red alone
// CONTROL-RECORD: b1730bd4 2026-12-25 total=38 red=3 scope=env:CT_G582_ONLY=fn,x how=#557 (batch 18, B44), in node: THE PAIRS BREAK on6-a-strangers-game-tells-him: whoever makes a game with him reaches his phone - red: TC-ON6-06, TC-ON6-27, TC-ON6-31; the tree itself 38 of 38
// CONTROL-RECORD: b1730bd4 2026-12-25 total=38 red=2 scope=env:CT_G582_ONLY=fn,x how=#557 (batch 18, B44), in node: THE PAIRS BREAK on6-a-blocked-player-reaches-him: the block is not asked before an alert - red: TC-ON6-28, TC-ON6-31; the tree itself 38 of 38
// CONTROL-RECORD: b1730bd4 2026-12-25 total=38 red=1 scope=env:CT_G582_ONLY=fn,x how=#557 (batch 18, B44), in node: THE PAIRS BREAK on6-any-text-is-a-move: the last text of the move list is printed as it stands - red: TC-ON6-29; the tree itself 38 of 38
// CONTROL-RECORD: b1730bd4 2026-12-25 total=38 red=4 scope=env:CT_G582_ONLY=fn,x how=#557 (batch 18, B44), in node: THE PAIRS BREAK on6-the-request-says-its-own-name: the alert says the name that the sender's client wrote into the request - red: TC-ON6-07, TC-ON6-30, TC-ON6-31; the tree itself 38 of 38
// CONTROL-RECORD: c77f21c3 2026-12-26 total=38 red=19 scope=env:CT_G582_ONLY=fn how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23.json, break the-mover-is-told: functions/alerts.js takes the player who just moved for the one to tell, so the mover's own phone gets "Your move" with the other player's name in it and the player whose move it is hears nothing - red: TC-ON6-01, TC-ON6-03, TC-ON6-04, TC-ON6-05, TC-ON6-07, TC-ON6-27, TC-ON6-29, TC-ON6-31, TC-ON6-08, TC-ON6-09; the code as it stands 38 of 38 in the same scope
const L=require('../lib');
const fs=require('fs'),path=require('path'),vm=require('vm'),Module=require('module');
const AC=require('../drive/alerts-cloud');
const {COMP,LOW}=require('../contrast');
const ONLY=(process.env.CT_G582_ONLY||'').split(',').filter(Boolean);const on=k=>!ONLY.length||ONLY.includes(k);
const FN=process.env.CT_FUNCTIONS||path.join(L.ROOT,'functions'),SW=process.env.CT_SW||path.join(L.ROOT,'sw.js'),RULES=process.env.CT_RULES||path.join(L.ROOT,'firestore.rules'),IDX=process.env.CT_INDEX||path.join(L.ROOT,'index.html');
const KEY='GATE-582-STAND-IN-KEY';   // not a key: the words a stand-in messaging module is handed where his Web Push key will stand
const ME='Gt7RzKw3NqXb5LmVc9YhJs2DfPa8',SAM='Xk29fLmQ0aTzR7vBn3uYw8cHd1Ep',ALEX='Qw7ErTy1UiOp2AsDf3GhJk4LzXc5';
const THIS='TOK-THIS-PHONE',OTHER='TOK-HIS-OTHER-PHONE';
const J=JSON.stringify;

// ════════ fn: functions/alerts.js over a store in memory ════════
const mkStore=(o)=>{o=o||{};const S={docs:JSON.parse(J(o.docs||{})),sent:[],dropped:[],lim:new Map(),seen:Object.assign({},o.seen),dead:o.dead||[],reads:0,waits:[],onWait:o.onWait||null};
  S.tokens=async(uid)=>{S.reads++;return S.docs[uid]||null;};
  S.send=async(tokens,m)=>{S.reads++;const dead=[];for(const t of tokens){if(S.dead.includes(t))dead.push(t);else S.sent.push({to:t,title:m.title,body:m.body,data:m.data,tag:m.tag,ttl:m.ttl});}return dead;};
  S.drop=async(uid,dead)=>{S.dropped.push({uid,dead});const d=S.docs[uid];if(d)for(const k of Object.keys(d))if(Array.isArray(d[k]))d[k]=d[k].filter(t=>!dead.includes(t));};
  S.underLimit=async(key,max)=>{S.reads++;const n=S.lim.get(key)||0;if(n>=max)return false;S.lim.set(key,n+1);return true;};
  S.here=async(code,uid)=>{S.reads++;const v=S.seen[code+'/'+uid];return v==null?null:{n:v};};
  // RE-KEYED batch 18 B44 (the final read's AO-16): the friendship's own name for him in place of a yes; who has blocked whom; the games an account's own app has listed; the @usernames
  const NAMES=Object.assign({[ME]:'Kunal Board',[SAM]:'Sam Carter',[ALEX]:'Alex'},o.names);S.pals=o.pals||[[SAM,ME]];
  S.friend=async(a,b)=>{S.reads++;return S.pals.some(p=>p.includes(a)&&p.includes(b))?{name:NAMES[a]}:null;};
  S.blocked=async(a,b)=>{S.reads++;return (o.blocks||[]).some(p=>(p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a));};
  S.holds=async(uid,code)=>{S.reads++;return ((o.lists||{})[uid]||[]).includes(code);};
  S.username=async(uid)=>{S.reads++;return uid in (o.handles||{})?o.handles[uid]:{[SAM]:'sam_carter',[ME]:'kunal_board'}[uid]||null;};
  S.wait=async(ms)=>{S.waits.push(ms);if(S.onWait)S.onWait(S);};return S;};
const DAYS=(n)=>({label:n+' days / move',kind:'corr',days:n});
const game=(o)=>Object.assign({code:'DAYS3',status:'active',moves:[],result:null,chat:[],tc:DAYS(3),w:{uid:ME,name:'Kunal Board'},b:{uid:SAM,name:'Sam Carter'},createdAt:1,updatedAt:1,moveAt:1},o);
const M27=['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','d6','c3','O-O','h3','Nb8','d4','Nbd7','c4','c6','cxb5','axb5','Nc3','Bb7','Bg5'];   // 27 plies: Black to make move 14
const TOK2={[ME]:{tokens:[THIS,OTHER],move:[THIS,OTHER],ask:[THIS,OTHER]},[SAM]:{tokens:['TOK-SAM'],move:['TOK-SAM'],ask:['TOK-SAM']}};
async function fnPart(){const T='fn ';let AL=null;try{AL=require(path.join(FN,'alerts.js'));}catch(e){L.note('functions/alerts.js did not load: '+e.message);}
  L.say(!!AL&&typeof AL.onGame==='function'&&typeof AL.onRequest==='function',T+'PRECONDITION functions/alerts.js loads and offers onGame and onRequest ('+path.relative(L.ROOT,FN)+')');if(!AL)return;
  const run=async(S,before,after,sw)=>AL.onGame(S,(after||before).code,before,after,sw===undefined?'on':sw,S.wait);
  const b27=game({moves:M27}),a28=game({moves:M27.concat('Nf6')});
  // 01
  {const S=mkStore({docs:TOK2});const r=await run(S,b27,a28);const mine=S.sent.filter(x=>x.to===THIS||x.to===OTHER);
    L.say(S.sent.length===2&&mine.length===2&&new Set(mine.map(x=>x.to)).size===2&&r.sent===2,T+'TC-ON6-01 a friend\'s move in a game over days sends one alert to each of the other player\'s two phones ('+S.sent.length+' sent, to '+S.sent.map(x=>x.to).join(' and ')+')',S.sent.map(x=>x.to));
    const m=S.sent[0]||{};L.say(m.title==='Your move'&&m.body==='Sam played 14...Nf6. You have 3 days left.',T+'TC-ON6-01 it says "Your move" and "Sam played 14...Nf6. You have 3 days left." ("'+m.title+'" / "'+m.body+'")');
    L.say(!!m.data&&m.data.kind==='move'&&m.data.code==='DAYS3'&&m.data.to===ME&&m.tag==='g-DAYS3'&&m.ttl===3*86400,T+'TC-ON6-01 it carries the game, who it is for and the game\'s tag, and is given up after the move\'s own three days',{data:m.data,tag:m.tag,ttl:m.ttl});
    L.say(!S.sent.some(x=>x.to==='TOK-SAM'),T+'TC-ON6-01 none to the mover, whose own phone has the kind on ('+S.sent.filter(x=>x.to==='TOK-SAM').length+' to Sam)');
    const S2=mkStore({docs:TOK2});await run(S2,a28,game({moves:M27.concat('Nf6','Bh4'),tc:DAYS(1)}));const m2=S2.sent[0]||{};
    L.say(S2.sent.length===1&&m2.to==='TOK-SAM'&&m2.body==='Kunal played 15.Bh4. You have 1 day left.'&&m2.data.to===SAM,T+'TC-ON6-01 the other way round, White\'s fifteenth move in a one-day game tells Black: "'+m2.body+'" to '+m2.to);}
  // 02
  {const none=async(name,before,after)=>{const S=mkStore({docs:TOK2});const r=await run(S,before,after);return {name,sent:S.sent.length,why:r.why,reads:S.reads};};
    const live={label:'5 min',init:300,inc:0};
    const rs=[await none('a live game',game({moves:M27,tc:live,clk:{w:1,b:1}}),game({moves:M27.concat('Nf6'),tc:live,clk:{w:1,b:1}})),await none('a game with no clock',game({moves:M27,tc:null}),game({moves:M27.concat('Nf6'),tc:null})),
      await none('a chat line',a28,game({moves:M27.concat('Nf6'),chat:[{uid:SAM,text:'hi'}]})),await none('a draw offer',a28,game({moves:M27.concat('Nf6'),drawBy:'b'})),await none('a game still waiting',game({status:'waiting',moves:[]}),game({status:'waiting',moves:['e4']})),
      await none('a rematch that clears the moves',a28,game({moves:[]})),await none('a game that was deleted',a28,null)];
    L.say(rs.length===7&&rs.every(x=>x.sent===0),T+'TC-ON6-02 none for a live game, a game with no clock, a chat line, a draw offer, a waiting game, a rematch or a deleted game ('+rs.map(x=>x.name+': '+x.sent+' '+x.why).join('; ')+')',rs);
    L.say(rs[0].why==='live'&&rs[0].reads===0,T+'TC-ON6-02 a live game\'s move is answered before anything is read ('+rs[0].reads+' reads)');}
  // 03
  {const S=mkStore({docs:{[ME]:{tokens:[THIS,OTHER],move:[],ask:[THIS,OTHER]}}});const r=await run(S,b27,a28);
    L.say(S.sent.length===0&&r.why==='off',T+'TC-ON6-03 none when "A friend has moved" is off on every phone, though the other kind is on ('+S.sent.length+' sent, '+r.why+')');
    const S2=mkStore({docs:{[ME]:{tokens:[THIS,OTHER],move:[OTHER],ask:[]}}});await run(S2,b27,a28);
    L.say(S2.sent.length===1&&S2.sent[0].to===OTHER,T+'TC-ON6-03 with the kind on at one phone and off at the other, only the one that has it on is sent ('+S2.sent.map(x=>x.to).join(',')+')');
    const S3=mkStore({docs:{}});await run(S3,b27,a28);L.say(S3.sent.length===0,T+'TC-ON6-03 none to an account that never turned anything on ('+S3.sent.length+')');}
  // 04
  {const S=mkStore({docs:TOK2,seen:{['DAYS3/'+ME]:28}});const r=await run(S,b27,a28);
    L.say(S.sent.length===0&&r.why==='seen'&&S.waits.length===0,T+'TC-ON6-04 nothing for a screen that is open in front of him and already shows the move ('+S.sent.length+' sent, '+r.why+', '+S.waits.length+' waits)');
    const S2=mkStore({docs:TOK2,seen:{['DAYS3/'+ME]:27},onWait:(s)=>{s.seen['DAYS3/'+ME]=28;}});const r2=await run(S2,b27,a28);
    L.say(S2.sent.length===0&&r2.why==='seen'&&S2.waits.length===1&&S2.waits[0]===AL.SEEN_WAIT_MS,T+'TC-ON6-04 an open screen that shows it within the wait gets nothing ('+S2.sent.length+' sent, one wait of '+S2.waits[0]+' ms)');
    const S3=mkStore({docs:TOK2,seen:{['DAYS3/'+ME]:27}});const r3=await run(S3,b27,a28);
    L.say(S3.sent.length===2&&S3.waits.length===1&&r3.sent===2,T+'TC-ON6-04 a screen that was closed without saying so costs one wait and the alert is still sent ('+S3.sent.length+' sent after '+S3.waits.length+' wait)');
    const S4=mkStore({docs:TOK2,seen:{['DAYS3/'+SAM]:99}});await run(S4,b27,a28);
    L.say(S4.sent.length===2&&S4.waits.length===0,T+'TC-ON6-04 the MOVER\'s open screen silences nothing: the other player is sent at once ('+S4.sent.length+' sent, '+S4.waits.length+' waits)');}
  // 05
  {const S=mkStore({docs:TOK2});await run(S,b27,game({moves:M27.concat('Qh4#'),result:'0-1',status:'over',endBy:'mate'}));const m=S.sent[0]||{};
    L.say(S.sent.length===2&&m.title==='Game over'&&m.body==='Sam played 14...Qh4#. Checkmate.',T+'TC-ON6-05 the move that ends the game says "Game over" and "Sam played 14...Qh4#. Checkmate." ("'+m.title+'" / "'+m.body+'")');
    const S2=mkStore({docs:TOK2});await run(S2,b27,game({moves:M27.concat('Kh8'),result:'1/2-1/2',status:'over',endBy:'stalemate'}));const m2=S2.sent[0]||{};
    L.say(m2.title==='Game over'&&m2.body==='Sam played 14...Kh8. The game is a draw.'&&!S.sent.concat(S2.sent).some(x=>x.title==='Your move'),T+'TC-ON6-05 a move that draws says "'+m2.body+'", and neither says Your move');}
  // 06
  {const mk=(o)=>game(Object.assign({code:'ASK01',status:'waiting',moves:[],w:{uid:SAM,name:'Sam Carter'},b:undefined,invite:ME},o));const ask=async(g,o)=>{const S=mkStore(Object.assign({docs:TOK2,pals:[[SAM,ME]]},o));const r=await run(S,null,g);return {S,r,m:S.sent[0]||{}};};
    const a=await ask(mk());
    L.say(a.S.sent.length===2&&a.m.title==='Sam challenges you'&&a.m.body==='A game with 3 days a move. You play Black.'&&a.m.data.kind==='ask'&&a.m.data.code==='ASK01'&&a.m.tag==='g-ASK01',T+'TC-ON6-06 a game made for a friend tells that friend\'s phones: "'+a.m.title+'" / "'+a.m.body+'" ('+a.S.sent.length+' sent)',a.m);
    const b=await ask(mk({tc:{label:'3+1',init:180,inc:1},w:undefined,b:{uid:SAM,name:'Sam Carter'}}));const c=await ask(mk({tc:null}));
    L.say(b.m.body==='A 3+1 game. You play White.'&&c.m.body==='A game with no clock. You play Black.',T+'TC-ON6-06 the clock and his colour are the game\'s own ("'+b.m.body+'"; "'+c.m.body+'")');
    const d=await ask(mk(),{pals:[]}),e=await ask(mk(),{docs:{[ME]:{tokens:[THIS],move:[THIS],ask:[]}}}),f=await ask(mk({invite:SAM})),g=await ask(mk({invite:undefined})),S5=mkStore({docs:TOK2,pals:[[SAM,ME]]});
    await run(S5,mk({invite:undefined}),mk());
    L.say(d.S.sent.length===0&&d.r.why==='not-friends',T+'TC-ON6-06 only between friends: the same game from a player who is not his friend tells nobody ('+d.S.sent.length+' sent, '+d.r.why+')');
    L.say(e.S.sent.length===0&&f.S.sent.length===0&&g.S.sent.length===0&&S5.sent.length===0,T+'TC-ON6-06 none with the kind off, for a game made for oneself, for a game made for nobody, or for a name added to a game that already existed ('+[e,f,g].map(x=>x.S.sent.length).join(',')+','+S5.sent.length+')');}
  // 07
  {const req={from:SAM,fromName:'Sam Carter',to:ME,status:'pending',at:1};const S=mkStore({docs:TOK2});const r=await AL.onRequest(S,'R1',req,'on');const m=S.sent[0]||{};
    L.say(S.sent.length===2&&r.sent===2&&m.title==='@sam_carter sent you a friend request'/* RE-KEYED batch 18 B44 (AO-16): it was the name in the request, his own client's word */&&m.body==='Tap to accept or decline.'&&m.data.kind==='request'&&m.data.to===ME&&!S.sent.some(x=>x.to==='TOK-SAM'),T+'TC-ON6-07 a friend request tells the player it is addressed to: "'+m.title+'" / "'+m.body+'" ('+S.sent.length+' sent, none to the sender)',m);
    const S2=mkStore({docs:{[ME]:{tokens:[THIS],move:[THIS],ask:[]}}});await AL.onRequest(S2,'R1',req,'on');const S3=mkStore({docs:TOK2});await AL.onRequest(S3,'R1',Object.assign({},req,{to:SAM}),'on');
    L.say(S2.sent.length===0&&S3.sent.length===0,T+'TC-ON6-07 none with the kind off, and none for a request to oneself ('+S2.sent.length+','+S3.sent.length+')');
    const bad='Sam\nCarter\u2028 the   third of his name and of a very long line indeed, longer than any lock screen '+'x'.repeat(200);
    const S4=mkStore({docs:TOK2});await AL.onRequest(S4,'R1',Object.assign({},req,{fromName:bad}),'on');const S5=mkStore({docs:TOK2});await run(S5,b27,game({moves:M27.concat('Nf6'),b:{uid:SAM,name:bad}}));
    const t4=(S4.sent[0]||{}).title||'',b5=(S5.sent[0]||{}).body||'';
    const S6=mkStore({docs:TOK2,names:{[SAM]:bad}});await run(S6,b27,a28);const b6=(S6.sent[0]||{}).body||'',S7=mkStore({docs:TOK2,names:{[SAM]:'x'.repeat(200)}});await run(S7,b27,a28);const b7=(S7.sent[0]||{}).body||'';
    L.say(t4==='@sam_carter sent you a friend request'&&b5==='Sam played 14...Nf6. You have 3 days left.'&&b6===b5&&b7==='x'.repeat(24)+' played 14...Nf6. You have 3 days left.',T+'TC-ON6-07 what the sender\'s client writes as his name in the request ("'+t4+'") or in the game ("'+b5+'") is not used; a friend\'s own name is his first word, cut at 24 letters ("'+b7.slice(0,40)+'…")',{t4,b5,b6,b7});}
  // 27 to 30 [batch 18 B44, the final read's AO-16]: whose words stand on a lock screen
  {const words=(S)=>S.sent.map(m=>m.title+' / '+m.body),EVIL=(o)=>game(Object.assign({code:'EVIL1',moves:['you idiot!!!'],w:{uid:ALEX,name:'Sam'},b:{uid:ME,name:'x'}},o)),was=game({code:'EVIL1',moves:[],w:{uid:ALEX,name:'Sam'},b:{uid:ME,name:'x'}});
    const S=mkStore({docs:TOK2,pals:[]}),r=await run(S,was,EVIL()),S2=mkStore({docs:TOK2,pals:[],lists:{[ME]:['OTHER','DAYS3']}}),r2=await run(S2,b27,a28),S3=mkStore({docs:TOK2,pals:[],lists:{[ME]:['EVIL1']}}),r3=await run(S3,was,EVIL());
    L.say(S.sent.length===0&&r.why==='not-friends'&&r2.sent===2&&J(words(S2).slice(0,1))==='["Your move / Your opponent played 14...Nf6. You have 3 days left."]',T+'TC-ON6-27 (must not) a game somebody he does not know has made with him tells him nothing ('+S.sent.length+' sent, '+r.why+'); in one his own app has listed, against a player who is no friend, he is told, and the other\'s name is not ("'+(words(S2)[0]||'')+'")',{r,r2,s:words(S2)});
    const SB=mkStore({docs:TOK2,blocks:[[ME,SAM]],lists:{[ME]:['DAYS3']}}),rb=await run(SB,b27,a28),SC=mkStore({docs:TOK2,blocks:[[SAM,ME]],lists:{[ME]:['DAYS3']}}),rc=await run(SC,b27,a28),SD=mkStore({docs:TOK2,blocks:[[ME,SAM]]}),rd=await run(SD,null,game({code:'ASK01',status:'waiting',moves:[],w:{uid:SAM,name:'Sam'},b:undefined,invite:ME})),SE=mkStore({docs:TOK2,blocks:[[ME,SAM]]}),re=await AL.onRequest(SE,'R1',{from:SAM,fromName:'Sam',to:ME,status:'pending'},'on');
    L.say([rb,rc,rd,re].every(x=>x.sent===0&&x.why==='blocked')&&[SB,SC,SD,SE].every(x=>x.sent.length===0),T+'TC-ON6-28 (must not) nothing comes from a player he has blocked, or who has blocked him: a move in a game the two were in already, a challenge, a request ('+[rb,rc,rd,re].map(x=>x.why).join(', ')+')');
    const bodies=[];for(const m of ['you idiot!!!','I know where you live','Nf6 idiot','',5,{a:1},null,'O-O-O-O','Zf6']){const X=mkStore({docs:TOK2});await run(X,b27,game({moves:M27.concat([m])}));bodies.push((X.sent[0]||{}).body);}const lab=[];for(const tc of [{label:'you idiot',init:60,inc:0},{label:'10 min',init:600,inc:0},{init:60}]){const X=mkStore({docs:TOK2});await run(X,null,game({code:'ASK01',status:'waiting',moves:[],w:{uid:SAM,name:'you idiot'},b:undefined,invite:ME,tc}));lab.push((X.sent[0]||{}).title+' / '+(X.sent[0]||{}).body);}
    const X9=mkStore({docs:TOK2});await run(X9,b27,game({moves:M27.concat('Nf6'),tc:{kind:'corr',days:1e12,label:'x'}}));
    L.say(bodies.length===9&&bodies.every(x=>x==='Sam has moved. You have 3 days left.')&&words(S3)[0]==='Your move / Your opponent has moved. You have 3 days left.'&&J(lab)===J(['Sam challenges you / A game with a clock. You play Black.','Sam challenges you / A 10 min game. You play Black.','Sam challenges you / A game with a clock. You play Black.'])&&/ 99 days left/.test((X9.sent[0]||{}).body||''),T+'TC-ON6-29 (must not) a sentence written as a move, as a name in the game or as a clock\'s label does not stand on his lock screen: '+bodies.length+' kinds of it read "'+[...new Set(bodies)].join('" and "')+'"; "'+lab[0]+'"',{bodies,lab,s3:words(S3)});
    const t=[];for(const h of [null,'sam_rivers']){const X=mkStore({docs:TOK2,handles:{[SAM]:h}});await AL.onRequest(X,'R1',{from:SAM,fromName:'Your account is locked. Open chess-help.example to get it back',to:ME,status:'pending'},'on');t.push((X.sent[0]||{}).title);}
    L.say(J(t)==='["A player sent you a friend request","@sam_rivers sent you a friend request"]',T+'TC-ON6-30 (must not) nor does the name in a friend request: it says the sender\'s @username, or "A player" for one who has none ("'+t.join('", "')+'")',t);
    // every move the app can write has the form, here and in the rules
    const E=require('../engine-extract.js'),form=[AL.SAN,new RegExp('^(?:'+(/matches\('(\(O-O[^']+)'\)/.exec(fs.readFileSync(RULES,'utf8'))||['','(NOT THERE)'])[1]+')$')],seen=new Set(),bad=new Set();let rnd=7;const pick=(n)=>{rnd=(rnd*16807)%2147483647;return rnd%n;};
    for(const f of [null,'r3k2r/pPppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PpPBBPpP/R3K2R w KQkq - 0 1','2r1k1r1/1P3P2/8/Q1Q5/Q7/8/1p4p1/2R1K1R1 w - - 0 1','4k3/8/8/N3N3/8/N3N3/8/4K3 w - - 0 1'])for(let g=0;g<12;g++){let G=f?E.fromFEN(f):E.initGame();for(let i=0;i<60;i++){const mv=E.getLegal(G);if(!mv.length)break;for(const m of mv)seen.add(E.toSAN(G,m,E.applyMove(G.board,m)));G=E.makeMove(G,mv[pick(mv.length)]);}}
    for(const s of seen)if(!form.every(x=>x.test(s)))bad.add(s);const has=(re)=>[...seen].some(s=>re.test(s)),kinds=[/^O-O$/,/^O-O-O$/,/=Q[+#]?$/,/=N/,/^[a-h]x/,/^[QN][a-h][1-8]x?[a-h][1-8]/,/#$/,/\+$/].filter(has).length;
    L.say(seen.size>1500&&kinds===8&&bad.size===0,T+'TC-ON6-29 (must still) each of the '+seen.size+' moves the app\'s own notation writes over 48 games has that form, by the function and by the rules (castling, promotion, captures, two of a kind, check and mate among them: '+kinds+' of 8 kinds); not taken: '+([...bad].slice(0,6).join(' ')||'none'),[...bad].slice(0,20));}
  // 31: the same through functions/index.js itself, over documents in memory (gates/drive/server.js)
  {const SV=require('../drive/server'),mv={'users/uB':{games:['OWN01'],ctProgress:{}},'pushTokens/uB':{tokens:['TB'],move:['TB'],ask:['TB']}},g=(code,o)=>({before:{exists:true,data:()=>Object.assign({code,status:'active',moves:['e4'],tc:{kind:'corr',days:3},w:{uid:'uB',name:'B'},b:{uid:'uA',name:'you idiot'}},o)},after:{exists:true,data:()=>Object.assign({code,status:'active',moves:['e4','e5'],tc:{kind:'corr',days:3},w:{uid:'uB',name:'B'},b:{uid:'uA',name:'you idiot'}},o)}}),out=[];
    const F=(name)=>({users:['uA','uB'],names:{uA:name,uB:'B'},at:1,req:'x'});
    for(const [n,docs,code] of [['a friendship',{'friends/uA_uB':F('Robin Hood')},'G1'],['an older one, under a name of its own',{'friends/zz9':F('Robin'),'friends/zz8':{users:['uA','uC'],names:{uA:'No'}}},'G1'],['somebody else\'s document under that name',{'friends/uA_uB':{users:['uX','uB'],names:{}}},'G1'],['a stranger',{},'G1'],['a stranger, a game he has listed',{},'OWN01'],['a friend he has blocked',{'friends/uA_uB':F('Robin'),'blocks/uB_uA':{by:'uB',who:'uA'}},'G1'],['one who has blocked him',{'blocks/uA_uB':{by:'uA',who:'uB'}},'OWN01']]){
      const f=SV.load(FN,SV.memory(Object.assign(JSON.parse(J(mv)),docs)),{value:{ALERTS:'on'}});await f.run(()=>f.ex.alertGame.fn({params:{code},data:g(code)}));out.push([n,(f.pushed[0]||{}).body||'nothing',f.logs.length]);}
    const rq=[];for(const docs of [{'usernames/robin':{uid:'uA',at:2},'usernames/old_robin':{uid:'uA',at:1}},{}]){const f=SV.load(FN,SV.memory(Object.assign(JSON.parse(J(mv)),docs)),{value:{ALERTS:'on'}});await f.run(()=>f.ex.alertRequest.fn({params:{id:'r'},data:{before:{exists:false},after:{exists:true,data:()=>({from:'uA',fromName:'you idiot',to:'uB',status:'pending'})}}}));rq.push((f.pushed[0]||{}).title);}
    const played=(w)=>w+' played 1...e5. You have 3 days left.';
    L.say(J(out.map(x=>x[1]))===J([played('Robin'),played('Robin'),'nothing','nothing',played('Your opponent'),'nothing','nothing'])&&out.every(x=>x[2]===0)&&J(rq)==='["@robin sent you a friend request","A player sent you a friend request"]',T+'TC-ON6-31 the function as it is deployed finds all of it in the database: '+out.map(x=>x[0]+': "'+x[1]+'"').join('; ')+'; a request: "'+rq.join('", "')+'"',{out,rq});}
  // 08
  {const S=mkStore({docs:TOK2});let n=0;for(let i=0;i<AL.PER_DAY+1;i++){const r=await run(S,b27,a28);if(r.sent>0)n++;}
    L.say(AL.PER_DAY===60&&n===AL.PER_DAY&&S.sent.length===2*AL.PER_DAY,T+'TC-ON6-08 one account is sent at most '+AL.PER_DAY+' alerts a day: of '+(AL.PER_DAY+1)+' moves, '+n+' were sent');
    const S2=mkStore({docs:TOK2});let k=0;for(let i=0;i<AL.ASK_PER_DAY+1;i++){const r=await AL.onRequest(S2,'R'+i,{from:SAM,fromName:'Sam',to:ME,status:'pending'},'on');if(r.sent>0)k++;}
    L.say(AL.ASK_PER_DAY===20&&k===AL.ASK_PER_DAY,T+'TC-ON6-08 one account causes at most '+AL.ASK_PER_DAY+' challenges and requests a day: of '+(AL.ASK_PER_DAY+1)+' requests, '+k+' were sent');
    const S3=mkStore({docs:TOK2,pals:[[SAM,ME]]});const r1=await run(S3,b27,a28,'off'),r2=await run(S3,b27,a28,''),r3=await AL.onRequest(S3,'R1',{from:SAM,fromName:'Sam',to:ME,status:'pending'},'off'),r4=await run(S3,b27,a28,' ON ');
    L.say(r1.sent===0&&r2.sent===0&&r3.sent===0&&r4.sent===2&&S3.sent.length===2,T+'TC-ON6-08 with the parameter off or empty nothing is sent, and on it is ('+[r1,r2,r3,r4].map(x=>x.sent).join(',')+')');
    const S4=mkStore({docs:TOK2});await run(S4,b27,a28,'off');await AL.onRequest(S4,'R1',{from:SAM,fromName:'Sam',to:ME,status:'pending'},'off');
    L.say(S4.reads===0&&S4.lim.size===0&&S4.sent.length===0,T+'TC-ON6-08 off, nothing is read, counted or sent ('+S4.reads+' reads, '+S4.lim.size+' counters)');}
  // 09
  {const S=mkStore({docs:JSON.parse(J(TOK2)),dead:[OTHER]});const r=await run(S,b27,a28);const d=S.docs[ME];
    L.say(S.sent.length===1&&S.sent[0].to===THIS&&r.sent===1&&S.dropped.length===1&&!d.tokens.includes(OTHER)&&!d.move.includes(OTHER)&&!d.ask.includes(OTHER)&&d.move.includes(THIS),T+'TC-ON6-09 a phone the push service refuses is taken off every list of the account, and the other phone is still sent ('+J(d)+')',{sent:S.sent.length,dropped:S.dropped});}
}
// ════════ x: functions/index.js with a stand-in SDK ════════
async function indexPart(){const T='fn ';const orig=Module._load;const defs={};let touched=0;
  Module._load=function(r,...a){if(r.startsWith('firebase-functions'))return {onRequest:(o,f)=>f,onCall:(o,f)=>({opts:o,fn:f}),onDocumentWritten:(o,f)=>({opts:o,fn:f,trigger:'written'}),onSchedule:(o,f)=>({opts:o,fn:f,trigger:'schedule'}),
      HttpsError:class extends Error{constructor(c,m){super(m);this.code=c;}},defineSecret:()=>({value:()=>'test-key'}),defineString:(n,o)=>{defs[n]=o;return {value:()=>(o&&o.default)};},info(){},warn(){},error(){}};
    if(r==='firebase-admin')return {apps:[],initializeApp(){},firestore(){touched++;throw new Error('the cloud was touched');},messaging(){touched++;throw new Error('the push service was touched');}};return orig.call(this,r,...a);};
  let ex=null;try{const p=path.join(FN,'index.js');delete require.cache[require.resolve(p)];ex=require(p);}catch(e){L.note('functions/index.js did not load: '+e.message);}finally{Module._load=orig;}
  const g=ex&&ex.alertGame,q=ex&&ex.alertRequest;
  L.say(!!g&&!!q&&g.trigger==='written'&&q.trigger==='written'&&g.opts.document==='games/{code}'&&q.opts.document==='friendReqs/{id}'&&g.opts.region==='us-central1'&&q.opts.region==='us-central1',T+'TC-ON6-10 functions/index.js exports alertGame on games/{code} and alertRequest on friendReqs/{id}, in us-central1',{game:g&&g.opts,request:q&&q.opts});
  L.say(!!defs.ALERTS&&defs.ALERTS.default==='off',T+'TC-ON6-10 the ALERTS parameter defaults to \'off\'',defs.ALERTS);
  let threw=null;if(g&&q){const snap=(d)=>({exists:!!d,data:()=>d});try{await g.fn({params:{code:'DAYS3'},data:{before:snap(game({moves:M27})),after:snap(game({moves:M27.concat('Nf6')}))}});await q.fn({params:{id:'R1'},data:{before:snap(null),after:snap({from:SAM,to:ME,status:'pending'})}});}catch(e){threw=e.message;}}
  L.say(!!g&&!!q&&threw===null&&touched===0,T+'TC-ON6-10 off, a move and a request both return before touching the cloud or the push service ('+touched+' touches'+(threw?', threw '+threw:'')+')');
}
// ════════ sw: the worker in a vm ════════
function worker(ownerText){const code=fs.readFileSync(SW,'utf8');const names=new Map(),shown=[],opened=[],posted=[],focused=[];const st={unsub:0,windows:[]};const lis={};
  const cache=(m)=>({match:async(k)=>{const v=m.get(String(k&&k.url||k));return v==null?undefined:new Response(v);},put:async(k,r)=>{m.set(String(k&&k.url||k),await r.text());},delete:async(k)=>m.delete(String(k)),keys:async()=>[...m.keys()].map(url=>({url})),addAll:async()=>{}});
  const caches={open:async(k)=>{if(!names.has(k))names.set(k,new Map());return cache(names.get(k));},keys:async()=>[...names.keys()],delete:async(k)=>names.delete(k),match:async()=>undefined,has:async(k)=>names.has(k)};
  if(ownerText!==null&&ownerText!==undefined)names.set('ct-alerts',new Map([['./__alerts-owner',ownerText]]));
  const self={location:new URL('https://example.test/chess-trainer/sw.js'),addEventListener:(t,f)=>{lis[t]=f;},skipWaiting:()=>{},
    registration:{showNotification:async(title,o)=>{shown.push(Object.assign({title:title,gone:false},o));},getNotifications:async(f)=>shown.filter(n=>!n.gone&&(!f||!f.tag||n.tag===f.tag)).map(n=>({tag:n.tag,close:()=>{n.gone=true;}})),
      pushManager:{getSubscription:async()=>({unsubscribe:async()=>{st.unsub++;return true;}})}},
    clients:{claim:()=>{},matchAll:async()=>st.windows,openWindow:async(u)=>{opened.push(u);}}};
  vm.runInNewContext(code,{self,caches,fetch:async()=>{throw new TypeError('no network');},URL,Promise,Response,setTimeout,clearTimeout,console});
  const fire=async(t,e)=>{const p=[];if(!lis[t])throw new Error('the worker does not listen for '+t);lis[t](Object.assign({waitUntil:(x)=>p.push(x)},e));await Promise.all(p);};
  return {shown,opened,posted,focused,st,names,waiting:()=>shown.filter(n=>!n.gone),push:(payload)=>fire('push',{data:payload===undefined?null:{json:()=>{if(payload==='<<broken>>')throw new SyntaxError('bad json');return payload;}}}),
    click:(n)=>fire('notificationclick',{notification:{close:()=>{n.gone=true;},data:n.data}}),window:()=>{const w={focus:async()=>{focused.push(1);},postMessage:(m)=>posted.push(m)};st.windows.push(w);return w;},activate:()=>fire('activate',{})};}
const MOVE=(o)=>({notification:{title:'Your move',body:'Sam played 14...Nf6. You have 3 days left.'},data:Object.assign({kind:'move',code:'DAYS3',n:'28',to:ME},o)});
async function swPart(){const T='sw ';let ok=true;try{worker(null);}catch(e){ok=false;L.note('sw.js did not run: '+e.message);}
  L.say(ok,T+'PRECONDITION sw.js runs in the vm and listens for push and notificationclick ('+path.relative(L.ROOT,SW)+')');if(!ok)return;
  // 11
  {const w=worker(null);await w.push(MOVE());const n=w.waiting()[0]||{};
    L.say(w.waiting().length===1&&n.title==='Your move'&&n.body==='Sam played 14...Nf6. You have 3 days left.'&&n.tag==='g-DAYS3'&&!!n.data&&n.data.kind==='move'&&n.data.code==='DAYS3',T+'TC-ON6-11 a push shows the alert with its words under its game\'s tag ("'+n.title+'" / "'+n.body+'", tag '+n.tag+')',n);
    await w.push({notification:{title:'Your move',body:'Sam played 15...Re8. You have 3 days left.'},data:{kind:'move',code:'DAYS3',n:'30',to:ME}});const now=w.waiting();
    L.say(w.shown.length===2&&now.length===1&&/15\.\.\.Re8/.test(now[0].body),T+'TC-ON6-11 a newer alert of the same game takes the older one\'s place: '+w.shown.length+' shown, '+now.length+' waiting ("'+(now[0]||{}).body+'")');
    await w.push({notification:{title:'Sam challenges you',body:'A game with 3 days a move. You play Black.'},data:{kind:'ask',code:'ASK01',to:ME}});await w.push({notification:{title:'Sam Carter sent you a friend request',body:'Tap to accept or decline.'},data:{kind:'request',to:ME}});
    L.say(w.waiting().length===3&&new Set(w.waiting().map(x=>x.tag)).size===3,T+'TC-ON6-11 another game and a request each wait beside it ('+w.waiting().map(x=>x.tag).join(', ')+')');
    const w2=worker(null);await w2.push({notification:{title:'Something new',body:'A later kind.'},data:{kind:'later'}});await w2.push({});await w2.push('<<broken>>');await w2.push(undefined);
    L.say(w2.shown.length===4&&w2.shown.every(x=>typeof x.title==='string'&&x.title.length>0)&&w2.shown[0].title==='Something new',T+'TC-ON6-11 EVERY push shows something - a kind this worker does not know, an empty one, one it cannot read, one with nothing in it ('+w2.shown.map(x=>x.title).join(' | ')+')');
    const w3=worker(null);await w3.push({notification:{title:'Your review is ready',body:'Kunal vs Sam'},data:{kind:'review-ready',jobId:'J1'}});const r=w3.shown[0]||{};
    L.say(w3.shown.length===1&&r.title==='Your review is ready'&&r.tag==='review-J1'&&!!r.data&&r.data.jobId==='J1'&&r.data.kind===undefined,T+'TC-ON6-11 the review\'s notification is as it was (tag '+r.tag+', job '+(r.data||{}).jobId+')');}
  // 12
  {const a=worker(ME);await a.push(MOVE());const b=worker('');await b.push(MOVE());const c=worker(SAM);await c.push(MOVE());const d=worker(null);await d.push(MOVE());
    L.say(a.shown.length===1&&a.shown[0].title==='Your move'&&a.st.unsub===0&&d.shown.length===1&&d.shown[0].title==='Your move',T+'TC-ON6-12 an alert for the account that turned alerts on here is shown, and so is one where no record was kept');
    const leak=(w)=>w.shown.some(x=>/Sam|14\.\.\.Nf6|Your move/.test(x.title+' '+(x.body||'')));
    L.say(b.shown.length===1&&!leak(b)&&b.shown[0].title==='Alerts are off on this phone'&&b.st.unsub===1,T+'TC-ON6-12 signed out here: the alert is not shown ("'+(b.shown[0]||{}).title+'" instead, once), and the phone takes itself off the push service ('+b.st.unsub+' unsubscribe)');
    L.say(c.shown.length===1&&!leak(c)&&c.st.unsub===0,T+'TC-ON6-12 another account signed in here: the alert is not shown ("'+(c.shown[0]||{}).title+'"), and that account\'s own alerts are left alone ('+c.st.unsub+' unsubscribe)');
    const e=worker(ME);await e.activate();L.say(e.names.has('ct-alerts'),T+'TC-ON6-12 a new version of the worker keeps the record of who is signed in ('+[...e.names.keys()].join(', ')+')');}
  // 13
  {const w=worker(ME);await w.push(MOVE());await w.click(w.shown[0]);await w.push({notification:{title:'r',body:''},data:{kind:'request',to:ME}});await w.click(w.shown[1]);await w.push({notification:{title:'c',body:''},data:{kind:'ask',code:'ASK01',to:ME}});await w.click(w.shown[2]);
    L.say(J(w.opened)===J(['./?g=DAYS3','./?friends=1','./?g=ASK01'])&&w.posted.length===0,T+'TC-ON6-13 with the app closed a tap opens the game, Friends, and the challenge\'s game ('+w.opened.join(', ')+')');
    const o=worker(ME);o.window();await o.push(MOVE());await o.click(o.shown[0]);await o.push({notification:{title:'r',body:''},data:{kind:'request',to:ME}});await o.click(o.shown[1]);
    L.say(o.opened.length===0&&o.focused.length===2&&J(o.posted)===J([{kind:'alert',open:'move',code:'DAYS3'},{kind:'alert',open:'request',code:''}]),T+'TC-ON6-13 with the app open it is told and brought to the front, and no second window is opened ('+J(o.posted)+')');
    const r=worker(null);await r.push({notification:{title:'Your review is ready',body:''},data:{kind:'review-ready',jobId:'J1'}});await r.click(r.shown[0]);const r2=worker(null);r2.window();await r2.push({notification:{title:'Your review is ready',body:''},data:{kind:'review-ready',jobId:'J1'}});await r2.click(r2.shown[0]);
    L.say(J(r.opened)===J(['./?review=J1'])&&J(r2.posted)===J([{kind:'review-ready',jobId:'J1'}]),T+'TC-ON6-13 the review\'s notification opens its review as it did ('+r.opened.join(',')+'; '+J(r2.posted)+')');}
}
// ════════ rules: firestore.rules as text ════════
function rulesPart(){const T='rules ';const fr=fs.readFileSync(RULES,'utf8').replace(/\/\/[^\n]*/g,'');
  const block=(head)=>{const i=fr.indexOf(head);if(i<0)return '';let d=0,j=fr.indexOf('{',i+head.length-1);const s=j;for(;j<fr.length;j++){if(fr[j]==='{')d++;else if(fr[j]==='}'){d--;if(d===0)break;}}return fr.slice(s+1,j);};
  const allows=(b)=>[...b.matchAll(/allow\s+([a-z,\s]+?):\s*if\s+([\s\S]*?);/g)].map(m=>({ops:m[1].replace(/\s+/g,''),cond:m[2].replace(/\s+/g,' ').trim()}));
  const pt=block('match /pushTokens/{uid} {'),a=allows(pt),own='signedIn() && me() == uid';const g=a.find(x=>x.ops==='get'),cu=a.find(x=>x.ops==='create,update'),d=a.find(x=>x.ops==='delete');
  const keys=(((cu&&cu.cond.match(/keys\(\)\.hasOnly\(\[([^\]]*)\]\)/))||[])[1]||'').split(',').map(x=>x.trim().replace(/'/g,'')).filter(Boolean).sort().join(',');
  L.say(!!pt&&a.length===3&&!!g&&g.cond===own&&!!d&&d.cond===own&&!!cu&&cu.cond.startsWith(own+' && ')&&!a.some(x=>/list|read|write/.test(x.ops)),T+'TC-ON6-14 pushTokens/{uid}: get, create/update and delete for its signed-in owner only; nobody lists it and there is no other allow line ('+a.map(x=>x.ops).join(' | ')+')',a);
  const tl=(pt.match(/function tokenList\(k\)\s*\{\s*return ([^}]*?);\s*\}/)||[])[1]||'';
  /* RE-KEYED batch 18 ON7, B6 (jobs/an-evening-alert-that-keeps-your-streak-2026-12-23): the document also holds the third kind, streak, and off and here beside it (gate 583 TC-ON7-09 reads those three); the keys were ask,at,move,tokens */
  L.say(!!cu&&keys==='ask,at,here,move,note,off,streak,tokens'/* HM27 (batch 18, B48; jobs/his-list-of-the-players-notes-2026-12-24): and the fourth kind, note, his own account's alone */&&/request\.resource\.data\.tokens is list && request\.resource\.data\.tokens\.size\(\) <= 10/.test(cu.cond)&&/tokenList\('move'\) && tokenList\('ask'\)/.test(cu.cond)&&/request\.resource\.data\[k\] is list && request\.resource\.data\[k\]\.size\(\) <= 10/.test(tl),
    T+'TC-ON6-14 a write holds only tokens, move, ask and at, and what ON7 added ('+keys+'); tokens, move and ask are each a list of at most 10',{keys,tl});
  const call=block('match /call/{docId} {'),ca=allows(call),mine=(call.match(/function mine\(\)\s*\{\s*return ([^}]*?);\s*\}/)||[])[1]||'';
  L.say(mine.replace(/\s+/g,' ')==="!docId.matches('here_.*') || docId == 'here_' + me()"&&ca.length===2&&ca.every(x=>/^isPlayerOf\(game\(\)\) && mine\(\)/.test(x.cond)),T+'TC-ON6-14 games/{code}/call/here_<uid>: read, written and deleted by that player alone, on both allow lines ('+mine.replace(/\s+/g,' ')+')',ca);
}
// ════════ the app ════════
const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();
// the fixed layer whose header says exactly `title`: its texts (own words, ink box, font size, whether a box cuts them), its switches, what runs past the screen
const LAYER=(b,title)=>b.page.evaluate((title)=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>0.5&&r.height>0.5;};
  const tl=[...document.querySelectorAll('div')].filter(e=>e.children.length===0&&norm(e.textContent)===title&&vis(e)).pop();if(!tl)return {open:false};
  let sh=tl;while(sh&&getComputedStyle(sh).position!=='fixed')sh=sh.parentElement;if(!sh)return {open:false};const W=innerWidth;
  const top=document.elementFromPoint(W/2,Math.min(innerHeight-2,tl.getBoundingClientRect().bottom+60));const front=!!top&&sh.contains(top);const texts=[];
  for(const e of [sh,...sh.querySelectorAll('*')]){const tn=[...e.childNodes].filter(c=>c.nodeType===3&&c.textContent.trim());if(!tn.length||!vis(e))continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden')continue;
    let l=1e9,r=-1e9;for(const c of tn){const rg=document.createRange();rg.selectNodeContents(c);for(const q of rg.getClientRects()){if(q.width>0&&q.height>0){l=Math.min(l,q.left);r=Math.max(r,q.right);}}}if(r<l)continue;
    let clip=null;for(let x=e;x&&x!==sh;x=x.parentElement){const s=getComputedStyle(x);if(s.overflowX!=='visible'||s.overflowY!=='visible'){clip=x.getBoundingClientRect();break;}}
    texts.push({t:norm(tn.map(c=>c.textContent).join('')).slice(0,170),l:+l.toFixed(1),r:+r.toFixed(1),fs:parseFloat(cs.fontSize),cut:(!!clip&&(l<clip.left-0.5||r>clip.right+0.5))||(cs.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+0.5)});}
  const sw=[...sh.querySelectorAll('[role="switch"]')].filter(vis).map(e=>{const q=e.getBoundingClientRect();const own=[...e.querySelectorAll('span')].filter(x=>x.children.length===0&&norm(x.textContent)).map(x=>norm(x.textContent));
    return {words:own,on:e.getAttribute('aria-checked'),busy:e.getAttribute('aria-busy'),x:q.left+q.width/2,y:q.top+q.height/2,h:+q.height.toFixed(1),l:q.left,r:q.right};});
  const spill=[...sh.querySelectorAll('*')].filter(vis).map(e=>e.getBoundingClientRect()).filter(q=>q.left<-0.5||q.right>W+0.5).length;
  return {open:true,front,W,texts,sw,spill,sw_:sh.scrollWidth,cw:sh.clientWidth,docSw:document.documentElement.scrollWidth,amber:norm((sh.querySelector('[role="status"]')||{}).textContent)};},title);
const says=(s,t)=>!!s.open&&s.texts.some(x=>x.t===t);const row=(s,t)=>s.open?s.sw.find(x=>x.words[0]===t):null;
const until=async(b,fn,ms)=>{const t0=Date.now();let v=await fn();while(!v&&Date.now()-t0<(ms||10000)){await b.settle(250);v=await fn();}return v;};
const perm=(b)=>b.page.evaluate(()=>window.__perm?{asks:window.__perm.asks,inTap:window.__perm.inTap,state:window.__perm.state}:null);
const owner=(b)=>b.page.evaluate(async()=>{try{const c=await caches.open('ct-alerts');const r=await c.match('./__alerts-owner');return r?await r.text():null;}catch(e){return 'error '+e.message;}});
const local=(b,k)=>b.page.evaluate((k)=>localStorage.getItem(k),k);
const tokDoc=(st)=>st.docs['pushTokens/'+ME]||null;const tokWrites=(st)=>st.log.filter(x=>x.path==='pushTokens/'+ME);
const contrast=async(b)=>{try{await b.page.evaluate(COMP);const r=await b.page.evaluate(LOW);return {seen:r.seen,low:r.low.map(x=>x.t+' '+x.ratio+' (line '+x.line+', '+x.px+'px)')};}catch(e){return {seen:0,low:['the measure threw: '+String(e.message||e).slice(0,80)]};}};
async function launch(geo,name,o){o=o||{};const b=await L.launch({geo,name,store:Object.assign({ct_owner:ME},o.flag===false?{}:{ct_alertson:'1'},o.store||{})});
  await AC.route(b,{uid:ME,name:'Kunal Board',seed:o.seed||{},tok:THIS});
  const html=fs.readFileSync(IDX,'utf8');const keyed=o.key===false?html:html.replace("const CT_VAPID_KEY='';",()=>"const CT_VAPID_KEY='"+KEY+"';");b.keyed=keyed!==html;
  await b.ctx.route(u=>/\/index\.html$/.test(u.pathname),r=>r.fulfill({status:200,contentType:'text/html',body:keyed}));
  await b.ctx.addInitScript((c)=>{const P=window.__perm={state:c.state,answer:c.answer,asks:0,inTap:null};let tap=false;window.addEventListener('click',()=>{tap=true;setTimeout(()=>{tap=false;},0);},true);
    try{if(c.none)Object.defineProperty(window,'Notification',{configurable:true,writable:true,value:undefined});
      else{const N=function(){};Object.defineProperty(N,'permission',{get(){return P.state;}});N.requestPermission=function(){P.asks++;P.inTap=tap;P.state=P.answer;return Promise.resolve(P.state);};Object.defineProperty(window,'Notification',{configurable:true,writable:true,value:N});}}catch(e){}},
    {state:o.perm||'default',answer:o.answer||'granted',none:!!o.noNotif});
  await b.open(o.path);return b;}
const M=require('../drive/menu');
// the menu from where the app is, signed in: its sheet's buttons and its height
const MENU=(b)=>b.page.evaluate(()=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const sh=document.querySelector('[data-ct="menu-sheet"]');if(!sh)return {open:false};
  const btns=[...sh.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>1).map(e=>{const q=e.getBoundingClientRect();return {t:norm(e.innerText),x:q.left+q.width/2,y:q.top+q.height/2,l:+q.left.toFixed(1),r:+q.right.toFixed(1),top:+q.top.toFixed(1),h:+q.height.toFixed(1)};});
  return {open:true,btns,h:+sh.getBoundingClientRect().height.toFixed(1),sh:sh.scrollHeight,ch:sh.clientHeight,words:norm(sh.innerText)};});
const openMenu=async(b)=>{await b.home();await M.tapHeaderMenu(b);return until(b,async()=>{const m=await MENU(b);return m.open&&m.btns.some(x=>x.t==='Sign out')?m:null;},12000);};
const tapAt=async(b,p,wait)=>{await b.page.mouse.click(p.x,p.y);await b.settle(wait==null?500:wait);};
const openPage=async(b)=>{const m=await openMenu(b);const a=m&&m.btns.find(x=>x.t==='Alerts');if(!a)return {menu:m,page:{open:false}};await tapAt(b,a,600);return {menu:m,page:await LAYER(b,'Alerts')};};
const fit=(s)=>{const W=s.W;const out=s.texts.filter(x=>x.l<-0.5||x.r>W+0.5),cut=s.texts.filter(x=>x.cut),small=s.texts.filter(x=>x.fs<12-0.01),low=s.sw.filter(x=>x.h<44-0.01||x.l<-0.5||x.r>W+0.5);
  return {ok:s.texts.length>=6&&s.sw.length>=2&&s.spill===0&&s.sw_<=s.cw+0.5&&s.docSw<=W+0.5&&!out.length&&!cut.length&&!small.length&&!low.length,say:s.texts.length+' texts, '+s.sw.length+' rows of '+s.sw.map(x=>x.h).join('/')+' tall, '+s.spill+' boxes past the edge, cut '+J(cut.map(x=>x.t))+', smallest text '+Math.min(...s.texts.map(x=>x.fs))+', page width '+s.docSw+' of '+W};};
const MOVED='A friend has moved',ASKS='A friend challenges you',EVE='Keep your streak';   // EVE: ON7's row, the picture's third (gate 583 is its own)
const SEED_OTHER={['pushTokens/'+ME]:{tokens:[OTHER],move:[OTHER],ask:[],at:1}};
async function pagePart(geo){const T=geo+' ';
  // ── flag off ──
  let hOff=null,wOff=null;{const b=await launch(geo,'g582-off-'+geo,{flag:false,seed:SEED_OTHER});const m=await openMenu(b);
    L.say(!!m,T+'PRECONDITION (flag off) signed in on the stand-in, the menu is open with Sign out on it');
    if(m){hOff=m.sh;const so=m.btns.find(x=>x.t==='Sign out');wOff=so?so.r-so.l:null;
      L.say(!m.btns.some(x=>/alert/i.test(x.t))&&!/Alerts/.test(m.words),T+'TC-ON6-15 with the flag off the menu has no Alerts ('+m.btns.length+' buttons, none says it)');
      await b.page.evaluate(()=>{navigator.serviceWorker.dispatchEvent(new MessageEvent('message',{data:{kind:'alert',open:'request',code:''}}));});await b.settle(700);
      const pg=await LAYER(b,'Alerts'),fr=await LAYER(b,'Friends');const st=await AC.store(b);
      L.say(!pg.open&&!fr.open&&tokWrites(st).length===0&&J(tokDoc(st))===J(SEED_OTHER['pushTokens/'+ME]),T+'TC-ON6-15 and there is no Alerts page, a worker\'s message opens nothing, and the account\'s document is untouched');
      L.say(!!so&&so.h>=44-0.01&&m.btns.filter(x=>Math.abs(x.top-so.top)<1).length===1,T+'TC-ON6-15 Sign out is alone on its row of the account card, as it was ('+(so?(so.r-so.l).toFixed(1)+' wide, '+so.h+' tall':'none')+')');}
    await b.close();}
  // ── flag on: the menu, the page, the switches ──
  {const b=await launch(geo,'g582-on-'+geo,{seed:SEED_OTHER});const {menu:m,page:p0}=await openPage(b);
    L.say(!!m,T+'PRECONDITION (flag on) signed in on the stand-in, the menu is open with Sign out on it, the page served with the stand-in key ('+b.keyed+')');
    if(m){const al=m.btns.find(x=>x.t==='Alerts'),so=m.btns.find(x=>x.t==='Sign out');
      L.say(!!al&&!!so&&Math.abs(al.top-so.top)<1&&al.r<=so.l+0.5&&al.h>=44-0.01&&so.h>=44-0.01&&Math.abs((al.r-al.l)-(so.r-so.l))<=1.5&&wOff!==null&&Math.abs((so.r-al.l)-wOff)<=1.5,T+'TC-ON6-16 with the flag on Alerts sits beside Sign out, on one row, each 44 or taller and as wide as the other, the two together as wide as Sign out alone was ('+(al?al.l+'..'+al.r+' x '+al.h:'no Alerts')+'; '+(so?so.l+'..'+so.r+' x '+so.h:'no Sign out')+'; alone '+wOff+')');
      L.say(hOff!==null&&m.sh===hOff,T+'TC-ON6-16 and the menu is no taller for it ('+m.sh+' with the flag on, '+hOff+' with it off)');}
    const p=p0;const r1=row(p,MOVED),r2=row(p,ASKS);   /* RE-KEYED batch 18 ON7, B6 (jobs/an-evening-alert-that-keeps-your-streak-2026-12-23): the page has three rows; it had two */
    L.say(!!p.open&&p.front&&!!r1&&!!r2&&p.sw.length===3&&!!row(p,EVE)&&r1.words[1]==='In an online game'&&r2.words[1]==='Or sends a request'&&says(p,'Off until you turn them on.'),T+'TC-ON6-16 the page is his picture\'s: Alerts, a row for each kind with its two lines, and "Off until you turn them on." ('+(p.open?p.sw.map(x=>x.words.join(' / ')).join(' | '):'no page')+')');
    {const st=await AC.store(b),pm=await perm(b),ms=await AC.msg(b);
      L.say(!!p.open&&p.sw.length===3&&p.sw.every(x=>x.on==='false')&&!!pm&&pm.asks===0&&ms.calls.length===0&&tokWrites(st).length===0,T+'TC-ON6-16 every switch is off, and opening the page asked the phone nothing and wrote nothing ('+(p.open?p.sw.map(x=>x.on).join(','):'-')+'; asked '+(pm?pm.asks:'?')+'; '+tokWrites(st).length+' writes)');}
    if(p.open){const f=fit(p);L.say(f.ok,T+'TC-ON6-17 the page fits and reads: '+f.say);const c=await contrast(b);L.say(c.seen>=5&&c.low.length===0,T+'TC-ON6-17 every text on it reads at or over its contrast line ('+c.seen+' read; under: '+(c.low.join('; ')||'none')+')',c.low);}
    // 18: one on
    if(r1){await tapAt(b,r1,300);const p1=await until(b,async()=>{const s=await LAYER(b,'Alerts');const r=row(s,MOVED);return r&&r.on==='true'?s:null;});const st=await AC.store(b),pm=await perm(b),ms=await AC.msg(b),d=tokDoc(st)||{},w=tokWrites(st);
      L.say(!!p1&&row(p1,ASKS).on==='false',T+'TC-ON6-18 turned on, "A friend has moved" reads on and the other kind stays off');
      L.say(!!pm&&pm.asks===1&&pm.inTap===true,T+'TC-ON6-18 the phone was asked once, inside the tap ('+(pm?pm.asks+' asks, in the tap '+pm.inTap:'no reading')+')');
      L.say(ms.calls.length===1&&ms.calls[0].key===KEY&&ms.calls[0].reg===true,T+'TC-ON6-18 this phone\'s address was asked for once, with the key and the app\'s own worker ('+J(ms.calls)+')');
      L.say(J(d.move)===J([THIS,OTHER])&&J(d.ask)===J([])&&J(d.tokens)===J([THIS,OTHER]),T+'TC-ON6-18 the account\'s document has this phone under that kind only (tokens '+J(d.tokens)+', move '+J(d.move)+', ask '+J(d.ask)+')');
      L.say(w.length===1&&w[0].tx!=null&&Object.keys(d).sort().join(',')==='ask,at,move,streak,tokens'&&J(d.streak)===J([])/* ON7: the third list, empty, and no `off` beside it */&&st.denied.length===0,T+'TC-ON6-18 written once, in one transaction, in the shape the rules allow ('+w.length+' write, transaction '+(w[0]&&w[0].tx)+', keys '+Object.keys(d).sort().join(',')+', '+st.denied.length+' refused)',st.denied);
      L.say((await owner(b))===ME,T+'TC-ON6-18 and the worker is told who turned alerts on here');
      // the second kind
      const r2b=row(p1||{open:false},ASKS);if(r2b){await tapAt(b,r2b,300);await until(b,async()=>{const s=await LAYER(b,'Alerts');const r=row(s,ASKS);return r&&r.on==='true'?s:null;});}
      const st2=await AC.store(b),pm2=await perm(b),d2=tokDoc(st2)||{};
      L.say(J(d2.ask)===J([THIS])&&J(d2.move)===J([THIS,OTHER])&&!!pm2&&pm2.asks===1,T+'TC-ON6-18 the second kind puts this phone under it too and asks the phone nothing more (ask '+J(d2.ask)+', asked '+(pm2?pm2.asks:'?')+' in all)');
      // 20: off again
      const p2=await LAYER(b,'Alerts');const r1c=row(p2,MOVED);if(r1c){await tapAt(b,r1c,300);await until(b,async()=>{const s=await LAYER(b,'Alerts');const r=row(s,MOVED);return r&&r.on==='false'?s:null;});}
      const st3=await AC.store(b),d3=tokDoc(st3)||{},p3=await LAYER(b,'Alerts');
      L.say(J(d3.move)===J([OTHER])&&J(d3.ask)===J([THIS])&&!!row(p3,MOVED)&&row(p3,MOVED).on==='false'&&row(p3,ASKS).on==='true',T+'TC-ON6-20 turned off again, this phone is out of that kind and of nothing else (move '+J(d3.move)+', ask '+J(d3.ask)+')');
      L.say(J(d3.tokens)===J([THIS,OTHER])&&d3.move.includes(OTHER)&&!d3.ask.includes(OTHER),T+'TC-ON6-19 his other phone kept its own switches through all of it (on for moves, off for challenges: move '+J(d3.move)+', ask '+J(d3.ask)+')');
      // 22: sign out, at the bridge
      await b.page.evaluate(()=>window.CTCloud.signOut());await b.settle(600);const st4=await AC.store(b),d4=tokDoc(st4)||{},ms4=await AC.msg(b);
      L.say(J(d4.tokens)===J([OTHER])&&J(d4.move)===J([OTHER])&&J(d4.ask)===J([]),T+'TC-ON6-22 a sign-out takes this phone out of every list and leaves his other phone\'s (tokens '+J(d4.tokens)+', move '+J(d4.move)+', ask '+J(d4.ask)+')');
      L.say(ms4.deleted===1&&(await owner(b))===''&&(await local(b,'ct_alerts'))===null&&(await b.page.evaluate(()=>window.__signedOut||0))===1,T+'TC-ON6-22 the push service is told to forget the phone, the worker that nobody is signed in, and the phone keeps no record ('+ms4.deleted+' forgotten)');}
    await b.close();}
}
async function refusedPart(){const T='kunal761 ';
  // refused by the phone
  {const b=await launch('kunal761','g582-denied',{answer:'denied'});const {page:p}=await openPage(b);const r=row(p,MOVED);if(r)await tapAt(b,r,900);const s=await LAYER(b,'Alerts'),st=await AC.store(b),pm=await perm(b),ms=await AC.msg(b);
    L.say(!!r&&!!row(s,MOVED)&&row(s,MOVED).on==='false'&&/^Alerts are not allowed for this app\./.test(s.amber)&&!!pm&&pm.asks===1&&ms.calls.length===0&&tokWrites(st).length===0,T+'TC-ON6-21 refused by the phone: the switch stays off, the page says "'+s.amber.slice(0,48)+'…", and nothing is written ('+tokWrites(st).length+' writes, asked '+(pm?pm.asks:'?')+')');await b.close();}
  // an iPhone in a browser tab: no Notification at all
  {const b=await launch('kunal761','g582-tab',{noNotif:true});const {page:p}=await openPage(b);const first=p.open?p.amber:'';const r=row(p,MOVED);if(r)await tapAt(b,r,900);const s=await LAYER(b,'Alerts'),st=await AC.store(b),ms=await AC.msg(b);
    L.say(/^On an iPhone or iPad, alerts work once the app is on your Home Screen\./.test(first)&&!!row(s,MOVED)&&row(s,MOVED).on==='false'&&ms.calls.length===0&&tokWrites(st).length===0,T+'TC-ON6-21 in a browser tab on an iPhone the page says so before any tap ("'+first.slice(0,66)+'…"), the switch stays off and nothing is written');await b.close();}
  // no key in the page yet
  {const b=await launch('kunal761','g582-nokey',{key:false});const {page:p}=await openPage(b);const r=row(p,MOVED);if(r)await tapAt(b,r,900);const s=await LAYER(b,'Alerts'),st=await AC.store(b),pm=await perm(b);
    L.say(!b.keyed&&!!r&&row(s,MOVED).on==='false'&&/^Alerts are not ready yet\./.test(s.amber)&&!!pm&&pm.asks===0&&tokWrites(st).length===0,T+'TC-ON6-21 with no key in the page (the repository\'s own index.html) the switch stays off, the phone is not asked and nothing is written ("'+s.amber+'", asked '+(pm?pm.asks:'?')+')');await b.close();}
  // deleting the account
  {const b=await launch('kunal761','g582-delete',{seed:Object.assign({['users/'+ME]:{games:[]}},SEED_OTHER)});const {page:p}=await openPage(b);const r=row(p,MOVED);if(r){await tapAt(b,r,300);await until(b,async()=>{const s=await LAYER(b,'Alerts');const x=row(s,MOVED);return x&&x.on==='true'?s:null;});}
    const before=tokDoc(await AC.store(b));const res=await b.page.evaluate(()=>window.CTCloud.deleteAccount().then(()=>'ok',e=>'failed: '+((e&&(e.code||e.message))||e)));await b.settle(500);const st=await AC.store(b);
    L.say(!!before&&before.move.includes(THIS)&&res==='ok'&&!tokDoc(st)&&(await owner(b))===''&&(await local(b,'ct_alerts'))===null,T+'TC-ON6-22 deleting the account deletes the document its alerts went by, and the phone keeps no record ('+res+'; before: '+J(before&&before.move)+'; after: '+J(tokDoc(st))+')');await b.close();}
}
// ── a tap, the open screen's word, a challenge ──
const GAME=(o)=>Object.assign({code:'DAYS3',status:'active',moves:['e4'],result:null,chat:[],tc:{label:'3 days / move',kind:'corr',days:3},clk:null,w:{uid:ME,name:'Kunal Board'},b:{uid:SAM,name:'Sam Carter'},createdAt:1,updatedAt:1,moveAt:Date.now()},o);
const LIVE=GAME({code:'LIVE5',moves:['e4','e5'],tc:{label:'10 min',init:600,inc:0},clk:{w:600000,b:600000}});
const SEED_T={['users/'+ME]:{games:['DAYS3']/* a running game with a clock in this list is gone back to at the start (AO-10, gate 622), so LIVE5 is not in it: the one test that needs it opens it by its address */},'games/DAYS3':GAME(),'games/LIVE5':LIVE,'friends/F1':{users:[SAM,ME],names:{[SAM]:'Sam Carter',[ME]:'Kunal Board'},at:1,req:'R0'},
  'friendReqs/R1':{from:ALEX,fromName:'Alex Kim',to:ME,status:'pending',at:2}};
// what is in front: the words on screen, whether a board is there, which game the bridge watches
const FRONT=(b)=>b.page.evaluate(()=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const grid=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).filter(r=>r.width>120)[0]||null;
  let onTop=false;if(grid){const e=document.elementFromPoint(grid.left+grid.width/2,grid.top+grid.height/2);let x=e;while(x){if(/repeat\(8,/.test((x.style&&x.style.gridTemplateColumns)||'')){onTop=true;break;}x=x.parentElement;}}
  return {words:norm(document.body.innerText),board:!!grid&&onTop,url:location.pathname+location.search,mark:window.__g582||0};});
const watched=(st,code)=>st.subs.includes('games/'+code);
const inGame=async(b,code,name)=>until(b,async()=>{const f=await FRONT(b),st=await AC.store(b);return (f.board&&f.words.includes(name)&&watched(st,code))?{f,st}:null;},12000);
const signedIn=(b)=>until(b,()=>b.page.evaluate(()=>!!(window.CTCloud&&window.CTCloud.user&&window.CTCloud.user.uid)),12000);
const tell=(b,d)=>b.page.evaluate((d)=>{navigator.serviceWorker.dispatchEvent(new MessageEvent('message',{data:d}));},d);
const here=(st,code)=>st.docs['games/'+code+'/call/here_'+ME]||null;
/* RE-KEYED batch 18 (WB6): on his turn the box under the board of a game over days says '3-day game' and, on both turns, how long the one to move has; on the friend's turn, upright, 'You can close the app' stands in the place of the first, so that the box is as tall on both */
const OVERDAYS=/3-day game|You can close the app/;
const CHALLENGE=(b)=>b.page.evaluate(()=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const e=[...document.querySelectorAll('button')].find(x=>norm(x.innerText)==='Challenge'&&x.getBoundingClientRect().width>1);if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};});
const NEWGAME=(st)=>{const k=Object.keys(st.docs).find(p=>/^games\/[A-Z0-9]{5}$/.test(p)&&p!=='games/DAYS3'&&p!=='games/LIVE5');return k?st.docs[k]:null;};
async function tapPart(){const T='kunal761 ';
  // 23 + 25: from closed, the game; the open screen's word
  {const b=await launch('kunal761','g582-closed-game',{seed:SEED_T,path:'index.html?g=DAYS3'});const g=await inGame(b,'DAYS3','Sam');
    L.say(!!g&&OVERDAYS.test(g.f.words)&&!/[?&]g=/.test(g.f.url),T+'TC-ON6-23 a tap from closed (?g=DAYS3) opens that game: its board in front, Sam\'s name and the 3-day line on screen, the address clean ('+(g?g.f.url:'the game did not open')+')');
    const h0=await until(b,async()=>here(await AC.store(b),'DAYS3'),6000);
    L.say(!!h0&&h0.n===1,T+'TC-ON6-25 the game over days in front says how many moves its screen shows ('+J(h0)+')');
    await b.page.evaluate((g)=>window.__fs.put('games/DAYS3',g),GAME({moves:['e4','e5']}));const h1=await until(b,async()=>{const h=here(await AC.store(b),'DAYS3');return h&&h.n===2?h:null;},6000);
    L.say(!!h1&&h1.n===2,T+'TC-ON6-25 and says so again when the friend\'s move arrives ('+J(h1||here(await AC.store(b),'DAYS3'))+')');
    const st=await AC.store(b);L.say(st.denied.length===0&&st.log.filter(x=>/call\/here_/.test(x.path)).every(x=>x.path==='games/DAYS3/call/here_'+ME),T+'TC-ON6-25 it is written under his own name only, inside the rules ('+st.denied.length+' refused)',st.denied);
    await b.page.evaluate(()=>{window.__g582=1;});await b.home();const gone=await until(b,async()=>!here(await AC.store(b),'DAYS3'),6000);const f2=await FRONT(b),st2=await AC.store(b);
    L.say(gone===true&&f2.mark===1&&!f2.board&&st2.log.some(x=>x.op==='delete'&&x.path==='games/DAYS3/call/here_'+ME),T+'TC-ON6-25 leaving the board for Home takes it back (the same page, not a reload: '+(f2.mark===1)+'; '+J(here(st2,'DAYS3'))+')');await b.close();}
  // 23: from closed, the request; 26: a challenge names its friend
  {const b=await launch('kunal761','g582-closed-request',{seed:SEED_T,path:'index.html?friends=1'});const fr=await until(b,async()=>{const s=await LAYER(b,'Friends');return s.open&&says(s,'Alex Kim')?s:null;},12000);
    L.say(!!fr&&fr.front&&says(fr,'Accept')&&!/friends=/.test((await FRONT(b)).url),T+'TC-ON6-23 a tap from closed (?friends=1) opens Friends with the request on it: Alex Kim, Accept ('+(fr?'open':'Friends did not open')+')');
    const ch=await CHALLENGE(b);if(ch)await tapAt(b,ch,400);const made=await until(b,async()=>NEWGAME(await AC.store(b)),10000);
    L.say(!!ch&&!!made&&made.invite===SAM&&!!made.w&&made.w.uid===ME&&made.status==='waiting',T+'TC-ON6-26 Challenge on a friend makes a game that names that friend ('+(made?'invite '+made.invite+', status '+made.status:'no game was made')+')');await b.close();}
  // 24: with the app open, from Home, then a request
  {const b=await launch('kunal761','g582-open-home',{seed:SEED_T});const si=await signedIn(b);await b.settle(400);const f0=await FRONT(b);
    await tell(b,{kind:'alert',open:'move',code:'DAYS3'});const g=await inGame(b,'DAYS3','Sam');
    L.say(!!si&&!f0.board&&!!g&&OVERDAYS.test(g.f.words),T+'TC-ON6-24 with the app open on Home, a tap on the alert opens that game on the board ('+(g?'open':'the game did not open')+')');
    await tell(b,{kind:'alert',open:'request',code:''});const fr=await until(b,async()=>{const s=await LAYER(b,'Friends');return s.open&&says(s,'Alex Kim')?s:null;},8000);
    L.say(!!fr&&fr.front,T+'TC-ON6-24 and a tap on a request\'s alert opens Friends over it');await b.close();}
  // 24: from a game in hand (Pass and Play, two moves in), which is kept
  {const P=require('../drive/play');const b=await launch('kunal761','g582-open-pp',{seed:SEED_T});await signedIn(b);let ok=true;try{await P.states['pp-scholar-2ply'](b);}catch(e){ok=false;L.note('the Pass and Play game did not start: '+String(e.message||e).slice(0,120));}
    await b.settle(700);const k0=await local(b,'ct_keptgame');await tell(b,{kind:'alert',open:'move',code:'DAYS3'});const g=await inGame(b,'DAYS3','Sam');const k1=await local(b,'ct_keptgame');let rec=null;try{rec=JSON.parse(k1||'null');}catch(e){}
    L.say(ok&&!!k0,T+'PRECONDITION a Pass and Play game is two moves in and kept on the phone');
    L.say(!!g&&!!rec&&rec.opp==='human'&&k1===k0,T+'TC-ON6-24 from a game in hand the alert\'s game opens on the board, and the game in hand is kept as it was ('+(g?'open':'the game did not open')+'; kept: '+(rec?rec.opp:'nothing')+', unchanged '+(k1===k0)+')');await b.close();}
  // 24 + 25: a live game whose clock is running is not left, and says nothing about its screen
  {const b=await launch('kunal761','g582-live',{seed:SEED_T,path:'index.html?g=LIVE5'});const g=await inGame(b,'LIVE5','Sam');await b.settle(800);await tell(b,{kind:'alert',open:'move',code:'DAYS3'});await b.settle(1500);const f=await FRONT(b),st=await AC.store(b);
    L.say(!!g,T+'PRECONDITION the live game is open on the board');
    L.say(!!g&&watched(st,'LIVE5')&&!watched(st,'DAYS3')&&/Your clock is running in this game\. The other game waits under Play, Online\./.test(f.words),T+'TC-ON6-24 a live game whose clock is running is not left for another game: one line says where the other one waits');
    L.say(!!g&&!here(st,'LIVE5')&&!st.log.some(x=>/call\/here_/.test(x.path)),T+'TC-ON6-25 a live game says nothing about its screen ('+st.log.filter(x=>/call\/here_/.test(x.path)).length+' such writes)');await b.close();}
  // flag off: nothing is said to the cloud
  {const b=await launch('kunal761','g582-off-game',{flag:false,seed:SEED_T,path:'index.html?g=DAYS3'});const g=await inGame(b,'DAYS3','Sam');await b.settle(1500);const st=await AC.store(b);
    L.say(!!g&&!here(st,'DAYS3')&&!st.log.some(x=>/call\/here_/.test(x.path)),T+'TC-ON6-25 with the flag off the same game in front says nothing to the cloud ('+(g?'open':'the game did not open')+', '+st.log.filter(x=>/call\/here_/.test(x.path)).length+' such writes)');await b.close();}
  // flag off: a challenge names nobody (Home, Play, the New game sheet's Friends, as gate 428 goes there)
  {const b=await launch('kunal761','g582-off-challenge',{flag:false,seed:SEED_T});await signedIn(b);let ok=true;try{await b.home();await b.tile('Play');await b.settle(700);}catch(e){ok=false;L.note('route to the New game sheet: '+String(e.message||e).slice(0,120));}
    const ft=ok?await b.page.evaluate(()=>{const el=[...document.querySelectorAll('button')].find(x=>/^\u{1F465} Friends$/u.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(!el)return null;el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};}):null;
    if(ft)await tapAt(b,ft,700);const ch=await until(b,async()=>CHALLENGE(b),8000);
    if(ch)await tapAt(b,ch,400);const made=await until(b,async()=>NEWGAME(await AC.store(b)),10000);
    L.say(!!ft&&!!ch&&!!made&&!('invite' in made)&&!!made.w&&made.w.uid===ME,T+'TC-ON6-26 with the flag off Challenge makes the game as it always did, with no friend named on it ('+(made?Object.keys(made).sort().join(','):'no game was made')+')');await b.close();}
}
// PICTURES, NOT A GATE RUN: CT_G582_SHOT=<path prefix> takes the Alerts page at his phone's size, two device pixels to the point - <prefix>-1-page.png as it opens (every switch off)
// and <prefix>-2-on.png with both kinds on - and stops. No line is asserted in this mode.
const SHOT=process.env.CT_G582_SHOT||'';
async function pictures(){const b=await L.launch({geo:'kunal761',name:'g582-shot',dpr:2,store:{ct_owner:ME,ct_alertson:'1'}});await AC.route(b,{uid:ME,name:'Kunal Board',seed:{},tok:THIS});
  const html=fs.readFileSync(IDX,'utf8').replace("const CT_VAPID_KEY='';",()=>"const CT_VAPID_KEY='"+KEY+"';");await b.ctx.route(u=>/\/index\.html$/.test(u.pathname),r=>r.fulfill({status:200,contentType:'text/html',body:html}));
  await b.ctx.addInitScript(()=>{const N=function(){};let s='default';Object.defineProperty(N,'permission',{get(){return s;}});N.requestPermission=function(){s='granted';return Promise.resolve(s);};try{Object.defineProperty(window,'Notification',{configurable:true,writable:true,value:N});}catch(e){}});
  await b.open();const {page:p}=await openPage(b);await b.settle(500);await b.page.screenshot({path:SHOT+'-1-page.png'});L.note('picture: '+SHOT+'-1-page.png ('+(p.open?'the page':'NO PAGE')+')');
  for(const t of [MOVED,ASKS]){const s=await LAYER(b,'Alerts');const r=row(s,t);if(r){await tapAt(b,r,300);await until(b,async()=>{const x=row(await LAYER(b,'Alerts'),t);return x&&x.on==='true';},8000);}}
  await b.settle(400);await b.page.screenshot({path:SHOT+'-2-on.png'});L.note('picture: '+SHOT+'-2-on.png');await b.close();}
L.run(async()=>{
  if(SHOT){await pictures();return;}
  if(on('fn'))await fnPart();
  if(on('x')||on('fn'))await indexPart();
  if(on('sw'))await swPart();
  if(on('rules'))rulesPart();
  if(on('page')){await pagePart('kunal761');await pagePart('se');await refusedPart();}
  if(on('tap'))await tapPart();
},'582-alerts-friend-moves-challenges');
