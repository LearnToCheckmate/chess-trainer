'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3' (the pooled Stockfish path); the single-worker and built-in
// fallbacks are not visited. The line cards come from the engine (MultiPV 3); the assertions read where their sentence is drawn, not its words.
// gates/regress/384-review-line-bubble.js - AN OPEN LINE CARD'S SENTENCE IS WHOLE, IN A BUBBLE AT THE TOP THAT GROWS AND SCROLLS, NEVER OVER THE
// BOARD. TC-R557lb1..lb8.
//
// WHY [#557 RV39, batch 18 B4; jobs/line-card-sentence-cut-with-no-more-tap-2026-12-15]. His words (8:31pm EST Tue 15 Dec 2026, his game at
// 7.Re1, the card reading 'e5 stakes out the center. Black is better by about ha...'): "there's no way for me to read it". His pick B on Desk 214
// (6:52pm EST Fri 18 Dec): while a line card is open its sentence shows whole in a light bubble at the top, about 18 points dark text, under a
// header of the rank, the move, the score chip and a close; a tail points at the move's square; the bubble's bottom edge sits just above the
// board (over the eval bar's top, never on the board) and it grows upward over the opponent's bar, the move strip and the top row, up to the top
// inset (6:53pm: it is temporary, what is on top may fall behind it); text that still does not fit scrolls inside it with a fade at its foot
// (7:45pm); the board is never covered; the card under the board keeps the rank, the move, the score, its arrows and its close, without the
// sentence; the bubble's close hides it until the line steps to another move. Added 20 Dec: the card or bubble never sits over the board's
// bottom rank (his #556 recording at 4:20).
// WHERE THE ROOM ABOVE IS SHORT (320x568, and the Home Screen app geometry, where Review's tall fit is not taken and the board sits right under the
// top player bar: 34 and 46 above) the bubble goes UNDER the board, between the board's foot and the open card, without its header - this build's
// call, reported for his look (the job sizes it on his phone and kunal761 only).
//
// HOW: the Opera Game reviewed (drive/review), ply 18 (9...b5, as gate 306), line card 1 tapped. Lines prefixed with the geometry.
//  TC-R557lb1 PRECONDITION / DENOMINATOR: Review reached, three line cards, card 1 opened, and a bubble drawn (rev-line-bubble).
//  TC-R557lb2 the sentence is whole: the bubble's text box shows all of it (scrollHeight within its height) or scrolls it (overflow-y auto/scroll);
//             nothing is clamped or ellipsized in it; and the card under the board carries no sentence - its text is the rank, the move and the
//             score only - and nothing in it is cut (scrollWidth within clientWidth).
//  TC-R557lb3 the board is never covered: the bubble and its tail lie wholly above the board's top or wholly under its foot, and no square of the
//             board's top rank or bottom rank hit-tests into the bubble; the board's rectangle is the same before the card was tapped and after.
//  TC-R557lb4 where it goes: at 375x761 and 390x844 above the board, its bottom edge on the eval bar's top (within 0.5), inside the screen, the
//             text 18px (17.5 to 18.5), and a header with the rank, the move, the score and a close; at 320x568 and in the app under the board,
//             its top under the board's foot and its bottom above the open card's top.
//  TC-R557lb5 the tail points at the move's square: its centre's x lies in the column of the square the line's first move landed on (read off
//             the board: the square that changed and is occupied after the tap), and its tip is off the board.
//  TC-R557lb6 a long sentence (the text made five times longer in the page, as a second span beside the app's own, removed after - a layout probe, labelled, since the engine's own sentences are short):
//             at 375x761 and 390x844 the bubble grows upward to within 10 of the screen's top (the content top is 2 there) with its bottom edge where it was; at every
//             geometry the text then scrolls inside it (scrollHeight over its height, overflow-y auto), the fade shows at its foot while more is
//             below and goes once it is scrolled to the end, and the board does not move.
//  TC-R557lb7 the bubble's close hides it and the card stays open; the card's next arrow steps the line and the bubble comes back with that
//             move's note; the card's close takes both away.
//  TC-R557lb8 the bubble's close is a 44 tap: its hit test at the centre is the close, and its box with the 44 hit area reaches 44 both ways.
//  and zero app errors at each geometry.
// NOT COVERED: sideways (RV40), the gallery card his job names (a [FEN] start at 16.Bh7+ Kh8 - not built here), real touch scrolling on iOS,
// his look on his phone.
// CONTROLS: gates/pairs/jobs/line-card-sentence-cut-with-no-more-tap-2026-12-15.json.
// CONTROL-RECORD: fb637785 2026-12-20 total=37 red=16 scope=trial:dff6b35b10df how=#557 RV39 B4, the pairs break 384-bubble-over-the-board (the bubble 40 into the board): TC-R557lb3, lb4, lb5 and lb6 red at kunal761, 390, app and se; the real tree (trial 7e7b355f1b17) 37/0
// CONTROL-RECORD: fb637785 2026-12-20 total=37 red=5 scope=trial:b49553741431 how=#557 RV39 B4, the pairs break 384-bubble-text-does-not-scroll (the bubble's text overflow-y hidden): TC-R557lb6 red at all four geometries and TC-R557lb2 at se (the short sentence already scrolls there)
// THE TREE BEFORE (827e4226's chess.jsx, trial ac9179355e24, no bubble): 5 PASS 4 FAIL - TC-R557lb1 red at all four and the rest skipped behind it (not a control record - the precondition stops the count). The third break,
// 384-bubble-does-not-grow, was not run to its end at fb637785 (stopped on the lead's load rule, 20 Dec 20:51Z); its record below is from the re-run at 82450726.
// CONTROL-RECORD: 82450726 2026-12-20 total=37 red=2 scope=trial:149b081a03c3 how=#557 RV39 B4, the pairs break 384-bubble-does-not-grow (the bubble capped at 110 tall): TC-R557lb6 red at kunal761 and 390 (the long sentence's bubble does not reach the top); the real tree (trial aff79a44d642) 37/0, run-pairs CHECKED
const L=require('../lib');const R=require('../drive/review');R.shareAnalysis();
const GEOS=(process.env.CT_G384_GEOS||'kunal761,390,app,se').split(',');
const LAUNCH=(geo,name)=>{const s={ct_pool:'3'};return geo==='app'?L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,s)}))):L.launch({geo,name,store:s});};
const READ=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1&&r.height<1)return null;return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const q=k=>document.querySelector('[data-ct="'+k+'"]');const bb=q('rev-line-bubble');const tx=q('rev-line-bubble-txt');
  const pos=g?[...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?(im.getAttribute('src')||'').slice(-24):'.';}):null;
  const sq=g?[...g.children].slice(0,64).map(R):null;
  const cards=[...document.querySelectorAll('[data-ct="rev-line-card"]')];const card=cards.find(c=>c.getAttribute('data-on')==='1')||null;
  const cut=e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;
  const cardInfo=card?{box:R(card),txt:(card.innerText||'').replace(/\s+/g,' ').trim(),sentence:!!card.querySelector('[data-ct="rev-line-idea"],[data-ct="rev-line-note"]'),
    cutEls:[...card.querySelectorAll('span,b')].filter(e=>{const cs=getComputedStyle(e);return (cs.overflow!=='visible'||cs.textOverflow==='ellipsis')&&cut(e);}).length}:null;
  let hitBoard=null;if(bb&&sq){const rows=[sq.slice(0,8),sq.slice(56,64)];hitBoard=rows.flat().filter(Boolean).map(s=>{const e=document.elementFromPoint(s.l+s.w/2,s.t+s.h/2);return !!e&&bb.contains(e);}).filter(Boolean).length;}
  const txs=tx?getComputedStyle(tx):null;const tspan=tx&&tx.querySelector('span');const tss=tspan?getComputedStyle(tspan):null;
  const cl=q('rev-line-bubble-close');let clHit=null,clAfter=null;if(cl){const r=cl.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);clHit=!!e&&cl.contains(e);const a=getComputedStyle(cl,'::after');const w=r.width-(parseFloat(a.left)||0)-(parseFloat(a.right)||0),h=r.height-(parseFloat(a.top)||0)-(parseFloat(a.bottom)||0);clAfter={w:r1(w),h:r1(h),content:a.content};}
  const root=document.getElementById('root');
  return {vw:innerWidth,vh:innerHeight,board:R(g),pos,sq,bar:R(q('eval-bar-h')),bub:R(bb),at:bb&&bb.getAttribute('data-at'),tail:R(q('rev-line-bubble-tail')),
    txt:tx?{box:R(tx),sh:tx.scrollHeight,ch:tx.clientHeight,st:tx.scrollTop,oy:txs.overflowY,fs:parseFloat(txs.fontSize),clamp:(txs.webkitLineClamp||'none')+'/'+(tss?(tss.webkitLineClamp||'none')+'/'+tss.textOverflow:'-'),text:(tx.innerText||'').trim()}:null,
    head:bb?{rank:!!bb.querySelector('[data-ct="rev-line-bubble-head"]')&&/\d/.test((bb.querySelector('[data-ct="rev-line-bubble-head"]').innerText||'')),move:((q('rev-line-bubble-move')||{}).innerText||'').trim(),score:((q('rev-line-bubble-score')||{}).innerText||'').trim(),close:!!cl}:null,
    fade:!!q('rev-line-bubble-fade'),hitBoard,card:cardInfo,ncards:cards.length,clHit,clAfter,state:(q('rev-lines')||{getAttribute:()=>null}).getAttribute('data-state')};};
