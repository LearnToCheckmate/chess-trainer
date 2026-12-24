'use strict';
// GEOMETRY [batch 18 B20, LY37]: the four upright iPads his answer is closed on - 820x1180, 768x1024, 834x1194, 1024x1366 - and the 13-inch one, 1032x1376, all fifteen screens; the first of them also with Tactics' hint up, the first two with the five screens of 24 Dec 2026, and from its Home Screen
// icon (real insets 24 and 20, nine screens), and his phone (375x761 with ct_safe 51,31, R19) and the narrowest (320x568), which must not change (six screens).
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: a lesson in its demo, in practice and done; Tactics and Strategy at their first card, a motif solved; Puzzles in training, with a hint, solved and after a wrong move, and free play;
//   the mistakes drill; a game against the computer after two moves of each side and one given up; Pass & Play; a live online game by a stand-in; Review on a move with its bubble closed and
//   open, and its analysis board (one recorded game); Look twice at its first look, 3 minutes before its first move, In your head at its first question, a great game at its first move and a win that got away (820x1180
//   and 768x1024). NEVER VISITS: the drill's other uses (a level ending played again, moves made too fast: the mistakes drill's own component), a run of 3 minutes that has ended, the Brilliant drill (the mistakes drill's own component), the Lichess page, First steps and the notation page (their own
//   gates 544, 545 and 474), a coach game, a game with a clock against the computer, larger system text, the split view of two apps, iOS Safari's own fonts.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; the review is recorded (gates/fixtures/opera-review-cache.json); the game against the computer is played by the app's own engine and no
// assertion reads what it answered.
// gates/regress/591-ipad-upright-one-rule-for-the-screens-with-a-board.js - LY37. TC-LY37a..q. US-R406.
//
// WHY [batch 18, jobs/ipad-upright-one-rule-for-the-screens-with-a-board-2026-12-23; Kunal's answer A on question 282, 4:11pm ET Wed 23 Dec 2026, 'yes, one rule for every screen with a board on
// an upright iPad', on the picture the Desk holds for that question]: every screen with a board had its own widths and a phone's words on an iPad - Puzzles' card and rows 440 wide under a board of
// 820, Tactics' in a tall empty box, Review with Back and More in the opponent's bar and its board at 78 where every other board starts at 226.
//   a  DENOMINATOR each screen is up, with a board of eight columns and its row of buttons under it
//   b  the rows under the board are as wide as the board: the first button starts 4 in from its left edge and the last ends 4 in from its right, on every row
//   c  every row is 52 tall, or as tall as the screen has room for under that board (to the point), never under 44, and nothing of it is under the foot of the screen
//   d  the card or the bubble is as wide as the board and rests on its top edge (or on the row that belongs to the board there: a lesson's moves line, the evaluation bar)
//   e  the board has one size on every screen, the page's whole width, and starts at 226 from its top; on the shortest iPads (768x1024, 810x1080), where that cannot be, it starts as low as the
//      rows of 44 under it let it, and a game's two player bars give the points that are missing to its width
//   f  what he reads is 17 points or more (20 at most), every other word on the page 13 or more
//   g  a player's name stands in the middle of its bar
//   h  the board's letters have one ink on every board, and the pieces one size (the pieces on a phone too: 24 Dec 2026, Tactics and Strategy drew them 37 in a square of 46.9)
//   i  Review has its own top row - Back, the title, More, the menu - and its sentence in the white bubble
//   q  [24 Dec 2026, B20: the five screens that came that day, read by b to k as the others are] Look twice and 3 minutes have one row of buttons, and keep the place of the second under it: Look twice's count stands there, and under
//      a run nothing, so that the board stands where it stands on Puzzles
//   j  on a phone nothing of it is on the page: no mark, no sheet, rows of 44, the card and the board where they were
//   k  zero app errors
//   o  [the lead, from B3's store pictures, Thu 24 Dec 2026: a hint's bubble lay on the task while the room over the card stood empty] while the app says something in the white bubble the card stands
//      under the top row, so what he was asked can still be read: a puzzle's hint and a hint in Tactics on every upright iPad, and a puzzle's solved line, which is taller, where the board is at 226
//      (on 768x1024 and 810x1080 the board has most of that room, so a long message may still lie on the task there); the board is where it was, to the point
//   p  [24 Dec 2026, B20: on 768x1024 and 810x1080 there is no room over the strip, and what the engine says stood in it, so nothing of it was seen] the engine's best line on the analysis board, and
//      Review's three best moves with the engine on, are seen: every word of them is what a finger meets at its middle; the board stands where it stood without them (at 820x1180 and 768x1024)
//   m  [the 13-inch iPad's endless draw, found by B3 on Thu 24 Dec 2026: Puzzles at 1032x1376 redrew for ever and the page hung] NO BROWSER: the one sum that shares the free room between the
//      board's place and the rows (roomShare, read out of chess.jsx) over every page from 700 to 1500 tall, one row and two, from five starts each: at rest in 3 steps at the most, never over
//      the page, the board at its place before a row grows. Its DENOMINATOR is the pair of rules it replaced, run over the same pages: they never rest in thousands of them
//   n  each of the fifteen screens, opened once, taken through seven upright iPads and each of them turned (gates/drive/settle.js): it answers, stands still, needs no stop, and no frame takes
//      more than 12 steps; and upright the board is the page's whole width. CT_G591_REST=0 leaves it out, CT_G591_REST=1 runs m and n alone
// THE INSTRUMENT. The board is the widest grid of eight columns; a row is the buttons under the board that share one top; the card is the box with an edge or a ground of its own that ends next above
// the board and holds its words. Buttons are found by their names, never by a hook this job added.
// CT_G591_GEOS, CT_G591_SCREENS narrow a run (a part, never the suite); CT_G591_KEEP=<folder> keeps a picture and the readings of every screen, and CT_G591_FROM=<folder> runs the checks
// alone over readings kept that way, in node with no browser (a try of the gate's own arithmetic, never the suite).
// CONTROL-RECORD: a74cdf5c 2026-12-24 total=3 red=1 scope=env:CT_G591_REST=1,CT_G591_SCREENS=none how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/ipad-upright-one-rule-for-the-screens-with-a-board-2026-12-23--rest.json, break the-rows-points-are-not-counted: what the rows hold over 44 is no part of the room to share, so the board's place and the rows take the same points in turn again and the page never comes to rest (the app's own stop ends it at 24 steps) - red: TC-LY37m; the code as it stands 3 of 3 in the same scope
const fs=require('fs'),path=require('path');
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
const REST=require('../drive/settle');const {standIn}=require('../drive/stand-in-account');
const L=require('../lib'),R=require('../drive/review'),D=require('../drive/lesson'),Z=require('../drive/puzzles'),P=require('../drive/play'),SC=require('../drive/showcase'),WG=require('../drive/whole-games'),EX=require('../engine-extract');
const PADS=['w820h1180','w768h1024','w834h1194','w1024h1366','w1032h1376','w820h1180r'],PHONES=['kunal761','se'],INS={w820h1180r:'24,20'};
const GEOS=(process.env.CT_G591_GEOS||PADS.concat(PHONES).join(',')).split(',').filter(Boolean),ONLY=(process.env.CT_G591_SCREENS||'').split(',').filter(Boolean),KEEP=process.env.CT_G591_KEEP||'',FROM=process.env.CT_G591_FROM||'',TAG=process.env.CT_G591_TAG||'';
// on a phone (nothing of it is there) seven of the fifteen are enough, from the Home Screen icon the nine of different kinds
const FEW=['demo','tactics','strategy','train','cpu','review','reviewwhy'],MORE=['demo','tactics','strategy','train','mistakes','cpu','review','reviewwhy','analysis'];
const GUT=4,ROW=52,CARD=8.5;const r1=(v)=>Math.round(v*10)/10;
// a live online game, White's side his, two moves played: the page's own cloud, stood in for (as gate 547's)
const STUB=()=>{const me={uid:'u-me',name:'Robin'},them={uid:'u-them',name:'Sam'};const doc={id:'g1',code:'ABCDE',status:'active',moves:['e4','e5','Nf3','Nc6'],chat:[],tc:{init:600,inc:0,label:'10 min'},moveAt:Date.now(),w:me,b:them,clk:{w:600000,b:600000}};
  const watch=[];const V=window.__vc={doc,push(d){Object.assign(doc,d);const s=JSON.parse(JSON.stringify(doc));for(const cb of watch)cb(s);}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){watch.push(cb);setTimeout(()=>V.push({}),30);return ()=>{};},gamePush:async(id,d)=>{setTimeout(()=>V.push(d),20);return true;},mmFind:async()=>true,mmCancel(){},gameLeave(){watch.length=0;}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
// everything the assertions read, in one look at the page
const READ=()=>{const f=(v)=>Math.round(v*10)/10,cs=(e)=>getComputedStyle(e);const vis=(e)=>{const r=e.getBoundingClientRect();if(!(r.width>=1&&r.height>=1))return false;for(let n=e;n&&n.nodeType===1;n=n.parentElement){const c=cs(n);if(c.display==='none'||c.visibility==='hidden'||c.opacity==='0'||/inset\(50%\)/.test(c.clipPath||'') /* words for a screen reader only */)return false;}return true;};
  const box=(e)=>{const r=e.getBoundingClientRect();return {l:f(r.left),t:f(r.top),r:f(r.right),b:f(r.bottom)};};const nm=(e)=>(e.getAttribute('aria-label')||e.innerText||'').replace(/\s+/g,' ').trim().slice(0,48);
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&cs(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const top=(e)=>{const r=e.getBoundingClientRect(),h=document.elementFromPoint((Math.max(0,r.left)+Math.min(innerWidth,r.right))/2,(Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2);return !!h&&(h===e||e.contains(h));};
  const root=document.getElementById('root'),pad=document.querySelector('[data-pad]');const o={vw:innerWidth,vh:innerHeight,safeB:0,pad:pad?pad.getAttribute('data-pad'):null,sheet:!!document.querySelector('style[data-ct="pad-up-rule"]'),over:root?root.scrollHeight-root.clientHeight:0,board:g?box(g):null,btn:[],txt:[],box:[],let:[],pcs:[]};
  {const e=document.createElement('div');e.style.cssText='position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);visibility:hidden';document.body.appendChild(e);o.safeB=f(e.getBoundingClientRect().height);e.remove();}
  for(const e of document.querySelectorAll('button,[role="button"]')){if(g&&g.contains(e))continue;if(!vis(e))continue;o.btn.push(Object.assign(box(e),{n:nm(e),top:top(e),ct:e.getAttribute('data-ct')||''}));}
  // every painted text outside the board, with its size; the letters of the board apart
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').replace(/\s+/g,' ').trim();if(!t)continue;const e=n.parentElement;if(!e||e.closest('style,script'))continue;const rg=document.createRange();rg.selectNodeContents(n);const r=rg.getBoundingClientRect();if(!(r.width>=1&&r.height>=1)||r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth||!vis(e))continue;
    const c=cs(e);if(g&&g.contains(e)){if(/^[a-h1-8]$/.test(t)&&!e.closest('svg') /* the numbers on the engine's arrows are no letters of the board */)o.let.push({t,ink:c.color,fs:parseFloat(c.fontSize)});continue;}
    const p=e.closest('[data-ct]');o.txt.push({t:t.slice(0,90),l:f(r.left),t0:f(r.top),r:f(r.right),b:f(r.bottom),fs:parseFloat(c.fontSize),ct:p?p.getAttribute('data-ct'):'',btn:!!e.closest('button'),bg:!!e.closest('[data-mvb],[data-ct="rev-grade-sheet"],[data-ct="lesson-bubble"]'),...(p&&/^rev-(eng|line)/.test(p.getAttribute('data-ct'))?{on:(()=>{const h=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);return !!h&&(h===e||e.contains(h)||h.contains(e));})()}:null) /* p: seen, not only drawn */});}
  // the boxes with a ground or an edge of their own that end above the board: the card, the bubble, the bars
  if(g){const b=g.getBoundingClientRect();for(const e of document.querySelectorAll('div,button')){if(g.contains(e)||e.contains(g)||!vis(e))continue;const r=e.getBoundingClientRect();if(r.width<b.width*0.4||r.height<24||r.height>260||r.top<44||r.bottom>b.top+40)continue;const c=cs(e);const own=(parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderTopStyle==='none'?0:1))||(c.backgroundColor!=='rgba(0, 0, 0, 0)'&&c.backgroundColor!=='transparent')||c.backgroundImage!=='none';if(!own)continue;o.box.push(Object.assign(box(e),{ct:e.getAttribute('data-ct')||'',rad:parseFloat(c.borderTopLeftRadius)||0,words:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,60),top:top(e)}));}
    const sq=b.width/8;for(const im of g.querySelectorAll('img,svg')){const r=im.getBoundingClientRect();if(r.width>sq*0.5&&r.width<sq*1.3&&vis(im))o.pcs.push(f(r.width/sq*100)/100);}}
  o.names=[...document.querySelectorAll('[data-ct="pbar-top"],[data-ct="pbar-bottom"]')].filter(vis).map(e=>{const q=e.getBoundingClientRect();const c=e.querySelector('[data-pcol]')||[...e.children].find(k=>k.tagName==='DIV'&&/\p{L}{2}/u.test(k.innerText||''));const s=c&&[...c.querySelectorAll('span,div')].find(k=>k.children.length===0&&/\p{L}{2}/u.test(k.textContent||''));if(!s)return null;const rg=document.createRange();rg.selectNodeContents(s);const r=rg.getBoundingClientRect();return {bar:f((q.top+q.bottom)/2),name:f((r.top+r.bottom)/2),t:s.textContent.slice(0,24),h:f(q.height),fs:parseFloat(cs(s).fontSize)};}).filter(Boolean);
  o.title=(()=>{const e=[...document.querySelectorAll('[data-ct="top-title"]')].find(vis);return e?(e.innerText||'').trim():null;})();return o;};
