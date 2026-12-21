'use strict';
// gates/regress/379-sideways-review-take-4.js - SIDEWAYS REVIEW AS DRAWN IN TAKE 4: the sentence in a light bubble whose tail is at the move's
// square, Back / More / the menu on a top row of their own, both player bars 44, the three best moves, a taller graph, the buttons at the foot.
// TC-RV42a..k.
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
//  a  (under 340 tall: Back, More and the menu in the top player's bar, 44x44 and level, as on a short upright phone - LY24 q3)
//     the top row: Back, More and 'Menu and settings' 44x44, level, in the top 52px of the right-hand column, and 'Game review' between them,
//     whole (not cut), and neither Back nor More inside the top player's bar
//  b  both player bars 44 tall (within 0.5)
//  c  the rows in order, top to bottom: the top row, the top bar, the move line, the three best moves, the graph (where drawn), the moves, the
//     bottom bar, the button row (First, Previous, Next and Last move)
//  d  the button row is at the foot: under the bottom bar, on screen, the element under each button's centre is that button, and nothing of
//     the column is drawn under it
//  e  the three best moves: three cards in one row, three DIFFERENT first moves, none cut (move and score each whole), labelled for the side
//  f  the bubble at 6...Nf6: light, in the right-hand column (clear of the board), holding the move and a sentence; its tail's tip is inside the
//     f6 square's row, between the board's right edge and the bubble
//  g  the same at a rank-1 move (12.O-O-O, c1) and a rank-8 move (16.Qb8+, b8): the tip inside that square's row
//  h  it is closed until asked (so it never lies over the buttons unasked); a tap on the move in the move line opens it, the x closes it, a
//     tap opens it again; it stays open while he steps (g is read with it open after stepping)
//  i  a tap on best move 1 puts that line's sentence in the bubble, its tail at that move's square
//  j  the board where it was before (pinned per geometry, measured on the tree before: 4f83af987f8b) and the graph taller than its 46 there
//     at 761x375 and 667x375, and at least 34 elsewhere (568x320: LY2's floor, his Desk 192 B)
//  k  upright (kunal761) nothing moved: the board, the bottom bar, the three cards and the button row where they were (pinned, same tree)
//  l  zero app errors
// NOT COVERED: real touch, iOS Safari, the painted bubble's shadow, Drill analysis sideways (it shares the rows; its Back goes to the card),
// tablets and laptops (not landRev), his look on his phone.
// CONTROLS: gates/pairs/jobs/sideways-review-take-4-the-bubble-its-own-top-row-equal-bars-the-best-three-and-the-buttons-at-the-foot-2026-12-20.json (run-pairs CHECKED at 761a93b4, real trial 540d36bb2638 51/0).
// CONTROL-RECORD: e11f8a1e 2026-12-21 total=52 red=42 scope=trial:4f83af987f8b how=#557 RV42 B2, THE TREE BEFORE (78f58995's chess.jsx), re-run on the gate as of e11f8a1e (h asks closed-until-asked, a reads the short form under 340): TC-RV42a-i red at all four sideways geometries (Back and More in the top bar, no title row, bottom bar 50, the step row under the top bar, no best three, no bubble), TC-RV42j red at 761x375 and 667x375 (graph 46); TC-RV42k and l green (upright unchanged); this tree 52/0 (trial 94c93ca3b8af)
// CONTROL-RECORD: 761a93b4 2026-12-21 total=51 red=16 scope=trial:aaef77686203 how=#557 RV42 B2 pairs break 557-rv42-tail-not-at-the-square (the tail at the board's middle row): TC-RV42f, both g and i red at all four sideways geometries
// CONTROL-RECORD: 761a93b4 2026-12-21 total=51 red=8 scope=trial:9bb9f979c50c how=#557 RV42 B2 pairs break 557-rv42-buttons-not-at-the-foot (the step row back under the top bar): TC-RV42c and d red at all four sideways geometries
// CONTROL-RECORD: 761a93b4 2026-12-21 total=51 red=8 scope=trial:e2e1c9ae7429 how=#557 RV42 B2 pairs break 557-rv42-best-three-not-asked-sideways (RV40 undone): TC-RV42e and i red at all four sideways geometries
const L=require('../lib');const R=require('../drive/review');R.shareAnalysis&&R.shareAnalysis();
const GEOS=(process.env.CT_G379_GEOS||'w761h375,w667h375,w568h320,w730h375i,kunal761').split(',');
const BOARD0={w761h375:{x:3,y:0,w:374.95},w667h375:{x:3,y:0,w:374.95},w730h375i:{x:3,y:0,w:374.95},w568h320:{x:3,y:0,w:276},kunal761:{x:-0.02,y:225.5,w:375.03}};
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
  const title=[...document.querySelectorAll('div')].find(e=>/^Game review$/.test((e.innerText||'').trim())&&vis(e)&&e.children.length===0)||null;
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
  let tail=null;if(bub){const t=[...bub.querySelectorAll('div')].find(e=>{const cs=getComputedStyle(e);return e.getBoundingClientRect().width===9&&cs.borderRightColor==='rgb(245, 243, 238)'&&parseFloat(cs.borderRightWidth)>0;});if(t){const q2=t.getBoundingClientRect();tail={x:r1(q2.left),y:r1(q2.top+q2.height/2),box:R(t)};}}
  const colBelow=(()=>{const c=document.querySelector('.ctside');if(!c||!pb)return null;const lim=Math.max(...steps.map(s=>s.box?s.box.b:0));let n=0;c.querySelectorAll('*').forEach(e=>{if(!vis(e))return;const q2=e.getBoundingClientRect();if(q2.top>=lim+0.5&&q2.height>0)n++;});return n;})();
  return {vw:innerWidth,vh:innerHeight,board:R(g),sq,back:R(back),more:R(more),menu:R(menu),backInBar:!!(back&&pt&&pt.contains(back)),moreInBar:!!(more&&pt&&pt.contains(more)),menuInBar:!!(menu&&pt&&pt.contains(menu)),
    title:title?{box:R(title),cut:title.scrollWidth>title.clientWidth+1}:null,pt:R(pt),pb:R(pb),steps,cards,label,graph,strip,ml:R(ml),
    bub:R(bub),bubTxt:bub?(bub.innerText||'').replace(/\s+/g,' ').replace(/[\u2654\u265a]/g,'K').replace(/[\u2655\u265b]/g,'Q').replace(/[\u2656\u265c]/g,'R').replace(/[\u2657\u265d]/g,'B').replace(/[\u2658\u265e]/g,'N').trim():'',tail,colBelow,row1:R(q('rev-row1')),cardsTop:(cards[0]&&cards[0].box)?cards[0].box.t:null};};
