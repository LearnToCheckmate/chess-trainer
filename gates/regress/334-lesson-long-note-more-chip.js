'use strict';
// gates/regress/334-lesson-long-note-more-chip.js - A LESSON NOTE THAT STILL SCROLLS SAYS SO WITH ITS 'MORE' CHIP, AND A TAP OPENS IT WHOLE;
// THE BOARD KEEPS ITS SIZE AND TOP. TC-R555ln-a..f.
//
// WHY [#555 B2; jobs/a-lesson-note-taller-than-its-box-scrolls-in-a-three-line-window-aud-l13-2026-12-01, AUD-L13]: #554 seat B4 let the demo
// note grow by whole lines into the moves panel's slack (gate 316). At kunal761 the three long notes are whole; at 320x568 the slack is one
// line, so Back-Rank Mate's note (172 of text in 77) and King's Gambit's (115 in 77) still scroll. His answer C on question 147 (7:05pm EST
// Mon 7 Dec 2026): 'keep the board and let the two notes scroll behind a more chip'. No layout change is wanted, so what this gate holds is the
// chip: gate 316 accepts 'still scrolling with no free line left' at 320x568 and never looked at whether the scrolling is SAID - a note cut
// with no sign is the silent clip CLAUDE.md warns of ('when something is cut off, assert WHICH THING DID THE CUTTING').
// WHAT IT READS: the bundle under test at kunal761 and 320x568 (se), gates/drive/lesson.js states longnote (Back-Rank Mate at ply 1),
// gambit-demo-end (King's Gambit) and endgame-demo-end (King and Queen Mate), plus the same lesson stepped back to ply 0 (no note) for the
// board's reference. The note box, its scrolling text and the chip by their hooks (lesson-note, its first child, lesson-note-more), all of which
// predate this gate; the board as the widest 8-column grid.
//  TC-R555ln-a DENOMINATOR the note is up and the board measured; at 320x568 at least one note still scrolls (so the chip lines can fail);
//  TC-R555ln-b a note that scrolls (scrollHeight over clientHeight) draws its 'more' chip, painted on screen inside the note box, and the chip's
//              text reads 'more';
//  TC-R555ln-c a note that is whole draws no chip (the sign means something);
//  TC-R555ln-d tapping a scrolling note opens the note sheet (lesson-note-sheet) holding the whole note: at least 90% of the box's words
//              (three letters and up) are in the sheet, and the sheet's own box shows all of it (its scrollHeight within its clientHeight, or the last character reachable);
//  TC-R555ln-e the board's box (top, left, width) is the board's box at ply 0 of the same lesson (his C: the board keeps its size and top);
//  TC-R555ln-f zero app errors.
// KNOW ITS LIMIT: headless Chromium; the practice-phase note (three-line box) is gate 11's; the sheet is read for containing the note's text,
// not for its wording.
// CONTROL-RECORD: 8f7d86e1 2026-12-08 total=28 red=2 scope=trial:43dc1319000c how=(run at 61e6aa48) #555 B2: the more chip never drawn (break 555-ln-no-more-chip on ba9c9e66's chess.jsx) - TC-R555ln-b red for Back-Rank Mate and King's Gambit at 320x568 (172 and 115 of text in 77, NO CHIP); the tree itself (trial ae5c10b7f4db) 28/0. There is no tree before: the chip shipped at #554, so the control is the mutant
const L=require('../lib');const LS=require('../drive/lesson');
const ST=[['longnote',b=>LS.states.longnote(b)],['gambit-demo-end',b=>LS.states['gambit-demo-end'](b)],['endgame-demo-end',b=>LS.states['endgame-demo-end'](b)]];
const read=(b)=>b.page.evaluate(()=>{const R=e=>{const q=e.getBoundingClientRect();return {t:+q.top.toFixed(1),b:+q.bottom.toFixed(1),l:+q.left.toFixed(1),r:+q.right.toFixed(1),w:+q.width.toFixed(1),h:+q.height.toFixed(1)};};
  const brd=[...document.querySelectorAll('div')].filter(d=>(d.getAttribute('style')||'').indexOf('repeat(8')>=0&&d.getBoundingClientRect().width>0).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  /* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: the note is the white bubble, in the room above the board; a note longer than the room scrolls INSIDE the bubble and the sign that
     it does is the bubble's fade at its foot (lesson-bubble-fade), as Review's; the whole note is reached by scrolling the bubble (no sheet). So box =
     the bubble, inner = its text, chip = its fade; ln-d scrolls the text to its end. WAS: the dark box, its more chip and the note sheet. */
  const box=document.querySelector('[data-ct="lesson-bubble"]')||document.querySelector('[data-ct="lesson-note"]'),inner=document.querySelector('[data-ct="lesson-bubble-txt"]')||(box&&box.firstElementChild),chip=document.querySelector('[data-ct="lesson-bubble-fade"]');
  let chipR=null;if(chip){const q=chip.getBoundingClientRect();const st=getComputedStyle(chip);chipR=Object.assign(R(chip),{vis:q.width>1&&q.height>1&&st.visibility!=='hidden'&&st.display!=='none'&&+st.opacity>0.5,txt:(chip.innerText||'').trim()});}
  return {board:brd?R(brd):null,box:box?R(box):null,inner:inner?{sh:inner.scrollHeight,ch:inner.clientHeight}:null,txt:inner?(inner.innerText||'').replace(/\s+/g,' ').trim():'',chip:chipR,vh:innerHeight,vw:innerWidth};});
