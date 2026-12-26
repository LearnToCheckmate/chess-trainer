'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the six common Android screens, upright and held sideways, as Chrome shows a page on them: L.ANDROID in
// gates/lib.js, twelve pages from 360x512 to 1280x632, and L.FOLD, one folding phone closed and open, each with where its numbers were read; the screens without a board on two more, L.SMALLTAB (a small
// tablet both ways). Block G has five of them and four of Safari's and the store's (A.START). Blocks B and O run on one (360x672).
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool 2, so the app runs its POOLED Stockfish path; the single-worker and built-in fallbacks are not run here.
// The lines read boxes and which screen is in front, not what the engine says.
// gates/regress/515-every-screen-fits-common-android-phones-and-back-works.js - EVERY SCREEN FITS THE COMMON ANDROID PHONES, AND BACK WORKS. Story US-R328, cases TC-WB6a to TC-WB6w.
//
// WHY [batch 18 WB6; jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23]. His order of 19 Dec 2026 (question 217): the website, then Google Play. On an Android phone the
// app's page is what Chrome leaves: 512 of 640, and 280 when a small phone is held sideways. Found first, on the tree before: held sideways a game's button row was cut to 24 of its 44, Puzzles'
// two rows were off the foot, and so was Review's; upright on the smallest a game's board was 304 of 360 and Tactics' 282; on an open foldable a game's board was 377 of 673.
//
// BLOCK W, THE WALK. Each screen is reached once, by real taps, then read on each of the fourteen pages:
//  TC-WB6a DENOMINATOR the screen is there, with its board where it has one, on all fourteen pages (its own line: a screen that was not reached proves nothing)
//  TC-WB6b nothing on it is cut, covered or off the page (gates/drive/layout.js, the reading of gates 177 and 178), and on a board screen the page and the column beside the board hold all of
//          it without scrolling; and no word stands behind the tab bar where nothing brings it up
//  TC-WB6c no word is drawn under 12 points (gates/drive/drawn.js: the stated size times every scale round it)
//  TC-WB6d every control a finger meets takes a tap over 44 by 44, or stands in STAY with its reason
//  TC-WB6e the board is at its limit: upright the page's full width, held sideways its full height, or what LIMIT names for the page where the rows round it need the room
// BLOCK G, A GAME STARTED ON ITS PAGE [B50, 24 Dec 2026; the final read's layout-home-1 and -7]. Pass & Play and a game against the computer are started on seven upright pages that have their size from
// the start (A.START), one of them with a clock too and one with the evaluation bar at the left of its board; a move is made, and the computer answers:
//  TC-WB6r DENOMINATOR the game is there with its board   TC-WB6s the board is at its limit, and nothing is cut, small or under 12   TC-WB6t in every painted frame the board stood in one place, at one size
// An online game (with a clock at 360x512 and 375x553, over days at 375x553, 375x667, 393x659, 320x568 and on his phone; his answer of 24 Dec 2026: "the main thing is that the board is always full
// size") is opened there and played to its end and past it - an offer by each, Resign, a time run out and claimed, a rematch asked for by each:
//  TC-WB6u on the first three its list of moves stands behind the Moves button, on the others over the board as before   TC-WB6v the top row there, and the head of the list elsewhere, says whose move it is,
//  and an offer or a question with its buttons in the row   TC-WB6w through all of it nothing outside those words moves (a game over days gave up to 96 points of its board at each turn, came down by 40
//  at its end, and went up and down by 7 to 48 on his phone)
// BLOCK B, BACK. Every sheet and screen the app counts as a step (navSheets and navPlace in chess.jsx) is opened by real taps and the system Back pressed until it leaves the app:
//  TC-WB6f DENOMINATOR the sheet is in front   TC-WB6g one Back closes it and the screen it was opened from is in front   TC-WB6h then one screen a press, Home, and out of the app
// BLOCK F, THE PHONE THAT FOLDS (Google Play asks from April 2027 that an app keeps its place when the phone is folded, turned or resized: developer.android.com, 18 Nov 2026, read 23 Dec 2026).
// A game, a lesson, a puzzle with its hint open and a review, reached on the closed screen (344x802), then the window is the open one (690x749) and the closed one again:
//  TC-WB6n DENOMINATOR it is there with its words   TC-WB6o opened, the same pieces, way round and words, and the whole board on the screen   TC-WB6p closed again, as it was, the board in its place
// BLOCK O, THE ADDRESS. ?open=play, puzzles, review and discover open that screen as the tile on Home does (the entries of the app's icon on Android):
//  TC-WB6i each of the four opens its screen   TC-WB6j a word it does not know, and no word, open Home   TC-WB6k ?review= wins where both are there   TC-WB6l the word leaves the address, so a
//  reload is Home and Back does not open it again   TC-WB6m zero app errors
// KNOW ITS LIMIT: Chromium at the page sizes, not a phone; Android's own Back is the browser's history step here (gate 471 says what is owed on a real one).
// THE BLOCKS RUN BESIDE EACH OTHER, three browsers at a time (CT_G515_LANES): one after the other they took over fifteen minutes. Every line names its screen, so the order of the lines means nothing.
// A picture is kept of a page with something wrong on it; CT_G515_SHOTS=1 keeps one of every page. What STAY, LIMIT and MEANT let pass is said at the end of a run, and an entry that nothing needed is said too.
// CT_G515_BLOCKS=<W,B,F,O,G>, CT_G515_ONLY=<regular expression on a screen or sheet> and CT_G515_PAGES=<regular expression on a page> narrow the run (a scoped run is never the whole gate).
// CONTROL-RECORD: 98b1fb7f 2026-12-25 total=29 red=6 scope=env:CT_G515_BLOCKS=G,CT_G515_PAGES=^(360x512|375x553|393x659)$,trial:b2ec457c0b50 how=#557 batch 18, B50: the break 515-a-games-cap-knows-nothing-of-its-rows: the board 280 of 360 and 321 of 375, TC-WB6s and t red
// CONTROL-RECORD: 98b1fb7f 2026-12-25 total=29 red=7 scope=env:CT_G515_BLOCKS=G,CT_G515_PAGES=^(360x512|375x553|393x659)$,trial:d7fd48a2748f how=#557 batch 18, B50: the break 515-a-games-board-grows-after-its-first-frame: TC-WB6t red, two places and two sizes
// CONTROL-RECORD: 98b1fb7f 2026-12-25 total=48 red=14 scope=env:CT_G515_BLOCKS=W and B, each its own screens,trial:6e742f5ff06d how=#557 batch 18, B50: seven breaks in one bundle, each read on its own screens: Discover, Puzzles, New game, Alerts, a puzzle's rows on a fold, the bubble's tail, a turned fold; every one red in its own lines
// CONTROL-RECORD: 5ee4c614 2026-12-25 total=10 red=4 scope=env:CT_G515_BLOCKS=G,CT_G515_ONLY=^an online game$,CT_G515_PAGES=^360x512$,trial:297be6b7038b how=#557 batch 18, B50: the break 515-an-online-games-list-stays-in-the-column: TC-WB6s 309 of 360, u, v and v red
// CONTROL-RECORD: 5ee4c614 2026-12-25 total=10 red=1 scope=env:CT_G515_BLOCKS=G,CT_G515_ONLY=^an online game$,CT_G515_PAGES=^360x512$,trial:ab681dc4cabd how=#557 batch 18, B50: the break 515-a-question-takes-a-line-of-its-own-again: TC-WB6w red, the board and the row move at Resign
// CONTROL-RECORD: 5ee4c614 2026-12-25 total=19 red=5 scope=env:CT_G515_BLOCKS=G,CT_G515_ONLY=^an online game over days$,trial:30819903ae16 how=#557 batch 18, B50: the break 515-a-game-over-days-tells-him-more-on-the-others-turn: TC-WB6w red at 375x761 (366 of 375, 54 higher) and 320x568 (192), v too
// CONTROL-RECORD: 1d4eb366 2026-12-25 total=7 red=3 scope=env:CT_G515_BLOCKS=W,CT_G515_ONLY=^the notation page$,trial:c7de5b44ebda how=#557 batch 18, B50: the tree before its mend, which the break 515-the-notation-page-asks-at-every-draw puts back: "Something went wrong" on all fourteen pages, TC-WB6a, e and m red
// CONTROL-RECORD: 5ee4c614 2026-12-25 total=5 red=1 scope=env:CT_G515_BLOCKS=G,CT_G515_ONLY=at the left,trial:6ee917caa2f1 how=#557 batch 18, B50: the break 515-the-bar-at-the-left-keeps-the-old-cap: TC-WB6s red, 289 of 353
// CONTROL-RECORD: 5ee4c614 2026-12-25 total=12 red=1 scope=env:CT_G515_BLOCKS=W,CT_G515_ONLY=^(a review|Openings)$,trial:b005a1e67738 how=#557 batch 18, B50: the break 515-reviews-seven-buttons-end-at-their-edges: TC-WB6d red on the review, 43 by 31.5 and 43 by 44
// CONTROL-RECORD: 5ee4c614 2026-12-25 total=12 red=1 scope=env:CT_G515_BLOCKS=W,CT_G515_ONLY=^(a review|Openings)$,trial:bc57a8c8e4cb how=#557 batch 18, B50: the break 515-the-list-is-as-narrow-as-a-board: TC-WB6b red on Openings at 592x280 and 752x280, the words in its search box cut
// CONTROL-RECORD: 0b642105 2026-12-25 total=16 red=9 scope=env:CT_G515_BLOCKS=O,trial:4f7dfd8fad56 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23.json, break the-word-stays-in-the-address: the word is left in the address, so a reload opens the same screen again instead of Home - red: TC-WB6l, TC-WB6j, TC-WB6k; each of them passes on the code as it stands (604 of 604 in the checks' own run, k6)
const L=require('../lib');const A=require('../drive/android'),BK=require('../drive/back'),{standIn}=require('../drive/stand-in-account');
const BLOCKS=(process.env.CT_G515_BLOCKS||'W,B,F,O,G').split(','),re=(v)=>process.env[v]?new RegExp(process.env[v]):null,ONLY=re('CT_G515_ONLY'),RPAGE=re('CT_G515_PAGES');
const LANES=Math.max(1,+process.env.CT_G515_LANES||3),SHOTS=process.env.CT_G515_SHOTS==='1';
const T='TC-WB6',few=(a,n)=>a.slice(0,n||4).join('; ')+(a.length>(n||4)?'; and '+(a.length-(n||4))+' more':'');

