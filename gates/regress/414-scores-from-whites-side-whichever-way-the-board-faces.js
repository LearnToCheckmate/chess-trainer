'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path. The assertions read SIGNS the
// screen prints and pin them to facts about the two games, not to another readout; they do not depend on which engine produced the numbers.
// gates/regress/414-scores-from-whites-side-whichever-way-the-board-faces.js - EVERY SCORE IS WRITTEN FROM WHITE'S SIDE, WHICHEVER WAY THE
// BOARD FACES: a mate for Black reads -M, a White edge reads plus, and flipping the board changes no number. TC-RV47-a..f.
//
// WHY [batch 18 RV47; jobs/scores-always-written-from-whites-side-whichever-way-the-board-faces-2026-12-21; Desk 243 B, 21 Dec 2026, after his
// screenshot of his game as Black showing M6 and M1: "where it says mate in six, shouldn't it be negative because it's mate in six for Black,
// even though I'm Black?"]. This REPLACES question 136's rule (#555 B2: every Review score counted from the side at the bottom, gate 331 until
// now) for the numbers: the line cards, the bubble, the eval bar's number and the graph. The bar's COLOURS still follow the board.
// WHAT IT READS, at kunal761 (375x761, insets 51/31) and sideways 761x375, each game on its own launch, once with White at the bottom and once
// after Flip board (so Black is at the bottom):
//  - the Opera Game at 9...b5 (ply 18; White is clearly better - the fact the signs are pinned to): the three card scores, the eval bar's number,
//    the card bubble's score, the graph's current mark against its middle line and which fill is drawn from the bottom;
//  - a short game Black wins, 1.f3 e5 2.Nc3 Nc6 3.g4 and Black mates in one with ...Qh4# (ply 5: Black to be mated nowhere, the mate is Black's - the
//    fact the minus is pinned to): the cards, the bar's number and the bubble must read -M1 whichever way the board faces.
//  TC-RV47-a DENOMINATOR for each position and orientation all of: three card scores, a bar number, a bubble score and (kunal761) a graph mark
//            off the middle line were read (its own L.say, so (b) to (e) cannot pass over nothing);
//  TC-RV47-b White's edge reads PLUS in every place, flipped as well as not: every card and the bar's number are above zero, the bubble too;
//  TC-RV47-c Black's mate reads -M1 in every place, flipped as well as not: cards that print a mate label print -M, the first card does, so does
//            the bar's number and the bubble; no readout prints a bare M for Black's mate;
//  TC-RV47-d flipping the board changes no number: the cards, the bar's number and the bubble read the same text before and after, in both games;
//  TC-RV47-e the graph is drawn from White's side whichever way the board faces: at the White-edge position the mark is above the middle line and
//            White's light fill is the one drawn from the bottom, flipped as well as not (kunal761; sideways draws no graph under its cards);
//  TC-RV47-f the bar's COLOURS follow the board: its light fill is anchored at the bottom (left when the bar is horizontal) with White at the
//            bottom, and at the top (right) once flipped, and the light fill is the larger share at the White-edge position either way; zero errors.
// CONTROL-RECORD: b5e38902 2026-12-22 total=16 red=7 scope=trial:0f8073709d91 how=THE TREE BEFORE (the old flip restored: povTxt, _revPov and EvalGraph pov back, chess.jsx with 002a27b8's change reversed): flipped, the cards read -3.0 -1.3 -0.4, the bar and bubble -3.0, the short game's mate reads M1 and the graph mark moved 16.97 -> 34.53 with the dark fill at the bottom: TC-RV47-b, -c, -d, -e red at kunal761 and -b, -c, -d at sideways. The fix (trial 850144f560e0) 16/0
const L=require('../lib');const R=require('../drive/review');
const FOOL=`[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.12.21"]
[White "Alpha"]
[Black "Beta"]
[Result "0-1"]

1. f3 e5 2. Nc3 Nc6 3. g4 Qh4# 0-1`;
const read=(b)=>b.page.evaluate(()=>{
  const sc=[...document.querySelectorAll('[data-ct="rev-line-card"] [data-ct="rev-line-score"]')].map(e=>(e.innerText||'').trim());
  const bar=document.querySelector('[data-ct="eval-bar-num"]');
  const box=document.querySelector('[data-ct="eval-bar-v"],[data-ct="eval-bar-h"]');
  let anchor=null,share=null;if(box&&box.firstElementChild){const c=box.getBoundingClientRect(),f=box.firstElementChild.getBoundingClientRect();
    if(box.getAttribute('data-ct')==='eval-bar-v'){anchor=Math.abs(f.bottom-c.bottom)<2?'bottom':(Math.abs(f.top-c.top)<2?'top':'?');share=f.height/c.height;}
    else{anchor=Math.abs(f.left-c.left)<2?'left':(Math.abs(f.right-c.right)<2?'right':'?');share=f.width/c.width;}}
  const bub=[...document.querySelectorAll('[data-ct="rev-line-bubble-score"],[data-ct="rev-side-bubble-score"]')].map(e=>(e.innerText||'').trim()).filter(Boolean);
  const svg=[...document.querySelectorAll('[data-ct="eval-graph"] svg, [data-ct="rev-why-graph-plot"] svg')].find(s=>s.getBoundingClientRect().height>4);
  let gr=null;if(svg){const H=+svg.getAttribute('height');const cur=[...svg.querySelectorAll('circle')].find(c=>c.getAttribute('fill')==='#ffd84d');
    const path=svg.querySelector('path[data-ct^="eval-graph-"]');gr={H,cy:cur?+cur.getAttribute('cy'):null,bottomFill:path?path.getAttribute('data-ct'):null};}
  return {sc,bar:bar?(bar.innerText||'').trim():null,bub:bub[0]||null,anchor,share,gr};});
