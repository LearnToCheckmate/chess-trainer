// gates/regress/411-strategy-flip.js - STRATEGY GETS FLIP, WHERE IT SITS ON TACTICS (batch 18 TS4, Desk 238 follow-up).
//
// jobs/strategy-gets-flip-where-it-sits-on-tactics-2026-12-21: "Add Flip to Strategy's icon row in the place it has on Tactics (the third slot,
// the same icon and RowBtn), upright and sideways; the row keeps its height, so the count row stays put between the tabs (his Desk 238 A). A tap
// turns Strategy's board, its letters and numbers with it, and leaves the idea's text as it is; the flip holds while he moves between ideas
// until he flips back." Closes on "on Strategy, upright and sideways, Flip sits where it sits on Tactics; a tap flips the board and its
// letters; the count row does not move between the tabs". At kunal761, 320x568, 761x375 and 568x320 (CT_G411_GEOS narrows; a scoped run is never the whole gate):
//  TC-TS4a PRECONDITION Tactics is up and its Flip found (the rectangle Strategy's must equal).
//  TC-TS4b Strategy has a Flip: 44 tall, at least 44 wide, drawn with an icon (no words), in the SAME rectangle as Tactics' (l, t, w, h).
//  TC-TS4c a tap flips the board: the squares are read (the first and last square's rank and file letters and what stands on the first square), not the button.
//  TC-TS4d the board did not move or resize on the tap, nor between the tabs, and the idea's text did not change.
//  TC-TS4e the count row did not move between the tabs, and the icon row kept its height (44).
//  TC-TS4f the flip holds on the next idea, and a second tap turns it back to the first reading.
//  TC-TS4g the count row is three buttons - Previous idea, 'Idea 1 of N, <title>: choose an idea', Next idea - each 44 tall, at least 44 wide and none
//          overlapping, and sideways Previous and Next under 330 of column are triangles only, as TS3 built them (words drawn from 330).
//          RE-KEYED batch 18 #557 B8 (LY21's gap 2, the app audit of 23 Dec 2026): it asked for exactly TWO buttons, because Strategy's count was plain
//          words; the count is a button that opens the idea list now, as Tactics' count opens the motif list (gate 430 taps it). Nothing else moved.
// CONTROL-RECORD: f4d26a69 2026-12-21 total=33 red=12 scope=trial:6ff0dee2729b how=THE TREE BEFORE (HEAD~1 chess.jsx, no Strategy Flip): TC-TS4b x4 (no Flip button on Strategy), c x4 (the board cannot turn), f x4 (the flip cannot hold or turn back) at all four sizes; a, d, e, g and zero-errors green; the TS4 tree (trial e811073818f3) 33/0
// CONTROL-RECORD: ce712c8f 2026-12-23 total=33 red=4 scope=trial:32bdcdfefcff how=batch 18 B8, TC-TS4g re-keyed, THE TREE BEFORE LY21's gap (b6eb08c4's chess.jsx, Strategy's count plain words in a box that is not a button): TC-TS4g red at all four sizes - the count row is two buttons, Previous idea and Next idea - and the other 29 lines green; the fixed tree (trial f963391848da) 33/0
// CONTROL-RECORD: b7e9fe0f 2026-12-23 total=33 red=1 scope=trial:3755ee69d96f how=batch 18 B8, TC-TS4g's other half, THE WORDS DRAWN AT EVERY SIDEWAYS WIDTH (e9ea1668's chess.jsx with the word span of _nb drawn always, the button widths as they are): TC-TS4g red at 568x320 alone, where Previous and Next, 44 wide in a 236 column, carry their words; every control before had left this half green; 32/1
const L=require('../lib');const D=require('../drive/lesson');
const GEOS=(process.env.CT_G411_GEOS||'kunal761,se,w761h375,w568h320').split(',');
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1&&r.height<1)return null;return {l:r1(r.left),t:r1(r.top),w:r1(r.width),h:r1(r.height)};};
  const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none';};
  const q=k=>document.querySelector('[data-ct="'+k+'"]');
  const g=q('tactics-board');const sq=g?[...g.children].filter(c=>c.getBoundingClientRect().width>5):[];
  const lab=e=>e?[...e.querySelectorAll('span')].filter(s=>/^[a-h1-8]$/.test((s.innerText||'').trim())).map(s=>(s.innerText||'').trim()).join(''):null;
  const row=q('tactics-row'),crow=q('tactics-count-row');
  const btns=el=>el?[...el.querySelectorAll('button')].filter(vis).map(b=>({a:b.getAttribute('aria-label')||'',txt:(b.innerText||'').trim(),...R(b)})):[];
  const navs=[...document.querySelectorAll('[data-ct="strat-prev"],[data-ct="strat-next"],[data-ct="tactics-prev"],[data-ct="tactics-next"]')].filter(vis);   // a tree that draws no count row (320x568 before LY24's short-phone part) gives the top row's Previous and Next: two buttons, so TC-TS4g is red there
  const flips=[...document.querySelectorAll('[data-ct="tactics-flip"]')].filter(vis);
  const txt=q('tactics-strat-text')||q('tactics-idea');
  return {vw:innerWidth,vh:innerHeight,board:R(g),n:sq.length,first:lab(sq[0]),last:lab(sq[63]),firstHtml:sq[0]?sq[0].innerHTML.length+':'+(sq[0].querySelector('svg,img')?(sq[0].querySelector('svg,img').outerHTML.length):0):null,
    flip:flips.length?{...R(flips[0]),txt:(flips[0].innerText||'').trim(),n:flips.length}:null,row:R(row),rowBtns:btns(row),crow:R(crow)||R(navs[0]),crowBtns:crow?btns(crow):navs.map(b=>({a:b.getAttribute('aria-label')||'',txt:(b.innerText||'').trim(),...R(b)})),
    col:R(document.querySelector('[data-ct="tactics-below"]')),text:txt?(txt.innerText||'').replace(/\s+/g,' ').trim().slice(0,80):null};};
