'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; what is read is where a finger lands
// on the move strip, not the engine's numbers.
// gates/regress/325-strip-moves-take-a-44-tap.js - REVIEW'S MOVE STRIP: EVERY MOVE TAKES A 44 TAP AND THE STRIP DOES NOT GROW. TC-R555b3m..q.
//
// WHY [#555 B3; jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01, AUD-R03]: each move in the strip is drawn 22 tall in a
// 36 strip whose scroller (overflow-x auto) clips its ct-hitv ::after at the padding box, so a finger had 34 of height. #554's route (a)
// padded the strip to 44 and cost his phone the eval graph and six moves under the grade sheet, so it was not merged. Route (b), built here:
// two clear bands outside the scroller, 5 above and 5 below its padding box, forward a tap to the move in their column (chess.jsx, search
// 'THE STRIP'S MOVES TAKE A 44 TAP'). Where the fit is tight (gaps of 2 at 320x568 and 375x568) the bands stop at the neighbours' edges: 40.
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game's move screen, at kunal761 (his phone), kunal (375x679), se (320x568) and
// short375 (375x568). A REAL tap (page.mouse.click) at the top edge and at the bottom edge of the tap box asked for, on three moves not current;
// the ply is read from rev-compact's data-ply.
//  TC-R555b3m DENOMINATOR the move screen is up, the strip holds at least three whole moves, and rev-compact names the ply.
//  TC-R555b3n a tap at 0.5 inside the top and the bottom of a 44 tall box centred on a move (40 where the fit is tight) selects that move.
//  TC-R555b3o the strip has not grown: [data-mstrip] is 36 tall, the strip row 36, and the board (width, top) and the eval graph's height
//      are what they were (pinned per phone from the tree before, 50a15130 - #554's route (a) cost his phone the graph).
//  TC-R555b3p nothing a neighbour draws loses a tap: no band reaches into the box above the strip or rev-compact below it.
//  TC-R555b3q with the grade sheet open, the sheet stays over the bands (every band point under the sheet hit-tests to the sheet).
// KNOW ITS LIMIT: headless Chromium (a mouse click, not a touch: the bands take a click like any element); normal text size; Opera Game.
// ON THE REAL TREE: 25 pass, 0 fail on trial 55b2bed8d8dd (a1336fb0's tree + this change), 8 Dec 2026. Tap box of 3.d4 at kunal761 by a hit
// test down its centre: 34.5 before (547.5-581.5), 44.5 after (542.5-586.5); the move itself 554-576.
// CONTROL-RECORD: 82171a14 2026-12-08 total=25 red=4 scope=trial:6d055e6fa0f0 how=#555 B3, the tree before (no bands; the scroller clips each move's ct-hitv at 34): TC-R555b3n red at all four phones (each edge tap left the ply at 6); b3m, b3o (36, 36, the pinned board and graph), b3p and b3q green [cited at 82171a14, the first commit carrying the gate under its number; run at 50a15130, the head before the gate was committed; its L.say lines are identical at every commit of its history (log --follow), #555 B2 batch 16]
// CONTROL-RECORD: 771f29d8 2026-12-10 total=25 red=1 scope=trial:425964f38c18 how= #555 B2, the one board height re-key (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): THE TREE BEFORE (a33b4ddf's chess.jsx) - TC-R555b3o red at kunal761 (the board at 118 and the graph 25 tall in the band, against 225.5 and 59.5); on trial 430548cddc07 (the re-keyed tree) green
const L=require('../lib');const RV=require('../drive/review');
const GEOS=(process.env.CT_G9XXS_GEOS||'kunal761,kunal,se,short375').split(',');
const WANT={kunal761:44,kunal:44,se:40,short375:40};
/* the tree before (50a15130, trial 6d055e6fa0f0): the board (x, top, width) and the strip, per phone at the move screen */
// RE-PINNED [#555 B2, jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his pick docs/run-answers
// build__1796689671409-q18-answer]: at 375x761 the board is at the one height (225.5 read) and the eval graph is drawn under the top row in the
// room that puts it there (59.5 tall, the strip 6 under it); the strip sits on top of the top player bar. The other columns are unchanged.
const PIN={kunal761:{bx:-0.02,bt:225.5,bw:375.03,gh:59.5},kunal:{bx:-0.02,bt:64,bw:375.03,gh:46},se:{bx:0,bt:58,bw:320,gh:0},short375:{bx:16.98,bt:58,bw:341.03,gh:0}};
const read=(b)=>b.page.evaluate(()=>{const R=(e)=>{const q=e.getBoundingClientRect();return {l:+q.left.toFixed(1),t:+q.top.toFixed(1),r:+q.right.toFixed(1),b:+q.bottom.toFixed(1),h:+q.height.toFixed(1)};};
  const row=document.querySelector('[data-ct="strip-row"]');const sc=row&&row.querySelector('[data-mstrip]');const rc=document.querySelector('[data-ct="rev-compact"]');
  if(!row||!sc||!rc)return null;const sr=sc.getBoundingClientRect();
  const all=[...sc.querySelectorAll('span[role="button"]')];
  const chips=all.map((e,i)=>({i,ply:i+1,cur:getComputedStyle(e).boxShadow!=='none',...R(e)})).filter(c=>c.l>=sr.left+12&&c.r<=sr.right-12);
  const grids=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).filter(r=>r.width>100).sort((a,c)=>c.width-a.width);
  const bands=[...document.querySelectorAll('[data-ct^="strip-tapband-"]')].map(R);
  const prev=row.previousElementSibling,next=row.nextElementSibling;
  const eg=[...document.querySelectorAll('[data-ct="eval-graph"]')].find(e=>e.getBoundingClientRect().height>0);
  return {gh:eg?+eg.getBoundingClientRect().height.toFixed(1):0,ply:+rc.getAttribute('data-ply'),row:R(row),sc:R(sc),chips,board:grids[0]?{x:+grids[0].left.toFixed(2),t:+grids[0].top.toFixed(2),w:+grids[0].width.toFixed(2)}:null,bands,prev:prev?R(prev):null,next:next?R(next):null};});
