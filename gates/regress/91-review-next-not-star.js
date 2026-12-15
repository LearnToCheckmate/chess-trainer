'use strict';
// gates/regress/91-review-next-not-star.js - A TAP ON NEXT REACHES NEXT, NOT THE STAR. TC-R176a..c, US-R113.
// CONTROL-RECORD: 122ecb3 2026-11-11 total=11 red=4 scope=trial:dbb60cfb5c95 how=#550 item (2): trial t1 (item 1's tree, the button row still directly above the move strip) - TC-R176a (order) and TC-R176b (the star 6pt from the next arrow) red at kunal761 and 320x568; TC-R176c green (the tap reaches the arrow either way, which is why (a) and (b) are the controlled half)
// CONTROL-RECORD: e4a169a 2026-11-12 total=11 red=4 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: kunal761: TC-R176a the order is his: the move line (the explanation) s
// CONTROL-RECORD: f0506196 2026-11-24 total=10 red=2 scope=trial:a71505c5c034 how=#553 B1 pairs break key-move-beside-next-again (Analyze moved before Key move, so the star sits beside Next): TC-R176b red at kunal761 and 320x568
// CONTROL-RECORD: f0506196 2026-11-24 total=10 red=2 scope=trial:3ae751553355 how=#553 pairs break next-jumps-to-the-key-moment (Next's tap calls jumpKey): TC-R176c (one move) red at both sizes
// CONTROL-RECORD: f0506196 2026-11-24 total=10 red=2 scope=trial:44cfe4cbbe82 how=#553 pairs break analyze-squeezed-so-the-star-nears-next (Analyze 20px): TC-R176b red at both sizes
// CONTROL-RECORD: d76455f2 2026-12-03 total=5 red=2 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - TC-R176a 'the four things this case reads are on screen' red at kunal761 and se (no move line); the re-key 13/0 on 47c224e35e5c
// The grading machine on f0506196: CHECKED, real 5/5 at kunal761 and 5/5 at 320x568 (bundle 1516802b6f8b), the three breaks CAUGHT; 104pt measured.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#550 item (59); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool' or 'all', driven by gate 34) are NOT exercised here. Its assertions do NOT depend on that branch: it asserts the order and spacing of the review controls and where a tap lands; no grade enters its assertions.
//
// WHY [#550, item (2) of directOpening_2026_11_11_batch10;
// jobs/review-star-button-sits-on-the-next-move-arrow-so-next-taps-hit-the-star-2026-11-11]. Kunal, about 12:07am EST
// Wed 11 Nov 2026, with a screenshot of the Review board at 24...Ra2: the button row (first, play, last, star) sat directly
// above the move strip (<, moves, >), and he kept hitting the star (next KEY moment) when he meant the strip's > (next
// move). The audit measured the star 88x44 at y 667 and the arrow 26x36 at y 717, 6pt apart (docs/app-audit-2026-11-11,
// AUD-R01). His fix, in his words: the move's explanation goes BETWEEN the button row and the move strip.
//
// WHAT IT ASSERTS, at 375x761 with his insets and at 320x568, on the Opera game at ply 10 (the star mounted, so the
// row is the four-button row he reported): (a) the ORDER - the button row is above the move line, the move line above
// the strip; (b) the GAP between the star's bottom edge and the strip's > top edge is at least 40pt (a thumb's width:
// it was 6); (c) a REAL TAP at the centre of > lands on > (elementFromPoint) and moves the board exactly one ply, not
// to the next key moment. (c) is the one he feels; (a) and (b) say why it now holds.
const L=require('../lib');
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */
const R=require('../drive/review');

