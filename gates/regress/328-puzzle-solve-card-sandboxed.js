'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path; the
// single-worker and built-in fallbacks are NOT exercised here. Its assertions do NOT depend on that branch: the local puzzle pack is graded by
// string match, and the gate reads the stored progress, the board and the sound calls.
// gates/regress/328-puzzle-solve-card-sandboxed.js - THE PREVIEW GALLERY CARD THAT PLAYS A PUZZLE SOLVE (PZS) SHOWS THE BANNER, THE GLOW AND
// THE SOUND, AND LEAVES HIS REAL PUZZLE PROGRESS EXACTLY AS IT WAS. TC-R555pz-a..e.
//
// WHY [#555 B2; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18, part (4) of its
// close: "a Preview gallery card that plays a solve (banner, glow and sound) for him to screen record"; the gap the orchestrator's read named,
// orchestratorRead_554: "a solve on the card would write his real puzzle progress; needs a sandboxed store"]. The card solves through doMove, the
// path his finger takes, so recordSolve runs - and recordSolve writes the solved map, the streak, the XP (chesstrainer.progress.v1), the Daily 3
// (ct_daily3) and the day streak (ct_daily). The card therefore solves inside pzSandboxRef (chess.jsx), for one puzzle and at most 30 s.
// WHAT IT ASSERTS, at kunal761 and se, with a seeded store standing in for his own (12 puzzles solved, a 4-solve streak, 260 XP, a 6-day
// streak, Daily 3 with today's lesson done):
//  a  DENOMINATOR the gallery holds the PZS card and running it reaches the solve: the puzzle message reads 'Solved' (its own L.say);
//  b  the solve shows what he is asked to record: the banner reads Solved, the winning square (f8, Rxf8#) glows green, the banner is not covered
//     (by geometry: the gallery's instruction bar sits over the header and must be down by the mate), and one short sound
//     plays (at least one oscillator, all started inside 0.6 s - gate 292's reading);
//  c  HIS PROGRESS IS UNCHANGED: after the card has run out, every stored progress key (chesstrainer.progress.v1, ct_pzshown, ct_daily,
//     ct_daily3) reads byte for byte what it read before the card, and no other localStorage key changed except the gallery's own;
//  d  DENOMINATOR FOR (c), so (c) cannot pass because nothing can write: after the card a solve BY HAND of the same puzzle (Reset, Re8+, Rxf8#)
//     IS written - g0 joins the solved map and the XP rises - so the sandbox ended with the card and the store is writable;
//  e  zero app errors.
// HOW TO BREAK IT (the controls): the sandbox guard taken out of recordSolve (the card's solve lands in his store: c red); the card removed (a red).
// CONTROL-RECORD: d7640170 2026-12-08 total=17 red=4 scope=trial:c39142ba0705 how=(run at 0734614c) #555 B2: the sandbox guard taken out of recordSolve (if(false&&pzSandboxed())) - the card's solve lands in his store: both TC-R555pz-c lines red at kunal761 and se (chesstrainer.progress.v1, ct_daily, ct_daily3 and ct_syncmeta changed); a, b, d and e green. The fix (trial fa7c261f4bad) 17/0 [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
// CONTROL-RECORD: d7640170 2026-12-08 total=17 red=10 scope=trial:694a57342625 how=(run at 0734614c) #555 B2: THE TREE BEFORE (15c04624's chess.jsx, no PZS card) - TC-R555pz-a, the three b lines and the d denominator red at kunal761 and se (the card is not in the gallery); c reads equal because nothing ran, which is why d is its denominator [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
// CONTROL-RECORD: d7640170 2026-12-08 total=17 red=1 scope=trial:be9204777b00 how=(run at 0734614c) #555 B2: the card as first committed (e44475b6/2516fcd8, the instruction bar left up through the solve) - TC-R555pz-b's banner-not-covered line red at kunal761 (bar 56..125 over the Solved banner); se green (there the banner is the overlay at the board's foot) [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
const L=require('../lib');const Z=require('../drive/puzzles');
const PZKEY='chesstrainer.progress.v1';
const KEYS=[PZKEY,'ct_pzshown','ct_daily','ct_daily3'];
const dstr=(d)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const SPY=()=>{try{window.__gpzsOsc=[];const B=window.BaseAudioContext||window.AudioContext;if(!B||!B.prototype.createOscillator)return;const o=B.prototype.createOscillator;
  B.prototype.createOscillator=function(){window.__gpzsOsc.push(performance.now());return o.apply(this,arguments);};}catch(e){}};
const snap=(b)=>b.page.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k);}return o;});
const read=(b)=>b.page.evaluate(()=>{
  const box=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height};};
  const g=[...document.querySelectorAll('div')].find(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
  /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026]: what the app says after a move is in the white bubble over the card, found by its colour and its mark */
  const m=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^(✗|✓|👁|🎉)/.test((e.textContent||'').trim()))||null;
  const glows=g?[...g.querySelectorAll('div')].filter(d=>{const s=getComputedStyle(d).boxShadow||'';return [...s.matchAll(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)/g)].some(x=>+x[2]>180&&+x[2]>+x[1]+60&&+x[2]>+x[3]+40);}).map(box):[];
  // the banner is SEEN: no part of the gallery's instruction bar (data-ct rec-cap, a fixed layer over the header) overlaps it. By GEOMETRY,
  // not by a hit test: the bar is pointer-events none apart from its controls, so elementFromPoint looks straight through it and reads green
  // while the bar paints over the banner (measured on the first draft of this card: the bar at 56..125 over the banner).
  let seen=null,cap=null;if(m){const r=m.getBoundingClientRect();const c=document.querySelector('[data-ct="rec-cap"]');
    if(c){const q=c.getBoundingClientRect();cap={y:Math.round(q.top),b:Math.round(q.bottom)};seen=!(q.width>1&&q.height>1&&q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top);}else seen=true;}
  return {board:g?box(g):null,msg:m?(m.textContent||'').replace(/\s+/g,' ').trim():null,glows,seen,cap};});