// ── W: each screen on the fourteen pages. Each lane that has nothing else to do takes the next screen, in a browser of its own.
const start=(k)=>L.launch({geo:'w360h672',dev:false,name:'g515-'+k,store:{ct_pool:'2'}});
const todo=BLOCKS.includes('W')?A.SCREENS.filter(s=>!ONLY||ONLY.test(s.k)):[];
async function walk(id){if(!todo.length)return;let b=await start('w'+id);
    for(let s;(s=todo.shift());){const pages=A.pagesOf(s).filter(p=>!RPAGE||RPAGE.test(p.n));if(!pages.length)continue;const bad={cut:[],under:[],small:[],board:[]};let seen=0,ctl=0,why='';
      try{await A.reach(b,s);
        for(const p of pages){await A.page(b,p);const m=await A.read(b);if(m.vw!==p.w||m.vh!==p.h)throw new Error('the page is '+m.vw+'x'+m.vh+', not '+p.n);if(!s.board||m.board)seen++;ctl+=m.n;
          const f=A.judge(s,p,m);for(const k in bad)if(f[k].length)bad[k].push(p.n+': '+few(f[k],2));if(SHOTS||Object.values(f).some(x=>x.length))await b.shot('g515-'+s.k.replace(/[^a-z0-9]+/gi,'-')+'-'+p.n);}}
      catch(e){why=String(e&&e.message||e).split('\n')[0].slice(0,200);}
      const Q=s.k+': ';
      L.say(!why&&seen===pages.length&&ctl>0,Q+T+'a DENOMINATOR it is there on '+seen+' of the '+pages.length+' pages, with '+ctl+' controls a finger meets',why||undefined);
      if(why){b.errs.length=0;try{await b.close();}catch(e){}b=await start('w'+id);continue;}
      L.say(!bad.cut.length,Q+T+'b nothing on it is cut, covered or off the page'+(s.board?', and none of it has to be scrolled to':'')+(bad.cut.length?' - '+few(bad.cut,3):''),bad.cut);
      L.say(!bad.under.length,Q+T+'c no word is drawn under 12 points'+(bad.under.length?' - '+few(bad.under,3):''),bad.under);
      L.say(!bad.small.length,Q+T+'d every control takes a tap over 44 by 44'+(bad.small.length?' - '+few(bad.small,3):''),bad.small);
      if(s.board)L.say(!bad.board.length,Q+T+'e the board is as big as the page allows'+(bad.board.length?' - '+few(bad.board,4):''),bad.board);
      L.say(b.errs.length===0,Q+T+'m zero app errors',b.errs.slice(0,3));b.errs.length=0;}
  await b.close();}

