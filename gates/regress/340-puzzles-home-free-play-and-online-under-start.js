'use strict';
// gates/regress/340-puzzles-home-free-play-and-online-under-start.js (placeholder number; the lead numbers it)
// TC-R555l16 (jobs/app-audit-findings-2026-11-11, AUD-L16; his answer 'road' on B10-PUZZLES-HOME: "Keep the scenic road but pin Free play
// and Online as two chips under Start training").
//
// Before #555 the Puzzles home put Free play and Online puzzles at the very bottom of the roadmap, about 1026 below the fold at 375x761, so
// a player saw neither without scrolling past the whole road. On every phone column, on a fresh store with the page at its top and NOTHING
// scrolled, the two are found BY THEIR WORDS ('Free play', 'Online'), never by a hook this build added. (Until batch 18 PZ25, his yes to question 312 on 24 Dec 2026, they read '🧩 Free play' and
// '🌐 Online puzzles'; that job put a third one, 3 minutes, beside them, which gate 612 reads.)
//   a  both are wholly on the first screen (inside the viewport and above the tab bar), each at least 44 tall
//   b  they sit side by side under Start training: one row (tops within 1), both below the Start training button's bottom
//   c  the scenic road is kept: its box (pz-road, since #550) is there with its 8 tier nodes, below the two
//   d  each still goes where it went: Free play opens the browse screen (its header reads Free play), Online puzzles opens the Lichess view
//      (a request to lichess.org's daily puzzle is made - answered here by a stand-in, no network)
// CONTROL-RECORD: 454980b3 2026-12-09 total=29 red=12 scope=trial:00bbd4aee66e how=(run at cfbd31b1) #555 B2, THE TREE BEFORE (c82411db's chess.jsx): Free play and Online puzzles at the bottom of the roadmap, 1000+ below the fold - TC-R555l16a, b and c red at all four phones; d green (both still open their screens)
const L=require('../lib');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G991_GEOS||'kunal761,390,kunal,se').split(',');
const read=(b)=>b.page.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom,r:r.right,t:(e.innerText||'').replace(/\s+/g,' ').trim()};};
  const btns=[...document.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>0);
  const fp=btns.find(e=>/^Free play/.test((e.innerText||'').trim())),on=btns.find(e=>/^Online/.test((e.innerText||'').trim()));
  const st=btns.find(e=>/^(Start training|Solve the next puzzle)$/.test((e.innerText||'').trim()));
  const tb=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).position==='fixed'&&/Discover/.test(d.innerText||'')&&/Puzzles/.test(d.innerText||'')).map(d=>d.getBoundingClientRect()).filter(q=>q.height>0).sort((a,c)=>c.top-a.top)[0];
  const road=document.querySelector('[data-ct="pz-road"]');
  const scrolled=[document.querySelector('#root'),document.scrollingElement].concat([...document.querySelectorAll('div')].filter(d=>/auto|scroll/.test(getComputedStyle(d).overflowY))).filter(Boolean).reduce((m,e)=>Math.max(m,e.scrollTop||0),0);
  return {vw:innerWidth,vh:innerHeight,tab:tb?tb.top:innerHeight,fp:R(fp),on:R(on),start:R(st),road:R(road),nodes:road?road.querySelectorAll('button').length:0,scrolled};});
L.run(async()=>{
  for(const geo of GEOS){const b=await L.launch({geo,name:'g991-'+geo});
    let daily=0;await b.ctx.route(/lichess\.org\/api\/puzzle/,route=>{daily++;route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({game:{pgn:'e4 e5 Bc4 Nc6 Qh5 Nf6'},puzzle:{id:'r96aa',initialPly:5,solution:['h5f7'],rating:900,themes:['mateIn1']}})});});
    await b.open();let err=null,m=null;
    try{await Z.states['roadmap'](b);await b.settle(700);m=await read(b);}catch(e){err=String(e).slice(0,160);}
    L.say(!err&&!!m&&!!m.start,geo+': TC-R555l16 DENOMINATOR the Puzzles home is up at its top with Start training ('+(m&&m.start&&m.start.t)+', scrolled '+(m&&m.scrolled)+')',{err,scrolled:m&&m.scrolled});
    if(!m||!m.start){await b.close();continue;}
    const onScr=(e)=>!!e&&e.x>=-0.5&&e.r<=m.vw+0.5&&e.y>=-0.5&&e.b<=Math.min(m.vh,m.tab)+0.5;
    L.say(m.scrolled===0&&onScr(m.fp)&&onScr(m.on)&&m.fp.h>=44-0.5&&m.on.h>=44-0.5,geo+': TC-R555l16a Free play and Online puzzles are wholly on the first screen with nothing scrolled, each at least 44 tall (Free play '+(m.fp?Math.round(m.fp.y)+'..'+Math.round(m.fp.b)+' h'+Math.round(m.fp.h):'missing')+', Online '+(m.on?Math.round(m.on.y)+'..'+Math.round(m.on.b)+' h'+Math.round(m.on.h):'missing')+', tab bar at '+Math.round(m.tab)+')',{fp:m.fp,on:m.on,tab:m.tab});
    L.say(!!m.fp&&!!m.on&&Math.abs(m.fp.y-m.on.y)<1&&m.fp.y>=m.start.b-0.5&&m.on.y>=m.start.b-0.5&&(m.fp.r<=m.on.x+0.5||m.on.r<=m.fp.x+0.5),geo+': TC-R555l16b they sit side by side in one row under Start training (Start ends '+Math.round(m.start.b)+')',{fp:m.fp,on:m.on,start:m.start});
    L.say(!!m.road&&m.nodes===8&&!!m.fp&&m.road.y>=Math.max(m.fp.b,m.on?m.on.b:0)-0.5,geo+': TC-R555l16c the scenic road is kept, with its 8 tier nodes, below the two ('+m.nodes+' nodes, road top '+(m.road&&Math.round(m.road.y))+')',{road:m.road,nodes:m.nodes});
    let hdr=null;try{await Z.tapBtn(b,Z.FREE,900);hdr=await b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));}catch(e){err=String(e).slice(0,160);}
    L.say(!!hdr&&/Free play/.test(hdr)&&!!(await b.board()),geo+': TC-R555l16d Free play opens the browse screen with a board (its header reads Free play)',{err});
    let d0=daily,on=false;try{await Z.states['roadmap'](b);await b.settle(400);await Z.tapBtn(b,Z.ONLINE,2200);on=await b.page.evaluate(()=>/Lichess/i.test(document.body.innerText||''));}catch(e){err=String(e).slice(0,160);}
    L.say(daily>d0&&on,geo+': TC-R555l16d Online puzzles opens the Lichess view and asks Lichess for the daily puzzle ('+(daily-d0)+' request(s))',{daily:daily-d0,on,err});
    L.say(b.errs.length===0,geo+': TC-R555l16 zero app errors',b.errs.slice(0,3));
    await b.close();}
},'340-puzzles-home-free-play-and-online-under-start');
