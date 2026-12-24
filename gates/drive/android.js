'use strict';
// gates/drive/android.js - THE COMMON ANDROID PAGES, THE SCREENS WALKED ON THEM AND WHAT IS READ THERE. One copy for gate 515 and for whoever walks the app at these sizes by hand.
//
//   const A=require('../drive/android');
//   for(const s of A.SCREENS){await A.reach(b,s);for(const p of A.PAGES){await A.page(b,p);const f=A.judge(s,p,await A.read(b));}}
//
// A SCREEN IS REACHED ONCE, upright on 360x672, by its own driver's real taps, and the page is then resized: what a phone turned or a foldable opened does. What is read, on each page:
//   cut    what gates/drive/layout.js calls an overlap, a cut, a spill or a sideways scroll (its board and card kinds are asked here another way), and, on a board screen, a page or a
//          column that has to be scrolled to see the rest of it
//   under  the words drawn under 12 points, by gates/drive/drawn.js
//   small  the controls a finger meets that take a tap over less than 44 either way, less the ones STAY names
//   board  how wide the board is, against what the page allows (LIMIT, else the full width upright and the full height sideways)
const L=require('../lib'),LAY=require('./layout'),K=require('./kept');
const H=require('./home'),D=require('./lesson'),P=require('./play'),Z=require('./puzzles'),R=require('./review'),M=require('./menu'),F=require('./first-steps');
const tapTile=async(b,re)=>{await F.discover(b);const p=await b.page.evaluate((src)=>{const r=new RegExp(src);const e=[...document.querySelectorAll('button')].find(x=>r.test((x.innerText||'').replace(/\s+/g,' '))&&x.getBoundingClientRect().width>1);if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];},re);if(!p)throw new Error('no tile '+re);await b.page.mouse.click(p[0],p[1]);await b.settle(900);};
const pg=(screen,geo,upright)=>({screen,geo,upright,w:L.GEOS[geo].w,h:L.GEOS[geo].h,n:L.GEOS[geo].w+'x'+L.GEOS[geo].h});
const PAGES=L.ANDROID.flatMap(([screen,up,side])=>[pg(screen,up,true),pg(screen,side,false)]).concat(pg('344x882',L.FOLD[0],true),pg('690x829',L.FOLD[1],true));
const [CLOSED,OPEN]=PAGES.slice(-2);   // the folding phone, closed and open
const store=async(b,o)=>{await b.page.evaluate((o)=>{for(const k in o){if(o[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));}},o);await b.open();};
const S=(k,board,go)=>({k,board,go});
const SCREENS=[
  // the screens with a board
  S('a game',1,b=>P.states['cpu-4ply'](b)),S('a game in coach mode',1,async b=>{await P.states['setup'](b);await b.tapCt('setup-coach',250);await P.pickBot(b,'Pip');await P.tapStart(b,900);await b.move('e2','e4',1500);}),
  S('a game over',1,b=>P.states['cpu-resigned'](b)),S('two players',1,b=>P.states['pp-1'](b)),S('two players, mate',1,b=>P.states['pp-mate'](b)),
  S('a puzzle',1,b=>Z.states['train'](b)),S('a puzzle\'s hint',1,b=>Z.states['train-hint'](b)),S('a puzzle solved',1,b=>Z.states['train-solved'](b)),S('a puzzle\'s wrong move',1,b=>Z.states['train-fail'](b)),
  S('a lesson',1,b=>D.states['demo-m4'](b)),S('a lesson\'s end',1,b=>D.states['demo-end'](b)),S('a lesson\'s practice',1,b=>D.states['practice-m0'](b)),S('a lesson\'s wrong move',1,b=>D.states['practice-wrong'](b)),S('a lesson done',1,b=>D.states['practice-complete'](b)),S('a lesson\'s long note',1,b=>D.states['longnote'](b)),
  S('Tactics',1,b=>D.states['tactics'](b)),S('Strategy',1,async b=>{await D.states['tactics'](b);await D.tapBtn(b,/^Strategy$/,600);}),S('a tactic\'s practice',1,async b=>{await D.states['tactics'](b);await b.tapCt('tactics-practice',900);}),
  S('First steps',1,async b=>{await F.openCourse(b);}),S('the notation page',1,b=>tapTile(b,'Read chess notation')),
  S('a great game',1,async b=>{await H.states['discover'](b);await b.tapCt('disc-great',700);await b.page.locator('[data-ct="great-row"]').first().click();await b.page.waitForFunction(()=>/What did/.test((document.querySelector('[data-ct="pz-msg"]')||{}).textContent||''),null,{timeout:12000});await b.settle(600);}),   // LS45
  S('a review',1,b=>R.states['moves-ply31'](b)),S('a review\'s start',1,b=>R.states['moves-ply0'](b)),S('a review\'s end',1,b=>R.states['moves-last'](b)),S('its analysis board',1,b=>R.states['analysis'](b)),S('its why sheet',1,b=>R.states['why-open'](b)),
  S('the drill',1,b=>LAY.drivers.own.states['drill'](b)),S('the drill\'s analysis',1,b=>LAY.drivers.own.states['drill-analysis'](b)),S('the online game',1,b=>P.states['online-continue'](b)),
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
const STAY=[];
/* WHERE THE ROWS ROUND A BOARD LEAVE IT LESS THAN THE PAGE'S WIDTH: the least it may be there, measured on the tree this file was written on. A page and a screen not named here give the board all of it. */
const LIMIT={};
/* WHAT THE LAYOUT READER FINDS AND IS MEANT TO BE SO, by kind and words. */
const MEANT=[];
const CLEAR=['ct_keptgame','ct_mymistakes','ct_lastlesson','ct_daily3','ct_learnprog','ct_tacplace','ct_tacsolved','ct_firststeps','ct_lineintro'];
async function reach(b,s){await b.page.setViewportSize({width:360,height:672});await b.open();await store(b,Object.assign({ct_welcome:'harness'},Object.fromEntries(CLEAR.map(x=>[x,null]))));await s.go(b);await b.settle(500);}
async function page(b,p,ms){await b.page.setViewportSize({width:p.w,height:p.h});await b.page.waitForTimeout(ms==null?420:ms);}
const READ=()=>{
  const r1=v=>Math.round(v*10)/10;const X=window.__ctDrawn;const c=X.small(43.5),vis=X.shown;
  const grids=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));const under=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t;(t=w.nextNode());){const p=t.parentElement;if(!t.nodeValue.trim()||!p||p.closest('script,style,option')||!vis(p))continue;const g=document.createRange();g.selectNodeContents(t);const q=g.getBoundingClientRect();
    if(q.width<1||q.right<0||q.left>innerWidth||q.bottom<0||q.top>innerHeight)continue;const x=Math.min(innerWidth-1,Math.max(0,q.left+q.width/2)),y=Math.min(innerHeight-1,Math.max(0,q.top+q.height/2));const h=document.elementFromPoint(x,y);if(h&&!(h===p||p.contains(h)||h.contains(p)))continue;
    if(grids.some(k=>k.contains(p)))continue;const f=X.px(p);if(f<11.95)under.push(t.nodeValue.trim().slice(0,24)+' '+r1(f));}
  const bd=grids.map(d=>d.getBoundingClientRect()).filter(q=>q.width>=60).sort((a,b)=>b.width-a.width)[0];
  const scr=[];for(const e of document.querySelectorAll('#root,.ctside')){const dy=e.scrollHeight-e.clientHeight,o=getComputedStyle(e).overflowY;if(dy>1&&/auto|scroll/.test(o)&&vis(e))scr.push((e.id==='root'?'the page':'the column beside the board')+' '+dy);}
  return {vw:innerWidth,vh:innerHeight,n:c.n,small:c.small,under:[...new Set(under)],board:bd?{x:r1(bd.left),y:r1(bd.top),w:r1(bd.width),h:r1(bd.height)}:null,scr};};
