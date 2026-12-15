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
//  TC-R556rv36 [batch 17 B4, RV36; jobs/review-best-three-cards-can-show-the-same-move-twice-2026-12-15] (node, no browser): ONE CARD PER
//             FIRST MOVE. chess.jsx's own makeBestLines (read out of CT_SRC or chess.jsx) is driven by a stand-in Worker fed UCI info lines: a
//             search that stops part-way through its depth-13 update leaves Re5 (e8e5) in slot 1 from depth 12 and in slot 2 from depth 13 - his
//             screenshot's 28...Re5 -3.8, 28...Re5 -3.7, 28...Re1+ -4.0. The answer must name each first move once (here two cards: e8e5 at its
//             depth-13 score -370, then e8e1), and a clean depth-12 search with three different moves still gives all three in slot order.
//  TC-R556rv1 [batch 17 B4, RV1; jobs/review-line-cards-ellipsize-a-four-character-move-on-his-phone-2026-12-14]: side by side (Full at
//             375x761, and 320x568) every card's first move is WHOLE - rev-line-first scrollWidth <= clientWidth - and so is its score, at
//             every ply 8 to 26 of the Opera game (#556 read 'Rxd7' 30 in a 26 box at 375x761, 30 in 27 at 320x568: 'Rx...'). Its
//             DENOMINATOR line requires three cards with a move at every ply and at least one move of four or more characters in the walk
//             (Qxf3, Qb4+, Rxd7, Bxf6 on #556), so the case that was cut is the case that is read. CT_G990LC_RV_GEOS narrows it.
// CONTROL-RECORD: 96cd4463 2026-12-10 total=78 red=23 scope=trial:0622d6838e8a how=(run at 1ad1af92) #555 B2 job 34: the tree before the change (044d2055's chess.jsx, the cards stacked on Full at 360 wide and up and 700 tall and up, no side label) - TC-R555lc2 red on Full at kunal761, kunal730 and 390 at both plies (21 or 27 tall, stacked), TC-R555lc4 red at all 16 readings (no label), TC-R555lc6 red at kunal730 (the graph's room 40); the change (trial a49d6563bbe7) 78/0
// CONTROL-RECORD: 566e044c 2026-12-14 total=120 red=22 scope=trial:292011995a53 how=batch 17 B4 RV1: the #556 bundle (the tree before, rev-line-first flex 0 1 auto in a 101/102 card) - TC-R556rv1 red at kunal761 and se on Full at plies 8, 9, 14, 18-22, 24-26 (11 each: Qxf3 30/26, Rxd7 30/26, O-O-O, 30/27 at 320); the denominator lines and every other line green
// CONTROL-RECORD: 0ca1aab4 2026-12-15 total=3 red=1 scope=env:CT_G350_ONLY=rv36 how=batch 17 B4 RV36, THE SUBJECT REMOVED: run with CT_SRC = 096b4702's chess.jsx (makeBestLines keeping one line per MultiPV slot) - TC-R556rv36's stopped-search line red (e8e5 -380, e8e5 -370, e8e1 -400: the same move twice); this tree 3/0
// SELECTOR-OPENED: rev-lines-side reading=presence B6 batch 17: TC-R555lc4 needs exactly one label read through this hook with the wanted words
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
// RV36: makeBestLines out of the source, in node, under a stand-in Worker that the test feeds line by line.
function bestLinesProbe(lines){
  const fs=require('fs'),path=require('path');const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');
  const starts=[];for(let i=0;i<src.length;i++)if(/^(async\s+function|function|const|let|var)\s/.test(src[i]))starts.push(i);
  const out={};for(let s=0;s<starts.length;s++){const m=/^(?:function|const)\s+([A-Za-z_$][\w$]*)/.exec(src[starts[s]]);if(m&&(m[1]==='makeBestLines'||m[1]==='bestLinesPick'))out[m[1]]=src.slice(starts[s],s+1<starts.length?starts[s+1]:src.length).join('\n');}
  if(!out.makeBestLines)return {err:'makeBestLines not found'};
  let W=null;class Worker{constructor(){this.sent=[];W=this;}postMessage(m){this.sent.push(m);}terminate(){}}
  const mk=new Function('Worker','engDetSearch','BEST_LINES_MS',(out.bestLinesPick||'')+'\n'+out.makeBestLines+'\nreturn makeBestLines;')(Worker,()=>'go nodes 30000',1500);
  const E=mk();let got='none';E.ask('4r1k1/8/8/8/P7/8/8/6K1 b - - 0 28',(rows)=>{got=rows;});
  W.onmessage({data:'readyok'});for(const l of lines)W.onmessage({data:l});W.onmessage({data:'bestmove e8e5'});return {got,sent:W.sent};
}
L.run(async()=>{
  {const STALE=['info depth 12 seldepth 18 multipv 1 score cp -380 nodes 1 pv e8e5 a4a5','info depth 12 seldepth 18 multipv 2 score cp -400 nodes 1 pv e8e1 g1h2','info depth 12 seldepth 18 multipv 3 score cp -420 nodes 1 pv g8f7 a4a5',
      'info depth 13 seldepth 20 multipv 2 score cp -370 nodes 2 pv e8e5 a4a5','info depth 13 seldepth 20 multipv 3 score cp -400 nodes 2 pv e8e1 g1h2'];
   const CLEAN=STALE.slice(0,3);
   const a=bestLinesProbe(STALE),c=bestLinesProbe(CLEAN);
   const fm=(r)=>Array.isArray(r)?r.map(x=>x.pv[0]):r;
   L.say(!a.err&&Array.isArray(a.got)&&Array.isArray(c.got)&&a.sent.some(m=>/^position fen /.test(m)),'TC-R556rv36 PRECONDITION chess.jsx\'s makeBestLines answered both fed searches through the stand-in worker ('+JSON.stringify(fm(a.got))+'; '+JSON.stringify(fm(c.got))+')',{err:a.err});
   const f=fm(a.got)||[];
   L.say(Array.isArray(a.got)&&new Set(f).size===f.length&&f.length===2&&f[0]==='e8e5'&&a.got[0].cp===-370&&f[1]==='e8e1','TC-R556rv36 a search stopped part-way through an update (Re5 in slots 1 and 2) gives each first move once: '+JSON.stringify(a.got&&a.got.map(x=>x.pv[0]+' '+x.cp))+' (want e8e5 -370, e8e1 -400)',a.got);
   L.say(JSON.stringify(fm(c.got))===JSON.stringify(['e8e5','e8e1','g8f7']),'TC-R556rv36 a clean search with three different moves still gives all three, in slot order ('+JSON.stringify(fm(c.got))+')',c.got);}
  if(process.env.CT_G350_ONLY==='rv36'){L.note('CT_G350_ONLY=rv36: the node block alone');return;}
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
  // TC-R556rv1: the walk, plies 8..26, Full (side by side) at his phone and 320x568
  const rdW=(b)=>b.page.evaluate(()=>({state:(document.querySelector('[data-ct="rev-lines"]')||{getAttribute:()=>null}).getAttribute('data-state'),
    cards:[...document.querySelectorAll('[data-ct="rev-line-card"]')].map(c=>{const f=c.querySelector('[data-ct="rev-line-first"]'),s=c.querySelector('[data-ct="rev-line-score"]');
      return {w:+c.getBoundingClientRect().width.toFixed(1),t:f?(f.innerText||'').trim():'',sw:f?f.scrollWidth:-1,cw:f?f.clientWidth:-1,sc:s?(s.innerText||'').trim():'',ssw:s?s.scrollWidth:-1,scw:s?s.clientWidth:-1};})}));
  for(const geo of String(process.env.CT_G990LC_RV_GEOS||'kunal761,se').split(',').filter(Boolean)){
    const b=await L.launch({geo,name:'g990rv-'+geo,store:{ct_pool:'3',ct_graphsize:'full',ct_evalgraph:'1'}});await b.open();let ok=true;
    try{await R.ensureReview(b,'opera');await R.startReview(b);}catch(e){ok=false;L.note(geo+' rv walk: review not reached: '+String(e).slice(0,120));}
    let longest=0,denOk=ok;
    for(let ply=8;ply<=26;ply++){let r=null;try{await R.goPly(b,ply);await b.settle(400);for(let i=0;i<40;i++){await b.page.waitForTimeout(300);r=await rdW(b);if(r.state==='ready'||r.state==='none')break;}}catch(e){L.note(geo+' ply '+ply+': '+String(e).slice(0,100));}
      const cs=(r&&r.cards)||[];if(!(cs.length===3&&cs.every(c=>c.t.length>=2&&c.t!=='\u2026')))denOk=false;
      cs.forEach(c=>{longest=Math.max(longest,c.t.length);});
      const bad=cs.filter(c=>!(c.sw>=0&&c.sw<=c.cw+0.5&&c.ssw<=c.scw+0.5));
      L.say(cs.length===3&&bad.length===0,'TC-R556rv1 '+geo+' full ply '+ply+': every card\'s move and score are whole ('+cs.map(c=>c.t+' '+c.sw+'/'+c.cw+' '+c.sc+' '+c.ssw+'/'+c.scw+' in '+c.w).join(', ')+')',bad);
    }
    L.say(denOk&&longest>=4,'TC-R556rv1 DENOMINATOR '+geo+': three cards with a move at every ply 8..26, the longest move '+longest+' characters (four or more)');
    L.say(b.errs.length===0,'TC-R556rv1 '+geo+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
  for(const geo of Object.keys(boards)){const f=boards[geo].full||[],h=boards[geo].half||[];
    L.say(f.length===2&&h.length===2&&f.every(x=>x&&x===h[0])&&h.every(x=>x&&x===h[0]),'TC-R555lc6 '+geo+': the board is the same on Full and on Half ('+f.join(', ')+' / '+h.join(', ')+')');}
},'350-review-line-cards-one-row-on-full');
