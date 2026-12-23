// regress/32-plylog.js  The ply log is TEMPORARY and DEV-GATED. This gate holds it to both of those.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#550 item (59); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool' or 'all', driven by gate 34) are NOT exercised here. Its assertions do NOT depend on that branch: it asserts the dev-gated ply log is recorded and hidden; the plies come from the game, not from grading, so the pool setting is incidental.
// Kunal, 2026-09-13: keep the instrumentation, because his phone is the one place with no other visibility, but
// gate it behind the same switch as the Layout readout so it never runs for an ordinary user, and give it a
// retirement condition: it comes out when he certifies k12 closed on his own phone.
//
// HOW THE SURFACE ACTUALLY WORKS, learned by gating it wrong the first time: the Layout readout is a block INSIDE
// THE MENU SHEET, under its toggle row. The switch keeps recording after the sheet is closed, which is the whole
// point (turn it on, close the menu, reproduce, reopen the menu and read the last three ply changes), but the text
// is only on screen while the menu is open. A gate that looks for it on a board screen finds nothing and says the
// switch is off. Read it with the menu open.
//
// The OFF case is proved without a back door: step plies with the switch off, THEN turn the readout on. If
// recording had been happening while off, the buffer would already hold those plies and the readout would print
// them on the very render that turns it on. It must print nothing.
//   1. plies stepped with the switch OFF leave no entry behind when the readout is later switched on
//   2. plies stepped with the readout ON are recorded, and the readout prints its last entries
//   3. switching it off and on again clears the buffer, so nothing lingers for a user who tried it once
// Run at his real 375x730 and at the shorter 375x679.
'use strict';
const L=require('../lib');
const PGN='[White "Morphy"] [Black "Duke Karl / Count Isouard"] 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0';

