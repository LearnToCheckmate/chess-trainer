'use strict';
// gates/regress/300-previous-and-next-in-the-top-row-everywhere.js - PREVIOUS AND NEXT SIT IN THE TOP ROW, EITHER SIDE OF 'N OF M', ON EVERY
// PHONE: PUZZLES AND LESSONS. TC-R541a..f.
//
// WHY [#554 B4e; his q17 answer, docs/run-answers orchestrator-B15-DESK-ANSWERS-Q12-TO-Q19-2026-12-01 part 6: "since we're putting the arrows of
// previous and next puzzle on the top why not keep it consistent here too and all other places", and his q13 A (part 2): Previous and Next
// puzzle in the top row either side of 'Puzzle N of M', the hint takes that row while it is up, on a short phone the rating shows in the solved
// box]. Lesson N of M sits in the top row with the previous and next lesson either side (the lessons job,
// lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18), and Puzzles does the same on every phone, not only a
// short one. The other screens that switch items (the drill cards, motifs, ideas) are NOT in this part (left for later, the run's rule that
// nothing new starts). The board never shrinks and every button stays 44.
// THE ENGINE BRANCH: every launch passes ct_pool; nothing asserted depends on the engine.
// WHAT IT ASSERTS, at kunal761, 390x844 (the wider phone) and se (320x568), each row found by its buttons' NAMES (aria-label) and the count by
// its WORDS, never by a hook this build added:
//  a  PUZZLES (drive train): the top row - the row holding 'Back to Journey' - holds Previous puzzle and Next puzzle, each at least 44x44 and
//     drawing the hollow triangle with a bar, with 'Puzzle 1 of M' painted between them; Previous puzzle is switched off on the first puzzle;
//     there is no second Previous/Next puzzle pair on the screen (the count row under the step row is gone);
//  b  the board is as wide as the screen (375 at kunal761, 390 at 390x844, 320 at se) - it did not shrink for the row;
//  c  with the hint up (drive train-hint) the hint takes the top row and the two triangles are not shown (his q13 A);
//  d  solved (train-solved): at se the solved box carries the puzzle's rating ('rating 600'); wider than 340 the top row carries it after the
//     tier chip (his q13 A: the rating where there is room, in the solved box on a short phone);
//  e  LESSONS (drive demo-m1, the first lesson): the top row - the row holding 'Close lesson' - holds the previous and next lesson, each at least
//     44x44 with the hollow triangle, 'Lesson 1 of M' painted between them over the lesson's name, Previous switched off on the first lesson,
//     and no Lesson N of M row anywhere else; the board as wide as the screen;
//  f  a tap on the next lesson opens lesson 2 ('Lesson 2 of M', a different name) and the previous lesson comes back to lesson 1.
//  and zero app errors.
// CONTROL-RECORD: (filled from the run on the tree before the change)
const L=require('../lib');const Z=require('../drive/puzzles'),D=require('../drive/lesson');
const GEOS=['kunal761','390','se'];
const row=(b,anchor)=>b.page.evaluate((anchor)=>{
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';};
  const a=[...document.querySelectorAll('button')].find(x=>vis(x)&&(x.getAttribute('aria-label')||'')===anchor);if(!a)return null;
  const ar=a.getBoundingClientRect();
  // the top row: every visible button whose vertical centre is within 6px of the anchor's
  const same=[...document.querySelectorAll('button')].filter(x=>vis(x)&&Math.abs((x.getBoundingClientRect().top+x.getBoundingClientRect().height/2)-(ar.top+ar.height/2))<6);
  const box=e=>{const r=e.getBoundingClientRect();return {x:Math.round(r.left*10)/10,r:Math.round(r.right*10)/10,y:Math.round(r.top*10)/10,b:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};};
  const hollow=e=>{const p=e.querySelector('svg polygon'),rc=e.querySelector('svg rect');if(!p||!rc)return false;const f=getComputedStyle(p).fill;return f==='none'||/rgba\(0, 0, 0, 0\)/.test(f);};
  const items=same.map(x=>({n:x.getAttribute('aria-label')||'',dis:x.disabled,hollow:hollow(x),...box(x)})).sort((p,q)=>p.x-q.x);
  const words=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&[...e.childNodes].some(c=>c.nodeType===3&&/^(Puzzle|Lesson) \d+ of \d+$/.test(c.textContent.trim()))).map(e=>({t:e.textContent.trim(),...box(e)}));
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  return {anchor:box(a),items,words,board:g?box(g):null,vw:innerWidth,
    pairs:{prevPz:[...document.querySelectorAll('button')].filter(x=>vis(x)&&x.getAttribute('aria-label')==='Previous puzzle').length,
           nextPz:[...document.querySelectorAll('button')].filter(x=>vis(x)&&x.getAttribute('aria-label')==='Next puzzle').length}};},anchor);
