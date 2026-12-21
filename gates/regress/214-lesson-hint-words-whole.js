'use strict';
// gates/regress/214-lesson-hint-words-whole.js - IN LESSON PRACTICE THE HINT WORDS ARE READ WHOLE, WITHOUT A TAP, AFTER EVERY OWN MOVE.
// US-R224 / TC-R346..347.
//
// WHY [#553 B1, jobs/lesson-practice-hint-words-sit-below-the-note-box-edge-2026-11-13, the orchestrator's GAP of 15 Nov 2026]: gate 11's
// TC-LS-061b holds the hint words' line boxes against the note SCROLLER, so a line hidden by the hint span's OWN two-line clamp counted as
// inside, and it walked only move 1, after e4 and after Nf3. The checker found the Italian Game hint after c3 ('Solidly defend e4 (the
// modern, safe way; the old d4 is sharper).') laid out on three lines inside the span's -webkit-line-clamp:2 - the third line not painted,
// the screen reading 'the old d4 is...' and 'more'. This gate reads the SPAN: at move 1 with hints on and after every own move of the line
// (e4, Nf3, Bc4, c3), the hint span is not clamped (scrollHeight <= clientHeight + 1), every line box of its words lies inside the span's
// own painted box AND inside the note's visible box, and the board has not moved.
// WHAT IT READS: the bundle under test (CT_APP), Italian Game practice (drive/lesson practice-m0), Hints tapped on, at kunal761, short375
// (375x568) and se (320x568; CT_G214_GEOS overrides, comma list).
//  TC-R346 PRECONDITION each state was reached: the hint words are on screen and are the lesson's note for the NEXT own move.
//  TC-R346 the hint is whole: not clamped, every word line inside the span and the note box as they show. At move 1 only, the hints-on
//          warning keeps its line (painted inside the box) and the hint may instead be clamped at exactly two lines with the more chip up
//          (flags/amber-553-hint-takes-the-third-line).
//  TC-R347 the board's top and width are the same as at move 1 with hints off, in every state; after a move, the confirm line is painted
//          or the more chip is up (the confirm is one tap away).
// CONTROL-RECORD: c96d84c5 2026-11-24 total=43 red=4 scope=trial:3284aff7b649 how=#553 B1, the tree before the fix (hint clamped at two lines) - TC-R346 'the hint is read whole' red at kunal761 after c3 (scrollHeight 57 against 38) and at se after Nf3, Bc4 and c3; on the fix cd23a620459f 43/0
// CONTROL-RECORD: 89b7c024 2026-12-01 total=45 red=2 scope=trial:64398675c0fd how=#554 B2 jobs/gate-214-certifies-the-hints-on-warning-painted-while-only-its-first-line-rect-is-checked-2026-11-27, the prompt's line clamp removed (display block, no -webkit-line-clamp): the warning wraps to three lines, one inside the note box, no ellipsis - the new TC-R346 every-line-rect line red at kunal761 and se (1 of 3 rects inside, clamp none); the old first-line line stays green there, which is the blind spot; the real code passes both geometries (pairs real run d594efe9a22b, 13 of 13 TC-R346 lines at each)
// CONTROL-RECORD: 6a90ebfc 2026-12-08 total=67 red=3 scope=trial:a4194ee881b4 how=#555 B3, short375 a default geometry: the prompt's line clamp removed (breaks/g214-prompt-unclamped.diff) - the every-line-rect line red at kunal761, short375 and se (1 of 3 rects inside, no clamp); the fix 67/0 at the three (trial 6872693725cf), 59 s
// CONTROL-RECORD: 17442e3f 2026-12-21 total=67 red=3 scope=trial:7782ddf85399 how=#557 LS13 B4, his answer A re-key of the TC-R346 warning lines, the pairs break ls13-bubble-fade-never-drawn (pairs job the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20--answer-a-214): the warning lines red at short375 (2) and se (1); the real tree (trial 2fc659d7de48) 67/0, run-pairs CHECKED
// CONTROL-RECORD: 17442e3f 2026-12-21 total=67 red=4 scope=trial:451e9d0e7a55 how=#557 LS13 B4, his answer A re-key, the pairs break ls13-warning-removed (the warning left out of the bubble): the warning lines red at kunal761 (2), short375 and se
const L=require('../lib');const D=require('../drive/lesson');
/* #555 B3 [jobs/gate-214-certifies-the-hints-on-warning-painted-while-only-its-first-line-rect-is-checked-2026-11-27, the 4 Dec read's gap: the
   close condition names kunal761 AND short375, and the suite ran short375 only by this override]. short375 (375x568) is a default geometry now:
   on 5d38d47c's tree (trial 6872693725cf) the warning's first line is on the prompt's line inside the note box there (rects 473-489 x2 in a box
   433.9-491.3; the rest cut by the prompt's one-line clamp), so the first-line line that was red at #554 (66/1, the note above the board) is
   green - 67/0 over kunal761, short375 and se. */
