'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: its shelves are read from stored Brilliants through the shipped brilKind, with no search.
// gates/regress/118-brilliant-library.js - THE BRILLIANT LIBRARY: TWO SHELVES BY KIND, UP TO THREE KINDS PRACTISED TOGETHER. US-R129 / TC-R197a..f.
//
// WHY [#550 item (21), jobs/brilliancy-library-and-motif-coverage-2026-09-23]: his answer B9C-BRIL-LIBRARY "now" (the orchestrator's
// ruling on his chat words, Tue 10 Nov 2026: "figure out the styles of the brilliant that it identifies"; on practising them by kind with
// the ones he missed, "Yes, I would like to see those") and B10-SHIP-ON "on". The brilliant-moves tile opens a sheet with the Brilliants
// he played and the ones he missed (item 18), each grouped by kind (brilMotifs' primary tag); he picks up to three kinds and practises
// only those. With a single kind on a single shelf there is nothing to choose and the drill starts at once, as before.
// WHAT IT READS: the bundle under test (CT_APP) at kunal761, a store of real chess.com Brilliants from gates/brilliant-fixed-tests.json
// (their kinds read by the shipped brilKind through gates/engine-extract.js, so the fixture's shelves are the app's own).
// CONTROL-RECORD: c33e447 2026-11-11 total=13 red=10 scope=trial:e19888a745d8 how=#550 item (21): the tree before the library (t69: the tile starts the drill on every card, no sheet, no switch) - TC-R197a-f red, the kinds precondition and the one-kind start green
// CONTROL-RECORD: 359de94 2026-11-13 total=25 red=6 scope=trial:aee112168086 how=#550 jobs/brilliant-drill-explanation-is-never-fully-readable-on-kunals-phone-2026-11-13: the branch tip's bundle (before the fix) - TC-R197g folded/one-tap/fold-again red at kunal761 and se (a line cut at the 44px box's edge, the chip over line 1, one tap scrolling 20px); the precondition, board and error lines and TC-R197a-f green; on t4 28bf2e8d6190 25/0
const L=require('../lib');
const E=require('../engine-extract.js');
const T=require('../brilliant-fixed-tests.json').tests;
const card=(id,extra)=>{const t=T.find(x=>x.id===id);const pos=E.fromFEN(t.fen);const m=E.getLegal(pos).find(x=>E.cleanSAN(E.toSAN(pos,x,E.applyMove(pos.board,x)))===E.cleanSAN(t.san));
  return Object.assign({fen:t.fen,uci:E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||''),label:'Brilliant',ts:1791000000000,last:null,why:'You give up a piece here, and it holds.',no:20},extra||{});};