async function read(b){const m=await b.page.evaluate(READ);m.found=(await b.page.evaluate(LAY.MEASURE)).findings.filter(f=>f.kind!=='board'&&f.kind!=='card').map(f=>f.kind+' | '+f.desc+' | '+JSON.stringify(f.detail));return m;}
const limit=(s,p)=>{const v=LIMIT[p.n]&&LIMIT[p.n][s.k];return v!=null?v:p.upright?p.w:p.h;};
function judge(s,p,m){const f={cut:m.found.filter(x=>!MEANT.some(q=>q.re.test(x)&&(!q.on||q.on.test(s.k)))),under:m.under.slice(),small:m.small.map(x=>'['+x.ct+'] '+x.n+' '+x.r).filter(x=>!STAY.some(q=>q.re.test(x))),board:[]};
  if(s.board){f.cut.push(...m.scr.filter(x=>!MEANT.some(q=>q.re.test(x)&&(!q.on||q.on.test(s.k)))));const lim=limit(s,p);if(!m.board)f.board.push('no board');else if(m.board.w<lim-1)f.board.push(m.board.w+' of '+lim);
    if(m.board&&(m.board.x<-0.6||m.board.y<-0.6||m.board.x+m.board.w>p.w+0.6||m.board.y+m.board.h>p.h+0.6))f.board.push('it runs off the page');}
  return f;}
