'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool '3', so the app runs its POOLED Stockfish path; the subject is
// how many Menu buttons the sideways page holds, not which engine graded the game.
// gates/regress/394-sideways-summary-one-menu-button.js - THE SIDEWAYS REVIEW SUMMARY HAS ONE MENU BUTTON, NOT TWO. TC-R557rv45a..e.
//
// WHY [#557 RV45, batch 18 B1; jobs/the-sideways-summary-shows-two-menu-buttons-while-a-review-runs-2026-12-20]. His #556 sideways recording:
// while a review is running, the sideways summary draws two Menu buttons; one goes. MEASURED on the tree before the fix (844x390, 730x375 with
// the 51,31 insets, 667x375): the page-level sideways menu (a fixed button at z60, chess.jsx 'gate 149 TC-R225k') stays MOUNTED under the
// full-screen summary (z500) beside the summary's own rev-summary-menu - two 'Menu and settings' buttons in the page, one hit-testable, the other
// 28px to its left (or 48px above it with the top inset). The summary layer is opaque, so the second is covered and not painted at those sizes; it is
// still a second button for a reader of the page and for his recording's tap target, and it is what this gate counts.
// WHAT IT READS: the bundle under test (CT_APP), a seeded Chess.com game opened from Review at four sideways geometries. A button counts when it is
// laid out (width > 0), carries the accessible name 'Menu and settings' and is not display:none.
//  a  PRECONDITION: while the game is being analysed there is exactly one Menu button (so the fix is not 'remove it everywhere')
//  b  the summary is up and holds exactly ONE Menu button, rev-summary-menu, which is the one under its own centre point
//  c  after Start review the moves view holds exactly one again (the page-level button is back where the summary is gone)
//  d  a Deeper pass running behind the open review (Going deeper: ...), back on the summary: still exactly one
//  e  zero app errors
// CONTROL-RECORD: 1195b09e 2026-12-20 total=21 red=8 scope=trial:8b410c29e4da how=#557 B1 pairs break 557-rv45-page-menu-under-the-summary (the tree before the fix): TC-R557rv45b and rv45d red at all four sideways geometries
// CONTROL-RECORD: 1195b09e 2026-12-20 total=21 red=8 scope=trial:8011bb971ef5 how=#557 B1 pairs break 557-rv45-page-menu-removed-everywhere: TC-R557rv45a and rv45c red at all four geometries
// CONTROL-RECORD: 1195b09e 2026-12-20 total=21 red=8 scope=trial:ddc5637a2736 how=#557 B1 pairs break 557-rv45-summary-own-menu-removed: TC-R557rv45b and rv45d red at all four geometries
const L=require('../lib');const R=require('../drive/review');
const D0=1763000000000,DAY=86400000;const ME=['cc','jfiddler1112','Jfiddler1112'];
const G=[{src:'cc',acct:ME[1],white:ME[2],black:'DukeKarl',wr:'win',tc:'blitz',date:D0-DAY,pgn:R.PGN_OPERA}];
const STORE={ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:jfiddler1112'],ct_acctgames:{'cc:jfiddler1112':G},ct_pool:'3',ct_bril_reset_v1:'1'};
const GEOS=(process.env.CT_G394_GEOS||'w844h390,w730h375i,w667h375,w932h430').split(',');
const READ=()=>{const o=[];document.querySelectorAll('button').forEach(e=>{const q=e.getBoundingClientRect();if(!(q.width>0)||getComputedStyle(e).display==='none')return;
  if(!/^Menu and settings$/.test(e.getAttribute('aria-label')||''))return;const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
  o.push({ct:e.getAttribute('data-ct')||'',l:Math.round(q.left),t:Math.round(q.top),top:h===e||e.contains(h)});});
  const prog=(document.body.innerText.match(/Going deeper[^\n]*/)||[''])[0];
  return {n:o.length,o,sum:!!document.querySelector('[data-ct="rev-summary"]'),prog};};
L.run(async()=>{
  for(const geo of GEOS){const P=geo+' ';
    const b=await L.launch(L.geoOpts({geo,name:'394-'+geo,store:STORE}));await b.open();
    let a=null,s=null,m=null,d=null;
    try{await b.tile('Review');await b.settle(1300);await b.page.locator('[data-ct="game-opp"]').first().click();
      await b.settle(2500);a=await b.page.evaluate(READ);
      await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b.settle(900);s=await b.page.evaluate(READ);
      await R.startReview(b);await b.settle(1500);m=await b.page.evaluate(READ);
      await b.tapCt('rev-more',500);await b.tapCt('rev-depth',450);await b.page.locator('[data-ct="depth-opt"][data-level="2"]').click();
      for(let i=0;i<40;i++){await b.settle(300);const x=await b.page.evaluate(READ);if(x.prog)break;}
      await b.tapCt('rev-back',900);await b.settle(600);d=await b.page.evaluate(READ);
    }catch(e){L.note(P+'drive: '+String(e).slice(0,200));}
    const J=(x)=>x?x.n+' ('+x.o.map(k=>(k.ct||'page')+'@'+k.l+','+k.t+(k.top?'':' covered')).join('; ')+')':'not read';
    L.say(!!a&&!a.sum&&a.n===1,P+'TC-R557rv45a PRECONDITION: while the game is being analysed there is exactly one Menu button: '+J(a),a);
    L.say(!!s&&s.sum&&s.n===1&&s.o[0].ct==='rev-summary-menu'&&s.o[0].top,P+'TC-R557rv45b the summary holds exactly one Menu button, its own, and it takes the tap at its centre: '+J(s),s);
    L.say(!!m&&!m.sum&&m.n===1,P+'TC-R557rv45c after Start review the moves view holds exactly one Menu button: '+J(m),m);
    L.say(!!d&&d.sum&&/^Going deeper: /.test(d.prog)&&d.n===1&&d.o[0].ct==='rev-summary-menu',P+'TC-R557rv45d with a Deeper pass running ('+(d&&d.prog)+') the summary still holds exactly one: '+J(d),d);
    L.say(b.errs.length===0,P+'TC-R557rv45e zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'394-sideways-summary-one-menu-button');
// SELECTOR-OPENED: rev-summary-menu reading=presence TC-R557rv45b requires the summary's own button by this hook; a missing hook reads no button and reds
// SELECTOR-OPENED: rev-summary reading=presence the summary layer is waited for and read; its absence reds b and d
// SELECTOR-OPENED: game-opp reading=presence the game is opened from its row; an absent row leaves every reading null and every line red
// SELECTOR-OPENED: rev-depth reading=presence tapped to start the Deeper pass behind the review; on absence d reads null and reds
