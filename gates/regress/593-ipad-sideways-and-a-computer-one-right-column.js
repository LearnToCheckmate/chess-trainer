'use strict';
// GEOMETRY [batch 18 B20, LY39]: the five windows his answer is closed on - 1180x820 and 1024x768 (an iPad held sideways), 1366x1024 (the largest iPad), 1440x900 and 1920x1080 (a computer) -
// the first also from its Home Screen icon (real insets 24 and 20), and his phone held sideways (761x375; 812x375 with its real insets 0,21,47,47) and upright (375x761 with ct_safe 51,31, R19),
// which must not change.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: a lesson in its demo and in practice; Tactics and Strategy at their first card; Puzzles in training, with a hint, solved, and free play; the mistakes drill; a game against the computer
//   after two moves of each side; Pass & Play; a live online game by a stand-in, and one of 60 moves; Review on a move; New game; Home. NEVER VISITS: the Brilliant drill (the mistakes drill's own
//   component), the Lichess page, First steps and the notation page (gates 544, 545, 474), a coach game, a clock against the computer, larger system text, a window resized while it is open.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; the review is recorded (gates/fixtures/opera-review-cache.json); the game against the computer is played by the app's own engine and no
// assertion reads what it answered.
// gates/regress/593-ipad-sideways-and-a-computer-one-right-column.js - LY39. TC-LY39a..n. US-R408.
//
// WHY [batch 18, jobs/ipad-sideways-and-computer-one-right-column-2026-12-23; Kunal's answer A on question 284, 4:17pm ET Wed 23 Dec 2026, 'yes, one right column on every screen with a board, with
// a full list of moves in games and Review', on the picture the Desk holds for that question]: on an iPad held sideways and on a computer Puzzles still had its old word buttons, a game's graph
// filled the column and its moves had one line, and the last row touched the edge of the window.
//   a  DENOMINATOR each screen is up: a board of eight columns, and beside it a column with a way back, the menu and a row of buttons at its foot
//   b  the title line: 8 from the top and 48 tall - the way back at the column's left end, the title in the middle, the menu at its right end, all on one line, the same on every screen
//   c  under it, 8 lower, the card, the white bubble or the opponent's bar, as wide as the column
//   d  the rows at the foot are 50 tall and the last ends 12 over the edge (over the home bar's strip where that is more): the icons, and under them Previous, the count and Next where a screen has them.
//      In a column under 294 wide Puzzles has the two arrows for a move in its last row, as on a narrow phone held sideways, and the count in a row of its own over the icons
//   e  Puzzles and the drills have no word button left: the icon row says nothing in words, and no button anywhere says Hint, Show, Reset or Prev
//   f  what he reads is 17 to 20 points, every other word 13 or more
//   g  a game's graph is about 130 tall
//   h  a game's moves stand in two columns under their numbers, 44 tall, the last one marked and in sight
//   i  a game of 60 moves: the list scrolls and the page does not; the last move is in sight; a tap on an early move puts it on the board and keeps it in sight; Live brings the last one back
//   j  the board is as large as it was and stands where it stood (WIDE, the app's own rule for it, which this job did not touch; read at 1180x820 on the tree before: 820 at 3,0 on every screen)
//   k  New game: two halves, the opponents left and Play as, Coach mode and Time right, starting and ending on one line, every row of one kind of one height
//   l  Home's small pieces are drawn whole for as long as they can be seen
//   m  on a phone nothing of it is on the page: no mark, no sheet, rows of 44
//   n  nothing scrolls and zero app errors
//   o  each player's name is whole in its bar, 14 points or more, also in a game with a clock and the evaluation on (seen on the gallery's iPad recording, 24 Dec 2026: 'Computer' read 'C')
// THE INSTRUMENT. The board is the widest grid of eight columns; the column is everything right of it. Buttons are found by their names and by where they stand, never by a hook this job added; the
// list of moves by its buttons' names ('Move 12, White: Nf3').
// CT_G593_GEOS, CT_G593_SCREENS narrow a run (a part, never the suite); CT_G593_KEEP=<folder> keeps a picture and the readings of every screen, CT_G593_FROM=<folder> runs the checks alone over
// readings kept that way, in node with no browser (a try of the gate's own arithmetic, never the suite).
const fs=require('fs'),path=require('path');
const L=require('../lib'),P=require('../drive/play'),H=require('../drive/home');const G591=require('./591-ipad-upright-one-rule-for-the-screens-with-a-board.js');
const PADS=['w1180h820','w1024h768','w1440h900','w1366h1024','w1920h1080','w1180h820r'],PHONES=['w761h375','w812h375r','kunal761'],INS={w1180h820r:'24,20',w812h375r:'0,21,47,47'};
const GEOS=(process.env.CT_G593_GEOS||PADS.concat(PHONES).join(',')).split(',').filter(Boolean),ONLY=(process.env.CT_G593_SCREENS||'').split(',').filter(Boolean),KEEP=process.env.CT_G593_KEEP||'',FROM=process.env.CT_G593_FROM||'',TAG=process.env.CT_G593_TAG||'';
// every screen at the first three sizes, one of each kind at the others, four on a phone
const FEW=['demo','tactics','train','mistakes','cpu','clock','long','review','newgame','home'],PHONE=['demo','train','cpu','review'];
const TOP=8,TITLE=48,GAP=8,ROW=50,BETWEEN=6,FOOT=12,GRAPH=130;const r1=(v)=>Math.round(v*10)/10;
/* the board on a wide window: the window's height, or what its width leaves beside the column's least (SQ's rule before this job: 320 in a game, 270 in a lesson, 272 in Review, a fifth of the
   width and 196 at the least in Puzzles and the drills; the trainers' own: the width less 256) */
