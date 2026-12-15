'use strict';
// gates/regress/109-moves-chips-icon-only.js - THE MOVES ROW'S ANALYZE AND COPY ARE SMALL ICON BUTTONS WITH A FULL 44PT TAP BOX. TC-R189a..c, US-R122.
//
// WHY [#550 answer a6; jobs/copy-chip-flash-slides-analyze-under-the-finger-2026-09-29; Kunal in chat, Wed 11 Nov 2026 about 9:10 to 9:20am
// EST: "I thought we discussed making those buttons icons and making them smaller"; the answer: "Analyze and Copy become small icon-only buttons
// that keep a full-size tap area (44 points)"]. The second half of the answer (move them into the row above) waits on run question q34.
//
// WHAT IT ASSERTS, at kunal761 and se, a lesson's demo end (drive/lesson demo-end), moves-analyze and moves-copy:
//  (a) TC-R189a DENOMINATOR both controls are on screen; each draws an svg and NO text, and carries an aria-label naming it (Analyze / Copy).
//  (b) TC-R189b each tap box (the button's border box) is at least 44 wide and 44 tall, and the visible chip inside it is at most 32px wide.
//  (c) TC-R189c the two tap boxes do not overlap (min of x- and y-overlap <= 0), so neither steals the other's tap.
// RE-KEYED AT #554 [item 116 fallout; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18,
// seat B5, the lead's call of 1 Dec]: since item 116 (Q28) an UPRIGHT phone lesson has no moves row - its Analyze this line is the
// foot row's icon (lesson-row-analyze) at 360 wide and up, and under 360 it and Copy moves are rows of the lesson's ⋯ sheet
// (lesson-sheet-analyze, lesson-sheet-copy). The moves row's icon chips (moves-analyze, moves-copy) still exist in a lesson on a
// SIDEWAYS phone (the wide rail), so THE SUBJECT MOVES THERE (761x375 and 844x390) rather than to Play, whose Analyze and Copy are
// worded rows of the More sheet (gate 30) and not icon chips. What runs now:
//  (a..c) TC-R189a..c as written, on the sideways lesson's demo end; the rail scrolls, so each chip is first brought on screen by
//         scrolling its nearest finger-scrollable ancestor (never scrollIntoView), and the DENOMINATOR asks that it is on screen.
//  (d) TC-R189d at kunal761: the foot row's Analyze this line is icon-only (an svg, no text, aria-label 'Analyze this line') in a
//      tap box at least 44x44.
//  (e) TC-R189e at 320x568: the ⋯ sheet holds Analyze this line and Copy moves as rows at least 44 tall.
//  (f) TC-R189f [batch 17 B4, LS4; the folded jobs/copy-chip-is-a-live-control-that-does-nothing-with-no-moves-2026-09-29]: at kunal761
//      and 320x568, at lesson practice move 0 the lesson's ⋯ sheet holds Copy moves (presence first) and it is DISABLED - copyMoves returns
//      at once on an empty history, so a live control there would do nothing; after the first move (1.e4) the same row is enabled.
// CONTROL-RECORD: 139f155 2026-11-11 total=11 red=4 scope=trial:455ff0ea4f3f how=#550 answer a6: the tree before the icon chips (worded 'Analyze' / 'Copy' pills, 61.4 and 46 wide, no aria-label) - TC-R189a and TC-R189b red at kunal761 and se; the DENOMINATORS, TC-R189c and the font pin green. On t52 (28378590a526) 11 of 11 green
// CONTROL-RECORD: bf82b579 2026-12-01 total=17 red=2 scope=trial:dbceec659901 how=#554 item 116 fallout re-key (seat B5): the tree before item 116 (29daa8c2's chess.jsx) - TC-R189d and TC-R189e DENOMINATORS red (no foot-row Analyze, no ⋯ sheet rows); the sideways TC-R189a..c green there (that row did not change). And bf82b579's own bundle (trial fd7c9b9c37ae, before this commit's 44 floor on the sheet rows): TC-R189e red, Analyze and Copy 39 tall. This commit's tree: 17/0 (trial 998e9bf8c163)
// CONTROL-RECORD: 5f4cbe38 2026-12-03 total=17 red=1 scope=trial:95e62b86eedd how=#554 B3, TC-R189e re-keyed to bring each sheet row by the sheet's own scroller: f4cfdbf8 with the lesson More sheet overflowY auto -> hidden (no finger can scroll it) - se TC-R189e DENOMINATOR red (Copy moves stays below the screen), every other line green; on f4cfdbf8 (47c224e35e5c) 17/0
// CONTROL-RECORD: 35a624e1 2026-12-14 total=25 red=2 scope=trial:74245111fa42 how=batch 17 B4 LS4: the current tree with lesson-sheet-copy's disabled removed (a live Copy moves row at move 0) - TC-R189f 'at practice move 0 Copy moves is disabled' red at kunal761 and se; its denominator and the after-1.e4 line green; the real tree (312e26cb4348) 25/0
// SELECTOR-OPENED: lesson-sheet-copy reading=presence B6 batch 17: TC-R189a/b need the Copy row read through this hook on screen, icon-only and 44 by 44
const L=require('../lib');const D=require('../drive/lesson');
const bring=(b,ct)=>b.page.evaluate(async(ct)=>{const e=document.querySelector('[data-ct="'+ct+'"]');if(!e)return false;
  for(let a=e.parentElement;a&&a!==document.documentElement;a=a.parentElement){const s=getComputedStyle(a);
    for(const ax of ['y','x']){const ov=ax==='y'?s.overflowY:s.overflowX;if(ov!=='auto'&&ov!=='scroll')continue;const ar=a.getBoundingClientRect(),er=e.getBoundingClientRect();
      if(ax==='y'&&a.scrollHeight>a.clientHeight+1&&(er.bottom>Math.min(ar.bottom,innerHeight)||er.top<Math.max(ar.top,0)))a.scrollTop+=er.top+er.height/2-(ar.top+a.clientHeight/2);
      if(ax==='x'&&a.scrollWidth>a.clientWidth+1&&(er.right>Math.min(ar.right,innerWidth)||er.left<Math.max(ar.left,0)))a.scrollLeft+=er.left+er.width/2-(ar.left+a.clientWidth/2);}}
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return true;},ct);
const Q=(b,cts)=>b.page.evaluate((cts)=>{const q=k=>{const e=document.querySelector('[data-ct="'+k+'"]');if(!e)return null;const r=e.getBoundingClientRect(),sp=e.querySelector('span')||e.querySelector('svg'),sr=sp?sp.getBoundingClientRect():null;
  return {txt:(e.innerText||'').trim(),aria:e.getAttribute('aria-label')||'',svg:!!e.querySelector('svg'),l:r.left,r:r.right,t:r.top,b:r.bottom,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,chipW:sr?Math.round(sr.width*10)/10:null};};
  const o={vw:innerWidth,vh:innerHeight};for(const k of cts)o[k]=q(k);return o;},cts);
