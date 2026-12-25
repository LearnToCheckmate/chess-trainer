'use strict';
// GEOMETRY: a computer (w1280h800) for the Tab key, which is where the finding was made; his phone (kunal761, 375x761, R19) and his phone sideways (w812h375) for what a screen reader and the
//   finger meet: a layer that must switch off all it covers and nothing it does not (upright a lesson's foot stands over its sheet, sideways the sheet stands over the foot); and his installed
//   app (kunal761-app, L.HOME_SCREEN_APP), which draws a screen 51 points taller than its window says.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: Home, the welcome, the menu and the Look and feel sheet with the keyboard alone; the accessibility tree the browser hands a screen reader on Home and on Discover; and a walk
//   through the layers a signed-out player reaches, each opened and closed by its own buttons, read by what can be pressed: the welcome, Home, the account sheet, the gallery,
//   Look and feel, the menu (over Home, Discover, a game and a review), Send feedback, Your coach, New game and its opponents, a game's more sheet and promotion box, a lesson's first card,
//   more sheet and list, the motif list, Go to a puzzle, the drill's list, Rank up, the Brilliant library, a review's summary, more sheet, depth menu and grade sheet, the lessons notice.
//   NEVER VISITS: a real screen reader (VoiceOver, NVDA), Safari, a browser older than 2022 with no `inert` (there nothing changes from before), the layers only a signed-in player or one
//   with a photo reaches (Friends, Play nearby, Tournaments, linked accounts, the server review's and Ask why's sheets, the coach's notes, the scanned board), the error screen.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; the review is opened from recorded engine numbers, no engine is asked.
// gates/regress/492-a-covered-screen-is-switched-off.js - HM17. TC-HM17a..h.
//
// WHY [batch 18, jobs/covered-screens-cannot-be-reached-by-the-tab-key-2026-12-23; Kunal's answer B to question 267, Wed 23 Dec 2026, from the app audit's finding A1-09]: on a computer 16
// presses of Tab on Home stopped 15 times, five of them on the Discover page that stays drawn under Home, where the focus cannot be seen and Enter opens a list from behind. Home's own
// controls stayed live under the welcome in the same way.
//  TC-HM17a on a computer Tab on Home stops only on Home's controls, and on all of them.
//  TC-HM17b the same on the welcome.
//  TC-HM17c the same on the menu, opened from Home with Enter; and on the Look and feel sheet opened from the menu.
//  TC-HM17d the focus goes back to where it was: to the menu button when the menu is closed with Escape, and when a sheet opened from the menu is closed.
//  TC-HM17e a screen reader is not told of a button under Home (the browser's own accessibility tree), and is told of it once Discover is open.
//  TC-HM17f on every layer of the walk nothing it covers is left on: no control outside it can take the focus.
//  TC-HM17g (must still) and no control that shows at its own middle is switched off: the tab bar over the lessons notice, a lesson's foot over its sheet. On Discover its own controls and
//           the tab bar take the focus again.
//  TC-HM17h zero app errors.
//  TC-HM17i and once it is closed nothing at all is switched off (back on Home: nothing that shows there). A screen can never be left dead [the lead's review of 23 Dec 2026].
//  TC-HM17j a layer that is hidden instead of taken away (display, visibility, a class or a move off the screen, or see-through to taps) covers nothing either; and where nothing told the app
//           of it, the next press or the return to the app puts everything on again: it costs one tap at most.
// CT_G492_ONLY=<letters> runs some blocks (T the Tab key, A the accessibility tree, Q the walk on Home, in the menu and in a game, R in lessons, puzzles and the drill, S in a review, P the
//   lessons notice, X a layer hidden, W sideways; probes and parts of a run).
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=131 red=47 scope=trial:83701c5f4bfd how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/covered-screens-cannot-be-reached-by-the-tab-key-2026-12-23.json, break nothing-is-switched-off: the defect itself: Tab walks from Home into the Discover page under it, and a screen reader is told of its buttons - red: TC-HM17a, TC-HM17c, TC-HM17d, TC-HM17b, TC-HM17e, TC-HM17f, TC-HM17j; the real code (bundle 56a6be57a403) 131 of 131 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=131 red=2 scope=trial:02ab0877c69a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/covered-screens-cannot-be-reached-by-the-tab-key-2026-12-23.json, break what-shows-over-a-layer-goes-too: everything beside the layer is switched off, the tab bar that shows over the lessons notice with it: the notice has no way out - red: TC-HM17g; the real code (bundle 56a6be57a403) 131 of 131 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=131 red=3 scope=trial:49e4b61223be how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/covered-screens-cannot-be-reached-by-the-tab-key-2026-12-23.json, break the-focus-is-not-given-back: when the menu closes the focus is nowhere, and Tab starts again from the top of the page - red: TC-HM17d, TC-HM17c; the real code (bundle 56a6be57a403) 131 of 131 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=131 red=93 scope=trial:de94d1efd7aa how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/covered-screens-cannot-be-reached-by-the-tab-key-2026-12-23.json, break a-layer-that-goes-is-not-noticed: a sheet that is closed or hidden leaves the page under it switched off, and no press puts it on again: a screen that no longer answers a tap - red: TC-HM17d, TC-HM17c, TC-HM17i, TC-HM17f, TC-HM17g, TC-HM17j; the real code (bundle 56a6be57a403) 131 of 131 in the same run
const L=require('../lib');const RV=require('../drive/review');const LS=require('../drive/lesson');const M=require('../drive/menu');const PL=require('../drive/play');const PZ=require('../drive/puzzles');const LY=require('../drive/layout');const AG=require('../drive/audit-games');
const ONLY=process.env.CT_G492_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);
const errsOk=(b,T)=>L.say(b.errs.length===0,T+'TC-HM17h zero app errors',b.errs.slice(0,3));
// the layer on top: the box fixed over the whole window that the finger meets first, read off the drawn page and not off the app's own list
const FINDER=()=>{window.__g492top=()=>{const W=innerWidth,H=innerHeight;for(const [x,y] of [[.5,.5],[.5,.2],[.04,.5]])for(const e of document.elementsFromPoint(W*x,H*y))for(let p=e;p&&p.id!=='root'&&p!==document.body;p=p.parentElement){const r=p.getBoundingClientRect();
  if(getComputedStyle(p).position==='fixed'&&r.left<=1&&r.top<=1&&r.right>=W-1&&r.bottom>=H-1)return p;}return null;};};
