'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'.
// gates/regress/350-review-line-cards-one-row-on-full.js - ON THE GRAPH'S FULL SETTING REVIEW'S THREE LINE CARDS SHARE ONE ROW, EACH A 44 TAP;
// HALF KEEPS THEM STACKED; AND THE CARDS ARE LABELLED FOR THE SIDE TO MOVE, IN THE ENGINE'S ORDER. TC-R555lc1..TC-R555lc6.
// WHY [#555 B2, jobs/on-full-the-three-line-cards-share-one-row-so-the-graph-gets-58-points-2026-12-04; his q24 answer A, 7:58am EST Thu 10 Dec]:
// the cards were stacked 21 to 27 tall on every phone 360 wide and up and 700 tall and up, whatever the graph setting - at 375x761 two in view
// and the third under the button row, at 375x730 85 tall with the graph under them squeezed to 40 (32 drawn on Full, 16 on Half). On Full they
// now share one 44 row; Half (and Off) keep the stack. Card 1 is always the engine's best move for the side to move, and the cards say whose
// moves they are ("Black's best 3"); the scores still count from the side at the bottom (question 136, gate 331).
// WHAT IT READS: the bundle under test (CT_APP), the Opera game after 4.dxe5 (ply 7, Black to move) and after 4...Bxf3 (ply 8, White to move),
// engine line off, with ct_graphsize 'full' and then 'half', at kunal761, kunal730, 390 and se (320x568).
//  TC-R555lc1 DENOMINATOR at each geometry, size and ply the three cards are on screen with a first move and a score each.
//  TC-R555lc2 on Full the three share one row (one top), each at least 44 tall, all three whole on the screen above the button row.
//  TC-R555lc3 on Half they are as before: stacked (each under the last) at 360 wide and up; side by side in one 44 row under 360 (320x568).
//  TC-R555lc4 the label says whose moves: "Black's best 3" after an odd number of plies from the start position, "White's best 3" after an
//             even number - read off the game, not off the app - and it is whole on the screen.
//  TC-R555lc5 the engine's order: card 1 is the best move for the side to move - the three scores (from White's side, the board upright) run
//             best-first for the mover (rising for Black, falling for White).
//  TC-R555lc6 the board is the same on Full and on Half (his rule: the board is as big as it can be; the cards' row is not paid for by it),
//             and under the short fit (375x730, where the graph is drawn under the cards) the graph's room is 58 or more on Full.
//  TC-R555lc7 zero app errors.
// CONTROL-RECORD: 96cd4463 2026-12-10 total=78 red=23 scope=trial:0622d6838e8a how=(run at 1ad1af92) #555 B2 job 34: the tree before the change (044d2055's chess.jsx, the cards stacked on Full at 360 wide and up and 700 tall and up, no side label) - TC-R555lc2 red on Full at kunal761, kunal730 and 390 at both plies (21 or 27 tall, stacked), TC-R555lc4 red at all 16 readings (no label), TC-R555lc6 red at kunal730 (the graph's room 40); the change (trial a49d6563bbe7) 78/0
// CT_G990LC_GEOS (default kunal761,kunal730,390,se) runs some geometries only - the grading machine's job runs kunal761, kunal730 and se.
// KNOW ITS LIMIT: one game, two positions, engine line off; the open-line card (a card tapped) is gate 306's.
const L=require('../lib');const R=require('../drive/review');
const read=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const R=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return {t:+q.top.toFixed(1),b:+q.bottom.toFixed(1),l:+q.left.toFixed(1),r:+q.right.toFixed(1),h:+q.height.toFixed(1),w:+q.width.toFixed(1)};};
  const cards=[...document.querySelectorAll('[data-ct="rev-line-card"]')].map(c=>({rank:c.getAttribute('data-rank'),first:((c.querySelector('[data-ct="rev-line-first"]')||{}).innerText||'').trim(),
    score:((c.querySelector('[data-ct="rev-line-score"]')||{}).innerText||'').trim(),box:R(c)}));
  const lbl=[...document.querySelectorAll('[data-ct="rev-lines-side"]')].filter(e=>e.getBoundingClientRect().width>0);
  const eg=[...document.querySelectorAll('[data-ct="eval-graph"]')].map(R).filter(x=>x&&x.h>0);
  return {board:R(g),cards,tb:R(document.querySelector('[data-ct="rev-toolbar"]')),vw:innerWidth,vh:innerHeight,
    state:(document.querySelector('[data-ct="rev-lines"]')||{getAttribute:()=>null}).getAttribute('data-state'),
    label:lbl.map(e=>({txt:(e.innerText||'').replace(/\s+/g,' ').trim(),box:R(e),cut:e.scrollWidth>e.clientWidth+1})),graph:eg[0]||null};});
