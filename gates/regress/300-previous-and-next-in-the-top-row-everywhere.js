'use strict';
// gates/regress/300-previous-and-next-in-the-top-row-everywhere.js - LESSONS: PREVIOUS AND NEXT LESSON SIT IN THE TOP ROW, EITHER SIDE OF
// 'LESSON N OF M' OVER THE LESSON'S NAME, ON EVERY PHONE. TC-R541e..h.
//
// WHY [#555, carried from #554 B4e's 5667120d; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18;
// his q17 answer, run-answers orchestrator-B15-DESK-ANSWERS-Q12-TO-Q19-2026-12-01 part 6: "since we're putting the arrows of previous and next
// puzzle on the top why not keep it consistent here too and all other places", with his q13 A (part 2) for Puzzles]. The lesson's top row is
// Close, the previous lesson (card 70's NavTri, switched off on the first), 'Lesson N of M' over the lesson's name, the next lesson; the Lesson N
// of M row that sat under the icon row (700 tall and over) and the More sheet's copy of it (under 700) are gone. The board never shrinks and every
// button stays 44.
// SCOPE, SAID PLAINLY: this file is the LESSONS half. 5667120d's draft also asserted Puzzles (TC-R541a..d: previous and next puzzle in the top row
// on every upright phone, the rating in the solved box at 320); that half was not landed at #555 (the seat was held to the lesson screen's code),
// so its ids are not asserted here and stay reserved for it. The drill cards, motifs and ideas (part b) are not started.
// THE ENGINE BRANCH: every launch passes ct_pool; nothing asserted depends on the engine.
// WHAT IT ASSERTS, at kunal761, 390x844 (the wider phone) and se (320x568), each row found by its buttons' NAMES (aria-label) and the count by
// its WORDS, never by a hook this build added:
//  e  (demo-m1, the first opening) the top row - the buttons whose centre is on 'Close lesson''s line - holds Close leftmost, then the previous
//     lesson, then the next lesson, each at least 44x44, the two lesson buttons drawing the hollow triangle with a bar; 'Lesson 1 of M' is painted
//     between them on their line, with the lesson's name under it (inside the row's 44, never cut: its scrollHeight is its clientHeight); the
//     previous lesson is switched off on the first; the board is as wide as the screen;
//  f  a tap on the next lesson opens lesson 2 ('Lesson 2 of M', a different name) and the previous lesson then comes back to lesson 1;
//  g  in practice (practice-m0) the same top row: the two triangles and 'Lesson 1 of M' between them;
//  h  with the More sheet up there is ONE 'Lesson N of M' on the screen, and it is the top row's (above the board) - the count row under the
//     icon row and the sheet's copy are gone;
//  and zero app errors.
// CONTROL-RECORD: 578ccda0 2026-12-08 total=34 red=24 scope=trial:3543f3d6c339 how=#555: THE TREE BEFORE THE CHANGE (61b1c57e's chess.jsx, src a734220e1f9e: the Lesson N of M row under the icon row at 700 tall and over, the More sheet's first row under 700, a 44 spacer right of the name in the top row) - TC-R541e..h red at all three phones (no triangles in the top row, the count under the icon row or in the sheet, the name not under a count); the DENOMINATORS (e, h) and zero errors green. The fixed tree (trial b49424381168) 34/0. [cited at 578ccda0, the first commit carrying the gate under its number; run at 61b1c57e, the head before the gate was committed; its L.say lines are identical at every commit of its history (log --follow), #555 B2 batch 16]
// CONTROL-RECORD: f36c94f8 2026-12-09 total=12 red=2 scope=env:CT_G300_GEO=kunal761 how=#555 B2, THE TREE BEFORE q1 (048f2296's chess.jsx, trial 6c20eb607dd4: q17's merged top row, the note box under the board at 48) on the q1 re-key: TC-R541e the order (Close in the triangles' row) and the group word under the count (the name is there) red; the fix (trial b0d2c35a2c44) green at kunal761, 390 and se
// RE-KEYED [#555 B2, his q1 final answer, run-answers build__1796689671409-q1-answer-final-tue-8-dec (Desk question 149 A): the q17 merge is
// undone - the top row is Close and the lesson's name again, and 'Lesson N of M' over the GROUP word ('Openings') with the previous and next
// lesson either side is ITS OWN ROW under it, on every upright phone]. Each TC-R541 line now reads THAT row, found by its previous-lesson
// button (the anchor was Close): e its two triangles (44, hollow), previous then next, 'Lesson 1 of M' between them once on the screen, the
// group word under the count, the row above the board; f next and previous lesson (the name read from the top row's lesson-name); g in
// practice; h with the More sheet up one count on the screen, above the board. Where each row sits is gate 997's (TC-R555q1a..h).
// CONTROL-RECORD: 969f2903 2026-12-09 total=13 red=4 scope=env:CT_G300_GEO=se how=#555 B2, his rule of 9 Dec (docs/run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec: "The board size should always be maximized ... a bar, a row or a text box gives way to it"), THE TREE BEFORE THE FOLD (e96a3dde's chess.jsx, trial 0268abc143ea: the Lesson row on the screen under the top row at 320x568, the board 310.9): the gives-way line (counts 1, board 310.9), the in-the-sheet line, TC-R541f and TC-R541h (the count not the sheet's) red; the head (trial 7a87fe762f20) 35/0 at kunal761, 390 and se
// CONTROL-RECORD: 5656371f 2026-12-21 total=35 red=4 scope=trial:e83d4d6759c2 how=#557 B2, THE TREE BEFORE LS14 (53314f1e's chess.jsx, src 1e594672a798: the Lesson row above the board at 700 tall and up) on the re-key to the row UNDER the board: TC-R541e (the row under the board) and TC-R541h (the one count under the board) red at kunal761 and 390 (row top 46, count top 53, board 226..601); se green (unchanged). The head (trial 25cbef5ca085) 35/0
// RE-KEYED [#555 B2, the same rule; the lead's ruling that it governs here]: UNDER 700 TALL (se) the Lesson row gives way to the board and is the More
// sheet's first row (6a0b9ce6's lessonCountFold), so a new line asserts it is gone from the screen with the board the screen's width, and TC-R541e..h
// read it with the More sheet open (e and h: the count inside the sheet). 700 AND OVER (kunal761, 390) nothing changes: the row is above the board.
const L=require('../lib');const D=require('../drive/lesson');const fs=require('fs'),path=require('path');
const src=fs.readFileSync(process.env.CT_SRC||path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=src.indexOf('const SKINS=[');const keys=[...src.slice(a,src.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);return keys.indexOf(key);};
const GEOS=(process.env.CT_G300_GEO||'kunal761,390,se').split(',');
const SK=(process.env.CT_G300_SKIN||'classic');
const row=(b,anchor)=>b.page.evaluate((anchor)=>{
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(e).visibility!=='hidden';};
  const a=[...document.querySelectorAll('button')].find(x=>vis(x)&&(x.getAttribute('aria-label')||'').startsWith(anchor));if(!a)return null;
  const ar=a.getBoundingClientRect();
  const same=[...document.querySelectorAll('button')].filter(x=>vis(x)&&Math.abs((x.getBoundingClientRect().top+x.getBoundingClientRect().height/2)-(ar.top+ar.height/2))<6);
  const box=e=>{const r=e.getBoundingClientRect();return {x:Math.round(r.left*10)/10,r:Math.round(r.right*10)/10,y:Math.round(r.top*10)/10,b:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};};
  const hollow=e=>{const p=e.querySelector('svg polygon'),rc=e.querySelector('svg rect');if(!p||!rc)return false;const f=getComputedStyle(p).fill;return f==='none'||/rgba\(0, 0, 0, 0\)/.test(f);};
  const items=same.map(x=>({n:x.getAttribute('aria-label')||'',dis:x.disabled,hollow:hollow(x),...box(x)})).sort((p,q)=>p.x-q.x);
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  const inSheet=e=>{for(let x=e.parentElement;x;x=x.parentElement){if(getComputedStyle(x).position==='fixed'&&!(g&&x.contains(g)))return true;}return false;};   /* #555 B2: a fixed layer that does not hold the board = the More sheet */
  const words=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&[...e.childNodes].some(c=>c.nodeType===3&&/^Lesson \d+ of \d+$/.test(c.textContent.trim()))).map(e=>{
    const nx=e.nextElementSibling;return {t:e.textContent.trim(),...box(e),sheet:inSheet(e),under:nx&&vis(nx)?{t:(nx.textContent||'').trim(),...box(nx),cut:nx.scrollHeight>nx.clientHeight+1}:null};});
  const nmE=document.querySelector('[data-ct="lesson-name"]');return {anchor:box(a),items,words,board:g?box(g):null,vw:innerWidth,lessonName:nmE?(nmE.textContent||'').trim():null};},anchor);