// each screen: what it stores, how it is opened; its rows under the board by the names of the buttons that must be in them
// from, then: the screen grows out of the one before it by its own tap, so no new page is loaded for it
const TRY=/^(✋ Now I'll try it|Now I'll try it)$/;
// a tab, then one door after another; the last name is what must be on the page at the end. In your head opens once twenty puzzles are solved: two more here
const doors=async(b,tab,ks)=>{await b.tile(tab);for(let i=0;i<ks.length;i++){const e=b.page.locator('[data-ct="'+ks[i]+'"]').first();await e.waitFor({state:'visible',timeout:15000});if(i===ks.length-1)break;await e.scrollIntoViewIfNeeded();await b.settle(200);await e.click();}await b.settle(700);};
const NEW_AT=['w820h1180','w768h1024'],NEW_STORE={ct_demodone:'1',ct_bril_reset_v1:'1'},HEAD_STORE={...NEW_STORE,[Z.PZKEY]:{solved:Object.fromEntries(((Z.PACK&&Z.PACK.PZ)||[]).slice(0,22).map(p=>[p.id,1])),streak:4,streakAt:1791000000000,best:6,xp:900,online:0,onlineIds:{}}};
const SCREENS={
  demo:{open:async b=>{await D.states['demo-m4'](b);},rows:[/^Forward a move$/,/^Next lesson/],card:'words',line:/^1\./},
  practice:{open:async b=>{await D.states['practice-m0'](b);},from:'demo',then:async b=>{await D.tapBtn(b,TRY,600);},rows:[/^More for this lesson$/,/^Next lesson/]},
  tactics:{open:async b=>{await D.states['tactics'](b);},rows:[/^Show answer$/,/^Next motif$/]},
  tacticshint:{at:['w820h1180'],open:async b=>{await D.states['tactics'](b);await Z.tapBtn(b,/^Hint$/,600);},from:'tactics',then:async b=>{await Z.tapBtn(b,/^Hint$/,600);},rows:[/^Show answer$/,/^Next motif$/],said:'tactics-hint',task:'tactics-task'},
  strategy:{open:async b=>{await D.states['tactics'](b);await b.tapText(/^Strategy$/,{wait:600});},from:'tactics',then:async b=>{await b.tapText(/^Strategy$/,{wait:600});},rows:[/^Flip$/,/^Next idea$/]},
  train:{open:async b=>{await Z.states['train'](b);},rows:[/^Show move$/,/^Next puzzle$/]},
  hint:{open:async b=>{await Z.states['train-hint'](b);},from:'train',then:async b=>{await Z.tapBtn(b,/^Hint$/,600);},rows:[/^Show move$/,/^Next puzzle$/],said:'pz-msg',task:'pz-card',always:true},
  solved:{open:async b=>{await Z.states['train-solved'](b);},from:'hint',then:async b=>{await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1400);},rows:[/^Reset$/,/^Next puzzle$/],said:'pz-msg',task:'pz-card'},
  free:{open:async b=>{await Z.states['free-play'](b);},rows:[/^Show move$/,/^Next puzzle$/]},
  mistakes:{store:SC.STORE,open:async b=>{await SC.SCREENS.mistakes(b);},rows:[/^Show move$|^Show$/,/^Next card$/]},
  cpu:{open:async b=>{await P.states['cpu-4ply'](b);},rows:[/^Forward$/],bars:true},
  pp:{open:async b=>{await P.states['pp-scholar-2ply'](b);},rows:[/^Forward$/],bars:true},
  online:{store:{ct_bril_reset_v1:'1'},url:'index.html?g=ABCDE',stub:true,open:async b=>{await b.settle(900);},rows:[/^Flip/],bars:true},
  review:{own:true,open:async b=>{await R.openOwn(b,'wonW',{as:'opera'});await R.startReview(b);await R.goPly(b,10);},rows:[/^Next move$/],bars:true,review:true},
  reviewwhy:{own:true,open:async b=>{await R.openOwn(b,'wonW',{as:'opera'});await R.startReview(b);await WHY(b);},from:'review',then:async b=>{await WHY(b);},rows:[/^Next move$/],review:true,bubble:true},
  analysis:{own:true,open:async b=>{await R.openOwn(b,'wonW',{as:'opera'});await R.startReview(b);await R.goPly(b,10);await P.tapBtn(b,/^Analyze this position$/,800);},from:'reviewwhy',then:async b=>{await R.gradeSheet(b,false).catch(()=>{});await R.goPly(b,10);await P.tapBtn(b,/^Analyze this position$/,800);},rows:[/^Back to the game$/],bars:true,review:true,ana:true},
  /* the screens of 24 Dec 2026: Look twice (DR18), 3 minutes (PZ25), In your head (PZ26), a great game (LS45). one: a single row, with the second row's place kept under it */
  twice:{at:NEW_AT,store:NEW_STORE,open:async b=>{await doors(b,'Puzzles',['twice-door','twice-q']);},rows:[/^(Yes, a slip|Safe)$/],one:true},
  run3:{at:NEW_AT,store:NEW_STORE,open:async b=>{await doors(b,'Puzzles',['pz-three','run-box']);},rows:[/^Skip/],one:true},
  head:{at:NEW_AT,store:HEAD_STORE,open:async b=>{await doors(b,'Puzzles',['pz-head','head-say']);},rows:[/^Show me$/]},
  great:{at:NEW_AT,store:NEW_STORE,open:async b=>{await doors(b,'Discover',['disc-great','great-row','pz-msg']);},rows:[/^Show move$/,/^Previous move$/]},
  /* a win that got away, played on (DR16): the drill's screen with a line of its own that says which game it is from. The games are made up (drive/whole-games) */
  away:{at:NEW_AT,mk:async()=>({...NEW_STORE,...(await WG.player(EX)).store()}),open:async b=>{await doors(b,'Review',['spots-tile','away-play','pz-msg']);},rows:[/^Show move$/,/^Previous win$/],lab:/^From your game/},
  engine:{at:['w820h1180','w768h1024'],own:true,open:async b=>{await R.openOwn(b,'wonW',{as:'opera'});await R.startReview(b);await R.goPly(b,10);await ENG(b);},from:'analysis',then:async b=>{await P.tapBtn(b,/Exit analysis$/,800);await R.goPly(b,10);await ENG(b);},rows:[/^Next move$/],bars:true,review:true,cards:true},
};
const WHY=async b=>{R.keepGradeOpen(true);await R.goPly(b,31);await R.gradeSheet(b,true).catch(()=>{});R.keepGradeOpen(false);};
const ENG=async b=>{await R.engineSet(b,true);await R.gradeSheet(b,false).catch(()=>{});await b.page.waitForFunction(()=>!!document.querySelector('[data-ct="rev-lines"][data-state="ready"]'),null,{timeout:20000}).catch(()=>{});await b.settle(400);};
const own=(x)=>R.ownStore(Object.assign({ct_evalcache:R.ownCache()},x||{}));
/* the walk of the screens `names` of the table T at one size: each is handed to read(b,name,error). Screens with one store share a launch; a screen that grows out of the one before it is
   reached by its tap, any other by a fresh page and its driver. o: geo, ins (real insets), gate (for the launch's name). Gate 593 walks with it too. */
