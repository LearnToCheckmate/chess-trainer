'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3', so the app runs its POOLED Stockfish path; the assertions
// read the final position's squares and the line-card box, which is read off the position itself.
// gates/regress/354-review-result-card-off-the-final-position.js - AT THE LAST PLY OF A GAME THAT ENDED ON THE BOARD, REVIEW'S RESULT CARD NO
// LONGER COVERS THE FINAL POSITION ON AN UPRIGHT PHONE: THE LINE-CARD BOX SAYS HOW IT ENDED. TC-R555rc1..rc5.
// WHY [#555 B2, jobs/antagonist-b-554-p2-set-larger-text-landscape-insets-taps-and-the-result-badge-2026-12-08, item (5); his rule: the board
// is always as big as it can be, a bar, row or text box gives way to it]: on #554's bundle the final-position card 'Black won by checkmate'
// covered d4-f5 and hid the e5 pawn. MEASURED at #555 on the head (4e3c6dd0, trial 46fc4a4e6749), the Opera game's last ply (17.Rd8#) at
// 375x761: the card 'White won by checkmate' spans 111..264 x 382..444 over c5 d5 e5 f5 c4 d4 e4 f4, while the line-card box under the board
// already reads 'Checkmate. White wins, 1-0' (his q140 A, gate 306 TC-R538g). The card now goes where that box says it; a game that ended OFF
// the board (a resignation, the clock) has three lines in that box and no result, so it keeps the card, and so do sideways and a tablet.
// WHAT IT READS: the Opera game (mate) and Loyd's stalemate at their last ply, at kunal761 and 320x568; the Opera game cut at 16.Qb8+ with
// Result 1-0 (a resignation) at kunal761; the Opera game at 844x390 sideways.
//  TC-R555rc1 DENOMINATOR the last ply is reached and the board is measured, with at least 10 occupied squares to test.
//  TC-R555rc2 a game that ended on the board, upright: the line-card box states the result ("Checkmate. White wins, 1-0" / "Stalemate. Draw,
//             1/2-1/2") AND nothing is drawn over the final position - the centre of every occupied square hit-tests to that square.
//  TC-R555rc3 PRECONDITION, the detector sees a card: the resigned game (no result in the box) still draws the result card over the board,
//             'White won' with 'game over' - so rc2's absence is the card gone, not a reader that cannot find it.
//  TC-R555rc4 sideways (844x390), where there are no line cards, the card still says 'White won by checkmate'.
//  TC-R555rc5 zero app errors.
// KNOW ITS LIMIT: three games; the card on a non-terminal ending still covers the board (it says who won there and nothing else does).
// AND: the card is pointer-events none, so the square hit test cannot see it - rc2's teeth are the card reader (any 'White won' / 'Black won' /
// 'Draw' box inside the board), and rc3 proves that reader finds a card when one is drawn.
// CONTROL-RECORD: cb003dc4 2026-12-10 total=16 red=4 scope=trial:46fc4a4e6749 how=(run at 2d1bd971) #555 B2 job C item 5: THE TREE BEFORE (4e3c6dd0's chess.jsx, the card over every final position) - TC-R555rc2 red at kunal761 and se for the mate ('White won by checkmate' over the board) and the stalemate ('Draw' over it); rc3 (the resigned game keeps its card), rc4 (sideways keeps it) and the denominators green. The change (trial ea6c81e368f2, which also carries job A's fit change) 16/0
const L=require('../lib');const R=require('../drive/review');
const STALE='[Event "Loyd stalemate"]\n[White "Loyd"]\n[Black "Stalemate"]\n[Result "1/2-1/2"]\n\n1. e3 a5 2. Qh5 Ra6 3. Qxa5 h5 4. h4 Rah6 5. Qxc7 f6 6. Qxd7+ Kf7 7. Qxb7 Qd3 8. Qxb8 Qh7 9. Qxc8 Kg6 10. Qe6 1/2-1/2';
const RESIGN=R.PGN_OPERA.replace('[Event "Live Chess"]','[Event "Resigned"]').replace(' Nxb8 17. Rd8# 1-0',' 1-0');
const read=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const sqs=[...g.children].slice(0,64);const f='abcdefgh';let occ=0;const hidden=[];
  sqs.forEach((s,i)=>{if(!s.querySelector('img,svg'))return;occ++;const q=s.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
    if(!h||!(h===s||s.contains(h)))hidden.push(i);});
  const card=[...g.querySelectorAll('div')].find(d=>/^(White won|Black won|Draw)/.test((d.innerText||'').trim())&&d.children.length===2);
  const n=document.querySelector('[data-ct="rev-lines-none"]');
  const name=(i)=>{const fl=g.getAttribute('data-flip')==='1';const c=i%8,r=Math.floor(i/8);return f[c]+(8-r);};
  return {occ,hidden:hidden.map(name),card:card?(card.innerText||'').replace(/\s+/g,' ').trim():null,box:n?(n.innerText||'').trim():null,w:Math.round(g.getBoundingClientRect().width)};});
async function lastPly(b,pgn){if(pgn)await R.importPgn(b,pgn);else await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,999);
  let r=null;for(let i=0;i<24;i++){await b.page.waitForTimeout(250);r=await read(b);if(r&&(r.box||r.card&&!pgn))break;}await b.settle(400);return await read(b);}
L.run(async()=>{
  for(const geo of ['kunal761','se']){
    const b=await L.launch({geo,name:'g992rc-'+geo,store:{ct_pool:'3'}});await b.open();
    for(const [game,pgn,want] of [['the Opera game (mate)',null,'Checkmate. White wins, 1-0'],['Loyd\'s stalemate',STALE,'Stalemate. Draw, 1/2-1/2']].concat(geo==='kunal761'?[['the Opera game resigned after 16.Qb8+',RESIGN,null]]:[])){
      const t=geo+' '+game+': ';let r=null;try{r=await lastPly(b,pgn);}catch(e){L.note(t+String(e).slice(0,140));}
      L.say(!!r&&r.occ>=10,'TC-R555rc1 DENOMINATOR '+t+'the last ply, the board '+(r&&r.w)+' wide with '+(r&&r.occ)+' occupied squares');
      if(!r)continue;
      if(want)L.say(r.box===want&&!r.card&&r.hidden.length===0,'TC-R555rc2 '+t+'the box under the board says "'+r.box+'" and nothing covers the final position (card: '+(r.card||'none')+'; pieces under something: '+(r.hidden.join(' ')||'none')+')',r);
      else L.say(!!r.card&&/White won/.test(r.card)&&/game over/.test(r.card),'TC-R555rc3 PRECONDITION '+t+'a game that ended off the board keeps its result card ("'+r.card+'"; the box: "'+(r.box||'its lines')+'")',r);
    }
    L.say(b.errs.length===0,'TC-R555rc5 '+geo+': zero app errors',b.errs.slice(0,3));await b.close();}
  {const b=await L.launch({geo:'w844h390',name:'g992rc-side',store:{ct_pool:'3'}});await b.open();let r=null;try{r=await lastPly(b,null);}catch(e){L.note('844x390: '+String(e).slice(0,140));}
    L.say(!!r&&r.occ>=10,'TC-R555rc1 DENOMINATOR 844x390 the Opera game (mate): the last ply, the board '+(r&&r.w)+' wide');
    L.say(!!r&&r.card==='White won by checkmate','TC-R555rc4 844x390: sideways, with no line cards, the result card still says it ("'+(r&&r.card)+'")',r);
    L.say(b.errs.length===0,'TC-R555rc5 844x390: zero app errors',b.errs.slice(0,3));await b.close();}
},'354-review-result-card-off-the-final-position');
