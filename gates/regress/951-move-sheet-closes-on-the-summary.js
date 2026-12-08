// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3]: launches below force ct_pool 3 (the worker-pool path); the single-worker fallback is not what this gate is about - the sheet's open flag is plain React state on both.
// gates/regress/951-move-sheet-closes-on-the-summary.js - LEAVING THE MOVE SCREEN CLOSES ITS "MORE ABOUT THIS MOVE" SHEET.
// #555 B3, jobs/the-move-sheet-stays-open-over-the-review-summary-2026-12-04. His screenshot, 7:46am Fri 4 Dec 2026: the sheet from the move
// screen ("Your opponent's mistake ... Tap to close.", data-ct rev-why-sheet, zIndex 9990) sat over the review summary (rev-summary, zIndex 500)
// after he went back to it, because the flag that opens it was only reset when the ply or the review changed.
// WHAT IT READS: the bundle under test (CT_APP) AFTER interaction. Opera Game imported, Start review, stepped to the first ply whose sentence opens
// the sheet on a tap (found by trying plies, so the PRECONDITION is the sheet being visible), then the back arrow to the summary: no rev-why-sheet
// may be in the DOM and the summary must be visible. Geometries: kunal761, 320x568, 761x375 (CT_951_GEOS picks).
// CONTROL: the tree before the fix (chess.jsx with reviewView out of the effect's dependency list) reds the after-summary assertions.
'use strict';
const L=require('../lib');
const R=require('../drive/review');
const GEO={kunal761:{geo:'kunal761',tag:'kunal761'},se:{geo:'se',tag:'320x568'},land:{geo:{w:761,h:375,safe:'',label:'761x375'},tag:'761x375'}};
const vis=(b,sel)=>b.page.locator(sel).last().isVisible().catch(()=>false);
async function one(G){
  const tag=G.tag;const b=await L.launch({geo:L.geoKey(G.geo),name:'g951-'+tag,store:{ct_pool:'3'}});await b.open();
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
  L.say(ok&&ply>0,'TC-951a PRECONDITION '+tag+': the move screen was reached and the "more about this move" sheet opened on a tap ('+ply+')',{ok,ply});
  if(ply>0){
    const sheetTxt=await b.text('[data-ct="rev-why-sheet"]');
    L.say(/Tap to close\./.test(sheetTxt||''),'TC-951b '+tag+': the sheet that is open is the one with "Tap to close." ("'+String(sheetTxt||'').slice(0,60)+'")',{sheetTxt});
    // back to the summary: the sheet, being fixed, may be above the back arrow, so go by the app's own state through the button if it is reachable, else a DOM click
    let reached=false;
    try{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-back"]');if(e)e.click();});await b.settle(600);reached=await vis(b,'[data-ct="rev-summary"]');}catch(e){}
    const after=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-why-sheet"]');const g=document.querySelector('[data-ct="rev-grade-sheet"]');const r=s?s.getBoundingClientRect():null;return {sheet:!!s,sheetW:r?Math.round(r.width):0,grade:!!g};});
    L.say(reached,'TC-951c '+tag+': the back arrow from the move screen shows the review summary',{reached});
    L.say(reached&&!after.sheet,'TC-951d '+tag+': no "more about this move" sheet is left over the summary ('+(after.sheet?'sheet still drawn, '+after.sheetW+'px wide':'none')+')',after);
    L.say(reached&&!after.grade,'TC-951e '+tag+': no grade sheet is left over the summary ('+after.grade+')',after);
  }
  L.say(b.errs.length===0,'TC-951f '+tag+': no console errors',{errs:b.errs.slice(0,2)});
  await b.close();
}
L.run(async()=>{const geos=(process.env.CT_951_GEOS||'kunal761,se,land').split(',');for(const g of geos){const G=GEO[g];if(!G)throw new Error('unknown geometry '+g);await one(G);}},'951-move-sheet-closes-on-the-summary');
