'use strict';
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: three short constructed games (two book-prefix games, one with 1. g4 graded Mistake), reviewed at kunal761, pool 3.
//   NEVER VISITS: a full-length game, a game whose key moments fall inside a long book prefix, Brilliant or Great key moments, the flipped
//   board, any geometry but kunal761.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: the key moments it follows are the grades of a fresh review.
// gates/regress/257-key-moments-are-the-grades-the-chip-shows.js - REVIEW'S 'NEXT KEY MOMENT' JUMPS ONLY TO PLIES WHOSE CHIP SHOWS A KEY
// GRADE, NEVER TO A PLY BADGED BOOK. TC-R461a..c.
//
// WHY [#554; jobs/grade-ladder-has-five-independent-copies, whatIsLeft "the key-moments chips still paint the raw a.cls"]. #422 made effCls
// the one definition of the grade a ply is SHOWN as, and left keyPlies reading the raw cls on purpose. Measured on #554's tree before the fix,
// at kunal761: after 1. e4 e5 2. Nf3 f5 3. Nxe5 the toolbar read 'Next key moment (1)' and every tap landed on '2… f5 ≡ Book'; after
// 1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 it landed on '1… e5 ≡ Book best Nf6' - a key moment the chip on the same ply says is a book move. keyPlies
// now reads effLabel (amber-554-key-moments-skip-book).
// WHAT IT ASSERTS, for three short games imported and reviewed at kunal761 (each ply's chip read by walking the moves):
//  a  the two book-prefix games: the key-moment count equals the number of plies whose chip shows a key grade (Brilliant, Great, Miss,
//     Mistake, Blunder, Inaccuracy) - zero for both - and no chip-Book ply is counted;
//  b  a game with a key grade outside the book (1. g4 graded Mistake): the count is the chip count, at least one (the DENOMINATOR: the
//     button is live and has somewhere to go);
//  c  ... and every 'Next key moment' tap lands on a ply whose chip shows a key grade.
// CONTROL-RECORD: e35d73ab 2026-12-01 total=13 red=2 scope=trial:d042a886588e how=#554 n60: the tree before (keyPlies on the raw cls) - both TC-R461a lines red ('Next key moment (1)' on two games whose every chip reads Book); preconditions, denominators, 461b and 461c green
// CONTROL-RECORD: d76455f2 2026-12-03 total=16 red=7 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - TC-R461 PRECONDITION, b and c red at kunal761 (no chip read); the re-key 16/0 on 47c224e35e5c
const L=require('../lib');const R=require('../drive/review');
const KS=['Brilliant','Great','Miss','Mistake','Blunder','Inaccuracy'];
const GAMES=[
  {tag:'book-1',moves:'1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7',n:6,key:false},
  {tag:'book-2',moves:'1. e4 e5 2. Nf3 f5 3. Nxe5 Qf6',n:6,key:false},
  {tag:'g4',moves:'1. g4 d5 2. Bg2 c6 3. h3 e5',n:6,key:true},
];
const ONLY=(process.env.CT_G255_ONLY||'').split(',').filter(Boolean);
const line=(b)=>b.page.evaluate(()=>((document.querySelector('[data-ct="rev-move-line"]')||{}).innerText||'').replace(/\s+/g,' ').trim());
const gradeOf=(t)=>{for(const k of KS.concat(['Book','Best','Excellent','Good','Forced']))if(new RegExp('\\b'+k+'\\b').test(t))return k;return '?';};
L.run(async()=>{
  for(const G of GAMES){if(ONLY.length&&!ONLY.includes(G.tag))continue;const T='kunal761 '+G.tag+' ('+G.moves+'): ';
    const b=await L.launch({geo:'kunal761',name:'255-'+G.tag,store:{ct_pool:'3'}});let ok=true;
    try{await b.open();await R.importPgn(b,'[Event "T"]\n[White "A"]\n[Black "B"]\n[Result "*"]\n\n'+G.moves+' *',180000);await R.startReview(b);}catch(e){ok=false;L.note(T+String(e).slice(0,160));}
    /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19); keepGradeOpen for this walk and the key-moment steps after it (the sheet stays up), off again at the close */
    R.keepGradeOpen(true);
    const chips=[];if(ok)for(let p=1;p<=G.n;p++){try{await R.goPly(b,p);await b.settle(900);chips.push(gradeOf(await line(b)));}catch(e){chips.push('ERR');}}
    const gs257=await b.page.evaluate(()=>({q19:!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'),up:!!document.querySelector('[data-ct="rev-grade-sheet"]')}));
    L.say(!ok||!gs257.q19||gs257.up,T+'TC-R461 PRECONDITION the grade sheet holding the chip is open where q19 C draws it there',gs257);
    const want=chips.filter(c=>KS.includes(c)).length;
    const title=ok?await b.page.evaluate(()=>[...document.querySelectorAll('button')].map(x=>x.getAttribute('title')||x.getAttribute('aria-label')||'').find(t=>/key moment/i.test(t))||''):'';
    const m=/\((\d+)\)/.exec(title);const got=m?+m[1]:(/No key moments/.test(title)?0:-1);
    L.say(ok&&chips.length===G.n&&!chips.includes('ERR')&&!chips.includes('?'),T+'TC-R461 PRECONDITION the game was reviewed and every ply\'s chip read: '+chips.join(' '),{chips});
    if(!G.key){
      L.say(ok&&chips.includes('Book'),T+'TC-R461a DENOMINATOR the game opens in book (a chip reads Book)',{chips});
      L.say(ok&&got===want&&got===0,T+'TC-R461a the key-moment count ('+got+', "'+title+'") equals the plies whose chip shows a key grade ('+want+'): no Book ply is a key moment',{title,want});
    }else{
      L.say(ok&&want>=1&&got===want,T+'TC-R461b the key-moment count ('+got+', "'+title+'") is the chip count ('+want+'), at least one',{title,want});
      const seen=[];for(let k=0;k<Math.max(1,want)+1;k++){try{await b.page.locator('button[title^="Next key moment"],button[aria-label^="Next key moment"]').last().click({timeout:8000});await b.settle(600);seen.push(gradeOf(await line(b)));}catch(e){seen.push('ERR');break;}}
      L.say(seen.length>0&&seen.every(g=>KS.includes(g)),T+'TC-R461c every Next key moment tap lands on a key grade: '+seen.join(' '),{seen});
    }
    L.say(b.errs.length===0,T+'TC-R461 zero app errors',b.errs.slice(0,3));
    R.keepGradeOpen(false);await b.browser.close();}
});
