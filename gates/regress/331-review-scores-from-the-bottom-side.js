'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path. The assertions read the SIGNS the
// screen prints and compare them across a flip at one position; they do not depend on which engine produced the numbers.
// gates/regress/331-review-scores-from-the-bottom-side.js - EVERY SCORE ON THE REVIEW SCREEN COUNTS FROM THE SIDE AT THE BOTTOM OF THE BOARD:
// THE LINE CARDS, THE EVAL BAR'S NUMBER AND THE GRAPH FLIP TOGETHER WITH THE BOARD. TC-R555pv-a..e.
//
// RE-KEYED AT RV47 [batch 18, Desk 243 B, 21 Dec 2026; jobs/scores-always-written-from-whites-side-whichever-way-the-board-faces-2026-12-21]: his
// answer to question 136 is replaced for the numbers - every score is written from White's side whichever way the board faces. So TC-R555pv-b, -c
// and -d now assert the OPPOSITE of what they pinned: flipped, each card, the bar's number and the graph (mark and bottom fill) read exactly as
// before the flip. The file keeps its name and ids (gate-manifest row). The signs of the subject are pinned by gates/regress/414-*.js.
// WHY [#555 B2; jobs/every-review-score-counts-from-the-side-at-the-bottom-of-the-board-2026-12-04, his answer to question 136 (about 10:58pm
// Wed 2 Dec 2026): "if I flip the board to black, then I want the black perspective if I flip the board to white, then I want the white
// perspective", and at about 11:03pm the eval bar's number and the graph with it, so every score on the Review screen agrees]. chess.jsx povTxt
// re-signs a score text for the side at the bottom; EvalGraph's pov draws the game from that side.
// WHAT IT READS: the Opera game (drive/review 'opera') at 9...b5 (ply 18, White clearly better), at kunal761 and 320x568: the three line cards'
// scores (rev-line-score), the eval bar's number (eval-bar-num), and the graph's current-move mark (its y against the graph's middle line, and
// which fill is drawn from the bottom) - with White at the bottom, then after Flip board (More sheet), then flipped back.
//  (the graph, (a)'s mark and (d), at kunal761 only: at 320x568 the cards share one row and no graph is drawn under them)
//  TC-R555pv-a DENOMINATOR at White's side all three are read and none is level: three card scores, a bar number, and the graph mark off the
//              middle line (its own L.say, so (b) to (d) cannot pass over nothing);
//  TC-R555pv-b flipped, each card's score is the same number with the other sign (a mate 'M3' reads '-M3'), the cards in the same order;
//  TC-R555pv-c flipped, the bar's number is the same number with the other sign;
//  TC-R555pv-d flipped, the graph's current mark is on the other side of the middle line by the same distance, and the fill drawn from the
//              bottom is Black's (dark) - so the line and the fill read from the bottom side as the board does;
//  TC-R555pv-e flipped back, all three read as they did at first; zero app errors.
// CONTROL-RECORD: d7640170 2026-12-08 total=12 red=5 scope=trial:8c99c9509fd9 how=(run at 0f01a6cc) #555 B2: THE TREE BEFORE (8cabf9de's chess.jsx, every Review score from White's side) - flipped, the cards read +3.0 +1.3 +0.4 and the bar +2.8 unchanged and the graph mark stayed at 7.095: TC-R555pv-b and -c red at kunal761 and se, -d at kunal761. The fix (trial 7ce05d79ca9c) 12/0 [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
// CONTROL-RECORD: 82203ae3 2026-12-22 total=12 red=5 scope=trial:0f8073709d91 how=(RV47 re-key) THE TREE BEFORE (the old flip restored, chess.jsx with the RV47 change reversed): flipped, the cards read -3.0 -1.3 -0.4 and the bar -3.0 and the graph mark moved 16.97 -> 34.53: TC-R555pv-b and -c red at kunal761 and se, -d at kunal761. The fix (trial 850144f560e0) 12/0
const L=require('../lib');const R=require('../drive/review');
const read=(b)=>b.page.evaluate(()=>{
  const sc=[...document.querySelectorAll('[data-ct="rev-line-card"] [data-ct="rev-line-score"]')].map(e=>(e.innerText||'').trim());
  const bar=document.querySelector('[data-ct="eval-bar-num"]');
  const svg=[...document.querySelectorAll('[data-ct="eval-graph"] svg, [data-ct="rev-why-graph-plot"] svg')].find(s=>s.getBoundingClientRect().height>4);
  let gr=null;if(svg){const H=+svg.getAttribute('height');const cur=[...svg.querySelectorAll('circle')].find(c=>c.getAttribute('fill')==='#ffd84d');
    const rect=svg.querySelector('rect[data-ct^="eval-graph-"]');const path=svg.querySelector('path[data-ct^="eval-graph-"]');
    gr={H,cy:cur?+cur.getAttribute('cy'):null,top:rect?rect.getAttribute('data-ct'):null,bottomFill:path?path.getAttribute('data-ct'):null};}
  return {sc,bar:bar?(bar.innerText||'').trim():null,gr};});