const waitReady=async(b)=>{let r=null;for(let i=0;i<40;i++){await b.page.waitForTimeout(400);r=await read(b);if(r.state==='ready'||r.state==='none')break;}return r;};
const sc=(s)=>{const m=String(s).match(/^(-?)M(\d+)$/);if(m)return m[1]?-1000+(+m[2]):1000-(+m[2]);const v=parseFloat(s);return isFinite(v)?v:NaN;};
L.run(async()=>{
  const boards={};
  for(const geo of String(process.env.CT_G990LC_GEOS||'kunal761,kunal730,390,se').split(','))for(const size of ['full','half']){
    const b=await L.launch({geo,name:'g990lc-'+geo+'-'+size,store:{ct_pool:'3',ct_graphsize:size,ct_evalgraph:'1'}});await b.open();let ok=true;
    try{await R.ensureReview(b,'opera');await R.startReview(b);}catch(e){ok=false;L.note(geo+' '+size+': review not reached: '+String(e).slice(0,120));}
    const narrow=geo==='se';
    for(const ply of [7,8]){let r=null;try{await R.goPly(b,ply);await b.settle(600);r=await waitReady(b);}catch(e){L.note(geo+' '+size+' ply '+ply+': '+String(e).slice(0,100));}
      r=r||{cards:[],label:[]};const t=geo+' '+size+' ply '+ply+': ';const cs=r.cards;
      L.say(ok&&cs.length===3&&cs.every(c=>c.box&&c.first.length>=2&&isFinite(sc(c.score))),'TC-R555lc1 DENOMINATOR '+t+'three cards with a first move and a score ('+cs.map(c=>c.rank+' '+c.first+' '+c.score).join(', ')+')');
      const inView=(c)=>!!c.box&&!!r.tb&&c.box.t>=-0.5&&c.box.b<=r.tb.t+0.5&&c.box.l>=-0.5&&c.box.r<=r.vw+0.5;
      const oneRow=cs.length===3&&cs.every(c=>Math.abs(c.box.t-cs[0].box.t)<0.6)&&cs.every(c=>c.box.h>=44);
      const stacked=cs.length===3&&cs[1].box.t>=cs[0].box.b-0.5&&cs[2].box.t>=cs[1].box.b-0.5;
      if(size==='full')L.say(oneRow&&cs.every(inView),'TC-R555lc2 '+t+'the three share one row, each 44 or more tall, all whole above the buttons ('+cs.map(c=>c.box&&(c.box.t+'..'+c.box.b+' h'+c.box.h)).join(', ')+'; buttons from '+(r.tb&&r.tb.t)+')');
      else L.say(narrow?oneRow:stacked,'TC-R555lc3 '+t+(narrow?'under 360 wide they stay side by side in one 44 row':'they stay stacked, each under the last')+' ('+cs.map(c=>c.box&&(c.box.t+'..'+c.box.b+' h'+c.box.h)).join(', ')+')');
      const want=(ply%2===1?"Black's":"White's")+' best 3';const lb=r.label[0];
      L.say(r.label.length===1&&lb.txt===want&&!lb.cut&&lb.box.l>=-0.5&&lb.box.r<=r.vw+0.5&&lb.box.b<=(r.tb?r.tb.t:r.vh)+0.5&&lb.box.t>=0,'TC-R555lc4 '+t+'the label says "'+want+'": "'+(lb&&lb.txt)+'"',r.label);
      const v=cs.map(c=>sc(c.score));const mover=ply%2===1?'b':'w';
      L.say(v.length===3&&v.every(isFinite)&&(mover==='w'?(v[0]>=v[1]&&v[1]>=v[2]):(v[0]<=v[1]&&v[1]<=v[2])),'TC-R555lc5 '+t+'card 1 is the best for '+(mover==='w'?'White':'Black')+' to move, the scores best-first ('+cs.map(c=>c.score).join(', ')+')');
      (boards[geo]=boards[geo]||{})[size]=(boards[geo][size]||[]).concat([r.board&&(r.board.w+'@'+r.board.t)]);
      if(geo==='kunal730'&&size==='full'&&ply===7)L.say(!!r.graph&&r.graph.h>=58,'TC-R555lc6 kunal730 full: under the short fit the graph under the cards has 58 or more ('+(r.graph&&r.graph.h)+')',r.graph);
    }
    L.say(b.errs.length===0,'TC-R555lc7 '+geo+' '+size+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
  for(const geo of Object.keys(boards)){const f=boards[geo].full||[],h=boards[geo].half||[];
    L.say(f.length===2&&h.length===2&&f.every(x=>x&&x===h[0])&&h.every(x=>x&&x===h[0]),'TC-R555lc6 '+geo+': the board is the same on Full and on Half ('+f.join(', ')+' / '+h.join(', ')+')');}
},'350-review-line-cards-one-row-on-full');
