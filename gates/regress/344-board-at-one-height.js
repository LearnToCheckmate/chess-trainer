'use strict';
// THE ENGINE BRANCH: every launch passes ct_pool '3'; the single-worker path and the engineFail 'pool'|'all'|'review' fallbacks are not visited. Its assertions read board geometry only, not any engine number, so they do not depend on the branch.
// gates/regress/344-board-at-one-height.js (placeholder number; the lead numbers it)
// TC-R555bh (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09; his pick, docs/run-answers
// build__1796689671409-q18-answer, 3:21pm EST Wed 9 Dec 2026: "every board starts 226 points from the top of the screen ... the board is
// always as big as it can be ... outranks the height").
//
// On every UPRIGHT board screen - Review (a move, and Analysis), Play against the computer, Pass & Play, Puzzles, the mistakes drill, the
// drill's Analysis, Tactics, Strategy and a lesson - reached first and read at 375x761 (his phone), 390x844 and 320x568:
//   a  PRECONDITION / DENOMINATOR: the screen was reached, its board is painted and the screen's own marker part is on the page - one
//      line per screen per geometry, so a screen that is not measured is a red and never a silent pass
//   b  the board is the full width (its width within 0.5 of the screen's, at x 0) - his board-size rule
//   c  at 375x761 and 390x844 the board's top is 226 (within 1)
//   d  at 320x568, where the board-size rule outranks the height, the top is at or above 226 (within 1) and the screen's foot row is on
//      the screen (its bottom at or above the screen's)
//   e  at 375x761 every screen's top is the same (the spread of the tops is within 1) - the lesson's included, as the reference
//   f  the screen's own parts sit where his pick puts them: Review - the eval graph and the move strip above the top player bar;
//      Play / Pass & Play - the moves box above the top bar; Puzzles, the drill, Tactics and Strategy - the button row within 12 under
//      the board (only at 375x761 and 390x844, where the parts are whole)
//   q19 [his q19 answer B, docs/run-answers build__1796689671409-q19-answer]: on Review's Analysis and the drill's Analysis (375x761 and
//      390x844, where the room above the board is given) the engine's line - its caption and its moves - is drawn IN THE ROOM ABOVE THE
//      BOARD (rev-graph-top), whole (nothing scrolled out of its box), and NOT under the board; the move's sentence (rev-why-txt) keeps the
//      band under the board, on the screen; the board's top stays 226 (c above)
//   q21 [his q21 answer A, build__1796689671409-q21-answer]: (a) Review with the eval graph switched off (ct_graphsize none) CLOSES the room
//      above the player bar - the room holds 0, the move strip starts at the top row's foot plus its own 6 gap (6.5 at most), and the board is the full width; (b) the
//      drill's Analysis room is not empty: the engine's line fills it (the q19 line at drill-analysis is that check)
//      RE-KEYED [batch 18 LY23, jobs/every-board-starts-at-226-the-computer-game-gets-the-thin-eval-bar-and-review-holds-226-without-its-graph-2026-12-20]:
//      his pick 'Yes, and Review too' on layout picture 2 (Sat 19 Dec) REPLACES (a): with the graph off Review KEEPS the room, empty, and the
//      board holds 226. TC-R555q21a now asserts the room is open (59.5 or more) with no graph in it, the strip under it, and the board at 226 and
//      the full width (it asserted the room closed and the strip 6 under the top row until this build; THE TREE BEFORE reads the board at 166).
// CT_G990_ONLY=<screen,...> and CT_G990_GEOS narrow a probe run (q19/q21 run with ONLY empty or naming 'q19' / 'q21').
// CONTROL-RECORD: 8e14768c 2026-12-09 total=141 red=34 scope=trial:425964f38c18 how=(run at 15d06f09) #555 B2, THE TREE BEFORE (a33b4ddf's chess.jsx, the lead's head before this job): c red on all ten screens at 375x761 and 390x844 but the lesson (tops 118, 118, 140.5, 120.5, 295, 144, 118, 52, 52 against the lesson's 226.4), f red on Review, both Analyses, Play, Pass & Play, Tactics and Strategy at both, e red at both; the 320x568 lines stay green there (the old tops are all above 226 and the foot rows on screen); the same gate on 3c77508f368e (f94a1df1's tree) 141/0
// CONTROL-RECORD: 9cc09842 2026-12-10 total=33 red=10 scope=trial:74d7542c0bff how=#555 B2 q19 B and q21 A, THE TREE BEFORE (c18094cd's chess.jsx), CT_G990_ONLY=q19,q21 at kunal761 and 390x844 - TC-R555q19 (the engine's line under the board, nothing in the room above) red at both analysis screens and both phones, and TC-R555q21a (the room still 59.5/60 with the graph off) red at both; 22d28add's tree (trial 7fd83a177582) 33/0
// CONTROL-RECORD: 9cc09842 2026-12-10 total=33 red=10 scope=trial:12dabe268b44 how=#555 B2, the pairs break 555-q19-engine-line-stays-under-the-board (_engTop never true), CT_G990_ONLY=q19,q21 - both TC-R555q19 room lines at Review's and the drill's Analysis at kunal761 and 390x844, and the drill Analysis board line (its room closed, the board at 166)
// CONTROL-RECORD: 9cc09842 2026-12-10 total=33 red=2 scope=trial:590d5acb811c how=#555 B2, the pairs break 555-q21-room-stays-open-with-the-graph-off (_revSlotOff never true), CT_G990_ONLY=q19,q21 - TC-R555q21a red at kunal761 and 390x844 (the room 59.5/60, the strip 65.5/66 under the top row)
// CONTROL-RECORD: f28f077c 2026-12-15 total=173 red=14 scope=trial:5affca0bed4d how=QA17 (batch 17, B6), a fresh control on the whole gate as it stands (its one in-scope record was partial: the gate grew 10 -> 20 L.say sites): f28f077c's chess.jsx with the pairs break gates/pairs/breaks/555-q19-engine-line-stays-under-the-board.diff applied - the TC-R555q19 room lines red at Review's and the drill's analysis, and the drill analysis board's top 166 (TC-R555bh-c and -e) at kunal761 and 390; the real tree 173/0 (trial d837557114f2)
// CONTROL-RECORD: 1c083f4e 2026-12-15 total=211 red=6 scope=trial:292011995a53 how=LY19 (batch 17, B2), the run head 35781c67's app.js (THE TREE BEFORE), whole gate at its default geometries kunal761,app,390,se: TC-R555bh-c red at 'app' on pass-and-play, puzzles, drill, tactics, strategy (277) and the lesson (277.4), every other line green; the trial 86c174068eb1 (pre-rebase source of 2305bc5e, first committed as 14d6e6e0) 211/0
// CONTROL-RECORD: 514d7185 2026-12-15 total=230 red=16 scope=trial:292011995a53 how=LY19 (batch 17, B2), the run head 35781c67's app.js (THE TREE BEFORE), whole gate at kunal761,app,390,se with the gallery's game: TC-R555bh-c red at 'app' on 6 screens (277) and on the gallery game at kunal761 (120.5), app (165.7) and 390 (128); its -f (moves box under the board) at those three; -b at se (280 of 320); -e at kunal761, app and 390; the trial c779fdba5b5f (0e4fcb00's chess.jsx before the rebase onto 39d6726a; first committed as 70c01859) 230/0
// CONTROL-RECORD: e4fdfd79 2026-12-15 total=230 red=16 scope=trial:292011995a53 how=LY19 (batch 17, B2), the run head 35781c67's app.js (THE TREE BEFORE), whole gate at kunal761,app,390,se as e4fdfd79 holds it (first committed as 23c28a81) (the se gallery-game width now 288 or more): the same 16 red as 514d7185's record, the se one now 'TC-R555bh-b ... 280 of 320 (288 at least)'; the trial e1b05f0e1451 (23c28a81's chess.jsx rebased onto 39d6726a) 230/0
// THE 'gallery-game' ROW IS A HARNESS-ONLY STATE, NOT A PLAYER'S ROUTE [batch 18 QA13]: it enters by the gallery's state card k8, because the opponent 'demo' it reads is set only by the gallery's _autogame and no screen a player has can start it; the players' games are the 'play' and 'pass-and-play' rows.
// CONTROL-RECORD: bf481284 2026-12-23 total=20 red=7 scope=trial:b0e0d3246549 how=QA13 (batch 18, B4), the gallery game moved from the ask card PLY to the state card k8, CT_G990_ONLY=gallery-game at kunal761,app,390,se: bf481284's chess.jsx with 'demo' dropped from _playB (the LY19 arm) - TC-R555bh-c red at kunal761 (120.5), app (165.7) and 390 (128), -f at those three (the moves box under the board), -b at se (280 of 320); the real tree (trial e85e7579f56f) 20/0 by the PLY card (ad15c5ac's gate) and 20/0 by k8, every PASS line the same
const L=require('../lib');const R=require('../drive/review'),P=require('../drive/play'),Z=require('../drive/puzzles'),D=require('../drive/lesson');
const LY=require('../drive/layout');
// ── TWO SCREENS AT A TIME [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 459 s: one browser a screen
// and phone, one after another, nearly all of it fixed settles with the machine idle. Each screen goes on gates/drive/stage.js now, two wide, in the order they always
// ran in, through the same steps and settles; the line that reads a phone's screens together (TC-R555bh-e) waits for all of that phone's. No L.say line and no wait is
// changed. CT_STAGE_SERIAL=1 drives one screen at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
// ONE ANALYSIS OF THE REFERENCE GAME [#555 B2, jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18, part 2]: each review
// state imports and analyses the Opera Game in its own launch; this gate reads the screens' layout, not the analysis, so it takes drive/review's
// shared analysis (the app's own cache path, the one a player takes on reopening a game). Every state and every assertion is unchanged.
R.shareAnalysis();
const GEOS=(process.env.CT_G990_GEOS||'kunal761,app,390,se').split(',');
/* batch 17 LY19 (jobs/boards-on-a-game-a-lesson-tactics-and-strategy-are-not-at-226-on-his-phone-2026-12-15): 'app' is HIS PHONE FROM THE HOME SCREEN
   ICON, L.HOME_SCREEN_APP - a 761 layout viewport on the 375x812 screen, the 812 shell and the real insets 51 above and 31 below (env(), not ct_safe).
   The board's top is read in page coordinates there, which in that shell are the screen's: 226 from the top of his screen. Where a screen does not
   reach 226 there yet (APP_OPEN), the gate says so in a NOTE with the measured top and credits nothing for it - a missing reading is reported,
   never passed. */