const waitReady=async b=>{let st=null;for(let i=0;i<50;i++){await b.page.waitForTimeout(400);st=await b.page.evaluate(()=>(document.querySelector('[data-ct="rev-lines"]')||{getAttribute:()=>null}).getAttribute('data-state'));if(st==='ready')break;}return st;};
const SQI=(name)=>{const f='abcdefgh'.indexOf(name[0]),rk=+name[1];return (8-rk)*8+f;};   // the board is not flipped here (White at the bottom)
const tipIn=(m,name)=>{if(!m||!m.tail||!m.sq||!m.board)return false;const s=m.sq[SQI(name)];if(!s)return false;return m.tail.y>=s.t-0.5&&m.tail.y<=s.b+0.5&&m.tail.x>=m.board.r-0.5&&!!m.bub&&m.tail.x<=m.bub.l+0.5;};
const TS=m=>m&&m.tail?('tip '+m.tail.x+','+m.tail.y):'no tail';
const SQS=(m,n)=>{const s=m&&m.sq&&m.sq[SQI(n)];return s?(n+' rows '+s.t+'..'+s.b):n+' not read';};
L.run(async()=>{
  for(const geo of GEOS){const P=geo+' ';const up=geo==='kunal761';
    const b=await L.launch(L.geoOpts({geo,name:'379-'+geo,store:{ct_pool:'3',ct_bril_reset_v1:'1'}}));await b.open();
    let m0=null,m=null,mc=null,mo=null,m23=null,m31=null,ml=null,err=null;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,12);await b.settle(800);await waitReady(b);await b.settle(500);m0=await b.page.evaluate(READ);
      const say=b.page.locator('[data-ct="rev-move-line"] [role="button"][aria-label^="Why "]');const cl=b.page.locator('button[aria-label="Hide the sentence"]');
      if(!up){if(await say.count()){await say.first().click();await b.settle(500);}}
      m=await b.page.evaluate(READ);
      if(!up){
        if(await cl.count()){await cl.first().click();await b.settle(500);}mc=await b.page.evaluate(READ);
        if(await say.count()){await say.first().click();await b.settle(500);}mo=await b.page.evaluate(READ);
        await R.goPly(b,23);await b.settle(700);m23=await b.page.evaluate(READ);
        await R.goPly(b,31);await b.settle(700);m31=await b.page.evaluate(READ);
        await R.goPly(b,12);await b.settle(700);await waitReady(b);
        if(await cl.count()){await cl.first().click();await b.settle(400);}   /* the bubble lies over the three cards (as drawn); closed, they take the tap */
        await b.page.locator('[data-ct="rev-line-card"]').first().click();await b.settle(900);ml=await b.page.evaluate(READ);}
    }catch(e){err=String(e).slice(0,220);L.note(P+'drive: '+err);}
    const B0=BOARD0[geo];const bOk=!!m&&!!m.board&&!!B0&&Math.abs(m.board.l-B0.x)<=0.5&&Math.abs(m.board.t-B0.y)<=0.5&&Math.abs(m.board.w-B0.w)<=0.5;
    if(up){
      L.say(bOk,P+'TC-RV42k upright the board is where it was ('+JSON.stringify(B0)+'): '+JSON.stringify(m&&m.board),m&&m.board);
      L.say(!!m&&!!m.pb&&Math.abs(m.pb.t-UP0.pbarBottom.t)<=0.5&&Math.abs(m.pb.h-UP0.pbarBottom.h)<=0.5&&m.cardsTop!=null&&Math.abs(m.cardsTop-UP0.cards)<=0.5&&!!m.row1&&Math.abs(m.row1.t-UP0.row1)<=0.5,
        P+'TC-RV42k upright the bottom bar ('+JSON.stringify(m&&m.pb)+'), the three cards (top '+(m&&m.cardsTop)+') and the button row (top '+(m&&m.row1&&m.row1.t)+') are where they were '+JSON.stringify(UP0));
      L.say(b.errs.length===0,P+'TC-RV42l zero app errors',b.errs.slice(0,3));await b.close();continue;}
    const col=m&&m.board?m.board.r:1e9;
    const t44=x=>!!x&&Math.abs(x.w-44)<=0.5&&Math.abs(x.h-44)<=0.5;const short=!!m&&m.vh<340;
    if(short)L.say(!!m&&t44(m.back)&&t44(m.more)&&t44(m.menu)&&Math.abs(m.back.t-m.more.t)<=0.5&&Math.abs(m.back.t-m.menu.t)<=0.5&&m.back.b<=52.5&&m.back.l>col&&m.back.l<m.more.l&&m.more.l<m.menu.l&&m.backInBar&&m.moreInBar&&m.menuInBar,
      P+'TC-RV42a under 340 tall Back, More and the menu are in the top player\'s bar (as on a short upright phone), 44x44 and level: Back '+JSON.stringify(m&&m.back)+', More '+JSON.stringify(m&&m.more)+', menu '+JSON.stringify(m&&m.menu)+'; in the bar '+(m&&[m.backInBar,m.moreInBar,m.menuInBar].join('/')));
    else L.say(!!m&&t44(m.back)&&t44(m.more)&&t44(m.menu)&&Math.abs(m.back.t-m.more.t)<=0.5&&Math.abs(m.back.t-m.menu.t)<=0.5&&m.back.b<=52.5&&m.back.l>col&&m.back.l<m.more.l&&m.more.l<m.menu.l
      &&!!m.title&&!m.title.cut&&m.title.box.l>=m.back.r-0.5&&m.title.box.r<=m.more.l+0.5&&!m.backInBar&&!m.moreInBar,
      P+'TC-RV42a the top row: Back '+JSON.stringify(m&&m.back)+', title '+JSON.stringify(m&&m.title)+', More '+JSON.stringify(m&&m.more)+', menu '+JSON.stringify(m&&m.menu)+'; Back in the bar '+(m&&m.backInBar)+', More in the bar '+(m&&m.moreInBar));
    L.say(!!m&&!!m.pt&&!!m.pb&&Math.abs(m.pt.h-44)<=0.5&&Math.abs(m.pb.h-44)<=0.5,P+'TC-RV42b both player bars 44 tall: top '+(m&&m.pt&&m.pt.h)+', bottom '+(m&&m.pb&&m.pb.h));
    const st=m?m.steps:[];const stOk=st.length===4&&st.every(s=>!!s.box);const footT=stOk?Math.min(...st.map(s=>s.box.t)):null;
    const seq=m?[...(short?[]:[['top row',m.back&&m.back.t]]),['top bar',m.pt&&m.pt.t],['move line',m.ml&&m.ml.t],['best three',m.cardsTop],...((m.graph&&m.graph.h>=24)?[['graph',m.graph.t]]:[]),['moves',m.strip&&m.strip.t],['bottom bar',m.pb&&m.pb.t],['buttons',footT]]:[];
    const inOrder=seq.length>=(short?6:7)&&seq.every(x=>x[1]!=null)&&seq.every((x,i)=>i===0||x[1]>seq[i-1][1]);
    L.say(inOrder,P+'TC-RV42c the rows in order: '+seq.map(x=>x[0]+'@'+x[1]).join(', '));
    L.say(stOk&&!!m.pb&&footT>=m.pb.b-0.5&&st.every(s=>s.hit&&s.box.b<=m.vh+0.5&&Math.abs(s.box.t-footT)<=0.5)&&m.colBelow===0,
      P+'TC-RV42d the button row at the foot, under the bottom bar (ends '+(m&&m.pb&&m.pb.b)+'), on screen and taking its taps: '+st.map(s=>s.n+' '+(s.box?s.box.t+'..'+s.box.b:'none')+(s.hit?'':' covered')).join('; ')+'; drawn under it: '+(m&&m.colBelow));
    const cs=m?m.cards:[];const firsts=cs.map(c=>c.first);
    L.say(cs.length===3&&cs.every(c=>Math.abs(c.box.t-cs[0].box.t)<=0.5&&c.box.l>col)&&new Set(firsts).size===3&&firsts.every(f=>/[a-h][1-8]|O-O/.test(f))&&cs.every(c=>!c.cut&&/\d/.test(c.score))&&/^(White|Black)'s best 3$/.test(m.label),
      P+'TC-RV42e the three best moves in one row, three different, none cut: '+cs.map(c=>c.first+' '+c.score+(c.cut?' CUT':'')+' @'+(c.box&&c.box.l)+','+(c.box&&c.box.t)).join(' | ')+'; label "'+(m&&m.label)+'"');
    L.say(!!m&&!!m.bub&&m.bub.l>col&&/Nf6/.test(m.bubTxt)&&m.bubTxt.length>30&&tipIn(m,'f6'),P+'TC-RV42f the bubble at 6...Nf6: '+JSON.stringify(m&&m.bub)+' "'+(m&&m.bubTxt.slice(0,60))+'"; '+TS(m)+' in '+SQS(m,'f6'));
    L.say(!!m23&&!!m23.bub&&/O-O-O/.test(m23.bubTxt)&&tipIn(m23,'c1'),P+'TC-RV42g at 12.O-O-O the tail at c1: '+TS(m23)+' in '+SQS(m23,'c1')+' "'+(m23&&m23.bubTxt.slice(0,30))+'"');
    L.say(!!m31&&!!m31.bub&&/Qb8/.test(m31.bubTxt)&&tipIn(m31,'b8'),P+'TC-RV42g at 16.Qb8+ the tail at b8: '+TS(m31)+' in '+SQS(m31,'b8')+' "'+(m31&&m31.bubTxt.slice(0,30))+'"');
    L.say(!!m0&&!m0.bub&&!!m&&!!m.bub&&!!mc&&!mc.bub&&!!mo&&!!mo.bub&&mo.bubTxt===m.bubTxt,P+'TC-RV42h closed until asked ('+(m0?(m0.bub?'UP UNASKED':'closed'):'not read')+'), a tap on the move opens it, the x closes it ('+(mc?(mc.bub?'still up':'gone'):'not read')+') and the move opens it again ('+(mo?(mo.bub?'up':'not up'):'not read')+')');
    const c1=m&&m.cards[0]?m.cards[0].first:'';const c1sq=(c1.match(/([a-h][1-8])[+#]?$/)||[])[1]||'';
    L.say(!!ml&&!!ml.bub&&!!c1sq&&ml.bubTxt!==m.bubTxt&&ml.bubTxt.indexOf(c1)>=0&&tipIn(ml,c1sq),P+'TC-RV42i best move 1 ('+c1+') open: the bubble holds its line, '+TS(ml)+' in '+SQS(ml,c1sq||'a1')+' "'+(ml&&ml.bubTxt.slice(0,50))+'"');
    const gNeed=geo==='w761h375'||geo==='w667h375';
    L.say(bOk&&(gNeed?(!!m.graph&&m.graph.h>46):(!!m.graph&&m.graph.h>=34)),P+'TC-RV42j the board where it was ('+JSON.stringify(B0)+'): '+JSON.stringify(m&&m.board)+'; the graph '+(m&&m.graph?m.graph.h:'not drawn')+(gNeed?' (taller than 46)':' (at least 34, his LY2 floor)'));
    L.say(b.errs.length===0,P+'TC-RV42l zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'379-sideways-review-take-4');
// SELECTOR-OPENED: rev-line-card reading=presence the three best moves (a hook from #554); absent, (e) and (i) red
// SELECTOR-OPENED: pbar-top reading=presence the top bar (a hook from before this build); absent, (a), (b) and (c) red
