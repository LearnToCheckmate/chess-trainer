'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it reads the puzzle button row.
// gates/regress/267-puzzle-row-the-same-five-every-time.js - THE PUZZLE BUTTON ROW IS THE SAME FIVE BUTTONS EVERY TIME: SOLVED, HINT AND SHOW
// ARE SWITCHED OFF AND RESET STAYS LIVE. TC-R464a..c.
//
// WHY [#554, his screenshots of 8:59pm and 9:00pm Fri 27 Nov; jobs/puzzles-the-button-row-is-the-same-every-time-2026-12-01; amber
// flags/amber-554-puzzle-row-always-five]. On some puzzles only Back and Next showed, and all five after going forward and back: a solved
// puzzle dropped Hint, Show and Reset from the Puzzles row (and a solved daily hid them), so a puzzle that opened solved showed two buttons.
// WHAT IT ASSERTS, at kunal761 and 320x568 (se), each state reached by gates/drive/puzzles.js and the row found by its buttons' names:
//  a  on a training puzzle (train) the row is Previous puzzle, Hint, Show move, Reset, Next puzzle, all live;
//  b  solved (train-solved), the row is the SAME five names in the same order and the same boxes (within 1px), Hint and Show switched off
//     (disabled), Reset and the two triangles live;
//  c  a tap on the switched-off Hint changes nothing (no hint text appears); Reset brings the puzzle back unsolved (Hint live again).
// CONTROL-RECORD: b52648db 2026-12-01 total=15 red=8 scope=trial:9f2fa950a2a7 how=#554 n79: the tree before (a solved puzzle drops Hint, Show and Reset) - at both phones TC-R464b's two lines and both TC-R464c lines red (the row read Previous, Next); TC-R464a, the solved precondition and zero errors green. The fix 15/0 (trial 5353187a8ec5)
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=15 red=8 scope=trial:4f0bef62d40a how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/puzzles-the-button-row-is-the-same-every-time-2026-12-01.json, CHECKED at base 52c47fe5; the real tree bundle 4fd6595d4464): break a-solved-puzzle-drops-three, a solved puzzle drops Hint, Show and Reset from the row again - the gate's one run over every situation
// CONTROL-RECORD: 0b7517de 2026-12-16 total=15 red=4 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - TC-R464a and TC-R464b (the six with Flip) red at kunal761 and se. Trial 15/0
const L=require('../lib');const Z=require('../drive/puzzles');
const NAMES=['Previous move','Hint','Show move','Reset','Flip','Next move'];   /* RE-PINNED batch 17 LY20 (his q6 = Desk 202 A, pick A): Flip before the forward arrow - six now, the same six every time */ const NAMES_WAS=['Previous move','Hint','Show move','Reset','Next move'];void NAMES_WAS;   /* RE-PINNED [#554 item 117, his Q27; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18]: the row's ends step the puzzle's MOVES now (card 70's solid StepArrow) and the previous and next puzzle moved to the count row under it (gate 292). Was Previous puzzle, Hint, Show move, Reset, Next puzzle. The step ends are off where there is nowhere to step (Previous move at the start, Next move on the live position), so 'live' below reads Hint, Show and Reset */
const LIVE=['Hint','Show move','Reset'];
const row=(b)=>b.page.evaluate((NAMES)=>{const r=document.querySelector('[data-ct="pz-row"]');if(!r)return null;
  return [...r.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&getComputedStyle(x).visibility!=='hidden';}).map(x=>{const q=x.getBoundingClientRect();
    return {name:x.getAttribute('aria-label')||'',dis:x.disabled,x:Math.round(q.x*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};});},NAMES);
const msg=(b)=>b.page.evaluate(()=>((document.body.innerText||'').match(/💡/g)||[]).length);
L.run(async()=>{
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'267-'+geo,store:{ct_pool:'1'}}));let ok=true;
    try{await b.open();await Z.states['train'](b);await b.settle(800);}catch(e){ok=false;L.note(T+'train: '+String(e).slice(0,140));}
    const r0=ok?await row(b):null;
    L.say(!!r0&&JSON.stringify(r0.map(x=>x.name))===JSON.stringify(NAMES)&&r0.filter(x=>LIVE.includes(x.name)).every(x=>!x.dis),T+'TC-R464a an unsolved puzzle\'s row is the six (LY20: with Flip), Hint, Show and Reset live: '+(r0?r0.map(x=>x.name+(x.dis?'(off)':'')).join(', '):'none'),r0);
    let ok2=true;try{await Z.states['train-solved'](b);await b.settle(1000);}catch(e){ok2=false;L.note(T+'train-solved: '+String(e).slice(0,140));}
    const r1=ok2?await row(b):null;const sol=ok2&&await b.page.evaluate(()=>/Solved/.test(document.body.innerText||''));
    L.say(ok2&&sol&&!!r1,T+'TC-R464 PRECONDITION the puzzle was solved (the screen says Solved) and the row read',{sol,r1});
    const sameBoxes=!!r0&&!!r1&&r0.length===r1.length&&r0.every((x,i)=>Math.abs(x.x-r1[i].x)<=1&&Math.abs(x.w-r1[i].w)<=1&&Math.abs(x.h-r1[i].h)<=1);
    L.say(!!r1&&JSON.stringify(r1.map(x=>x.name))===JSON.stringify(NAMES)&&sameBoxes,T+'TC-R464b solved, the row is the same six in the same boxes: '+(r1?r1.map(x=>x.name).join(', '):'none'),{r0,r1});
    const st=r1?Object.fromEntries(r1.map(x=>[x.name,x.dis])):{};
    L.say(!!r1&&st['Hint']===true&&st['Show move']===true&&st['Reset']===false&&st['Previous move']===false&&st['Next move']===true,T+'TC-R464b Hint and Show are switched off, Reset and Previous move live, Next move off on the live position ('+JSON.stringify(st)+')',st);
    let quiet=null,back=null;try{const had=await msg(b);await b.page.locator('[data-ct="pz-row"] button[aria-label="Hint"]').click({force:true,timeout:3000});await b.settle(400);quiet=(await msg(b))===had;
      await b.page.locator('[data-ct="pz-row"] button[aria-label="Reset"]').click({timeout:3000});await b.settle(900);const r2=await row(b);back=!!r2&&r2.filter(x=>LIVE.includes(x.name)).every(x=>!x.dis);}catch(e){L.note(T+'taps: '+String(e).slice(0,140));}
    L.say(quiet===true,T+'TC-R464c a tap on the switched-off Hint shows no hint',{quiet});
    L.say(back===true,T+'TC-R464c Reset brings the puzzle back unsolved, Hint, Show and Reset live again',{back});
    L.say(b.errs.length===0,T+'TC-R464 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
});