const WIDE=(n,vw,vh,ins)=>/^(tactics|strategy)$/.test(n)?Math.min(vh,vw-256):Math.min(n==='review'?vh-ins.t-ins.b:vh,vw-20-(/^(cpu|clock|pp|online|long)$/.test(n)?320:/^(demo|practice)$/.test(n)?270:n==='review'?272:Math.max(196,Math.round(vw*0.2))));
// the first 60 moves of a game of the bench, for the stand-in's long game
const LONG=(()=>{const t=fs.readFileSync(path.join(__dirname,'..','..','claude','agents','bench','pgn','174540842570.pgn'),'utf8').replace(/\[[^\]]*\]/g,'').replace(/\{[^}]*\}/g,'');
  return t.split(/\s+/).map(x=>x.replace(/^\d+\.+/,'')).filter(x=>x&&!/^\d+\.*$/.test(x)&&!/^(1-0|0-1|1\/2-1\/2|\*)$/.test(x)).slice(0,120);})();
const LONGSTUB=(moves)=>{const me={uid:'u-me',name:'Robin'},them={uid:'u-them',name:'Sam'};const doc={id:'g1',code:'ABCDE',status:'active',moves,chat:[],tc:{init:3600,inc:0,label:'60 min'},moveAt:Date.now(),w:me,b:them,clk:{w:3600000,b:3600000}};
  const watch=[];const V=window.__vc={doc,push(d){Object.assign(doc,d);const s=JSON.parse(JSON.stringify(doc));for(const cb of watch)cb(s);}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){watch.push(cb);setTimeout(()=>V.push({}),30);return ()=>{};},gamePush:async(id,d)=>{setTimeout(()=>V.push(d),20);return true;},mmFind:async()=>true,mmCancel(){},gameLeave(){watch.length=0;}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
// everything the assertions read, in one look at the page
const READ=()=>{const f=(v)=>Math.round(v*10)/10,cs=(e)=>getComputedStyle(e);const vis=(e)=>{const r=e.getBoundingClientRect();if(!(r.width>=1&&r.height>=1))return false;for(let n=e;n&&n.nodeType===1;n=n.parentElement){const c=cs(n);if(c.display==='none'||c.visibility==='hidden'||c.opacity==='0'||/inset\(50%\)/.test(c.clipPath||''))return false;}return true;};
  const box=(e)=>{const r=e.getBoundingClientRect();return {l:f(r.left),t:f(r.top),r:f(r.right),b:f(r.bottom)};};const nm=(e)=>(e.getAttribute('aria-label')||e.innerText||'').replace(/\s+/g,' ').trim().slice(0,60);
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&cs(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0],G=g&&g.getBoundingClientRect(),X=G?G.right-1:0;
  const top=(e)=>{const r=e.getBoundingClientRect(),h=document.elementFromPoint((Math.max(0,r.left)+Math.min(innerWidth,r.right))/2,(Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2);return !!h&&(h===e||e.contains(h));};
  const env=(side)=>{const e=document.createElement('div');e.style.cssText='position:fixed;left:0;top:0;width:1px;height:env(safe-area-inset-'+side+',0px);visibility:hidden';document.body.appendChild(e);const h=f(e.getBoundingClientRect().height);e.remove();return h;};
  const root=document.getElementById('root'),pad=document.querySelector('[data-pad]');const o={vw:innerWidth,vh:innerHeight,ins:{t:env('top'),b:env('bottom')},pad:pad?pad.getAttribute('data-pad'):null,sheet:!!document.querySelector('style[data-ct="pad-side-rule"]'),over:root?root.scrollHeight-root.clientHeight:0,board:g?box(g):null,btn:[],txt:[],box:[],list:null,graph:null,title:null};
  const words=(e)=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,t=[];while((n=w.nextNode())){const s=(n.nodeValue||'').replace(/\s+/g,' ').trim();if(s&&n.parentElement&&vis(n.parentElement))t.push(s);}return t.join(' ');};
  for(const e of document.querySelectorAll('button,[role="button"],a[href]')){if(g&&g.contains(e))continue;if(e.getBoundingClientRect().left<X||!vis(e))continue;o.btn.push(Object.assign(box(e),{n:nm(e),w:words(e).slice(0,60),top:top(e)}));}
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').replace(/\s+/g,' ').trim();if(!t)continue;const e=n.parentElement;if(!e||e.closest('style,script')||(g&&g.contains(e)))continue;const rg=document.createRange();rg.selectNodeContents(n);const r=rg.getBoundingClientRect();
    if(!(r.width>=1&&r.height>=1)||r.bottom<=0||r.top>=innerHeight||r.left<X||r.left>=innerWidth||!vis(e))continue;const q=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);
    o.txt.push({t:t.slice(0,90),l:f(r.left),t0:f(r.top),r:f(r.right),b:f(r.bottom),fs:parseFloat(cs(e).fontSize),btn:!!e.closest('button'),on:!!q&&(q===e||e.contains(q)||q.contains(e))});}
  if(g)for(const e of document.querySelectorAll('div,button')){if(g.contains(e)||e.contains(g)||!vis(e))continue;const r=e.getBoundingClientRect();if(r.left<X||r.height<24||r.height>300||r.top<40||r.top>innerHeight*0.4||r.width<(innerWidth-G.right)*0.3)continue;const c=cs(e);
      const own=(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')||(c.backgroundColor!=='rgba(0, 0, 0, 0)'&&c.backgroundColor!=='transparent')||c.backgroundImage!=='none';if(!own)continue;o.box.push(Object.assign(box(e),{words:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,60),top:top(e)}));}
  const mv=[...document.querySelectorAll('button')].filter(e=>/^Move \d+, (White|Black): /.test(e.getAttribute('aria-label')||'')&&vis(e));
  if(mv.length){let s=mv[0].parentElement;while(s&&!/auto|scroll/.test(cs(s).overflowY))s=s.parentElement;const c=mv.find(e=>e.getAttribute('aria-current')==='true');
    o.list=s?Object.assign(box(s),{sh:s.scrollHeight,ch:s.clientHeight,n:mv.length,cur:c?Object.assign(box(c),{n:nm(c)}):null,last:nm(mv[mv.length-1]),wx:[...new Set(mv.filter(e=>/White/.test(nm(e))).map(e=>f(e.getBoundingClientRect().left)))],bx:[...new Set(mv.filter(e=>/Black/.test(nm(e))).map(e=>f(e.getBoundingClientRect().left)))],h:[...new Set(mv.map(e=>f(e.getBoundingClientRect().height)))]}):null;}
  {const e=[...document.querySelectorAll('[role="img"],[data-ct="eval-graph"]')].find(x=>(x.getAttribute('data-ct')==='eval-graph'||/^Evaluation/.test(x.getAttribute('aria-label')||''))&&vis(x)&&x.getBoundingClientRect().left>=X-2);if(e)o.graph=box(e);}
  {const e=[...document.querySelectorAll('[data-ct="top-title"],[data-ct="lesson-name"]')/* a lesson's own name is its title line */].filter(x=>vis(x)&&x.getBoundingClientRect().right>X).sort((a,c)=>a.getBoundingClientRect().top-c.getBoundingClientRect().top)[0];if(e){const rg=document.createRange();rg.selectNodeContents(e);const r=rg.getBoundingClientRect();o.title={t:(e.innerText||'').trim(),y:f((r.top+r.bottom)/2),x:f((r.left+r.right)/2)};}}
  o.names=[...document.querySelectorAll('[data-ct="pbar-top"],[data-ct="pbar-bottom"]')].filter(vis).map(e=>{const n=[...e.querySelectorAll('span')].find(x=>x.children.length===0&&/\p{L}{2}/u.test(x.textContent||'')&&parseInt(cs(x).fontWeight)>=700);return n?{t:n.textContent,w:n.clientWidth,sw:n.scrollWidth,fs:parseFloat(cs(n).fontSize)}:null;});
  o.pieces=g?[...g.querySelectorAll('img')].filter(e=>e.getBoundingClientRect().width>G.width/16).map(e=>{const r=e.getBoundingClientRect();return Math.floor((r.left+r.width/2-G.left)/(G.width/8))+8*Math.floor((r.top+r.height/2-G.top)/(G.width/8));}).sort((a,b)=>a-b).join('.'):'';return o;};
// New game's two halves, by the words of its controls
const NEWGAME=()=>{const f=(v)=>Math.round(v*10)/10,B=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return r.width>1?{l:f(r.left),t:f(r.top),r:f(r.right),b:f(r.bottom),h:f(r.height)}:null;};
  const st=[...document.querySelectorAll('button')].find(e=>/^Start game$/.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>1);if(!st)return null;let sh=st;while(sh&&getComputedStyle(sh).position!=='fixed')sh=sh.parentElement;
  const all=[...sh.querySelectorAll('button')],by=(re)=>B(all.find(e=>re.test((e.innerText||'').replace(/\s+/g,' ').trim())&&e.getBoundingClientRect().width>1));const sel=sh.querySelector('select'),lab=sel&&(sel.closest('label')||sel.parentElement);
  return {tiles:['Online','Computer','Pass & Play','Friends','Play nearby','Tournaments'].map(w=>by(new RegExp('^(\\S+ )?'+w.replace(/[&]/g,'&')+'$'))),white:by(/^(\S+ )?White$/),black:by(/^(\S+ )?Black$/),coach:by(/^Coach mode/),time:B(lab),start:B(st),scan:by(/Scan with camera/),over:sh.scrollHeight-sh.clientHeight,vw:innerWidth};};
