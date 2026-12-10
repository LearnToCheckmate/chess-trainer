'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures the board fit after a transient overflow.
// gates/regress/125-fit-loop-idle-wake.js - A TRANSIENT OVERFLOW THAT ENDS WITH NO RE-RENDER NO LONGER LEAVES THE BOARD SHRUNK. US-R133 / TC-R201a..c, TC-R401 (se, with CT_G125_GEOS).
//
// WHY [#550 item (91), jobs/a-transient-overflow-that-ends-without-a-re-render-leaves-the-board-shrunk-on-tall-phones-2026-11-07, #549's
// antagonist A residual A4-F]: the Play/Review/Puzzles fit loop is re-armed by #root's ResizeObserver (fitBump). Once the loop has trimmed
// the board to fit, #root sits at its minHeight, so when the content that overflowed goes away the content shrinks inside a root that does
// not change, nothing re-arms the loop, and the board stays trimmed. chess.jsx's idle wake (#550, beside fitIdleRef) asks every 600ms
// while the loop is idle whether the board is trimmed with room to grow, or overflows, and wakes the loop - never twice on one reading.
// WHAT IT READS: the bundle under test (CT_APP). Each screen is reached by its driver, settled, then an in-flow block is put at the top of
// the app's root (the transient), the board is read once the loop has trimmed for it, the block is removed with NO re-render, and the board
// is read again 3.5 s later. A separate launch per screen reads the board three times at rest (1.5, 3 and 6 s) to prove the wake does not
// move a board nothing disturbed.
// CONTROL-RECORD: 0865529 2026-11-12 total=28 red=6 scope=trial:d44218fc8379 how=#550 item (91): the tree before the idle wake - every TC-R201a recovery line red (the board stays trimmed), the preconditions, TC-R201b and TC-R201c green
// CONTROL-RECORD: d3e75a58 2026-12-10 total=15 red=1 scope=trial:93ddf340ed8a how=#555 B2 job 1: the tree before the Play slot fix (d3e75a58's chess.jsx, the absorber named 'play-moves-top', which no element carries) with CT_G125_GEOS=375x667 - TC-R201a Play's recovery red alone (259.03 -> 323.03, fresh 375.03); the fix (trial 28d9d436296b) 28/0 at 375x667+se and 28/0 at the default geometries; #554's tree (bcd70c911c08) 251.03 -> 375.03 green
const L=require('../lib');
const P=require('../drive/play'),R=require('../drive/review'),Z=require('../drive/puzzles');
const bw=(b)=>b.page.evaluate(()=>{let m=0,t=0;for(const e of document.querySelectorAll('div'))if(/repeat\(8,/.test(e.style.gridTemplateColumns||'')){const r=e.getBoundingClientRect();if(r.width>m){m=r.width;t=r.top;}}
  const root=document.getElementById('root');let bot=0;for(const k of root.children){const s=getComputedStyle(k);if(s.position==='fixed'||s.position==='absolute')continue;bot=Math.max(bot,k.getBoundingClientRect().bottom);}
  return {w:Math.round(m*100)/100,top:Math.round(t*10)/10,sh:root.scrollHeight,ch:root.clientHeight};});
const SCREENS=[['Play vs the computer at 4 plies',b=>P.states['cpu-4ply'](b)],['the review move screen',b=>R.states['moves-ply10'](b)],['a library puzzle',b=>Z.states['train'](b)]];
const GEO_ALL={kunal761:'kunal761','375x667':{w:375,h:667,safe:'',label:'375x667'},se:'se'};
// CT_G125_GEOS [#553 B3]: a comma list of the recovery geometries (kunal761, 375x667, se); unset, the two the job names, as before.
const GEOS=(process.env.CT_G125_GEOS||'kunal761,375x667').split(',').filter(k=>GEO_ALL[k]).map(k=>[k,GEO_ALL[k]]);
L.run(async()=>{
  for(const [nm,go] of SCREENS)for(const [gn,geo] of GEOS){const tag=gn+' '+nm;
    const b=await L.launch({geo:L.geoKey(geo),name:'idle-wake-'+gn,store:{ct_pool:'3'}});await b.open();let ok=true;try{await go(b);await b.settle(1500);}catch(e){ok=false;}
    const fresh=await bw(b);
    /* #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): the puzzle board draws no tab bar now, so at 375x667 its
       column has the bar's 56 as slack and a 120 transient no longer overflows it (375.03 -> 375.03, the precondition red); the puzzle's
       transient is 200, which still makes the board give way. Play and Review keep 120. */
    const kick=nm==='a library puzzle'?200:120;
    await b.page.evaluate((k)=>{const root=document.getElementById('root');const d=document.createElement('div');d.id='ct-idle-wake-kick';d.style.cssText='height:'+k+'px;flex:0 0 '+k+'px';root.firstElementChild.prepend(d);},kick);
    await b.page.waitForTimeout(2500);const shrunk=await bw(b);
    const gone=await b.page.evaluate(()=>{const d=document.getElementById('ct-idle-wake-kick');if(d)d.remove();return !document.getElementById('ct-idle-wake-kick');});
    await b.page.waitForTimeout(3500);const after=await bw(b);
    L.say(ok&&gone&&shrunk.w<fresh.w-20,'TC-R201a '+tag+' PRECONDITION the transient really shrank the board ('+fresh.w+' -> '+shrunk.w+') and was removed with no re-render',{fresh,shrunk,gone});
    L.say(after.w>=fresh.w-1,'TC-R201a '+tag+' once it is gone the board comes back to at least its fresh width within 3.5 s ('+shrunk.w+' -> '+after.w+', fresh '+fresh.w+')',{fresh,shrunk,after});
    L.say(after.sh<=after.ch+1,'TC-R201b '+tag+' and nothing overflows the app root where it lands (scrollHeight '+after.sh+' of '+after.ch+')',after);
    L.say(b.errs.length===0,'TC-R201 '+tag+' zero app errors',b.errs.slice(0,3));
    await b.close();}
  for(const [nm,go] of SCREENS){const tag='kunal761 '+nm;
    const b=await L.launch({geo:'kunal761',name:'idle-wake-rest',store:{ct_pool:'3'}});await b.open();try{await go(b);}catch(e){}
    const seq=[];for(const t of [1500,1500,3000]){await b.page.waitForTimeout(t);seq.push(await bw(b));}
    L.say(seq.every(x=>x.w===seq[0].w&&x.top===seq[0].top)&&seq[0].w>0,'TC-R201c '+tag+' a board nothing disturbed does not move at rest: '+seq.map(x=>x.w+'@'+x.top).join(' -> '),seq);
    await b.close();}
},'125-fit-loop-idle-wake');
