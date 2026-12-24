'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'. Nothing asserted here reads an engine number.
// gates/regress/309-audit-leftovers-tab-gallery-branch-chips.js - THREE LEFTOVER FINDINGS OF THE 11 NOV AUDIT, FIXED AT #554. TC-R549a..c.
//
// WHY [#554 B3 item 48; jobs/app-audit-findings-2026-11-11, docs/app-audit-2026-11-11]: re-measured at #554 (lead 945a1c05, trial
// c76abae286e6, claude/agents/audit/aud48-dump.js), three 'fix' findings still stood:
//  AUD-R15 (P3) a drill opened from Review lit PUZZLES in the tab bar while its own back button says Review;
//  AUD-H19 (P3) the Preview gallery's panel was see-through (rgba .94): Home's tiles and labels showed through the cards' text;
//  AUD-L14 (P3) the lesson More sheet's branch chips were 33 tall and 7 apart, and its Flip board 39 tall.
// WHAT IT ASSERTS, at kunal761 and 320x568 - every element found by WHAT IT SAYS, not by a hook this build adds:
//  a  R15: the mistakes drill opened from Review (Review tile -> 'Practice your mistakes', three seeded cards) is on screen, and the tab
//     bar's lit tab (weight 800) is Review, not Puzzles;
//  b  H19: the topmost fixed layer (z-index 9000 or more) whose text holds 'Preview gallery' - the gallery panel over Home - paints an
//     opaque background (alpha 1);
//  c  L14: in the lesson's More sheet (Italian Game demo end), every chip under 'Branches from this opening' (DENOMINATOR at least one)
//     is at least 44 tall and chips in one row sit at least 8 apart; the sheet's '⟳ Flip board' is at least 44 tall.
// KNOW ITS LIMIT: headless Chromium; the board is not read here, and none of the three fixes touches it.
// CONTROL-RECORD: 6fcf1809 2026-12-01 total=21 red=10 scope=trial:4b4587e0892d how=#554 B3 item 48, run as gate 309 on the commit that carries it: the tree before (lead 9a798113's chess.jsx, without the three fixes) - TC-R549a (Puzzles lit), TC-R549b (rgba(8,10,16,0.94)) and TC-R549c (chips 28 tall and 7 apart, Flip board 39) red at kunal761 and 320x568; the fix 21/0 on trial 5b86c072ec33
// CONTROL-RECORD: 878cd731 2026-12-08 total=21 red=4 scope=trial:3f90c335d9dd how=#555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): THE TREE BEFORE (4b19a401's chess.jsx, the five-tab bar on the drill) - both TC-R549a lines red at kunal761 and 320x568 (5 tabs, Review lit); the fix (trial b88e6aaf9e56) 21/0
const L=require('../lib');const H=require('../drive/home');const LS=require('../drive/lesson');
const GEOS=(process.env.CT_G309_GEOS||'kunal761,se').split(',');
const CARDS=[['6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1','d1d5'],['6k1/5ppp/8/3q4/8/8/5PPP/3R2K1 w - - 0 1','d1d5'],['6k1/5ppp/8/8/3q4/8/5PPP/3R2K1 w - - 0 1','d1d4']]
  .map(([fen,uci])=>({fen,uci,label:'Mistake',played:'Kf1',ts:1,last:null,wc:{g:'Mistake',drop:15,v:1}}));
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';
    // a  R15. #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): the drill draws no tab bar now, so the lit tab cannot
    //    say Puzzles; what tells him where he came from is the back button's name, Back to Review. Re-keyed to that.
    {const b=await L.launch({geo,name:'g309-tab-'+geo,store:{ct_pool:'3',ct_mymistakes:CARDS}});await b.open();
      if(geo===GEOS[0])L.note('bundle on the page: '+(await b.stamp()));
      let ok=true;try{await b.tapCt('tile-ic-analyze');await b.settle(600);await b.tapText(/^Practice mistakes/); /* RE-KEYED batch 18 DR12 (his answer to question 309, 24 Dec 2026): the box says 'Practice mistakes' */await b.settle(1500);}catch(e){ok=false;}
      const r=await b.page.evaluate(()=>{const drill=/Practice your mistakes/.test(document.body.innerText||'');const tb=document.querySelector('[data-ct="tabbar"]');
        const bar=tb?[...tb.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().height>0):[];
        const lab=(e)=>{const s=e.querySelector('span:last-child');return s?(s.innerText||'').trim():'';};
        const lit=bar.filter(e=>{const s=e.querySelector('span:last-child');return s&&getComputedStyle(s).fontWeight==='800';}).map(lab);const bk=[...document.querySelectorAll('button')].find(e=>/^Back/.test(e.getAttribute('aria-label')||'')&&e.getBoundingClientRect().height>0);return {drill,tabs:bar.length,labels:bar.map(lab),lit,back:bk?bk.getAttribute('aria-label'):null};});
      L.say(ok&&r.drill&&r.tabs===0,T+'TC-R549a PRECONDITION the mistakes drill opened from Review is on screen with NO tab bar (#555: a board screen draws none; '+r.tabs+' tabs)',r);
      L.say(r.back==='Back to Review'&&r.lit.length===0,T+'TC-R549a AUD-R15 the drill says where it came from with its back button, Back to Review - and no tab bar lights Puzzles (back: '+r.back+', lit: '+(r.lit.join(',')||'none')+')',r);
      L.say(b.errs.length===0,T+'zero app errors (tab)',b.errs.slice(0,2));await b.close();}
    // b  H19
    {const b=await L.launch({geo,name:'g309-gal-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;
      try{await b.home();const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.settle(700);}catch(e){ok=false;}   // gate 250's route: the home-gallery drive state misses the button at 320x568
      const r=await b.page.evaluate(()=>{const p=[...document.querySelectorAll('body *')].filter(e=>{const c=getComputedStyle(e);return c.position==='fixed'&&parseInt(c.zIndex||'0',10)>=9000&&/Preview gallery/.test(e.innerText||'')&&e.getBoundingClientRect().height>0;})
          .sort((a,c)=>parseInt(getComputedStyle(c).zIndex,10)-parseInt(getComputedStyle(a).zIndex,10))[0];
        if(!p)return {found:false};const bg=getComputedStyle(p).backgroundColor;const m=bg.match(/rgba?\(([^)]+)\)/);const a=m?(m[1].split(',').length===4?parseFloat(m[1].split(',')[3]):1):0;
        return {found:true,z:getComputedStyle(p).zIndex,bg,alpha:a,cover:Math.round(p.getBoundingClientRect().height)};});
      L.say(ok&&r.found&&r.cover>=100,T+'TC-R549b PRECONDITION the Preview gallery is open and its panel found by its title ('+JSON.stringify(r)+')',r);
      L.say(r.alpha===1,T+'TC-R549b AUD-H19 the gallery panel paints an OPAQUE background, so nothing of Home shows through its text (background '+r.bg+')',r);
      await b.close();}
    // c  L14
    {const b=await L.launch({geo,name:'g309-more-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;
      try{await LS.states['demo-more'](b);await b.settle(700);}catch(e){ok=false;}
      const r=await b.page.evaluate(()=>{const h=[...document.querySelectorAll('div')].find(e=>(e.innerText||'').trim()==='Branches from this opening');
        const row=h&&h.nextElementSibling;const chips=row?[...row.querySelectorAll('button')].map(e=>{const q=e.getBoundingClientRect();return {t:(e.innerText||'').trim().slice(0,24),x:q.left,r:q.right,y:Math.round(q.top),h:Math.round(q.height*10)/10};}):[];
        let gap=null;for(let i=1;i<chips.length;i++)if(chips[i].y===chips[i-1].y){const g=Math.round((chips[i].x-chips[i-1].r)*10)/10;gap=gap===null?g:Math.min(gap,g);}
        const fl=[...document.querySelectorAll('button')].find(e=>/Flip board$/.test((e.innerText||'').trim())&&/⟳/.test(e.innerText||'')&&e.getBoundingClientRect().height>0);
        return {chips,minH:chips.length?Math.min(...chips.map(c=>c.h)):null,gap,flipH:fl?Math.round(fl.getBoundingClientRect().height*10)/10:null};});
      L.say(ok&&r.chips.length>0&&r.flipH!=null,T+'TC-R549c DENOMINATOR the lesson More sheet shows '+r.chips.length+' branch chip(s) under "Branches from this opening" and its Flip board',{ok,n:r.chips.length,flip:r.flipH});
      L.say(r.chips.length>0&&r.minH>=44,T+'TC-R549c AUD-L14 every branch chip is at least 44 tall (smallest '+r.minH+')',r.chips.slice(0,4));
      L.say(r.gap===null||r.gap>=7.5,T+'TC-R549c AUD-L14 chips in one row sit at least 8 apart (smallest gap '+r.gap+')',{gap:r.gap});
      L.say(r.flipH!=null&&r.flipH>=44,T+'TC-R549c AUD-L14 the sheet\'s Flip board is at least 44 tall ('+r.flipH+')',{flip:r.flipH});
      L.say(b.errs.length===0,T+'zero app errors (more)',b.errs.slice(0,2));await b.close();}
  }
},'309-audit-leftovers-tab-gallery-branch-chips');