const NUM=(t)=>{if(t==null)return null;const m=String(t).match(/^([+-]?)(\d+(?:\.\d+)?)$/);if(m)return (m[1]==='-'?-1:1)*parseFloat(m[2]);const k=String(t).match(/^(-?)M(\d+)$/);if(k)return (k[1]?-1:1)*(100+ +k[2]);return null;};
const SAME=(a,b)=>{const x=NUM(a),y=NUM(b);return x!=null&&y!=null&&x!==0&&x===y;};   // RV47: was NEG, the question 136 rule
async function flipBoard(b){/* #556 landing (LY20): Review's row carries a wordless Flip (rev-flip) at 375 and wider, and tapText picks the smallest match, so the sheet route tapped the row button under the open sheet; flip by the row where it is, by the ... sheet at 320 */await (async()=>{if(await b.page.locator('[data-ct="rev-flip"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-flip',400);}else{await b.tapCt('rev-more',400);await b.tapText(/^Flip board$/);}})();await b.settle(700);
  if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-more-sheet"],[data-ct="sheet-x"]')))await b.page.keyboard.press('Escape').catch(()=>{});await b.settle(300);}
async function ready(b,G){const t0=Date.now();let r=null;while(Date.now()-t0<20000){r=await read(b);if(r.sc.length===3&&r.sc.every(s=>NUM(s)!=null)&&r.bar&&(!G||(r.gr&&r.gr.cy!=null)))return r;await b.page.waitForTimeout(250);}return r;}
L.run(async()=>{
  for(const geo of ['kunal761','se']){const T=geo+': ';const G=geo==='kunal761';   // the graph is drawn under the stacked cards on his phone; at 320x568 the cards share one row and no graph is drawn (job on-full-the-three-line-cards...), so the graph lines run at kunal761 only
    const b=await L.launch({geo,name:'g9pv-'+geo,store:{ct_pool:'3'}});await b.open();
    let w=null,k=null,w2=null;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,18);await b.settle(800);w=await ready(b,G);
      await flipBoard(b);k=await ready(b,G);await flipBoard(b);w2=await ready(b,G);}catch(e){L.note(T+String(e).slice(0,160));}
    const mid=(r)=>r&&r.gr?r.gr.H/2:null;
    L.say(!!w&&w.sc.length===3&&w.sc.every(s=>NUM(s))&&NUM(w.bar)&&(!G||(!!w.gr&&w.gr.cy!=null&&Math.abs(w.gr.cy-mid(w))>=1)),T+'TC-R555pv-a DENOMINATOR White at the bottom: cards '+(w?w.sc.join(' '):'-')+', bar '+(w&&w.bar)+', graph mark '+(w&&w.gr?(w.gr.cy+' of '+w.gr.H):'-'),w);
    L.say(!!w&&!!k&&k.sc.length===3&&w.sc.every((s,i)=>SAME(s,k.sc[i])),T+'TC-R555pv-b flipped, each card reads the same (White\'s side): '+(w?w.sc.join(' '):'-')+' -> '+(k?k.sc.join(' '):'-'),{w:w&&w.sc,k:k&&k.sc});
    L.say(!!w&&!!k&&SAME(w.bar,k.bar),T+'TC-R555pv-c flipped, the eval bar\'s number reads the same (White\'s side): '+(w&&w.bar)+' -> '+(k&&k.bar),{w:w&&w.bar,k:k&&k.bar});
    const gOk=!!w&&!!k&&!!w.gr&&!!k.gr&&w.gr.cy!=null&&k.gr.cy!=null&&Math.abs(w.gr.cy-k.gr.cy)<=1&&w.gr.bottomFill==='eval-graph-white'&&k.gr.bottomFill==='eval-graph-white';
    if(G)L.say(gOk,T+'TC-R555pv-d flipped, the graph is unchanged, from White\'s side: the mark '+(w&&w.gr?w.gr.cy:'-')+' -> '+(k&&k.gr?k.gr.cy:'-')+' about the middle '+mid(w)+', the bottom fill '+(w&&w.gr?w.gr.bottomFill:'-')+' -> '+(k&&k.gr?k.gr.bottomFill:'-'),{w:w&&w.gr,k:k&&k.gr});
    L.say(!!w&&!!w2&&w2.sc.join('|')===w.sc.join('|')&&w2.bar===w.bar&&(!G||(!!w2.gr&&!!w.gr&&Math.abs(w2.gr.cy-w.gr.cy)<=1)),T+'TC-R555pv-e flipped back, every score reads as at first ('+(w2?w2.sc.join(' ')+', bar '+w2.bar:'-')+')',w2);
    L.say(b.errs.length===0,T+'TC-R555pv-e zero app errors',b.errs.slice(0,3));
    await b.close();}
},'331-review-scores-from-the-bottom-side');
