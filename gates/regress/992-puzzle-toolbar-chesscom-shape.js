'use strict';
// gates/regress/992-puzzle-toolbar-chesscom-shape.js (placeholder number; the lead numbers it)
// TC-R555l17 (jobs/app-audit-findings-2026-11-11, AUD-L17; his answer 'chesscom' on B10-PUZZLE-SCREEN: "chess.com shape: ... a bottom
// toolbar: Hint, Show, Reset small on the left, big Back and Next on the right, 10 apart").
//
// Before #555 the upright puzzle row was five equal buttons (about 69x44) 6 apart: Previous move, Hint, Show, Reset, Next move. On every
// upright phone column, in Start training (nothing played) and after the solve, the row's buttons are read BY THEIR NAMES (aria-label;
// the RowBtn names are #550's, not this build's):
//   a  the order left to right is Hint, Show move, Reset, Previous move, Next move
//   b  Hint, Show and Reset are small: each 44 wide (within 1) and 44 tall
//   c  Back and Next are big: each wider than 60 and at least 1.4 times a small one, 44 tall
//   d  neighbours are 10 apart (within 0.6), Reset to Back at least 10
//   e  the row is inside the screen and the board is where it was before the change (BOARD_TOP, measured on the tree before, trial
//      20b0... see the CONTROL-RECORD) - the toolbar's shape must not move the board
// KNOW ITS LIMIT: the answer's other half - the feedback line directly under the board - is NOT built: his later q13 pick (8 Dec 2026,
// "after a solve the verdict keeps the whole card") placed the verdict in the card at the top, and the two are put to him as a question.
const L=require('../lib');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G992_GEOS||'kunal761,390,kunal,se').split(',');
const BOARD_TOP={kunal761:173,'390':217,kunal:104,se:104};
const NAMES=['Hint','Show move','Reset','Previous move','Next move'];
const read=(b)=>b.page.evaluate((N)=>{const row=document.querySelector('[data-ct="pz-row"]');if(!row)return null;
  const bs=[...row.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>0).map(e=>{const r=e.getBoundingClientRect();return {n:e.getAttribute('aria-label'),x:r.x,r:r.right,w:r.width,h:r.height,y:r.y,b:r.bottom};}).sort((a,c)=>a.x-c.x);
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  return {vw:innerWidth,vh:innerHeight,bs,board:g?g.getBoundingClientRect().top:null};},NAMES);
L.run(async()=>{
  for(const geo of GEOS){const b=await L.launch({geo,name:'g992-'+geo});await b.open();
    for(const st of ['train','train-solved']){let err=null,m=null;
      try{await Z.states[st](b);await b.settle(900);m=await read(b);}catch(e){err=String(e).slice(0,160);}
      const tag=geo+' '+st+': ';
      L.say(!err&&!!m&&m.bs.length===5,tag+'TC-R555l17 DENOMINATOR the puzzle row is up with five buttons ('+(m&&m.bs.length)+')',{err});
      if(!m||m.bs.length!==5)continue;
      const order=m.bs.map(x=>x.n);
      L.say(order.join('|')===NAMES.join('|'),tag+'TC-R555l17a left to right: Hint, Show move, Reset, Previous move, Next move ('+order.join(', ')+')',order);
      const sm=m.bs.slice(0,3),bg=m.bs.slice(3);
      L.say(sm.every(x=>Math.abs(x.w-44)<1&&Math.abs(x.h-44)<1),tag+'TC-R555l17b Hint, Show and Reset are small, 44x44 ('+sm.map(x=>Math.round(x.w*10)/10+'x'+Math.round(x.h*10)/10).join(', ')+')',sm);
      L.say(bg.every(x=>x.w>60&&x.w>=1.4*44&&Math.abs(x.h-44)<1),tag+'TC-R555l17c Back and Next are big, each over 60 wide and 44 tall ('+bg.map(x=>Math.round(x.w*10)/10+'x'+Math.round(x.h*10)/10).join(', ')+')',bg);
      const gaps=m.bs.slice(1).map((x,i)=>Math.round((x.x-m.bs[i].r)*10)/10);
      L.say(Math.abs(gaps[0]-10)<0.6&&Math.abs(gaps[1]-10)<0.6&&gaps[2]>=10-0.6&&Math.abs(gaps[3]-10)<0.6,tag+'TC-R555l17d the buttons are 10 apart, Reset to Back at least 10 (gaps '+gaps.join(', ')+')',gaps);
      L.say(m.bs[0].x>=-0.5&&m.bs[4].r<=m.vw+0.5&&m.bs.every(x=>x.b<=m.vh+0.5)&&m.board!=null&&Math.abs(m.board-BOARD_TOP[geo])<1,tag+'TC-R555l17e the row is on screen and the board\'s top is where it was before ('+(m.board!=null?Math.round(m.board*10)/10:'none')+', was '+BOARD_TOP[geo]+')',{board:m.board});
    }
    L.say(b.errs.length===0,geo+': TC-R555l17 zero app errors',b.errs.slice(0,3));
    await b.close();}
},'992-puzzle-toolbar-chesscom-shape');
