'use strict';
// gates/drive/android.js - THE COMMON ANDROID PAGES, THE SCREENS WALKED ON THEM AND WHAT IS READ THERE. One copy for gate 515 and for whoever walks the app at these sizes by hand.
//
//   const A=require('../drive/android');
//   for(const s of A.SCREENS){await A.reach(b,s);for(const p of A.PAGES){await A.page(b,p);const f=A.judge(s,p,await A.read(b));}}
//
// A SCREEN IS REACHED ONCE, upright on 360x672, by its own driver's real taps, and the page is then resized: what a phone turned or a foldable opened does. What is read, on each page:
//   cut    what gates/drive/layout.js calls an overlap, a cut, a spill or a sideways scroll (its board and card kinds are asked here another way), on a board screen a page or a column
//          that has to be scrolled to see the rest of it, and the words that stand behind the tab bar where no scrolling brings them up (that reader leaves out what is under a fixed layer)
//   under  the words drawn under 12 points, by gates/drive/drawn.js
//   small  the controls a finger meets that take a tap over less than 44 either way, less the ones STAY names. One at the edge of a list that scrolls is read once it is brought to the middle
//   board  how wide the board is, against what the page allows (LIMIT, else the full width upright and the full height sideways)
const L=require('../lib'),LAY=require('./layout'),K=require('./kept');
const H=require('./home'),D=require('./lesson'),P=require('./play'),Z=require('./puzzles'),R=require('./review'),M=require('./menu'),F=require('./first-steps');
const tapTile=async(b,re)=>{await F.discover(b);const p=await b.page.evaluate((src)=>{const r=new RegExp(src);const e=[...document.querySelectorAll('button')].find(x=>r.test((x.innerText||'').replace(/\s+/g,' '))&&x.getBoundingClientRect().width>1);if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];},re);if(!p)throw new Error('no tile '+re);await b.page.mouse.click(p[0],p[1]);await b.settle(900);};
const pg=(screen,geo,upright)=>({screen,geo,upright,w:L.GEOS[geo].w,h:L.GEOS[geo].h,n:L.GEOS[geo].w+'x'+L.GEOS[geo].h});
const PAGES=L.ANDROID.flatMap(([screen,up,side])=>[pg(screen,up,true),pg(screen,side,false)]).concat(pg('344x882',L.FOLD[0],true),pg('690x829',L.FOLD[1],true));
const [CLOSED,OPEN]=PAGES.slice(-2);   // the folding phone, closed and open
/* a small Android tablet: two pages more for the screens without a board (B50, layout-home-2, -3 and -9: Puzzles, Discover and New game were cut or small there) */
const SMALLTAB={on:/^(the first question|Home|Home, the first time|New game|New game, online|the opponents|Discover|Puzzles|Look and feel)$/,pages:[pg('601x1007',L.SMALLTAB[0],true),pg('601x1007',L.SMALLTAB[1],false)]};
const pagesOf=s=>s.board||!SMALLTAB.on.test(s.k)?PAGES:PAGES.concat(SMALLTAB.pages);
const store=async(b,o)=>{await b.page.evaluate((o)=>{for(const k in o){if(o[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));}},o);await b.open();};
const S=(k,board,go)=>({k,board,go});
const SCREENS=[
  // the screens with a board
  S('a game',1,b=>P.states['cpu-4ply'](b)),S('a game in coach mode',1,async b=>{await P.states['setup'](b);await b.tapCt('setup-coach',250);await P.pickBot(b,'Pip');await P.tapStart(b,900);await b.move('e2','e4',1500);}),
  S('a game over',1,b=>P.states['cpu-resigned'](b)),S('two players',1,b=>P.states['pp-1'](b)),S('two players, mate',1,b=>P.states['pp-mate'](b)),
  S('a puzzle',1,b=>Z.states['train'](b)),S('a puzzle\'s hint',1,b=>Z.states['train-hint'](b)),S('a puzzle solved',1,b=>Z.states['train-solved'](b)),S('a puzzle\'s wrong move',1,b=>Z.states['train-fail'](b)),
  S('a lesson',1,b=>D.states['demo-m4'](b)),S('a lesson\'s end',1,b=>D.states['demo-end'](b)),S('a lesson\'s practice',1,b=>D.states['practice-m0'](b)),S('a lesson\'s wrong move',1,b=>D.states['practice-wrong'](b)),S('a lesson done',1,b=>D.states['practice-complete'](b)),S('a lesson\'s long note',1,b=>D.states['longnote'](b)),
  S('Tactics',1,b=>D.states['tactics'](b)),S('Strategy',1,async b=>{await D.states['tactics'](b);await D.tapBtn(b,/^Strategy$/,600);}),S('a tactic\'s practice',1,async b=>{await D.states['tactics'](b);await b.move('e4','f6',1600);await b.move('f6','d7',1200);await b.page.locator('[data-ct="tactics-practice"]').first().click({timeout:8000});await b.settle(900);} /* TS11: the button comes when the example is solved, as the last line of the bubble on a short page */),
  S('First steps',1,async b=>{await F.openCourse(b);}),S('the notation page',1,b=>tapTile(b,'Read chess notation')),
  S('a great game',1,async b=>{await H.states['discover'](b);await b.tapCt('disc-great',700);await b.page.locator('[data-ct="great-row"]').first().click();await b.page.waitForFunction(()=>/What did/.test((document.querySelector('[data-ct="pz-msg"]')||{}).textContent||''),null,{timeout:12000});await b.settle(600);}),   // LS45
  S('a review',1,b=>R.states['moves-ply31'](b)),S('a review\'s start',1,b=>R.states['moves-ply0'](b)),S('a review\'s end',1,b=>R.states['moves-last'](b)),S('its analysis board',1,b=>R.states['analysis'](b)),S('its why sheet',1,b=>R.states['why-open'](b)),
  S('the drill',1,b=>LAY.drivers.own.states['drill'](b)),S('the drill\'s analysis',1,b=>LAY.drivers.own.states['drill-analysis'](b)),S('Online, signed out',0,b=>P.states['online-continue'](b)),   // a form under a picture of the first position: a game online is block G's
  // the pages and the sheets
  S('the first question',0,async b=>{await store(b,Object.fromEntries(['ct_welcome','chesstrainer.progress.v1','ct_train','ct_learnprog','ct_demodone','ct_mymistakes','ct_mybrilliancies'].map(k=>[k,null])));await b.settle(500);await b.page.locator('[data-ct="welcome"]').waitFor({state:'visible',timeout:5000});}),S('Home, the first time',0,async()=>{}),S('Home',0,b=>H.states['home'](b)),S('Home with a game in progress',0,async b=>{await P.states['pp-1'](b);await K.goHome(b);}),
  S('New game',0,b=>P.states['setup'](b)),S('the opponents',0,async b=>{await P.states['setup-bots'](b);await P.tapBtn(b,/^Viktor\n/,300);}),S('New game, online',0,b=>P.states['setup-online'](b)),
  S('Discover',0,b=>H.states['discover'](b)),S('Great games',0,async b=>{await H.states['discover'](b);await b.tapCt('disc-great',800);}),S('Openings',0,b=>H.states['discover-openings'](b)),S('Puzzles',0,b=>Z.states['roadmap'](b)),S('the account',0,b=>H.states['home-wave'](b)),S('Look and feel',0,b=>H.states['home-look'](b)),
  S('the menu',0,b=>M.states['menu-discover'](b)),S('the menu\'s end',0,b=>M.states['menu-bottom'](b)),S('sharing',0,b=>M.states['menu-share'](b)),S('the question to sign in',0,async b=>{await P.states['setup'](b);await P.tapBtn(b,/Friends$/,600);}),
  S('the game\'s More',0,b=>P.states['cpu-more'](b)),S('the menu over a game',0,async b=>{await P.states['pp-1'](b);await b.tapCt('play-menu',650);}),S('the lesson\'s More',0,b=>D.states['demo-more'](b)),S('the lesson\'s card',0,b=>D.states['intro'](b)),
  S('a side line\'s card',0,async b=>{await D.openLesson(b,'Gambits',/^Rousseau Gambit$/);await D.startDemoPaused(b);await D.pickLine(b,/Stockfish's best/,{card:true});await b.settle(300);}),   // LS37: the one with the most to say
  S('Review, no games',0,b=>R.states['list-empty'](b)),S('Review',0,b=>R.states['list-stored'](b)),S('the summary',0,b=>R.states['summary'](b)),S('the review\'s More',0,b=>R.states['more-sheet'](b)),S('the picture to share',0,async b=>{await R.states['moves-ply31'](b);await b.tapCt('rev-more',450);await b.tapCt('rev-share',900);})   // RV80
];
/* A CONTROL UNDER 44 THAT STAYS, with its reason: found by [its hook] and its words. */
const STAY=[
  {re:/^(O-O(-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)[+#]?(!!|!|\?|\?\?|\?!|!\?)?$/,why:'a move in a row of moves: in a Coach mode game the whole row takes its tap, for the nearest move and 44 tall (TC-LY31d); in the strip of Review it is 44 tall and as wide as its letters (TC-LY34b). The words of gate 475'},
  {re:/^\[tactics-tab-(motifs|strategy)\]/,on:/^Strategy$/,at:/^360x672$/,why:'the bubble with the lesson of an idea starts 3 points inside their tap area there, so 41 of the 44 take a tap until it is closed'},
  {re:/^\[tactics-tab-(motifs|strategy)\]/,on:/^Tactics$/,at:/^(360x512|673x673|690x749)$/,why:'they stand in the short box over the board, which cuts their tap area at both its edges: 42 of the 44 are left (40 until 24 Dec 2026)'},
  {re:/^\[eval-graph-dot\]/,why:'a marked point on the graph of a review, which is one target as wide as the board: a tap beside a point opens the move that stands there (RV59, gate 482). The words of gate 475'},
  {re:/^\[rev-engline\]/,on:/^(its (analysis board|why sheet)|the drill's analysis)$/,why:'the engine\'s best moves are a line of words, as tall as its letters: a tap anywhere on it says what each move is for, and the sentence over it and the buttons under it leave it no more'},
  {re:/^\[rev-why-txt\]/,on:/^its (analysis board|why sheet)$/,why:'the sentence itself, as tall as its lines: a tap on it shows the rest of it, as the word more at its end does'},
  {re:/^\[rev-side-slot-switch\]/,at:/^(592x280|752x280|806x304)$/,why:'held sideways on a page under 316 tall the graph and its switch stand in a slot of 34 between the three best moves, 44, and the player\'s bar (his pick on question 232)'},
  {re:/^\[rev-line-card\]/,on:/^a review's start$/,at:/^592x280$/,why:'one of the three best moves, 44 tall: the switch in the low slot under it reaches 2 over its lower edge'},
  {re:/^\[lesson-plans-fold\]/,on:/^(a lesson\'s end|a lesson done)$/,at:/^841x505$/,why:'the open bubble with three lines of the note stands 2 to 12 over the top of the row until its x closes it'},
  {re:/^\[(foot-btn|rev-fab|rev-flip)\]/,on:/^its why sheet$/,at:/^360x512$/,why:'the open bubble ends 4 over the thin row of buttons (32 tall, his pick C of card 74), whose tap area reaches 12 up when it is closed'},
  {re:/^\[(rev-back|rev-more|rev-menu|rev-line-card|rev-side-bubble-close)\]/,on:/^(a review|its why sheet)$/,at:/^(592x280|752x280|806x304|867x332|841x505|1280x632)$/,why:'the bubble with the sentence stands over a strip of it until its x closes it: held sideways a longer sentence grows up over the top row and down to the three best moves (his pick on question 231)'}];
/* WHERE THE ROWS ROUND A BOARD LEAVE IT LESS THAN THE PAGE'S WIDTH: the least it may be there, measured on the tree this file was written on. A page and a screen not named here give the board all of it. */
// {page: [{on: which screens, w: the least it may be, why}]}. The two pages are an open folding phone in Chrome, nearly as tall as wide: under a board of the whole width there would be no room for a single row.
const SQUARE_GAME='the page is about as tall as it is wide, and the rows are at their least: 46 for the top row, 24 for each player\'s bar (one line), 44 for the buttons, the move list behind its button';
const SQUARE_PUZZLE='the page is about as tall as it is wide, and what stands round a puzzle\'s board is its top row with the count, the one line that says what to do, and the row of buttons';
const NOTE_LOW='the lowest page of all: the note over the board keeps three lines to read, the moves under it one line, and the row of buttons its 44',CARD_LOW='the lowest page of all: the card over the board keeps its two tabs and one line of the task, and the row of buttons its 44';
const SQUARE_LESSON='the page is about as tall as it is wide: the note keeps three lines, the moves one, and the row of buttons its 44',SQUARE_CARD='the page is about as tall as it is wide: the card with the two tabs and the task, and the row of buttons, stand over and under the board';
const LATER=' (named for batch 19: there its rows give way to the board as in Puzzles, whose second row stands in the top row)';
const LOW=(what)=>'the lowest page of all, a phone of 360x640 in Chrome: '+what+LATER,SQUARE=(what)=>'the page is about as tall as it is wide: '+what;
const REVIEW_ROWS='the names and the bar over the board, the moves, one line of words, the three best moves and the buttons',STEPS_ROWS='the bubble with its title and one line, and the two rows of buttons',CODE_ROWS='the four tabs, the task over the board, and the score with two lines of the rule under it';
const LIMIT={
  '360x512':[{on:/^a lesson/,w:289,why:NOTE_LOW+LATER},{on:/^(Tactics|Strategy)$/,w:326,why:CARD_LOW+LATER},{on:/^First steps$/,w:288,why:LOW(STEPS_ROWS)},{on:/^the notation page$/,w:288,why:LOW(CODE_ROWS)},{on:/^a great game$/,w:336,why:LOW('two lines of the question over the board and the row of buttons')},
    {on:/^(a review|its )|^the drill's analysis$/,w:285,why:LOW(REVIEW_ROWS)},{on:/^the drill$/,w:348,why:LOW('the task on one line and the row of buttons')}],
  '375x553':[{on:/^a game, its bar at the left/,w:353,why:'he set the evaluation bar to the left of the board, where it takes 22'}],
  '673x673':[{on:/^two players/,w:531,why:SQUARE_GAME},{on:/^a game/,w:521,why:SQUARE_GAME+', and 10 for the evaluation bar'},{on:/^(a puzzle|a tactic's practice)/,w:514,why:SQUARE_PUZZLE},{on:/^a lesson/,w:428,why:SQUARE_LESSON},{on:/^(Tactics|Strategy)$/,w:487,why:SQUARE_CARD},
    {on:/^First steps$/,w:449,why:SQUARE(STEPS_ROWS)},{on:/^the notation page$/,w:449,why:SQUARE(CODE_ROWS)},{on:/^a great game$/,w:483,why:SQUARE_PUZZLE},{on:/^(a review|its )|^the drill's analysis$/,w:420,why:SQUARE(REVIEW_ROWS)},{on:/^the drill$/,w:502,why:SQUARE_PUZZLE}],
  '690x749':[{on:/^two players/,w:607,why:SQUARE_GAME},{on:/^a game/,w:597,why:SQUARE_GAME+', and 10 for the evaluation bar'},{on:/^(a puzzle|a tactic's practice)/,w:590,why:SQUARE_PUZZLE},{on:/^a lesson/,w:493,why:SQUARE_LESSON},{on:/^(Tactics|Strategy)$/,w:563,why:SQUARE_CARD},
    {on:/^First steps$/,w:525,why:SQUARE(STEPS_ROWS)},{on:/^the notation page$/,w:525,why:SQUARE(CODE_ROWS)},{on:/^a great game$/,w:497,why:SQUARE_PUZZLE+', and the two rows of counts and buttons'},{on:/^(a review|its )|^the drill's analysis$/,w:496,why:SQUARE(REVIEW_ROWS)},{on:/^the drill$/,w:497,why:SQUARE_PUZZLE+', and the row of the kinds of mistakes'}]};
/* WHAT THE LAYOUT READER FINDS AND IS MEANT TO BE SO, by kind and words. */
const MEANT=[
  {re:/^the column beside the board \d+$/,on:/^a lesson/,why:'held sideways on a low page the column of a lesson holds more than the page is tall: the note, the moves and the plans. It scrolls in itself, and More below says so and brings it up (gate 48)'},
  {re:/^overlap \| \[lesson-finish-(again|close)\] .* x \[lesson-(prev|next)-lesson\] /,on:/^a lesson done$/,why:'the card at the end of a lesson stands over the two rows of buttons, whose place it takes until it is answered or closed'},
  {re:/^overlap \| \[lesson-bubble-note\] .* x \[lesson-bubble-more\] /,why:'the last line of a note that is longer than its box fades under the word more, which shows the whole of it'},
  {re:/^cut \| \[tactics-strat-text\] /,on:/^Strategy$/,at:/^360x512$/,why:'the card that is read there is the white bubble; this one lies wholly under it'},
  {re:/^overlap \| \[lesson-intro\] .* x \[lesson-intro-go\] button "Watch the moves" \| \{"kind":"text under a control"/,on:/^(a side line's card|the lesson's card)$/,why:'the words of the card scroll and fade out under its one button, which stays at its foot'},
  {re:/^overlap \| \[rev-menu\] .* x \[rev-side-bubble-close\] /,on:/^(a review|its why sheet)$/,at:/^(592x280|752x280|806x304|867x332)$/,why:'held sideways a longer sentence grows up over the top row for as long as its bubble is open (his pick on question 231); its x lies over the menu there and closes it'},
  {re:/^overlap \| \[rev-lines-side\] .* x \[rev-engline\] .*"text half under a pinned control/,on:/^its why sheet$/,why:'the name of the three best moves lies under the open bubble, which stands over the rows under the board until it is closed'}];
const CLEAR=['ct_keptgame','ct_mymistakes','ct_lastlesson','ct_daily3','ct_learnprog','ct_tacplace','ct_tacsolved','ct_firststeps','ct_lineintro'];
async function reach(b,s){await b.page.setViewportSize({width:360,height:672});if(!/^http/.test(b.page.url()))await b.open();await store(b,Object.assign({ct_welcome:'harness'},Object.fromEntries(CLEAR.map(x=>[x,null]))));await s.go(b);await b.settle(500);}
/* THE PAGE HAS ITS SIZE AND STANDS STILL: the board's box, and how tall the page is, the same for ten frames; the app fits a page to a new size within a few. ms: wait that long instead */
const STILL=()=>new Promise(ok=>{const t0=performance.now();let last='',n=0;const sig=()=>{const r=document.getElementById('root');return innerWidth+'x'+innerHeight+' '+(r?r.scrollHeight:0)+' '+[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>{const q=d.getBoundingClientRect();return [q.left,q.top,q.width].map(v=>Math.round(v*2)).join();}).join(' ');};
  const f=()=>{const s=sig(),t=performance.now()-t0;n=s===last?n+1:0;last=s;if((n>=10&&t>200)||t>1500)ok(Math.round(t));else requestAnimationFrame(f);};requestAnimationFrame(f);});
async function page(b,p,ms){await b.page.setViewportSize({width:p.w,height:p.h});if(ms!=null)await b.page.waitForTimeout(ms);else await b.page.evaluate(STILL);}
const READ=()=>{
  const r1=v=>Math.round(v*10)/10;const X=window.__ctDrawn;const vis=X.shown;
  const up=(e)=>{let p=e.parentElement;for(;p&&p!==document.documentElement;p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)&&p.scrollHeight>p.clientHeight+1)return p;return null;};   // the box a finger scrolls it in
  const mid=(e,far)=>{const p=up(e);if(!p)return null;const was=p.scrollTop,q=e.getBoundingClientRect(),v=p.getBoundingClientRect();p.scrollTop+=(q.top+q.height/2)-(Math.max(0,v.top)+Math.min(innerHeight,v.bottom))/2;const m=X.reach(e,far||30);p.scrollTop=was;return m;};
  const c={n:0,small:[]};for(const e of document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[role=tab],[role=switch]')){if(!vis(e)||e.disabled)continue;let m=X.reach(e,30);if(!m.met)continue;c.n++;if(m.rh>=43.5&&m.rw>=43.5)continue;const k=mid(e);if(k&&k.met)m=k;if(m.rh>=43.5&&m.rw>=43.5)continue;
    const far=[X.reach(e,44),mid(e,44)].find(q=>q&&q.met&&q.rh>=43.5&&q.rw>=43.5);if(far)continue;   // 44 all on one side of its middle: a line of words whose reach goes up alone
    c.small.push({n:((e.innerText||'').replace(/\s+/g,' ').trim()||e.getAttribute('aria-label')||e.getAttribute('title')||e.getAttribute('placeholder')||e.type||e.tagName).slice(0,34),ct:e.getAttribute('data-ct')||'',d:m.w+'x'+m.h,r:m.rw+'x'+m.rh,y:m.top});}
  const tb=[...document.querySelectorAll('[data-ct="tabbar"]')].filter(vis).map(e=>e.getBoundingClientRect()).find(q=>q.width>innerWidth/2&&q.top>innerHeight/2),behind=[];
  const grids=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));const under=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t;(t=w.nextNode());){const p=t.parentElement;if(!t.nodeValue.trim()||!p||p.closest('script,style,option')||!vis(p))continue;const g=document.createRange();g.selectNodeContents(t);const q=g.getBoundingClientRect();
    if(q.width<1||q.right<0||q.left>innerWidth||q.bottom<0||q.top>innerHeight)continue;const x=Math.min(innerWidth-1,Math.max(0,q.left+q.width/2)),y=Math.min(innerHeight-1,Math.max(0,q.top+q.height/2));const foot=tb&&q.bottom>tb.top+1&&!p.closest('[data-ct="tabbar"]')?document.elementFromPoint(x,Math.min(innerHeight,q.bottom)-2):null;if(foot&&foot.closest('[data-ct="tabbar"]')){const s=up(p),z=s?s.scrollHeight-s.clientHeight-s.scrollTop:0;if(q.bottom-tb.top>z+1)behind.push('"'+t.nodeValue.trim().slice(0,24)+'" stands '+r1(q.bottom-tb.top)+' under the tab bar\'s top');}
    const h=document.elementFromPoint(x,y);if(h&&!(h===p||p.contains(h)||h.contains(p)))continue;
    if(grids.some(k=>k.contains(p)))continue;const f=X.px(p);if(f<11.95)under.push(t.nodeValue.trim().slice(0,24)+' '+r1(f));}
  const bd=grids.map(d=>d.getBoundingClientRect()).filter(q=>q.width>=60).sort((a,b)=>b.width-a.width)[0];
  const scr=[];for(const e of document.querySelectorAll('#root,.ctside')){const dy=e.scrollHeight-e.clientHeight,o=getComputedStyle(e).overflowY;if(dy>1&&/auto|scroll/.test(o)&&vis(e))scr.push((e.id==='root'?'the page':'the column beside the board')+' '+dy);}
  return {vw:innerWidth,vh:innerHeight,n:c.n,small:c.small,under:[...new Set(under)],behind:[...new Set(behind)],board:bd?{x:r1(bd.left),y:r1(bd.top),w:r1(bd.width),h:r1(bd.height)}:null,scr};};
async function read(b){const m=await b.page.evaluate(READ);m.found=(await b.page.evaluate(LAY.MEASURE)).findings.filter(f=>f.kind!=='board'&&f.kind!=='card').map(f=>f.kind+' | '+f.desc+' | '+JSON.stringify(f.detail));return m;}
const USED=new Map(),use=(q,s,p)=>{if(!USED.has(q))USED.set(q,new Set());USED.get(q).add(s.k+' at '+p.n);};   // which entry let what pass
const all=p=>p.upright?p.w:p.h,limit=(s,p)=>{const v=(LIMIT[p.n]||[]).find(q=>q.on.test(s.k));return v?v.w:all(p);};
const named=(list,s,p,x)=>{const q=list.find(q=>q.re.test(x)&&(!q.on||q.on.test(s.k))&&(!q.at||q.at.test(p.n)));if(q)use(q,s,p);return !!q;};
/* for the end of a run: each entry that let something pass, with how often and its reason, and each that nothing needed */
const uses=()=>[...STAY.map(q=>['STAY '+q.re,q]),...MEANT.map(q=>['MEANT '+q.re,q]),...Object.entries(LIMIT).flatMap(([n,l])=>l.map(q=>['LIMIT '+n+' '+q.on+' '+q.w,q]))].map(([k,q])=>{const u=[...(USED.get(q)||[])];return k+': '+(u.length?u.length+' ('+u.slice(0,3).join('; ')+(u.length>3?'; ...':'')+') - '+q.why:'NOT NEEDED in this run');});
function judge(s,p,m){const f={cut:m.found.concat(m.behind).filter(x=>!named(MEANT,s,p,x)),under:m.under.slice(),small:m.small.filter(x=>!named(STAY,s,p,(x.ct?'['+x.ct+'] ':'')+x.n)).map(x=>'['+x.ct+'] '+x.n+' '+x.r),board:[]};
  if(s.board){f.cut.push(...m.scr.filter(x=>!named(MEANT,s,p,x)));const lim=limit(s,p);if(!m.board)f.board.push('no board');else{if(m.board.w<lim-1)f.board.push(m.board.w+' of '+lim);else if(m.board.w<all(p)-1)use(LIMIT[p.n].find(q=>q.on.test(s.k)),s,p);}
    if(m.board&&(m.board.x<-0.6||m.board.y<-0.6||m.board.x+m.board.w>p.w+0.6||m.board.y+m.board.h>p.h+0.6))f.board.push('it runs off the page');}
  return f;}
/* A GAME STARTED ON ITS PAGE (block G). The walk reaches a screen on one page and then gives the page its size; a phone has its size from the start, and there the final read of 24 Dec 2026 saw what a
   page resized forgives (layout-home-1 and -7): a game's board 256 of 360, and one drawn smaller for a frame that then grew. start() opens the app on the page, starts a game by real taps, makes a
   move, and gives the reading of the walk with mv: where the board stood, in every painted frame in which it was in sight, one entry for each place and size. */
const START=['w360h512','w375h553','w360h568','w393h659','w585h746','w673h673','w690h749'].map(g=>pg(L.GEOS[g].label.replace(/^\S+ /,''),g,true)).flatMap(p=>[{k:'two players',p},{k:'a game',p}]).concat({k:'two players with a clock',p:PAGES[0]},{k:'a game, its bar at the left',p:pg('375x553','w375h553',true)});
const REC=()=>{const M=window.__mv=[];let last='';const f=()=>{try{const g=!document.querySelector('[data-ct="play-ctlrow"],[data-ct="online-foot"]')?null /* the online page before its game is there: no row of a game's buttons */:[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>[d,d.getBoundingClientRect()]).filter(q=>q[1].width>=150).sort((a,b)=>b[1].width-a[1].width)[0];
    if(g){const q=g[1];let seen=0;for(const [x,y] of [[.06,.94],[.94,.94],[.5,.7]]){const h=document.elementFromPoint(q.left+q.width*x,q.top+q.height*y);if(h&&g[0].contains(h))seen++;}
      if(seen>=2){const k=[q.left,q.top,q.width].map(v=>Math.round(v*10)/10).join(' ');if(k!==last){last=k;M.push(k);}}}}catch(e){}requestAnimationFrame(f);};requestAnimationFrame(f);};
async function start(b,x){await b.page.setViewportSize({width:x.p.w,height:x.p.h});await b.page.evaluate(()=>{try{localStorage.removeItem('ct_keptgame');}catch(e){}}).catch(()=>{});await b.open();
  const left=/at the left/.test(x.k),is=await b.page.evaluate(()=>localStorage.getItem('ct_evalunder')==='0');if(is!==left)await store(b,{ct_evalunder:left?'0':'1',ct_evalmig361:'1',ct_evalmig550:'1',ct_keptgame:null});   // a phone that has never opened the app is moved to the bar above on its first opening
  await b.tile('Play');await b.settle(300);
  if(/^a game/.test(x.k)){await P.tapBtn(b,/^Computer$/,300);await P.tapStart(b,900);await b.move('e2','e4',900);}
  else{await P.tapBtn(b,/^Pass & Play$/,250);await P.selectTime(b,x.k==='two players'?null:'5 min');await P.tapStart(b,700);await b.move('e2','e4',450);}
  const m=await read(b);m.mv=await b.page.evaluate(()=>window.__mv);return m;}
/* AN ONLINE GAME ON ITS PAGE (block G, his answer of 24 Dec 2026: on the shortest pages its list of moves stands behind the button too, and whose move it is in the top row). The account and the other player are stand-ins:
   he has White against example_player, 1.e4 e5 played, with a clock, or over days. window.__other(fields) is what the other side does. */
const ONLINE=(days)=>{const me={uid:'u-me',name:'Sam Rivers'},W=[],doc={id:'g1',code:'ABCDE',status:'active',moves:['e4','e5'],chat:[],tc:days?{kind:'corr',days:3}:{kind:'live',init:600,inc:0},clk:days?null:{w:600000,b:600000},moveAt:Date.now(),turnAt:Date.now(),w:{uid:'u-me',name:'Sam Rivers',rating:1210},b:{uid:'u-them',name:'example_player',rating:1185}};
  const tell=()=>W.forEach(cb=>cb(JSON.parse(JSON.stringify(doc))));window.__other=(d)=>{if(d.san){doc.moves=doc.moves.concat(d.san);doc.moveAt=Date.now();doc.drawBy=null;}else Object.assign(doc,d);tell();return doc.moves.join(' ');};
  const base={ready:Promise.resolve(true),user:me,onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},load:async()=>null,save:async()=>true,gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){W.push(cb);setTimeout(tell,30);return ()=>{};},
    gamePush:async(id,d)=>{Object.assign(doc,JSON.parse(JSON.stringify(d,(k,v)=>(v&&v.__srv)?Date.now():v)));setTimeout(tell,20);return true;},gameLeave(){},mmCancel(){},gameList:async()=>[],proWatch(cb){setTimeout(()=>cb(false),40);return ()=>{};}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const LIVE=[['w360h512',0,1],['w375h553',0,1],['w375h553',1,1],['w375h667',1,0],['w393h659',1,0],['kunal761',1,0],['se',1,0]].map(([g,days,behind])=>({k:'an online game'+(days?' over days':''),days,behind,p:pg('',g,true)}));   // behind: the list of moves is behind its button there
/* what the page says and where everything stands */
const OLBOX=()=>{const r1=v=>Math.round(v*10)/10,q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.width?[r.left,r.top,r.width,r.height].map(r1).join(' '):null;};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0].getBoundingClientRect(),mp=document.querySelector('[data-ct="moves-panel"]'),tu=document.querySelector('[data-ct="top-turn"]')||document.querySelector('[data-ct="moves-turn"]');
  return {at:{board:[g.left,g.top,g.width].map(r1).join(' '),above:q('[data-ct="pbar-top"]'),below:q('[data-ct="pbar-bottom"]'),row:q('[data-ct="online-foot"]'),house:q('[data-ct="play-home"]'),menu:q('[data-ct="play-menu"]')},
    turn:tu?tu.innerText.replace(/\s+/g,' ').trim():null,fits:!tu||[tu,...tu.children].every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1),list:mp&&getComputedStyle(mp).visibility!=='hidden'&&mp.getBoundingClientRect().height>0?(mp.innerText||'').replace(/\s+/g,' ').trim():null,sheet:!!mp&&mp.getAttribute('data-sheet')==='1',
    row:[...document.querySelectorAll('[data-ct="online-foot"] button')].map(e=>e.getAttribute('aria-label')||(e.innerText||'').trim())};};
const same=(a,b)=>Object.keys(a.at).filter(k=>{const x=a.at[k],y=b.at[k];if(!x||!y)return x!==y;const X=x.split(' ').map(Number),Y=y.split(' ').map(Number);return X.some((v,i)=>Math.abs(v-Y[i])>0.6);}).map(k=>k+' '+a.at[k]+' > '+b.at[k]);
/* opens the page at the invite, as a tapped alert does; gives the reading of the walk, then plays the game to its end: s is one reading for each step */
async function online(b,x){const v=b.page.viewportSize();if(v.width!==x.p.w||v.height!==x.p.h)await b.page.setViewportSize({width:x.p.w,height:x.p.h});await b.open('index.html?g=ABCDE');await b.page.waitForSelector('[data-ct="online-actions"]',{timeout:15000});await b.settle(700);
  const m=await read(b);m.mv=await b.page.evaluate(()=>window.__mv);const s={},at=async(k,ms)=>{if(ms)await b.settle(ms);s[k]=await b.page.evaluate(OLBOX);},other=(d)=>b.page.evaluate((d)=>window.__other(d),d);
  const moves=()=>P.tapBtn(b,/^Moves$/,500).catch(()=>{});   // where there is no such button the lines say so
  const tap=(re,ms)=>P.tapBtn(b,re,ms||500).catch(()=>{}),ends={result:'1-0',status:'over',endBy:'resign',resignedBy:'b'};
  await at('mine');await moves();await at('open');await moves();await at('shut');
  if(s.mine.row.includes('Moves')){await moves();await b.page.goBack({waitUntil:'commit',timeout:4000}).catch(()=>{});}await at('after Back',500);   // with the list in sight there is no sheet, and Back would leave the game
  await tap(/^Offer a draw$/);await at('my offer');await other({drawBy:null,notice:{for:'w',msg:'Draw declined',t:Date.now()}});await at('my offer declined',500);await tap(/^Dismiss$/);
  await b.move('g1','f3',900);await at('theirs');await other({san:['Nc6']});await at('mine again',700);await other({drawBy:'b'});await at('an offer',500);await other({drawBy:null});
  await tap(/^Resign$/);await at('to resign');await tap(/^Keep playing$/,400);
  // the other's time runs out: he claims the game; and then a rematch, asked for by each of them
  await b.move('f1','b5',900);await other(x.days?{moveAt:Date.now()-4*864e5}:{clk:{w:590000,b:1},moveAt:Date.now()-2000});await at('their time is out',600);await tap(/^Claim win/,1500);
  if(!await b.page.evaluate(()=>!!document.querySelector('[data-ct="online-over-actions"]')))await other(ends);await at('over',900);
  await other({rematchBy:'b',updatedAt:Date.now()});await at('they want a rematch',500);await tap(/^Decline$/);await other({notice:null});await tap(/^Rematch$/);await at('my rematch',300);m.s=s;return m;}
/* WHERE HE IS, for the phone that folds: the pieces of the 64 squares and the way round, the words that say where he is on that screen, and the board's box. Found by hooks older than this job. */
const FOLDS=[
  {k:'a game',words:{moves:'[data-ct="play-moverow"]',above:'[data-ct="pbar-top"]',below:'[data-ct="pbar-bottom"]'},go:b=>P.states['cpu-4ply'](b)},
  {k:'a lesson',words:{name:'[data-ct="lesson-name"]',move:'[data-lm-state="cur"]',note:'[data-ct="lesson-bubble-note"]'},go:b=>D.states['demo-m4'](b)},
  {k:'a puzzle',words:{task:'[data-pzgoal]',said:'[data-ct="pz-msg-text"]'},go:b=>Z.states['train-hint'](b)},
  {k:'a review',words:{ply:'@[data-ct="rev-compact"]|data-ply',above:'[data-ct="pbar-top"]',below:'[data-ct="pbar-bottom"]'},go:b=>R.states['moves-ply31'](b)}];
const HERE=(words)=>{const r1=v=>Math.round(v*10)/10;const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const h=s=>{let x=0;for(let i=0;i<s.length;i+=7)x=(x*31+s.charCodeAt(i))|0;return s.length+'.'+x;},q=g.getBoundingClientRect(),sq=[...g.children].slice(0,64);
  // a chess engine's score is read again and may differ by a tenth, and a clock goes on: both are left out of the words
  const W={};for(const k in words){const [sel,at]=words[k].replace(/^@/,'').split('|');const e=[...document.querySelectorAll(sel)].find(x=>at||(x.textContent||'').trim());W[k]=!e?null:at?e.getAttribute(at):(e.textContent||'').replace(/\d+:\d\d/g,'').replace(/(^|\s|[a-z])([+\-\u2212]?\d{1,2}\.\d|[+\-\u2212]?[M#]\d+)(?=\s|$|[A-Z])/g,'$1').replace(/[\u2654-\u265f]/g,'') /* the small picture in a player's bar is no word, and a bar of one line has none */.replace(/\s+/g,' ').trim();}
  return {pieces:sq.map(x=>{const i=x.querySelector('img');return i?h(i.src):'-';}).join(' '),n:sq.filter(x=>x.querySelector('img')).length,round:sq.slice(56).map(x=>(x.innerText||'').trim().slice(-1)).join(''),words:W,board:{x:r1(q.left),y:r1(q.top),w:r1(q.width),h:r1(q.height)},vw:innerWidth,vh:innerHeight};};
const here=(b,f)=>b.page.evaluate(HERE,f.words);
module.exports={PAGES,CLOSED,OPEN,SMALLTAB,pagesOf,FOLDS,here,SCREENS,STAY,LIMIT,MEANT,uses,reach,page,read,judge,limit,store,START,REC,start,LIVE,ONLINE,online,same};
