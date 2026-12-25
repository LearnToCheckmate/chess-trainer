'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'. Block B's payoff is chosen by the app's own depth-2 search
// (finishLine -> bestMove), not by Stockfish, so it is the same on every run.
// gates/regress/375-puzzle-payoff-and-online-rating.js - TWO SHIPPED FEATURES THAT NO GATE ASSERTED: THE PAYOFF AFTER A SOLVED PUZZLE, AND
// THE ONLINE RATING. TC-FC-375a..b.
// WHY [batch 17 B4, QA8's remainder; jobs/coverage-count-features]: section 2 of claude/agents/FEATURE-COVERAGE-550.md lists five SHIPPED
// features with no test case - lesson-notation, lesson-auto-finish, achievements, rating, feedback. Gates 73 (achievements, TC-R49) and 258,
// 266, 298 (feedback) already assert two of them; of the other three, lesson-notation HAS NO ROUTE: 'Read chess notation' is a row of the coach
// sheet only, and the one thing that opens that sheet (the Home coach card, chess.jsx `_coach`, `setCoachOpen(true)`) has been rendered nowhere
// since #314 (44984f93, 6 Sep 2026: the slim coach line replaced it) - so no gate can drive it as a player would, and none is written here. NONE OF THE FIVE HAS A USER STORY (fmap: "the other 25: none"), so
// the case rows carry "no story (feature x)" and the features-covered count does not move; this gate is test coverage, not a story.
// GEOMETRY: kunal761 (375x761, R19) only - what it asserts is behaviour, not layout.
//  TC-FC-375a lesson-auto-finish (#358): generated puzzle g56 (6k1/rb3p2/pq2r1pp/1p1n4/2pN4/2P4P/1PQ3P1/1B1RR1K1 w), solved by Rxe6 fxe6 Qxg6+,
//             is not mate on the last solving move; the app plays the payoff itself - 2 more plies to a checkmate - with no input. Pinned to the
//             board: the occupied squares after the payoff are the mate position's, which the gate computes with the app's own move code.
//  TC-FC-375b rating (#349): an online game (gate 103's stand-in cloud, ?g=ABCDE) settles 1-0 with both players at 400 on the game record;
//             the winner's ct_rating goes 400 -> 428 over 1 game (K 56 under 10 games, expected score 0.5: 56 x 0.5 = 28, computed here), and
//             the result shows '+28' in [data-ct=rating-change].
// CT_G375_ONLY=b (the payoff) or c (the rating) runs one block.
// CONTROL-RECORD: 282d2eff 2026-12-15 total=10 red=1 scope=trial:e6362de9cf8d how=batch 17 B4 QA8: the puzzle payoff never played (chess.jsx, the solve path's playFinish call made unreachable) - TC-FC-375a's payoff line red, the board stays on the solved position; the tree's trial e38bb94641c8 10/0
// CONTROL-RECORD: 282d2eff 2026-12-15 total=10 red=2 scope=trial:2f524acd5355 how=batch 17 B4 QA8: the online rating exchange skipped (chess.jsx, the settle effect returns before eloDelta) - both TC-FC-375b lines red (400 over 0 games, no rating-change)
const L=require('../lib');const E=require('../engine-extract');const fs=require('fs'),path=require('path');
const ONLY=process.env.CT_G375_ONLY||'';const on=k=>!ONLY||ONLY===k;
const occ=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0).join(',');});
const fenOcc=(fen)=>{const rows=fen.split(' ')[0].split('/');const out=[];rows.forEach((r,ri)=>{let c=0;for(const ch of r){if(/\d/.test(ch))c+=+ch;else{out.push(ri*8+c);c++;}}});return out.sort((a,b)=>a-b).join(',');};
L.run(async()=>{
  // ════════ B: the payoff after a solved puzzle ════════
  if(on('b')){const G56=require('../drive/puzzles').place('g56').n; /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */const FEN='6k1/rb3p2/pq2r1pp/1p1n4/2pN4/2P4P/1PQ3P1/1B1RR1K1 w - - 0 1';
    let g=E.fromFEN(FEN);const sq=m=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr);const W=[];for(const s of ['Rxe6','fxe6','Qxg6+']){const m=E.findMoveBySAN(g,s);W.push(m);g=E.makeMove(g,m);}
    const solved=fenOcc(E.toFEN(g));const notMate=E.getStatus(g)!=='checkmate';let f=g;const fl=[];for(let i=0;i<4;i++){if(/mate/.test(E.getStatus(f)))break;const mv=E.bestMove(f,2,0);if(!mv)break;f=E.makeMove(f,mv);fl.push(mv);}
    const mated=E.getStatus(f)==='checkmate';const end=fenOcc(E.toFEN(f));
    L.say(notMate&&mated&&fl.length===2,'TC-FC-375a PRECONDITION (node) g56 solved by Rxe6 fxe6 Qxg6+ is not mate, and the app\'s own payoff search finds mate '+fl.length+' plies on',{fl:fl.length});
    const b=await L.launch({geo:'kunal761',name:'g375b',store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await require('../drive/puzzles').states['train-first'](b);await b.page.click('[data-ct="pz-count"]');await b.settle(400);await b.page.fill('[data-ct="pz-go-num"]',String(G56));await b.page.click('[data-ct="pz-go-btn"]');await b.settle(900);}catch(e){ok=false;L.note('B route: '+String(e.message||e).slice(0,140));}
    const o0=await occ(b);
    L.say(ok&&o0===fenOcc(FEN),'TC-FC-375a PRECONDITION puzzle '+G56+' of the first rank is g56, read off the board ('+(o0===fenOcc(FEN))+')',{o0});
    if(o0===fenOcc(FEN)){const mv=async(m)=>{const s=sq(m);await b.move(s.slice(0,2),s.slice(2,4),0);};
      await mv(W[0]);await b.settle(1500);await mv(W[2]);await b.settle(400);const o1=await occ(b);await b.settle(4500);const o2=await occ(b);
      L.say(o1===solved,'TC-FC-375a the solving moves are on the board (Rxe6, the reply fxe6, Qxg6+)',{o1,solved});
      L.say(o2===end&&o2!==solved,'TC-FC-375a with no input the app plays the payoff to the mate: the board ends on the mate position\'s squares',{o2,end});}
    L.say(b.errs.length===0,'TC-FC-375a zero app errors',b.errs.slice(0,3));await b.close();}
  // ════════ C: the online rating ════════
  if(on('c')){const src=fs.readFileSync(path.join(__dirname,'103-online-flag-auto-end.js'),'utf8');
    const STUB=new Function('return ('+src.slice(src.indexOf('const STUB=')+'const STUB='.length,src.indexOf('\nconst results=')).trim().replace(/;$/,'')+')')();
    const K=56,exp=0.5,want=Math.round(K*(1-exp));
    const b=await L.launch({geo:'kunal761',name:'g375c',store:{ct_pool:'3'}});await b.ctx.addInitScript(STUB,{meWhite:true,sinceMs:1000});await b.open('index.html?g=ABCDE');await b.settle(4000);
    const r0=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_rating')||'null');}catch(e){return 'bad';}});
    const live=await b.page.evaluate(()=>!!window.__vc&&window.__vc.doc.status==='active');
    L.say(live&&(r0===null||(r0&&r0.r===400&&!r0.n)),'TC-FC-375b PRECONDITION the stand-in online game is open and the player is unrated (400, 0 games: '+JSON.stringify(r0)+')',{live,r0});
    /* RE-KEYED batch 18 (PL15): a game counts for the rating from its second half-move on, so both have moved before he wins it */await b.page.evaluate(()=>window.__vc.push({moves:['e4','e5'],moveAt:Date.now()}));await b.settle(1200);
    await b.page.evaluate(()=>{const d=window.__vc.doc;window.__vc.push({w:{...d.w,rating:400},b:{...d.b,rating:400},result:'1-0',status:'done',endBy:'resign'});});await b.settle(3000);
    const r1=await b.page.evaluate(()=>{let v=null;try{v=JSON.parse(localStorage.getItem('ct_rating')||'null');}catch(e){}const e=[...document.querySelectorAll('[data-ct="rating-change"]')].find(x=>x.getBoundingClientRect().width>0);return {v,chg:e?(e.innerText||'').replace(/\s+/g,' ').trim():null};});
    L.say(!!r1.v&&Math.round(r1.v.r)===400+want&&r1.v.n===1,'TC-FC-375b the win moves the rating 400 -> '+(r1.v&&Math.round(r1.v.r))+' over '+(r1.v&&r1.v.n)+' game (want '+(400+want)+': K '+K+' x (1 - '+exp+'))',r1.v);
    L.say(!!r1.chg&&new RegExp('\\+'+want+'\\b').test(r1.chg),'TC-FC-375b the result shows the change: "'+r1.chg+'"',r1.chg);
    L.say(b.errs.length===0,'TC-FC-375b zero app errors',b.errs.slice(0,3));await b.close();}
},'375-puzzle-payoff-and-online-rating');
