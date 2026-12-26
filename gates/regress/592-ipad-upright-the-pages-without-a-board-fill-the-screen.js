'use strict';
// GEOMETRY [batch 18 B7, LY38]: the three upright iPads his answer is closed on - 820x1180, 768x1024, 1024x1366 - the first of them also from its Home Screen icon (real insets 24 and 20),
// and his phone (375x761 with ct_safe 51,31, R19) and the narrowest (320x568), which must not change. A page is opened once at 820x1180 and read there, and then given the size of 768x1024, of 1024x1366
// and of his phone (375x761, no insets) and read again when it stands (gates/drive/settle.js): 24 Dec 2026, opening each of them anew took twelve minutes. Fresh pages at another size: the parts below.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS (all of them at 820x1180, 768x1024, 1024x1366 and 375x761; six at 820x1180 from the Home Screen icon, eight on his phone and five at 320x568 as fresh pages, see PART): Home for a new player and with a game in progress; Discover; the Openings and the Endgames list; New game (against the computer, online, the players' list); Puzzles' journey;
//   Review's list with games and with none (Add games); a review's summary; Your coach; the menu; Look and feel; the sign-in sheet; his own feedback sheet; Achievements; Review's More sheet and a
//   lesson's. NEVER VISITS: the three pages only a signed-in player reaches (Friends, Play nearby, Tournaments), Alerts, Welcome, the scan's own page, the sheets of choice inside a trainer,
//   a lesson's own pages (gate 591 has the boards), larger system text, the split view of two apps, iOS Safari's own fonts and its own way of drawing `zoom`.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; the review is recorded (gates/fixtures/opera-review-cache.json); no page here asks the engine for anything the lines read.
// gates/regress/592-ipad-upright-the-pages-without-a-board-fill-the-screen.js - LY38. TC-LY38a..n. US-R407.
//
// WHY [batch 18, jobs/ipad-upright-pages-without-a-board-fill-the-screen-2026-12-23; Kunal's answer A on question 283, 4:16pm ET Wed 23 Dec 2026, 'yes, the pages without a board fill an upright
// iPad', on the picture the Desk holds for that question: 'The same pages in the same order, 20 to 60 percent larger. Home: a gap between the two cards that touch today. Discover: the four
// pictures half as large again, with even gaps. New game: every button bigger, the header as wide as the screen']: these pages kept their phone size, so half of the iPad stayed empty and the words
// were small.
//   a  DENOMINATOR the page is up: the words that are its own are on the glass
//   b  every word of the page is 14 points or more ON THE GLASS (its type times every zoom it stands in; the painted height of the line says the same)
//   c  the page uses 80 percent of the room it has (from the top row to the tab bar or the foot), or everything it has is shown
//   d  nothing scrolls that did not scroll at its phone size, and the page is as large as it can be: at a twentieth more it would pass 680, or 1.5 times (New game 1.6), or no longer fit
//   e  the column is no wider than 680 (Home and Discover's pictures go to the screen's edges, as on his picture)
//   f  the page is the phone's page: its words in the same order, on as many lines as before it grew
//   g  Home: the streak card and the blue card do not touch; Home is about a fifth larger on 820x1180
//   h  Discover: the four pictures are half as large again, or as large as four of them fit two by two, with even gaps between the rows
//   i  New game: about 60 percent larger, and its top row spans the screen, at the size it has everywhere
//   j  on a phone nothing of it is on the page: no mark, no sheet, nothing drawn larger
//   k  Puzzles' journey: the map fills the width; and zero app errors on every page
//   l  [the orchestrator's run of 24 Dec 2026: Endgames stood at a phone's size, 453 wide with words of 12.5, beside Openings and Gambits at 680] the three lists of lessons are one size, the largest,
//      as they open, with every section shut; and once a section is opened the words of the list are as large as before
//   m  [the same run: a list was fitted for 0.6 of a second and then held] a list that gets more to hold later than that is still fitted: Review's list, with a clock in the page that runs twenty times
//      as fast in the place of a slow machine, and what it holds growing by half after 1.5 seconds; and once he has touched the list it keeps its size
//   n  back from a list, Discover is drawn as it was before it
// THE INSTRUMENT. The page is what is on top: the full-screen layer under the middle of the glass, or the app's own scroller when there is none. A word is a painted run of text with a letter or a
// digit in it, on the page, scrolled out of view or not. "At its phone size" and "a twentieth larger" are measured on the page itself, inside one frame: the growth is taken off or raised, the
// page is measured, the growth is put back - no second launch, no number written down here for either.
// CT_G592_GEOS, CT_G592_SCREENS narrow a run (a part, never the suite); CT_G592_KEEP=<folder> keeps a picture and a dump of every page.
// CONTROL-RECORD: 0b642105 2026-12-25 total=9 red=1 scope=env:CT_G592_GEOS=w820h1180,CT_G592_SCREENS=discover,trial:15689c4fc3bf how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/ipad-upright-pages-without-a-board-fill-the-screen-2026-12-23.json, break the-pages-keep-their-phone-size: nothing is drawn larger: the pages stand at their phone size again, half of the iPad empty and words of 12 points - red: TC-LY38b; each of them passes on the code as it stands (663 of 663 in the checks' own run, k1)
const fs=require('fs'),path=require('path');
const L=require('../lib'),R=require('../drive/review'),D=require('../drive/lesson'),Z=require('../drive/puzzles'),P=require('../drive/play'),H=require('../drive/home'),M=require('../drive/menu');
const REST=require('../drive/settle');
const PADS=['w820h1180','w768h1024','w1024h1366','w820h1180r'],PHONES=['kunal761','se'],INS={w820h1180r:'24,20'};
const TURNED={w768h1024:[768,1024],w1024h1366:[1024,1366],phone:[375,761]};   // read on the page of 820x1180, given that size; by a fresh page when a run asks for them without it ('phone': kunal761's size)
const GEOS=(process.env.CT_G592_GEOS||PADS.concat(PHONES).join(',')).split(',').filter(Boolean),ONLY=(process.env.CT_G592_SCREENS||'').split(',').filter(Boolean),KEEP=process.env.CT_G592_KEEP||'',TAG=process.env.CT_G592_TAG||'';
const PART={w820h1180r:['home','discover','newgame','coach','roadmap','summary'],se:['home','discover','newgame','menu','revlist'],kunal761:['home','discover','openings','newgame','roadmap','revlist','summary','lessonmore']};   // what the Home Screen icon and the two phones read on fresh pages; every other size reads them all
const WIDE=680,LEAST=14;const r1=(v)=>Math.round(v*10)/10;

