'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', the pooled Stockfish path; the review's analysis is what is read, and the
// engine line is not turned on (with it on, the grade sheet covers the strip by design, so no strip tap is possible there).
// gates/regress/310-review-strip-moves-tap-44.js - A MOVE IN THE REVIEW'S STRIP IS A 44-POINT TAP, AND THE BOARD PAYS NOTHING FOR IT.
// TC-R550a..d (US-INV-01).
//
// WHY [#554 B3, audit queue #3, Kunal's pick 10:29pm ET Tue 1 Dec; jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01,
// AUD-R03 of docs/app-audit-2026-11-11]: each move in the strip draws 22 tall, and its tap area (ct-hitv, A11Y-15, Kunal's pick 12 Nov)
// was the strip's own inner height, 34, because the strip clips it. Gate 144's TC-R220f recorded that as a KNOWN LIMIT, "growing it moves
// the board". MEASURED at #554 before building (lead 7dfd160c): with the strip's padding taken to 11, the strip is 46 tall, and at ply 10
// the board's top and width did not move at kunal761, 375x679, 320x568, 375x568, 360x640 or 375x667 - the compact review's
// marginBottom:auto slack takes it. So the tap goes to 44 by growing the strip, and this gate holds the board to the sizes the tree
// before had.
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game's review in the moves view, at the six geometries above, at plies 1, 10,
// 20 and 33.
//  TC-R550a DENOMINATOR the review opened, the strip and the current move's chip were found at every sampled state.
//  TC-R550b the current move's TAP area is at least 44 tall: measured by elementFromPoint up and down from the chip's centre, so a hit
//           area clipped by the strip counts only as far as it really reaches.
//  TC-R550c the board's width is the width the tree before had at that geometry (BOARD_W, measured on 7dfd160c), and its top does not
//           move between the sampled states.
//  TC-R550d nothing on the page is pushed over the screen (gate 15's overflow rule) at any sampled state.
// KNOW ITS LIMIT: headless Chromium; the other review states (the summary, analysis mode) are gate 20's and 26's.
// CONTROL-RECORD: 062eb486 2026-12-01 total=31 red=6 scope=trial:5aa302d8b8cc how=#554 B3 AUD-R03: the tree before (lead 7dfd160c's chess.jsx, the strip padded 6) - TC-R550b red at all six geometries (tap 34, strip 36); the fix 31/0 on trial 8ee1204708ec
// CONTROL-RECORD: 062eb486 2026-12-01 total=16 red=3 scope=env:CT_G310_GEOS=kunal761,se,short375 how=#554 B3 AUD-R03: a strip padded 40 instead of 11 (trial a41c7d7c9c7e) - TC-R550c red at all three (board 318, 257, 277 against 375, 320, 341), so the board pin can see a strip that costs the board
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G310_GEOS||'kunal761,kunal,se,short375,w360,w375h667').split(',');
const BOARD_W={kunal761:375,kunal:375,se:320,short375:341,w360:360,w375h667:375};   // measured on 7dfd160c (the tree before), ply 10
const READ=()=>{const R=(x)=>Math.round(x*10)/10;const s=document.querySelector('[data-mstrip]');
  const cur=s?[...s.querySelectorAll('span[role="button"]')].find(x=>x.style.boxShadow&&x.style.boxShadow!=='none'):null;
  let tap=null;if(cur){const q=cur.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;let up=0,dn=0;
    for(let d=0;d<40;d++){const e=document.elementFromPoint(cx,cy-d);if(!(e&&(e===cur||cur.contains(e))))break;up=d;}
    for(let d=0;d<40;d++){const e=document.elementFromPoint(cx,cy+d);if(!(e&&(e===cur||cur.contains(e))))break;dn=d;}
    tap={h:up+dn+1,drawn:R(q.height)};}
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const gr=g?g.getBoundingClientRect():null;
  const root=document.getElementById('root');let bottom=0;const walk=(el,d)=>{for(const c of el.children){const st=getComputedStyle(c);if(st.position==='fixed'||st.position==='absolute')continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.max(bottom,r.bottom);if(d<4)walk(c,d+1);}};if(root)walk(root,0);
  return {strip:s?{h:R(s.getBoundingClientRect().height),inner:s.clientHeight}:null,cur:!!cur,tap,board:gr?{top:R(gr.top),w:R(gr.width)}:null,over:R(bottom-innerHeight)};};
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';
    const b=await L.launch({geo,name:'g310-'+geo,store:{ct_pool:'3'}});await b.open();
    if(geo===GEOS[0])L.note('bundle on the page: '+(await b.stamp()));
    const rows=[];let err=null;
    try{await R.ensureReview(b,'opera');await R.startReview(b);
      for(const p of [1,10,20,33]){await R.goPly(b,p);await b.settle(700);rows.push(Object.assign({st:'ply '+p},await b.page.evaluate(READ)));}
    }catch(e){err=String(e.message||e).slice(0,160);}
    L.say(!err&&rows.length===4&&rows.every(r=>r.strip&&r.cur&&r.board),T+'TC-R550a DENOMINATOR the review, its strip and the current move chip at 4 states ('+rows.length+' read)',{err,rows:rows.map(r=>r.st+(r.cur?'':' NO CHIP'))});
    const lowTap=rows.filter(r=>!(r.tap&&r.tap.h>=44));
    L.say(rows.length===4&&lowTap.length===0,T+'TC-R550b the current move\'s tap area is at least 44 tall at every state (smallest '+Math.min(...rows.map(r=>r.tap?r.tap.h:0))+', drawn '+(rows[0]&&rows[0].tap?rows[0].tap.drawn:'-')+', strip '+(rows[0]&&rows[0].strip?rows[0].strip.h:'-')+')',lowTap.map(r=>r.st+' '+JSON.stringify(r.tap)));
    const tops=[...new Set(rows.map(r=>r.board&&r.board.top))],ws=[...new Set(rows.map(r=>r.board&&r.board.w))];
    L.say(rows.length===4&&ws.length===1&&Math.abs(ws[0]-BOARD_W[geo])<0.6&&tops.length===1,T+'TC-R550c the board is '+ws.join('/')+' wide (the tree before: '+BOARD_W[geo]+') with one top ('+tops.join('/')+') across the states - the strip costs it nothing',rows.map(r=>r.st+' '+JSON.stringify(r.board)));
    const over=rows.filter(r=>r.over>0.5);
    L.say(rows.length===4&&over.length===0,T+'TC-R550d nothing is pushed over the screen at any state (largest over '+Math.max(...rows.map(r=>r.over))+')',over.map(r=>r.st+' '+r.over));
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,2));await b.close();
  }
},'310-review-strip-moves-tap-44');
