'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19) with real touch taps for every Home button, the menu button and the quick stepping; 320x568 (se) for the Discover tile and the menu, where the
//   next screen's buttons lie closest together; a laptop (w1280h800) with a mouse's double click on the same two.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: two taps at one spot with no gap and 150 ms apart, on each of Home's buttons that open a screen or a sheet; ten taps on the step button of a review and of a lesson with no wait
//   between them; two taps on one square and a move made by two quick taps on a board; a tap elsewhere on the screen that has just opened.
//   NEVER VISITS: Safari and a finger (the browser's own touch events stand in), two taps more than 350 ms apart (two separate taps, by the rule), a double tap inside a sheet or a lesson
//   (the rule is one listener for the whole app, chess.jsx tapGuard, so it is the same there; not measured).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; the review is opened from recorded engine numbers, no engine is asked.
// gates/regress/491-a-second-quick-tap-does-not-fall-through.js - HM14. TC-HM14a..g.
//
// WHY [batch 18, jobs/a-second-quick-tap-does-not-fall-through-2026-12-23; Kunal's answer B to question 267, Wed 23 Dec 2026, from the app audit's finding A1-08]: two quick taps on Home's
// Discover ended in the Openings list, because the second one landed on the tile that had come up under the finger, and two on the menu button opened the menu and closed it.
//  TC-HM14a each Home button that opens something ends, after two taps with no gap and after two 150 ms apart, where one tap ends: the same buttons can be pressed on screen.
//  TC-HM14b DENOMINATOR: at two or more of them, the Discover tile among them, another button lies under the finger once the screen has opened - so the second tap had something to hit.
//  TC-HM14c two taps on the menu button leave the menu open.
//  TC-HM14d (must still) ten taps on Next as fast as they can be made step ten moves, in a review and in a lesson.
//  TC-HM14e (must still) a board is never held back: a piece tapped twice is picked up and put down, and a move made by two quick taps is made.
//  TC-HM14f (must still) a tap elsewhere on the screen that has just opened counts at once.
//  TC-HM14g zero app errors.
// CT_G491_ONLY=<letters> runs some blocks (H home, M menu at the other sizes, S steps, B board; probes and parts of a run).
// CONTROL-RECORD: c3d44714 2026-12-24 total=19 red=5 scope=trial:bcc7db5ba317 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-second-quick-tap-does-not-fall-through-2026-12-23.json, break the-second-tap-falls-through: the defect itself: two taps on Discover end in Openings, and two on the menu button open the menu and close it - red: TC-HM14a, TC-HM14c; the real code (bundle 551bdfc21618) 19 of 19 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=19 red=3 scope=trial:c8afed6700d5 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-second-quick-tap-does-not-fall-through-2026-12-23.json, break every-quick-tap-is-dropped: a second quick tap is dropped even on the same button: ten quick taps on Next step a move or two, and a piece cannot be put down again - red: TC-HM14d, TC-HM14e; the real code (bundle 551bdfc21618) 19 of 19 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=19 red=4 scope=trial:78bf694f2dab how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-second-quick-tap-does-not-fall-through-2026-12-23.json, break a-covered-button-counts-as-there: a button still in the page but under the menu counts as there to be pressed, so the second tap closes the menu it opened - red: TC-HM14a, TC-HM14c; the real code (bundle 551bdfc21618) 19 of 19 in the same run
const L=require('../lib');const RV=require('../drive/review');const LS=require('../drive/lesson');const PL=require('../drive/play');const AG=require('../drive/audit-games');
const ONLY=process.env.CT_G491_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);
// which screen it is, by what can be pressed on it: every button whose middle is under the finger, by its words, top to bottom
const where=(b)=>b.page.evaluate(()=>{const out=[];for(const e of document.querySelectorAll('button,a[href],[role="button"]')){const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)continue;const h=document.elementFromPoint(x,y);if(!h||!(e.contains(h)||h.contains(e)))continue;
    out.push([Math.round(y),Math.round(x),(e.innerText||e.getAttribute('aria-label')||e.title||'').replace(/\s+/g,' ').trim().slice(0,34)]);}
  out.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);return {k:out.map(x=>x[2]).join(' | '),n:out.length};});
