// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3]: launches below force ct_pool 3 (the worker-pool path); the single-worker fallback is not what this gate is about - the sheet's open flag is plain React state on both.
// gates/regress/327-move-sheet-closes-on-the-summary.js - LEAVING THE MOVE SCREEN CLOSES ITS "MORE ABOUT THIS MOVE" SHEET.
// #555 B3, jobs/the-move-sheet-stays-open-over-the-review-summary-2026-12-04. His screenshot, 7:46am Fri 4 Dec 2026: the sheet from the move
// screen ("Your opponent's mistake ... Tap to close.", data-ct rev-why-sheet, zIndex 9990) sat over the review summary (rev-summary, zIndex 500)
// after he went back to it, because the flag that opens it was only reset when the ply or the review changed.
// WHAT IT READS: the bundle under test (CT_APP) AFTER interaction. Opera Game imported, Start review, stepped to the first ply whose sentence opens
// the sheet on a tap (found by trying plies, so the PRECONDITION is the sheet being visible), then the back arrow to the summary: no rev-why-sheet
// may be in the DOM and the summary must be visible. Geometries: kunal761, 320x568, 761x375, 820x1180, 750x1522 (CT_951_GEOS picks).
// RE-KEYED [#557 batch 18, B8; found by the orchestrator's run on e831ccd6]: ON A PHONE HELD SIDEWAYS NO SUCH SHEET OPENS ANY MORE. Since RV42 (his Desk 231 A, take 4) the move's
// sentence stands whole in a bubble at the move (rev-side-bubble), open at every move until its x is tapped, and the sentence box the sheet opened from is not drawn there. So at
// 761x375 the PRECONDITION tried sixteen moves for a sheet that cannot open and read -1 (its `ok` says only that the game was imported). What the defect was about is unchanged:
// words of the move screen left over the summary. So each size now says what holds the move's words (GEO.holds) and that is what must be open at the precondition - the sheet
// upright, the bubble sideways, with the longest sentence of the game, whose bubble grows up over the top row - and what must not be painted over the summary after Back. The bubble
// is part of the page the summary covers, so for it TC-951d asks what is on top where it stood. Either one missing is red (the pairs break the-move-words-never-open).
// RE-KEYED [#557 batch 18, B4, RV64, his A on question 274]: THE DARK SHEET WITH "Tap to close." IS A TABLET'S NOW (820x1180, added here), whose sentence stands in the column under the
// board. On an upright phone the rest of the text opens under the sentence inside the white bubble (rev-why-sheet inside rev-grade-sheet): TC-951b asks for it there (GEO.holds 'rest').
// RE-KEYED [#557 batch 18, B20, LY37, his A on question 282]: AN UPRIGHT IPAD HAS THE WHITE BUBBLE TOO, over its board (gate 591), so at 820x1180 the rest of the text opens under the sentence
// inside it as on a phone. The dark sheet is drawn on a page that wide which is no iPad by its shape (a phone whose page is shown at half its size, 750x1522): TC-951b..d read it there.
// CONTROL: the tree before the fix (chess.jsx with reviewView out of the effect's dependency list) reds the after-summary assertions.
// CONTROL-RECORD: 11ea95a4 2026-12-08 total=19 red=3 scope=trial:3bcfdd285290 how=(run at a545fd5e) #555 B3, the tree before the fix (a545fd5e's chess.jsx, no reviewView in the sheet's reset effect): TC-951d red at kunal761 (sheet 359px wide over the summary), 320x568 (304) and 761x375 (745); TC-951e passes there because the open sheet covers the grade sheet
// CONTROL-RECORD: 11ea95a4 2026-12-08 total=19 red=2 scope=trial:308ee741761b how=(run at a545fd5e) #555 B3, the first fix only (the move sheet closes, the grade sheet does not): TC-951e red at kunal761 and 320x568, where the grade sheet stays painted over the summary
'use strict';
const L=require('../lib');
const R=require('../drive/review');
const GEO={kunal761:{geo:'kunal761',tag:'kunal761',holds:'rest'},se:{geo:'se',tag:'320x568',holds:'rest'},land:{geo:{w:761,h:375,safe:'',label:'761x375'},tag:'761x375',holds:'bubble'},pad:{geo:'w820h1180',tag:'820x1180',holds:'rest'},tab:{geo:'w750h1522',tag:'750x1522',holds:'sheet'}};
const LONG_PLY=30;   // 15...Nxd7, "It allows mate in two: 16.Qb8 with check, ...": the longest sentence of the game's slips
// the sideways bubble as painted: its words, its own way to hide them, and where it stands
const bubble=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-side-bubble"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(x).visibility!=='hidden';});if(!e)return null;
  const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  return {txt:(e.innerText||'').replace(/\s+/g,' ').trim(),hide:!!e.querySelector('button[aria-label="Hide the sentence"]'),onTop:!!h&&e.contains(h),pts:[[r.left+r.width/2,r.top+6],[r.left+r.width/2,r.top+r.height/2],[r.left+r.width/2,r.bottom-6]]};});
