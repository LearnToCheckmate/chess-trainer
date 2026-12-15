'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: the one launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/362-gallery-new-look-cards-walk-to-their-end.js (placeholder number; the lead numbers it) - THE SEVEN GALLERY CARDS #555 ADDED
// (10 BRD .. 16 LNG) PLAY EVERY CHECK, CAPTIONED, OVER THE SCREEN EACH CHECK NAMES, AND PLAY ALL WALKS THEM TO RECORDING COMPLETE. TC-GL-030..034.
//
// WHY [#555 B2; jobs/preview-gallery-cards-for-every-look-batch-15-left-waiting-on-him-2026-12-04 (job 54) and jobs/load-the-550-phone-checks-into-
// the-preview-gallery-2026-11-16 (job 10)]: his rule of 16 Nov 2026 - anything he needs to check is set up in the Preview gallery first, so all he
// does is record. A recording is only worth anything if every check's caption shows, in order, over the screen that check is about, and the
// walk runs to its end. Gate 250 holds that for the five batch-15 cards and gates 15 and 249 walk cards 1-9; THIS gate walks the seven cards
// #555 added, because one gate walking all sixteen would pass the 900 s gates.sh gives a gate (gates 15 and 249 ran 640-670 s over the nine).
// WHAT IT READS: the bundle under test (CT_APP) at 375x761 with his insets (kunal761), Play all tapped with ct_walkfrom '9' (chess.jsx _runAll's
// segment seam: start at card 10), the drills seeded with three legal cards each (gate 250's), and his stored games seeded with the two games
// KEV and LNG open (chess.com 184179360928 from gates/fixtures/chesscom-panels.json and 174055211202 from gates/fixtures/kunal/kunal-40.pgn),
// so their steps have something to open. The instruction bar ([data-ct="rec-cap"]) is read every 250 ms.
//  TC-GL-030 PRECONDITION the gallery offers Play all and the segment starts at card 10: the first caption reads '1/7 · BRD'.
//  TC-GL-031 per card, every step's caption appears in the card's order, with the words this file pins for it.
//  TC-GL-032 per step, the screen it names is on show under its caption ('any' sample, or the 'last' one where the point is a thing gone).
//  TC-GL-033 the walk reaches RECORDING COMPLETE with all seven cards seen, in order.
//  TC-GL-034 zero app errors (beyond the one allowed engine trap).
// WHAT IT DOES NOT DO: the frame recorder, the settled-board shrink check and the page-scroll check of gates 15 and 249 (their walk loop) do not
// run over these seven; several of them walk lists that scroll by design (the Review list, the Puzzles road). Steps that need him (turn the
// phone sideways, solve a card) are captioned and pinned like any other; what he sees then is his.
// CONTROL-RECORD: c54ab4ee 2026-12-10 total=85 red=81 scope=trial:3b847e668ab5 how=(run at a25615e2) #555 B2 (job 54), THE SUBJECT REMOVED: 0cc97027's chess.jsx, which has none of the seven cards and no walk seam (Play all walks cards 1-9 from the top) - every caption, screen and order line red; the two PRECONDITION lines, the Play all line and zero errors green. The tree at d56f7dd0 (trial ec96fc3c958e) reads 85 pass, 0 fail in 494 s
// CONTROL-RECORD: 68526f78 2026-12-15 total=16 red=3 scope=trial:292011995a53 how=(env CT_362_NOLIST=1, run at 68526f78 gate text) QA35, THE SUBJECT REMOVED: the shipped #556 bundle, whose KEV and LNG cards look for their game in the loaded list only - his phone's list holds neither game, so KEV-1 (the page text with the caption taken out has no Kevitsch), KEV-2 (no summary) and LNG-1 (no 'of 103' waiting line) are red; the walk, captions and zero errors green. The tree with the games carried (trial 8ea95a32b55b) reads 16 pass, 0 fail in 125 s
// CONTROL-RECORD: 821ad583 2026-12-15 total=29 red=2 scope=trial:8ea95a32b55b how=(env CT_362_REVIEWED=1) QA36, THE SUBJECT REMOVED: the QA35 tree, whose RVX card does not set his stored review of the Opera Game aside - the game opens from the cache, RVX-1 never shows the waiting line (no ana-progress in 191 samples) and the stored review is rewritten by the card, so 'his stored review is back exactly as it was' is red. The tree with the aside (trial bcd15c1609d4) reads 29 pass, 0 fail in 116 s
// SELECTOR-OPENED: ask-sheet reading=presence B6 batch 17: step RVX-7's check is this hook present at that step of the card's walk
// SELECTOR-OPENED: pz-go reading=presence B6 batch 17: step BRD-2's check is this hook present at that step of the card's walk
// SELECTOR-OPENED: pz-types reading=presence B6 batch 17: step BRD-7's check is this hook present at that step of the card's walk
// SELECTOR-OPENED: tactics-count-txt reading=presence B6 batch 17: step BRD-5's check reads Motif 1 of 13 through this hook
const L=require('../lib');const fs=require('fs');const path=require('path');
const vis=`const vis=(e)=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';};`;
const q=(sel)=>`(()=>{${vis}return [...document.querySelectorAll('${sel}')].some(vis);})()`;
const txt=(re)=>`(()=>{const r=document.getElementById('root');if(!r)return false;const c=document.querySelector('[data-ct="rec-cap"]');const all=r.innerText||'';const cap=c&&r.contains(c)?(c.innerText||''):'';return ${re}.test(cap?all.split(cap).join(' '):all);})()`;
const board=`(()=>[...document.querySelectorAll('div')].some(d=>/repeat\\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100))()`;
const noTabs=`(()=>{${vis}return ![...document.querySelectorAll('[data-ct="tabbar"]')].some(vis);})()`;
const and=(...a)=>`(${a.join('&&')})`;
const NOLIST=process.env.CT_362_NOLIST==='1';   /* QA35, see below */
const REVIEWED=process.env.CT_362_REVIEWED==='1';   /* QA36, see below */
const CARDS_ALL=[
 {id:'BRD',steps:[
  {id:'BRD-1',w:/^Puzzles: the board at the one height, full width, no tab bar/,chk:and(board,noTabs,q('[data-ct="pz-count"]'))},
  {id:'BRD-2',w:/^Tap the puzzle count: a box to type a puzzle number$/,chk:q('[data-ct="pz-go"]')},
  {id:'BRD-3',w:/^A game against the computer: the board at the same height, no tab bar$/,chk:and(noTabs,q('[data-ct="play-toolbar"],[data-ct="play-ctlrow"]'))},
  {id:'BRD-4',w:/^King and Queen Mate nine moves in: the method note whole/,chk:`(()=>{const e=document.querySelector('[data-ct="lesson-name"]');return !!e&&/King & Queen Mate/.test(e.innerText||'');})()`},
  {id:'BRD-5',w:/^Tactics: Back, Previous, Motif 1 of 13 over its name/,chk:`(()=>{const e=document.querySelector('[data-ct="tactics-count-txt"]');return !!e&&/Motif 1 of 13/.test(e.innerText||'');})()`},
  {id:'BRD-6',w:/^Strategy, from the switch in the card/,chk:q('[data-ct="tactics-strat-text"]')},
  {id:'BRD-7',w:/^Practice your mistakes: the row of types above the board/,chk:q('[data-ct="pz-types"]')},
  {id:'BRD-9',w:/^End of card$/,end:true},
 ]},
 {id:'RVX',steps:[
  {id:'RVX-1',w:/^While it analyses: the board plays the game from move 1/,chk:txt('/analy[sz]|engine|Loading/i')},
  {id:'RVX-2',w:/^Summary: the zero counts and the word no easy to read; each Skills number a full tap$/,chk:q('[data-ct="rev-skills"]')},
  {id:'RVX-3',w:/^The start position: no empty band around the board$/,chk:and(board,q('[data-ct="strip-row"]'))},
  {id:'RVX-4',w:/^Move 4 for Black, the graph on Full: the board full width; the three line cards in one row/,chk:`(()=>{const c=[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(e=>e.getBoundingClientRect().width>1);return c.length===3&&new Set(c.map(e=>Math.round(e.getBoundingClientRect().top))).size===1;})()`},
  {id:'RVX-5',w:/^Next key moment: it lands on a graded move, never on a book move$/,chk:board},
  {id:'RVX-6',w:/^The grade sheet: its close X on the move's own line/,chk:q('[data-ct="rev-grade-close"]')},
  {id:'RVX-7',w:/^Ask why: the sheet with its question box/,chk:q('[data-ct="ask-sheet"]')},
  {id:'RVX-8',w:/^The last move, 17\.Rd8 mate: no result card on the board/,chk:`(()=>{const n=document.querySelector('[data-ct="rev-lines-none"]');return !!n&&/Checkmate/.test(n.innerText||'');})()`},
  {id:'RVX-10',w:/^End of card$/,end:true},
 ]},
 {id:'HOM',steps:[
  {id:'HOM-1',w:/^Home at full size: nothing shrunk, spread evenly down to the tab bar/,chk:q('[data-ct="home-col"]')},
  {id:'HOM-2',w:/^The Review list: each account a chip at the top; the tab labels whole words/,chk:and(q('[data-ct="games-section"]'),q('[data-ct="acct-chip"]'))},
  {id:'HOM-3',w:/^Your game cards: your brilliant moves marked/,chk:q('[data-ct="game-row"]')},
  {id:'HOM-4',w:/^The Puzzles road: the locked rank names easy to read$/,chk:q('[data-ct="pz-road"]')},
  {id:'HOM-5',w:/^End of card$/,end:true},
 ]},
 {id:'BRX',steps:[
  {id:'BRX-1',w:/^Your brilliant moves: play the brilliant move yourself now$/,chk:q('[data-ct="drill-counter"]')},
  {id:'BRX-2',w:/^Solved: the Brilliant !! on its square/},
  {id:'BRX-3',w:/^Tap the circled Play: the line plays out on the board$/},
  {id:'BRX-4',w:/^Now play on with a weak move: it is named with why, marked \?\?/},
  {id:'BRX-5',w:/^End of card$/,end:true},
 ]},
 {id:'DSX',steps:[
  {id:'DSX-1',w:/^The Review list: one centered column/,chk:q('[data-ct="games-section"]')},
  {id:'DSX-2',w:/^Discover, the openings list: one centered group$/,chk:txt('/Opening/')},
  {id:'DSX-3',w:/^A lesson's practice: the board as tall as the window allows$/,chk:board},
  {id:'DSX-4',w:/^Play setup: the sheet whole, nothing scrolling$/,chk:q('[data-ct="setup-sheet"]')},
  {id:'DSX-5',w:/^A reviewed game \(about 45 seconds the first time\)/,chk:txt('/analy[sz]|engine|Loading|Opera|Morphy/i')},
  {id:'DSX-6',w:/^Its More sheet: every row on screen, nothing scrolling$/,chk:q('[data-ct="rev-sheet"]')},
  {id:'DSX-7',w:/^End of card$/,end:true},
 ]},
 {id:'KEV',steps:[
  {id:'KEV-1',w:/^Your game against Kevitsch opens from your list and is analyzed$/,chk:txt('/Kevitsch/')}   /* QA35: read with the caption taken out - the caption itself says Kevitsch, so the old read passed on the Review list alone (the control on the shipped bundle showed it) */,
  {id:'KEV-2',w:/^The summary: both players' grade rows and accuracies, beside chess\.com's 58\.8 and 47\.5$/,chk:`(()=>{const s=document.querySelector('[data-ct="rev-summary"]');return !!s&&/Kevitsch/.test(s.innerText||'');})()`},
  {id:'KEV-3',w:/^End of card$/,end:true},
 ]},
 {id:'LNG',steps:[
  {id:'LNG-1',w:/^Your 103-move game opens from your list: the waiting line counts the moves$/,chk:txt('/of 103/')},
  {id:'LNG-2',w:/^Keep recording past move 68 of 103 until the summary shows\. End of card$/,end:true},
 ]},
];
const CARDS=NOLIST?CARDS_ALL.filter(c=>c.id==='KEV'||c.id==='LNG'):(REVIEWED?CARDS_ALL.filter(c=>c.id==='RVX').map(c=>({id:c.id,steps:c.steps.map(st=>st.id==='RVX-1'?Object.assign({},st,{chk:q('[data-ct="ana-progress"]')}):st)})):CARDS_ALL);   /* QA36: on his phone RVX-1 is read by the waiting line's own hook (the old read, 'analy|engine|Loading' in the page text, is also satisfied by a finished review's screen) */
// gate 250's drill seed: black king e8, a white queen on rank 2, the answer is the queen up its file
const SEED=['a','b','c'].map((f,i)=>{const fi='abcdefgh'.indexOf(f);const r2=(fi>0?String(fi):'')+'Q'+(7-fi>0?String(7-fi):'');return {fen:'4k3/8/8/8/8/8/'+r2+'/4K3 w - - 0 1',uci:f+'2'+f+'7'};});
const rows=(label)=>SEED.map((s,i)=>({fen:s.fen,uci:s.uci,label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the king (card '+(i+1)+')',hint:'look up the file (card '+(i+1)+')',wc:label==='Blunder'?{g:'Blunder',drop:25}:undefined}));
const hdr=(p,k)=>{const m=new RegExp('\\['+k+' "([^"]*)"\\]').exec(p);return m?m[1]:'';};
const KEVP=(()=>{const t=fs.readFileSync(path.join(__dirname,'..','fixtures','chesscom-panels.json'),'utf8');const m=/"pgn": "((?:[^"\\]|\\.)*184179360928(?:[^"\\]|\\.)*)"/.exec(t);return m?JSON.parse('"'+m[1]+'"'):null;})();
const LNGP=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).find(g=>/174055211202/.test(g))||null;
const game=(p,date)=>({src:'cc',acct:'alpha',white:hdr(p,'White'),black:hdr(p,'Black'),wr:'win',tc:'blitz',date,pgn:p});
const GAMES=[KEVP&&game(KEVP,1758494831000),LNGP&&game(LNGP,1757139490000)].filter(Boolean);
/* QA35 (jobs/gallery-cards-kev-and-lng-never-open-their-games-on-his-phone-2026-12-15): CT_362_NOLIST=1 is HIS PHONE - a loaded list that holds neither KEV nor LNG (his goes back to Nov 14; the games are 21 and 5 Sep). The walk then starts at card 15 and walks KEV and LNG only, and each must open its own game. */
/* QA36 (jobs/gallery-analysis-wait-steps-skip-on-his-phone-2026-12-15): CT_362_REVIEWED=1 is HIS PHONE the other way round - the Opera Game is already reviewed there (gates/fixtures/opera-review-cache.json is a real review of it, ct_evalcache as the app wrote it). The walk runs card 11, RVX, alone: RVX-1 must still show the waiting line, and when Play all is done his stored review is back, unchanged, and nothing is left aside. */
const OPCACHE=REVIEWED?JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','opera-review-cache.json'),'utf8')):null;
/* QA39 (batch 17, B6): BRD-8 and RVX-9 (the sideways steps) moved to card 17 SDW, gate 374; ct_walkn keeps this walk off card 17 (gate 374
   walks it): '7' for cards 10-16, '2' for KEV and LNG under CT_362_NOLIST */
const STORE={ct_pool:'3',ct_walkfrom:NOLIST?'14':(REVIEWED?'10':'9'),ct_walkn:NOLIST?'2':'7',...(REVIEWED?{ct_walkn:'1',ct_evalcache:OPCACHE.ct_evalcache,ct_anapart:OPCACHE.ct_anapart}:{}),ct_mymistakes:rows('Blunder'),ct_mybrilliancies:rows('Brilliant'),ct_bril_reset_v1:'1',ct_bril_lib:'0',
  ct_ccuser:'',ct_liuser:'',ct_accts:NOLIST?[]:['cc:alpha'],ct_acctgames:NOLIST?{}:{'cc:alpha':GAMES}};
const CAP=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rec-cap"]');if(!e)return null;const d=e.querySelectorAll(':scope > div');
  const head=d.length>=2?(d[d.length-2].innerText||''):'';const body=d.length>=1?(d[d.length-1].innerText||''):'';return {head:head.replace(/\s+/g,' ').trim(),body:body.replace(/\s+/g,' ').trim()};});
L.run(async()=>{
  L.say(GAMES.length===2,'TC-GL-030 PRECONDITION both of his games KEV and LNG open are read from the fixtures ('+GAMES.length+' of 2)');
  const geo='kunal761';const T='375x761: ';
  const b=await L.launch(L.geoOpts({geo,name:'g996',store:STORE}));await b.open();
  await b.home();let opened=false;try{const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.settle(500);opened=true;}catch(e){}
  const pab=b.page.locator('button',{hasText:/^Play( all \d+)? \(screen-record this\)$/});const pabN=opened?await pab.count():0;
  if(!L.say(pabN>0,T+'TC-GL-030 PRECONDITION the gallery offers Play all ('+pabN+')')){await b.close();return;}
  await pab.first().click();const t0=Date.now();
  const seen=[];const res={};let done=false;let firstHead=null;
  while(Date.now()-t0<720000){
    const c=await CAP(b).catch(()=>null);
    if(c&&/RECORDING COMPLETE/i.test(c.body)){done=true;break;}
    if(c){if(firstHead===null&&/\u00b7\s1\/\d+\s\u00b7/.test(c.head))firstHead=c.head;
      const m=/\u00b7\s([A-Z]{3}-\d+)\s\u00b7/.exec(' '+c.head+' ');const sid=m?m[1]:null;
      if(sid&&(!seen.length||seen[seen.length-1].id!==sid))seen.push({id:sid,words:c.body,at:Date.now()-t0});
      const st=sid&&CARDS.flatMap(x=>x.steps).find(s=>s.id===sid);
      if(st&&st.chk){const v=await b.page.evaluate(st.chk).catch(()=>false);const r=res[sid]||(res[sid]={any:false,last:false,n:0});r.n++;if(v)r.any=true;r.last=!!v;}}
    await b.settle(250);
  }
  if(REVIEWED)L.say(!!firstHead&&/\u00b7\s1\/1\s\u00b7\sRVX/.test(firstHead),T+'TC-GL-030 (his phone: the Opera Game already reviewed) the walk is card 11, RVX, alone ("'+firstHead+'")');
  else if(NOLIST)L.say(!!firstHead&&/\u00b7\s1\/2\s\u00b7\sKEV/.test(firstHead),T+'TC-GL-030 (his phone: no games in the loaded list) the walk starts at card 15, KEV, as the first of two ("'+firstHead+'")');
  else L.say(!!firstHead&&/\u00b7\s1\/7\s\u00b7\sBRD/.test(firstHead),T+'TC-GL-030 the walk starts at card 10, BRD, as the first of seven ("'+firstHead+'")');
  for(const C of CARDS){const tag=T+C.id+': ';
    const ids=seen.filter(s=>s.id.split('-')[0]===C.id).map(s=>s.id);const want=C.steps.map(s=>s.id);
    L.say(JSON.stringify(ids)===JSON.stringify(want),tag+'TC-GL-031 every step\'s caption showed, in the card\'s order ('+ids.length+' of '+want.length+': '+ids.join(',')+')');
    for(const st of C.steps){const s=seen.find(x=>x.id===st.id);
      L.say(!!s&&st.w.test(s.words),tag+'TC-GL-031 '+st.id+' is captioned with the words that name its check',{want:String(st.w),got:s?s.words:null});
      if(st.chk){const r=res[st.id];L.say(!!r&&(st.mode==='last'?r.last:r.any),tag+'TC-GL-032 '+st.id+' plays over the screen its caption names ('+(r?r.n:0)+' samples)',{r});}}
  }
  const order=[...new Set(seen.map(s=>s.id.split('-')[0]))];
  L.say(done&&JSON.stringify(order)===JSON.stringify(CARDS.map(c=>c.id)),T+'TC-GL-033 Play all reaches RECORDING COMPLETE having walked the seven cards in order ('+order.join(',')+'; '+Math.round((Date.now()-t0)/1000)+' s)',{done,order});
  if(REVIEWED){const ls=await b.page.evaluate(()=>({ec:localStorage.getItem('ct_evalcache'),ap:localStorage.getItem('ct_anapart'),aside:localStorage.getItem('ct_galaside')}));
    const got=JSON.parse(ls.ec||'{}');const same=Object.keys(OPCACHE.ct_evalcache).length>0&&Object.keys(OPCACHE.ct_evalcache).every(k=>JSON.stringify(got[k])===JSON.stringify(OPCACHE.ct_evalcache[k]));
    L.say(Object.keys(OPCACHE.ct_evalcache).length>0,T+'TC-GL-035 PRECONDITION the seeded store holds a review of the game ('+Object.keys(OPCACHE.ct_evalcache).length+' entry)');
    L.say(same,T+'TC-GL-035 when Play all is done his stored review of the game is back exactly as it was ('+Object.keys(got).length+' in the cache)');
    L.say(ls.aside===null,T+'TC-GL-035 nothing is left aside ('+(ls.aside===null?'ct_galaside absent':'ct_galaside present')+')');}
  L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'TC-GL-034 zero app errors across the walk',b.errs.slice(0,3));
  await b.close();
},'362-gallery-new-look-cards-walk-to-their-end');