/* WHERE HE IS, for the phone that folds: the pieces of the 64 squares and the way round, the words that say where he is on that screen, and the board's box. Found by hooks older than this job. */
const FOLDS=[
  {k:'a game',words:{moves:'[data-ct="play-moverow"]',above:'[data-ct="pbar-top"]',below:'[data-ct="pbar-bottom"]'},go:b=>P.states['cpu-4ply'](b)},
  {k:'a lesson',words:{name:'[data-ct="top-title"]',move:'[data-lm-state="cur"]',note:'[data-ct="lesson-bubble-note"]'},go:b=>D.states['demo-m4'](b)},
  {k:'a puzzle',words:{task:'[data-ct="pz-card"]',said:'[data-ct="pz-msg-text"]'},go:b=>Z.states['train-hint'](b)},
  {k:'a review',words:{ply:'@[data-ct="rev-compact"]|data-ply',above:'[data-ct="pbar-top"]',below:'[data-ct="pbar-bottom"]'},go:b=>R.states['moves-ply31'](b)}];
const HERE=(words)=>{const r1=v=>Math.round(v*10)/10;const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const h=s=>{let x=0;for(let i=0;i<s.length;i+=7)x=(x*31+s.charCodeAt(i))|0;return s.length+'.'+x;},q=g.getBoundingClientRect(),sq=[...g.children].slice(0,64);
  // a chess engine's score is read again and may differ by a tenth, and a clock goes on: both are left out of the words
  const W={};for(const k in words){const [sel,at]=words[k].replace(/^@/,'').split('|');const e=[...document.querySelectorAll(sel)].find(x=>at||(x.textContent||'').trim());W[k]=!e?null:at?e.getAttribute(at):(e.textContent||'').replace(/\d+:\d\d/g,'').replace(/(^|\s|[a-z])([+\-\u2212]?\d{1,2}\.\d|[+\-\u2212]?[M#]\d+)(?=\s|$|[A-Z])/g,'$1').replace(/\s+/g,' ').trim();}
  return {pieces:sq.map(x=>{const i=x.querySelector('img');return i?h(i.src):'-';}).join(' '),n:sq.filter(x=>x.querySelector('img')).length,round:sq.slice(56).map(x=>(x.innerText||'').trim().slice(-1)).join(''),words:W,board:{x:r1(q.left),y:r1(q.top),w:r1(q.width),h:r1(q.height)},vw:innerWidth,vh:innerHeight};};
const here=(b,f)=>b.page.evaluate(HERE,f.words);
module.exports={PAGES,CLOSED,OPEN,FOLDS,here,SCREENS,STAY,LIMIT,MEANT,reach,page,read,judge,limit,store};