// Open the menu WITHOUT leaving the screen. This matters: the readout switch is plain state, so any route that
// reloads the page (the harness's home() falls back to a reload when no tab bar is on screen) silently turns it
// off again, and the gate then measures an app that is not in the state it thinks it is. From the review move
// screen the ... sheet has a "Menu and settings" row, so the whole journey happens without a navigation.
// RE-DRIVEN batch 18 (B3, #557) BY THE ROUTE A PLAYER TAKES NOW. Since LY24 q3 (040417da, Kunal's answer B: stepping through a
// game review the header is Back, the title, More and the menu) the review move screen carries its own menu button, rev-menu,
// beside More, so a player opens the menu with ONE tap on it. The old route here (rev-more, then tapText 'Menu and settings')
// went stale on that commit without the sheet's row changing at all: lib's tapText lets a wordless button answer to its
// aria-label and takes the SMALLEST match, so with the More sheet up it chose the 44x44 rev-menu button (aria-label 'Menu and
// settings') over the 345x45 row, and the click at that button's centre landed on the sheet's backdrop - the sheet shut and no
// menu opened (measured on trial 43442026f17b at 375x730: hit under rev-menu's centre is the backdrop, menu-sheet absent after).
// The shared opener is gates/drive/menu.js tapHeaderMenu (the standard top-row button by its aria-label), used here rather
// than a private one. The More sheet's row is still a route (gate 26's rev-more-sheet reads it); a bundle with no top-row
// button falls back to it, tapping THE ROW ITSELF inside rev-sheet.
const M=require('../drive/menu');
const openMenu=async(b)=>{
  if(await b.page.locator('[data-ct="home-menu"]').first().isVisible().catch(()=>false)){await b.tapCt('home-menu',600);return;}
  if(await b.page.locator('[data-ct="rev-menu"]').first().isVisible().catch(()=>false)){await M.tapHeaderMenu(b);return;}
  if(await b.page.locator('[data-ct="rev-more"]').first().isVisible().catch(()=>false)){
    await b.tapCt('rev-more',400);await M.tapSheetMenuRow(b);return;}
  await b.tapText(/^☰$/,{wait:600});
};
// Read the Layout readout block with the menu open. Returns {shown, plyLine}; leaves the menu OPEN.
const openReadout=async(b)=>{
  await openMenu(b);
  return b.page.evaluate(()=>{
    const anchor=[...document.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/what THIS device computes/.test(d.innerText||''));
    if(!anchor)return {shown:false,plyLine:null};
    const box=anchor.parentElement;
    const ply=[...box.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^ply log /.test((d.innerText||'').trim()));
    return {shown:true,plyLine:ply?(ply.innerText||'').trim():null};
  });
};
const closeMenu=async(b)=>{await b.page.mouse.click(4,4);await b.settle(400);};
// #545 item (80) [jobs/taptext-clicks-outside-the-viewport-...-2026-09-30, twoSecondaryFindingsInGate32Itself]:
// (b) toggle was UNGUARDED, so a throw escaped L.run and the second geometry never ran (15 of 16 assertions lost on
// #440, CLAUDE.md's #393 rule). It now reports whether the tap landed and the caller asserts it, and the gate goes on.
const toggle=async(b)=>{try{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-sheet"] [data-ct="menu-foot"]');if(e&&e.getAttribute('aria-expanded')==='false')e.click();});await b.settle(350);await b.tapText(/^Layout readout$/,{wait:500});return true;}   /* #550 jobs/build-menu-one-screen: the row sits behind the menu's foot line */catch(e){L.note('      toggle: '+String(e.message||e).slice(0,160));return false;}};
// (a) "with the switch off there is no readout block" was SATISFIED BY THE MENU FAILING TO OPEN. menuUp() is the
// precondition, asserted first, so a shut menu is a red of its own and not a green for the absence below it.
const menuUp=(b)=>b.page.evaluate(()=>!!document.querySelector('[data-ct="menu-sheet"]'));
const step=async(b,n)=>{for(let i=0;i<n;i++){await b.page.locator('[aria-label="Next move"]').first().click({timeout:5000});await b.page.waitForTimeout(170);}await b.settle(400);};
const toReview=async(b)=>{
  if(await b.page.locator('[aria-label="Next move"]').first().isVisible().catch(()=>false))return;   // already there
  await b.tile('Review');
  const ta=b.page.locator('textarea').first();
  if(await ta.isVisible().catch(()=>false)){await ta.fill(PGN);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(400);}
  await b.tapText(/^Start review/,{wait:800}).catch(()=>{});
  await require('../drive/review').navTap(b,'First move').catch(()=>{});   /* #550 a21: in the more sheet in the streamlined review */await b.settle(400);
};

L.run(async()=>{
  for(const geo of ['kunal730','kunal']){
    const b=await L.launch(L.geoOpts({geo,name:'plylog-'+geo,store:{ct_pool:'3'}}));await b.open();
    // an ordinary user: the switch is off. Step plies, then turn the readout on and look at the same render.
    await toReview(b);await step(b,4);
    let r=await openReadout(b);
    L.say(await menuUp(b),geo+': PRECONDITION the menu sheet is open, so the absence asserted next is a reading of an open menu');
    L.say(r.shown===false,geo+': with the switch off there is no Layout readout block in the menu');
    L.say(await toggle(b),geo+': the Layout readout row was tapped (a missed tap is a red here, not a throw that ends the gate)');
    r=await b.page.evaluate(()=>{
      const anchor=[...document.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/what THIS device computes/.test(d.innerText||''));
      if(!anchor)return {shown:false,plyLine:null};
      const ply=[...anchor.parentElement.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^ply log /.test((d.innerText||'').trim()));
      return {shown:true,plyLine:ply?(ply.innerText||'').trim():null};
    });
    L.say(r.shown===true,geo+': tapping Layout readout shows the readout block');
    L.say(r.plyLine===null,geo+': plies stepped with the switch OFF left nothing in the buffer',r.plyLine);
    await closeMenu(b);
    // now it is on: step again and the entries appear
    await toReview(b);await step(b,4);
    r=await openReadout(b);
    L.say(!!r.plyLine&&/^ply log /.test(r.plyLine),geo+': with the readout on, ply changes are recorded and printed',r.plyLine);
    L.say(!!r.plyLine&&/ \d+@/.test(r.plyLine),geo+': the entries name the ply they became, not "fn", and how long after the last touch',r.plyLine);
    await b.shot('plylog-'+geo+'-on');
    // off, then on again: the buffer is empty
    await toggle(b);await closeMenu(b);
    await toReview(b);await step(b,2);
    r=await openReadout(b);
    L.say(await menuUp(b),geo+': PRECONDITION the menu sheet is open again before the switched-off reading');
    L.say(r.shown===false,geo+': switching it off hides the readout again');
    await toggle(b);
    const after=await b.page.evaluate(()=>{
      const anchor=[...document.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/what THIS device computes/.test(d.innerText||''));
      if(!anchor)return null;
      const ply=[...anchor.parentElement.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^ply log /.test((d.innerText||'').trim()));
      return ply?(ply.innerText||'').trim():null;
    });
    L.say(after===null,geo+': plies stepped while it was off again left nothing behind (the buffer is cleared)',after);
    await closeMenu(b);
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
    L.say(bad.length===0,geo+': no app error beyond the allowed engine trap',bad.slice(0,2));
    await b.close();
  }
},'PLYLOG');
// SELECTOR-OPENED: menu-foot reading=nav #550 lead, opened by reading: toggle() opens the fold then taps /^Layout readout$/ behind it, so a missing hook leaves the row unreachable and the toggle reds
// CONTROL-RECORD: 016ccda 2026-11-14 total=23 red=4 scope=trial:c504cebc5ef7 how=#550 test-system helper B (jobs/control-audit-exists-is-red-and-nothing-runs-it part b): setPly records whether or not the readout is on (if(true) for if(plyLogOnRef.current)) and switching it off no longer clears the buffer - 'plies stepped with the switch OFF left nothing in the buffer' and 'the buffer is cleared' red at kunal730 and kunal (null -> 'ply log fn fn fn'); tip trial 66ccacbf3e7f 23/0
// CONTROL-RECORD: 53bd07bd 2026-12-23 total=23 red=4 scope=trial:778bd110b058 how=batch 18 B3 (#557), the record above re-cut on the re-driven opener, same mutation: setPly records whether or not the readout is on (if(true) for if(plyLogOnRef.current)) and switching it off no longer clears the buffer (if(!on){return;}) - 'plies stepped with the switch OFF left nothing in the buffer' and 'the buffer is cleared' red at kunal730 and kunal (null -> 'ply log fn fn fn' and 'ply log 8@0s fn@1s fn@1.3s'); tip trial 43442026f17b 23/0. THE DRIVER'S OWN RED, separately: with the old opener (More, then tapText 'Menu and settings') the same tip trial read 11/12, the two PRECONDITION lines first