// everything the assertions read, in one look at the page
const READ=()=>{const f=(v)=>Math.round(v*10)/10,cs=(e)=>getComputedStyle(e),root=document.getElementById('root');
  const vis=(e)=>{for(let n=e;n&&n.nodeType===1;n=n.parentElement){const c=cs(n);if(c.display==='none'||c.visibility==='hidden'||c.opacity==='0'||/inset\(50%\)/.test(c.clipPath||''))return false;}return true;};
  const zoomOf=(e)=>{let z=1;for(let n=e;n&&n.nodeType===1;n=n.parentElement){const v=parseFloat(cs(n).zoom);if(v>0)z*=v;}return z;};
  const nm=(e)=>(e.getAttribute('data-ct')||e.getAttribute('aria-label')||e.className||e.tagName)+'';
  // the page: the full-screen layer at the middle of the glass, else the app's own scroller
  let page=root;for(let n=document.elementFromPoint(innerWidth/2,innerHeight*0.45);n&&n!==document.body;n=n.parentElement){const c=cs(n);if(c.position!=='fixed')continue;const q=n.getBoundingClientRect();if(q.width>=innerWidth-2&&q.height>=innerHeight-2){page=n;break;}}
  const o={vw:innerWidth,vh:innerHeight,page:page===root?'root':nm(page),pad:(document.querySelector('[data-pad]')||{getAttribute(){return null;}}).getAttribute('data-pad'),sheet:!!document.querySelector('style[data-ct="pad-pages-rule"]'),marks:document.querySelectorAll('[data-pg],[data-pgz],[data-pgs],[data-pgfold]').length};
  {const e=document.createElement('div');e.style.cssText='position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);visibility:hidden';document.body.appendChild(e);o.safeB=f(e.getBoundingClientRect().height);e.remove();}
  const tab=page===root?[...document.querySelectorAll('[data-ct="tabbar"]')].map(e=>e.getBoundingClientRect()).find(q=>q.height>0&&q.width>innerWidth/2):null;o.foot=f(tab?tab.top:innerHeight-o.safeB);
  // the page's words. A layer that lies over the page inside it (Home under the menu) is another page's
  const own=(e)=>{for(let n=e;n&&n!==page;n=n.parentElement){if(n===document.body||!n)return false;const c=cs(n);if(c.position==='fixed'){const q=n.getBoundingClientRect();if(q.width>=innerWidth-2&&q.height>=innerHeight-2)return false;}}return true;};
  const boards=[...page.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));   /* the letters round a small board (Look and feel's own) are its letters, not words */
  const nodes=[];{const w=document.createTreeWalker(page,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').replace(/\s+/g,' ').trim();if(!/[\p{L}\p{N}]/u.test(t))continue;const e=n.parentElement;if(!e||e.closest('style,script,svg')||!own(e)||!vis(e))continue;if(/^[a-h1-8]$/.test(t)&&boards.some(g=>g.contains(e)))continue;nodes.push([n,e,t]);}}
  const line=(n)=>{const g=document.createRange();g.selectNodeContents(n);const a=[...g.getClientRects()].filter(q=>q.width>=1&&q.height>=1);if(!a.length)return null;const tops=[];for(const q of a)if(!tops.some(t=>Math.abs(t-q.top)<q.height*0.5))tops.push(q.top);const b=g.getBoundingClientRect();return {n:tops.length,h:a[0].height,l:b.left,y:b.top,r:b.right,b:b.bottom};};
  const words=()=>nodes.map(([n,e,t])=>{const q=line(n);return q?{t,e,...q}:null;}).filter(Boolean);
  const head=(e)=>!!e.closest('[data-ct$="-top"],[data-ct="top-row"],[data-ct="top-title"]')||[...(e.closest('button')?[e.closest('button')]:[])].some(k=>{const q=k.getBoundingClientRect();return q.top<56+24&&q.height<=48&&q.height>=43&&(q.left<=12||q.right>=innerWidth-12);});
  // what scrolls in it: by how much each scroller of the page (and the boxes the page stands in) is too small for what it holds
  const scr=()=>{const a=[page,...page.querySelectorAll('*')].filter(e=>{if(e!==page&&!/auto|scroll/.test(cs(e).overflowY))return false;return e.clientHeight>60&&own(e);});return a.map(e=>[nm(e),e.scrollHeight-e.clientHeight]).filter(x=>x[1]>1);};
  const now=words();const Z=nodes.map(([n,e])=>[e,zoomOf(e)]);
  o.txt=now.map(x=>{const z=(Z.find(k=>k[0]===x.e)||[0,1])[1],c=cs(x.e),b=x.e.closest('button');return {t:x.t.slice(0,60),fs:f(parseFloat(c.fontSize)*z),z:Math.round(z*1000)/1000,h:f(x.h),n:x.n,l:f(x.l),y:f(x.y),r:f(x.r),b:f(x.b),head:head(x.e),bar:!!x.e.closest('[data-ct="tabbar"]'),btn:!!b,ell:cs(x.e).textOverflow==='ellipsis'&&x.e.scrollWidth>x.e.clientWidth+1};});
  o.scr=scr();
  // where the page's own things start and end: words, pictures and buttons, without the top row and the tab bar
  {let t=1e9,b=-1e9;const add=(q)=>{if(q.width>=1&&q.height>=1){t=Math.min(t,q.top);b=Math.max(b,q.bottom);}};for(const x of o.txt)if(!x.head&&!x.bar)add({width:9,height:9,top:x.y,bottom:x.b});for(const e of page.querySelectorAll('button,input,textarea,img,svg'))if(own(e)&&vis(e)&&!e.closest('[data-ct="tabbar"]')&&!head(e))add(e.getBoundingClientRect());o.from=f(t);o.to=f(b);
    const hs=[...page.querySelectorAll('[data-ct$="-top"],[data-ct="top-row"]')].filter(e=>own(e)&&vis(e)&&e.getBoundingClientRect().height>=30&&e.getBoundingClientRect().height<=60).map(e=>e.getBoundingClientRect().bottom);o.under=f(hs.length?Math.max(...hs):0);}
  // the box that grew: what it is, how large, and what it would do at its phone size and a twentieth larger
  const G=[...page.querySelectorAll('[data-pgz]')].filter(own);const col=page.querySelector('[data-ct="home-col"]');
  o.grown=G.map(e=>{const q=e.getBoundingClientRect(),z=parseFloat(e.style.getPropertyValue('--pgz'));const g={who:nm(e),kind:e.getAttribute('data-pg')||'sheet',z,l:f(q.left),t:f(q.top),r:f(q.right),b:f(q.bottom),inner:e.scrollHeight-e.clientHeight,little:e.getAttribute('data-pgs')==='1'};return g;});
  const reads=()=>({scr:scr(),box:G.map(e=>{const q=e.getBoundingClientRect();return [f(q.left),f(q.top),f(q.right),f(q.bottom),e.scrollHeight-e.clientHeight];}),lines:words().map(x=>[x.t.slice(0,40),x.n])});
  if(G.length){const mz=G.map(e=>[e.style.getPropertyValue('--pgz'),e.style.getPropertyValue('--pgmh'),e.getAttribute('data-pgs')]);const st=page.scrollTop;
    G.forEach(e=>{e.removeAttribute('data-pgz');e.removeAttribute('data-pgs');});o.was=reads();G.forEach((e,i)=>{e.setAttribute('data-pgz',mz[i][0]);if(mz[i][2])e.setAttribute('data-pgs',mz[i][2]);});
    G.forEach((e,i)=>{const z=parseFloat(mz[i][0])*1.05;e.style.setProperty('--pgz',String(z));if(/px$/.test(mz[i][1]))e.style.setProperty('--pgmh',(parseFloat(mz[i][1])/1.05)+'px');});o.more=reads();G.forEach((e,i)=>{e.style.setProperty('--pgz',mz[i][0]);e.style.setProperty('--pgmh',mz[i][1]);});page.scrollTop=st;}
  else if(col&&parseFloat(cs(col).zoom)>1){const z=col.style.zoom,q=col.getBoundingClientRect();o.home={z:parseFloat(z),l:f(q.left),r:f(q.right),t:f(q.top),b:f(q.bottom)};col.style.zoom=String(parseFloat(z)*1.05);const q2=col.getBoundingClientRect();o.more={scr:scr(),box:[[f(q2.left),f(q2.top),f(q2.right),f(q2.bottom),0]],lines:[]};col.style.zoom='1';o.was={scr:scr(),box:[],lines:words().map(x=>[x.t.slice(0,40),x.n])};col.style.zoom=z;}
  o.lines=now.map(x=>[x.t.slice(0,40),x.n]);
  // Discover's pictures and rows, by their words
  const by=(re)=>nodes.find(([n,e,t])=>re.test(t)&&e.closest('button'));const pics=[/^Openings$/,/^Gambits & Traps$/,/^Endgames$/,/^Tactics & strategy$/].map(by).map(k=>{if(!k)return null;const b=k[1].closest('button');let best=null;for(const d of b.querySelectorAll('div,svg,img')){const q=d.getBoundingClientRect();if(q.width>=40&&Math.abs(q.width-q.height)<=2&&(!best||q.width>best.width))best=q;}const q=b.getBoundingClientRect();return best?{w:f(best.width),l:f(best.left),t:f(best.top),b:f(best.bottom),r:f(best.right),bt:f(q.top),bb:f(q.bottom)}:null;});
  o.pics=pics.every(Boolean)?pics:null;{const k=[/^First steps$/,/^Read chess notation$/].map(by).filter(Boolean).map(x=>x[1].closest('button').getBoundingClientRect());o.small=k.length?{t:f(Math.min(...k.map(q=>q.top))),b:f(Math.max(...k.map(q=>q.bottom)))}:null;const cnt=nodes.find(([n,e,t])=>/lessons, taught move by move$/.test(t)||t==='lessons, taught move by move');const lab=(re)=>{const x=nodes.filter(([n,e,t])=>re.test(t));return x.length?f(Math.max(...x.map(([n])=>line(n).b))):null;};
    o.said=cnt?f(line(cnt[0]).b):null;o.cap=[lab(/^(\d+ )?lessons$/)];}
  // Home's two cards, by their words; the corner buttons of the top row; the journey's map
  const card=(re)=>{const k=nodes.find(([n,e,t])=>re.test(t));if(!k)return null;let e=k[1].closest('button')||k[1];const q=e.getBoundingClientRect();return {l:f(q.left),t:f(q.top),r:f(q.right),b:f(q.bottom)};};
  o.streak=card(/^(\u{1F525} ?)?(Start a streak|\d+ day streak)/u);o.blue=card(/^(New here\? Start here|NEW HERE\? START HERE)$/i);
  o.corner=[...document.querySelectorAll('button')].filter(e=>{const q=e.getBoundingClientRect();return q.top<56+24&&q.width>=40&&q.height>=40&&q.height<=50&&page.contains(e)&&vis(e)&&(q.left<=12||q.right>=innerWidth-12);}).map(e=>{const q=e.getBoundingClientRect();return {n:(e.getAttribute('aria-label')||e.innerText||'').trim().slice(0,24),l:f(q.left),r:f(q.right),t:f(q.top),w:f(q.width),h:f(q.height)};});
  {const e=page.querySelector('[data-ct="pz-road"]');if(e){const q=e.getBoundingClientRect();o.road={l:f(q.left),r:f(q.right),w:f(q.width)};}}
  return o;};
const own=(x)=>R.ownStore(Object.assign({ct_evalcache:R.ownCache()},x||{}));
// each page: what it stores, how it is opened, the words that say it is up. kind: what of the rule it is under
const SCREENS={
  home:{open:async b=>{await H.states['home'](b);},has:[/^Discover$/,/^Puzzles$/,/^Review$/,/^Play$/,/Start a streak/],kind:'home',card:true},
  homekept:{open:async b=>{await P.states['pp-scholar-2ply'](b);await b.home();await b.settle(700);},has:[/^Discover$/,/^Play$/,/^Game in progress/],kind:'home'},
  discover:{open:async b=>{await H.states['discover'](b);},has:[/^Openings$/,/^Endgames$/,/^Read chess notation$/],kind:'discover'},
  openings:{open:async b=>{await H.states['discover-openings'](b);},has:[/^Italian Game$/,/White.s openings$/],kind:'grown'},
  endgames:{open:async b=>{await H.states['discover-endgames'](b);},has:[/ook/],kind:'grown'},
  newgame:{open:async b=>{await P.states['setup'](b);},has:[/^Computer$/,/^Pass & Play$/,/^Start game$/],kind:'grown',top:/^New game$/,most:1.6},
  newonline:{open:async b=>{await P.states['setup-online'](b);},has:[/^Online$/],kind:'grown',top:/^New game$/,most:1.6},
  bots:{open:async b=>{await P.states['setup-bots'](b);},has:[/^Pip$/,/^Viktor$/,/^Start game$/],kind:'grown',top:/^Choose your opponent$/,most:1.6},
  roadmap:{open:async b=>{await Z.states['roadmap'](b);},has:[/^(Start training|Solve the next puzzle)$/,/^Novice/],kind:'road'},
  revlist:{own:true,open:async b=>{await b.home();await b.tile('Review');await b.settle(900);},has:[/^Practice mistakes$/,/^Trouble spots$/,/^Add games$/],kind:'grown'},
  revadd:{open:async b=>{await b.home();await b.tile('Review');await b.settle(700);await b.tapText(/^Add games$/,{wait:700}).catch(()=>{});},has:[/^Add games$/],kind:'grown'},
  summary:{own:true,open:async b=>{await R.openOwn(b,'wonW',{as:'opera'});},has:[/^Start review/i,/^Brilliant$/,/^Blunder$/],kind:'grown'},
  coach:{open:async b=>{await H.states['home'](b);await b.page.getByRole('button',{name:/today's plan/}).first().click();await b.settle(700);},has:[/^Read chess notation$/],kind:'grown',top:/^Your coach$/},   /* by its name: with a game kept on the phone (homekept, before this one in a whole run) Home has no room for the coach line, and the door that takes its place reads "Coach" and carries those words as its name (PL10) */
  menu:{open:async b=>{await M.states['menu-discover'](b);},has:[/^Menu$/,/^Account$/i],kind:'grown'},
  look:{open:async b=>{await M.states['menu-look'](b);},has:[/^Look and feel$/,/^Pieces?/i],kind:'grown'},
  signin:{open:async b=>{await H.states['home-wave'](b);},has:[/Google/],kind:'grown'},
  feedback:{dev:true,open:async b=>{await M.states['feedback-home'](b);},has:[/^Report a problem$/] /* RE-KEYED batch 18 HM26: it was Send feedback */,kind:'grown'},
  badges:{own:true,open:async b=>{await b.home();await b.tile('Review');await b.settle(700);await b.tapCt('prog-toggle',400);await b.tapText(/^Achievements$/,{wait:700});},has:[/^Achievements$/],kind:'grown',top:/^Achievements$/},
  week:{own:true,open:async b=>{await b.home();await b.tile('Review');await b.settle(700);await b.tapCt('prog-toggle',800);},has:[/^Your week$/,/^What you practiced$/,/^Best streak$/],kind:'grown',top:/^Your week$/},   // HM25 (batch 18, B38): the page that line opens
  revmore:{own:true,open:async b=>{await R.openOwn(b,'wonW',{as:'opera'});await R.startReview(b);await R.goPly(b,10);await b.tapCt('rev-more',500);},has:[/^Flip board$/,/^Menu and settings$/],kind:'grown'},
  lessonmore:{open:async b=>{await D.states['demo-m4'](b);await D.tapBtn(b,/^More for this lesson$/,600);},has:[/^Menu and settings$/],kind:'grown'},
};
// l, m, n: the lists on the page, at 820x1180 (CT_G592_SCREENS=lists runs them alone)
const CELL=()=>{const e=[...document.querySelectorAll('[data-pg]')].find(x=>x.getBoundingClientRect().width>0)||document.querySelector('[data-ct="lib-sec"]');const w=[];const root=document.getElementById('root');const f=(v)=>Math.round(v*10)/10;
  const it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=it.nextNode())){const t=(n.nodeValue||'').replace(/\s+/g,' ').trim(),p=n.parentElement;if(!/\p{L}{3}/u.test(t)||!p||p.closest('style,script,[data-ct="tabbar"]'))continue;const g=document.createRange();g.selectNodeContents(n);const q=g.getClientRects()[0];if(!q||q.width<2||q.height<2)continue;const c=getComputedStyle(p);if(c.visibility==='hidden')continue;w.push([t.slice(0,40),f(q.height)]);}
  const secs=[...root.querySelectorAll('[aria-expanded]')].filter(x=>x.getBoundingClientRect().width>200);const col=secs.map(x=>x.getBoundingClientRect());
  return {words:w,shut:secs.filter(x=>x.getAttribute('aria-expanded')==='false').length,secs:secs.length,l:col.length?f(Math.min(...col.map(q=>q.left))):null,r:col.length?f(Math.max(...col.map(q=>q.right))):null};};
const MID=(m)=>{const a=m.words.map(x=>x[1]).sort((x,y)=>x-y);return a.length?a[Math.floor(a.length/2)]:0;};
// CT_G592_SLOW=6 runs them with the processor slowed six times (a try by hand, never the suite)
const SLOW=+(process.env.CT_G592_SLOW||0),ms=(t)=>SLOW?t*4:t,slow=async b=>{if(SLOW>1){const c=await b.page.context().newCDPSession(b.page);await c.send('Emulation.setCPUThrottlingRate',{rate:SLOW});}};
async function lists(){const T='w820h1180 lists: TC-LY38';let n=0;
  {const b=await L.launch(L.geoOpts({geo:'w820h1180',name:'g592-lists',dev:false,store:{ct_pool:'3'}}));const got={},after={};let d0=null,err=null;const back=[];
    try{await b.open();await H.states['discover'](b);await slow(b);await b.settle(ms(500));d0=await b.page.evaluate(READ);
      for(const [k,re] of [['Openings',/^Openings$/],['Gambits & Traps',/^Gambits & Traps$/],['Endgames',/^Endgames$/]]){await b.tapText(re,{wait:ms(900)});await b.settle(ms(500));got[k]=await b.page.evaluate(CELL);if(KEEP){fs.mkdirSync(KEEP,{recursive:true});await b.page.screenshot({path:path.join(KEEP,TAG+'lists-'+k.split(' ')[0].toLowerCase()+'.png')});}
        const s=b.page.locator('[aria-expanded="false"]:visible').first();if(await s.count()){await s.click();await b.settle(ms(500));}after[k]=await b.page.evaluate(CELL);
        await P.tapBtn(b,/^Back/,ms(700));await b.settle(ms(400));back.push(await b.page.evaluate(READ));}}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    const K=Object.keys(got);if(L.say(!err&&K.length===3&&K.every(k=>got[k].secs>=2&&got[k].shut>=2&&got[k].words.length>=4),T+'l DENOMINATOR the three lists are up with their sections shut: '+K.map(k=>k+' '+got[k].shut).join(', ')+(err?' ('+err+')':''),got)){n++;
      const w=K.map(k=>[k,Math.round((got[k].r-got[k].l)*10)/10,MID(got[k])]);
      L.say(w.every(x=>x[1]>=600)&&Math.max(...w.map(x=>x[1]))-Math.min(...w.map(x=>x[1]))<=2&&Math.max(...w.map(x=>x[2]))-Math.min(...w.map(x=>x[2]))<=1.5,T+'l they are one size, the largest: '+w.map(x=>x[0]+' '+x[1]+' wide, its words '+x[2]+' tall').join('; '),w);
      const h=K.map(k=>{const a=new Map(got[k].words),ch=after[k].words.filter(x=>a.has(x[0])&&Math.abs(a.get(x[0])-x[1])>0.3);return [k,after[k].words.length-got[k].words.length,ch.length];});
      L.say(h.every(x=>x[1]>0&&x[2]===0),T+'l a section opened changes no word\'s size: '+h.map(x=>x[0]+' '+x[1]+' more words, '+x[2]+' of another size').join('; '),h);
      const p0=d0.pics&&d0.pics.map(x=>x.w).join(),p=back.map(x=>x.pics&&x.pics.map(y=>y.w).join());L.say(!!p0&&p.length===3&&p.every(x=>x===p0),T+'n back from each list Discover\'s pictures are as wide as before ('+p0+'): '+p.join(' | '),{p0,p});}
    L.say(!b.errs.length,T+'k no app error',b.errs.slice(0,3));await b.close();}
  {const b=await L.launch(L.geoOpts({geo:'w820h1180',name:'g592-late',dev:false,store:{ct_pool:'3'}}));await b.page.addInitScript(()=>{const n=performance.now.bind(performance);performance.now=()=>n()*20;});let a=null,c=null,z=null,t=null,err=null;
    /* pad(part): the list is made as tall, at its phone size, as that part of the room it has: over 1 and it scrolls */
    const pad=(part)=>b.page.evaluate((part)=>{const e=[...document.querySelectorAll('[data-pg="flow"]')].find(x=>x.getBoundingClientRect().width>0);if(!e)return null;const q=e.getBoundingClientRect(),z0=parseFloat(getComputedStyle(e).zoom)||1,tb=[...document.querySelectorAll('[data-ct="tabbar"]')].map(x=>x.getBoundingClientRect()).find(r=>r.height>0&&r.width>innerWidth/2);
      if(part){let d=document.getElementById('late');if(!d){d=document.createElement('div');d.id='late';d.style.flexShrink='0';e.appendChild(d);}for(const x of e.querySelectorAll('[data-pgfill]'))x.style.minHeight='0px';d.style.height='0px';const have=e.getBoundingClientRect().height/z0,room=(tb?tb.top:innerHeight)-8-(q.top+document.getElementById('root').scrollTop);d.style.height=Math.max(0,room*part-have)+'px';}
      return {z:z0,w:Math.round(q.width)};},part);
    try{await b.open();await b.home();await slow(b);await b.tile('Review');await b.settle(ms(1500));a=await pad(0.88);await b.settle(ms(700));c=await pad(0);await pad(1.6);await b.settle(ms(700));z=await pad(0);await b.page.mouse.click(14,640);await b.settle(300);await pad(0.88);await b.settle(ms(700));t=await pad(0);}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    if(L.say(!err&&!!a&&!!c&&c.z>1.02&&c.z<1.3,T+'m DENOMINATOR Review\'s list, 1.5 seconds after it opened, is as tall as nine tenths of its room and is drawn '+(c?c.z:'?')+' times'+(err?' ('+err+')':''),{a,c})){
      L.say(!!z&&z.z>=1.495&&z.w<=WIDE+1,T+'m it gets more to hold, and is drawn as large as a list that scrolls: '+(z?z.z+' times, '+z.w+' wide':'?'),z);
      L.say(!!t&&!!z&&Math.abs(t.z-z.z)<0.002,T+'m he touches the page and it holds less again: its words stay as large ('+(t?t.z:'?')+' times)',t);}
    L.say(!b.errs.length,T+'k no app error on the late list',b.errs.slice(0,3));await b.close();}
  return n;}
module.exports={READ,SCREENS,own};
const show=(a,n)=>a.slice(0,n||6);
if(require.main===module)L.run(async()=>{if(ONLY.length||GEOS.length<PADS.length+PHONES.length)L.note('CT_G592_*: '+GEOS.join(',')+' '+(ONLY.join(',')||'every page')+' - a part, never the suite');
  // ── TWO AT A TIME [batch 18, B60, 25 Dec 2026, #557] ── 723 of its 900 seconds on the second machine, alone and with the machine idle: nearly all of it settles. The lists, and each size's pages of one kind of player,
  // are blocks of gates/drive/stage.js now, two wide, in the order they always ran in, each with a browser of its own as before; the count of a size's pages is asked when all of them have been read. No L.say line and no
  // wait is changed. CT_STAGE_SERIAL=1: one at a time.
  const ST=require('../drive/stage')(L,{width:2}),last=[];await L.serve();   // two first launches at once would each start the bundle's server
  if(ONLY.includes('lists')||(!ONLY.length&&GEOS.includes('w820h1180')))ST.play('lists',lists);
  const turn=GEOS.includes('w820h1180')?Object.keys(TURNED).filter(g=>GEOS.includes(g==='phone'?'kunal761':g)):[],pages={};
  // one page's checks at one size, over the reading o; e0: how many app errors there were before it
  const one=(b,geo,n,o,err,e0)=>{const S=SCREENS[n],T=geo+' '+n+': TC-LY38',phone=PHONES.includes(geo)||geo==='phone',real=/r$/.test(geo);
        const miss=o?S.has.filter(re=>!o.txt.some(x=>re.test(x.t))):S.has;
        if(!L.say(!err&&!!o&&!miss.length&&o.txt.length>=4,T+'a DENOMINATOR the page is up, '+(o?o.txt.length:0)+' runs of words on it'+(miss.length?'; not found: '+miss.join(' '):'')+(err?' ('+err+')':''),o&&{page:o.page,words:o.txt.map(x=>x.t).slice(0,20)}))return;
        pages[geo]=(pages[geo]||0)+1;
        if(phone){L.say(o.pad===null&&!o.sheet&&o.marks===0&&!o.grown.length&&!o.home,T+'j a phone has none of it: no mark, no sheet, nothing drawn larger',{pad:o.pad,sheet:o.sheet,marks:o.marks,grown:o.grown,home:o.home});
          L.say(b.errs.length===e0,T+'k no app error',b.errs.slice(e0,e0+3));return;}
        const T0=o.txt.filter(x=>!x.head&&!x.bar),small=o.txt.filter(x=>x.fs<LEAST-0.05),odd=o.txt.filter(x=>x.h/x.fs<0.95||x.h/x.fs>1.75);
        L.say(!small.length&&!odd.length,T+'b every word is '+LEAST+' points or more on the glass ('+o.txt.length+' read, the smallest '+Math.min(...o.txt.map(x=>x.fs))+')'+(odd.length?', and '+odd.length+' are painted at another size than their type says':''),show(small.length?small:odd,8));
        const room=o.foot-Math.max(o.under,real?24:0),used=(o.to-o.from)/room,shown=!o.scr.length;
        L.say(shown||used>=0.8,T+'c '+(shown?'everything it has is shown':'it fills the screen and goes on under it')+', '+Math.round(Math.min(1,used)*100)+' percent of the '+Math.round(room)+' points it has are used',{from:o.from,to:o.to,room,scr:o.scr});
        const g=o.grown[0];
        if(S.kind==='grown'){if(L.say(o.grown.length===1&&g.z>1.02,T+'d DENOMINATOR one box of the page is drawn larger: '+(g?g.who+', '+g.z+' times':'none'),o.grown)){
            const a=(l)=>l.map(x=>x[0]).sort().join(),newScr=o.scr.filter(x=>!o.was.scr.some(y=>y[0]===x[0]));const most=S.most||1.5,cap=g.z>=most-0.005,b2=o.more.box[0],wide=b2[2]-b2[0]>WIDE+0.5||b2[2]>o.vw-8||b2[0]<8;
            const worse=o.more.scr.filter(x=>{const y=o.scr.find(k=>k[0]===x[0]);return !y;}),tall=b2[3]>o.foot-(g.kind==='flow'?0:2),fold=o.scr.length>0;   /* a page that scrolls stops where its part that must stay whole does (the summary's table of grades) */
            L.say(!newScr.length&&(cap||wide||worse.length>0||tall||fold),T+'d nothing scrolls that did not at its phone size'+(o.scr.length?' ('+a(o.scr)+' did)':'')+', and it is as large as it can be: '+(cap?most+' times':wide?'a twentieth more would pass '+WIDE:worse.length||tall?'a twentieth more would not fit':fold?'its first part stays whole':'IT COULD GROW'),{z:g.z,scr:o.scr,was:o.was.scr,more:o.more.scr,box:g,moreBox:b2});
            L.say(g.r-g.l<=WIDE+1&&Math.abs((g.l+g.r)/2-o.vw/2)<=1.5,T+'e the column is '+r1(g.r-g.l)+' wide, '+WIDE+' at the most, in the middle of the screen',g);
            const was=o.was.lines,diff=o.lines.filter((x,i)=>!was[i]||was[i][0]!==x[0]||was[i][1]!==x[1]);
            L.say(o.lines.length===was.length&&diff.length<=(g.little?2:1),T+'f it is the phone\'s page: '+o.lines.length+' runs of words in one order, '+(diff.length?diff.length+' on another number of lines':'each on as many lines as before'),show(diff));}}
        if(S.kind==='home'){const h=o.home;
          L.say(!o.scr.length&&(!h||(h.z>1&&h.l>=13&&h.r<=o.vw-13&&(o.more.scr.length>0||h.z>=1.495||o.more.box[0][0]<13.9))),T+'d Home does not scroll and is as large as it can be: '+(h?h.z+' times, '+h.l+' to '+h.r+' of '+o.vw:'at its own size'),{home:h,more:o.more});
          if(geo==='w820h1180'&&n==='home')L.say(!!h&&h.z>=1.12&&h.z<=1.26,T+'g Home is about a fifth larger ('+(h&&h.z)+' times)',h);
          if(S.card)L.say(!!o.streak&&!!o.blue&&o.blue.t-o.streak.b>=8&&o.blue.t-o.streak.b<=32,T+'g the streak card and the blue card do not touch: '+(o.streak&&o.blue?r1(o.blue.t-o.streak.b)+' between them':'not found'),{streak:o.streak,blue:o.blue});}
        if(S.kind==='discover'){const p=o.pics,w=p&&Math.min(...p.map(x=>x.w)),W=p&&Math.max(...p.map(x=>x.w));const want=Math.round(o.vw*0.3),rows=p&&o.small?[p[0].bt-o.said,p[2].bt-p[0].bb,o.small.t-p[2].bb,o.foot-o.small.b]:[];const mid=rows.slice(1,3);
          L.say(!!p&&W-w<=1&&(w>=want-2||(mid.length===2&&Math.max(...mid)<=24)) /* smaller only where there is no room left between the rows */,T+'h the four pictures are '+w+' wide of '+o.vw+(w<want-2?' - what four of them, two by two, have room for':', half as large again'),{pics:p,want});
          L.say(!!p&&rows.every(v=>v>=-1)&&Math.abs(mid[0]-mid[1])<=4,T+'h with even gaps between the rows: '+rows.map(r1).join(', '),{rows,small:o.small,said:o.said});
          L.say(!o.scr.length,T+'d Discover does not scroll',o.scr);}
        if(S.top){const c=o.corner,l=c.find(x=>x.l<=12),r=c.find(x=>x.r>=o.vw-12),t=o.txt.find(x=>S.top.test(x.t));
          L.say(!!l&&!!r&&Math.abs(l.h-44)<=0.6&&Math.abs(r.h-44)<=0.6&&!!t&&Math.abs((t.l+t.r)/2-o.vw/2)<=2,T+'i its top row spans the screen: "'+(l&&l.n)+'" at '+(l&&l.l)+', "'+(t&&t.t)+'" in the middle, "'+(r&&r.n)+'" to '+(r&&r.r)+' of '+o.vw+', 44 tall',c);
          if(S.most&&/^w820h1180/.test(geo))L.say(!!g&&g.z>=1.5,T+'i about 60 percent larger ('+(g&&g.z)+' times)',g);}
        if(S.kind==='road')L.say(!!o.road&&o.road.w>=o.vw-26&&o.road.l>=0&&o.road.r<=o.vw+0.5,T+'k the map fills the width: '+(o.road?o.road.l+' to '+o.road.r+' of '+o.vw:'no map found'),o.road);
        L.say(b.errs.length===e0,T+'k no app error',b.errs.slice(e0,e0+3));};
  const look=async(b,geo,n,err,e0)=>{let o=null;try{o=await b.page.evaluate(READ);}catch(e){err=err||String(e&&e.message||e).split('\n')[0].slice(0,200);}
    if(KEEP){try{fs.mkdirSync(KEEP,{recursive:true});await b.page.screenshot({path:path.join(KEEP,TAG+geo+'-'+n+'.png')});fs.writeFileSync(path.join(KEEP,TAG+geo+'-'+n+'.json'),JSON.stringify(o));}catch(e){}}one(b,geo,n,o,err,e0);};
  for(const geo of GEOS){if(turn.includes(geo))continue;const names=Object.keys(SCREENS).filter(k=>ONLY.length?ONLY.includes(k):(!PART[geo]||PART[geo].includes(k))),real=/r$/.test(geo),also=geo==='w820h1180'?turn:[];if(!names.length)continue;
    const groups=[];for(const n of names){const s=SCREENS[n],k=s.own?'own':s.dev?'dev':'new';const g=groups.find(x=>x.k===k);if(g)g.n.push(n);else groups.push({k,n:[n]});}
    for(const gr of groups)ST.play(geo+' '+gr.k,async()=>{const s0=SCREENS[gr.n[0]],b=await L.launch(L.geoOpts(Object.assign({geo:real?geo.slice(0,-1):geo,name:'g592-'+geo+'-'+gr.k,dev:!!s0.dev,store:Object.assign({ct_pool:'3'},s0.own?own():{})},INS[geo]?{realInsets:INS[geo]}:{})));
      for(const n of gr.n){let err=null,e0=b.errs.length;try{await b.open();b._ctReview=null;await SCREENS[n].open(b);await b.settle(600);}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
        await look(b,geo,n,err,e0);if(err)continue;for(const g of also){e0=b.errs.length;const w=await REST.stand(b,...TURNED[g]);await look(b,g,n,/^no answer|closed|crash/i.test(w)?w:null /* the glow on Puzzles' journey beats four times, for nine seconds: nothing on the page moves by it, so it is read all the same */,e0);}if(also.length)await REST.stand(b,820,1180);}
      await b.close();});
    for(const g of [geo].concat(also))last.push(()=>L.say((pages[g]||0)===names.length,g+': TC-LY38a DENOMINATOR '+(pages[g]||0)+' of '+names.length+' pages were read'));}
  await ST.all();for(const f of last)f();
},'G592');