// Home's small pieces: each toppling pawn at twenty points of its own animation - where it is and how much of it can be seen
const PAWNS=()=>{const f=(v)=>Math.round(v*10)/10;const all=[...document.querySelectorAll('div')].filter(e=>/^ct-top[lr]w?$/.test(e.className||'')&&e.getBoundingClientRect().width>1);if(!all.length)return null;let bx=all[0].parentElement;while(bx&&getComputedStyle(bx).overflow!=='hidden')bx=bx.parentElement;const q=bx.getBoundingClientRect();
  const out=[];for(const e of all){const a=e.getAnimations()[0];if(!a){out.push({none:true});continue;}const d=a.effect.getComputedTiming();a.pause();for(let k=0;k<=20;k++){a.currentTime=(d.delay||0)+d.activeDuration*k/20;const r=e.getBoundingClientRect(),op=parseFloat(getComputedStyle(e).opacity);if(op>0.05)out.push({k,op:f(op),cut:f(Math.max(0,r.bottom-q.bottom,q.top-r.top,q.left-r.left,r.right-q.right))});}}
  return {n:all.length,box:f(q.height),worst:Math.max(0,...out.map(x=>x.cut||0)),read:out.length,none:out.filter(x=>x.none).length};};
const S1=G591.SCREENS,SCREENS={demo:S1.demo,practice:S1.practice,tactics:S1.tactics,strategy:S1.strategy,train:S1.train,hint:S1.hint,solved:S1.solved,free:S1.free,mistakes:S1.mistakes,cpu:S1.cpu,clock:{...S1.cpu,/* a new game as a player starts it: nobody taps Moves, and the list is there */open:async b=>{await P.states['setup-clock'](b);await P.tapStart(b,900);await b.move('e2','e4',900);await b.settle(900);}},pp:S1.pp,online:S1.online,
  long:{store:{ct_bril_reset_v1:'1'},url:'index.html?g=ABCDE',stub:LONGSTUB,arg:LONG,open:async b=>{await b.settle(1300);}},review:S1.review,
  newgame:{open:async b=>{await P.states['setup'](b);}},home:{open:async b=>{await H.states['home'](b);}}};
