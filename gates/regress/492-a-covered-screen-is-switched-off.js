'use strict';
// GEOMETRY: a computer (w1280h800) for the Tab key, which is where the finding was made; his phone (kunal761, 375x761, R19) and his phone sideways (w812h375) for what a screen reader and the
//   finger meet: a layer that must switch off all it covers and nothing it does not (upright a lesson's foot stands over its sheet, sideways the sheet stands over the foot).
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: Home, the welcome, the menu and the Look and feel sheet with the keyboard alone; the accessibility tree the browser hands a screen reader on Home and on Discover; Home, the
//   menu, the account sheet, the lessons notice, a lesson's more sheet and a review's more sheet by what can be pressed.
//   NEVER VISITS: a real screen reader (VoiceOver, NVDA), Safari, a browser older than 2022 with no `inert` (there nothing changes from before), every one of the app's forty layers (the
//   rule is one observer for the whole app, chess.jsx coverGuard; six layers of the kinds there are, are read).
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
//  TC-HM17f on every layer read nothing it covers is left on: no control outside it can take the focus.
//  TC-HM17g (must still) and nothing that shows over it is switched off: the tab bar over the lessons notice, a lesson's foot over its sheet. On Discover its own controls and the tab bar
//           take the focus again.
//  TC-HM17h zero app errors.
// CT_G492_ONLY=<letters> runs some blocks (T the Tab key, A the accessibility tree, P the layers upright, W sideways; probes and parts of a run).
const L=require('../lib');const RV=require('../drive/review');const LS=require('../drive/lesson');const M=require('../drive/menu');const AG=require('../drive/audit-games');
const ONLY=process.env.CT_G492_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);
const errsOk=(b,T)=>L.say(b.errs.length===0,T+'TC-HM17h zero app errors',b.errs.slice(0,3));
const launch=async(geo,name,opt)=>{const b=await L.launch(L.geoOpts(Object.assign({geo,name:'g492-'+name},opt||{},{store:Object.assign({ct_pool:'3'},(opt&&opt.store)||{})})));return b;};
// where the focus is: which layer it is in, and the control's own words
const at=(b)=>b.page.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body||e===document.documentElement)return {w:'nowhere',t:''};
  const c=e.closest('[data-ct="welcome"]')?'welcome':e.closest('[data-ct="look"]')?'look':e.closest('[data-ct="menu-sheet"]')?'menu':e.closest('[data-ct="home-scroller"]')?'home':'page';const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  if(!window.__ids)window.__ids=new Map();if(!window.__ids.has(e))window.__ids.set(e,window.__ids.size);
  return {w:c,id:window.__ids.get(e),ct:e.getAttribute('data-ct')||'',t:(e.innerText||e.getAttribute('aria-label')||e.title||e.tagName).replace(/\s+/g,' ').trim().slice(0,30),seen:!!h&&e.contains(h)};});
const walk=async(b,n)=>{const out=[];for(let i=0;i<n;i++){await b.page.keyboard.press('Tab');out.push(await at(b));}return out;};
const count=(b,sel)=>b.page.evaluate((s)=>{const h=document.querySelector(s);return h?[...h.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex]')].filter(e=>{const r=e.getBoundingClientRect(),st=getComputedStyle(e);return r.width>0&&r.height>0&&st.visibility!=='hidden'&&!e.disabled&&e.tabIndex>=0;}).length:0;},sel);
const stops=(list)=>list.map(x=>x.w+':'+x.t).join(', ');
// the layer on top, read by what the finger meets in the middle of the window; what outside it can still take the focus though it cannot be pressed (left on); and what shows over it and
// is switched off all the same (wrongly off: every inert mark lifted, the same question asked, the marks put back)
const read=(b)=>b.page.evaluate(()=>{const SEL='button,a[href],input,select,textarea,summary,[tabindex]';const W=innerWidth,H=innerHeight;const name=(e)=>(e.innerText||e.getAttribute('aria-label')||e.title||e.tagName).replace(/\s+/g,' ').trim().slice(0,26);
  let top=null;for(const [x,y] of [[.5,.5],[.5,.2],[.04,.5]]){for(const e of document.elementsFromPoint(W*x,H*y)){for(let p=e;p&&p.id!=='root'&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(s.position!=='fixed')continue;const r=p.getBoundingClientRect();if(r.left<=1&&r.top<=1&&r.right>=W-1&&r.bottom>=H-1){top=p;break;}}if(top)break;}if(top)break;}
  if(!top)return {top:null,leftOn:[],off:[],inside:0,marks:document.querySelectorAll('[inert]').length};
  const press=(e)=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&e.contains(h);};const shown=(e)=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&!e.disabled&&e.tabIndex>=0;};
  const outside=[...document.querySelectorAll(SEL)].filter(e=>!top.contains(e)&&shown(e));const leftOn=outside.filter(e=>!e.closest('[inert]')&&!press(e)).map(name);
  const marks=[...document.querySelectorAll('[inert]')];const was=new Set(outside.filter(e=>e.closest('[inert]')));for(const m of marks)m.inert=false;const off=[...was].filter(press).map(name);for(const m of marks)m.inert=true;
  return {top:top.getAttribute('data-ct')||('layer z '+getComputedStyle(top).zIndex),covered:outside.length,leftOn,off,inside:[...top.querySelectorAll(SEL)].filter(shown).length,ownOff:!!top.closest('[inert]'),marks:marks.length};});