L.run(async()=>{let scrolledAtSe=0;
  for(const gk of ['kunal761','se'])for(const [nm,go] of ST){const T='TC-R555ln '+gk+' '+nm;const b=await L.launch(L.geoOpts({geo:gk,name:'g996-'+nm+'-'+gk}));await b.open();
    let ok=true,r1=null,r0=null,sheet=null;
    try{await go(b);await b.settle(800);r1=await read(b);}catch(e){ok=false;L.note(gk+' '+nm+': '+String(e).slice(0,140));}
    const scrolls=!!r1&&!!r1.inner&&r1.inner.sh>r1.inner.ch+1;if(gk==='se'&&scrolls)scrolledAtSe++;
    L.say(ok&&!!r1&&!!r1.inner&&!!r1.board&&r1.txt.length>20,T.replace('ln ','ln-a ')+' DENOMINATOR the note is up ('+(r1&&r1.inner?r1.inner.sh+' of text in '+r1.inner.ch:'none')+') and the board measured',r1&&{inner:r1.inner,board:r1.board});
    if(scrolls){const c=r1.chip,bx=r1.box;
      L.say(!!c&&c.vis&&c.t>=bx.t-0.5&&c.b<=bx.b+0.5&&c.l>=bx.l-0.5&&c.r<=bx.r+0.5&&c.b<=r1.vh+0.5&&c.r<=r1.vw+0.5,T.replace('ln ','ln-b ')+' the note scrolls ('+r1.inner.sh+' in '+r1.inner.ch+') and says so: its fade is painted inside the bubble ('+(c?c.txt+' at '+c.l+','+c.t+' '+c.w+'x'+c.h:'NO CHIP')+')',{chip:c,box:bx});
      try{sheet=await b.page.evaluate(async(want)=>{const card=document.querySelector('[data-ct="lesson-bubble-txt"]');if(!card)return null;card.scrollTop=card.scrollHeight;card.dispatchEvent(new Event('scroll'));await new Promise(r=>setTimeout(r,400));
          const hid=document.querySelector('[data-ct="lesson-note"] .scroll[aria-hidden="true"]');want=(hid?hid.textContent:want)||want;const t=(card.textContent||'').replace(/\s+/g,' ').trim();const atEnd=card.scrollTop+card.clientHeight>=card.scrollHeight-1;const fadeGone=!document.querySelector('[data-ct="lesson-bubble-fade"]');
          const W=x=>x.toLowerCase().replace(/[^a-z0-9#+= ]/g,' ').split(/\s+/).filter(w=>w.length>2);const ws=W(want),tw=new Set(W(t));const hit=ws.filter(w=>tw.has(w)).length;
          return {has:ws.length>0&&hit>=Math.ceil(ws.length*0.9),words:hit+'/'+ws.length,whole:atEnd&&fadeGone&&/auto|scroll/.test(getComputedStyle(card).overflowY),sh:card.scrollHeight,ch:card.clientHeight,len:t.length,sheet:t.slice(0,160),note:want.slice(0,160)};},r1.txt);}catch(e){sheet={err:String(e.message||e).slice(0,120)};}
      L.say(!!sheet&&!sheet.err&&sheet.has&&sheet.whole,T.replace('ln ','ln-d ')+' the scrolling note holds all of it and scrolls to its end in the bubble, where the fade goes ('+JSON.stringify(sheet)+')');
      if(sheet&&!sheet.err){await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="lesson-bubble-txt"]');if(c){c.scrollTop=0;c.dispatchEvent(new Event('scroll'));}});await b.settle(300);}
    }else{
      L.say(!!r1&&!r1.chip,T.replace('ln ','ln-c ')+' the note is whole ('+(r1&&r1.inner?r1.inner.sh+' in '+r1.inner.ch:'-')+') and draws no fade ('+JSON.stringify(r1&&r1.chip)+')');
    }
    try{for(let k=0;k<40;k++){const back=b.page.locator('button[aria-label="Back a move"]:visible').first();if(!(await back.count()))break;const dis=await back.isDisabled().catch(()=>true);if(dis)break;await back.click();await b.settle(120);}
      await b.settle(600);r0=await read(b);}catch(e){L.note(gk+' '+nm+' ply 0: '+String(e).slice(0,140));}
    const same=!!r0&&!!r1&&!!r0.board&&!!r1.board&&/^Tap the round play button/.test(r0.txt)&&Math.abs(r0.board.t-r1.board.t)<0.6&&Math.abs(r0.board.l-r1.board.l)<0.6&&Math.abs(r0.board.w-r1.board.w)<0.6;
    L.say(same,T.replace('ln ','ln-e ')+' the board keeps its size and top: '+(r1&&r1.board?r1.board.w+' at '+r1.board.l+','+r1.board.t:'-')+' against ply 0 '+(r0&&r0.board?r0.board.w+' at '+r0.board.l+','+r0.board.t:'-'));
    L.say(b.errs.length===0,T.replace('ln ','ln-f ')+' zero app errors',b.errs.slice(0,2));await b.close();}
  L.say(scrolledAtSe>=1,'TC-R555ln-a se all three: DENOMINATOR at 320x568 '+scrolledAtSe+' of the three notes still scroll, so the chip lines ran (B3 measured two: Back-Rank Mate and King\'s Gambit)');
},'334-lesson-long-note-more-chip');