const GAMES=/^(cpu|clock|pp|online|long)$/,ONEROW=/^(cpu|clock|pp|online|long|review)$/,PUZ=/^(train|hint|solved|free|mistakes)$/;
// the checks on one screen's readings
function one(geo,n,o,err,errs,out){const T=geo+' '+n+': TC-LY39',phone=PHONES.includes(geo);out[n]=o;const bd=o&&o.board,ins=o?o.ins:{t:0,b:0};
  const col=o&&bd?o.btn.filter(x=>x.top):[],back=col.find(x=>/^(Back|Home|Close lesson)/.test(x.n)&&x.t<ins.t+70),menu=col.find(x=>/^Menu/.test(x.n)&&x.t<ins.t+70),low=col.length?Math.max(...col.map(x=>x.b)):0,last=col.filter(x=>x.b>=low-2);
  if(phone){L.say(!err&&!!bd&&o.pad!=='side'&&!o.sheet&&(geo==='kunal761'||(last.length>=3&&last.every(x=>x.b-x.t<=45.5))),T+'m a phone has none of it: no mark, no sheet'+(geo==='kunal761'?'':', its last row '+[...new Set(last.map(x=>r1(x.b-x.t)))].join(' and ')+' tall')+(err?' ('+err+')':''),o&&{pad:o.pad,sheet:o.sheet});return;}
  if(!L.say(!err&&!!bd&&bd.r-bd.l>=300&&o.pad==='side'&&!!back&&!!menu&&last.length>=2,T+'a DENOMINATOR the screen is up: a board '+(bd?r1(bd.r-bd.l)+' wide at '+bd.l+','+bd.t:'missing')+', '+col.length+' buttons in the column, '+last.length+' of them in its last row'+(err?' ('+err+')':''),o&&{pad:o.pad,title:o.title,col:col.map(x=>x.n+' '+[x.l,x.t,x.r,x.b].join(',')).slice(0,14)}))return;
  const cl=back.l,cr=menu.r,y=ins.t+TOP+TITLE/2;out[n].cr=cr;out[n].cl=cl;
  /* the title stands in the middle of the column; where a second button stands beside the menu (Review's three dots), in the middle of the room between the way back and that button */
  const by=col.filter(x=>x!==menu&&x!==back&&Math.abs((x.t+x.b)/2-y)<=1&&x.r<=menu.l&&x.l>back.r).sort((a,z)=>a.l-z.l)[0],mid=by?(back.r+by.l)/2:(cl+cr)/2;
  L.say([back,menu].every(x=>Math.abs((x.t+x.b)/2-y)<=1&&x.b-x.t>=43.9)&&!!o.title&&Math.abs(o.title.y-y)<=2&&Math.abs(o.title.x-mid)<=2.5,T+'b the title line is 8 from the top and 48 tall: its middle at '+y+' - '+back.n+' '+r1((back.t+back.b)/2)+', "'+(o.title&&o.title.t)+'" '+(o.title&&o.title.y)+' in the middle '+(by?'between the way back and '+by.n:'of the column')+', the menu '+r1((menu.t+menu.b)/2),{back,menu,by,title:o.title});
  // c: what stands under the title line. A lesson's bubble starts after its tail, 8 in from the column's left
  const t0=ins.t+TOP+TITLE+GAP,K=o.box.filter(x=>x.top&&x.words&&Math.abs(x.t-t0)<=3).sort((a,z)=>(z.r-z.l)-(a.r-a.l))[0];
  L.say(!!K&&Math.abs(K.t-t0)<=1&&K.l-cl>=-0.6&&K.l-cl<=(/^(demo|practice)$/.test(n)?9:1)&&Math.abs(cr-K.r)<=1,T+'c under it, at '+t0+', stands what is as wide as the column: '+(K?[K.l,K.t,K.r,K.b].join(',')+' ("'+K.words.slice(0,40)+'")':'nothing found')+' in '+cl+'..'+cr,o.box.slice(0,6));
  // d: the rows at the foot
  const foot=o.vh-Math.max(FOOT,ins.b+4),up=ONEROW.test(n)?null:col.filter(x=>Math.abs(x.b-(foot-ROW-BETWEEN))<=2);
  L.say(last.every(x=>Math.abs(x.b-x.t-ROW)<=0.6&&Math.abs(x.b-foot)<=1)&&(!up||(up.length>=(n==='strategy'?1:3)&&up.every(x=>Math.abs(x.b-x.t-ROW)<=0.6))),T+'d the rows at the foot are 50 tall: the last '+[...new Set(last.map(x=>r1(x.b-x.t)))].join('/')+', ending '+r1(o.vh-low)+' over the edge'+(up?'; the icons over it '+[...new Set(up.map(x=>r1(x.b-x.t)))].join('/')+' ('+up.length+' of them)':''),{foot,last:last.map(x=>x.n+' '+[x.l,x.t,x.r,x.b].join(','))});
  const midw=last.find(x=>/^(Puzzle|Card|Motif|Idea|Lesson) \d+ of \d+/.test(x.n)||/\d+ of \d+/.test(x.w));/* with one card the count is words, not a button */const narrow=/^(train|hint|solved|free)$/.test(n)&&cr-cl<294,own=narrow?col.find(x=>/^(Puzzle|Tier|\S+) \d+ of \d+/.test(x.w)&&Math.abs(x.b-(foot-2*(ROW+BETWEEN)))<=2&&x.r-x.l>=cr-cl-2):null;
  if(narrow)L.say(!!own&&Math.abs(own.b-own.t-ROW)<=0.6&&last.length===4&&['Previous puzzle','Previous move','Next move','Next puzzle'].every(k=>last.some(x=>x.n===k)),T+'d a column '+r1(cr-cl)+' wide: the count has a row of its own over the icons ('+(own?own.w:'not found')+') and the last row is '+last.map(x=>x.n).join(', '),col.map(x=>x.n+' '+[x.l,x.t,x.r,x.b].join(',')).slice(2));
  else if(up)L.say((last.length===3||(last.length===2&&!midw))&&last.some(x=>/^Previous/.test(x.n))&&last.some(x=>/^Next/.test(x.n))&&(!!midw||o.txt.some(x=>/\d+ of \d+/.test(x.t)&&x.t0>=foot-ROW)),T+'d the last row is Previous, the count and Next: '+last.map(x=>x.w||x.n).join(' | '),last.map(x=>x.n));
  // e
  if(PUZ.test(n)){const wd=o.btn.filter(x=>/^(\S+ )?(Hint|Show|Show move|Reset|Retry|Undo)$|Prev\b|^Next \u203a$/.test(x.w));L.say(up.length>=4&&up.every(x=>!/\p{L}/u.test(x.w))&&wd.length===0,T+'e no word button is left: the icon row ('+up.map(x=>x.n).join(', ')+') says nothing in words, and no button says Hint, Show, Reset or Prev'+(wd.length?' - FOUND '+wd.map(x=>x.w).join(', '):''),wd);}
  // f
  const say=K&&!ONEROW.test(n)?o.txt.filter(x=>x.on&&!x.btn&&x.t0>=K.t-1&&x.b<=K.b+1&&x.t.length>=16&&/\p{L}{3}.*\s.*\p{L}{2}/u.test(x.t)):[],small=o.txt.filter(x=>x.fs<13&&/[\p{L}\d]/u.test(x.t));
  if(!ONEROW.test(n))L.say(say.length>0&&say.every(x=>x.fs>=17&&x.fs<=20),T+'f what he reads is '+[...new Set(say.map(x=>x.fs))].join(', ')+' points',say.slice(0,5));
  L.say(o.txt.length>=3&&!small.length,T+'f no word of the column is under 13 points ('+o.txt.length+' read, the smallest '+Math.min(...o.txt.filter(x=>/[\p{L}\d]/u.test(x.t)).map(x=>x.fs))+')',small.slice(0,8));
  if(ONEROW.test(n))L.say(o.names.length===2&&o.names.every(x=>!!x&&x.w>0&&x.sw<=x.w+1&&x.fs>=14),T+'o each player\'s name is whole in its bar: '+o.names.map(x=>x?'"'+x.t+'" '+x.sw+' in '+x.w+' at '+x.fs:'none').join(', '),o.names);
  if(n==='cpu'||n==='review')L.say(!!o.graph&&o.graph.b-o.graph.t>=110&&o.graph.b-o.graph.t<=150&&Math.abs(o.graph.r-cr)<=2,T+'g the graph is about 130 tall: '+(o.graph?r1(o.graph.b-o.graph.t):'none'),o.graph);
  if(GAMES.test(n)){const q=o.list,sight=!!q&&!!q.cur&&q.cur.t>=q.t-1&&q.cur.b<=q.b+1;L.say(!!q&&q.wx.length===1&&q.bx.length===1&&q.bx[0]>q.wx[0]+60&&q.h.every(h=>Math.abs(h-44)<=0.6)&&q.b-q.t>=88&&!!q.cur&&q.cur.n===q.last&&sight,T+'h its moves stand in two columns, 44 tall each: '+(q?q.n+' moves, White\'s at '+q.wx.join('/')+' and Black\'s at '+q.bx.join('/')+', the list '+r1(q.b-q.t)+' tall, the last one ("'+(q.cur&&q.cur.n)+'") marked and in sight':'no list'),q);}
  const w=WIDE(n,o.vw,o.vh,ins);L.say(Math.abs(bd.r-bd.l-w)<=1&&bd.t>=-0.5&&bd.b<=o.vh+0.5&&bd.l>=2.5,T+'j the board is as large as it was: '+r1(bd.r-bd.l)+' wide ('+w+' by the rule before) at '+bd.l+','+bd.t,{board:bd,w});
  L.say(o.over<=1&&errs.length===0,T+'n nothing scrolls and no app error',{over:o.over,errs:errs.slice(0,3)});}