const NUM=(t)=>{if(t==null)return null;const m=String(t).match(/^([+-]?)(\d+(?:\.\d+)?)$/);if(m)return (m[1]==='-'?-1:1)*parseFloat(m[2]);const k=String(t).match(/^(-?)M(\d+)$/);if(k)return (k[1]?-1:1)*(100+ +k[2]);return null;};
async function flipBoard(b){if(await b.page.locator('[data-ct="rev-flip"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-flip',400);}else{await b.tapCt('rev-more',400);await b.tapText(/^Flip board$/);}await b.settle(700);
  if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-more-sheet"],[data-ct="sheet-x"]')))await b.page.keyboard.press('Escape').catch(()=>{});await b.settle(300);}
async function snap(b,G){const t0=Date.now();let r=null;
  while(Date.now()-t0<25000){r=await read(b);if(r.sc.length===3&&r.sc.every(s=>NUM(s)!=null)&&r.bar&&(!G||(r.gr&&r.gr.cy!=null)))break;await b.page.waitForTimeout(250);}
  // the card bubble: tap the first card (the bubble opens at the move / in the side slot) and read its score
  try{const c=b.page.locator('[data-ct="rev-line-card"]').first();await c.waitFor({state:'visible',timeout:8000});if(await b.page.locator('[data-ct="rev-side-bubble-close"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-side-bubble-close',400);}   /* sideways, the sentence's bubble can sit over the cards at this ply (measured: elementFromPoint at card 1's centre is rev-side-bubble-txt), so its x is tapped first */
    await c.scrollIntoViewIfNeeded().catch(()=>{});const bx=await c.boundingBox();await b.page.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);await b.settle(800);let r2=await read(b);for(let i=0;i<8&&!r2.bub;i++){await b.page.waitForTimeout(400);r2=await read(b);}r.bub=r2.bub;
    if(await b.page.locator('[data-ct="rev-line-close"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-line-close',500);}}catch(e){r.bubErr=String(e).slice(0,80);}
  return r;}