const layer=async(b,T,what,min)=>{const r=await read(b);L.say(!!r.top&&!r.ownOff&&r.inside>=1&&r.covered>=(min==null?1:min)&&r.leftOn.length===0,T+'TC-HM17f '+what+': nothing it covers is left on (layer '+r.top+', '+r.covered+' controls outside it, left on: '+(r.leftOn.join(', ')||'none')+')',r);
  L.say(!!r.top&&r.off.length===0,T+'TC-HM17g (must still) '+what+': nothing that shows over it is switched off (off all the same: '+(r.off.join(', ')||'none')+')',r.off);return r;};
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
  P:async()=>{const T='kunal761 P: ';let b=await launch('kunal761','p');await b.open();await b.settle(400);await layer(b,T,'Home');
    try{await b.page.locator('button[title="Sign in"],button[title="Account"]').first().click({timeout:4000});await b.settle(500);await layer(b,T,'the account sheet');}catch(e){L.say(false,T+'TC-HM17f the account sheet: '+String(e).slice(0,140));}
    await b.open();try{await M.states['menu-discover'](b);await layer(b,T,'the menu over Discover');}catch(e){L.say(false,T+'TC-HM17f the menu: '+String(e).slice(0,140));}
    await b.open();try{await LS.states['demo-more'](b);const r=await layer(b,T,'a lesson\'s more sheet',0);L.note(T+'the lesson sheet: '+JSON.stringify({top:r.top,covered:r.covered,marks:r.marks}));}catch(e){L.say(false,T+'TC-HM17f the lesson sheet: '+String(e).slice(0,140));}
    errsOk(b,T);await b.close();
    b=await launch('kunal761','p2',{store:{ct_evalcache:AG.cache(['g7-stalemate'])}});await b.open();try{await RV.importPgn(b,AG.pgn('g7-stalemate'),60000);await b.settle(400);await layer(b,T,'the Review summary');await RV.startReview(b);await b.tapCt('rev-more',500);await layer(b,T,'a review\'s more sheet');}catch(e){L.say(false,T+'TC-HM17f the review sheet: '+String(e).slice(0,140));}errsOk(b,T);await b.close();
    // the lessons notice: the tab bar shows over it and is the way out
    b=await launch('kunal761','p3');await b.ctx.route(/\/lessons\.js(\?.*)?$/,()=>{});await b.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;}catch(e){}});await b.open();try{await b.tile('Discover');await b.settle(400);const r=await layer(b,T,'the lessons notice');const bar=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="tabbar"] button')].filter(x=>!x.closest('[inert]')).length);
      await b.tab('Puzzles');await b.settle(600);const gone=await b.page.evaluate(()=>!document.querySelector('[data-ct="lessons-wait"]'));L.say(r.top==='lessons-wait'&&bar===5&&gone,T+'TC-HM17g (must still) the tab bar over the lessons notice has its five buttons on, and Puzzles opens from it ('+bar+' on, notice gone '+gone+')',{r,bar,gone});}catch(e){L.say(false,T+'TC-HM17g the lessons notice: '+String(e).slice(0,140));}
    errsOk(b,T);await b.close();},
  W:async()=>{const T='w812h375 W: ';const b=await launch('w812h375','w');await b.open();await b.settle(400);await layer(b,T,'Home');try{await LS.states['demo-more'](b);await layer(b,T,'a lesson\'s more sheet',0);}catch(e){L.say(false,T+'TC-HM17f the lesson sheet: '+String(e).slice(0,140));}errsOk(b,T);await b.close();}};
L.run(async()=>{for(const k of ['T','A','P','W'])if(on(k)){try{await blocks[k]();}catch(e){L.say(false,k+': a block threw: '+String(e&&e.stack||e).slice(0,300));}}
},'492-a-covered-screen-is-switched-off');