// ── G: a game started on its page
const games=BLOCKS.includes('G')?A.START.filter(x=>(!ONLY||ONLY.test(x.k))&&(!RPAGE||RPAGE.test(x.p.n))):[];
async function started(id){if(!games.length)return;const mk=async()=>{const b=await start('g'+id);await b.ctx.addInitScript(A.REC);return b;};let b=await mk();
  for(let x;(x=games.shift());){const Q=x.p.n+', '+x.k+', started there: ';let m=null,why='';try{m=await A.start(b,x);if(m.vw!==x.p.w||m.vh!==x.p.h)throw new Error('the page is '+m.vw+'x'+m.vh);}catch(e){m=null;why=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    L.say(!!m&&!!m.board&&m.n>4,Q+T+'r DENOMINATOR the game is on with its board and '+(m?m.n:0)+' controls a finger meets',why||undefined);if(!m||!m.board){b.errs.length=0;try{await b.close();}catch(e){}b=await mk();continue;}
    const f=A.judge({k:x.k,board:1},x.p,m),bad=Object.values(f).flat();if(SHOTS||bad.length||m.mv.length!==1)await b.shot('g515-start-'+x.k.replace(/ /g,'-')+'-'+x.p.n);
    L.say(!bad.length,Q+T+'s the board is as big as the page allows ('+m.board.w+' of '+x.p.w+'), and nothing round it is cut, small or under 12 points'+(bad.length?' - '+few(bad,3):''),bad);
    L.say(m.mv.length===1,Q+T+'t from its first painted frame on the board stood in one place, at one size ('+(m.mv.join(', then ')||'never in sight')+': left, top, width)',m.mv);
    L.say(b.errs.length===0,Q+T+'m zero app errors',b.errs.slice(0,3));b.errs.length=0;}
  await b.close();}

// and an online game, whose list of moves stands behind the button on the shortest pages: opened on its page and played to its end
const lives=BLOCKS.includes('G')?A.LIVE.filter(x=>(!ONLY||ONLY.test(x.k))&&(!RPAGE||RPAGE.test(x.p.n))):[];
async function live(id){for(let x;(x=lives.shift());){const Q=x.p.n+', '+x.k+', opened there: ';let m=null,why='';const b=await L.launch({geo:x.p.geo,dev:false,name:'g515-o'+id,store:{ct_pool:'2',ct_demodone:'1'}});
    try{await b.ctx.addInitScript(A.REC);await standIn(b.ctx,A.ONLINE,x.days);m=await A.online(b,x);if(m.vw!==x.p.w||m.vh!==x.p.h)throw new Error('the page is '+m.vw+'x'+m.vh);}catch(e){m=null;why=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    L.say(!!m&&!!m.board&&m.n>6,Q+T+'r DENOMINATOR the game is on with its board and '+(m?m.n:0)+' controls a finger meets, and it was played to its end',why||undefined);if(!m||!m.board){await b.shot('g515-online-'+x.days+'-'+x.p.n);await b.close();continue;}
    const f=A.judge({k:x.k,board:1},x.p,m),bad=Object.values(f).flat(),s=m.s,says=(k,re)=>re.test(s[k].turn||'')&&s[k].fits,has=(k,...w)=>w.every(n=>s[k].row.some(r=>r.indexOf(n)===0)),left=x.days&&x.behind?' \\d+d \\d+h left$':'$';
    await b.shot('g515-online-'+(x.days?'days-':'')+x.p.n);
    L.say(!bad.length,Q+T+'s the board is as big as the page allows ('+m.board.w+' of '+x.p.w+'), and nothing round it is cut, small or under 12 points'+(bad.length?' - '+few(bad,3):''),bad);
    L.say(m.mv.length===1,Q+T+'t from the first painted frame of the game on the board stood in one place, at one size ('+(m.mv.join(', then ')||'never in sight')+': left, top, width)',m.mv);
    if(!x.behind)L.say(!s.mine.sheet&&/1\.\s*e4\s*e5/.test(s.mine.list||'')&&!s.mine.row.includes('Moves'),Q+T+'u where the page has the room its list of moves stands over the board, and the row has no Moves button',s.mine);
    else L.say(s.mine.sheet&&!s.mine.list&&has('mine','Moves')&&/1\.\s*e4\s*e5/.test(s.open.list||'')&&!s.shut.list&&!s['after Back'].list&&has('after Back','Moves'),Q+T+'u its list of moves stands behind the Moves button: not in sight at first, a tap shows it ('+String(s.open.list).slice(0,40)+'), another puts it away, and so does the system Back',{mine:s.mine,open:s.open.list,shut:s.shut.list,back:s['after Back']});
    L.say(says('mine',new RegExp('^Your move'+left))&&says('theirs',new RegExp((x.p.w<360?'^(example_player to|Their) move':'^example_player to move')+left))&&says('mine again',new RegExp('^Your move'+left)),Q+T+'v '+(x.behind?'the top row':'the head of the list')+' says whose move it is, whole ('+[s.mine,s.theirs,s['mine again']].map(o=>o.turn).join('; ')+')',[s.mine.turn,s.theirs.turn,s['mine again'].turn]);
    const asks=[['an offer',/^(example_player offers|They offer) a draw$/,'Decline','Accept','Chat'],['to resign',/^Resign this game\?$/,'Yes, resign','Keep playing','Chat'],['their time is out',/^Opponent out of time$/,'Claim win','Chat'],['they want a rematch',/^((example_player wants|They want) a rematch|Rematch\?)$/,'Decline','Accept'],['my rematch',/^Rematch offered\u2026$/,'Cancel']].filter(q=>!(says(q[0],q[1])&&has(q[0],...q.slice(2))));
    L.say(!asks.length,Q+T+'v an offer, the question before he resigns, a time run out and a rematch asked for by either stand there too, whole, with their buttons in the row',asks.map(q=>[q[0],s[q[0]].turn,s[q[0]].fits,s[q[0]].row]));
    L.say(has('my offer','Draw offered')&&has('my offer declined','Dismiss')&&!s.over.turn&&has('over','Review this game','Rematch',...(x.behind?['Moves']:[])),Q+T+'v his own offer and the note that it was declined stand in the row, and so do the six buttons at the end'+(x.behind?', with Moves':''),{mine:s['my offer'].row,declined:s['my offer declined'].row,over:[s.over.turn,s.over.row]});
    const went=Object.keys(s).map(k=>[k,A.same(s.mine,s[k])]).filter(q=>q[1].length);
    L.say(!went.length,Q+T+'w through all of it ('+Object.keys(s).join(', ')+') the board, both names with their clocks, the row of buttons, the house and the menu stood still'+(went.length?' - '+went.map(q=>q[0]+': '+q[1].join(', ')).join('; ').slice(0,300):''),went);
    L.say(b.errs.length===0,Q+T+'m zero app errors',b.errs.slice(0,3));await b.close();}}

// ── F: the phone that folds
async function fold(){const b=await L.launch({geo:'w344h802',dev:false,name:'g515-fold',store:{ct_pool:'2'}});
  for(const f of A.FOLDS){if(ONLY&&!ONLY.test(f.k))continue;const Q='folded, '+f.k+': ';let shut=null,open=null,again=null,why='';
    try{await b.page.setViewportSize({width:A.CLOSED.w,height:A.CLOSED.h});await b.open();await f.go(b);await b.settle(700);shut=await A.here(b,f);await b.shot('g515-fold-'+f.k.replace(/ /g,'-')+'-1-closed');
      await A.page(b,A.OPEN,700);open=await A.here(b,f);await b.shot('g515-fold-'+f.k.replace(/ /g,'-')+'-2-open');await A.page(b,A.CLOSED,700);again=await A.here(b,f);await b.shot('g515-fold-'+f.k.replace(/ /g,'-')+'-3-closed');}
    catch(e){why=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    const all=shut&&open&&again,full=o=>Object.values(o.words).every(Boolean);
    L.say(!!all&&shut.n>2&&shut.vw===A.CLOSED.w&&open.vw===A.OPEN.w&&again.vw===A.CLOSED.w&&full(shut),Q+T+'n DENOMINATOR it is on the closed screen with '+(shut?shut.n:0)+' pieces and its words'+(shut?': '+JSON.stringify(shut.words).slice(0,200):''),why||(shut&&shut.words));if(!all)continue;
    const same=(p,q)=>p.pieces===q.pieces&&p.round===q.round&&JSON.stringify(p.words)===JSON.stringify(q.words);const inside=o=>o.board.w>=300&&o.board.x>=-0.6&&o.board.y>=-0.6&&o.board.x+o.board.w<=o.vw+0.6&&o.board.y+o.board.h<=o.vh+0.6;
    L.say(same(shut,open)&&inside(open),Q+T+'o opened, it is the same place: the pieces, the way round and the words, and the whole board is on the screen ('+open.board.w+' wide)',same(shut,open)?{board:open.board}:{was:shut.words,is:open.words,pieces:shut.pieces===open.pieces,round:[shut.round,open.round]});
    L.say(same(shut,again)&&['x','y','w','h'].every(k=>Math.abs(shut.board[k]-again.board[k])<=0.6),Q+T+'p closed again, it is as it was, the board in its place',{was:shut.board,is:again.board,words:same(shut,again)?undefined:{was:shut.words,is:again.words}});}
  L.say(b.errs.length===0,'folded: '+T+'m zero app errors',b.errs.slice(0,3));await b.close();}

// ── B: Back, from every sheet and screen
async function back(set){const ks=set.steps.filter(x=>!ONLY||ONLY.test(x.k));if(!ks.length)return;const b=await BK.start(set,'g515-back');
  for(const x of ks){const Q='Back from '+x.k+': ';let r=null,why='';try{r=await BK.walk(b,x);}catch(e){why=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    L.say(!!r&&r.up===(x.up||x.k),Q+T+'f DENOMINATOR it is in front ('+(r?r.up:'not reached')+')',why||undefined);if(!r)continue;
    L.say(r.chain[0]===x.under,Q+T+'g one Back closes it: '+r.chain[0]+' is in front',{want:x.under,chain:r.chain});
    L.say(r.chain[r.chain.length-1]==='out of the app'&&r.chain[r.chain.length-2]==='Home'&&r.chain.length===x.n,Q+T+'h then one screen a press, Home, and out of the app ('+r.chain.join(', ')+')',{want:x.n,chain:r.chain});
    L.say(b.errs.length===0,Q+T+'m zero app errors',b.errs.slice(0,3));b.errs.length=0;}
  await b.close();}

// ── O: the address that names a screen
async function address(){
  const b=await L.launch({geo:'w360h672',dev:false,name:'g515-open',store:{ct_pool:'2',ct_demodone:'1'}});const at=async(q)=>{await b.open('index.html'+q);await b.settle(700);return BK.front(b);};const search=()=>b.page.evaluate(()=>location.search);
  for(const [w,k] of [['play','New game'],['puzzles','Puzzles'],['review','Review'],['discover','Discover']]){if(ONLY&&!ONLY.test(k))continue;const Q='?open='+w+': ';
    const f=await at('?open='+w),s=await search();L.say(f===k,Q+T+'i it opens '+k+' ('+f+' is in front)');
    await b.page.reload({waitUntil:'domcontentloaded'});await b.page.waitForSelector('[data-ct="tile-ic-play"]',{timeout:20000}).catch(()=>{});await b.settle(600);const f2=await BK.front(b);
    await b.tile('Discover');await b.settle(500);const f3=await BK.front(b);await b.page.goBack({waitUntil:'commit',timeout:4000}).catch(()=>{});await b.settle(500);const f4=await BK.front(b);
    L.say(s===''&&f2==='Home'&&f3==='Discover'&&f4==='Home',Q+T+'l the word is out of the address ("'+s+'"), a reload is Home ('+f2+'), and from there Discover and one Back is Home ('+f3+', '+f4+')');}
  for(const q of ['?open=settings','?open=','']){const f=await at(q),s=await search();L.say(f==='Home'&&!/open/.test(s),(q||'no word')+': '+T+'j Home opens ('+f+' is in front, the address ends "'+s+'")');}
  for(const q of ['?review=nobodys-job&open=play','?open=play&review=nobodys-job']){const f=await at(q),s=await search();L.say(f!=='New game'&&f!=='none'&&!/open=/.test(s),q+': '+T+'k the review in the address goes before the word (New game did not open: '+f+')',{address:s});}
  {const q='?g=ABCDE&open=puzzles';const f=await at(q),s=await search();L.say(f!=='Puzzles'&&f!=='Home'&&!/open=/.test(s),q+': '+T+'k the invite in the address goes before the word ('+f+' is in front)',{address:s});}
  L.say(b.errs.length===0,'the address: '+T+'m zero app errors',b.errs.slice(0,3));await b.close();}

// the longest first, then the screens of the walk until none is left
const JOBS=[];if(BLOCKS.includes('B'))for(const set of BK.SETS)for(let i=0;i<set.steps.length;i+=7)JOBS.push(()=>back({...set,steps:set.steps.slice(i,i+7)}));   // seven steps to a browser: each begins at Home
if(BLOCKS.includes('O'))JOBS.push(address);if(BLOCKS.includes('F'))JOBS.push(fold);
async function lane(id){const safe=async(f)=>{try{await f();}catch(e){L.say(false,'lane '+id+' threw: '+(e&&e.stack?e.stack.split('\n').slice(0,3).join(' | '):e));}};for(let f;(f=JOBS.shift());)await safe(f);await safe(()=>live(id));await safe(()=>started(id));await safe(()=>walk(id));}
L.run(async()=>{await Promise.all(Array.from({length:LANES},(_,i)=>lane(i+1)));if(BLOCKS.includes('W')||BLOCKS.includes('G'))for(const u of A.uses())L.note('named: '+u);},'515-every-screen-fits-common-android-phones-and-back-works');