async function walk(T,names,o,read){const groups=[];for(const n of names){const s=T[n],k=JSON.stringify(s.store||0)+(s.own?'own':'')+(s.stub||s.mk?n:'');const g=groups.find(x=>x.k===k);if(g)g.n.push(n);else groups.push({k,n:[n]});}
  for(const gr of groups){const s0=T[gr.n[0]];const b=await L.launch(L.geoOpts(Object.assign({geo:o.geo,name:o.gate+'-'+o.geo+'-'+gr.n[0],dev:false,store:Object.assign({ct_pool:'3'},s0.own?own():s0.mk?await s0.mk():(s0.store||{}))},o.ins?{realInsets:o.ins}:{})));if(s0.stub)await standIn(b.page,typeof s0.stub==='function'?s0.stub:STUB,s0.arg);
    let at=null;for(const n of gr.n){const s=T[n];let err=null;try{if(at!==null&&s.then&&s.from===at)await s.then(b);else{await b.open(at===null?s.url:undefined);b._ctReview=null;await s.open(b);}at=n;await b.settle(700);}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);at='';}
      await read(b,n,err);}
    await b.close();}}
// the checks on one screen's readings o; out keeps them for the lines about all screens together
function one(geo,n,o,err,errs,out){const phone=PHONES.includes(geo),real=/r$/.test(geo),T=geo+' '+n+': TC-LY37',S=SCREENS[n];out[n]=o;
  const bd=o&&o.board,foot=o?o.vh-o.safeB:0,under=o&&bd?o.btn.filter(x=>x.t>=bd.b-0.5&&x.top):[],rows=S.rows.map(re=>{const k=under.find(x=>re.test(x.n));return k?under.filter(x=>Math.abs((x.t+x.b)/2-(k.t+k.b)/2)<=4):[];});
  if(!L.say(!err&&!!bd&&bd.r-bd.l>=300&&rows.every(x=>x.length>0),T+'a DENOMINATOR the screen is up: a board '+(bd?r1(bd.r-bd.l)+' wide at '+bd.t:'missing')+', '+rows.map(x=>x.length+' buttons').join(' and ')+' under it'+(err?' ('+err+')':''),o&&{pad:o.pad,title:o.title,under:under.map(x=>x.n+' '+[x.l,x.t,x.r,x.b].join(',')).slice(0,12)}))return;
  if(phone){const hs=[...new Set(rows.flat().map(x=>r1(x.b-x.t)))];L.say(o.pad===null&&!o.sheet&&hs.every(h=>h<=45.5),T+'j a phone has none of it: no mark, no sheet, its rows '+hs.join(' and ')+' tall, the board '+[bd.l,bd.t,r1(bd.r-bd.l)].join(','),{pad:o.pad,sheet:o.sheet});return;}
  const L0=rows.map(x=>Math.min(...x.map(y=>y.l))-bd.l),R0=rows.map(x=>bd.r-Math.max(...x.map(y=>y.r)));
  L.say(L0.every(v=>Math.abs(v-GUT)<=0.6)&&R0.every(v=>Math.abs(v-GUT)<=0.6),T+'b the rows are as wide as the board, 4 in from each edge: '+rows.map((x,i)=>r1(L0[i])+' and '+r1(R0[i])).join('; '),rows.map(x=>x.map(y=>y.n+' '+y.l+'..'+y.r)));
  const H=rows.map(x=>[...new Set(x.map(y=>r1(y.b-y.t)))]),last=Math.max(...rows.flat().map(x=>x.b)),h=H[0][0],free=foot-last;const most=h>=ROW-0.1||(rows.length===2&&free-8<2*1+0.6)||rows.length===1;
  L.say(H.every(x=>x.length===1&&Math.abs(x[0]-h)<=0.6)&&h>=43.9&&h<=ROW+0.6&&last<=foot+0.5&&most,T+'c every row is '+H.map(x=>x.join('/')).join(' and ')+' tall'+(h<ROW-0.6?' - all the room there is':'')+', the last ends '+r1(free)+' over the foot',{free});
  if(!S.bars){   // the card or the bubble the eye meets: a box that is on top at its own middle. A lesson has its moves line between the card and the board, Review the evaluation bar
    const les=n==='demo'||n==='practice',K=o.box.filter(x=>x.top&&x.words&&x.b<=bd.t+0.5&&x.r-x.l>=(bd.r-bd.l)*0.4&&(!les||x.rad>=8)).sort((a,z)=>les?(z.b-z.t)-(a.b-a.t):(z.b-a.b)||((z.b-z.t)-(a.b-a.t)))[0],gap=K?r1(bd.t-K.b):null,most2=les||S.review?48:CARD;
    L.say(!!K&&Math.abs(K.l-bd.l-GUT)<=1&&Math.abs(bd.r-K.r-GUT)<=1&&gap>=0&&gap<=most2,T+'d the card is as wide as the board and rests on it: '+(K?[K.l,K.t,K.r,K.b].join(',')+', '+gap+' over it ("'+K.words.slice(0,40)+'")':'no card found'),o.box.filter(x=>x.words&&x.top).slice(0,6));}
  // o: the task's words end above the bubble
  if(S.said&&(S.always||bd.t>=226-1.5)){const B=o.box.find(x=>x.ct===S.said),K=o.txt.filter(x=>x.ct===S.task&&!x.btn&&/\p{L}{3}/u.test(x.t));
    L.say(!!B&&K.length>0&&K.every(x=>x.b<=B.t+0.5)&&bd.t-B.b<=CARD,T+'o the task is read over what the app says: '+(K[0]?'"'+K[0].t.slice(0,40)+'" ends at '+Math.max(...K.map(x=>x.b)):'no task found')+', the bubble starts at '+(B?B.t+' and ends '+r1(bd.t-B.b)+' over the board':'nothing: it is not there'),o.box.slice(0,6));}
  // f: what he reads, and every label
  const say=o.txt.filter(x=>!x.btn&&x.b<=bd.t+1&&x.t0>=46&&/\p{L}{3}.*\s.*\p{L}{2}/u.test(x.t)&&x.t.length>=18&&!/^(Tactics|Strategy|Easy)$/.test(x.t)&&!(S.lab&&S.lab.test(x.t)) /* a label, not what he reads */),small=o.txt.filter(x=>x.fs<13&&/[\p{L}\d]/u.test(x.t));
  if(!S.bars)L.say(say.length>0&&say.every(x=>x.fs>=15)&&say.some(x=>x.fs>=17&&x.fs<=20),T+'f what he reads is '+[...new Set(say.map(x=>x.fs))].join(', ')+' points',say.slice(0,5));
  L.say(o.txt.length>=4&&!small.length,T+'f no word on the page is under 13 points ('+o.txt.length+' read, the smallest '+Math.min(...o.txt.filter(x=>/[\p{L}\d]/u.test(x.t)).map(x=>x.fs))+')',small.slice(0,8));
  if(S.bars)L.say(o.names.length===2&&o.names.every(x=>Math.abs(x.bar-x.name)<=1.5),T+'g the names stand in the middle of their bars: '+o.names.map(x=>x.t+' '+x.name+' of '+x.bar).join('; '),o.names);
  if(S.ana){const e=o.txt.filter(x=>/^rev-engline(-moves|-over)?$/.test(x.ct)),q=o.txt.find(x=>x.ct==='rev-engline-label');L.say(!!q&&e.every(x=>x.fs>=17),T+'f the engine\'s best line is 17 points beside its name ('+(q?q.fs:'missing')+'): '+e.map(x=>x.t+' '+x.fs).join(', '),e.concat(q||[]));const w=e.concat(q||[]);L.say(!!q&&w.length>1&&w.every(x=>x.on===true),T+'p the engine\'s best line is seen'+(w.some(x=>!x.on)?' - NOT: '+w.filter(x=>!x.on).map(x=>'"'+x.t.slice(0,24)+'" at '+x.t0).join(', '):': '+w.map(x=>x.t0+' to '+x.b).slice(0,1)),w.slice(0,6));}
  if(S.cards){const c=o.txt.filter(x=>/^rev-line-(first|score)$/.test(x.ct)),f=c.filter(x=>x.ct==='rev-line-first'),b0=out.review&&out.review.board;L.say(f.length===3&&c.every(x=>x.on===true),T+'p the three best moves are seen: '+(f.map(x=>x.t).join(', ')||'none')+(c.some(x=>!x.on)?' - NOT SEEN: '+c.filter(x=>!x.on).map(x=>x.t+' at '+x.t0).join(', '):''),c);
    if(b0)L.say(Math.abs(b0.t-bd.t)<=0.5&&Math.abs(b0.l-bd.l)<=0.5&&Math.abs(b0.r-bd.r)<=0.5,T+'p the board is where it is without them ('+[bd.l,bd.t].join(',')+', was '+[b0.l,b0.t].join(',')+')',{now:bd,was:b0});}
  if(S.review){const hd=o.btn.filter(x=>(x.t+x.b)/2<(real?26+48:50)) /* by its middle: the taps of the graph's marks reach up into the row */,has=(re)=>hd.some(x=>re.test(x.n));L.say(has(/^Back/)&&has(/^More$/)&&has(/^Menu/)&&(S.ana?/Analysis/:/Game review/).test(o.title||'')&&hd.length===3,T+'i its own top row: Back, "'+o.title+'", More, the menu',hd.map(x=>x.n));}
  L.say(o.over<=1&&errs.length===0,T+'k nothing scrolls and no app error',{over:o.over,errs:errs.slice(0,3)});}