const GEOS=(process.env.CT_G214_GEOS||'kunal761,short375,se').split(',').filter(Boolean);
const OWN=[['e2','e4'],['g1','f3'],['f1','c4'],['c2','c3']];
L.run(async()=>{
  for(const geo of GEOS){
    const b=await L.launch(L.geoOpts({geo,name:'g214-'+geo,store:{}}));await b.open();let ok=true;
    try{await D.states['practice-m0'](b);await b.settle(600);}catch(e){ok=false;L.say(false,geo+': TC-R346 practice-m0 was reached',String(e).slice(0,160));}
    if(ok){
      const bd0=await b.board();
      const read=()=>b.page.evaluate(()=>{const n=document.querySelector('[data-ct="lesson-note"]');const sc=n&&n.querySelector('.scroll');const hw=n&&n.querySelector('[data-ct="lesson-hint-words"]');
        const C=window.CTLESSONS||{};let op=null;for(const k of Object.keys(C))for(const o of (C[k]||[]))if(!op&&o.name==='Italian Game')op=o;
        if(!sc)return {notes:op?op.notes:null};const q=sc.getBoundingClientRect();
        if(!hw)return {notes:op?op.notes:null,words:null};
        const hr=hw.getBoundingClientRect();const g=document.createRange();g.selectNodeContents(hw);const rs=[...g.getClientRects()].filter(r=>r.width>0.5&&r.height>2);
        const lh=parseFloat(getComputedStyle(hw).lineHeight)||19;const pr=n.querySelector('[data-ct="lesson-prompt"]');
        return {notes:op?op.notes:null,words:(hw.textContent||'').trim(),clampCss:getComputedStyle(hw).webkitLineClamp,sh:hw.scrollHeight,ch:hw.clientHeight,needLines:Math.round(hw.scrollHeight/lh),
          span:[+hr.top.toFixed(1),+hr.bottom.toFixed(1)],box:[+q.top.toFixed(1),+q.bottom.toFixed(1)],lines:rs.map(r=>Math.round(r.top)+'-'+Math.round(r.bottom)).join(','),
          inSpan:rs.length>0&&rs.every(r=>r.top>=hr.top-0.5&&r.bottom<=hr.bottom+0.5),inBox:rs.length>0&&rs.every(r=>r.top>=q.top-0.5&&r.bottom<=q.bottom+0.5),
          prompt:pr?{text:(pr.textContent||'').trim().slice(0,70),shown:pr.getBoundingClientRect().height>0,clamp:pr.getAttribute('data-clamp')}:null,
          more:!!n.querySelector('[data-ct="lesson-note-more"]'),lh,warn:(()=>{const w=n.querySelector('[data-ct="lesson-hint-warn"]');if(!w)return null;const g2=document.createRange();g2.selectNodeContents(w);const r2=[...g2.getClientRects()].filter(r=>r.width>0.5);const ins=r=>r.top>=q.top-0.5&&r.bottom<=q.bottom+0.5;const pb=pr?pr.getBoundingClientRect():null;const pcs=pr?getComputedStyle(pr):null;
          return {text:(w.textContent||'').trim(),painted:r2.length>0&&ins(r2[0]),rects:r2.map(r=>Math.round(r.top)+'-'+Math.round(r.bottom)).join(','),nRects:r2.length,nIn:r2.filter(ins).length,
            // #554 B2 [jobs/gate-214-certifies-the-hints-on-warning-painted-while-only-its-first-line-rect-is-checked-2026-11-27]: the rects that are NOT inside the box must be
            // cut by the prompt's own line clamp (a clamp is set, the prompt has more than it shows, and each cut rect lies below the prompt's box), which draws the ellipsis
            cutByClamp:!!pr&&r2.filter(r=>!ins(r)).every(r=>r.top>=pb.bottom-0.5)&&pcs.webkitLineClamp!=='none'&&pr.scrollHeight>pr.clientHeight+1,promptClamp:pcs&&pcs.webkitLineClamp,promptSh:pr&&pr.scrollHeight,promptCh:pr&&pr.clientHeight};})()};});
      /* RE-KEYED [batch 18 LS13, his answer A on the LS13 question (docs/run-answers-2 v62): on a short phone the bubble scrolls with a fade at its foot; the hint and the prompt stay whole above the fold and the warning is one scroll away with the fade as its cue]: the warning below the bubble's fold is measured by ACTUALLY SCROLLING the bubble's text to its end (CLAUDE.md's reachability rule): every
         line of it then lies inside the bubble's box; and while it was below the fold the fade was painted. The scroll is put back after. */
      const scrolled=()=>b.page.evaluate(async()=>{const t=document.querySelector('[data-ct="lesson-bubble-txt"]');const w=t&&t.querySelector('[data-ct="lesson-hint-warn"]');if(!t||!w)return null;
        const fade0=(()=>{const f=document.querySelector('[data-ct="lesson-bubble-fade"]');if(!f)return false;const r=f.getBoundingClientRect();const cs=getComputedStyle(f);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none';})();
        const q=t.getBoundingClientRect();const ins=r=>r.top>=q.top-0.5&&r.bottom<=q.bottom+0.5;const rects=()=>{const g=document.createRange();g.selectNodeContents(w);return [...g.getClientRects()].filter(r=>r.width>0.5);};
        const before=rects().every(ins);t.scrollTop=t.scrollHeight;t.dispatchEvent(new Event('scroll'));await new Promise(r=>setTimeout(r,250));const rs=rects();const allIn=rs.length>0&&rs.every(ins);t.scrollTop=0;t.dispatchEvent(new Event('scroll'));await new Promise(r=>setTimeout(r,250));
        return {below:!before,fade0,allIn,n:rs.length};});
      await D.tapBtn(b,/^Hints$/,400);await b.settle(500);
      for(let i=0;i<=OWN.length;i++){
        const tag=i===0?'move 1':('after '+['e4','Nf3','Bc4','c3'][i-1]);
        if(i>0){try{await b.move(OWN[i-1][0],OWN[i-1][1],1400);await b.settle(600);}catch(e){L.say(false,geo+' '+tag+': TC-R346 the move was played',String(e).slice(0,160));break;}}
        const s=await read();const sc2=i===0?await scrolled():null;const bd=await b.board();
        const want=s.notes?String(s.notes[2*i]).trim().replace(/\.?$/,''):null;
        L.say(!!s.words&&!!want&&s.words.indexOf(want)>=0,geo+' '+tag+': TC-R346 PRECONDITION the hint words are up and are the note of own move '+(i+1)+' ("'+(s.words||'').slice(0,80)+'")',{want});
        if(i===0){
          // move 1 [amber-553-hint-takes-the-third-line]: the line under the hint carries the hints-on warning the player just triggered, so it
          // keeps its line; the hint is whole, or (only where it needs a third line) clamped at exactly two lines with the 'more' chip up
          L.say(!!s.warn&&/Hints are on/.test(s.warn.text)&&(s.warn.painted||(!!sc2&&sc2.below&&sc2.fade0&&sc2.allIn))&&!!s.prompt&&s.prompt.shown,geo+' move 1: TC-R346 the hints-on warning keeps its line: its first line painted inside the box, or (his answer A, LS13) below the bubble\'s fold under a painted fade and reached by scrolling the bubble ('+JSON.stringify(sc2)+')',{warn:s.warn,prompt:s.prompt,scrolled:sc2});
          // #554 B2: EVERY line of the warning is inside the box, or the part that is not is cut by the prompt's line clamp (an ellipsis shows) - the first line alone said nothing about the others
          L.say(!!s.warn&&s.warn.nRects>0&&(s.warn.nIn===s.warn.nRects||s.warn.cutByClamp||(!!sc2&&sc2.below&&sc2.fade0&&sc2.allIn&&sc2.n===s.warn.nRects)),geo+' move 1: TC-R346 every line rect of the hints-on warning is inside the note box, or the rest is cut by the prompt\'s clamp with its ellipsis ('+(s.warn&&s.warn.nIn)+' of '+(s.warn&&s.warn.nRects)+' rects inside, rects '+(s.warn&&s.warn.rects)+', or all '+(sc2&&sc2.n)+' inside once the bubble is scrolled with the fade painted ('+JSON.stringify(sc2)+'), clamp '+(s.warn&&s.warn.promptClamp)+', prompt scrolls '+(s.warn&&s.warn.promptSh)+' in '+(s.warn&&s.warn.promptCh)+')',s.warn);
          L.say(!!s.words&&s.inBox&&(s.sh<=s.ch+1||(Math.abs(s.ch-2*s.lh)<=1&&s.more)),geo+' move 1: TC-R346 the hint is whole, or clamped at exactly two lines with the more chip (scrollHeight '+s.sh+', shows '+s.ch+' at line '+s.lh+', more '+s.more+')',{lines:s.lines});
        }else
        L.say(!!s.words&&s.sh<=s.ch+1&&s.inSpan&&s.inBox,geo+' '+tag+': TC-R346 the hint is read whole without a tap - not clamped (scrollHeight '+s.sh+' against '+s.ch+', '+s.needLines+' line(s), clamp '+s.clampCss+'), its lines '+s.lines+' inside the span '+JSON.stringify(s.span)+' and the note box '+JSON.stringify(s.box),{prompt:s.prompt,more:s.more});
        if(i>0)L.say(!!s.prompt&&(s.prompt.shown||s.more),geo+' '+tag+': TC-R347 the confirm of the move just made is on screen or one tap away behind the more chip (shown '+(s.prompt&&s.prompt.shown)+', more '+s.more+')',s.prompt);
        L.say(!!bd0&&!!bd&&Math.abs(bd0.y-bd.y)<0.5&&Math.abs(bd0.w-bd.w)<0.5,geo+' '+tag+': TC-R347 the board has not moved (top '+(bd&&bd.y)+', width '+(bd&&bd.w)+')',{bd0,bd});
      }
    }
    L.say(b.errs.length===0,geo+': TC-R346 zero app errors',b.errs.slice(0,3));
    await b.close();
  }
});