// the lines about every screen of one window together. Review keeps its evaluation bar beside the board, so its column starts 22 further in; the title line and both ends of the rows do not move otherwise
function all(geo,out){const k=Object.keys(out).filter(n=>out[n]&&out[n].cr!==undefined&&n!=='newgame'&&n!=='home');const cr=k.map(n=>out[n].cr),ty=k.map(n=>out[n].title&&out[n].title.y).filter(v=>v!=null);
  L.say(k.length>1&&Math.max(...cr)-Math.min(...cr)<=1&&ty.length===k.length&&Math.max(...ty)-Math.min(...ty)<=2,geo+': TC-LY39b one column on '+k.length+' screens: its right end at '+Math.min(...cr)+(Math.max(...cr)-Math.min(...cr)>0.5?' to '+Math.max(...cr):'')+', the title\'s middle at '+Math.min(...ty)+' to '+Math.max(...ty),k.map(n=>[n,out[n].cr,out[n].title&&out[n].title.y]));}
// i: the long game, walked
async function walkLong(geo,b,o){const T=geo+' long: TC-LY39i ';const sight=(m)=>!!m&&!!m.list&&!!m.list.cur&&m.list.cur.t>=m.list.t-1&&m.list.cur.b<=m.list.b+1;
  L.say(!!o&&!!o.list&&o.list.n===120&&o.list.sh>o.list.ch+400&&o.over<=1&&sight(o)&&/^Move 60, Black/.test(o.list.cur.n),T+'60 moves: the list scrolls ('+(o&&o.list&&o.list.sh+' in '+o.list.ch)+'), the page does not, and the last move is in sight ("'+(o&&o.list&&o.list.cur&&o.list.cur.n)+'")',o&&o.list);
  let m1=null,m2=null,e1=null;try{await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(e=>/^Move 4, White: /.test(e.getAttribute('aria-label')||''));let s=x.parentElement;while(s&&!/auto|scroll/.test(getComputedStyle(s).overflowY))s=s.parentElement;s.scrollTop=0;});await b.settle(300);
    const at=async(re)=>{const q=await b.page.evaluate((src)=>{const e=[...document.querySelectorAll('button')].find(x=>new RegExp(src).test((x.getAttribute('aria-label')||x.innerText||'').trim())&&x.getBoundingClientRect().width>1);if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},re.source);if(!q)throw new Error('no '+re);await b.page.mouse.click(q.x,q.y);await b.settle(700);};
    await at(/^Move 4, White: /);m1=await b.page.evaluate(READ);await at(/^Back to the live game$/);m2=await b.page.evaluate(READ);}catch(e){e1=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  L.say(!e1&&!!m1&&/^Move 4, White/.test(m1.list&&m1.list.cur?m1.list.cur.n:'')&&sight(m1)&&m1.pieces!==o.pieces,T+'a tap on move 4 puts that position on the board, marks it and keeps it in sight'+(e1?' ('+e1+')':''),m1&&m1.list);
  L.say(!!m2&&!!m2.list&&m2.list.cur&&/^Move 60, Black/.test(m2.list.cur.n)&&sight(m2)&&m2.pieces===o.pieces,T+'and Live brings the last move back, in sight ("'+(m2&&m2.list&&m2.list.cur&&m2.list.cur.n)+'")',m2&&m2.list);}
