'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: the line a solved card plays is stored on the card.
// gates/regress/272-brilliant-card-plays-its-line.js - A SOLVED BRILLIANT CARD PLAYS ITS LINE OUT ON THE BOARD, ON ONE ROW: CARD ARROWS
// AT THE ENDS, MOVE ARROWS INSIDE THEM, ANALYZE AND RESET, AND THE CIRCLED PLAY IN THE MIDDLE. US-R127 / TC-R511a..f.
//
// WHY [#554 seat B3, batch 15 item 114, jobs/a-brilliant-card-plays-its-line-out-on-the-board-with-back-and-forward-buttons-and-a-play-
// button-2026-11-22]. Kunal, Sun 22 Nov 2026, on Shirov's 47...Bh3 card: "we should actually show that ... PLAY" (play the line out on the
// board). His Desk card 70 answer (2), Mon 23 Nov (docs/run-answers orchestrator-B14-CARD70-2026-11-23): "put them all on the same row ...
// the ones that move between cards are towards the extremes. The ones that move between moves on the same card are basically inside
// those", and his pick "1: Circled Play": from the ends inwards, previous and next card (hollow triangles with a bar), the move arrows
// (solid triangles), search and reset, and Play as a solid triangle inside a circle in the middle; the line's moves tappable, the current
// one highlighted. The explanation stays.
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 and 320x568 (se): the one-kind player (two Greek gifts) opens the library,
// practises the King hunt deck, and solves its first card (Edward Lasker v Thomas, 11.Qxh7+, whose stored line is the game's own 14 moves
// to mate). Driven after interaction: solved, stepped, played, a move tapped, stepped back, the next card.
// ON THE REAL TREE: 34/0 on trial 1c0bb1dc7ee8 (chess.jsx b5351cd12f68), 1 Dec 2026.
// CONTROL-RECORD: 2ee1c897 2026-12-01 total=34 red=22 scope=trial:3f69daaac777 how=#554 B3 item 114: the tree before (the merged base 2ee1c897's chess.jsx, 270b97ecffcc): a solved famous card keeps the five-slot row (Analyze, Reset; no line, no Play) - every TC-R511a order/size, b, c, d-start and e line red at both sizes; green there by design: the preconditions, 'nothing moved', 'forward again is the same board', the next card and zero errors (the pair's breaks redden 'nothing moved' and e)
// CONTROL-RECORD: a685175e 2026-12-08 total=34 red=22 scope=trial:3380b5bbb65e how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-brilliant-card-plays-its-line-out-on-the-board-with-back-and-forward-buttons-and-a-play-button-2026-11-22--554.json, run at base 15c04624; the real tree bundle 2ab4c0547829 passed every checked line): break no-one-row, the solved card keeps the old five-slot row: no move arrows, no circled Play in the middle - red: TC-R511a, TC-R511b, TC-R511c, TC-R511d, TC-R511e
// CONTROL-RECORD: a685175e 2026-12-08 total=34 red=4 scope=trial:41fee38c136c how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-brilliant-card-plays-its-line-out-on-the-board-with-back-and-forward-buttons-and-a-play-button-2026-11-22--554.json, run at base 15c04624; the real tree bundle 2ab4c0547829 passed every checked line): break play-stands-still, Play stops at once instead of running the line - red: TC-R511e
// CONTROL-RECORD: a685175e 2026-12-08 total=34 red=2 scope=trial:29585ec43b08 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-brilliant-card-plays-its-line-out-on-the-board-with-back-and-forward-buttons-and-a-play-button-2026-11-22--554.json, run at base 15c04624; the real tree bundle 2ab4c0547829 passed every checked line): break the-line-row-grows, the one row is 52 tall, so the solve moves the controls (the board is sacred: a row that can appear must keep its box) - red: TC-R511a
// CONTROL-RECORD: 0b7517de 2026-12-16 total=34 red=4 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B4) TC-R511a both lines (the six with Flip, and all six 44 tall on one line) red at kunal761 and se. Trial 34/0
// SELECTOR-OPENED: pz-line-why reading=presence B6 batch 17: TC-R511c matches the explanation's words read through this hook
const L=require('../lib');
const E=require('../engine-extract.js');
const T=require('../brilliant-fixed-tests.json').tests;
const card=(id)=>{const t=T.find(x=>x.id===id);const pos=E.fromFEN(t.fen);const m=E.getLegal(pos).find(x=>E.cleanSAN(E.toSAN(pos,x,E.applyMove(pos.board,x)))===E.cleanSAN(t.san));
  return {fen:t.fen,uci:E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||''),label:'Brilliant',ts:1791000000000,last:null,why:'You give up a piece here, and it holds.',no:20};};
