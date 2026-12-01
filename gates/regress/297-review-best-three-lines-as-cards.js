'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62]: every launch here passes ct_pool '3'.
// gates/regress/297-review-best-three-lines-as-cards.js - REVIEW SHOWS THE BEST THREE LINES AS CARDS, EACH WITH ITS IDEA, AND PLAYS ONE OUT.
// US-R261 / TC-R538a..f. #554 B3, jobs/review-shows-the-best-three-lines-and-their-ideas-as-line-cards-2026-12-01 (his card 100, pick A),
// BUILT IN THE READING THAT REMOVES NOTHING, pending his word on the other: the cards come with the engine line (the ⋯ sheet's 'Analyze with
// the engine'), under it in the review band, which scrolls; with the engine line off Review is as it was.
// WHAT IT READS: the bundle under test (CT_APP), the Opera game after 9...b5 (ply 18, White to play), at kunal761 and 320x568.
//  TC-R538a engine line off: no line cards, no numbered arrows - Review as it was.
//  TC-R538b engine line on: three cards, ranked 1, 2, 3, each with a score, a line of four to six moves, and an idea sentence that starts
//           with its own first move (the words come from the line - explainLine and evalWords - never written by hand).
//  TC-R538c the board shows the three first moves as numbered arrows (1, 2, 3).
//  TC-R538d the board's width and top are the same with the cards as without them (the board is sacred: the band scrolls, the board does not).
//  TC-R538e a tap on card 1 plays its first move on the board, the solid triangles step the line on and back, and each move has a note.
//  TC-R538f zero app errors.
// ON THE REAL TREE: 13 pass, 0 fail on trial c9a6d06f092a (e076c0ab's chess.jsx), 1 Dec 2026.
// CONTROL-RECORD: e076c0ab 2026-12-01 total=13 red=6 scope=trial:ea0b95315140 how=#554 B3 the gate as committed at e076c0ab against the tree before the change (8048dc15's chess.jsx, no line cards): TC-R538b, TC-R538c and TC-R538e red at kunal761 and 320x568; TC-R538a, d, f and the font pin green
const L=require('../lib');const R=require('../drive/review');
const read=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];const r=g&&g.getBoundingClientRect();
  const pos=g?[...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?(im.getAttribute('src')||'').slice(-24):'.';}).join('|'):null;
  const cards=[...document.querySelectorAll('[data-ct="rev-line-card"]')].map(c=>({rank:c.getAttribute('data-rank'),moves:(c.querySelector('[data-ct="rev-line-moves"]')||{}).innerText||'',score:((c.querySelector('[data-ct="rev-line-score"]')||{}).innerText||'').trim(),idea:((c.querySelector('[data-ct="rev-line-idea"]')||{}).innerText||'').trim(),note:((c.querySelector('[data-ct="rev-line-note"]')||{}).innerText||'').trim()}));
  return {board:r?{w:+r.width.toFixed(1),top:+r.top.toFixed(1)}:null,pos,cards,arrows:[...document.querySelectorAll('[data-arrow-n]')].map(a=>a.getAttribute('data-arrow-n')).sort().join(','),state:(document.querySelector('[data-ct="rev-lines"]')||{getAttribute:()=>null}).getAttribute('data-state')};});
L.run(async()=>{
  for(const geo of ['kunal761','se']){
    const b=await L.launch({geo,name:'g297-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,18);await b.settle(1200);}catch(e){ok=false;L.note(geo+': review not reached: '+String(e).slice(0,120));}
    const off=await read(b);
    L.say(ok&&!!off.board&&off.cards.length===0&&off.arrows==='','TC-R538a '+geo+': with the engine line off there are no line cards and no numbered arrows (Review as it was)',{cards:off.cards.length,arrows:off.arrows,board:off.board});
    let on=null;try{await R.engineSet(b,true);for(let i=0;i<40;i++){await b.page.waitForTimeout(500);on=await read(b);if(on.state==='ready'||on.state==='none')break;}}catch(e){L.note(geo+': engine line not switched on: '+String(e).slice(0,120));}
    on=on||{cards:[],arrows:''};
    const bare=(s)=>String(s||'').replace(/^\d+(\.\.\.|\.|…)/,'');
    const cardOk=(c,k)=>c.rank===String(k+1)&&/^(?:[+-]?\d+\.\d|-?M\d+|1-0|0-1)$/.test(c.score)&&(()=>{const n=c.moves.trim().split(/\s+/).length;return n>=4&&n<=6;})()&&c.idea.length>10&&c.idea.indexOf(bare(c.moves.trim().split(/\s+/)[0]))===0;
    L.say(on.cards.length===3&&on.cards.every(cardOk),'TC-R538b '+geo+': three line cards, ranked 1-3, each with a score, a line of four to six moves and an idea that starts with its own first move',on.cards);
    L.say(on.arrows==='1,2,3','TC-R538c '+geo+': the board shows the three first moves as numbered arrows ('+(on.arrows||'none')+')');
    L.say(!!off.board&&!!on.board&&Math.abs(on.board.w-off.board.w)<0.5&&Math.abs(on.board.top-off.board.top)<0.5,'TC-R538d '+geo+': the board keeps its width and top with the cards ('+JSON.stringify(off.board)+' -> '+JSON.stringify(on.board)+')');
    let s1=null,s2=null,s0=null;
    try{await b.page.locator('[data-ct="rev-line-card"][data-rank="1"] [role="button"]').click();await b.settle(700);s1=await read(b);
      await b.page.locator('[data-ct="rev-line-next"]').click();await b.settle(500);s2=await read(b);
      await b.page.locator('[data-ct="rev-line-prev"]').click();await b.settle(500);s0=await read(b);}catch(e){L.note(geo+': the line could not be played: '+String(e).slice(0,120));}
    const n1=s1&&s1.cards[0]?s1.cards[0].note:'',n2=s2&&s2.cards[0]?s2.cards[0].note:'';
    L.say(!!s1&&!!s2&&!!s0&&s1.pos!==on.pos&&s2.pos!==s1.pos&&s0.pos===s1.pos&&n1.length>3&&n2.length>3&&n1!==n2,'TC-R538e '+geo+': a tap on card 1 plays its first move, the triangles step the line on and back, and each move has its own note ("'+n1+'" / "'+n2+'")',{played:s1&&s1.pos!==on.pos,stepped:s2&&s1&&s2.pos!==s1.pos,back:s0&&s1&&s0.pos===s1.pos});
    L.say(b.errs.length===0,'TC-R538f '+geo+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'297-review-best-three-lines-as-cards');