const launch=async(geo,name,opt)=>{const b=await L.launch(L.geoOpts(Object.assign({geo,name:'g492-'+name},opt||{},{store:Object.assign({ct_pool:'3'},(opt&&opt.store)||{})})));await b.ctx.addInitScript(FINDER);return b;};
// where the focus is: which layer it is in, and the control's own words
const at=(b)=>b.page.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body||e===document.documentElement)return {w:'nowhere',t:''};
  const c=e.closest('[data-ct="welcome"]')?'welcome':e.closest('[data-ct="look"]')?'look':e.closest('[data-ct="menu-sheet"]')?'menu':e.closest('[data-ct="home-scroller"]')?'home':'page';const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  if(!window.__ids)window.__ids=new Map();if(!window.__ids.has(e))window.__ids.set(e,window.__ids.size);
  return {w:c,id:window.__ids.get(e),ct:e.getAttribute('data-ct')||'',t:(e.innerText||e.getAttribute('aria-label')||e.title||e.tagName).replace(/\s+/g,' ').trim().slice(0,30),seen:!!h&&e.contains(h)};});
const walk=async(b,n)=>{const out=[];for(let i=0;i<n;i++){await b.page.keyboard.press('Tab');out.push(await at(b));}return out;};
const count=(b,sel)=>b.page.evaluate((s)=>{const h=document.querySelector(s);return h?[...h.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex]')].filter(e=>{const r=e.getBoundingClientRect(),st=getComputedStyle(e);return r.width>0&&r.height>0&&st.visibility!=='hidden'&&!e.disabled&&e.tabIndex>=0;}).length:0;},sel);
const stops=(list)=>list.map(x=>x.w+':'+x.t).join(', ');
// one reading of the page: the layer on top; the controls outside it that can take the focus though they cannot be pressed (left on); and, with every inert mark lifted for the reading and
// put back, the controls anywhere that show at their own middle and are switched off all the same (off)
const read=(b)=>b.page.evaluate(()=>{const SEL='button,a[href],input,select,textarea,summary,[tabindex]';const name=(e)=>(e.innerText||e.getAttribute('aria-label')||e.title||e.tagName).replace(/\s+/g,' ').trim().slice(0,26);const top=window.__g492top();
  const press=(e)=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const h=document.elementFromPoint(r.left+r.width/2,Math.min(r.top+r.height/2,innerHeight-1));return !!h&&e.contains(h);};const shown=(e)=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&!e.disabled&&e.tabIndex>=0;};
  const all=[...document.querySelectorAll(SEL)].filter(shown),outside=top?all.filter(e=>!top.contains(e)):[];const leftOn=outside.filter(e=>!e.closest('[inert]')&&!press(e)).map(name);
  const marks=[...document.querySelectorAll('[inert]')],was=all.filter(e=>e.closest('[inert]'));for(const m of marks)m.inert=false;const off=was.filter(press).map(name);for(const m of marks)m.inert=true;
  return {top:top?(top.getAttribute('data-ct')||('layer z '+getComputedStyle(top).zIndex)):null,covered:outside.length,shows:all.length-outside.length,leftOn,off,marks:marks.length};});
