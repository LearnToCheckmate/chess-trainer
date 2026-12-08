'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path. The line asserted is read off the final
// position (getStatus), not from the engine, so no engine number is asserted.
// gates/regress/332-review-stalemate-result-line.js - AT THE LAST PLY OF A GAME THAT ENDS IN STALEMATE, REVIEW'S LINE-CARD BOX READS
// "Stalemate. Draw, 1/2-1/2", IN THE SAME SHAPE AS THE CHECKMATE LINE. TC-R555sm-a..d.
//
// WHY [#555 B2; jobs/the-finished-games-line-card-box-could-show-the-result-2026-12-04, his Desk pick C on q11 (docs/run-answers
// build__1796689671409-q11-answer), after his pick A on question 140 ('Checkmate. White wins, 1-0', and in the same shape 'Draw by repetition.
// 1/2-1/2')]. B3 built the result line and gated the mate (gate 306 TC-R538g); the stalemate words waited on q11 and were not gated.
// WHAT IT READS: Sam Loyd's ten-move stalemate (1.e3 a5 2.Qh5 Ra6 3.Qxa5 h5 4.h4 Rah6 5.Qxc7 f6 6.Qxd7+ Kf7 7.Qxb7 Qd3 8.Qxb8 Qh7 9.Qxc8 Kg6
// 10.Qe6, Black to move with no legal move and not in check) imported into Review, at its last ply, at kunal761 and 320x568.
//  TC-R555sm-a DENOMINATOR the review reached the last ply and the line-card box is in its no-moves state, with no cards (its own L.say);
//  TC-R555sm-b the box reads exactly "Stalemate. Draw, 1/2-1/2";
//  TC-R555sm-c the line is whole inside the screen, cut by nothing;
//  TC-R555sm-d zero app errors.
// CONTROL-RECORD: e3680273 2026-12-08 total=9 red=2 scope=trial:ffe2f638f5e5 how=(run at f190779c) #555 B2: THE TREE BEFORE (fec1aa5e's chess.jsx, B3's 'Stalemate. 1/2-1/2') - TC-R555sm-b red at kunal761 and se; the denominator, the fit line and zero errors green. The fix (trial 1639c46521cb) 9/0
const L=require('../lib');const R=require('../drive/review');
const PGN='[Event "Loyd stalemate"]\n[White "Loyd"]\n[Black "Stalemate"]\n[Result "1/2-1/2"]\n\n1. e3 a5 2. Qh5 Ra6 3. Qxa5 h5 4. h4 Rah6 5. Qxc7 f6 6. Qxd7+ Kf7 7. Qxb7 Qd3 8. Qxb8 Qh7 9. Qxc8 Kg6 10. Qe6 1/2-1/2';
L.run(async()=>{
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch({geo,name:'g9sm-'+geo,store:{ct_pool:'3'}});await b.open();
    let g=null;try{await R.importPgn(b,PGN);await R.startReview(b);await R.goPly(b,999);
      for(let i=0;i<24;i++){await b.page.waitForTimeout(250);g=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-lines"]');const n=document.querySelector('[data-ct="rev-lines-none"]');
        return {state:e?e.getAttribute('data-state'):null,none:n?(n.innerText||'').trim():null,fits:!!n&&n.scrollWidth<=n.clientWidth+1&&n.getBoundingClientRect().right<=innerWidth&&n.getBoundingClientRect().left>=0,cards:document.querySelectorAll('[data-ct="rev-line-card"]').length};});if(g.state==='none')break;}}
    catch(e){L.note(T+String(e).slice(0,160));}
    L.say(!!g&&g.state==='none'&&g.cards===0&&!!g.none,T+'TC-R555sm-a DENOMINATOR at the last ply the line-card box is in its no-moves state with no cards ('+JSON.stringify(g)+')',g);
    L.say(!!g&&g.none==='Stalemate. Draw, 1/2-1/2',T+'TC-R555sm-b the box reads "Stalemate. Draw, 1/2-1/2" ("'+(g&&g.none)+'")',g&&g.none);
    L.say(!!g&&g.fits===true,T+'TC-R555sm-c the line is whole inside the screen',g);
    L.say(b.errs.length===0,T+'TC-R555sm-d zero app errors',b.errs.slice(0,3));
    await b.close();}
},'332-review-stalemate-result-line');