(async()=>{
  for(const geo of ['kunal761','se']){
    const b=await L.launch(L.geoOpts({geo,name:'next-'+geo,store:{ct_pool:'3'}}));await b.open();
    let ok=true;
    /* #554 q19 C (65bdd101): on an upright phone the move line (with its N/M counter) is drawn only in the grade sheet (chess.jsx _q19), so the
       sheet is opened at ply 10 and stays up for the tap; and his order 'the move line between the button row and the strip' is then read as
       q19 C has it: the move line in the grade sheet, over the band, the toolbar still at the foot (TC-R176a below). */
    let gs91=null;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,10);gs91=await gsOpen(R,b);}catch(e){ok=false;L.say(false,geo+': TC-R176a the Review move screen at ply 10 was reached',String(e).slice(0,200));}
    if(ok){
      const m=await b.page.evaluate(()=>{const R=(el)=>{if(!el)return null;const r=el.getBoundingClientRect();return {top:Math.round(r.top*10)/10,bottom:Math.round(r.bottom*10)/10,left:r.left,width:r.width,height:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
        const row=[...document.querySelectorAll('[data-ct="rev-row1"]')].pop(),line=[...document.querySelectorAll('[data-ct="rev-move-line"]')].pop(),strip=[...document.querySelectorAll('[data-ct="strip-row"]')].pop();
        const star=[...document.querySelectorAll('button')].find(x=>/^Next key moment/.test(x.getAttribute('aria-label')||x.title||''));
        /* #550 a21 (his Option B): the strip carries no arrows in the streamlined review - Back and Forward are the bottom toolbar's
           ends, with Key move beside Forward - so 'next' is the toolbar's Next move there, and the strip's elsewhere. */
        const tbar=document.querySelector('[data-ct="rev-toolbar"]');
        const next=(tbar?[...tbar.querySelectorAll('button')]:strip?[...strip.querySelectorAll('button')]:[]).find(x=>x.getAttribute('aria-label')==='Next move')||null;
        const rowEl=tbar||row;
        const ply=(()=>{const t=line&&line.innerText||'';const k=t.match(/(\d+)\/\d+/);return k?+k[1]:null;})();
        const gsh=document.querySelector('[data-ct="rev-grade-sheet"]');
        return {row:R(rowEl),line:R(line),strip:R(strip),star:R(star),next:R(next),ply,stream:!!tbar,inSheet:!!(gsh&&line&&gsh.contains(line)),sheet:R(gsh)};});
      L.say(gs91!==false,geo+': TC-R176a PRECONDITION the grade sheet holding the move line is open where q19 C draws it there ('+gs91+')',{gs91});
      L.say(!!(m.row&&m.line&&m.strip&&m.star&&m.next),geo+': TC-R176a the four things this case reads are on screen: the button row, the move line, the strip, the star and the strip\'s next arrow',{row:!!m.row,line:!!m.line,strip:!!m.strip,star:!!m.star,next:!!m.next});
      if(m.row&&m.line&&m.strip&&m.star&&m.next){
        const between=gs91===true?(m.inSheet&&!!m.sheet&&m.sheet.bottom<=m.row.top+0.5):(m.stream?(m.strip.bottom<=m.line.top+0.5&&m.line.bottom<=m.row.top+0.5):(m.row.bottom<=m.line.top+0.5&&m.line.bottom<=m.strip.top+0.5));   /* q19 C: in the grade sheet, which ends above the toolbar */
        L.say(between,geo+': TC-R176a the order is his: the move line (the explanation) sits BETWEEN the button row and the move strip'+(m.stream?' (streamlined: the strip under the board, the toolbar at the foot)':''),{row:m.row,line:m.line,strip:m.strip});
        /* the gap: vertically stacked, at least 40pt (it was 6, AUD-R01); side by side in the streamlined toolbar of his picked mockup
           (Key move beside Forward), they must not touch and each is a full 44pt target, so a thumb on one is never on the other */
        const gap=m.stream?Math.round((m.next.left-(m.star.left+m.star.width))*10)/10:Math.round((m.next.top-m.star.bottom)*10)/10;
        L.say(gap>=40&&(!m.stream||(m.star.height>=43.5&&m.next.height>=43.5)),geo+': TC-R176b the star and the next control are apart - '+(m.stream?'in the toolbar with Analyze between them, '+gap+'pt apart (antagonist A round 3, A3-1: side by side they were 6pt again)':'stacked, '+gap+'pt apart (they were 6pt, AUD-R01)'),{gap,star:m.star,next:m.next});
        const before=m.ply;
        const hit=await b.page.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);const btn=e&&e.closest('button');return btn?(btn.getAttribute('aria-label')||btn.title||btn.innerText):null;},[m.next.cx,m.next.cy]);
        await b.page.mouse.click(m.next.cx,m.next.cy);await b.settle(700);
        const after=await b.page.evaluate(()=>{const line=[...document.querySelectorAll('[data-ct="rev-move-line"]')].pop();const t=line&&line.innerText||'';const k=t.match(/(\d+)\/\d+/);return k?+k[1]:null;});
        L.say(hit==='Next move',geo+': TC-R176c the point at the centre of the next arrow belongs to the next arrow',{hit});
        L.say(before!=null&&after===before+1,geo+': TC-R176c a tap there moves the board exactly one move (ply '+before+' to '+after+'), not to the next key moment',{before,after});
      }
    }
    await b.browser.close();
  }
  L.done('91-review-next-not-star');
})().catch(e=>{L.say(false,'harness threw: '+((e&&e.stack)||e).toString().split('\n').slice(0,3).join(' | '));L.done('91-review-next-not-star');});
// SELECTOR-OPENED: rev-toolbar reading=fallback round 4: the strip's buttons when the toolbar is not there
// SELECTOR-OPENED: rev-grade-sheet reading=presence B6 batch 17: with the sheet open TC-R176a's order line needs the move line inside the sheet read through this hook