L.run(async()=>{
  for(const geo of ['kunal761','w761h375']){const T=(geo==='kunal761'?'kunal761: ':'sideways: ');const G=geo==='kunal761';
    const out={};
    for(const game of ['opera','fool']){
      const b=await L.launch({geo,name:'g414-'+game+'-'+geo,store:{ct_pool:'3'}});await b.open();let u=null,f=null;
      try{if(game==='opera'){await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,18);}
          else{await R.importPgn(b,FOOL,240000);await R.startReview(b);await R.goPly(b,5);}
        await b.settle(800);u=await snap(b,G&&game==='opera');await flipBoard(b);f=await snap(b,G&&game==='opera');}catch(e){L.note(T+game+': '+String(e).slice(0,200));}
      out[game]={u,f};L.say(b.errs.length===0,T+'TC-RV47-f zero app errors in '+game,b.errs.slice(0,3));await b.close();}
    const O=out.opera,F=out.fool;
    const all=(r)=>r?r.sc.concat([r.bar,r.bub]):[];
    const full=(r,g)=>!!r&&r.sc.length===3&&r.sc.every(s=>NUM(s)!=null)&&NUM(r.bar)!=null&&NUM(r.bub)!=null&&(!g||(!!r.gr&&r.gr.cy!=null&&Math.abs(r.gr.cy-r.gr.H/2)>=1));
    L.say(full(O.u,G)&&full(O.f,G)&&full(F.u,false)&&full(F.f,false),T+'TC-RV47-a DENOMINATOR Opera ply 18: '+JSON.stringify([O.u&&all(O.u),O.f&&all(O.f)])+'; short game ply 5: '+JSON.stringify([F.u&&all(F.u),F.f&&all(F.f)]),out);
    L.say([O.u,O.f].every(r=>!!r&&all(r).every(s=>NUM(s)>0)),T+'TC-RV47-b White\'s edge reads plus in every place, White at the bottom and flipped: '+JSON.stringify([O.u&&all(O.u),O.f&&all(O.f)]),null);
    const isNegM=(s)=>/^-M\d+$/.test(String(s));
    L.say([F.u,F.f].every(r=>!!r&&isNegM(r.sc[0])&&isNegM(r.bar)&&isNegM(r.bub)&&all(r).every(s=>!/^M\d+$/.test(String(s)))),T+'TC-RV47-c Black\'s mate reads -M in the first card, the bar and the bubble, White at the bottom and flipped: '+JSON.stringify([F.u&&all(F.u),F.f&&all(F.f)]),null);
    L.say(!!O.u&&!!O.f&&!!F.u&&!!F.f&&all(O.u).join('|')===all(O.f).join('|')&&all(F.u).join('|')===all(F.f).join('|'),T+'TC-RV47-d flipping the board changes no number (Opera and the short game)',null);
    if(G)L.say(!!O.u&&!!O.f&&!!O.u.gr&&!!O.f.gr&&[O.u,O.f].every(r=>r.gr.cy<r.gr.H/2&&r.gr.bottomFill==='eval-graph-white'),T+'TC-RV47-e the graph is drawn from White\'s side flipped or not: the mark '+(O.u&&O.u.gr?O.u.gr.cy:'-')+' -> '+(O.f&&O.f.gr?O.f.gr.cy:'-')+' above the middle '+(O.u&&O.u.gr?O.u.gr.H/2:'-')+', the bottom fill '+(O.u&&O.u.gr?O.u.gr.bottomFill:'-')+' -> '+(O.f&&O.f.gr?O.f.gr.bottomFill:'-'),{u:O.u&&O.u.gr,f:O.f&&O.f.gr});
    const vert=!!O.u&&(O.u.anchor==='bottom'||O.u.anchor==='top');const uA=vert?'bottom':'left',fA=vert?'top':'right';
    L.say(!!O.u&&!!O.f&&O.u.anchor===uA&&O.f.anchor===fA&&O.u.share>0.5&&O.f.share>0.5,T+'TC-RV47-f the bar\'s colours follow the board: the light fill anchored '+(O.u&&O.u.anchor)+' ('+(O.u&&O.u.share&&O.u.share.toFixed(2))+') with White at the bottom, '+(O.f&&O.f.anchor)+' ('+(O.f&&O.f.share&&O.f.share.toFixed(2))+') flipped',{u:O.u&&[O.u.anchor,O.u.share],f:O.f&&[O.f.anchor,O.f.share]});
  }
},'414-scores-from-whites-side-whichever-way-the-board-faces');
