'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where each audited control runs out of room first.
// gates/regress/119-audit-p2-batch.js - THE APP AUDIT'S P2 FINDINGS FIXED AT #550, ONE BLOCK EACH. US-HM-18 / TC-HM-059a..b.
//
// WHY [#550, jobs/app-audit-findings-2026-11-11, docs/app-audit-2026-11-11]:
//  AUD-H05 (P2): tapping the Style button (not Pro) or a locked skin opened the Account sheet with no sentence saying why, so it read as a
//  wrong turn. The audit's fix: open it with a line such as "Playful and Medieval are Pro skins", the Coach lock's pattern, naming the skin.
//  RE-KEYED at batch 18 AC8 (his pick A on question 261) with AC7 in: the line is the sheet's FIRST, right after the title and its close button, and while
//  Pro is not on sale it says Pro is coming where it said 'Upgrade to use Playful and Medieval.' Gate 439 reads the line's place and its words.
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 on a fresh store (not Pro). The sentence is found by what it SAYS, not by a hook.
// CONTROL-RECORD: c33e447 2026-11-11 total=13 red=2 scope=trial:a0832813a26e how=#550 AUD-H05: the tree before the sentence (t74) - TC-HM-059a and TC-HM-059b red, the precondition and the error line green
// CONTROL-RECORD: c33e447 2026-11-11 total=13 red=2 scope=trial:2cc97627b2ab how=#550 AUD-L15: the tree before the road clip (t75) - both TC-HM-059c paint lines red (583 against 537 at kunal761, 390 against 344 at se); H05 and the node lines green
// CONTROL-RECORD: b99f9465 2026-12-08 total=13 red=4 scope=trial:cf78dfc7edd6 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the tree before the gate's last change (c728cbc4's chess.jsx): the locked-skin Account sheet does not say why, and the road paints into Free play - red: TC-HM-059a, TC-HM-059b, TC-HM-059c; run against the trial bundle with CT_SRC that tree's chess.jsx
// CONTROL-RECORD: 13566488 2026-12-09 total=13 red=4 scope=trial:0cb79c35ae87 how=#555 B2, the TC-HM-059a and 059c re-keys (AUD-H06, AUD-L16): this tree with SKIN_PRO_MSG never naming the style and the road's box overflow visible - TC-HM-059a and 059b red (no 'Playful is a Pro style'), both TC-HM-059c paint lines red (691 against the Unlock row at 647 at kunal761, 498 against 454 at se)
const L=require('../lib');
L.run(async()=>{
  const sheet=(b)=>b.page.evaluate(()=>{const o=[...document.querySelectorAll('div')].find(d=>getComputedStyle(d).position==='fixed'&&+getComputedStyle(d).zIndex===1100);
    return o?(o.innerText||'').replace(/\s+/g,' ').trim():null;});
  // A. the Home route to a locked style. RE-KEYED [#555 B2, AUD-H06, his answer 'one']: Home's Style chip is gone - Home has one Look and
  // feel button and the style is chosen inside it - so the route a player who is not Pro takes from Home is Look and feel -> Style -> a Pro
  // style (gates/drive/home.js home-style), and the sheet names that style. Before #555 it was the chip (aria-label 'Style: ...'), whose
  // sentence named both Pro styles.
  {const b=await L.launch({geo:'kunal761',name:'aud-h05-style',store:{}});await b.open();
   const H=require('../drive/home');let has=true;try{await H.states['home-style'](b);await b.settle(400);}catch(e){has=false;}
   L.say(has,'TC-HM-059a PRECONDITION from Home, Look and feel -> Style -> Playful is reachable for a player who is not Pro');
   const t=has?await sheet(b):null;
   L.say(!!t&&/^Account \u2715 Playful is a Pro style, and Pro is coming\./.test(t),'TC-HM-059a AUD-H05 the Account sheet it opens from Home says why: "Playful is a Pro style" ('+(t&&t.slice(0,90))+')');
   L.say(b.errs.length===0,'TC-HM-059a zero app errors',b.errs.slice(0,3));
   await b.close();}
  // B. a locked skin in the menu's skin sheet
  {const b=await L.launch({geo:'kunal761',name:'aud-h05-skin',store:{}});await b.open();
   const MD=require('../drive/menu');let ok=true;
   try{await MD.states['menu-look'](b);await b.settle(400);await MD.lookTap(b,'^Style',600);
}catch(e){ok=false;}   // #550 jobs/build-menu-one-screen: the menu's own SKIN cards moved; the skins are on the Style screen Look and feel opens
   const row=b.page.locator('button',{hasText:'Bright, rounded and friendly'}).first();   // the Style screen's skin list: Playful's row, by its blurb
   const has=ok&&await row.count().catch(()=>0);
   if(has){await row.click().catch(()=>{});await b.settle(600);}
   const t=has?await sheet(b):null;
   L.say(!!t&&/^Account \u2715 Playful is a Pro style, and Pro is coming\./.test(t),'TC-HM-059b AUD-H05 a locked skin opens the Account sheet naming the skin tapped: "Playful is a Pro skin" ('+(t&&t.slice(0,90))+')',{found:has});
   await b.close();}
  // C. AUD-L15 (P2): the roadmap's scenery ran 20 to 44px past the road's own box and painted over the Free play button below it (its label
  // almost unreadable; it still took taps, the paths being pointer-events none, so a hit test cannot see this). Measured as PAINT: the lowest
  // point any of the road's drawings reaches, cut at the road's own edge when the road clips, against the top of Free play.
  {const Z=require('../drive/puzzles');
   for(const geo of ['kunal761','se']){const b=await L.launch(L.geoOpts({geo,name:'aud-l15-'+geo,store:{}}));await b.open();let ok=true;
    try{await Z.states['roadmap-bottom'](b);await b.settle(700);}catch(e){ok=false;}
    /* #555 B2, AUD-L16 (his 'road' answer): Free play moved UP into the progress card, under Start training, so what the road could paint
       over is now whatever follows it (the Unlock code row on a dev build, which is what gates run). Re-keyed to that: the road is found by
       its own hook (pz-road, there since #550 AUD-L15) and 'fp' is the first laid-out element after it; the assertion is unchanged. */
    const r=await b.page.evaluate(()=>{const road=document.querySelector('[data-ct="pz-road"]');if(!road)return null;
      let fp=road.nextElementSibling;while(fp&&fp.getBoundingClientRect().height<=0)fp=fp.nextElementSibling;if(!fp)return {fp:false,road:true};
      const rr=road.getBoundingClientRect(),fr=fp.getBoundingClientRect(),clip=/hidden|clip/.test(getComputedStyle(road).overflow);
      let low=0;for(const e of road.querySelectorAll('svg *')){const q=e.getBoundingClientRect();if(q.width>0||q.height>0)low=Math.max(low,q.bottom);}
      const painted=clip?Math.min(low,rr.bottom):low;
      const nodes=[...road.querySelectorAll('button')].map(x=>x.getBoundingClientRect()).filter(q=>q.width>0);
      return {fp:true,road:true,clip,low:Math.round(low*10)/10,painted:Math.round(painted*10)/10,fpTop:Math.round(fr.top*10)/10,roadBottom:Math.round(rr.bottom*10)/10,
        nodesIn:nodes.every(q=>q.top>=rr.top-0.5&&q.bottom<=rr.bottom+0.5&&q.left>=rr.left-0.5&&q.right<=rr.right+0.5),nodes:nodes.length};});
    L.say(ok&&!!r&&r.road&&r.fp&&r.nodes>0,'TC-HM-059c '+geo+' PRECONDITION the roadmap is scrolled to its end with the road and the control after it ('+(r&&r.nodes)+' nodes) found',r);
    L.say(!!r&&r.road&&r.painted<=r.fpTop+0.5,'TC-HM-059c '+geo+' AUD-L15 nothing of the road paints into the control after it (Free play until #555): its drawings reach '+(r&&r.painted)+' against the button top '+(r&&r.fpTop)+(r&&r.clip?' (the road clips at its edge)':''),r);
    L.say(!!r&&r.road&&r.nodesIn,'TC-HM-059c '+geo+' and the clip cuts no tier node: every node of the road sits inside its box',r);
    L.say(b.errs.length===0,'TC-HM-059c '+geo+' zero app errors',b.errs.slice(0,3));
    await b.close();}}
},'119-audit-p2-batch');