const waitReady=async b=>{let st=null;for(let i=0;i<40;i++){await b.page.waitForTimeout(400);st=await b.page.evaluate(()=>(document.querySelector('[data-ct="rev-lines"]')||{getAttribute:()=>null}).getAttribute('data-state'));if(st==='ready')break;}return st;};
const clear=(m)=>!!m.bub&&!!m.board&&(m.at==='below'?(m.bub.t>=m.board.b-0.5&&(!m.tail||m.tail.t>=m.board.b-0.5)):(m.bub.b<=m.board.t+0.5&&(!m.tail||m.tail.b<=m.board.t+0.5)))&&m.hitBoard===0;
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';const tall=geo==='kunal761'||geo==='390';
    const b=await LAUNCH(geo,'g384-'+geo);let m0=null,m=null,err=null;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,18);await b.settle(600);await waitReady(b);m0=await b.page.evaluate(READ);
      await b.page.locator('[data-ct="rev-line-card"][data-rank="1"]').click();await b.settle(900);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
    const ok=!err&&!!m0&&m0.ncards===3&&!!m&&!!m.bub&&!!m.txt&&!!m.card&&!!m.board;
    L.say(ok,T+'TC-R557lb1 PRECONDITION Review on ply 18 with three line cards, card 1 opened and a bubble drawn'+(err?' ('+err+')':''),m&&{ncards:m0&&m0.ncards,bub:m.bub,card:m.card});
    if(!ok){L.say(b.errs.length===0,T+'TC-R557lb zero app errors',b.errs.slice(0,3));await b.close();continue;}
    const whole=m.txt.sh<=m.txt.ch+1||/auto|scroll/.test(m.txt.oy);
    L.say(whole&&!/^\d/.test(m.txt.clamp)&&!/ellipsis/.test(m.txt.clamp)&&m.txt.text.length>10&&!m.card.sentence&&/^[1-3] \S+ \S+$/.test(m.card.txt)&&m.card.cutEls===0,
      T+'TC-R557lb2 the sentence is whole in the bubble ("'+m.txt.text.slice(0,70)+'", '+m.txt.sh+' of '+m.txt.ch+', overflow-y '+m.txt.oy+', clamp '+m.txt.clamp+'), and the card reads "'+m.card.txt+'" - no sentence, nothing cut ('+m.card.cutEls+')',{txt:m.txt,card:m.card});
    const same=!!m0.board&&['l','t','w','h'].every(k=>Math.abs(m0.board[k]-m.board[k])<=0.5);
    L.say(clear(m)&&same,T+'TC-R557lb3 the board is never covered: the bubble '+m.bub.t+'-'+m.bub.b+' (tail '+(m.tail&&m.tail.t)+'-'+(m.tail&&m.tail.b)+', '+m.at+') against the board '+m.board.t+'-'+m.board.b+', '+m.hitBoard+' of the top and bottom ranks\' squares hit the bubble, the board '+(same?'unmoved':'MOVED '+JSON.stringify(m0.board)),{bub:m.bub,tail:m.tail,board:m.board,before:m0.board});
    if(tall)L.say(m.at==='above'&&!!m.bar&&Math.abs(m.bub.b-m.bar.t)<=0.5&&m.bub.t>=-0.5&&m.txt.fs>=17.5&&m.txt.fs<=18.5&&!!m.head&&m.head.rank&&m.head.move.length>=2&&/^(?:[+-]?\d+\.\d|-?M\d+)$/.test(m.head.score)&&m.head.close,
      T+'TC-R557lb4 above the board: its bottom '+m.bub.b+' on the eval bar\'s top '+(m.bar&&m.bar.t)+', its top '+m.bub.t+' on the screen, the text '+m.txt.fs+'px, the header "'+(m.head&&m.head.move)+'" '+(m.head&&m.head.score)+' with a close',{bub:m.bub,bar:m.bar,head:m.head});
    else L.say(m.at==='below'&&m.bub.t>=m.board.b-0.5&&!!m.card.box&&m.bub.b<=m.card.box.t+0.5&&m.txt.fs>=17.5&&m.txt.fs<=18.5,
      T+'TC-R557lb4 short room above: the bubble is under the board ('+m.bub.t+'-'+m.bub.b+', the board\'s foot '+m.board.b+', the open card\'s top '+(m.card.box&&m.card.box.t)+'), the text '+m.txt.fs+'px',{bub:m.bub,card:m.card.box,board:m.board});
    // tail: the destination of the line's first move, read off the board
    let dest=-1;if(m0.pos&&m.pos){const ch=[];for(let i=0;i<64;i++)if(m0.pos[i]!==m.pos[i])ch.push(i);const occ=ch.filter(i=>m.pos[i]!=='.');if(occ.length===1)dest=occ[0];}
    const ds=dest>=0?m.sq[dest]:null;const tc=m.tail?(m.tail.l+m.tail.r)/2:null;
    L.say(!!ds&&tc!=null&&tc>=ds.l-0.5&&tc<=ds.r+0.5&&(m.at==='below'?m.tail.t>=m.board.b-0.5:m.tail.b<=m.board.t+0.5),T+'TC-R557lb5 the tail ('+tc+') points at the move\'s square, column '+(ds&&(ds.l+'-'+ds.r))+' (square '+dest+' of the board), its tip off the board',{tail:m.tail,dest:ds});
    // long sentence
    let lg=null,end=null;try{await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="rev-line-bubble-txt"]');const s=t.querySelector('span');const x=document.createElement('span');x.id='g384-long';x.textContent=(' '+s.textContent).repeat(4);t.appendChild(x);t.dispatchEvent(new Event('scroll'));});
      await b.page.waitForTimeout(400);lg=await b.page.evaluate(READ);
      await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="rev-line-bubble-txt"]');t.scrollTop=t.scrollHeight;t.dispatchEvent(new Event('scroll'));});await b.page.waitForTimeout(400);end=await b.page.evaluate(READ);await b.page.evaluate(()=>{const x=document.getElementById('g384-long');if(x)x.remove();});}catch(e){L.note(T+'long: '+String(e).slice(0,150));}
        const grow=!!lg&&!!lg.bub&&(tall?(lg.bub.t<=10&&Math.abs(lg.bub.b-m.bub.b)<=0.5):Math.abs(lg.bub.t-m.bub.t)<=0.5);
    L.say(grow&&lg.txt.sh>lg.txt.ch+1&&/auto|scroll/.test(lg.txt.oy)&&lg.fade===true&&!!end&&end.fade===false&&end.txt.st>0&&clear(lg)&&!!lg.board&&Math.abs(lg.board.t-m.board.t)<=0.5,
      T+'TC-R557lb6 a long sentence: the bubble '+(lg&&lg.bub&&(lg.bub.t+'-'+lg.bub.b))+(tall?' (grown up to the top, its bottom kept)':' (its place kept)')+', the text scrolls inside ('+(lg&&lg.txt&&(lg.txt.sh+' of '+lg.txt.ch))+'), the fade '+(lg&&lg.fade)+' and gone at the end '+(end&&!end.fade)+', the board at '+(lg&&lg.board&&lg.board.t),{lg:lg&&{bub:lg.bub,txt:lg.txt,fade:lg.fade},end:end&&{fade:end.fade,st:end.txt&&end.txt.st}});
    // close / step / card close
    let c1=null,c2=null,c3=null;try{await b.page.click('[data-ct="rev-line-bubble-close"]');await b.settle(400);c1=await b.page.evaluate(READ);
      await b.page.click('[data-ct="rev-line-next"]');await b.settle(700);c2=await b.page.evaluate(READ);
      await b.page.click('[data-ct="rev-line-close"]');await b.settle(500);c3=await b.page.evaluate(READ);}catch(e){L.note(T+'close/step: '+String(e).slice(0,150));}
    L.say(!!c1&&!c1.bub&&!!c1.card&&!!c2&&!!c2.bub&&!!c2.txt&&c2.txt.text!==m.txt.text&&!!c3&&!c3.bub&&c3.ncards===3,
      T+'TC-R557lb7 the bubble\'s close hides it with the card still open ('+(c1&&!!c1.card)+'), the next arrow brings it back with the next note ("'+(c2&&c2.txt&&c2.txt.text.slice(0,50))+'"), the card\'s close takes both away',{c1:c1&&{bub:c1.bub,card:!!c1.card},c2:c2&&c2.txt&&c2.txt.text,c3:c3&&{bub:c3.bub,n:c3.ncards}});
    L.say(m.clHit===true&&!!m.clAfter&&m.clAfter.w>=44-0.5&&m.clAfter.h>=44-0.5,T+'TC-R557lb8 the bubble\'s close is hit at its centre and its tap area is '+(m.clAfter&&(m.clAfter.w+' x '+m.clAfter.h)),m.clAfter);
    L.say(b.errs.length===0,T+'TC-R557lb zero app errors',b.errs.slice(0,3));
    await b.close();}
},'384-review-line-bubble');