// the lines about every screen of one iPad together
function all(geo,out){const up=Object.keys(out).filter(k=>out[k]&&out[k].board),W=up.map(k=>[k,r1(out[k].board.r-out[k].board.l),out[k].board.t]);const w0=up.length?out[up[0]].vw:0,t=W.map(x=>x[2]);
  // the board is the page's whole width everywhere, and starts at 226; higher only where the page is too short for that: then nothing is left under its rows, which are at their 44
  const under=(k)=>{const o=out[k],u=o.btn.filter(x=>x.top&&x.t>=o.board.b-0.5);return {free:r1(o.vh-o.safeB-Math.max(...u.map(x=>x.b))),row:r1(Math.max(...u.map(x=>x.b-x.t)))};},high=W.filter(x=>x[2]<226-1.5).map(x=>[x[0],x[2],under(x[0])]);
  const kept=(k)=>SCREENS[k]&&SCREENS[k].one?ROW:0;   /* q: the second row's place under a single row is no free room */
  L.say(up.length>1&&W.every(x=>Math.abs(x[1]-w0)<=1)&&t.every(v=>v<=226+1.5)&&high.every(x=>x[2].row<=45.5&&x[2].free<=15+kept(x[0])),geo+': TC-LY37e one board on '+up.length+' screens: '+w0+' wide, the whole page; it starts at 226 on '+(up.length-high.length)+' of them'+(high.length?', higher where the page has no room left: '+high.map(x=>x[0]+' '+x[1]).join(', '):''),{W,high});
  const ink=up.map(k=>[k,[...new Set(out[k].let.map(x=>x.ink))].sort().join(' | '),[...new Set(out[k].let.map(x=>x.fs))].join(',')]);
  L.say(ink.length>1&&new Set(ink.map(x=>x[1])).size===1&&ink[0][1].length>0,geo+': TC-LY37h the board\'s letters have one ink on every board: '+[...new Set(ink.map(x=>x[1]))].join(' AND '),ink);
  pieces(geo,out);}