const onScr=(x,m)=>!!x&&x.b>0&&x.t<m.vh&&x.l>=0&&x.r<=m.vw;
L.run(async()=>{
  for(const geo of ['w761h375','w844h390']){
    const b=await L.launch(L.geoOpts({geo,name:'chips-'+geo}));await b.open();
    let ok=true;try{await D.states['demo-end'](b);await b.settle(800);}catch(e){ok=false;}
    if(ok){await bring(b,'moves-analyze');await bring(b,'moves-copy');}
    const m0=ok?await Q(b,['moves-analyze','moves-copy']):null;const m=m0&&{an:m0['moves-analyze'],cp:m0['moves-copy'],vw:m0.vw,vh:m0.vh};
    const both=!!m&&!!m.an&&!!m.cp;
    L.say(both&&[m.an,m.cp].every(x=>onScr(x,m)),geo+': TC-R189a DENOMINATOR the sideways lesson\'s moves row has Analyze and Copy on screen at the demo end (brought there by its own scroller)',m);
    if(both){
      L.say(m.an.svg&&m.cp.svg&&m.an.txt===''&&m.cp.txt===''&&/^Analyze/.test(m.an.aria)&&/^Copy/.test(m.cp.aria),geo+': TC-R189a both are ICON-ONLY - an svg, no text ("'+m.an.txt+'", "'+m.cp.txt+'"), and an aria-label naming each ("'+m.an.aria+'", "'+m.cp.aria+'")',m);
      L.say([m.an,m.cp].every(x=>x.w>=44&&x.h>=44&&x.chipW!=null&&x.chipW<=32),geo+': TC-R189b each keeps a full tap box (Analyze '+m.an.w+'x'+m.an.h+', Copy '+m.cp.w+'x'+m.cp.h+', at least 44x44) around a small chip (at most 32 wide: '+m.an.chipW+', '+m.cp.chipW+')',m);
      const ov=Math.min(Math.min(m.an.r,m.cp.r)-Math.max(m.an.l,m.cp.l),Math.min(m.an.b,m.cp.b)-Math.max(m.an.t,m.cp.t));
      L.say(ov<=0,geo+': TC-R189c the two tap boxes do not overlap (overlap '+Math.round(ov*10)/10+'px)',{ov});
    }
    L.say(b.errs.length===0,geo+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
  { const geo='kunal761';const b=await L.launch(L.geoOpts({geo,name:'chips-'+geo}));await b.open();
    let ok=true;try{await D.states['demo-end'](b);await b.settle(800);}catch(e){ok=false;}
    const m=ok?await Q(b,['lesson-row-analyze']):null;const x=m&&m['lesson-row-analyze'];
    L.say(!!x&&onScr(x,m),geo+': TC-R189d DENOMINATOR the lesson foot row\'s Analyze this line is on screen at the demo end',m);
    if(x)L.say(x.svg&&x.txt===''&&/^Analyze this line$/.test(x.aria)&&x.w>=44&&x.h>=44,geo+': TC-R189d it is ICON-ONLY (an svg, no text "'+x.txt+'", aria-label "'+x.aria+'") in a tap box at least 44x44 ('+x.w+'x'+x.h+')',x);
    L.say(b.errs.length===0,geo+': zero app errors',b.errs.slice(0,3));
    await b.close(); }
  { const geo='se';const b=await L.launch(L.geoOpts({geo,name:'chips-'+geo}));await b.open();
    let ok=true;try{await D.states['demo-end'](b);await b.settle(800);const mo=b.page.locator('button[aria-label^="More for th"]').last();await mo.click();await b.settle(500);}catch(e){ok=false;}
    /* RE-KEYED [#554 B3, suite red; culprit 891140b6 - item 48 AUD-L14: the sheet's Flip board 39 -> 44 and its branch chips 33 -> 44 tall,
       8 apart]: at 320x568 the ⋯ sheet's content now passes its 72vh cap (409), so the sheet - overflowY auto, the rows its own children -
       opens at its top and Copy moves sits below the screen (572.8..616.8) until the sheet is scrolled. That is reachable, not clipped
       (CLAUDE.md: below the fold is not unreachable), so each row is brought by scrolling ITS scroller exactly as the sideways block above
       does, read in turn, and the scroll is shown to have moved THAT row (its top before and after). */
    const top0=ok?await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-sheet-copy"]');return e?+e.getBoundingClientRect().top.toFixed(1):null;}):null;
    const ma=ok?(await bring(b,'lesson-sheet-analyze'),await Q(b,['lesson-sheet-analyze'])):null;
    const mc=ok?(await bring(b,'lesson-sheet-copy'),await Q(b,['lesson-sheet-copy'])):null;
    const m=ma&&mc?Object.assign({},ma,mc,{copyTopBefore:top0}):null;const an=ma&&ma['lesson-sheet-analyze'],cp=mc&&mc['lesson-sheet-copy'];
    if(m&&cp&&top0!=null&&top0!==cp.t)L.note(geo+': Copy moves was brought on screen by scrolling the sheet (top '+top0+' -> '+cp.t+'), not found there');
    L.say(!!an&&!!cp&&onScr(an,m)&&onScr(cp,m),geo+': TC-R189e DENOMINATOR under 360 wide the lesson\'s ⋯ sheet holds Analyze this line and Copy moves, on screen',m);
    if(an&&cp)L.say(an.h>=44&&cp.h>=44&&/Analyze/.test(an.txt+an.aria)&&/Copy/.test(cp.txt+cp.aria),geo+': TC-R189e each is a row at least 44 tall (Analyze '+an.h+', Copy '+cp.h+') that names itself',m);
    L.say(b.errs.length===0,geo+': zero app errors',b.errs.slice(0,3));
    await b.close(); }
  for(const geo of ['kunal761','se']){const b=await L.launch(L.geoOpts({geo,name:'chips-m0-'+geo}));await b.open();
    const more=async()=>{await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='More for this lesson');if(e)e.click();});await b.settle(500);
      return b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-sheet-copy"]');if(!e)return null;const r=e.getBoundingClientRect();return {dis:e.disabled,h:Math.round(r.height),aria:e.getAttribute('aria-label')};});};
    let ok=true,c0=null,c1=null;try{await D.states['practice-m0'](b);await b.settle(600);c0=await more();
      await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='More for this lesson');if(e)e.click();});await b.settle(400);
      await b.move('e2','e4',1200);c1=await more();}catch(e){ok=false;L.note(geo+' TC-R189f drive: '+String(e).slice(0,140));}
    L.say(ok&&!!c0&&/Copy moves/.test(c0.aria||''),geo+': TC-R189f DENOMINATOR at practice move 0 the lesson\'s ⋯ sheet holds Copy moves',c0);
    L.say(!!c0&&c0.dis===true,geo+': TC-R189f at practice move 0 (no moves yet) Copy moves is disabled, not a live control that does nothing ('+(c0&&('disabled '+c0.dis))+')',c0);
    L.say(!!c1&&c1.dis===false,geo+': TC-R189f after 1.e4 the same row is enabled ('+(c1&&('disabled '+c1.dis))+')',c1);
    L.say(b.errs.length===0,geo+': TC-R189f zero app errors',b.errs.slice(0,3));await b.close();}
},'109-moves-chips-icon-only');