const between=(m,re,left,right)=>{const w=m.words.find(x=>re.test(x.t));return !!w&&!!left&&!!right&&w.x>=left.r-1&&w.r<=right.x+1&&Math.abs((w.y+w.b)/2-(left.y+left.b)/2)<12?w:null;};
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'300-'+geo,store:{ct_pool:'1'}}));await b.open();
    // a, b
    let m=null;try{await Z.states['train'](b);await b.settle(900);m=await row(b,'Back to Journey');}catch(e){L.note(T+'train: '+String(e).slice(0,140));}
    L.say(!!m,T+'TC-R541a DENOMINATOR the puzzle screen is up and its top row found by "Back to Journey"',m&&m.anchor);
    const pv=m&&m.items.find(x=>x.n==='Previous puzzle'),nx=m&&m.items.find(x=>x.n==='Next puzzle');
    L.say(!!pv&&!!nx&&pv.w>=44&&pv.h>=44&&nx.w>=44&&nx.h>=44&&pv.hollow&&nx.hollow,T+'TC-R541a Previous and Next puzzle are in the top row, each at least 44x44 and the hollow triangle ('+(pv?pv.w+'x'+pv.h:'none')+', '+(nx?nx.w+'x'+nx.h:'none')+')',m&&m.items);
    const w0=m&&between(m,/^Puzzle 1 of \d+$/,pv,nx);
    L.say(!!w0,T+'TC-R541a "Puzzle 1 of M" is painted between them, on their line',m&&m.words);
    L.say(!!pv&&pv.dis===true&&!!m&&m.pairs.prevPz===1&&m.pairs.nextPz===1,T+'TC-R541a Previous puzzle is off on the first puzzle, and there is ONE pair on the screen (no count row under the buttons): '+JSON.stringify(m&&m.pairs),m&&m.pairs);
    L.say(!!m&&!!m.board&&Math.abs(m.board.w-m.vw)<=0.6,T+'TC-R541b the board is as wide as the screen ('+(m&&m.board?m.board.w:'none')+' of '+(m&&m.vw)+')',m&&m.board);
    // c
    let h=null;try{await Z.states['train-hint'](b);await b.settle(700);h=await b.page.evaluate(()=>{const v=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};
      return {hint:[...document.querySelectorAll('span,div')].some(e=>v(e)&&/^\u{1F4A1}/u.test((e.textContent||'').trim())&&e.getBoundingClientRect().top<60),
        tri:[...document.querySelectorAll('button')].filter(x=>v(x)&&/^(Previous|Next) puzzle$/.test(x.getAttribute('aria-label')||'')).length};});}catch(e){L.note(T+'hint: '+String(e).slice(0,140));}
    L.say(!!h&&h.hint&&h.tri===0,T+'TC-R541c with the hint up the hint takes the top row and the two triangles are not shown ('+JSON.stringify(h)+')',h);
    // d
    let s=null;try{await Z.states['train-solved'](b);await b.settle(900);s=await b.page.evaluate(()=>{const v=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};
      const solved=[...document.querySelectorAll('div')].filter(e=>v(e)&&/^\u{1F389} Solved!/u.test((e.innerText||'').trim())).pop();const tb=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='Back to Journey');
      const top=tb?tb.parentElement:null;return {box:solved?(solved.innerText||'').replace(/\s+/g,' ').trim():null,top:top?(top.innerText||'').replace(/\s+/g,' ').trim():null};});}catch(e){L.note(T+'solved: '+String(e).slice(0,140));}
    const SMALL=geo==='se';
    L.say(!!s&&(SMALL?/rating \d{3,4}/.test(s.box||''):(/·\s*(\d{3,4}|✓)/.test(s.top||''))),T+'TC-R541d solved: the rating '+(SMALL?'is in the solved box':'(or the solved tick) follows the chip in the top row')+' ('+JSON.stringify(SMALL?s&&s.box&&s.box.slice(-40):s&&s.top)+')',s);
    // e, f
    let l=null;try{await D.states['demo-m1'](b);await b.settle(900);l=await row(b,'Close lesson');}catch(e){L.note(T+'lesson: '+String(e).slice(0,140));}
    L.say(!!l,T+'TC-R541e DENOMINATOR the lesson is up and its top row found by "Close lesson"',l&&l.anchor);
    const lp=l&&l.items.find(x=>/^Previous lesson/.test(x.n)),ln=l&&l.items.find(x=>/^Next lesson/.test(x.n));
    L.say(!!lp&&!!ln&&lp.w>=44&&lp.h>=44&&ln.w>=44&&ln.h>=44&&lp.hollow&&ln.hollow,T+'TC-R541e the previous and next lesson are in the top row, each at least 44x44 and the hollow triangle',l&&l.items);
    const lw=l&&between(l,/^Lesson 1 of \d+$/,lp,ln);
    L.say(!!lw&&lp.dis===true&&l.words.filter(x=>/^Lesson \d+ of \d+$/.test(x.t)).length===1,T+'TC-R541e "Lesson 1 of M" is painted between them, once on the screen, and the previous lesson is off on the first',l&&{words:l.words,prev:lp});
    L.say(!!l&&!!l.board&&Math.abs(l.board.w-l.vw)<=0.6,T+'TC-R541e the lesson board is as wide as the screen ('+(l&&l.board?l.board.w:'none')+' of '+(l&&l.vw)+')',l&&l.board);
    let f=null;try{const nm0=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-name"]');return e?e.textContent:'';});
      await b.page.locator('button[aria-label^="Next lesson:"]').first().click();await b.settle(1200);const l2=await row(b,'Close lesson');const nm1=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-name"]');return e?e.textContent:'';});
      await b.page.locator('button[aria-label^="Previous lesson:"]').first().click();await b.settle(1200);const l3=await row(b,'Close lesson');
      f={n2:l2&&l2.words.map(x=>x.t),n3:l3&&l3.words.map(x=>x.t),nm0,nm1};}catch(e){L.note(T+'lesson nav: '+String(e).slice(0,140));}
    L.say(!!f&&(f.n2||[]).some(t=>/^Lesson 2 of/.test(t))&&f.nm0!==f.nm1&&(f.n3||[]).some(t=>/^Lesson 1 of/.test(t)),T+'TC-R541f the next lesson opens lesson 2 and the previous lesson comes back to lesson 1 ('+JSON.stringify(f)+')',f);
    L.say(b.errs.length===0,T+'TC-R541 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
},'300-previous-and-next-in-the-top-row-everywhere');