function pieces(geo,out){const pc=Object.keys(out).filter(k=>out[k]&&out[k].board&&out[k].pcs.length).map(k=>[k,Math.min(...out[k].pcs),Math.max(...out[k].pcs)]);
  L.say(pc.length>1&&Math.max(...pc.map(x=>x[2]))-Math.min(...pc.map(x=>x[1]))<=0.03,geo+': TC-LY37h the pieces have one size on '+pc.length+' boards: '+Math.min(...pc.map(x=>x[1]))+' to '+Math.max(...pc.map(x=>x[2]))+' of a square',pc);}
module.exports={READ,SCREENS,STUB,own,walk,GUT,ROW};
// ── m: the sum itself, no browser ──
function sum(){const T='TC-LY37m ';const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8'),pick=(re)=>{const m=re.exec(src);return m?m[0]:null;};
  const f=pick(/const roomShare=[^\n]*\n/),at=pick(/const BOARD_AT=\d+/),row=pick(/PAD_ROW=\d+/),used=(src.match(/roomShare\(/g)||[]).length;if(!L.say(!!f&&!!at&&!!row&&used>=2,T+'DENOMINATOR the sum is in chess.jsx and the fits use it ('+used+' uses)',{f:!!f,at,row}))return;
  const T0=+at.split('=')[1],R0=+row.split('=')[1];const share=new Function('PAD_ROW','BOARD_AT',f+'return roomShare;')(R0,T0);let n=0,worst=0,old=0;const bad=[];
  for(const k of [0,1,2])for(let H=700;H<=1500;H+=3)for(const W of [600,744,768,810,820,834,1024,1032])for(const fr of [0,0.3,0.5]){if(H<=W||H>=W*1.6)continue;
    // a page: top0 is the board's top with nothing above it, fix what stands under the board with rows of 44, room what is then free. What is over is read off scrollHeight, in whole points
    const top0=149+fr,fix=22+44*Math.max(1,k)+(k===2?0:20),room=H-top0-Math.min(W,H-top0-fix)-fix;const spare=(s,r)=>{const v=room-s-k*(r-44);return v<0?(Math.round(-v)>0.5?-Math.round(-v):0):v;};
    for(const [s0,r0] of [[0,44],[0,52],[50,44],[90,52],[12.5,47]]){n++;let s=s0,r=k?r0:44,i=0;for(;i<30;i++){const g=share(s,T0-top0-s,spare(s,r),r,k),q=Math.abs(g.slot-s)>=0.5?g.slot:s;if(q===s&&g.row===r)break;s=q;r=g.row;}
      worst=Math.max(worst,i);const left=room-s-k*(r-44);if(i>=30||left<-0.51||r<44||r>R0||(r>44&&top0+s<T0-0.5)||(k&&left>=k&&r<R0&&top0+s>=T0-0.5))bad.push({rows:k,H,W,start:s0+'/'+r0,end:s+'/'+r,left:Math.round(left*10)/10,steps:i});
      if(k){let a=s0,b=r0,j=0;for(;j<30;j++){const e=spare(a,b),w=Math.max(0,Math.floor(Math.min(T0-top0,a+e)*2)/2),h=Math.max(44,Math.min(R0,b+Math.floor((e+0.01)/k))),q=Math.abs(w-a)>=0.5?w:a;if(q===a&&h===b)break;a=q;b=h;}if(j>=30)old++;}}}
  L.say(old>1000,T+'DENOMINATOR the two rules of before, each off the same reading, never come to rest in '+old+' of these '+n+' pages');
  L.say(n>20000&&!bad.length&&worst<=3,T+'one sum for the board\'s place and the rows: at rest after '+worst+' steps at the most on all '+n+' pages, never over the page, the rows taller than 44 only once the board stands at '+T0,bad.slice(0,5));}
// ── n: every screen, through the sizes, both ways round ──
async function rest(names){const sizes=REST.turns(REST.SIZES);let g=0;for(const n of names){const s=SCREENS[n];const b=await L.launch(L.geoOpts({geo:'w820h1180',name:'g591-rest-'+n,dev:false,store:Object.assign({ct_pool:'3'},s.own?own():(s.store||{}))}));if(s.stub)await standIn(b.page,typeof s.stub==='function'?s.stub:STUB,s.arg);
    const o=await REST.late((async()=>{await b.open(s.url);b._ctReview=null;await s.open(b);await b.settle(700);})(),90000);const bad=[];let most=0,seen=0;
    if(o.late||o.e)bad.push('it did not open: '+(o.e||'no answer in 90 s'));else for(const [w,h] of sizes){const r=await REST.atRest(b,w,h);seen++;most=Math.max(most,r.most||0);if(!r.ok)bad.push(w+'x'+h+': '+r.why);if(r.dead)break;if(h>w&&!(r.board&&Math.abs(r.board[2]-w)<=1))bad.push(w+'x'+h+': the board is '+(r.board?r.board[2]:'not there')+' wide');}
    if(L.say(!bad.length&&seen===sizes.length&&!b.errs.length,'TC-LY37n '+n+': at rest at all '+sizes.length+' sizes, '+most+' steps in one frame at the most, the board the page\'s whole width on every upright one'+(bad.length?' - '+bad.slice(0,3).join(' | '):''),{bad,errs:b.errs.slice(0,3)}))g++;await REST.late(b.close(),4000);}
  return g;}
if(require.main===module)L.run(async()=>{const RST=process.env.CT_G591_REST||'';if(!FROM&&RST!=='0'&&(!ONLY.length||RST==='1')){sum();if(!process.env.CT_G591_GEOS||RST==='1')await rest(Object.keys(SCREENS).filter(k=>!SCREENS[k].at&&(!ONLY.length||ONLY.includes(k))));if(RST==='1')return;}const names=Object.keys(SCREENS).filter(k=>!ONLY.length||ONLY.includes(k));if(ONLY.length||GEOS.length<PADS.length+PHONES.length)L.note('CT_G591_*: '+GEOS.join(',')+' '+names.join(',')+' - a part, never the suite');
  if(FROM)L.note('CT_G591_FROM: the checks alone, over readings kept in '+FROM+' - no browser, never the suite');
  for(const geo of GEOS){const phone=PHONES.includes(geo),real=/r$/.test(geo),out={};
    if(FROM)for(const n of names){let o=null;try{o=JSON.parse(fs.readFileSync(path.join(FROM,TAG+geo+'-'+n+'.json'),'utf8'));}catch(e){L.note(geo+' '+n+': no reading kept');continue;}one(geo,n,o,null,[],out);}
    else await walk(SCREENS,names.filter(n=>!((phone&&!FEW.includes(n))||(real&&!MORE.includes(n))||(SCREENS[n].at&&!SCREENS[n].at.includes(geo)))),{geo:real?geo.slice(0,-1):geo,ins:INS[geo],gate:'g591'},async(b,n,err)=>{let o=null;try{o=await b.page.evaluate(READ);}catch(e){err=err||String(e&&e.message||e).split('\n')[0].slice(0,200);}
      if(KEEP){try{fs.mkdirSync(KEEP,{recursive:true});await b.page.screenshot({path:path.join(KEEP,TAG+geo+'-'+n+'.png')});fs.writeFileSync(path.join(KEEP,TAG+geo+'-'+n+'.json'),JSON.stringify(o));}catch(e){}}
      one(geo,n,o,err,b.errs,out);});
    if(names.length<2){L.note(geo+': one screen alone - the lines about all screens together (e, h) are not asked');continue;}
    if(!phone)all(geo,out);else pieces(geo,out);}
},'G591');