const APP_OPEN={'review':'Review\'s rows (323 with the header row) and a 375 board do not fit the 730 the insets leave, so revFit drops the header and the board sits under the top bar - an open choice (LY19 report)',
  'review-analysis':'as Review',
  'drill-analysis':'as Review',
  /* batch 18 LY23: 'play' (234 here, the moves box at its floor with the 17-tall eval bar) left this list - the computer game's bar is 8 tall
     now and its board's top is 226 in the app; asserted below and in gate 383 */};
const LAUNCH=(geo,name)=>geo==='app'?L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3'})}))):L.launch({geo,name,store:{ct_pool:'3'}});
const ONLY=(process.env.CT_G990_ONLY||'').split(',').filter(Boolean);
const TARGET=226;
// [screen, how to reach it, its marker part, the part that must sit above the board's top bar (or right under the board), the foot row]
const SCREENS=[
  ['review',async b=>{await R.states['moves-ply10'](b);},'rev-toolbar','rev-toolbar'],
  ['review-analysis',async b=>{await R.states['analysis'](b);},'rev-toolbar','rev-toolbar'],
  ['play',async b=>{await b.open();await P.states['cpu-4ply'](b);},'play-toolbar','play-toolbar'],
  ['pass-and-play',async b=>{await b.open();await P.states['pp-1'](b);},'play-toolbar','play-toolbar'],
  ['puzzles',async b=>{await b.open();await Z.states['train'](b);},'pz-row','pz-row'],
  ['drill',async b=>{await b.open();await LY.drivers.own.states['drill'](b);},'drill-row','drill-row'],
  ['drill-analysis',async b=>{await b.open();await LY.drivers.own.states['drill-analysis'](b);},'rev-toolbar','rev-toolbar'],
  ['tactics',async b=>{await b.open();await D.states['tactics'](b);},'tactics-row','tactics-row'],
  ['strategy',async b=>{await b.open();await D.states['tactics'](b);await b.tapText(/^Strategy$/);await b.settle(600);},'strat-next','tactics-row'],
  ['lesson',async b=>{await b.open();await D.states['demo-m4'](b);},'lesson-icon-row','lesson-icon-row'],
  // batch 17 LY19: THE GALLERY'S GAME (opponent 'demo'), which his Recording B showed about 47 above the others.
  // WHY THIS ONE STAYS IN THE GALLERY, AND WHICH CARD IT USES [batch 18 QA13, jobs/five-gates-enter-their-state-by-tapping-a-dev-gallery-card-2026-10-01]:
  // the subject is the gallery's own game. No player route reaches it: chess.jsx sets the opponent 'demo' in ONE place, the gallery's _autogame
  // (`grep -c "setOpponent('demo')" chess.jsx` is 1), and LY19's fix is the 'demo' arm of _playB, so a game against the computer or Pass & Play
  // (the 'play' and 'pass-and-play' rows above, the player's routes) cannot see that arm at all. What moved is the CARD: this was
  // b.card('PLY',0) waited 9 s to its step PLY-2, a card in Kunal's ask queue, which QA47 flushes; it is now the harness's own state card k8
  // ("Not things I need from you", pinned by gates 15 and 249 STATE_IDS), which calls the same _autogame(['e4','e5','Nf3','Nc6']). The read is
  // taken at the same moment of the game as before: the card's game starts on the tap (PLY-2 started 8 s after its tap and was read 1 s later),
  // so 1 s after the tap plus the row's own settle - two of the four moves played.
  ['gallery-game',async b=>{await b.open();await b.card('k8',1000);},'play-toolbar','play-toolbar'],
];
const READ=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const r1=v=>Math.round(v*10)/10;
  const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return null;return {x:r1(r.left),t:r1(r.top),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const q=k=>{for(const e of document.querySelectorAll('[data-ct="'+k+'"]')){const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')continue;const r=R(e);if(r)return r;}return null;};
  const parts={};for(const k of ['rev-toolbar','play-toolbar','pz-row','drill-row','tactics-row','strat-next','lesson-icon-row','eval-graph','strip-row','pbar-top','moves-panel'])parts[k]=q(k);
  return {vw:innerWidth,vh:innerHeight,board:R(g),parts};};
const tops={};
L.run(async()=>{const known=require('../drive/switch-names');
  if(!known(L,'CT_G990_ONLY',SCREENS.map(s=>s[0]).concat('q19','q21'))||!known(L,'CT_G990_GEOS',['kunal761','app','390','se'],{also:(g)=>!!L.GEOS[g],more:'the other sizes of gates/lib.js'}))return;   // a name it does not have ends the test red, in one sentence
  await L.serve();const together=[];   // two first launches at once would each start the bundle's server
  for(const geo of GEOS){const tall=geo!=='se';const mine=[];
    for(const [nm,go,marker,foot] of SCREENS){if(ONLY.length&&!ONLY.includes(nm))continue;const T=geo+' '+nm+': ';
      mine.push(ST.play(geo+' '+nm,async()=>{
      const b=await LAUNCH(geo,'g990-'+geo+'-'+nm);let err=null,m=null;
      try{await go(b);await b.settle(1400);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,160);}
      const ok=!err&&!!m&&!!m.board&&!!m.parts[marker];
      L.say(ok,T+'TC-R555bh-a PRECONDITION the screen was reached with its board and its '+marker+(err?' ('+err+')':''),m&&{board:m.board,marker:m.parts[marker]});
      if(!ok){await b.browser.close();return;}
      const bd=m.board;tops[geo+' '+nm]=bd.t;
      if(nm==='gallery-game'&&!tall){L.say(bd.w>=288-0.5,T+'TC-R555bh-b the gallery\'s game at a short phone: the board is '+bd.w+' of '+m.vw+' wide (288 at least, 280 before LY19)',bd);
        L.note(T+'TC-R555bh-b NOT ASSERTED at the full width: the measured steps (playUpPP) reach 320 here but paint a 288 frame first when a game is entered straight from the gallery (gate 330 TC-R555pe-c) - open, LY19 report');}
      else L.say(Math.abs(bd.w-m.vw)<=0.5&&Math.abs(bd.x)<=0.5,T+'TC-R555bh-b the board is the full width: '+bd.w+' of '+m.vw+' at x '+bd.x,bd);
      if(geo==='app'&&APP_OPEN[nm]){delete tops[geo+' '+nm];L.note(T+'TC-R555bh-c NOT ASSERTED in the Home Screen app: the board\'s top is '+bd.t+' of 226 - '+APP_OPEN[nm]);await b.browser.close();return;}
      if(tall)L.say(Math.abs(bd.t-TARGET)<=1,T+'TC-R555bh-c the board\'s top is '+bd.t+' (226 within 1)'+(geo==='app'?' from the top of the 812 screen, in the Home Screen app (LY19)':''),bd);
      else{const f=m.parts[foot];
        L.say(bd.t<=TARGET+1&&!!f&&f.b<=m.vh+0.5,T+'TC-R555bh-d short screen: the top '+bd.t+' is at or above 226 and the foot row ('+foot+') ends at '+(f&&f.b)+' on the '+m.vh+' screen',{board:bd,foot:f});}
      if(tall){const p=m.parts;
        if(nm==='review'){L.say(!!p['eval-graph']&&!!p['strip-row']&&!!p['pbar-top']&&p['eval-graph'].b<=p['strip-row'].t+0.5&&p['strip-row'].b<=p['pbar-top'].t+0.5&&p['pbar-top'].b<=bd.t,T+'TC-R555bh-f the eval graph ('+(p['eval-graph']&&p['eval-graph'].t)+'-'+(p['eval-graph']&&p['eval-graph'].b)+', '+(p['eval-graph']&&p['eval-graph'].h)+' tall), then the move strip ('+(p['strip-row']&&p['strip-row'].t)+'), then the top player bar ('+(p['pbar-top']&&p['pbar-top'].t)+'), then the board',p);}
        else if(nm==='review-analysis'||nm==='drill-analysis'){L.say(!!p['strip-row']&&!!p['pbar-top']&&p['strip-row'].b<=p['pbar-top'].t+0.5&&p['pbar-top'].b<=bd.t,T+'TC-R555bh-f the move strip ('+(p['strip-row']&&p['strip-row'].t)+') sits above the top player bar ('+(p['pbar-top']&&p['pbar-top'].t)+')',p);}
        else if(nm==='play'||nm==='pass-and-play'||nm==='gallery-game'){L.say(!!p['moves-panel']&&!!p['pbar-top']&&p['moves-panel'].b<=p['pbar-top'].t+0.5&&p['pbar-top'].b<=bd.t,T+'TC-R555bh-f the moves box ('+(p['moves-panel']&&p['moves-panel'].t)+'-'+(p['moves-panel']&&p['moves-panel'].b)+') is above the top player bar ('+(p['pbar-top']&&p['pbar-top'].t)+')',p);}
        else if(nm!=='lesson'){const f=m.parts[foot];L.say(!!f&&f.t>=bd.t+bd.h-0.5&&f.t-(bd.t+bd.h)<=12,T+'TC-R555bh-f the button row ('+foot+') sits right under the board: '+(f&&Math.round((f.t-(bd.t+bd.h))*10)/10)+' under it (12 at most)',{board:bd,row:f});}
      }
      L.say(b.errs.length===0,T+'TC-R555bh zero app errors',b.errs.slice(0,3));
      await b.browser.close();}));}
    if(tall&&!ONLY.length)together.push(Promise.all(mine).then(()=>{const ts=Object.keys(tops).filter(k=>k.startsWith(geo+' ')).map(k=>tops[k]);
      const want=SCREENS.filter(([nm])=>!(geo==='app'&&APP_OPEN[nm])).length;
      L.say(ts.length===want&&Math.max(...ts)-Math.min(...ts)<=1,geo+': TC-R555bh-e every screen\'s board starts at one height: '+ts.length+' of '+want+' screens read, tops '+ts.join(', '),tops);}
    ));
  }
  // ── q19 and q21 [#555 B2]: read at the two tall phones, where the room above the board is given
  const RQ=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
    const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r1(r.left),t:r1(r.top),b:r1(r.bottom),w:r1(r.width),h:r1(r.height),sh:e.scrollHeight,ch:e.clientHeight};};
    const q=k=>R(document.querySelector('[data-ct="'+k+'"]'));const slot=document.querySelector('[data-ct="rev-graph-top"]');
    const inSlot=k=>{const e=document.querySelector('[data-ct="'+k+'"]');return !!(e&&slot&&slot.contains(e));};
    const tx=document.querySelector('[data-ct="rev-why-txt"]');const cs=tx&&getComputedStyle(tx);
    return {vw:innerWidth,vh:innerHeight,board:R(g),slot:R(slot),head:q('rev-head'),strip:q('strip-row'),box:q('rev-engline-top'),lab:q('rev-engline-label'),eng:q('rev-engline'),labIn:inSlot('rev-engline-label'),engIn:inSlot('rev-engline'),
      engN:document.querySelectorAll('[data-ct="rev-engline"]').length,txt:R(tx),txtVis:!!tx&&cs.visibility!=='hidden'&&cs.display!=='none',graph:q('eval-graph')};};
  const QGEOS=GEOS.filter(g=>g!=='se'&&g!=='app');   /* LY19: Review's analysis is open in the app (APP_OPEN) */
  if(!ONLY.length||ONLY.includes('q19'))for(const geo of QGEOS)for(const [nm,go] of [['review-analysis',async b=>{await R.states['analysis'](b);}],['drill-analysis',async b=>{await b.open();await LY.drivers.own.states['drill-analysis'](b);}]])ST.play('q19 '+geo+' '+nm,async()=>{
    const T=geo+' '+nm+': ';const b=await L.launch({geo,name:'g990q19-'+geo+'-'+nm,store:{ct_pool:'3'}});let m=null,err=null;
    try{await go(b);await b.settle(2500);m=await b.page.evaluate(RQ);}catch(e){err=String(e).slice(0,160);}
    const ok=!err&&!!m&&!!m.board&&!!m.slot;
    L.say(ok,T+'TC-R555q19 PRECONDITION the analysis board was reached with its board and the room above it'+(err?' ('+err+')':''),m&&{board:m.board,slot:m.slot});
    if(ok){const bd=m.board;
      L.say(m.labIn&&m.engIn&&m.engN===1&&!!m.lab&&!!m.eng&&m.lab.b<=m.eng.t+3&&m.eng.b<=m.slot.b+0.5&&m.lab.t>=m.slot.t-0.5&&m.slot.b<=bd.t,T+'TC-R555q19 the engine\'s line - caption '+(m.lab&&m.lab.t)+', line '+(m.eng&&m.eng.t)+'-'+(m.eng&&m.eng.b)+' - is in the room above the board ('+m.slot.t+'-'+m.slot.b+', the board at '+bd.t+') and nowhere else ('+m.engN+' drawn)',{lab:m.lab,eng:m.eng,slot:m.slot,labIn:m.labIn,engIn:m.engIn,engN:m.engN});
      L.say(!!m.box&&m.box.sh<=m.box.ch+1,T+'TC-R555q19 the engine\'s line is whole in its room: nothing scrolled out of it ('+(m.box&&m.box.sh)+' of '+(m.box&&m.box.ch)+')',m.box);
      L.say(!!m.txt&&m.txtVis&&m.txt.h>=16&&m.txt.t>=bd.b-0.5&&m.txt.b<=m.vh+0.5,T+'TC-R555q19 the move\'s sentence keeps the band under the board: '+(m.txt?m.txt.t+'-'+m.txt.b+', '+m.txt.h+' tall':'none')+' under the board\'s foot '+bd.b+', on the '+m.vh+' screen',{txt:m.txt,board:bd});
      L.say(Math.abs(bd.t-TARGET)<=1&&Math.abs(bd.w-m.vw)<=0.5,T+'TC-R555q19 the board stays at 226 and the full width: '+bd.w+' at '+bd.t,bd);}
    L.say(b.errs.length===0,T+'TC-R555q19 zero app errors',b.errs.slice(0,3));await b.browser.close();}
  );
  if(!ONLY.length||ONLY.includes('q21'))for(const geo of QGEOS)ST.play('q21 '+geo,async()=>{
    const T=geo+' review, the eval graph off: ';const b=await L.launch({geo,name:'g990q21-'+geo,store:{ct_pool:'3',ct_graphsize:'none',ct_evalgraph:'0'}});let m=null,err=null;
    try{await R.states['moves-ply10'](b);await b.settle(1800);m=await b.page.evaluate(RQ);}catch(e){err=String(e).slice(0,160);}
    const ok=!err&&!!m&&!!m.board&&!!m.head&&!!m.strip;
    L.say(ok&&!m.graph,T+'TC-R555q21a PRECONDITION Review was reached with its top row, its move strip and its board, and no eval graph is drawn'+(err?' ('+err+')':''),m&&{board:m.board,head:m.head,strip:m.strip,graph:m.graph});
    if(ok){const bd=m.board,gap=Math.round((m.strip.t-m.head.b)*10)/10;
      L.say(!!m.slot&&m.slot.h>=59&&m.strip.t>=m.slot.b-0.5,T+'TC-R555q21a (LY23) the room above the strip stays open with the graph off: it holds '+(m.slot?m.slot.h:0)+' (59 or more, empty) and the move strip starts at '+m.strip.t+' under it (the top row ends at '+m.head.b+', '+gap+' over the strip)',{slot:m.slot,head:m.head,strip:m.strip});
      L.say(Math.abs(bd.w-m.vw)<=0.5&&Math.abs(bd.x)<=0.5&&Math.abs(bd.t-TARGET)<=1,T+'TC-R555q21a (LY23) the board is the full width and holds 226: '+bd.w+' at '+bd.t,bd);}
    L.say(b.errs.length===0,T+'TC-R555q21a zero app errors',b.errs.slice(0,3));await b.browser.close();}
  );
  await Promise.all(together);await ST.all();
});