const some=(l)=>l.slice(0,6).join(', ')||'none',one=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,140);
// ONE STEP OF THE WALK: open the layer, read it, close it, read what is left. `is` is the layer's own name as read() gives it (null for a panel that covers nothing whole), so a step that
// did not arrive is red and not a reading of some other screen; `left` is the layer under it once it is closed (null: none, and then not one mark may be left); `min` the controls it must cover
const trip=async(b,T,what,is,open,close,left,min)=>{let r=null,z=null,err='';try{await open();r=await read(b);}catch(e){err=one(e);}
  const up=!!r&&(is?is.test(r.top||'')&&r.covered>=(min==null?1:min):r.top===null);
  L.say(up&&r.leftOn.length===0&&(!!is||r.marks===0),T+'TC-HM17f '+what+': nothing it covers is left on ('+(r?'on top: '+r.top+', '+r.covered+' controls outside it, '+r.marks+' marks, left on: '+some(r.leftOn):err)+')',r||err);
  L.say(up&&r.off.length===0,T+'TC-HM17g (must still) '+what+': no control that shows is switched off ('+(r?r.shows+' of its own, off all the same: '+some(r.off):err)+')',r||err);
  if(!close)return r;
  try{await close();z=await read(b);}catch(e){err=one(e);z=null;}
  L.say(!!z&&(left?left.test(z.top||''):z.top===null&&z.marks===0)&&z.off.length===0,T+'TC-HM17i '+what+' closed: nothing is switched off ('+(z?(z.top?'back on '+z.top:'no layer')+', '+z.marks+' marks, off though it shows: '+some(z.off):err)+')',z||err);return r;};
// the close button of the layer on top, pressed by the mouse at its middle; a sheet that has none is closed by its backdrop
const shut=async(b)=>{const p=await b.page.evaluate(()=>{const t=window.__g492top();for(const e of t?t.querySelectorAll('button[aria-label="Close"],button[aria-label="Close the preview gallery"]'):[]){const r=e.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);if(h&&e.contains(h))return {x,y};}return {x:8,y:8};});
  await b.page.mouse.click(p.x,p.y);await b.settle(500);};