L.run(async()=>{
  for(const gn of GEOS){const want=WANT[gn]||44;const T=gn+': ';
    const b=await L.launch({geo:gn,name:'g325s-'+gn,store:{ct_pool:'3'}});await b.open();
    if(gn===GEOS[0])L.note('bundle on the page: '+(await b.stamp()));
    let m=null,err=null;try{await RV.importPgn(b,RV.PGN_OPERA,180000);await RV.startReview(b);await RV.goPly(b,6);await b.settle(900);m=await read(b);}catch(e){err=String(e.message||e).slice(0,160);}
    L.say(!err&&!!m&&m.chips.length>=3&&m.ply===6,T+'TC-R555b3m DENOMINATOR the move screen at ply '+(m&&m.ply)+', '+(m?m.chips.length:0)+' whole moves in the strip',err||(m&&{ply:m.ply,n:m.chips.length}));
    if(!m){await b.close();continue;}
    /* three taps, each on a move not current: top edge, bottom edge, top edge */
    const res=[];for(const [k,edge] of [[0,'top'],[1,'bottom'],[2,'top']]){const s=await read(b);const cand=s.chips.filter(c=>!c.cur&&c.ply!==s.ply);const c=cand[Math.min(k*2,cand.length-1)];if(!c){res.push({edge,miss:'no move'});continue;}
      const cy=(c.t+c.b)/2,cx=(c.l+c.r)/2;const y=edge==='top'?cy-want/2+0.5:cy+want/2-0.5;
      await b.page.mouse.click(cx,y);await b.settle(800);const a=await read(b);res.push({edge,san:'ply '+c.ply,x:+cx.toFixed(1),y:+y.toFixed(1),chip:[c.t,c.b],was:s.ply,now:a.ply,ok:a.ply===c.ply});}
    L.say(res.length===3&&res.every(x=>x.ok),T+'TC-R555b3n a tap at 0.5 inside the '+want+' tall box centred on a move selects it: '+res.map(x=>x.edge+' of '+x.san+' -> ply '+x.now+(x.ok?'':' (NOT IT)')).join('; '),res);
    const z=await read(b);const P=PIN[gn]||{};
    const graphOk=P.gh==null||Math.abs(z.gh-P.gh)<0.5;
    const boardOk=graphOk&&!!z.board&&(P.bw==null||Math.abs(z.board.w-P.bw)<0.5)&&(P.bt==null||Math.abs(z.board.t-P.bt)<0.5)&&(P.bx==null||Math.abs(z.board.x-P.bx)<0.5);
    L.say(Math.abs(z.sc.h-36)<0.5&&Math.abs(z.row.h-36)<0.5&&boardOk,T+'TC-R555b3o the strip has not grown (scroller '+z.sc.h+', row '+z.row.h+', both 36) and the board and the eval graph are where they were (board '+JSON.stringify(z.board)+', graph '+z.gh+' tall, against '+JSON.stringify(P)+')',{sc:z.sc,row:z.row,board:z.board,gh:z.gh});
    const into=z.bands.filter(q=>(z.prev&&q.t<z.prev.b-0.5&&q.b>z.prev.t)||(z.next&&q.b>z.next.t+0.5&&q.t<z.next.b));
    L.say(into.length===0,T+'TC-R555b3p '+z.bands.length+' bands, none reaching into the box above the strip (ends '+(z.prev&&z.prev.b)+') or rev-compact below it (starts '+(z.next&&z.next.t)+'): bands '+z.bands.map(q=>q.t+'-'+q.b).join(', '),{bands:z.bands,prev:z.prev,next:z.next});
    /* the grade sheet over the bands */
    let q=null;try{await RV.gradeSheet(b,true);await b.settle(500);q=await b.page.evaluate(()=>{const sh=document.querySelector('[data-ct="rev-grade-sheet"]');if(!sh)return null;const s=sh.getBoundingClientRect();let n=0,bad=0;
      for(const bd of document.querySelectorAll('[data-ct^="strip-tapband-"]')){const r=bd.getBoundingClientRect();for(let x=r.left+2;x<r.right;x+=8)for(let y=r.top+0.5;y<r.bottom;y+=1){if(x<s.left||x>s.right||y<s.top||y>s.bottom)continue;n++;const h=document.elementFromPoint(x,y);if(!(h&&sh.contains(h)))bad++;}}return {n,bad,sheet:[+s.top.toFixed(1),+s.bottom.toFixed(1)]};});}catch(e){q={err:String(e.message||e).slice(0,120)};}
    L.say(!!q&&!q.err&&q.bad===0,T+'TC-R555b3q with the grade sheet open, '+(q&&q.n)+' band points lie under it and '+(q&&q.bad)+' of them hit-test to anything but the sheet',q);
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}
},'325-strip-moves-take-a-44-tap');