const vis=(b,sel)=>b.page.locator(sel).last().isVisible().catch(()=>false);
async function one(G){
  const tag=G.tag;const b=await L.launch({geo:L.geoKey(G.geo),name:'g327-'+tag,store:{ct_pool:'3',ct_evalcache:R.ownCache()} /* the game's recorded engine numbers: no search to wait for */});await b.open();
  let ok=true;try{R.shareAnalysis(true);await R.importPgn(b,R.PGN_OPERA,300000);await R.startReview(b);}catch(e){ok=false;}
  let ply=-1,bub=null;
  if(ok&&G.holds==='bubble'){try{await R.goPly(b,LONG_PLY);await b.settle(400);bub=await bubble(b);if(bub&&bub.onTop&&bub.txt.length>=40)ply=LONG_PLY;}catch(e){}}
  if(ok&&G.holds!=='bubble'){
    for(let n=2;n<=16&&ply<0;n++){
      try{await R.goPly(b,n);
        // the rest opens from a tap on the sentence; on an upright phone the sentence stands in the white bubble the why pill opens
        await R.gradeSheet(b,true);
        if(await b.page.locator('[data-ct="rev-why-txt"]').count()){await b.page.locator('[data-ct="rev-why-txt"]').last().click({timeout:2000}).catch(()=>{});await b.settle(350);}
        if(await vis(b,'[data-ct="rev-why-sheet"]'))ply=n;
        else {await R.closeSheet(b);}
      }catch(e){}
    }
  }
  L.say(ok&&ply>0,tag+' TC-951a PRECONDITION : the move screen was reached '+(G.holds!=='bubble'?'and '+(G.holds==='rest'?'the rest of the text':'the "more about this move" sheet')+' opened on a tap ('+ply+')':'and the move\'s words stand open in the bubble at the move (half move '+ply+(bub?', "'+bub.txt.slice(0,70)+'"':', no bubble')+')'),{ok,ply});
  if(ply>0){
    if(G.holds!=='bubble'){const sheetTxt=await b.text('[data-ct="rev-why-sheet"]');
      const at=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-why-sheet"]'),w=document.querySelector('[data-ct="rev-why-txt"]'),g=document.querySelector('[data-ct="rev-grade-sheet"]');
        // the words are measured, not the boxes: the sentence is a button of 44 points in small type and reaches six points into the space under it (gate 57, batch 18)
        const ink=e=>{const r=document.createRange();r.selectNodeContents(e);return [...r.getClientRects()].filter(q=>q.width>0.5&&q.height>0.5);};
        const S=s?ink(s):[],W=w?ink(w):[];
        return {inside:!!(s&&g&&g.contains(s)),under:!!(S.length&&W.length&&Math.min(...S.map(q=>q.top))>=Math.max(...W.map(q=>q.bottom))-1),top:S.length?Math.round(Math.min(...S.map(q=>q.top))*10)/10:null,bottom:W.length?Math.round(Math.max(...W.map(q=>q.bottom))*10)/10:null};});
      if(G.holds==='sheet')L.say(/Tap to close\./.test(sheetTxt||'')&&!at.inside,tag+' TC-951b : the sheet that is open is the one with "Tap to close." ("'+String(sheetTxt||'').slice(0,60)+'")',{sheetTxt,at});
      else L.say(at.inside&&at.under&&String(sheetTxt||'').trim().length>10,tag+' TC-951b : what opened stands in the white bubble, under the sentence ("'+String(sheetTxt||'').slice(0,60)+'")',{sheetTxt,at});}
    else L.say(/It allows mate in two/.test(bub.txt)&&bub.hide,tag+' TC-951b : the bubble that is open holds that move\'s sentence and its own way to hide it ("'+bub.txt.slice(0,80)+'")',bub);
    // back to the summary: the sheet, being fixed, may be above the back arrow, so go by the app's own state through the button if it is reachable, else a DOM click
    let reached=false;
    try{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-back"]');if(e)e.click();});await b.settle(600);reached=await vis(b,'[data-ct="rev-summary"]');}catch(e){}
    const after=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-why-sheet"]');const g=document.querySelector('[data-ct="rev-grade-sheet"]');const r=s?s.getBoundingClientRect():null;const gr=g?g.getBoundingClientRect():null;const top=gr&&gr.width>0?document.elementFromPoint(gr.left+gr.width/2,gr.top+gr.height/2):null;const sum=document.querySelector('[data-ct="rev-summary"]');return {sheet:!!s,sheetW:r?Math.round(r.width):0,grade:!!g,gradeOnTop:!!(g&&top&&g.contains(top)),summaryOnTop:!!(sum&&top&&sum.contains(top))};});
    L.say(reached,tag+' TC-951c : the back arrow from the move screen shows the review summary',{reached});
    // the bubble is part of the page under the summary, so what counts is what is painted where it stood
    const over=bub?await b.page.evaluate((pts)=>pts.map(([x,y])=>{const h=document.elementFromPoint(x,y);return !h?'nothing':h.closest('[data-ct="rev-side-bubble"]')?'the bubble':h.closest('[data-ct="rev-summary"]')?'the summary':(h.closest('[data-ct]')||{getAttribute:()=>h.tagName}).getAttribute('data-ct');}),bub.pts):[];
    L.say(reached&&!after.sheet&&over.every(x=>x==='the summary')&&(G.holds!=='bubble'||over.length===3),tag+' TC-951d : no "more about this move" text is left over the summary ('+(after.sheet?'sheet still drawn, '+after.sheetW+'px wide':'none')+')'+(bub?', and where the bubble stood the summary is on top ('+over.join(', ')+')':''),{after,over});
    L.say(reached&&!after.gradeOnTop,tag+' TC-951e : no grade sheet is painted over the summary: what is on top where the grade sheet sits is not the sheet ('+(after.grade?(after.summaryOnTop?'the summary is on top':'something else'):'sheet not in the page')+')',after);
  }
  L.say(b.errs.length===0,tag+' TC-951f : no console errors',{errs:b.errs.slice(0,2)});
  await b.close();
}
L.run(async()=>{const geos=(process.env.CT_951_GEOS||'kunal761,se,land,pad,tab').split(',');for(const g of geos){const G=GEO[g];if(!G)throw new Error('unknown geometry '+g);await one(G);}},'327-move-sheet-closes-on-the-summary');