const blocks={
  T:async()=>{const T='w1280h800 T: ';let b=await launch('w1280h800','t');await b.open();await b.settle(400);
    const n=await count(b,'[data-ct="home-scroller"]');const w=await walk(b,n+6);const ids=new Set(w.filter(x=>x.w==='home').map(x=>x.id));const under=w.filter(x=>x.w!=='home'&&x.w!=='nowhere');
    L.say(n>=6&&under.length===0&&ids.size===n,T+'TC-HM17a '+(n+6)+' presses of Tab on Home stop only on Home\'s controls, and on all '+n+' ('+ids.size+' reached; under it: '+(stops(under)||'none')+')',{n,reached:ids.size,under});
    // the menu, by the keyboard
    let ok=false;await b.open();await b.settle(300);for(let i=0;i<n+2&&!ok;i++){await b.page.keyboard.press('Tab');ok=(await at(b)).ct==='home-menu';}await b.page.keyboard.press('Enter');await b.settle(500);
    const k=await count(b,'[data-ct="menu-sheet"]');const m=await walk(b,Math.min(k,30)+4);const out=m.filter(x=>x.w!=='menu'&&x.w!=='nowhere');
    L.say(ok&&k>=6&&m.some(x=>x.w==='menu')&&out.length===0,T+'TC-HM17c the menu opened with Enter: '+m.length+' presses of Tab stay on its '+k+' controls (elsewhere: '+(stops(out)||'none')+')',{k,out});
    await b.page.keyboard.press('Escape');await b.settle(400);const back=await at(b);L.say(ok&&back.ct==='home-menu',T+'TC-HM17d closed with Escape, the focus is back on the menu button ('+back.w+': '+(back.ct||back.t)+')',back);
    // the Look and feel sheet from the menu, then closed: the focus is owed to the menu button
    let lk=null,o2=[],b2=null;try{await b.page.keyboard.press('Enter');await b.settle(500);await b.tapCt('menu-look',600);lk=await count(b,'[data-ct="look"]');const v=await walk(b,8);o2=v.filter(x=>x.w!=='look'&&x.w!=='nowhere');
      await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="look"] button')].find(x=>/^(✕|×|close)/i.test((x.innerText||'').trim()+' '+(x.getAttribute('aria-label')||''))||/close/i.test(x.getAttribute('aria-label')||''));if(e)e.click();else document.querySelector('[data-ct="look"]').click();});await b.settle(500);
      let still=await b.page.evaluate(()=>!!document.querySelector('[data-ct="menu-sheet"]'));if(still){await b.page.keyboard.press('Escape');await b.settle(400);}b2=await at(b);}catch(e){L.note(T+'look: '+String(e).slice(0,160));}
    L.say(lk>=3&&o2.length===0,T+'TC-HM17c Look and feel, opened from the menu: Tab stays on it ('+lk+' controls, elsewhere: '+(stops(o2)||'none')+')',o2);
    L.say(!!b2&&b2.ct==='home-menu',T+'TC-HM17d and once it is closed the focus is back on the menu button ('+(b2?b2.w+': '+(b2.ct||b2.t):'none')+')',b2);
    // Discover: its own controls again, and the tab bar
    await b.open();await b.tile('Discover');await b.settle(500);const d=await walk(b,16);const seen=d.filter(x=>x.w==='page');L.say(seen.length>=6&&seen.every(x=>x.seen)&&seen.some(x=>/^Openings/.test(x.t))&&seen.some(x=>/^Puzzles$/.test(x.t)),T+'TC-HM17g (must still) on Discover its tiles and the tab bar take the focus ('+stops(seen).slice(0,200)+')',d);
    errsOk(b,T);await b.close();
    b=await launch('w1280h800','t2',{welcome:true});await b.open();await b.settle(400);const up=await b.page.evaluate(()=>!!document.querySelector('[data-ct="welcome"]'));const nw=await count(b,'[data-ct="welcome"]');const v=await walk(b,nw+5);const o3=v.filter(x=>x.w!=='welcome'&&x.w!=='nowhere');
    L.say(up&&nw>=4&&new Set(v.filter(x=>x.w==='welcome').map(x=>x.id)).size===nw&&o3.length===0,T+'TC-HM17b on the welcome Tab stops only on its '+nw+' buttons (elsewhere: '+(stops(o3)||'none')+')',{nw,o3});errsOk(b,T);await b.close();},
  A:async()=>{const T='kunal761 A: ';const b=await launch('kunal761','a');await b.open();await b.settle(400);const c=await b.ctx.newCDPSession(b.page);const names=async()=>{const {nodes}=await c.send('Accessibility.getFullAXTree');return nodes.filter(x=>!x.ignored&&x.role&&/^(button|link)$/.test(x.role.value)).map(x=>String((x.name&&x.name.value)||'').replace(/\s+/g,' ').trim());};
    const h=await names();await b.tile('Discover');await b.settle(500);const d=await names();const mine=d.filter(x=>/^(Openings|Gambits|Endgames|Tactics)/.test(x));const told=h.filter(x=>/^(Openings|Gambits & |Endgames|Tactics & )/.test(x));
    L.say(mine.length>=4&&told.length===0&&h.length>=6,T+'TC-HM17e on Home a screen reader is told of Home\'s '+h.length+' buttons and of none of Discover\'s '+mine.length+' under it (told of: '+(told.join(', ').slice(0,120)||'none')+')',{home:h,discover:d});errsOk(b,T);await b.close();},
  Q:async()=>{const T='kunal761 Q: ',HOME=/^home-scroller$/,GAME=/z 520$/;const b=await launch('kunal761','q',{welcome:true});const go=(...a)=>trip(b,T,...a);const menu=()=>M.tapHeaderMenu(b);
    await go('the welcome',/^welcome$/,async()=>{await b.open();await b.settle(400);},()=>b.tapCt('welcome-skip',500),HOME);
    await go('the account sheet',/z 1100$/,async()=>{await b.page.locator('button[title="Sign in"],button[title="Account"]').first().click({timeout:4000});await b.settle(500);},()=>shut(b),HOME);
    await go('the gallery',/^gallery-panel$/,async()=>{await b.page.locator('button[title="Preview gallery (dev)"]').click({timeout:4000});await b.settle(500);},()=>shut(b),HOME);
    await go('Look and feel over Home',/^look$/,()=>b.tapCt('home-look',600),()=>shut(b),HOME);
    await go('the menu over Home',/z 1000$/,()=>b.tapCt('home-menu',600),()=>shut(b),HOME);
    await go('Your coach',/z 540$/,()=>LS.tapBtn(b,/^\u{1F393} .* open$/u,700),()=>b.tapCt('coach-home',600),HOME);
    await go('Home',HOME,async()=>{},async()=>{await b.tile('Discover');await b.settle(400);},null);
    await go('the menu over Discover',/z 1000$/,menu,()=>shut(b),null);
    await go('Look and feel, from the menu',/^look$/,async()=>{await menu();await b.tapCt('menu-look',600);},()=>shut(b),null);
    await go('Report a problem, from the menu',/z 1100$|^problem/,async()=>{await menu();await M.tapRow(b,/Report a problem$/,700);},()=>shut(b),null);   // RE-KEYED batch 18 HM26: it was Send feedback
    await go('Home again, by the tab bar',HOME,()=>b.tab('Home'),async()=>{await b.tile('Play');await b.settle(500);},GAME);
    await go('New game',GAME,async()=>{},()=>b.tapCt('setup-home',600),HOME);
    await go('Choose your opponent',GAME,async()=>{await b.tile('Play');await b.settle(500);await PL.tapBtn(b,/^Computer$/,500);await b.page.locator('[data-ct="bot-row"]').waitFor({state:'visible',timeout:6000});},()=>PL.botBack(b),GAME);
    await go('New game, a game started from it',GAME,()=>PL.tapBtn(b,/^Pass & Play$/,400),()=>PL.tapStart(b,900),null);
    await go('a game\'s more sheet',/z 9990$/,()=>PL.tapBtn(b,/^More$/,500),()=>PL.closeSheet(b),null);
    await go('the menu over a game',/z 1000$/,()=>b.tapCt('play-menu',600),()=>shut(b),null);
    await go('the promotion box',/z 60$/,async()=>{for(const [f,t] of [['e2','e4'],['d7','d5'],['e4','d5'],['c7','c6'],['d5','c6'],['g8','f6'],['c6','b7'],['b8','d7'],['b7','a8']])await b.move(f,t,350);},async()=>{await b.page.locator('button[aria-label="Queen"]').first().click({timeout:4000});await b.settle(700);},null);
    errsOk(b,T);await b.close();},
  R:async()=>{const T='kunal761 R: ';const b=await launch('kunal761','r');const go=(...a)=>trip(b,T,...a);await b.open();
    await go('a lesson\'s first card',/z 472$/,()=>LS.states['intro'](b),()=>LS.startDemoPaused(b),null);
    await go('a lesson\'s more sheet',/z 470$/,async()=>{await LS.toEnd(b);await LS.tapBtn(b,/^More for this lesson$/,500);},()=>LS.closeSheet(b),null);
    await go('the list of lessons',/^lesson-pick$/,()=>b.tapCt('lesson-count',500),()=>shut(b),null);
    await go('the list of motifs',/^tactics-pick$/,async()=>{await LS.states['tactics'](b);await b.tapCt('tactics-count',500);},()=>shut(b),null);
    await go('Go to a puzzle',/^pz-go$/,async()=>{await PZ.states['train'](b);await b.tapCt('pz-count',500);},()=>shut(b),null);
    await go('the drill\'s list',/^drill-pick$/,async()=>{await LY.drivers.own.states['drill'](b);await b.tapCt('drill-counter',500);},()=>shut(b),null);
    await go('Rank up',/^pz-celebrate$/,()=>PZ.states['rankup'](b),()=>PZ.tapBtn(b,PZ.RANK_STAY,700),null);
    errsOk(b,T);await b.close();},
  S:async()=>{const T='kunal761 S: ';const b=await launch('kunal761','s',{store:{ct_evalcache:AG.cache(['g7-stalemate'])}});const go=(...a)=>trip(b,T,...a);await b.open();
    await go('the Brilliant library',/^bril-lib$/,async()=>{await b.tile('Review');await b.settle(600);await b.tapCt('bril-tile',500);},()=>shut(b),null);
    await go('the Review summary',/^rev-summary$/,()=>RV.importPgn(b,AG.pgn('g7-stalemate'),60000),()=>RV.startReview(b),null);
    await go('a review\'s more sheet',/z 9990$/,()=>b.tapCt('rev-more',500),()=>RV.closeSheet(b),null);
    await go('the depth menu over the more sheet',/^depth-menu-veil$/,async()=>{await b.tapCt('rev-more',500);await b.tapCt('rev-depth',400);},async()=>{await b.page.mouse.click(8,8);await b.settle(400);},/z 9990$/);
    await go('a review\'s more sheet once more',/z 9990$/,async()=>{},()=>RV.closeSheet(b),null);
    await go('the menu over a review',/z 1000$/,()=>b.tapCt('rev-menu',600),()=>shut(b),null);
    await go('a review\'s grade sheet, which covers nothing whole',null,async()=>{await RV.goPly(b,5);if(!(await RV.gradeSheet(b,true)))throw new Error('the grade sheet did not open');},()=>RV.gradeSheet(b,false),null);
    errsOk(b,T);await b.close();},
  // what shows over a layer, on his installed app, which draws 812 points of screen on a window that says 761: the tab bar over the lessons notice is the way out, a lesson's foot stands over its sheet
  P:async()=>{const T='kunal761-app P: ',app=(name)=>launch(L.HOME_SCREEN_APP.geo,name,L.HOME_SCREEN_APP);let b=await app('p');await b.ctx.route(/\/lessons\.js(\?.*)?$/,()=>{});await b.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;}catch(e){}});await b.open();
    const r=await trip(b,T,'the lessons notice',/^lessons-wait$/,async()=>{await b.tile('Discover');await b.settle(400);});let bar=0,gone=null,err='';try{bar=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="tabbar"] button')].filter(x=>!x.closest('[inert]')).length);await b.tab('Puzzles');await b.settle(600);gone=await read(b);}catch(e){err=one(e);}
    L.say(!!r&&bar===5&&!!gone&&gone.top===null&&gone.marks===0,T+'TC-HM17g (must still) the tab bar over the lessons notice has its five buttons on, and Puzzles opens from it with nothing switched off ('+bar+' on'+(gone?', '+gone.marks+' marks':', '+err)+')',{bar,gone,err});
    errsOk(b,T);await b.close();b=await app('p2');await b.open();const s=await trip(b,T,'a lesson\'s more sheet',/z 470$/,()=>LS.states['demo-more'](b),()=>LS.closeSheet(b),null);
    L.say(!!s&&s.covered>0,T+'TC-HM17g the lesson\'s foot shows over its sheet there ('+(s?s.covered:0)+' controls outside the sheet)',s);errsOk(b,T);await b.close();},
  // a layer hidden and not taken away: the app does this nowhere today, so the menu's own box is hidden by hand in every way there is
  X:async()=>{const T='kunal761 X: ';const b=await launch('kunal761','x');await b.open();await b.tile('Discover');await b.settle(400);
    const dress=(st)=>b.page.evaluate((x)=>{const e=document.querySelector('[data-ct="menu-sheet"]').parentElement;for(const k of ['display','visibility','opacity','pointerEvents','transform'])e.style[k]=k==='display'?'flex':'';Object.assign(e.style,x||{});},st);
    await M.tapHeaderMenu(b);for(const [how,st] of [['display none',{display:'none'}],['visibility hidden',{visibility:'hidden'}],['see-through to taps',{opacity:'0',pointerEvents:'none'}],['moved off the screen',{transform:'translateX(110%)'}]]){
      await dress(null);await b.settle(120);const a=await read(b);await dress(st);await b.settle(120);const h=await read(b);
      L.say(a.marks>0&&/z 1000$/.test(a.top||'')&&h.top===null&&h.marks===0,T+'TC-HM17j the menu\'s layer hidden by '+how+': the page is on again at once ('+a.marks+' marks before, '+h.marks+' after)',{a,h});}
    await dress(null);await b.settle(120);
    // hidden by a rule of the style sheet: nothing on the layer itself changes, so nothing tells the app
    const rule=(on)=>b.page.evaluate((v)=>{let s=document.getElementById('g492');if(!s){s=document.createElement('style');s.id='g492';document.head.appendChild(s);}s.textContent=v?'div:has(> [data-ct="menu-sheet"]){display:none!important}':'';},on);const tileAt=()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^Openings/.test((x.innerText||'').trim()));const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});
    const listed=()=>b.page.evaluate(()=>!!document.querySelector('[data-ct="lib-sec"]'));
    await rule(true);await b.settle(150);const m0=await read(b);const at0=await tileAt();await b.page.mouse.click(at0.x,at0.y);await b.settle(500);const m1=await read(b),l1=await listed();if(!l1)await b.page.mouse.click(at0.x,at0.y);await b.settle(500);const l2=await listed();
    L.say(m0.top===null&&m0.off.length>0&&m1.marks===0&&l2,T+'TC-HM17j hidden with no sign of it: '+m0.off.length+' controls that show were off, the first tap puts all on ('+m1.marks+' marks) and the second opens Openings (open after the first: '+l1+', after the second: '+l2+')',{m0,m1,l1,l2});
    await rule(false);await b.settle(150);const c0=await read(b);await b.page.evaluate(()=>window.dispatchEvent(new Event('resize')));await b.settle(200);const c1=await read(b);await rule(true);await b.settle(150);const c2=await read(b);await b.page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await b.settle(200);const c3=await read(b);
    L.say(/z 1000$/.test(c1.top||'')&&c1.marks>0&&c2.top===null&&c2.marks>0&&c3.marks===0,T+'TC-HM17j the same, and the app comes back to the front: all is on with no tap ('+c0.marks+', '+c1.marks+', '+c2.marks+', '+c3.marks+' marks)',{c0,c1,c2,c3});
    await rule(false);errsOk(b,T);await b.close();},
  W:async()=>{const T='w812h375 W: ';const b=await launch('w812h375','w');const go=(...a)=>trip(b,T,...a);await b.open();await b.settle(400);
    await go('Home',/^home-scroller$/,async()=>{},async()=>{await b.tile('Discover');await b.settle(400);},null);
    await go('a lesson\'s more sheet',/z 472$/,()=>LS.states['demo-more'](b),()=>LS.closeSheet(b),null,0);
    errsOk(b,T);await b.close();}};
L.run(async()=>{for(const k of ['T','A','Q','R','S','P','X','W'])if(on(k)){try{await blocks[k]();}catch(e){L.say(false,k+': a block threw: '+String(e&&e.stack||e).slice(0,300));}}
},'492-a-covered-screen-is-switched-off');