function newGame(geo,m,err,errs){const T=geo+' newgame: TC-LY39k ',t=m?m.tiles:[],ok=!!m&&t.length===6&&t.every(Boolean)&&!!m.white&&!!m.black&&!!m.coach&&!!m.time&&!!m.start;
  if(!L.say(!err&&ok,T+'DENOMINATOR New game is up with six opponents, White and Black, Coach mode, Time and Start game'+(err?' ('+err+')':''),m))return;
  const mid=(m.start.l+m.start.r)/2,same=(a)=>Math.max(...a)-Math.min(...a)<=1;const lb=Math.max(...t.map(x=>x.b));
  L.say(t.every(x=>x.r<=mid)&&[m.white,m.black,m.coach,m.time].every(x=>x.l>=mid-1)&&(!m.scan||(m.scan.r<=mid&&m.scan.t>=lb-0.5)),T+'two halves: the opponents left'+(m.scan?', the scan buttons under them':'')+'; Play as, Coach mode and Time right',m);
  L.say(same([t[0].t,m.white.t])&&Math.abs(lb-m.time.b)<=2&&same(t.map(x=>x.h))&&same([m.white.h,m.black.h,m.coach.h,m.time.h])&&m.white.h>=51.5&&t[0].h>=85.5,T+'their rows are even: both halves start at '+t[0].t+' and end at '+lb+' and '+m.time.b+', the opponents '+t[0].h+' tall, the choices '+m.white.h,{tiles:t.map(x=>x.h),right:[m.white.h,m.coach.h,m.time.h]});
  L.say(m.over<=1&&m.start.t>=Math.max(lb,m.time.b)&&errs.length===0,T+'Start game is under both, nothing scrolls, no app error',{over:m.over,errs:errs.slice(0,3)});}
