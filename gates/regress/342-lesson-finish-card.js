'use strict';
// gates/regress/342-lesson-finish-card.js (placeholder number; the lead numbers it)
// TC-R555l12 (jobs/app-audit-findings-2026-11-11, AUD-L12; his answer 'card' on B10-LESSON-FINISH: "A finish card over the lower panel:
// Complete, lines learned 1 of 4, Next lesson and Practice again as two 48 high buttons").
//
// Before #555 a finished lesson said so only in the note box ('🎉 Complete! ... Lines learned: 1/4. 1…' cut, with a 'more' chip) and
// the lower panel stood empty. On every upright phone column, the Italian Game played through in practice (gates/drive/lesson.js
// practice-complete; four lines, so the line count shows), read by the card's WORDS:
//   a  a card says Complete! and 'Lines learned N of M' (M the lesson's line count, 4 for the Italian Game)
//   b  it carries Practice again and Next lesson side by side, each at least 48 tall, wholly on the screen above the bottom inset
//   c  it covers no square: its top is at or below the board's bottom (taller than 600; on 320x568 the overlap is read and printed)
//   d  the board does not move: its rect with the card up equals its rect after the card's X closes it, and the X gives the lesson back
//   e  Next lesson opens the next lesson of the group (its name differs; the card is gone); Practice again restarts the line (card gone,
//      no Complete! in the note)
//   f  the X's glyph is the row's word size (its Range box within 1px of the words'), gate 26's invariant 2 on this row (#555 B2)
//   g  [batch 17 B4, LS1; jobs/the-lesson-finish-card-clips-practice-again-at-320-2026-12-14] every button on the card is WHOLE: neither
//      it nor anything inside it has a scrollWidth over its clientWidth (#556 at 320x568: 'Practice again' 124 in 110, centred so no
//      ellipsis drew: the replay glyph sliced off the left and 'Practice agair'), and its ink (a Range over its contents) lies inside its box
//   h  [LS1] the moves line above the footer is not cut by the card: either the card's top is at or below the line's bottom, or the line
//      is not painted while the card is up (#556 at 320x568: card top 474 inside the line's 466..496, the line's '6' and its last
//      characters left as slivers beside and above the card); and after the card's X the line is painted again
// CONTROL-RECORD: 454980b3 2026-12-09 total=32 red=19 scope=trial:00bbd4aee66e how=(run at cfbd31b1) #555 B2, THE TREE BEFORE (c82411db's chess.jsx): Complete! is a note with a 'more' chip and no card - a, b, c (where asserted), d and both e lines red; the denominator and error lines green
// CONTROL-RECORD: 31e3e40b 2026-12-09 total=18 red=2 scope=env:CT_G994_GEOS=kunal761,se how=#555 B2, TC-R555l12f: THE TREE BEFORE (the head 215ed908's chess.jsx, trial 7a87fe762f20: the X at fontSize 17) - TC-R555l12f red at kunal761 and se (glyph box 19 against the words' 17, 17); the fix (trial de46159f5673) 36/0 at all four phones
// CONTROL-RECORD: 8c3942aa 2026-12-14 total=48 red=3 scope=trial:292011995a53 how=batch 17 B4 LS1: the #556 bundle (the tree before: 'Practice again' 15px with its glyph, padding 10, no hiding of the moves line) - TC-R555l12g red at se ('Practice again' over by 14, ink 15.8..134.2 in 19..131) and TC-R555l12h red at se (card top 474 in the line's 466.1..496.1) and kunal (585 in 559.4..589.4); every other line green, including g and h at kunal761 and 390. The fix (trial 4b567fec7c95) 48/0
// SELECTOR-OPENED: lesson-finish reading=presence B6 batch 17: TC-R555l12a matches the card's words (Complete!, Lines learned N of 4) read through this hook; the gone reads (l12d, l12e) sit behind that presence
// SELECTOR-OPENED: lesson-finish-close reading=nav B6 batch 17: clicked; on absence the card stays and TC-R555l12d (!m2.card) is red
// SELECTOR-OPENED: lesson-finish-next reading=nav B6 batch 17: clicked; on absence the click throws, m3 stays null and TC-R555l12e is red
// SELECTOR-OPENED: lesson-finish-again reading=nav B6 batch 17: clicked; on absence the click throws, m4 stays null and TC-R555l12e is red
const L=require('../lib');const D=require('../drive/lesson');
const GEOS=(process.env.CT_G994_GEOS||'kunal761,390,kunal,se').split(',');
const read=(b)=>b.page.evaluate(()=>{const c=document.querySelector('[data-ct="lesson-finish"]');const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom,r:r.right,t:(e.innerText||'').replace(/\s+/g,' ').trim()};};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const gh=e=>{if(!e)return null;const rg=document.createRange();rg.selectNodeContents(e);const r=rg.getBoundingClientRect();return Math.round(r.height*10)/10;};   /* the glyph's own box (a Range over the button's contents), not the button's: CLAUDE.md, a container is not its contents */
  const ink=e=>{const rg=document.createRange();rg.selectNodeContents(e);const r=rg.getBoundingClientRect();return {l:+r.left.toFixed(1),r:+r.right.toFixed(1)};};
  const bs=c?[...c.querySelectorAll('button')].map(e=>({...R(e),gh:gh(e),lab:e.getAttribute('aria-label')||'',sw:Math.max(e.scrollWidth-e.clientWidth,...[...e.querySelectorAll('*')].map(k=>k.scrollWidth-k.clientWidth)),cw:0,ink:ink(e)})):[];
  const ml=document.querySelector('[data-ct="lesson-moves-line"]');
  const title=[...document.querySelectorAll('div,span')].find(e=>/^Close$/.test(e.getAttribute('aria-label')||''));
  return {vw:innerWidth,vh:innerHeight,card:R(c),bs,board:R(g),ml:ml?{...R(ml),vis:getComputedStyle(ml).visibility}:null,name:((document.querySelector('[data-ct="lesson-name"]')||{}).innerText||'')+'|'+(document.body.innerText||'').replace(/\s+/g,' ').slice(0,160),
    note:((document.querySelector('[data-ct="lesson-note"]')||{}).innerText||'').replace(/\s+/g,' ')};});