const between=(m,re,left,right)=>{const w=m.words.find(x=>re.test(x.t));return !!w&&!!left&&!!right&&w.x>=left.r-1&&w.r<=right.x+1&&Math.abs((w.y+w.b)/2-(left.y+left.b)/2)<12?w:null;};
const openMore=async b=>{await b.page.click('button[aria-label="More for this lesson"]',{timeout:3000});await b.settle(600);};
const closeMore=async b=>{await b.page.mouse.click(8,8);await b.settle(300);};
const dismissGotIt=async b=>{const g=b.page.locator('button',{hasText:/^Watch the moves/});if(await g.count()){await g.first().click({timeout:3000});await b.settle(400);}};
const lp_=m=>m&&m.items.find(x=>/^Previous lesson/.test(x.n)),ln_=m=>m&&m.items.find(x=>/^Next lesson/.test(x.n));
L.run(async()=>{
  for(const geo of GEOS){const T=geo+' '+SK+': ';
    const b=await L.launch(L.geoOpts({geo,name:'300-'+geo,store:{ct_pool:'1',ct_skin:String(skinIdx(SK))},pro:SK==='playful'}));await b.open();
    // e
    const fold=await b.page.evaluate(()=>innerHeight<700);   /* #555 B2, his rule of 9 Dec: under 700 tall the Lesson row is the More sheet's first row */
    let l=null,l0=null;try{await D.states['demo-m1'](b);await b.settle(900);l0=await row(b,'Close lesson');if(fold)await openMore(b);l=await row(b,'Previous lesson');}catch(e){L.note(T+'lesson: '+String(e).slice(0,140));}
    if(fold)L.say(!!l0&&l0.words.length===0&&!l0.items.some(x=>/^(Previous|Next) lesson/.test(x.n))&&!!l0.board&&Math.abs(l0.board.w-l0.vw)<=0.6,T+'TC-R541e (under 700 tall) the Lesson row gives way to the board: no "Lesson N of M" and no lesson triangles on the screen, and the board is the screen\'s width ('+(l0&&l0.board?l0.board.w+' of '+l0.vw:'none')+', counts '+(l0&&l0.words.length)+')',l0&&{words:l0.words,board:l0.board});
    L.say(!!l,T+'TC-R541e DENOMINATOR the lesson is up and its Lesson row found by its previous-lesson button',l&&l.anchor);
    const lp=lp_(l),ln=ln_(l);const ci=l?l.items.findIndex(x=>x.n==='Close lesson'):-1,pi=l?l.items.indexOf(lp):-1,ni=l?l.items.indexOf(ln):-1;   /* #555 q1: Close is in the row ABOVE, so ci is -1 here */
    L.say(!!lp&&!!ln&&lp.w>=44&&lp.h>=44&&ln.w>=44&&ln.h>=44&&lp.hollow&&ln.hollow,T+'TC-R541e the previous and next lesson are in the Lesson row, each at least 44x44 and the hollow triangle ('+(lp?lp.w+'x'+lp.h:'none')+', '+(ln?ln.w+'x'+ln.h:'none')+')',l&&l.items);
    L.say(ci===-1&&pi===0&&ni>pi,T+'TC-R541e the order: the previous lesson leftmost, then the next, and Close not in this row (it is the top row\'s) ('+(l?l.items.map(x=>x.n.replace(/:.*/,'')).join(' | '):'none')+')');
    /* RE-KEYED batch 18 #557 B8 (LY21's gap, the app audit of 23 Dec 2026; his picture C2 draws the arrow): the count is a button that opens the lesson list, and its line
       ends with the small arrow, on the row under the buttons and in the More sheet alike; WAS 'Lesson N of M' with no arrow. The count is still found by its own words. */
    const lw=l&&between(l,/^Lesson 1 of \d+\u25be$/,lp,ln);
    L.say(!!lw&&!!lp&&lp.dis===true&&!!ln&&ln.dis===false&&l.words.filter(x=>/^Lesson \d+ of \d+\u25be$/.test(x.t)).length===1,T+'TC-R541e "Lesson 1 of M" is painted between them, once on the screen, the previous lesson off on the first and the next on',l&&{words:l.words.map(x=>x.t),prev:lp&&lp.dis,next:ln&&ln.dis});
    L.say(!!lw&&!!lw.under&&lw.under.t==='Openings'&&lw.under.y>=lw.b-0.5&&lw.under.b<=lp.b+0.5&&!lw.under.cut&&l.lessonName==='Italian Game',T+'TC-R541e the group word is under the count, inside the row, not cut, and the lesson\'s name is the top row\'s ('+JSON.stringify(lw&&lw.under)+', '+(l&&l.lessonName)+')');
    const lwS=l&&l.words.find(x=>/^Lesson \d+ of \d+\u25be$/.test(x.t));
    L.say(!!l&&!!l.board&&Math.abs(l.board.w-l.vw)<=0.6&&!!lp&&!!lwS&&(fold?lwS.sheet:(!lwS.sheet&&lp.y>=l.board.b-0.5&&lwS.y>=l.board.b-0.5)),T+(fold?'TC-R541e (under 700 tall) the Lesson row is in the More sheet':'TC-R541e the Lesson row is under the board (LS14)')+' and the board is as wide as the screen ('+(l&&l.board?l.board.w+' of '+l.vw+', top '+l.board.y+', bottom '+l.board.b:'none')+', row top '+(lp&&lp.y)+', count top '+(lwS&&lwS.y)+', in the sheet '+(lwS&&lwS.sheet)+')',l&&l.board);
    /* RE-KEYED [#557 B2, LS14 ee0357ef, jobs/...-lesson-row-right-under-the-board-with-the-moves-line-above-2026-12-20]: at 700 tall and up the
       Previous / Lesson N of M / Next row sits in the column UNDER the board (659 at 375x761), so the line reads the previous-lesson button's top
       and the count's top at or below the board's bottom; it was "above the board" (lp.b <= board top). Under 700 tall nothing changes. */
    /* RE-KEYED [#555 B2, his rule of 9 Dec, docs/run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec: "The board size should
       always be maximized ... a bar, a row or a text box gives way to it"]: under 700 tall the row is read in the More sheet and the board is the screen's
       width (320 at se, was at least 300 beside the row's 310.88); 700 and over the row is on the screen above the board, unchanged. */
    if(fold){try{await closeMore(b);}catch(e){}}
    // f
    let f=null;try{const nm=async()=>{if(fold){await dismissGotIt(b);await openMore(b);}const r=await row(b,'Previous lesson');const w=r&&r.words[0];return {cnt:w&&w.t,name:r&&r.lessonName};};
      const s0=await nm();
      await b.page.locator('button[aria-label^="Next lesson:"]').first().click();await b.settle(1200);const s1=await nm();
      const gotIt=b.page.locator('button',{hasText:/^Watch the moves/});if(await gotIt.count())await gotIt.first().click({timeout:3000});await b.settle(400);
      await b.page.locator('button[aria-label^="Previous lesson:"]').first().click();await b.settle(1200);const s2=await nm();if(fold)await closeMore(b);
      f={s0,s1,s2};}catch(e){L.note(T+'lesson nav: '+String(e).slice(0,140));}
    L.say(!!f&&/^Lesson 2 of/.test(f.s1.cnt||'')&&!!f.s1.name&&f.s1.name!==f.s0.name&&/^Lesson 1 of/.test(f.s2.cnt||'')&&f.s2.name===f.s0.name,T+'TC-R541f the next lesson opens lesson 2 and the previous lesson comes back to lesson 1 ('+JSON.stringify(f)+')',f);
    // g
    let p=null;try{await D.states['practice-m0'](b);await b.settle(900);if(fold)await openMore(b);p=await row(b,'Previous lesson');if(fold)await closeMore(b);}catch(e){L.note(T+'practice: '+String(e).slice(0,140));}
    const pp=lp_(p),pn=ln_(p);
    L.say(!!p&&!!pp&&!!pn&&!!between(p,/^Lesson \d+ of \d+\u25be$/,pp,pn)&&pp.w>=44&&pn.w>=44,T+'TC-R541g in practice the Lesson row keeps the two triangles and "Lesson N of M" between them ('+(p?p.items.map(x=>x.n.replace(/:.*/,'')).join(' | '):'none')+')',p&&p.words);
    // h
    let h=null;try{await b.page.click('button[aria-label="More for this lesson"]',{timeout:3000});await b.settle(600);
      h=await b.page.evaluate(()=>{const v=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(e).visibility!=='hidden';};
        const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
        const sheetUp=[...document.querySelectorAll('button')].some(x=>v(x)&&/^Copy moves$/.test((x.getAttribute('aria-label')||x.textContent||'').trim()))||[...document.querySelectorAll('button')].some(x=>v(x)&&/^(‹|›)/.test((x.textContent||'').trim()));
        const inSheet=e=>{for(let x=e.parentElement;x;x=x.parentElement){if(getComputedStyle(x).position==='fixed'&&!(g&&x.contains(g)))return true;}return false;};
        const we=[...document.querySelectorAll('div,span')].filter(e=>v(e)&&[...e.childNodes].some(c=>c.nodeType===3&&/^Lesson \d+ of \d+$/.test(c.textContent.trim())));const w=we.map(e=>Math.round(e.getBoundingClientRect().bottom)),wTop=we.map(e=>Math.round(e.getBoundingClientRect().top));
        return {sheetUp,w,wTop,sheet:we.map(inSheet),boardTop:g?Math.round(g.getBoundingClientRect().top):null,boardBot:g?Math.round(g.getBoundingClientRect().bottom):null};});
      await b.page.mouse.click(8,8);await b.settle(300);}catch(e){L.note(T+'more sheet: '+String(e).slice(0,140));}
    L.say(!!h&&h.sheetUp,T+'TC-R541h DENOMINATOR the More sheet is up ('+JSON.stringify(h)+')');
    L.say(!!h&&h.w.length===1&&h.boardTop!=null&&(fold?h.sheet[0]===true:(h.sheet[0]===false&&h.boardBot!=null&&h.wTop[0]>=h.boardBot-0.5)),T+'TC-R541h with the More sheet up there is ONE "Lesson N of M" on the screen and it is the Lesson row\'s, '+(fold?'the sheet\'s first row (under 700 tall)':'under the board (LS14; was above it)')+' ('+JSON.stringify(h)+')');
    L.say(b.errs.length===0,T+'TC-R541 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
},'300-previous-and-next-in-the-top-row-everywhere');