module.exports={READ,SCREENS,WIDE,LONG};
if(require.main===module)L.run(async()=>{const names=Object.keys(SCREENS).filter(k=>!ONLY.length||ONLY.includes(k));if(ONLY.length||GEOS.length<PADS.length+PHONES.length)L.note('CT_G593_*: '+GEOS.join(',')+' '+names.join(',')+' - a part, never the suite');
  if(FROM)L.note('CT_G593_FROM: the checks alone, over readings kept in '+FROM+' - no browser, never the suite');
  L.say(LONG.length===120,'node: TC-LY39i DENOMINATOR the recorded game gives 60 moves ('+LONG.length+' half moves)',LONG.slice(0,4));
  for(const geo of GEOS){const phone=PHONES.includes(geo),real=/r$/.test(geo),out={},full=/^w(1180h820|1024h768|1440h900)$/.test(geo),mine=names.filter(n=>phone?PHONE.includes(n):full||FEW.includes(n));
    if(FROM){for(const n of mine){if(n==='newgame'||n==='home')continue;let o=null;try{o=JSON.parse(fs.readFileSync(path.join(FROM,TAG+geo+'-'+n+'.json'),'utf8'));}catch(e){L.note(geo+' '+n+': no reading kept');continue;}one(geo,n,o,null,[],out);}}
    else await G591.walk(SCREENS,mine,{geo:real?geo.slice(0,-1):geo,ins:INS[geo],gate:'g593'},async(b,n,err)=>{let o=null;const keep=async()=>{if(!KEEP)return;try{fs.mkdirSync(KEEP,{recursive:true});await b.page.screenshot({path:path.join(KEEP,TAG+geo+'-'+n+'.png')});if(o)fs.writeFileSync(path.join(KEEP,TAG+geo+'-'+n+'.json'),JSON.stringify(o));}catch(e){}};
      if(n==='newgame'){let m=null;try{m=await b.page.evaluate(NEWGAME);}catch(e){err=err||String(e).slice(0,160);}await keep();newGame(geo,m,err,b.errs);return;}
      if(n==='home'){await keep();let m=null;try{m=await b.page.evaluate(PAWNS);}catch(e){err=err||String(e).slice(0,160);}L.say(!err&&(m===null||(m.read>=m.n*4&&m.none===0&&m.worst<=0.6)),geo+' home: TC-LY39l '+(m===null?'Home draws no small pieces at this size':'its '+m.n+' small pieces are whole for as long as they can be seen ('+m.read+' readings, the most any is cut '+m.worst+', in a box '+m.box+' tall)')+(err?' ('+err+')':''),m);return;}
      try{o=await b.page.evaluate(READ);}catch(e){err=err||String(e&&e.message||e).split('\n')[0].slice(0,200);}await keep();one(geo,n,o,err,b.errs,out);if(n==='long'&&!phone)await walkLong(geo,b,o);});
    if(!phone)all(geo,out);}
},'G593');