const GG=[card('FT01'),card('FT02')];
const LASKER=(E.BRIL_CLASSICS||[]).find(r=>r[0]==='lasker-thomas:11Qxh7');
const LINE=LASKER?String(LASKER[5]).split(' '):[];
const GEOS=(process.env.CT_G272_GEOS||'kunal761,se').split(',');
// RE-PINNED at #555 B3 (jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18 part (b), his q17 with his q13 A):
// upright, previous and next CARD moved to the top row either side of 'Card N of M', so the solved card's row is the five line controls; the card
// arrows are read in the top row (TOPCT). Was seven with drill-prev and drill-next at the ends, and the counter read '\u2728 Famous games \u00b7 N of M'.
const ORDER=['pz-line-back','drill-analyse','pz-line-play','drill-reset-solved','drill-flip','pz-line-fwd'];   // RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): Flip before the forward arrow - six
L.run(async()=>{
  L.say(LINE.length===14,'TC-R511 PRECONDITION the Lasker v Thomas card stores the game\'s 14 moves to mate ('+LINE.length+')');
  for(const geo of GEOS){
    const b=await L.launch(L.geoOpts({geo,name:'bril-line-'+geo,store:{ct_mybrilliancies:GG,ct_bril_reset_v1:'1',ct_pool:'3'}}));await b.open();
    const chip=async(k)=>{const el=b.page.locator('[data-ct="bril-ckind"][data-k="'+k+'"], [data-ct="bril-kind"][data-k="'+k+'"]').first();await el.scrollIntoViewIfNeeded({timeout:3000}).catch(()=>{});await el.click({timeout:3000}).catch(()=>{});await b.settle(250);};
    let ok=true;try{await b.tile('Review');await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(700);
      await chip('classic|king-hunt');await chip('played|greek-gift');
      const on=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="bril-ckind"],[data-ct="bril-kind"]')].filter(e=>e.getAttribute('aria-pressed')==='true').map(e=>e.getAttribute('data-k')));
      if(on.join(',')!=='classic|king-hunt'){if(on.includes('played|greek-gift'))await chip('played|greek-gift');}
      await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000});await b.settle(1500);}catch(e){ok=false;}
    const row=()=>b.page.evaluate(()=>{const r=document.querySelector('[data-ct="drill-row"]');if(!r)return null;const rr=r.getBoundingClientRect();
      const btns=[...r.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&getComputedStyle(x).visibility!=='hidden';}).map(x=>{const q=x.getBoundingClientRect();
        return {ct:x.getAttribute('data-ct'),label:x.getAttribute('aria-label'),x:q.left,r:q.right,w:q.width,h:q.height,t:q.top,dis:x.disabled||x.getAttribute('aria-disabled')==='true',circle:!!x.querySelector('svg[data-icon="line-play"],svg[data-icon="line-pause"]'),svg:(x.querySelector('svg')||{}).outerHTML||''};}).sort((a,c)=>a.x-c.x);
      return {line:r.getAttribute('data-line'),h:rr.height,t:rr.top,btns,vw:innerWidth};});
    const box=()=>b.page.evaluate(()=>{const g=(s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};
      const mv=[...document.querySelectorAll('[data-ct="pz-line-move"]')];return {say:g('[data-ct="pz-line-say"]'),moves:mv.map(e=>(e.innerText||'').trim()),cur:mv.findIndex(e=>e.getAttribute('data-cur')==='1'),why:g('[data-ct="pz-line-why"]'),msg:g('[data-ct="pz-msg"]'),counter:g('[data-ct="drill-counter"]')};});
    const boardHtml=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];return g?g.innerHTML.length+':'+[...g.querySelectorAll('img,svg')].map(x=>{const q=x.getBoundingClientRect();return Math.round(q.left)+','+Math.round(q.top);}).join(';'):null;});
    const tap=async(ct)=>{try{await b.page.locator('[data-ct="'+ct+'"]').first().click({timeout:3000});await b.settle(450);return true;}catch(e){return false;}};
    const c0=ok?await box():null;
    L.say(ok&&!!c0&&/^Card 1 of \d+ ▾ ✨ Famous games$/.test(c0.counter||''),geo+' TC-R511 PRECONDITION the King hunt deck is open on its first card ("'+(c0&&c0.counter)+'")');
    const bd0=await b.board();const r0=await row();
    let solved=true;try{await b.move('h5','h7',0);await b.settle(2500);}catch(e){solved=false;}
    const bd1=await b.board();const r1=await row();const h1=await boardHtml();
    // a. one row, in his order, 44 tall, inside the screen; the board did not move
    L.say(solved&&!!r1&&r1.line==='1'&&r1.btns.map(x=>x.ct).join(',')===ORDER.join(','),geo+' TC-R511a the solved card puts every line control on ONE row, from the ends inwards: move back, analyze, PLAY, reset, FLIP, move forward (the card arrows are in the top row) ('+(r1&&r1.btns.map(x=>x.ct).join(', '))+')',r1&&r1.btns.map(x=>({ct:x.ct,x:Math.round(x.x),w:Math.round(x.w)})));
    L.say(!!r1&&r1.btns.length===6&&r1.btns.every(x=>x.h>=43.5&&x.x>=-0.5&&x.r<=r1.vw+0.5&&Math.abs(x.t-r1.btns[0].t)<0.5),geo+' TC-R511a all six are 44 tall, on one line, inside the screen (narrowest '+(r1&&Math.round(Math.min(...r1.btns.map(x=>x.w))))+' wide)');
    L.say(!!bd0&&!!bd1&&Math.abs(bd1.y-bd0.y)<0.5&&Math.abs(bd1.w-bd0.w)<0.5&&!!r0&&!!r1&&Math.abs(r1.h-r0.h)<0.5&&Math.abs(r1.t-r0.t)<0.5,geo+' TC-R511a nothing moved when the card was solved: the board ('+(bd0&&Math.round(bd0.y))+' -> '+(bd1&&Math.round(bd1.y))+') and the row ('+(r0&&Math.round(r0.h))+' -> '+(r1&&Math.round(r1.h))+' tall)',{bd0,bd1});
    // b. the symbols mean one thing: Play is the circled triangle (the only circle in the row); the card arrows are not the move arrows
    const P=r1&&r1.btns.find(x=>x.ct==='pz-line-play'),CP=await b.page.evaluate(()=>{const x=document.querySelector('[data-ct="pz-toprow"] [data-ct="drill-prev"]')||document.querySelector('[data-ct="drill-count-row"] [data-ct="drill-prev"]');/* RE-KEYED batch 18 LY24 (his A2): 700 tall and over the card arrows are the count row under the buttons */return x?{svg:(x.querySelector('svg')||{}).outerHTML||''}:null;}),MB=r1&&r1.btns.find(x=>x.ct==='pz-line-back');
    L.say(!!P&&P.circle&&r1.btns.filter(x=>x.circle).length===1&&/^Play the line$/.test(P.label||''),geo+' TC-R511b Play is the solid triangle inside a circle, and the only circle on the row ("'+(P&&P.label)+'")');
    L.say(!!CP&&!!MB&&CP.svg!==MB.svg&&MB.dis===true,geo+' TC-R511b the card arrow and the move arrow are drawn differently, and move back is off at the start of the line');
    // c. a step plays one move on the board and names it; the line's moves are in the box, the one on the board marked; the explanation stays
    await tap('pz-line-fwd');const c1=await box();const h2=await boardHtml();
    L.say(!!c1&&/^1 of 14: 11…Kxh7\.$/.test(c1.say||'')&&h2!==h1,geo+' TC-R511c a tap on move forward plays 11...Kxh7 on the board and says so ("'+(c1&&c1.say)+'")');
    L.say(!!c1&&c1.moves.length===14&&c1.cur===0&&/^11…Kxh7$/.test(c1.moves[0]||'')&&/Kd2#$/.test(c1.moves[13]||''),geo+' TC-R511c the box lists the line\'s 14 moves, numbered, the one on the board marked ('+(c1&&c1.moves.slice(0,3).join(' '))+' ... '+(c1&&c1.moves[13])+')');
    L.say(!!c1&&/The queen is given up to drag the king out/.test(c1.why||''),geo+' TC-R511c the explanation stays in the box under the line');
    // d. tapping a move in the list goes to it; move back to the start returns the position after his move
    await b.page.locator('[data-ct="pz-line-move"]').nth(4).click({timeout:3000}).catch(()=>{});await b.settle(450);const c2=await box();
    L.say(!!c2&&c2.cur===4&&/^5 of 14: /.test(c2.say||''),geo+' TC-R511d a tap on the fifth move of the list goes there ("'+(c2&&c2.say)+'")');
    await tap('pz-line-back');await tap('pz-line-back');await tap('pz-line-back');await tap('pz-line-back');const h4=await boardHtml();
    await tap('pz-line-back');const c3=await box();const h3=await boardHtml();const r4=await row();
    L.say(!!c3&&/^The position after your move/.test(c3.say||'')&&h3!==h4&&h3!==h2&&!!r4&&(r4.btns.find(x=>x.ct==='pz-line-back')||{}).dis===true,geo+' TC-R511d move back, one move a tap, to the start of the line: the position after his move, and move back is off there ("'+(c3&&c3.say)+'")');
    await tap('pz-line-fwd');const h5=await boardHtml();
    L.say(h5===h2,geo+' TC-R511d and forward from there is 11...Kxh7 again, the same board as the first step',{h2,h5});
    // e. Play runs the line to the end, Pause while it runs
    await tap('pz-line-play');await b.settle(1400);const r2=await row();const c4=await box();
    const P2=r2&&r2.btns.find(x=>x.ct==='pz-line-play');
    L.say(!!P2&&P2.label==='Pause the line'&&P2.circle&&!!c4&&c4.cur>=1,geo+' TC-R511e Play runs the line on its own (move '+(c4&&c4.cur+1)+' after 1.4s) and shows the circled Pause while it runs ("'+(P2&&P2.label)+'")');
    await b.settle(13500);const c5=await box();const r3=await row();const P3=r3&&r3.btns.find(x=>x.ct==='pz-line-play');
    L.say(!!c5&&/^14 of 14: 18\.Kd2 is checkmate\.$/.test(c5.say||'')&&!!P3&&P3.label==='Play the line',geo+' TC-R511e it stops at the end of the line, on the mate ("'+(c5&&c5.say)+'"), and Play is back');
    // f. the next card arrow at the right end goes to the next card
    await tap('drill-next');await b.settle(1200);const c6=await box();
    L.say(!!c6&&/^Card 2 of \d+ ▾ ✨ Famous games$/.test(c6.counter||''),geo+' TC-R511f the card arrow at the right end goes to the next card ("'+(c6&&c6.counter)+'")');
    L.say(b.errs.length===0,geo+' TC-R511f zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'272-brilliant-card-plays-its-line');
