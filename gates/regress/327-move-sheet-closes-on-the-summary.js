// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3]: launches below force ct_pool 3 (the worker-pool path); the single-worker fallback is not what this gate is about - the sheet's open flag is plain React state on both.
// gates/regress/327-move-sheet-closes-on-the-summary.js - LEAVING THE MOVE SCREEN CLOSES ITS "MORE ABOUT THIS MOVE" SHEET.
// #555 B3, jobs/the-move-sheet-stays-open-over-the-review-summary-2026-12-04. His screenshot, 7:46am Fri 4 Dec 2026: the sheet from the move
// screen ("Your opponent's mistake ... Tap to close.", data-ct rev-why-sheet, zIndex 9990) sat over the review summary (rev-summary, zIndex 500)
// after he went back to it, because the flag that opens it was only reset when the ply or the review changed.
// WHAT IT READS: the bundle under test (CT_APP) AFTER interaction. Opera Game imported, Start review, stepped to the first ply whose sentence opens
// the sheet on a tap (found by trying plies, so the PRECONDITION is the sheet being visible), then the back arrow to the summary: no rev-why-sheet
// may be in the DOM and the summary must be visible. Geometries: kunal761, 320x568, 761x375 (CT_951_GEOS picks).
// CONTROL: the tree before the fix (chess.jsx with reviewView out of the effect's dependency list) reds the after-summary assertions.
// CONTROL-RECORD: 11ea95a4 2026-12-08 total=19 red=3 scope=trial:3bcfdd285290 how=(run at a545fd5e) #555 B3, the tree before the fix (a545fd5e's chess.jsx, no reviewView in the sheet's reset effect): TC-951d red at kunal761 (sheet 359px wide over the summary), 320x568 (304) and 761x375 (745); TC-951e passes there because the open sheet covers the grade sheet
// CONTROL-RECORD: 11ea95a4 2026-12-08 total=19 red=2 scope=trial:308ee741761b how=(run at a545fd5e) #555 B3, the first fix only (the move sheet closes, the grade sheet does not): TC-951e red at kunal761 and 320x568, where the grade sheet stays painted over the summary
'use strict';
const L=require('../lib');
const R=require('../drive/review');
const GEO={kunal761:{geo:'kunal761',tag:'kunal761'},se:{geo:'se',tag:'320x568'},land:{geo:{w:761,h:375,safe:'',label:'761x375'},tag:'761x375'}};
const vis=(b,sel)=>b.page.locator(sel).last().isVisible().catch(()=>false);
async function one(G){
  const tag=G.tag;const b=await L.launch({geo:L.geoKey(G.geo),name:'g327-'+tag,store:{ct_pool:'3'}});await b.open();
  let ok=true;try{R.shareAnalysis(true);await R.importPgn(b,R.PGN_OPERA,300000);await R.startReview(b);}catch(e){ok=false;}
  let ply=-1;
  if(ok){
    for(let n=2;n<=16&&ply<0;n++){
      try{await R.goPly(b,n);
        // the sheet opens from a tap on the sentence; in the q19 layout the sentence lives in the grade sheet behind the why chip
        await R.gradeSheet(b,true);
        if(await b.page.locator('[data-ct="rev-why-txt"]').count()){await b.page.locator('[data-ct="rev-why-txt"]').last().click({timeout:2000}).catch(()=>{});await b.settle(350);}
        if(await vis(b,'[data-ct="rev-why-sheet"]'))ply=n;
        else {await R.closeSheet(b);}
      }catch(e){}
    }
  }
  L.say(ok&&ply>0,tag+' TC-951a PRECONDITION : the move screen was reached and the "more about this move" sheet opened on a tap ('+ply+')',{ok,ply});
  if(ply>0){
    const sheetTxt=await b.text('[data-ct="rev-why-sheet"]');
    L.say(/Tap to close\./.test(sheetTxt||''),tag+' TC-951b : the sheet that is open is the one with "Tap to close." ("'+String(sheetTxt||'').slice(0,60)+'")',{sheetTxt});
    // back to the summary: the sheet, being fixed, may be above the back arrow, so go by the app's own state through the button if it is reachable, else a DOM click
    let reached=false;
    try{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-back"]');if(e)e.click();});await b.settle(600);reached=await vis(b,'[data-ct="rev-summary"]');}catch(e){}
    const after=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-why-sheet"]');const g=document.querySelector('[data-ct="rev-grade-sheet"]');const r=s?s.getBoundingClientRect():null;const gr=g?g.getBoundingClientRect():null;const top=gr&&gr.width>0?document.elementFromPoint(gr.left+gr.width/2,gr.top+gr.height/2):null;const sum=document.querySelector('[data-ct="rev-summary"]');return {sheet:!!s,sheetW:r?Math.round(r.width):0,grade:!!g,gradeOnTop:!!(g&&top&&g.contains(top)),summaryOnTop:!!(sum&&top&&sum.contains(top))};});
    L.say(reached,tag+' TC-951c : the back arrow from the move screen shows the review summary',{reached});
    L.say(reached&&!after.sheet,tag+' TC-951d : no "more about this move" sheet is left over the summary ('+(after.sheet?'sheet still drawn, '+after.sheetW+'px wide':'none')+')',after);
    L.say(reached&&!after.gradeOnTop,tag+' TC-951e : no grade sheet is painted over the summary: what is on top where the grade sheet sits is not the sheet ('+(after.grade?(after.summaryOnTop?'the summary is on top':'something else'):'sheet not in the page')+')',after);
  }
  L.say(b.errs.length===0,tag+' TC-951f : no console errors',{errs:b.errs.slice(0,2)});
  await b.close();
}
L.run(async()=>{const geos=(process.env.CT_951_GEOS||'kunal761,se,land').split(',');for(const g of geos){const G=GEO[g];if(!G)throw new Error('unknown geometry '+g);await one(G);}},'327-move-sheet-closes-on-the-summary');