const same=(a,c)=>!!a&&!!c&&Math.abs(a.l-c.l)<=0.5&&Math.abs(a.t-c.t)<=0.5&&Math.abs(a.w-c.w)<=0.5&&Math.abs(a.h-c.h)<=0.5;
const clickText=(b,t)=>b.page.evaluate(t=>{const e=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').trim()===t);e&&e.click();return !!e;},t);
const clickCt=(b,k)=>b.page.evaluate(k=>{const e=[...document.querySelectorAll('[data-ct="'+k+'"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&getComputedStyle(x).visibility!=='hidden';});e&&e.click();return !!e;},k);
L.run(async()=>{
  for(const geo of GEOS){const b=await L.launch({geo,name:'g411-'+geo});let t=null,s0=null,s1=null,s2=null,s3=null,err=null;
    try{await b.open();await D.states['tactics'](b);await b.settle(1000);t=await b.page.evaluate(READ);
      await clickText(b,'Strategy');await b.settle(800);s0=await b.page.evaluate(READ);
      await clickCt(b,'tactics-flip');await b.settle(500);s1=await b.page.evaluate(READ);
      await clickCt(b,'strat-next');await b.settle(500);s2=await b.page.evaluate(READ);
      await clickCt(b,'tactics-flip');await b.settle(500);s3=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
    const P=geo+' strategy: ';
    const up=!!t&&!!t.flip&&!!t.board&&!!s0&&!!s1&&!!s2&&!!s3;
    L.say(up,P+'TC-TS4a PRECONDITION Tactics up with its Flip ('+(t&&t.flip&&[t.flip.l,t.flip.t,t.flip.w,t.flip.h].join(','))+'), Strategy read in four states'+(err?' ('+err+')':''),t);
    if(!up){L.say(b.errs.length===0,P+'TC-TS4 zero app errors',b.errs.slice(0,3));await b.close();continue;}
    // (b) the button
    {const f=s0.flip;const ok=!!f&&f.n===1&&Math.abs(f.h-44)<=0.5&&f.w>=43.5&&f.txt===''&&same(f,t.flip);
      L.say(ok,P+'TC-TS4b Strategy\'s Flip is '+(f&&f.w+'x'+f.h)+' at ('+(f&&f.l)+','+(f&&f.t)+'), no words ("'+(f&&f.txt)+'"), and Tactics\' is '+(t.flip.w+'x'+t.flip.h)+' at ('+t.flip.l+','+t.flip.t+') - the same slot',{s:f,t:t.flip});}
    // (c) the squares turn
    {const ok=s0.n===64&&s0.first&&s0.first.includes('8')&&s0.last&&s0.last.includes('h')&&s1.first&&s1.first.includes('1')&&!s1.first.includes('8')&&s1.last&&s1.last.includes('a')&&!s1.last.includes('h')&&s1.firstHtml!==s0.firstHtml;
      L.say(ok,P+'TC-TS4c a tap turns the board: first square "'+s0.first+'" -> "'+s1.first+'", last "'+s0.last+'" -> "'+s1.last+'", what stands on the first square '+s0.firstHtml+' -> '+s1.firstHtml,{s0:[s0.first,s0.last,s0.firstHtml],s1:[s1.first,s1.last,s1.firstHtml]});}
    // (d) the board and the text
    {const ok=same(s0.board,s1.board)&&same(s1.board,s2.board)&&same(s2.board,s3.board)&&s0.text===s1.text;
      L.say(ok,P+'TC-TS4d the board did not move or resize on the taps ('+[s0.board,s1.board,s2.board,s3.board].map(x=>x&&[x.l,x.t,x.w,x.h].join(',')).join(' | ')+') and the idea\'s text is unchanged ("'+(s0.text||'').slice(0,30)+'" / "'+(s1.text||'').slice(0,30)+'")',{s0:s0.board,s1:s1.board,s2:s2.board,s3:s3.board});}
    // (e) the count row and the icon row
    {const ok=same(t.crow,s0.crow)&&same(s0.crow,s1.crow)&&!!s0.row&&Math.abs(s0.row.h-44)<=0.5&&same(t.row,s0.row);
      L.say(ok,P+'TC-TS4e the count row did not move between the tabs ('+[t.crow,s0.crow,s1.crow].map(x=>x&&[x.l,x.t,x.w,x.h].join(',')).join(' | ')+') and the icon row is '+(s0.row&&s0.row.h)+' tall at the same place ('+same(t.row,s0.row)+')',{t:t.crow,s0:s0.crow});}
    // (f) the flip holds on the next idea, a second tap turns it back
    {const ok=s2.first&&s2.first.includes('1')&&s2.last&&s2.last.includes('a')&&s3.first===s0.first&&s3.last===s0.last&&s3.firstHtml!==s2.firstHtml;
      L.say(ok,P+'TC-TS4f the flip holds on the next idea (first "'+s2.first+'", last "'+s2.last+'") and a second tap turns it back ("'+s3.first+'", "'+s3.last+'")',{s2:[s2.first,s2.last],s3:[s3.first,s3.last]});}
    // (g) the count row is three buttons, none overlapping, and the triangles under 330 are untouched
    {const c=s0.crowBtns;const words=!!s0.col&&s0.col.w>=330;const sideways=s0.vw>s0.vh;const over=c.some((x,i)=>i>0&&x.l<c[i-1].l+c[i-1].w-0.5);
      const ok=c.length===3&&c[0].a==='Previous idea'&&/^Idea 1 of \d+, .+: choose an idea$/.test(c[1].a)&&c[2].a==='Next idea'&&c.every(x=>Math.abs(x.h-44)<=0.5&&x.w>=43.5)&&!over&&(!sideways||(words?(/Previous/.test(c[0].txt)&&/Next/.test(c[2].txt)):(c[0].txt===''&&c[2].txt==='')));
      L.say(ok,P+'TC-TS4g the count row is '+c.length+' buttons ['+c.map(x=>x.a+' "'+x.txt.replace(/\s+/g,' ')+'" '+x.w+'x'+x.h).join(', ')+']'+(over?' OVERLAPPING':'')+', column '+(s0.col&&s0.col.w)+(sideways?' - words '+(words?'drawn':'not drawn')+' on Previous and Next':' (upright)'),c);}
    L.say(b.errs.length===0,P+'TC-TS4 zero app errors',b.errs.slice(0,3));
    await b.close();}
  L.done();
});