const MIX=[card('FT01'),card('FT02'),card('FT03'),card('FT12'),card('FT06',{missed:true,played:'Nb3'})];   // played: greek-gift x2, queen-sac, exchange-sac; missed: quiet-sac
const ONE=[card('FT01')];
L.run(async()=>{
  const kinds=MIX.map(c=>(c.missed?'missed':'played')+'|'+E.brilKind(c));
  L.say(kinds.join(',')==='played|greek-gift,played|greek-gift,played|queen-sac,played|exchange-sac,missed|quiet-sac','TC-R197 PRECONDITION the fixture\'s kinds, read by the shipped brilKind: '+kinds.join(', '));
  const sheet=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="bril-lib"]');if(!s)return null;
    const chips=[...s.querySelectorAll('[data-ct="bril-kind"]')].map(e=>{const r=e.getBoundingClientRect();return {k:e.getAttribute('data-k'),t:(e.innerText||'').replace(/\s+/g,' ').trim(),on:e.getAttribute('aria-pressed')==='true',h:r.height,y:r.top,b:r.bottom};});
    const go=s.querySelector('[data-ct="bril-lib-go"]');
    return {shelves:[...s.querySelectorAll('[data-ct^="bril-shelf-"]')].map(e=>e.getAttribute('data-ct')),chips,go:go?(go.innerText||'').trim():null,vh:innerHeight};});
  const chip=async(b,k)=>{await b.page.locator('[data-ct="bril-kind"][data-k="'+k+'"]').click({timeout:3000}).catch(()=>{});await b.settle(250);};
  {const b=await L.launch({geo:'kunal761',name:'bril-lib',store:{ct_mybrilliancies:MIX,ct_bril_reset_v1:'1',ct_pool:'3'}});await b.open();
   let ok=true;try{await b.tile('Review');await b.settle(800);}catch(e){ok=false;}
   const tile=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="bril-tile"]');return t?(t.innerText||'').replace(/\s+/g,' ').trim():null;});
   L.say(ok&&!!tile&&/4 brilliant moves you found · 1 you missed/.test(tile),'TC-R197a the tile counts the Brilliants he found and the ones he missed apart ("'+tile+'")');
   if(tile)await b.page.locator('[data-ct="bril-tile"]').click();await b.settle(700);
   const s0=await sheet(b);
   /* #550 #432 sweep round 5: the three absence lines below (TC-R197e, both TC-R197f) also count the library by its WORDS - a painted element reading
      exactly 'Brilliant moves by kind' - so they do not read only the bril-lib hook this build added with the gate; first, the count sees the library when it is up */
   const libW0=await b.page.evaluate(()=>[...document.querySelectorAll('body *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&/^Brilliant moves by kind$/.test((x.innerText||'').trim());}).length);
   L.say(libW0>=1,'TC-R197 PRECONDITION the library, once open, is found by its title words ('+libW0+')');
   L.say(!!s0&&s0.shelves.join(',')==='bril-shelf-played,bril-shelf-missed','TC-R197b a tap opens the library with two shelves, played then missed',s0&&s0.shelves);
   const want=['played|greek-gift','played|queen-sac','played|exchange-sac','missed|quiet-sac'];
   L.say(!!s0&&want.every(k=>s0.chips.some(c=>c.k===k))&&s0.chips.length===4&&/Greek gift 2/.test((s0.chips.find(c=>c.k==='played|greek-gift')||{}).t||''),'TC-R197b each shelf lists its kinds with their counts ('+(s0&&s0.chips.map(c=>c.t).join(' | '))+')',s0&&s0.chips);
   L.say(!!s0&&s0.chips.every(c=>c.h>=43.5&&c.y>=0&&c.b<=s0.vh+0.5)&&/Practi[cs]e all 5/.test(s0.go||''),'TC-R197c every kind is a 44px chip on screen, and with none chosen the button offers all five ("'+(s0&&s0.go)+'")');
   for(const k of ['played|greek-gift','played|queen-sac','missed|quiet-sac','played|exchange-sac'])await chip(b,k);
   const s1=await sheet(b);const on=s1?s1.chips.filter(c=>c.on).map(c=>c.k):[];
   L.say(on.length===3&&on.indexOf('played|exchange-sac')<0&&/Practi[cs]e these 4/.test(s1.go||''),'TC-R197d at most three kinds: the fourth tap is refused, and the button counts the chosen cards ('+on.join(', ')+'; "'+(s1&&s1.go)+'")',s1&&{on,go:s1.go});
   await chip(b,'played|queen-sac');const s2=await sheet(b);
   L.say(!!s2&&/Practi[cs]e these 3/.test(s2.go||''),'TC-R197d a chosen kind taps off again ("'+(s2&&s2.go)+'")');
   await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000}).catch(()=>{});await b.settle(1500);
   const d=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="drill-counter"]');return {lib:!!document.querySelector('[data-ct="bril-lib"]'),libW:[...document.querySelectorAll('body *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&/^Brilliant moves by kind$/.test((x.innerText||'').trim());}).length,counter:c?(c.innerText||'').trim():null,fen:(window.__ctPuzzle&&window.__ctPuzzle.fen)||null};});
   L.say(!d.lib&&d.libW===0&&!!d.counter&&/\b1 of 3\b/.test(d.counter),'TC-R197e the drill opens on the chosen kinds only, the library gone (by hook, and by its title words: '+d.libW+'): three cards, the two Greek gifts and the missed quiet sacrifice ("'+d.counter+'")',d);
   L.say(b.errs.length===0,'TC-R197e zero app errors',b.errs.slice(0,3));
   await b.close();}
  {const b=await L.launch({geo:'kunal761',name:'bril-lib-one',store:{ct_mybrilliancies:ONE,ct_bril_reset_v1:'1',ct_pool:'3'}});await b.open();
   await b.tile('Review').catch(()=>{});await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click().catch(()=>{});await b.settle(1500);
   const r=await b.page.evaluate(()=>({lib:!!document.querySelector('[data-ct="bril-lib"]'),libW:[...document.querySelectorAll('body *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&/^Brilliant moves by kind$/.test((x.innerText||'').trim());}).length,top:!!document.querySelector('[data-ct="pz-top"]')}));
   /* batch 13 RE-PIN (jobs/brilliancy-library-and-motif-coverage-2026-09-23, the famous-games shelf): this line read "one kind on one shelf: nothing to
      choose (no library), the drill starts at once". With the famous-games shelf there IS something to choose - the one-kind player is the player the
      job is for - so the library opens for him too: his one kind on the played shelf, no missed shelf, 'Practice all 1', and that button starts the
      drill on his one card with the library gone. Gate 168 covers the famous-games shelf itself. */
   const s1=await sheet(b);
   L.say(r.lib&&r.libW>=1&&!r.top&&!!s1&&s1.shelves.join(',')==='bril-shelf-played'&&s1.chips.length===1&&s1.chips[0].k==='played|greek-gift'&&/Practi[cs]e all 1$/.test(s1.go||''),'TC-R197f one kind on one shelf: the library opens for him too (title words: '+r.libW+'), with his one kind on the played shelf and "'+(s1&&s1.go)+'"',{r,s1});
   await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000}).catch(()=>{});await b.settle(1500);
   const r2=await b.page.evaluate(()=>({lib:!!document.querySelector('[data-ct="bril-lib"]'),libW:[...document.querySelectorAll('body *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&/^Brilliant moves by kind$/.test((x.innerText||'').trim());}).length,top:!!document.querySelector('[data-ct="pz-top"]')}));
   L.say(!r2.lib&&r2.libW===0&&r2.top,'TC-R197f Practice all starts the drill on his one card, the library gone (by hook, and by its title words: '+r2.libW+')',r2);
   await b.close();}
  {const b=await L.launch({geo:'kunal761',name:'bril-lib-off',store:{ct_mybrilliancies:MIX,ct_bril_reset_v1:'1',ct_pool:'3',ct_bril_lib:'0'}});await b.open();
   await b.tile('Review').catch(()=>{});await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click().catch(()=>{});await b.settle(1500);
   const r=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="drill-counter"]');return {lib:!!document.querySelector('[data-ct="bril-lib"]'),libW:[...document.querySelectorAll('body *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&/^Brilliant moves by kind$/.test((x.innerText||'').trim());}).length,counter:c?(c.innerText||'').trim():null};});
   L.say(!r.lib&&r.libW===0&&!!r.counter&&/\b1 of 5\b/.test(r.counter),'TC-R197f with the switch off (ct_bril_lib 0) the tile starts the drill on all five, as before, with no library (title words: '+r.libW+') ("'+r.counter+'")',r);
   const MD=require('../drive/menu');await b.home().catch(()=>{});
   let row=null;try{await MD.states['menu-bottom'](b);await b.settle(400);row=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(e=>/^Brilliant library/.test((e.innerText||'').trim()));return x?(x.innerText||'').replace(/\s+/g,' ').trim():null;});}catch(e){}
   L.say(!!row&&/OFF$/.test(row),'TC-R197f the menu\'s New features section carries the Brilliant library switch, reading OFF here ("'+row+'")');
   await b.close();}
  // TC-R197g [#550 jobs/brilliant-drill-explanation-is-never-fully-readable-on-kunals-phone-2026-11-13]: the Opera Game's 16.Qb8+ as a one-card
  // drill (a one-line goal, so the message float is the 44px of that card at kunal761 and 38 at 320x568). Solved, the explanation (three lines
  // at 375) showed one and a half lines, the 'more' chip sat over the end of line 1, and 'more' scrolled 20px against a 21.75 pitch. Asserted:
  // folded, every painted line is WHOLE (a line box is inside the visible text box or wholly outside it) and the chip covers no line; one tap
  // shows every line inside the message and the screen; tapping again folds it; the board never moves.
  // TC-R338 [#553 B3, same job]: at kunal761 the Opera explanation above FITS its 80px box, so TC-R197g's fold/open/fold lines are NOT RUN on his
  // phone and nothing there showed the fold working where he reads it. The LONG card (the same Qb8+ with the explanation run on to about seven lines at 375,
  // like the fresh checker's 14-line one) MUST overflow at both sizes, so the fold, the chip, one tap and the second tap are asserted at kunal761 too; a long
  // text that 'fits' is a red (the precondition), never the FITS note.
  const LONGWHY="Qb8+ gives up the queen to drag the knight off d7's guard, and Rd8 is mate next move. The queen is lost, but the mate comes first, so the sacrifice costs nothing: that is what makes the move Brilliant rather than a blunder. Look for a check that drags a defender off the square your next move needs.";
  for(const [geo,tag,why,id] of [['kunal761','opera',null,'TC-R197g'],['se','opera',null,'TC-R197g'],['kunal761','long',LONGWHY,'TC-R338'],['se','long',LONGWHY,'TC-R338']]){
    const OP={fen:'1n2kb1r/p2r1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16',uci:'b3b8',why:why||"Qb8+ gives up the queen to drag the knight off d7's guard, and Rd8 is mate next move.",label:'Brilliant',ts:1791000000000,last:null,no:20};
    const b=await L.launch(L.geoOpts({geo,name:'bril-'+tag+'-'+geo,store:{ct_mybrilliancies:[OP],ct_bril_reset_v1:'1',ct_bril_lib:'0',ct_pool:'3'}}));await b.open();   // batch 13: ct_bril_lib '0' - TC-R197g is about the drill's explanation, so the tile starts the drill at once (the library now opens for a one-kind store, TC-R197f)
    let ok=true;try{await b.tile('Review');await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click();await b.settle(1500);}catch(e){ok=false;}
    const bd0=await b.board();if(ok){try{await b.move('b3','b8',0);await b.settle(2500);}catch(e){ok=false;}}
    // the text's own line boxes: the text node inside the message (the inner box where the fix adds one, the message itself before it)
    const rd=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="pz-msg"]');if(!e)return null;const t=e.querySelector('[data-ct="pz-msg-text"]')||e;const tn=[...t.childNodes].find(n=>n.nodeType===3);
      const g=document.createRange();g.selectNodeContents(tn||t);const L=[...g.getClientRects()].filter(x=>x.width>0.5).map(x=>({t:x.top,b:x.bottom,l:x.left,r:x.right}));
      const cs=getComputedStyle(e);const er=e.getBoundingClientRect();const tr=t.getBoundingClientRect();
      // the visible text area: the inner box, clipped to the message's padding box (overflow clips there)
      const vr={top:Math.max(tr.top,er.top+parseFloat(cs.borderTopWidth)),bottom:Math.min(t===e?er.bottom-parseFloat(cs.borderBottomWidth):tr.bottom,er.bottom-parseFloat(cs.borderBottomWidth))};
      const mo=document.querySelector('[data-ct="pz-msg-more"]');const m=mo&&mo.getBoundingClientRect();
      const vis=L.filter(x=>x.b>vr.top+0.5&&x.t<vr.bottom-0.5);
      return {txt:(e.innerText||'').trim(),n:L.length,vis:vis.length,whole:vis.every(x=>x.t>=vr.top-0.5&&x.b<=vr.bottom+0.5),
        all:L.every(x=>x.t>=er.top-0.5&&x.b<=er.bottom+0.5&&x.b<=innerHeight&&x.r<=innerWidth),chip:mo?(mo.innerText||'').trim():null,
        kindBelow:(()=>{const k=document.querySelector('[data-ct="pz-kind-line"]');if(!k)return false;const q=k.getBoundingClientRect();return q.top>=vr.bottom-0.5;})(),cover:m?vis.filter(x=>x.l<m.right&&x.r>m.left&&x.t<m.bottom&&x.b>m.top).length:0,box:Math.round(er.height),lines:L.map(x=>Math.round(x.t)+'-'+Math.round(x.b)).join(',')};});
    const f=await rd();
    L.say(ok&&!!f&&/Rd8 is mate/.test(f.txt)&&f.n>=2&&!!bd0,id+' '+geo+' PRECONDITION the Opera Game\'s Qb8+ was solved and its explanation runs to '+(f&&f.n)+' lines in a '+(f&&f.box)+'px box',f);
    // #550 lead: since the brilliant drill took the goal reserve on phones >=740 tall (2eda297/7d838bb) the message box at kunal761 is 80px and
    // the Qb8+ explanation FITS in 3 whole lines, so there is nothing to fold there. A text that fits whole with no chip is the right screen, not a
    // defect; it is asserted as that, and the fold/open/fold lines below are NOT RUN for it (a note, never a PASS), and still run wherever it overflows.
    const FITS=(!!f&&f.vis===f.n&&f.whole&&f.all&&!f.chip);
    if(tag==='long')L.say(!!f&&f.n>f.vis&&!FITS,id+' '+geo+' PRECONDITION the long explanation ('+(f&&f.n)+' lines) does not fit its '+(f&&f.box)+'px box, so the fold below is exercised here',f);
    if(FITS&&tag!=='long')L.say(true,id+' '+geo+' the explanation fits its box whole ('+f.vis+' of '+f.n+' lines, no "more" chip needed) - checked: every line whole and inside, no chip',f);
    else L.say(!!f&&f.vis>=1&&f.whole&&f.cover===0&&/more/.test(f.chip||''),id+' '+geo+' folded, the lines that show are whole ('+(f&&f.vis)+' of '+(f&&f.n)+'), the "more" chip covers none of them, and it says there is more ('+JSON.stringify(f)+')',f);
    let o=null;if(!FITS&&f&&f.chip){await b.page.locator('[data-ct="pz-msg-more"]').click().catch(()=>{});await b.settle(500);o=await rd();}
    if(FITS)L.note(id+' '+geo+' open/fold NOT RUN: the explanation fits whole here, so there is no fold to open'); else L.say(!!o&&o.all&&o.vis===o.n&&o.cover===0,id+' '+geo+' one tap on it shows the whole explanation: every line inside the message and the screen, none under the chip ('+JSON.stringify(o)+')',o);
    const bd1=await b.board();
    if(!FITS&&o){await b.page.locator('[data-ct="pz-msg-more"]').click().catch(()=>{});await b.settle(500);}const c=await rd();
    if(!FITS)L.say(!!c&&c.whole&&(c.vis<c.n||c.kindBelow)&&/more/.test(c.chip||''),id+' '+geo+' a second tap folds it again to whole lines'+(c&&c.vis>=c.n&&c.kindBelow?' (the explanation whole, the kind\'s meaning folded under it: #554 n108 puts it after the explanation)':''),c);
    const bd2=await b.board();
    L.say(!!bd0&&!!bd1&&!!bd2&&[bd1,bd2].every(x=>Math.abs(x.y-bd0.y)<0.5&&Math.abs(x.w-bd0.w)<0.5),id+' '+geo+' the board did not move (solve, open, fold)',{bd0,bd1,bd2});
    L.say(b.errs.length===0,id+' '+geo+' zero app errors',b.errs.slice(0,3));await b.close();}
},'118-brilliant-library');
// SELECTOR-OPENED: bril-kind reading=presence round 4: TC-R197b counts four chips by kind
// SELECTOR-OPENED: bril-lib-go reading=presence round 4: TC-R197c to d read the button's words
// SELECTOR-OPENED: bril-tile reading=presence round 4: TC-R197a reads the tile's words
// SELECTOR-OPENED: drill-counter reading=presence round 4: TC-R197e and f need the counter to read 1 of N
// SELECTOR-OPENED: pz-msg-more reading=presence round 4: the cover count is conjoined with the chip saying more in the same line
// SELECTOR-OPENED: pz-msg-text reading=fallback round 4: falls back to the message box itself
// CONTROL-RECORD: ec64f63 2026-11-14 total=26 red=11 scope=trial:8ba321ea76ae how=#550 #432 sweep round 5 (the library counted by its title words): c118, bril-lib renamed AND the library left open when the drill starts (Go no longer closes it; a one-kind or switched-off tile opens it as it starts the drill) with its title painted at the app root over the drill - TC-R197e and both TC-R197f absence lines red (title words 2); the hook-keyed version (6d6aa82) on the same bundle is 17/8 with those three GREEN (its reds are the presence lines reading the missing hook); on t0 6925a0ca4de2 23/3, the three reds the TC-R197g kunal761 message-fold lines, which this commit does not touch
// SELECTOR-OPENED: bril-lib control=ec64f63 round 5: TC-R197e and both TC-R197f also count the library by its title words; c118 renamed the hook and left the library up over the drill, red
// CONTROL-RECORD: 76d9e736 2026-11-19 total=25 red=1 scope=default:dd8b009fc3f8 how=batch 13 RE-PIN of TC-R197f (the famous-games shelf, jobs/brilliancy-library-and-motif-coverage-2026-09-23): the re-pinned gate on the app.js before the shelf - 24/1, the red the re-pinned line 'one kind on one shelf: the library opens for him too' (there the tile started the drill at once). The gate as it stood BEFORE the re-pin, on this build's trial 5908598db222: 15/11, the reds the old TC-R197f one-kind line and the ten TC-R197g lines behind it (the one-card store opened the library instead of the drill). On this build's trials 3c6a5b681eb1 and 5f50cef175ce the re-pinned gate is 25/0
// CONTROL-RECORD: f92e9cb9 2026-12-08 total=41 red=4 scope=trial:b228bcf95d58 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliant-drill-explanation-is-never-fully-readable-on-kunals-phone-2026-11-13.json): break the-more-chip-sits-over-the-text, the fold keeps its whole-line window but drops the 80px clear on the right, so the last shown line runs under the 'more' chip (the job's x 301-363 over line 1) - situation the gate's one run over every situation
// CONTROL-RECORD: f92e9cb9 2026-12-08 total=41 red=6 scope=trial:c46b0702feb0 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliant-drill-explanation-is-never-fully-readable-on-kunals-phone-2026-11-13.json): break the-fold-shows-half-a-line, the folded window is half a line taller than its whole lines, so a cut line shows at the box foot (the job's 6px strip) - situation the gate's one run over every situation
// CONTROL-RECORD: f92e9cb9 2026-12-08 total=41 red=5 scope=trial:7a843e553383 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/brilliant-drill-explanation-is-never-fully-readable-on-kunals-phone-2026-11-13.json): break more-scrolls-the-text-instead-of-opening-it, 'more' scrolls the text 20px against a 21.75px pitch, as on t164, instead of opening the whole explanation - situation the gate's one run over every situation
// SELECTOR-OPENED: pz-kind-line reading=presence B6 batch 17: one alternative of an OR (c.vis<c.n or kindBelow); on absence kindBelow is false and the other alternative must hold, so the line can only get stricter