L.run(async()=>{
  for(const geo of GEOS){const b=await L.launch({geo,name:'g994-'+geo});await b.open();let err=null,m=null;
    const inset=geo==='kunal761'?31:0;
    try{await D.states['practice-complete'](b);await b.settle(1200);m=await read(b);}catch(e){err=String(e).slice(0,160);}
    L.say(!err&&!!m&&!!m.board,geo+': TC-R555l12 DENOMINATOR the Italian Game is played through in practice with a board on screen',{err});
    if(!m||!m.board){await b.close();continue;}
    L.say(!!m.card&&/Complete!/.test(m.card.t)&&/Lines learned \d+ of 4\b/.test(m.card.t),geo+': TC-R555l12a a card says Complete! and Lines learned N of 4 ('+(m.card?m.card.t.slice(0,70):'no card')+')',m.card);
    const again=m.bs.find(x=>/Practice again/.test(x.t)),next=m.bs.find(x=>/^Next lesson/.test(x.t));
    L.say(!!again&&!!next&&again.h>=48-0.5&&next.h>=48-0.5&&Math.abs(again.y-next.y)<1&&again.x>=-0.5&&next.r<=m.vw+0.5&&Math.max(again.b,next.b)<=m.vh-inset+0.5,
      geo+': TC-R555l12b Practice again and Next lesson side by side, each at least 48 tall, on screen above the bottom inset ('+[again,next].map(x=>x?Math.round(x.w)+'x'+Math.round(x.h*10)/10+' at '+Math.round(x.y)+'..'+Math.round(x.b):'missing').join(', ')+')',{again,next});
    const over=m.card?Math.round((m.board.b-m.card.y)*10)/10:null;
    if(m.vh>600)L.say(!!m.card&&over<=0.5,geo+': TC-R555l12c the card covers no square: its top '+(m.card&&Math.round(m.card.y*10)/10)+' is at or below the board\'s bottom '+Math.round(m.board.b*10)/10,{over});
    else L.note(geo+': TC-R555l12c not asserted under 600 tall: the card overlaps the board by '+over+' (top '+(m.card&&Math.round(m.card.y))+', board bottom '+Math.round(m.board.b)+')');
    // f [#555 B2, gate 26 invariant 2 (TC-INV-02a: one glyph height across a row)]: the X is drawn at the row's word size, so its glyph box
    //   is the words' height within 1px (it was 17px type beside 15px words: a 19px box beside 17px ones).
    const xb=m.bs.find(x=>x.lab==='Close'),wds=m.bs.filter(x=>x.lab!=='Close');
    L.say(!!xb&&wds.length>=2&&wds.every(w=>Math.abs(w.gh-xb.gh)<=1),geo+': TC-R555l12f the X is the row\'s word size: its glyph box '+(xb&&xb.gh)+'px against the words\' '+wds.map(w=>w.gh).join(', ')+'px, within 1px',{x:xb,words:wds.map(w=>({t:w.t,gh:w.gh}))});
    L.say(m.bs.length>=3&&m.bs.every(x=>x.sw<=0.5&&x.ink.l>=x.x-0.5&&x.ink.r<=x.r+0.5),geo+': TC-R555l12g every button on the card is whole ('+m.bs.map(x=>(x.lab||x.t)+' over by '+x.sw+', ink '+x.ink.l+'..'+x.ink.r+' in '+Math.round(x.x*10)/10+'..'+Math.round(x.r*10)/10).join('; ')+')',m.bs);
    const mlOver=!!m.card&&!!m.ml&&m.ml.b>m.card.y+0.5;
    L.say(!!m.card&&!!m.ml&&m.ml.h>0&&(!mlOver||m.ml.vis==='hidden'),geo+': TC-R555l12h the card (top '+(m.card&&Math.round(m.card.y*10)/10)+') does not cut the moves line ('+(m.ml&&(Math.round(m.ml.y*10)/10+'..'+Math.round(m.ml.b*10)/10+', '+m.ml.vis))+(mlOver?', overlapped so not painted':', clear of it')+')',{card:m.card,ml:m.ml});
    const b1=m.board;try{await b.page.click('[data-ct="lesson-finish-close"]');await b.settle(500);}catch(e){}
    const m2=await read(b);
    L.say(!!m2.ml&&m2.ml.h>0&&m2.ml.vis==='visible',geo+': TC-R555l12h after the X the moves line is painted ('+(m2.ml&&m2.ml.vis)+')',m2.ml);
    L.say(!m2.card&&!!m2.board&&Math.abs(m2.board.y-b1.y)<0.5&&Math.abs(m2.board.w-b1.w)<0.5,geo+': TC-R555l12d the X closes the card and the board did not move (top '+Math.round(b1.y*10)/10+' -> '+(m2.board&&Math.round(m2.board.y*10)/10)+', width '+Math.round(b1.w*10)/10+' -> '+(m2.board&&Math.round(m2.board.w*10)/10)+')',{before:b1,after:m2.board});
    // e: Next lesson, then Practice again on a fresh Complete!
    let nm0=m.name,m3=null;try{await D.states['practice-complete'](b);await b.settle(900);await b.page.click('[data-ct="lesson-finish-next"]');await b.settle(1200);m3=await read(b);}catch(e){err=String(e).replace(/\u001b\[\d+m/g,'').slice(0,700);}
    L.say(!!m3&&!m3.card&&!/Italian Game/.test(m3.name.split('|')[1].slice(0,60)),geo+': TC-R555l12e Next lesson opens the next lesson of the group and the card is gone ('+(m3&&m3.name.split('|')[1].slice(0,60))+')',{err});
    let m4=null;try{await D.states['practice-complete'](b);await b.settle(900);await b.page.click('[data-ct="lesson-finish-again"]');await b.settle(1000);m4=await read(b);}catch(e){err=String(e).replace(/\u001b\[\d+m/g,'').slice(0,700);}
    L.say(!!m4&&!m4.card&&!/Complete!/.test(m4.note),geo+': TC-R555l12e Practice again restarts the line: no card, no Complete! in the note ('+(m4&&m4.note.slice(0,50))+')',{err});
    L.say(b.errs.length===0,geo+': TC-R555l12 zero app errors',b.errs.slice(0,3));
    await b.close();}
},'342-lesson-finish-card');
