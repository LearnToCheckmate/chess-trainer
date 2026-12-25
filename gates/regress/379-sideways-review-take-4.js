'use strict';
// gates/regress/379-sideways-review-take-4.js - SIDEWAYS REVIEW AS DRAWN IN TAKE 4: the sentence in a light bubble whose tail is at the move's
// square, Back / More / the menu on a top row of their own, both player bars 44, the three best moves, a taller graph, the buttons at the foot.
// TC-RV42a..v.
//
// WHY [#557 batch 18 B2; jobs/sideways-review-take-4-the-bubble-its-own-top-row-equal-bars-the-best-three-and-the-buttons-at-the-foot-2026-12-20,
// his pick on picture 4d 'Sideways Review, take 4' ('Yes, take 4', Sat 19 Dec)]: sideways Review read, top to bottom, the top player's bar
// holding Back and More (the menu a page-level button beside it), the step row, the move, a 'next best' comparison line and two lines of the
// sentence, the graph, the moves and the bottom bar (50 tall). Take 4: Back, the title, More and the menu are the column's top row; the player's
// name is the next row; both bars 44; under them the move, the three best moves (as upright, 'White's best 3'), a taller graph and the moves;
// the one button row at the foot under the bottom bar; the sentence opens in a light bubble pointing at the move's square, with an x.
// THE ENGINE BRANCH: every launch passes ct_pool '3' (the pooled Stockfish path); the three best moves come from the line-card engine, waited for.
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game imported through the paste box, at 761x375, 667x375, 568x320 and 730x375 with
// the 51,31 insets, and upright at kunal761 (his phone) for (k). Controls are found by their NAMES (aria-label) and the bubble by its light
// background and its text, never only by a hook this build added (#432); rev-move-line, rev-line-card, rev-line-first, rev-line-score,
// pbar-top, pbar-bottom, strip-row and eval-graph are hooks from before this build.
//  a  the top row (at 568x320 too since #557 B4, his Desk 232 B - it was in the top player's bar there): Back, More and 'Menu and settings' 44x44, level, in the top 52px of the right-hand column, and 'Game review' between them,
//     whole (not cut), and neither Back nor More inside the top player's bar
//  b  both player bars 44 tall (within 0.5)
//  c  the rows in order, top to bottom: the top row, the top bar, the move line, the three best moves, the graph (where drawn), the moves (not
//     at 568x320, where they share the graph's slot - p), the
//     bottom bar, the button row (First, Previous, Next and Last move)
//  d  the button row is at the foot: under the bottom bar, on screen, the element under each button's centre is that button, and nothing of
//     the column is drawn under it
//  e  the three best moves: three cards in one row, three DIFFERENT first moves, none cut (move and score each whole), labelled for the side
//  f  the bubble at 6...Nf6: light, in the right-hand column (clear of the board), holding the move and a sentence; its tail's tip is inside the
//     f6 square's row, between the board's right edge and the bubble (the tip read as the leftmost point of the tail's painted shapes)
//  g  a rank-1 move (12.O-O-O, c1) and a rank-8 move (16.Qb8+, b8) stand lower and higher than the bubble. RE-KEYED [batch 18 B4, Thu 24 Dec 2026: the finished screens laid beside
//     his picture H2]: the tail is one short point at the bubble's own nearer end, by the rule of Puzzles' bubble (mvTailTop), and nothing of it is drawn past the bubble; it was asked
//     for inside the square's row, where a thin line ran to it (a square beside the bubble still has the tip in its row: f, and i where the row is beside it)
//  t  the same at 17.Rd8#, the picture's own move: the tail at the bubble's top end, no line beside Back
//  h  (#557 B4, his Desk 231 A: was 'closed until asked') it is up on landing on a move; the x closes it, a tap on the move in the move line
//     opens it again, and the next move has it up (g is read after stepping). Where it may lie and what it never covers: n and o
//  i  a tap on best move 1 puts that line's sentence in the bubble, its tail at that move's square
//  j  the board where it was before (pinned per geometry, measured on the tree before: 4f83af987f8b) and the graph taller than its 46 there
//     at 761x375 and 667x375, and at least 34 elsewhere (568x320: LY2's floor, his Desk 192 B)
//  k  upright (kunal761) nothing moved: the board, the bottom bar, the three cards and the button row where they were (pinned, same tree)
//  l  zero app errors
// #557 B4 (the rest of RV42: his Desk 231 A and call 3, docs/run-answers-2 v63/v65; his Desk 232 B and call 4, v66) - extended here rather than a
// new gate (407 was offered), so the job's one pairs file grades the whole of it:
//  m  the x hides the bubble until the next move: up on 7.Qb3, closed by its x and still closed 1.2s later, up on the next move, and up again
//     back on 7.Qb3
//  n  with it up (6...Nf6, 7.Qb3, 12.O-O-O, 5.Qxf3) it ends at the three cards (it covers them, as he said) and the graph, the moves, the bottom
//     bar and all four step buttons take their taps (the B2 seat's finding: opening on every move covered the step row)
//  o  [RE-KEYED 24 Dec 2026, B46: the second reader's finding 18, by his rule on questions 214 and 231 that a bubble HE opens may grow over the top row] opened by itself at a move it stands under the top
//     row (3 under it); a sentence that does not fit down to the cards scrolls inside, with a fade at its foot. Opened by HIM (its x, then a tap on the move) it grows UP over the top row, ending at the
//     cards, and only at the column's top does it scroll: at 568x320 the long 5.Qxf3 sentence is over the top row then, and its x gives Back its tap back. It grew over the row by itself before: at
//     667x375 Back, More and the menu were under it on 12 of the 33 moves
//  u  at all 33 moves of the game, stepped through with the bubble opening by itself: Back, More and the menu take their taps, and
//  v  no move in its sentence is cut over two lines, nor parted from its number (finding 7: a line ended on '11.' and the queen, and the next began 'xb4')
//  p  568x320: the top row is its own (a); one slot under the three cards holds the graph, with a 44 switch IN it (no row of its own); the
//     switch shows the moves there instead with the board and the bottom bar unmoved, the choice survives a reload, and the switch puts the graph
//     back. Elsewhere the graph and the moves are both drawn and there is no switch
//  q  568x320: at 16.Qb8+ the move line is one line, so the foot stays on the screen (it wrapped to 57 and pushed the foot 19 off)
//  r  after 14...Qe6 (Bxd7+ +8.2 is a five-letter move with a four-letter score) the three cards are whole at full size, the move 12.5 and the score 12 [RE-KEYED batch 18 WB6, B5, 24 Dec 2026: nothing
//     on a screen is under 12 points]: in a column under 300 (667x375, 568x320) the score stands under its move, and in a wider one it does where one line does not hold the two. Until then the text shrank
//     to fit, to 9 or 10 points in a 250 column, 11.9 at 761x375 and 9.9 at 730x375 with the insets
//  s  (#557, the lead; found by LY29's pictures, where the cards stayed '...' in three of three sideways captures) at the start position, straight
//     from the summary's Start review and before any step, the three best moves fill (every read above steps to a move first, which asks again)
// NOT COVERED: real touch, iOS Safari, the painted bubble's shadow, Drill analysis sideways (it shares the rows; its Back goes to the card),
// tablets and laptops (not landRev), his look on his phone.
// CONTROLS: gates/pairs/jobs/sideways-review-take-4-the-bubble-its-own-top-row-equal-bars-the-best-three-and-the-buttons-at-the-foot-2026-12-20.json (run-pairs CHECKED at 761a93b4, real trial 540d36bb2638 51/0).
// CONTROL-RECORD: e11f8a1e 2026-12-21 total=52 red=42 scope=trial:4f83af987f8b how=#557 RV42 B2, THE TREE BEFORE (78f58995's chess.jsx), re-run on the gate as of e11f8a1e (h asks closed-until-asked, a reads the short form under 340): TC-RV42a-i red at all four sideways geometries (Back and More in the top bar, no title row, bottom bar 50, the step row under the top bar, no best three, no bubble), TC-RV42j red at 761x375 and 667x375 (graph 46); TC-RV42k and l green (upright unchanged); this tree 52/0 (trial 94c93ca3b8af)
// CONTROL-RECORD: 761a93b4 2026-12-21 total=51 red=16 scope=trial:aaef77686203 how=#557 RV42 B2 pairs break 557-rv42-tail-not-at-the-square (the tail at the board's middle row): TC-RV42f, both g and i red at all four sideways geometries
// CONTROL-RECORD: 761a93b4 2026-12-21 total=51 red=8 scope=trial:9bb9f979c50c how=#557 RV42 B2 pairs break 557-rv42-buttons-not-at-the-foot (the step row back under the top bar): TC-RV42c and d red at all four sideways geometries
// CONTROL-RECORD: 761a93b4 2026-12-21 total=51 red=8 scope=trial:e2e1c9ae7429 how=#557 RV42 B2 pairs break 557-rv42-best-three-not-asked-sideways (RV40 undone): TC-RV42e and i red at all four sideways geometries
// CONTROL-RECORD: 5d68ce0c 2026-12-21 total=76 red=43 scope=trial:a158e4ef072b how=#557 RV42 B4, THE TREE BEFORE (dbe7adaa's chess.jsx, B2's take 4 with the bubble opened on a tap) on the gate as of 5d68ce0c: TC-RV42h, m, n, o red at all four sideways geometries (not up on landing); f, g, i red there too (no bubble on landing, and the tail is read as the new svg's painted point, which the old 9-wide border triangle is not - a reading change as well as a behaviour one); r red at all four (Bxd7+ +8.2 CUT at 12.5, at 761x375 too); at 568x320 a and c (Back and More in the top bar), p (no slot, no switch) and q (the move line 57 tall); kunal761 green; this tree 76/0 (trial 2e1b17bb8570)
// CONTROL-RECORD: 5f459196 2026-12-23 total=41 red=2 scope=trial:350dcec18c3b how=#557 the lead, THE TREE BEFORE (5f459196's chess.jsx, landRev not listed by the effect that asks for the cards), CT_G379_GEOS=w761h375,w568h320: TC-RV42s red at both (pending, '...' in all three cards), every other line green
// NOT RUN YET since batch 18 B4's re-key of 24 Dec 2026 (g and i by the bubble's own edge, t new): the gate, and the break 557-rv42-the-tail-runs-on-to-the-square of the same proof file. Seen
// painted at 812x375 at 6...Nf6, 12.O-O-O, 16.Qb8+ and 17.Rd8# (tail 18 tall, 10 inside the bubble's top or 10 inside its foot, nothing past it).
const L=require('../lib');const R=require('../drive/review');R.shareAnalysis&&R.shareAnalysis();
const GEOS=(process.env.CT_G379_GEOS||'w761h375,w667h375,w568h320,w730h375i,kunal761').split(',');
const BOARD0={w761h375:{x:3,y:0,w:374.95},w667h375:{x:3,y:0,w:374.95},w730h375i:{x:3,y:0,w:374.95},w568h320:{x:3,y:0,w:320 /* WB6 (batch 18, B5): was 276 */},kunal761:{x:-0.02,y:225.5,w:375.03}};
const UP0={pbarBottom:{t:603,h:46},cards:655,row1:703};   // kunal761 on the tree before (4f83af987f8b)
const READ=()=>{const r1=v=>Math.round(v*100)/100;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();if(q.width<1&&q.height<1)return null;return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const sq=g?[...g.children].slice(0,64).map(R):null;
  const vis=e=>{if(!e)return false;const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none';};
  const byName=n=>[...document.querySelectorAll('button')].filter(e=>e.getAttribute('aria-label')===n&&vis(e));
  const top1=n=>{const a=byName(n).sort((x,y)=>x.getBoundingClientRect().top-y.getBoundingClientRect().top);return a[0]||null;};
  const hit=e=>{if(!e)return false;const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
  const q=k=>document.querySelector('[data-ct="'+k+'"]');
  const back=top1('Back'),more=top1('More'),menu=top1('Menu and settings');
  const title=[...document.querySelectorAll('div')].find(e=>(innerHeight<340&&innerWidth>innerHeight?/^Review$/:/^Game review$/).test((e.innerText||'').trim())&&vis(e)&&e.children.length===0)||null;   /* RE-KEYED batch 18 WB6 (B5): at 568x320 the board takes the whole height, the column is 206 and its title is 'Review' with the move count under it */
  const count=[...document.querySelectorAll('[data-ct="rev-count"]')].filter(vis)[0]||null,lines=[...document.querySelectorAll('[data-ct="rev-lines"]')].filter(vis)[0]||null;
  const pt=q('pbar-top'),pb=q('pbar-bottom');
  const steps=['First move','Previous move','Next move','Last move'].map(n=>{const e=byName(n).sort((x,y)=>y.getBoundingClientRect().top-x.getBoundingClientRect().top)[0]||null;return {n,box:R(e),hit:hit(e)};});
  const cards=[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(vis).map(c=>{const f=c.querySelector('[data-ct="rev-line-first"]'),s=c.querySelector('[data-ct="rev-line-score"]');
    return {box:R(c),first:f?(f.innerText||'').trim():'',score:s?(s.innerText||'').trim():'',cut:[f,s].filter(Boolean).some(e=>e.scrollWidth>e.clientWidth+1)};});
  const label=[...document.querySelectorAll('[data-ct="rev-lines-side"]')].filter(vis).map(e=>(e.innerText||'').replace(/\s+/g,' ').trim())[0]||'';
  const graph=[...document.querySelectorAll('[data-ct="eval-graph"]')].filter(vis).map(R).sort((a,c)=>c.h-a.h)[0]||null;
  const strip=R(q('strip-row')),ml=q('rev-move-line');
  // the bubble: a light (245,243,238) box, absolutely placed, with text, and its tail (a zero-width child drawn by its right border in the same colour)
  const bub=[...document.querySelectorAll('div')].filter(e=>vis(e)&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&getComputedStyle(e).position==='absolute'&&(e.innerText||'').trim().length>10)
    .sort((a,c)=>c.getBoundingClientRect().height-a.getBoundingClientRect().height)[0]||null;
  // the tail (#557 B4, Desk 231 A: an svg since the bubble sits under the top row): its painted shapes in the bubble's colour; the TIP is their
  // leftmost painted point, read through the shapes' screen transforms (not from any attribute the app writes about the square)
  let tail=null;if(bub){let best=null;bub.querySelectorAll('svg polygon').forEach(pg=>{if(getComputedStyle(pg).fill!=='rgb(245, 243, 238)')return;const M=pg.getScreenCTM();if(!M)return;const P=pg.points;for(let i=0;i<P.numberOfItems;i++){const pt=P.getItem(i);const x=M.a*pt.x+M.c*pt.y+M.e,y=M.b*pt.x+M.d*pt.y+M.f;if(!best||x<best.x)best={x,y};}});
    if(best){const tl=document.elementFromPoint(best.x+2,best.y);const ss=[...bub.querySelectorAll('svg *')].filter(e=>/^(polygon|rect|path|line|polyline)$/i.test(e.tagName)&&(getComputedStyle(e).fill==='rgb(245, 243, 238)'||getComputedStyle(e).stroke==='rgb(245, 243, 238)')).map(e=>e.getBoundingClientRect());
      tail={x:r1(best.x),y:r1(best.y),t:r1(Math.min(...ss.map(q=>q.top))),b:r1(Math.max(...ss.map(q=>q.bottom))) /* everything painted of it */,painted:!!tl&&!!tl.closest&&!!tl.closest('svg')&&bub.contains(tl)};}}
  const colBelow=(()=>{const c=document.querySelector('.ctside');if(!c||!pb)return null;const lim=Math.max(...steps.map(s=>s.box?s.box.b:0));let n=0;c.querySelectorAll('*').forEach(e=>{if(!vis(e))return;const q2=e.getBoundingClientRect();if(q2.top>=lim+0.5&&q2.height>0)n++;});return n;})();
  return {vw:innerWidth,vh:innerHeight,board:R(g),sq,back:R(back),more:R(more),menu:R(menu),backInBar:!!(back&&pt&&pt.contains(back)),moreInBar:!!(more&&pt&&pt.contains(more)),menuInBar:!!(menu&&pt&&pt.contains(menu)),
    title:title?{box:R(title),cut:title.scrollWidth>title.clientWidth+1}:null,count:count?{box:R(count),t:(count.innerText||'').trim(),cut:count.scrollWidth>count.clientWidth+1}:null,linesName:lines?lines.getAttribute('aria-label'):null,pt:R(pt),pb:R(pb),steps,cards,label,graph,strip,ml:R(ml),
    bub:R(bub),bubTxt:bub?(bub.innerText||'').replace(/\s+/g,' ').replace(/[\u2654\u265a]/g,'K').replace(/[\u2655\u265b]/g,'Q').replace(/[\u2656\u265c]/g,'R').replace(/[\u2657\u265d]/g,'B').replace(/[\u2658\u265e]/g,'N').trim():'',tail,colBelow,row1:R(q('rev-row1')),cardsTop:(cards[0]&&cards[0].box)?cards[0].box.t:null,
    // #557 B4 (his Desk 231 A, call 3, Desk 232 B, call 4): what the bubble covers, its sentence's scroller, the 568x320 slot's switch, the cards' text size
    linesW:(()=>{const e=[...document.querySelectorAll('[data-ct="rev-lines"]')].filter(vis)[0];return e?r1(e.getBoundingClientRect().width):null;})(),cardsB:(cards.length?Math.max(...cards.map(c=>c.box.b)):null),cardFs:[...document.querySelectorAll('[data-ct="rev-line-first"]')].filter(vis).map(e=>parseFloat(getComputedStyle(e).fontSize)),scoreFs:[...document.querySelectorAll('[data-ct="rev-line-score"]')].filter(vis).map(e=>parseFloat(getComputedStyle(e).fontSize)),
    under:[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(vis).every(c=>{const f=c.querySelector('[data-ct="rev-line-first"]'),s=c.querySelector('[data-ct="rev-line-score"]');return !!f&&!!s&&s.getBoundingClientRect().top>=f.getBoundingClientRect().bottom-1;}),
    gHit:(()=>{const e=[...document.querySelectorAll('[data-ct="eval-graph"]')].filter(vis)[0];return e?hit(e):null;})(),sHit:(()=>{const e=q('strip-row');return vis(e)?hit(e):null;})(),
    pbHit:hit(pb),backHit:hit(back),moreHit:hit(more),menuHit:hit(menu),
    bubTx:(()=>{if(!bub)return null;const t=[...bub.querySelectorAll('div')].find(e=>getComputedStyle(e).overflowY==='auto');return t?{sh:t.scrollHeight,ch:t.clientHeight,fade:[...bub.querySelectorAll('div')].some(e=>/linear-gradient/.test(getComputedStyle(e).backgroundImage)&&vis(e))}:null;})(),
    sw:(()=>{const e=byName('Show the moves')[0]||byName('Show the graph')[0]||null;return e?{name:e.getAttribute('aria-label'),box:R(e),hit:hit(e)}:null;})()};};
// (u, v) one move of the walk: the three buttons of the top row, and the moves of the sentence that stand on two lines (a word with a square in it, the piece's picture among its letters)
const WALK=()=>{const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';},bub=[...document.querySelectorAll('div')].filter(e=>vis(e)&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&getComputedStyle(e).position==='absolute'&&(e.innerText||'').trim().length>10).sort((a,c)=>c.getBoundingClientRect().height-a.getBoundingClientRect().height)[0];if(!bub)return null;
  const T=[...bub.querySelectorAll('div')].find(e=>getComputedStyle(e).overflowY==='auto'),split=[];let tk='',ys=[];const end=()=>{if(/[a-h][1-8]|O-O/.test(tk)&&ys.length&&Math.max(...ys)-Math.min(...ys)>8)split.push(tk);tk='';ys=[];};
  if(T){const w=document.createTreeWalker(T,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const g=n.parentElement.closest('[role="img"]');for(let i=0;i<n.length;i++){if(/\s/.test(n.data[i])){end();continue;}tk+=n.data[i];let r;if(g)r=g.getBoundingClientRect();else{const q=document.createRange();q.setStart(n,i);q.setEnd(n,i+1);r=q.getClientRects()[0];}if(r&&r.height>0)ys.push((r.top+r.bottom)/2);}}end();}
  const hit=nm=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getAttribute('aria-label')===nm&&vis(x)).sort((x,y)=>x.getBoundingClientRect().top-y.getBoundingClientRect().top)[0];if(!e)return null;const q=e.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
  return {split,under:['Back','More','Menu and settings'].filter(n=>hit(n)!==true),moves:((T&&T.innerText||'').match(/[a-h][1-8]|O-O/g)||[]).length,scroll:T?T.scrollHeight>T.clientHeight+1:null};};
const waitReady=async b=>{let st=null;for(let i=0;i<50;i++){await b.page.waitForTimeout(400);st=await b.page.evaluate(()=>(document.querySelector('[data-ct="rev-lines"]')||{getAttribute:()=>null}).getAttribute('data-state'));if(st==='ready')break;}return st;};
const SQI=(name)=>{const f='abcdefgh'.indexOf(name[0]),rk=+name[1];return (8-rk)*8+f;};   // the board is not flipped here (White at the bottom)
const tipIn=(m,name)=>{if(!m||!m.tail||!m.sq||!m.board)return false;const s=m.sq[SQI(name)];if(!s)return false;return m.tail.y>=s.t-0.5&&m.tail.y<=s.b+0.5&&m.tail.x>=m.board.r-0.5&&!!m.bub&&m.tail.x<=m.bub.l+0.5;};
/* one short point on the bubble's own edge: nothing of it past the bubble's top or foot, its tip in the square's row where that row's centre is beside the bubble (clear of its rounded corners), else at the
   bubble's nearer end */
const tailOk=(m,name)=>{if(!m||!m.tail||!m.sq||!m.board||!m.bub)return false;const s=m.sq[SQI(name)];if(!s)return false;const t=m.tail,u=m.bub,c=(s.t+s.b)/2;
  if(!(t.x>=m.board.r-0.5&&t.x<=u.l+0.5&&u.l-t.x<=14&&t.t>=u.t+4&&t.b<=u.b-4&&t.b-t.t<=22))return false;
  return c<u.t+19?t.y<=u.t+26:c>u.b-19?t.y>=u.b-26:tipIn(m,name);};
const TS=m=>m&&m.tail?('tip '+m.tail.x+','+m.tail.y+' of a tail '+m.tail.t+'..'+m.tail.b+(m.bub?', the bubble '+m.bub.t+'..'+m.bub.b:'')):'no tail';
const SQS=(m,n)=>{const s=m&&m.sq&&m.sq[SQI(n)];return s?(n+' rows '+s.t+'..'+s.b):n+' not read';};
L.run(async()=>{
  for(const geo of GEOS){const P=geo+' ';const up=geo==='kunal761';
    const b=await L.launch(L.geoOpts({geo,name:'379-'+geo,store:{ct_pool:'3',ct_bril_reset_v1:'1'}}));await b.open();
    let m0=null,m=null,mc=null,mo=null,m23=null,m31=null,m33=null,ml=null,err=null;
    let sd=null,ms=null;
    try{await R.ensureReview(b,'opera');await R.startReview(b);
      if(!up){sd=await waitReady(b);await b.settle(400);ms=await b.page.evaluate(READ);}   /* (s): the start position, straight from the summary, before any step */
      await R.goPly(b,12);await b.settle(800);await waitReady(b);await b.settle(500);m0=await b.page.evaluate(READ);
      const say=b.page.locator('[data-ct="rev-move-line"] [role="button"][aria-label^="Why "]');const cl=b.page.locator('button[aria-label="Hide the sentence"]');
      m=m0;   /* #557 B4 (Desk 231 A): the bubble is up on landing */
      if(!up){
        if(await cl.count()){await cl.first().click();await b.settle(500);}mc=await b.page.evaluate(READ);
        if(await say.count()){await say.first().click();await b.settle(500);}mo=await b.page.evaluate(READ);
        await R.goPly(b,23);await b.settle(700);m23=await b.page.evaluate(READ);
        await R.goPly(b,31);await b.settle(700);m31=await b.page.evaluate(READ);
        await R.goPly(b,33);await b.settle(700);m33=await b.page.evaluate(READ);
        await R.goPly(b,12);await b.settle(700);await waitReady(b);
        if(await cl.count()){await cl.first().click();await b.settle(400);}   /* the bubble lies over the three cards (as drawn); closed, they take the tap */
        await b.page.locator('[data-ct="rev-line-card"]').first().click();await b.settle(900);ml=await b.page.evaluate(READ);}
    }catch(e){err=String(e).slice(0,220);L.note(P+'drive: '+err);}
    /* #557 B4: the bubble on every move, its x until the next move, where it lies, its growing over the top row; the 568x320 slot; the cards' text */
    let n1=null,n2=null,n3=null,n4=null,n9=null,n9h=null,n9c=null,n28=null,wk=[],s0=null,s1=null,s2=null,s3=null;
    if(!up){try{
      const cl=b.page.locator('button[aria-label="Hide the sentence"]');const step=async t=>{await b.page.locator('button[title="'+t+'"]:visible').last().click();await b.settle(900);};
      await R.goPly(b,13);await b.settle(700);n1=await b.page.evaluate(READ);
      if(await cl.count()){await cl.first().click();}await b.settle(1200);n2=await b.page.evaluate(READ);
      await step('Next move');n3=await b.page.evaluate(READ);await step('Previous move');n4=await b.page.evaluate(READ);
      await R.goPly(b,9);await b.settle(900);n9=await b.page.evaluate(READ);if(await cl.count()){await cl.first().click();await b.settle(500);}
      {const say=b.page.locator('[data-ct="rev-move-line"] [role="button"][aria-label^="Why "]');if(await say.count()){await say.first().click();await b.settle(600);}n9h=await b.page.evaluate(READ);if(await cl.count()){await cl.first().click();await b.settle(500);}}n9c=await b.page.evaluate(READ);
      await b.page.locator('button[title="First move"]:visible').last().click();await b.settle(300);for(let k=1;k<=33;k++){await b.page.locator('button[title="Next move"]:visible').last().click();await b.settle(110);const x=await b.page.evaluate(WALK);if(x)wk.push({k,...x});}
      await R.goPly(b,28);await waitReady(b);await b.settle(600);n28=await b.page.evaluate(READ);
      s0=n28;const sw=b.page.locator('button[aria-label="Show the moves"]:visible');
      if(await sw.count()){await sw.first().click();await b.settle(600);s1=await b.page.evaluate(READ);
        await b.page.reload({waitUntil:'domcontentloaded'});await b.settle(1500);await R.ensureReview(b,'opera');await R.startReview(b);await b.settle(800);s2=await b.page.evaluate(READ);
        const sg=b.page.locator('button[aria-label="Show the graph"]:visible');if(await sg.count()){await sg.first().click();await b.settle(600);}s3=await b.page.evaluate(READ);}
    }catch(e){L.note(P+'drive (m..t): '+String(e).slice(0,220));}}
    const B0=BOARD0[geo];const bOk=!!m&&!!m.board&&!!B0&&Math.abs(m.board.l-B0.x)<=0.5&&Math.abs(m.board.t-B0.y)<=0.5&&Math.abs(m.board.w-B0.w)<=0.5;
    if(up){
      L.say(bOk,P+'TC-RV42k upright the board is where it was ('+JSON.stringify(B0)+'): '+JSON.stringify(m&&m.board),m&&m.board);
      L.say(!!m&&!!m.pb&&Math.abs(m.pb.t-UP0.pbarBottom.t)<=0.5&&Math.abs(m.pb.h-UP0.pbarBottom.h)<=0.5&&m.cardsTop!=null&&Math.abs(m.cardsTop-UP0.cards)<=0.5&&!!m.row1&&Math.abs(m.row1.t-UP0.row1)<=0.5,
        P+'TC-RV42k upright the bottom bar ('+JSON.stringify(m&&m.pb)+'), the three cards (top '+(m&&m.cardsTop)+') and the button row (top '+(m&&m.row1&&m.row1.t)+') are where they were '+JSON.stringify(UP0));
      L.say(b.errs.length===0,P+'TC-RV42l zero app errors',b.errs.slice(0,3));await b.close();continue;}
    const col=m&&m.board?m.board.r:1e9;
    const t44=x=>!!x&&Math.abs(x.w-44)<=0.5&&Math.abs(x.h-44)<=0.5;const short=!!m&&m.vh<340;
    /* #557 B4 (his Desk 232 B): at 568x320 too the top row is its own (the short form in the top bar is gone) */
    L.say(!!m&&t44(m.back)&&t44(m.more)&&t44(m.menu)&&Math.abs(m.back.t-m.more.t)<=0.5&&Math.abs(m.back.t-m.menu.t)<=0.5&&m.back.b<=52.5&&m.back.l>col&&m.back.l<m.more.l&&m.more.l<m.menu.l
      &&!!m.title&&!m.title.cut&&m.title.box.l>=m.back.r-0.5&&m.title.box.r<=m.more.l+0.5&&!m.backInBar&&!m.moreInBar
      &&(!short||(!!m.count&&m.count.t==='12/33'&&!m.count.cut&&m.count.box.t>=m.title.box.b-0.5&&m.count.box.b<=m.back.b+0.5)) /* WB6: the count stands under the title there, as the row of steps has no room for it */,
      P+'TC-RV42a the top row: Back '+JSON.stringify(m&&m.back)+', title '+JSON.stringify(m&&m.title)+(short?', the count under it '+JSON.stringify(m&&m.count):'')+', More '+JSON.stringify(m&&m.more)+', menu '+JSON.stringify(m&&m.menu)+'; Back in the bar '+(m&&m.backInBar)+', More in the bar '+(m&&m.moreInBar));
    L.say(!!m&&!!m.pt&&!!m.pb&&Math.abs(m.pt.h-44)<=0.5&&Math.abs(m.pb.h-44)<=0.5,P+'TC-RV42b both player bars 44 tall: top '+(m&&m.pt&&m.pt.h)+', bottom '+(m&&m.pb&&m.pb.h));
    const st=m?m.steps:[];const stOk=st.length===4&&st.every(s=>!!s.box);const footT=stOk?Math.min(...st.map(s=>s.box.t)):null;
    const seq=m?[['top row',m.back&&m.back.t],['top bar',m.pt&&m.pt.t],['move line',m.ml&&m.ml.t],['best three',m.cardsTop],...((m.graph&&m.graph.h>=24)?[['graph',m.graph.t]]:[]),...(short?[]:[['moves',m.strip&&m.strip.t]]) /* 568x320: the moves are in the graph's slot on demand (p) */,['bottom bar',m.pb&&m.pb.t],['buttons',footT]]:[];
    const inOrder=seq.length>=7&&seq.every(x=>x[1]!=null)&&seq.every((x,i)=>i===0||x[1]>seq[i-1][1]);
    L.say(inOrder,P+'TC-RV42c the rows in order: '+seq.map(x=>x[0]+'@'+x[1]).join(', '));
    L.say(stOk&&!!m.pb&&footT>=m.pb.b-0.5&&st.every(s=>s.hit&&s.box.b<=m.vh+0.5&&Math.abs(s.box.t-footT)<=0.5)&&m.colBelow===0,
      P+'TC-RV42d the button row at the foot, under the bottom bar (ends '+(m&&m.pb&&m.pb.b)+'), on screen and taking its taps: '+st.map(s=>s.n+' '+(s.box?s.box.t+'..'+s.box.b:'none')+(s.hit?'':' covered')).join('; ')+'; drawn under it: '+(m&&m.colBelow));
    const cs=m?m.cards:[];const firsts=cs.map(c=>c.first);
    L.say(cs.length===3&&cs.every(c=>Math.abs(c.box.t-cs[0].box.t)<=0.5&&c.box.l>col)&&new Set(firsts).size===3&&firsts.every(f=>/[a-h][1-8]|O-O/.test(f))&&cs.every(c=>!c.cut&&/\d/.test(c.score))&&/^(White|Black)'s best 3$/.test(short?m.linesName:m.label)&&(!short||m.label==='') /* WB6: at 568x320 the words are the group's own name, for a screen reader; on the screen they would cost the board 16 */,
      P+'TC-RV42e the three best moves in one row, three different, none cut: '+cs.map(c=>c.first+' '+c.score+(c.cut?' CUT':'')+' @'+(c.box&&c.box.l)+','+(c.box&&c.box.t)).join(' | ')+'; label "'+(m&&m.label)+'"'+(short?', the group is named "'+(m&&m.linesName)+'"':''));
    L.say(!!m&&!!m.bub&&m.bub.l>col&&/Nf6/.test(m.bubTxt)&&m.bubTxt.length>30&&tailOk(m,'f6'),P+'TC-RV42f the bubble at 6...Nf6: '+JSON.stringify(m&&m.bub)+' "'+(m&&m.bubTxt.slice(0,60))+'"; '+TS(m)+' in '+SQS(m,'f6'));
    L.say(!!m23&&!!m23.bub&&/O-O-O/.test(m23.bubTxt)&&tailOk(m23,'c1'),P+'TC-RV42g at 12.O-O-O, c1 lower than the bubble, the tail is one short point at the bubble\'s foot: '+TS(m23)+', '+SQS(m23,'c1')+' "'+(m23&&m23.bubTxt.slice(0,30))+'"');
    L.say(!!m31&&!!m31.bub&&/Qb8/.test(m31.bubTxt)&&tailOk(m31,'b8'),P+'TC-RV42g at 16.Qb8+, b8 higher than the bubble, the tail is one short point at the bubble\'s top end: '+TS(m31)+', '+SQS(m31,'b8')+' "'+(m31&&m31.bubTxt.slice(0,30))+'"');
    L.say(!!m33&&!!m33.bub&&/Rd8/.test(m33.bubTxt)&&!!m33.sq&&m33.bub.t>m33.sq[SQI('d8')].t+4&&tailOk(m33,'d8'),P+'TC-RV42t at 17.Rd8#, on the last rank, the tail is one short point at the bubble\'s top end and no line of it runs up beside Back: '+TS(m33)+', '+SQS(m33,'d8')+' "'+(m33&&m33.bubTxt.slice(0,30))+'"');
    L.say(!!m0&&!!m0.bub&&!!mc&&!mc.bub&&!!mo&&!!mo.bub&&mo.bubTxt===m0.bubTxt&&!!m23&&!!m23.bub,P+'TC-RV42h open on every move (his Desk 231 A): up on landing ('+(m0?(m0.bub?'up':'NOT UP'):'not read')+'), the x closes it ('+(mc?(mc.bub?'still up':'gone'):'not read')+'), a tap on the move opens it again ('+(mo?(mo.bub?'up':'not up'):'not read')+') and the next move has it up ('+(m23?(m23.bub?'up':'NOT UP'):'not read')+')');
    const c1=m&&m.cards[0]?m.cards[0].first:'';const c1sq=(c1.match(/([a-h][1-8])[+#]?$/)||[])[1]||'';
    L.say(!!ml&&!!ml.bub&&!!c1sq&&ml.bubTxt!==m.bubTxt&&ml.bubTxt.indexOf(c1)>=0&&tailOk(ml,c1sq),P+'TC-RV42i best move 1 ('+c1+') open: the bubble holds its line, '+TS(ml)+' in '+SQS(ml,c1sq||'a1')+' "'+(ml&&ml.bubTxt.slice(0,50))+'"');
    const gNeed=geo==='w761h375'||geo==='w667h375';
    L.say(bOk&&(gNeed?(!!m.graph&&m.graph.h>46):(!!m.graph&&m.graph.h>=34)),P+'TC-RV42j the board where it was ('+JSON.stringify(B0)+'): '+JSON.stringify(m&&m.board)+'; the graph '+(m&&m.graph?m.graph.h:'not drawn')+(gNeed?' (taller than 46)':' (at least 34, his LY2 floor)'));
    const J=x=>JSON.stringify(x);const bt=x=>x&&x.bub?(x.bub.t+'..'+x.bub.b):'none';
    L.say(!!n1&&!!n1.bub&&!!n2&&!n2.bub&&!!n3&&!!n3.bub&&!!n4&&!!n4.bub,P+'TC-RV42m the x hides it until the next move: up at 7.Qb3 ('+bt(n1)+'), x and 1.2s later '+(n2?(n2.bub?'STILL UP':'closed'):'not read')+', Next move '+(n3?(n3.bub?'up':'NOT UP'):'not read')+', and back on 7.Qb3 '+(n4?(n4.bub?'up':'NOT UP'):'not read'));
    const cov=x=>!!x&&!!x.bub&&x.cardsB!=null&&x.bub.b<=x.cardsB+3.5&&x.gHit!==false&&x.sHit!==false&&x.pbHit&&x.steps.every(s=>s.hit);
    L.say(cov(m)&&cov(n1)&&cov(m23)&&cov(n9),P+'TC-RV42n with it up it ends at the three cards and the graph, the moves, the bottom bar and the four step buttons take their taps: '+[['6...Nf6',m],['7.Qb3',n1],['12.O-O-O',m23],['5.Qxf3',n9]].map(([k,x])=>k+' '+bt(x)+' cards end '+(x&&x.cardsB)+' graph '+(x&&x.gHit)+' moves '+(x&&x.sHit)+' bar '+(x&&x.pbHit)+' steps '+(x&&x.steps.filter(s=>s.hit).length)).join('; '));
    const fits=x=>!!x&&!!x.bub&&!!x.back&&!!x.bubTx&&((x.bub.h-x.bubTx.ch+x.bubTx.sh)<=(x.cardsB+2-(x.back.b+3))+1);
    const placed=x=>!!x&&!!x.bub&&!!x.back&&Math.abs(x.bub.t-(x.back.b+3))<=1&&x.backHit&&x.moreHit&&x.menuHit&&(fits(x)||(Math.abs(x.bub.b-(x.cardsB+2))<=1&&x.bubTx.sh>x.bubTx.ch&&x.bubTx.fade));
    L.say([m,n1,m23,n9].every(placed),P+'TC-RV42o opened by itself it stands under the top row, whose buttons take their taps, and a sentence that needs more room scrolls inside: '+[['6...Nf6',m],['7.Qb3',n1],['12.O-O-O',m23],['5.Qxf3',n9]].map(([k,x])=>k+' '+bt(x)+' (top row ends '+(x&&x.back&&x.back.b)+', '+(fits(x)?'fits':'needs more')+(x&&x.bubTx?', text '+x.bubTx.sh+' in '+x.bubTx.ch+(x.bubTx.fade?' with a fade':''):'')+')').join('; '));
    if(short)L.say(!!n9h&&!!n9h.bub&&!!n9h.back&&!!n9&&!!n9.back&&n9h.bub.t<n9.back.b-0.5&&n9h.bub.t>=-0.5&&n9h.bubTxt===n9.bubTxt&&!!n9c&&!n9c.bub&&n9c.backHit,P+'TC-RV42o at 568x320 the long 5.Qxf3 sentence opened by him (its x, then a tap on the move) grows over the top row ('+bt(n9h)+', the row ends '+(n9&&n9.back&&n9.back.b)+', by itself it was '+bt(n9)+'): its x gives Back its tap back ('+(n9c&&n9c.backHit)+')');
    {const un=wk.filter(x=>x.under.length),sp=wk.filter(x=>x.split.length);
      L.say(wk.length===33&&!un.length,P+'TC-RV42u stepped through all '+wk.length+' moves, the bubble opening by itself: Back, More and the menu are under it at '+un.length+' of them ('+wk.filter(x=>x.scroll).length+' sentences scroll inside)',un.slice(0,6).map(x=>[x.k,x.under]));
      L.say(wk.reduce((n,x)=>n+x.moves,0)>=15&&!sp.length,P+'TC-RV42v of the '+wk.reduce((n,x)=>n+x.moves,0)+' moves its sentences name, '+sp.length+' sentences have one on two lines',sp.slice(0,6).map(x=>[x.k,x.split]));}
    if(short){
      L.say(!!s0&&!!s0.sw&&s0.sw.name==='Show the moves'&&Math.abs(s0.sw.box.w-44)<=0.5&&Math.abs(s0.sw.box.h-44)<=0.5&&s0.sw.hit&&!!s0.graph&&!s0.strip&&s0.sw.box.t>=s0.cardsB-0.5&&!!s0.pb&&s0.sw.box.b<=s0.pb.t+0.5&&s0.steps.every(x=>!!x.box&&x.box.b<=s0.vh+0.5),
        P+'TC-RV42p 568x320: the graph in the slot under the three cards and its 44 switch in the same slot (no row of its own): switch '+J(s0&&s0.sw)+', graph '+J(s0&&s0.graph)+', moves '+(s0&&s0.strip?'DRAWN':'not drawn')+', cards end '+(s0&&s0.cardsB)+', bottom bar from '+(s0&&s0.pb&&s0.pb.t));
      L.say(!!s1&&!!s1.strip&&!s1.graph&&!!s1.sw&&s1.sw.name==='Show the graph'&&s1.strip.t>=s1.cardsB-0.5&&s1.strip.b<=s1.pb.t+0.5&&!!s1.board&&Math.abs(s1.board.t-s0.board.t)<=0.5&&Math.abs(s1.board.w-s0.board.w)<=0.5&&Math.abs(s1.pb.t-s0.pb.t)<=0.5,
        P+'TC-RV42p the switch shows the moves in the slot (moves '+J(s1&&s1.strip)+', graph '+(s1&&s1.graph?'STILL DRAWN':'gone')+'), the board and the bottom bar unmoved ('+J(s1&&s1.board)+', bar '+(s1&&s1.pb&&s1.pb.t)+')');
      L.say(!!s2&&!!s2.strip&&!s2.graph&&!!s3&&!!s3.graph&&!s3.strip,P+'TC-RV42p the choice is kept on the device (after a reload: '+(s2?(s2.strip?'the moves':'NOT the moves'):'not read')+') and the switch puts the graph back ('+(s3?(s3.graph?'graph':'NO graph'):'not read')+')');
      L.say(!!m31&&!!m31.ml&&m31.ml.h<=34.5&&m31.steps.every(x=>!!x.box&&x.box.b<=m31.vh+0.5),P+'TC-RV42q 568x320: at 16.Qb8+ the move line is one line ('+(m31&&m31.ml&&m31.ml.h)+' tall) and the buttons at the foot on screen');
    }else L.say(!!s0&&!s0.sw&&!!s0.graph&&!!s0.strip,P+'TC-RV42p the graph and the moves both drawn and no slot switch (that is 568x320\'s only): switch '+J(s0&&s0.sw));
    const cs0=ms?ms.cards:[];
    L.say(sd==='ready'&&cs0.length===3&&new Set(cs0.map(c=>c.first)).size===3&&cs0.every(c=>/[a-h][1-8]|O-O/.test(c.first)&&/\d/.test(c.score)&&!c.cut),
      P+'TC-RV42s at the start position, straight from the summary, the three best moves fill before any step: '+(sd||'no line cards')+', '+(cs0.map(c=>(c.first||'...')+' '+c.score).join(' | ')||'none drawn'));
    const narrow=!!n28&&n28.linesW!=null&&n28.linesW<300;const cs28=n28?n28.cards:[];
    L.say(cs28.length===3&&cs28.every(c=>!c.cut&&/\d/.test(c.score))&&n28.cardFs.length===3&&n28.cardFs.every(f=>f<=12.5&&f>=12)&&n28.scoreFs.length===3&&n28.scoreFs.every(f=>f>=12)&&(!narrow||n28.under) /* RE-KEYED WB6 (24 Dec 2026): nothing on a screen is under 12 points, so the text shrinks nowhere; in a column under 300 the score stands under its move */,
      P+'TC-RV42r after 14...Qe6 the cards '+cs28.map(c=>c.first+' '+c.score+(c.cut?' CUT':'')).join(' | ')+' whole, text '+(n28&&n28.cardFs.join('/'))+(n28&&n28.scoreFs?' and '+n28.scoreFs.join('/'):'')+(n28&&n28.under?', the score under its move':', the score beside its move'));
    L.say(b.errs.length===0,P+'TC-RV42l zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'379-sideways-review-take-4');
// SELECTOR-OPENED: rev-line-card reading=presence the three best moves (a hook from #554); absent, (e) and (i) red
// SELECTOR-OPENED: pbar-top reading=presence the top bar (a hook from before this build); absent, (a), (b) and (c) red