L.run(async()=>{
  const now=new Date();const yd=new Date(now);yd.setDate(yd.getDate()-1);
  const solved={};for(let i=1;i<=12;i++)solved['g'+i]=1;   // g0, the card's puzzle, is NOT in his map, so (d) can see it join
  const HIS={[PZKEY]:JSON.stringify({solved,streak:4,streakAt:Date.now()-3600e3,best:9,xp:260,online:0,onlineIds:{}}),
    ct_daily:JSON.stringify({date:dstr(yd),count:2,streak:6}),ct_daily3:JSON.stringify({date:dstr(now),lesson:1,puz:0}),ct_pzshown:JSON.stringify({g40:1})};
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'gpzs-'+geo,store:Object.assign({ct_pool:'1',ct_sound:'1'},HIS)}));await b.ctx.addInitScript(SPY);
    let before=null,ran=false,sv=null;
    try{await b.open();await b.home();await b.settle(600);before=await snap(b);
      await b.card('PZS',300);ran=true;
      const t0=Date.now();let s=null;while(Date.now()-t0<12000){s=await read(b);if(s.msg&&/Solved/.test(s.msg))break;await b.page.waitForTimeout(120);}
      const at=await b.page.evaluate(()=>performance.now());await b.settle(1600);s=await read(b);
      const osc=await b.page.evaluate((t)=>(window.__gpzsOsc||[]).filter(x=>x>=t-2500),at);
      sv={s,osc,spread:osc.length?Math.round(Math.max(...osc)-Math.min(...osc)):null};}
    catch(e){L.note(T+'card: '+String(e).slice(0,200));}
    L.say(ran&&!!sv&&!!sv.s.msg&&/Solved/.test(sv.s.msg),T+'TC-R555pz-a DENOMINATOR the PZS card runs and reaches the solve: '+JSON.stringify(sv&&sv.s.msg||'').slice(0,90),{ran,msg:sv&&sv.s.msg});
    const s1=sv&&sv.s;const sq=s1&&s1.board?s1.board.w/8:0;const f8=s1&&s1.board?{x:s1.board.x+5*sq+sq/2,y:s1.board.y+sq/2}:null;
    const onF8=!!f8&&s1.glows.some(g=>Math.abs(g.x+g.w/2-f8.x)<sq/2&&Math.abs(g.y+g.h/2-f8.y)<sq/2);
    L.say(!!s1&&!!s1.msg&&/Solved/.test(s1.msg)&&onF8,T+'TC-R555pz-b the banner reads Solved and the winning square (f8, Rxf8#) glows: '+(s1?s1.glows.length:0)+' glow(s)',{f8,glows:s1&&s1.glows});
    L.say(!!s1&&!!s1.msg&&/Solved/.test(s1.msg)&&s1.seen===true,T+'TC-R555pz-b the Solved banner is not covered by the gallery\'s instruction bar'+(s1&&s1.cap?(' (bar '+s1.cap.y+'..'+s1.cap.b+')'):' (bar down)'),s1&&{seen:s1.seen,cap:s1.cap});
    L.say(!!sv&&sv.osc.length>=1&&sv.spread!=null&&sv.spread<=600,T+'TC-R555pz-b the solve plays one short sound ('+(sv?sv.osc.length:0)+' oscillator(s) within '+(sv?sv.spread:'-')+'ms)',sv&&sv.osc);
    // c - wait the card out (its hold is 16 s from the tap), then read the store again
    let after=null;try{await b.page.waitForTimeout(9000);await b.page.waitForFunction(()=>!document.querySelector('[data-ct="rec-cap"]'),null,{timeout:15000}).catch(()=>{});after=await snap(b);}catch(e){L.note(T+'after: '+String(e).slice(0,160));}
    const diffP=KEYS.filter(k=>!before||!after||before[k]!==after[k]);
    const GAL=/^ct_(sc|rec|gal)/;   // the gallery's own keys, if any
    const diffO=(before&&after)?[...new Set(Object.keys(before).concat(Object.keys(after)))].filter(k=>KEYS.indexOf(k)<0&&!GAL.test(k)&&before[k]!==after[k]):['(no snapshot)'];
    L.say(!!before&&!!after&&diffP.length===0,T+'TC-R555pz-c his stored progress is unchanged by the card (solved map, streak, XP, Daily 3, day streak): '+(diffP.length?('changed '+diffP.join(', ')):'all four keys equal'),
      diffP.map(k=>({k,before:before&&String(before[k]).slice(0,160),after:after&&String(after[k]).slice(0,160)})));
    L.say(!!before&&!!after&&diffO.length===0,T+'TC-R555pz-c no other stored key changed: '+(diffO.length?diffO.join(', '):'none'),diffO);
    // d - a hand solve of the same puzzle after the card IS written
    let real=null;try{await Z.tapBtn(b,/^(↺ Reset|Reset)$/,700);await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(900);
      const st=await b.page.evaluate((k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}},PZKEY);real={g0:!!(st&&st.solved&&st.solved.g0),xp:st&&st.xp,streak:st&&st.streak};}
    catch(e){L.note(T+'hand solve: '+String(e).slice(0,160));}
    L.say(!!real&&real.g0&&real.xp>260,T+'TC-R555pz-d DENOMINATOR after the card a solve by hand is written to his progress (g0 solved, XP 260 -> '+(real&&real.xp)+')',real);
    L.say(b.errs.length===0,T+'TC-R555pz-e zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
});