const under=(b,p)=>b.page.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);const c=e&&e.closest('button,a[href],[role="button"]');return c?(c.innerText||c.getAttribute('aria-label')||c.title||'').replace(/\s+/g,' ').trim().slice(0,40):'';},[p.x,p.y]);
const menuUp=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-sheet"]');return !!e&&e.getBoundingClientRect().height>40;});
// one tap, or two at the same spot; by touch on the phones, by the mouse on the laptop (which this harness also gives touch)
const tap=async(b,p,n,gap,mouse)=>{for(let i=0;i<n;i++){if(i&&gap)await b.page.waitForTimeout(gap);if(mouse)await b.page.mouse.click(p.x,p.y,{clickCount:i+1});else await b.page.touchscreen.tap(p.x,p.y);}await b.settle(750);};
const HOME=()=>{const h=document.querySelector('[data-ct="home-scroller"]');if(!h)return [];const seen=new Set(),out=[];
  for(const e of h.querySelectorAll('button,[role="button"]')){const r=e.getBoundingClientRect();if(r.width<2||r.top<0||r.bottom>innerHeight)continue;const x=r.left+r.width/2,y=r.top+r.height/2,g=document.elementFromPoint(x,y);if(!g||!e.contains(g))continue;const t=(e.innerText||e.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim().slice(0,28);if(seen.has(t))continue;seen.add(t);out.push({t,x,y});}
  return out;};
const errsOk=(b,T)=>L.say(b.errs.length===0,T+'TC-HM14g zero app errors',b.errs.slice(0,3));
const launch=async(geo,name,store)=>{const b=await L.launch(L.geoOpts({geo,store:Object.assign({ct_pool:'3'},store||{}),name:'g491-'+name}));await b.open();return b;};
const blocks={
  H:async()=>{const T='kunal761 H: ';const b=await launch('kunal761','h',{ct_lastlesson:'0',ct_lastlessonname:'Italian Game'});const all=await b.page.evaluate(HOME);let hits=0,disc=false;const wrong=[],read=[];
    for(const p of all){await tap(b,p,1);const one=await where(b),u=await under(b,p);const moved=!(await b.page.evaluate((q)=>{const h=document.querySelector('[data-ct="home-scroller"]');const e=document.elementFromPoint(q.x,q.y);return !!h&&!!e&&h.contains(e);},p));if(!moved){await b.open();continue;}   // a button that opens nothing over Home (a switch on Home itself) is not this gate's
      if(u&&u.slice(0,20)!==p.t.slice(0,20)){hits++;if(/^(?:\S+ )?Discover\b/.test(p.t))disc=true;}const r=[p.t+' (under it: '+(u||'nothing')+')'];
      for(const gap of [0,150]){await b.open();const q=(await b.page.evaluate(HOME)).find(z=>z.t===p.t)||p;await tap(b,q,2,gap);const two=await where(b);const same=two.k===one.k;r.push(gap+' ms '+(same?'same':'ELSEWHERE'));if(!same)wrong.push({tile:p.t,gap,one:one.k.slice(0,160),two:two.k.slice(0,160)});}
      read.push(r.join(', '));await b.open();}
    L.say(read.length>=5&&hits>=2&&disc,T+'TC-HM14b DENOMINATOR '+read.length+' of Home\'s buttons open a screen or a sheet, and at '+hits+' of them another button comes up under the finger, the Discover tile among them',read);
    L.say(read.length>=5&&wrong.length===0,T+'TC-HM14a two taps on each end where one tap ends, with no gap and 150 ms apart ('+(wrong.length?wrong.map(w=>w.tile+' at '+w.gap+' ms: '+w.two.slice(0,60)).join('; '):read.join('; '))+')',wrong);
    // a tap elsewhere on the screen that has just opened
    const d=all.find(z=>/^(?:\S+ )?Discover\b/.test(z.t));if(d){await b.open();await b.page.touchscreen.tap(d.x,d.y);await b.page.waitForTimeout(60);const bar=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="tabbar"] button')].find(x=>/^Puzzles$/.test((x.innerText||'').trim()));if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});
      if(bar)await b.page.touchscreen.tap(bar.x,bar.y);await b.settle(900);const got=await b.page.evaluate(()=>!!document.querySelector('[data-ct="pz-toprow"]')||/Puzzle/.test((document.querySelector('[data-ct="top-title"]')||{}).innerText||''));
      L.say(!!bar&&got,T+'TC-HM14f (must still) Discover, then at once the Puzzles tab: Puzzles opens (tab found '+!!bar+', Puzzles '+got+')',{bar,got});}
    errsOk(b,T);await b.close();},
  M:async()=>{for(const [geo,mouse] of [['kunal761',false],['se',false],['w1280h800',true]]){const T=geo+' M: ';const b=await launch(geo,'m-'+geo);
      const spot=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-menu"]');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});const res=[];
      for(const gap of [0,150]){const p=await spot();if(p){await tap(b,p,2,gap,mouse);res.push(await menuUp(b));}await b.open();}
      L.say(res.length===2&&res.every(Boolean),T+'TC-HM14c two '+(mouse?'clicks':'taps')+' on the menu button leave the menu open, with no gap and 150 ms apart ('+res.join(', ')+')',res);
      if(geo!=='kunal761'){const tile=()=>b.page.evaluate(HOME).then(a=>a.find(z=>/^(?:\S+ )?Discover\b/.test(z.t)));let p=await tile();let one=null,two=[];if(p){await tap(b,p,1,0,mouse);one=await where(b);for(const gap of [0,150]){await b.open();p=await tile();if(p){await tap(b,p,2,gap,mouse);two.push((await where(b)).k===one.k);}}}
        L.say(!!one&&two.length===2&&two.every(Boolean),T+'TC-HM14a two '+(mouse?'clicks':'taps')+' on Discover end on Discover, with no gap and 150 ms apart ('+two.join(', ')+')',{one:one&&one.k.slice(0,160),two});}
      errsOk(b,T);await b.close();}},
  S:async()=>{const T='kunal761 S: ';const id='g5-long-endgame';const b=await launch('kunal761','s',{ct_evalcache:AG.cache([id])});const ply=()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ply]')].find(x=>x.getBoundingClientRect().width>1);return e?+e.getAttribute('data-ply'):null;/* the band's own number: the words "20/33" stand in the grade sheet since #554 */});
    let p0=null,p1=null,ok=true;try{await RV.importPgn(b,AG.pgn(id),60000);await RV.startReview(b);await RV.goPly(b,20);p0=await ply();const n=b.page.locator('button[title="Next move"]:visible').last();const r=await n.boundingBox();for(let i=0;i<10;i++)await b.page.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await b.settle(900);p1=await ply();}catch(e){ok=false;L.note(T+String(e).slice(0,200));}
    L.say(ok&&p0===20&&p1===30,T+'TC-HM14d (must still) ten quick taps on Next step ten moves in a review ('+p0+' to '+p1+')',{p0,p1});
    let q0=null,q1=null;ok=true;try{await b.open();await LS.states['demo-m0'](b);q0=await LS.demoPly(b);const r=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>/forward/i.test((x.getAttribute('aria-label')||'')+(x.title||''))&&x.getBoundingClientRect().width>1).pop();if(!e)return null;const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2,l:e.getAttribute('aria-label')||e.title};});
      if(r){for(let i=0;i<10;i++)await b.page.touchscreen.tap(r.x,r.y);await b.settle(1200);q1=await LS.demoPly(b);}else L.note(T+'no Forward button in the lesson');}catch(e){ok=false;L.note(T+'lesson: '+String(e).slice(0,200));}
    L.say(ok&&q0===0&&q1===10,T+'TC-HM14d (must still) and in a lesson ('+q0+' to '+q1+')',{q0,q1});errsOk(b,T);await b.close();},
  B:async()=>{const T='kunal761 B: ';const b=await launch('kunal761','b');let ok=true,up=null,put=null,st=null;const marks=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];return g?g.innerHTML.length:0;});
    try{await PL.states['pp-m0'](b);const m0=await marks();const e2=await b.sqCenter('e2');await b.page.touchscreen.tap(e2.x,e2.y);await b.page.waitForTimeout(450);const m1=await marks();await b.page.touchscreen.tap(e2.x,e2.y);await b.page.waitForTimeout(450);const m2=await marks();
      await b.page.touchscreen.tap(e2.x,e2.y);await b.page.touchscreen.tap(e2.x,e2.y);await b.page.waitForTimeout(450);const m3=await marks();up=m1!==m0;put=m3===m2;
      const d2=await b.sqCenter('d2'),d4=await b.sqCenter('d4');await b.page.touchscreen.tap(d2.x,d2.y);await b.page.touchscreen.tap(d4.x,d4.y);await b.settle(900);st=await PL.plies(b);}catch(e){ok=false;L.note(T+String(e).slice(0,200));}
    L.say(ok&&up&&put,T+'TC-HM14e (must still) a piece tapped twice quickly is picked up and put down, as by two slow taps (one tap marks it '+up+', two leave the board as it was '+put+')',{up,put});
    L.say(ok&&st===1,T+'TC-HM14e (must still) a move made by two quick taps, d2 then d4, is made ('+st+' move played)',st);errsOk(b,T);await b.close();}};
L.run(async()=>{for(const k of ['H','M','S','B'])if(on(k)){try{await blocks[k]();}catch(e){L.say(false,k+': a block threw: '+String(e&&e.stack||e).slice(0,300));}}
},'491-a-second-quick-tap-does-not-fall-through');
