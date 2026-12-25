'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures page heights.
// gates/regress/159-pages-fit-one-screen.js - PAGES THAT NEED NO SCROLL FIT HIS PHONE: NONE SCROLLS AT 375x761. TC-INV-08p..u, US-INV-07.
//
// WHY [#550 helper B; jobs/pages-that-scroll-must-fit-on-one-screen-2026-11-11; Kunal, about 12:48am EST Wed 11 Nov 2026: "there's no
// reason for a page like this to have to scroll. It should all fit on a single page ... I think there are some other pages like this on
// the app which need to be scrolled ... figure those out and fix them all", and of Play setup "This layout should also be updated so it all
// fits on one page without scrolling"]. The audit measured Play setup 1003 in 761 vs the computer and 961 online (AUD-R17), Review's More
// sheet 681 in 623 (AUD-R06) and Look and feel 856 in 677 (AUD-H12). Home is gate 49/42's (df7946d), the menu gate 47 block N's.
//
// WHAT IT ASSERTS, in the PLAYER view (dev tools off: the build stamp and the dev rows are his alone) at kunal761, and for the pages fitted
// there also at 320x568 (the More sheet, r):
//  for each page - Play setup vs the computer (p), Play setup online (q), Review's More sheet (r), Look and feel (s), the Review games list
//  with three stored games (t), Discover (u) -
//  DENOMINATOR the page is up (found by its words);
//  (1) nothing on it scrolls: #root and every painted overflow-y auto/scroll box has scrollHeight <= clientHeight + 1 (each scroller that
//      does is named with its two numbers);
//  (2) its last control is on screen and hit-tests to itself (Start game; New game; Style; the last game card; the Tactics tile) - so
//      "fits" is not satisfied by a page that clips its foot.
// MEASURED AND NOT ASSERTED (a note each run, the numbers printed): the Game Review summary (AUD-R07 - its layout is three options waiting
// on Kunal's pick) and the Puzzles roadmap (AUD-L16 - whether a 890-puzzle journey is meant to scroll is a question for him). Neither is
// squeezed here; the board is never made smaller for any of this.
// CONTROL-RECORD: 08f5354 2026-11-14 total=45 red=6 scope=trial:03fd6b5bafb0 how=#550 helper B, Kunal's q44: a88ba8c (before the Time dropdown and the opponent screen, built as r0c) - Play setup vs the computer, online and its opponent pick at 320x568 scroll (808, 822, 808 in 568) with Start game / Continue below the fold, so TC-INV-08p, q and v at 320x568 red (6); every other line green. On r1 (490ee70b5ab6, 08f5354's tree) 45 of 45
// CONTROL-RECORD: e324617 2026-11-14 total=25 red=8 scope=trial:0cb1d9d44e51 how=#550 helper B: the branch tip before this change (e324617, built as c0) - Play setup 935 in 761 vs the computer and 893 online with Start game / Continue below the fold (p, q 2 red each), the More sheet 719 in 623 with New game at 789 (r 2), Look and feel 854 in 739 with Style at 815 (s 2); denominators, the games list, Discover and error lines green. On p1 (0348366e60d8) 25 of 25 green
// CONTROL-RECORD: 62ac4a1 2026-11-14 total=29 red=2 scope=trial:aebd8f5a71c1 how=#550 helper B, the 320x568 More-sheet run and the touchable-scroller rule: c0c87b1 (before the short-phone More fit, built as x0) - TC-INV-08r at 320x568 red twice (rev-sheet 703 in 511, New game 692..737 under the fold); every kunal761 line green. On x3 (5e8257d09c75, 62ac4a1's app on c0c87b1) 29 of 29
// CONTROL-RECORD: 1fe66f4 2026-11-14 total=51 red=3 scope=trial:904bc71b9a04 how=#550 helper B, Kunal's q50: 89814e1's tree (before q50, built as f0) - Look and feel at 320x568 red three times (scroll 716 in 546; 'Style' 675..719 of 568 covered; Q50 rows 4 and 5 with 12+5 painted names and the intro line present), the only reds; its 375x761 Q50 line is green; this tree (trial:9e6aa7f57110, 1fe66f4 on 17c48e4) is 51 pass 0 fail
// CONTROL-RECORD: 1a1d03d 2026-11-14 total=52 red=1 scope=trial:9e6aa7f57110 how=#550 helper B, checker seat 2's GAP on q50 (A11Y-15): 54ea2e1's tree (before the 44 taps) - TC-INV-08s Q50 TAP red at 320x568 (51 missed points: swatches 42x35 on a 39 row pitch, none extended), the only red; this tree (trial:c0c41a296d2b, 1a1d03d on c792c86) is 52 pass 0 fail
// CONTROL-RECORD: 68451db 2026-11-14 total=53 red=1 scope=trial:945eacc1a537 how=#550 helper test-system A, checker seat 2 on q50 (A11Y-15): 68451db's tree (before the Look close button's ct-hit44 and z-index, built as x0) - TC-INV-08s Q50 CLOSE TAP red at 320x568 (4 miss: LT, LB, B and RB land on the unlabelled content div under the compact header; RT on the backdrop, which closes the sheet), the only red; this tree (trial:698d15f0c763, the fix on 68451db) is 53 pass 0 fail, card 558 in 558 inside its 560 box, board 268
// CONTROL-RECORD: 6e02e303 2026-11-20 total=6 red=2 scope=trial:a715499cb5a6 how=batch 13 red repair B3, TC-INV-08t re-pinned for the three row card (df0a8230) and Q25 FB-05: the head with the games box overflow-y hidden (built as 159k1) - 'the games box ... a finger can scroll it' red (overflow-y hidden) and 'its last control' red (the last card 700..822 of 761 COVERED, unreachable); run on the t page only (a copy of this gate filtered to id t). Second break, the box fitted 150px past the page (trial:506c8c5f87cf, 159k2): 'nothing scrolls but the games box' red (root 892 in 761) and 'the games box ends on the page' red (436..822 against the tab bar at 705). The OLD pins on df0a8230 (trial:64d5c943986e) read 2 red (glist-box 386 in 279; the last card not found, its text no longer leads with WON); on b5992127 (trial:28f54e11d989, before the card) the re-pinned lines are 6 of 6 green; on the head (trial:0075dfcc49e3) the whole gate is 54 pass 0 fail
// CONTROL-RECORD: b99f9465 2026-12-08 total=54 red=2 scope=trial:54fc882c8dda how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the tree before the gate's last change (bc7f285c's chess.jsx): the Review games list scrolls in a box of its own - red: TC-INV-08t; run against the trial bundle with CT_SRC that tree's chess.jsx
const L=require('../lib');const H=require('../drive/home'),R=require('../drive/review'),P=require('../drive/play'),M=require('../drive/menu'),Z=require('../drive/puzzles');
const PAGES=[
  ['p','Play setup vs the computer',b=>P.states.setup(b),/Play as/i,   /* #550 q44: the opponents moved to their own screen (v); the sheet's computer-only row is Play as */
  /^▶?\s*Start game/i],
  ['q','Play setup online',b=>P.states['setup-online'](b),/You'll create a game/i,   /* #550 q44: the day limits are in the one Time dropdown; the online note is the online-only text */
  /^▶?\s*(Start game|Continue)/i],
  ['r','Review More sheet',b=>R.states['more-sheet'](b),/Copy this game|Copied/,/^New game$/],
  ['s','Look and feel',b=>M.states['menu-look'](b),/Board colou?rs/i,/^Style /],   /* HM29 (batch 18, B57): the two last rows stand side by side, each by its first word or two; it was 'Style · fonts, icons, finish' */
  ['t','Review games list',b=>R.states['list-stored'](b),/Your games/,null],
  ['u','Discover',b=>H.states.discover(b),/What do you want to learn/,/^\W*Read chess notation/],   // batch 18 HM10: the notation tile is the last thing on the page (it was Tactics); LS31: First steps stands beside it in that last row, and it is still the last
  // #550 helper B, Kunal's q44: the computer's opponents and Strength on their own screen, opened by the Computer tile
  ['v','Choose your opponent',async b=>{await P.states.setup(b);await P.tapBtn(b,/^Computer$/,500);},/Choose your opponent/,/^▶?\s*Start game/]];
// A scroller counts only where the player can touch it: the centre of its on-screen part must hit-test into it. A page under an open sheet's
// backdrop is not the page being looked at (found at 320x568: the Review board's rev-compact, 115 in 102, behind the More sheet's backdrop).
const scrollers=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();if(!(r.width>0&&r.height>0))return false;
  {const x0=Math.max(0,r.left),x1=Math.min(innerWidth,r.right),y0=Math.max(0,r.top),y1=Math.min(innerHeight,r.bottom);if(x1<=x0||y1<=y0)return false;
   const h=document.elementFromPoint((x0+x1)/2,(y0+y1)/2);if(!h||!(h===e||e.contains(h)))return false;}
  return (e.id==='root'||/auto|scroll/.test(getComputedStyle(e).overflowY))&&e.scrollHeight>e.clientHeight+1;}).map(e=>({who:e.id||e.getAttribute('data-ct')||String(e.className||e.tagName).slice(0,20),sh:e.scrollHeight,ch:e.clientHeight})));
L.run(async()=>{
  // #550 helper B (seat 1's check at 320x568): the pages FITTED at 320x568 are asserted there too - the Review More sheet (r), and since Kunal's
  // q44 Play setup both ways (p, q) and its 'Choose your opponent' screen (v). The Review list (q45) and Look and feel (q50) come next.
  const RUNS=[...PAGES.map(p=>[p,'kunal761','kunal761']),...PAGES.filter(p=>/^[pqrsv]$/.test(p[0])).map(p=>[p,'se','320x568'])];   /* #550 q50: Look and feel (s) fits 320x568 too */   // #550 q44: Play setup both ways and its opponent screen fit 320x568 too
  for(const [[id,nm,go,wre,last],geo,gn] of RUNS){const tag='TC-INV-08'+id+' '+nm+' '+gn;
    const b=await L.launch(L.geoOpts({geo,dev:false,name:'fit159-'+id,store:{ct_pool:'3'}}));await b.open();let ok=true;
    try{await go(b);await b.settle(1200);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,140));}
    const up=await b.page.evaluate((src)=>new RegExp(src,'i').test(document.body.innerText||''),wre.source);
    L.say(ok&&up,tag+' DENOMINATOR the page is up (its words are on screen)',{ok,up});
    const sc=await scrollers(b);
    // TC-INV-08t [batch 13 red repair, B3]: the Review games list's own box is the ONE scroller this page may have. Since df0a8230 (the three
    // row game card, jobs/review-depth-per-game-on-the-new-game-card-2026-11-15, his round-6 card) and Q25 FB-05 (jobs/review-list-the-search-
    // box-on-the-your-games-line-and-the-final-layout-2026-11-18: "3 or 4 game cards show without scrolling; 3 and a half in B", the list
    // "running down to the tab bar"), three stored cards are 386px of list in a box that ends at the tab bar, so the games box scrolls BY
    // DESIGN. Every other scroller, #root first, is still asserted not to; the box itself is asserted to end on the page (above the tab bar),
    // and the last card is asserted reachable by scrolling THAT box (overflow-y auto, so a finger can) and to answer a tap where it lands.
    // #553 B1 RE-PIN [jobs/the-review-list-scrolls-the-whole-page-or-the-list-under-a-fixed-top-decided-on-the-desk-with-pictures-first-2026-11-22]:
    // Kunal picked 'whole-page' on Desk card 69 (4:08pm EST Mon 23 Nov 2026), setting the no page scroll rule aside FOR THIS SCREEN ONLY. So on
    // the Review games list (t) the ONE scroller it may have is now the page itself (#root), and the games box may not scroll; every other page
    // here keeps the rule unchanged.
    const own=id==='t'?sc.filter(x=>x.who==='root'):[],rest=sc.filter(x=>!own.includes(x));
    L.say(up&&rest.length===0,tag+' nothing scrolls'+(id==='t'?' but the page itself, as one (card 69; '+(own.map(x=>x.sh+' in '+x.ch).join('')||'it does not overflow')+')':'')+' ('+(rest.map(x=>x.who+' '+x.sh+' in '+x.ch).join(', ')||'no '+(id==='t'?'other ':'')+'scroller overflows')+')',sc);
    if(id==='t'){const gb=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="glist-box"]');if(!e)return null;const r=e.getBoundingClientRect();const tb=document.querySelector('[data-ct="tabbar"]');
        const tab=tb&&tb.getBoundingClientRect().height>0?tb.getBoundingClientRect().top:innerHeight;return {t:+r.top.toFixed(1),b:+r.bottom.toFixed(1),tab:+tab.toFixed(1),oy:getComputedStyle(e).overflowY,sh:e.scrollHeight,ch:e.clientHeight};});
      L.say(up&&!!gb&&gb.t<gb.tab-0.5&&gb.oy==='visible'&&gb.sh<=gb.ch+1,tag+' the games box starts on the page, above the tab bar, and is no scroller of its own - the page carries it (card 69; '+(gb?gb.t+'..'+gb.b+' against the tab bar at '+gb.tab+', overflow-y '+gb.oy+', '+gb.sh+' in '+gb.ch:'no games box')+')',gb);}
    const lc=await b.page.evaluate(async(src)=>{const vh=innerHeight;const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};
      let e=null;if(src){const re=new RegExp(src);e=[...document.querySelectorAll('button')].filter(vis).filter(x=>re.test((x.innerText||'').trim().replace(/\n/g,' '))).pop()||null;}
      else{/* a game card found by what it says, its result word (WON, LOST, DRAW) on a line of its own or leading - the old one-row card led with
          it, the three row card (df0a8230) paints the names first - the deepest such control, so the list box holding them is not one */
        const re=/(^|\n)\s*(WON|LOST|DRAW)\b/;const cards=[...document.querySelectorAll('button,div[role="button"]')].filter(vis).filter(x=>re.test((x.innerText||'').trim()));
        e=cards.filter(x=>!cards.some(y=>y!==x&&x.contains(y))).pop()||null;
        /* reachable, not merely laid out: scroll the nearest ancestor a finger can scroll (overflow-y auto/scroll) to its end, then re-read */
        let a=e&&e.parentElement;while(a&&a!==document.body){if(/auto|scroll/.test(getComputedStyle(a).overflowY)&&a.scrollHeight>a.clientHeight+1){a.scrollTop=a.scrollHeight;break;}a=a.parentElement;}
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));}
      if(!e)return null;const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,Math.min(vh-1,r.top+r.height/2));
      return {w:(e.innerText||'').trim().slice(0,24).replace(/\n/g,' '),top:+r.top.toFixed(1),bot:+r.bottom.toFixed(1),vh,hit:!!h&&(h===e||e.contains(h))};},last?last.source:null);
    L.say(up&&!!lc&&lc.bot<=lc.vh+0.5&&lc.hit,tag+' its last control is on screen and answers a tap ('+(lc?'"'+lc.w+'" '+lc.top+'..'+lc.bot+' of '+lc.vh+(lc.hit?'':' COVERED'):'not found')+')',lc);
    // (3) TC-INV-08s Q50 [#550 helper B; Kunal's q50 answer]: at 320x568 ONLY, the twelve swatches, the four carved sets and the four piece chips lose their names and sit
    //     side by side in rows of six, and the intro line goes; the preview board keeps its size, min(vw-52, 290). At 375x761 every word stays:
    //     the intro line and all twenty chip names are painted. Each chip keeps its name as its title either way.
    if(id==='s'){const q=await b.page.evaluate(()=>{const o=document.querySelector('[data-ct="look"]');if(!o)return null;const txt=o.innerText||'';
        const cols=[...document.querySelectorAll('[data-ct="look-colours"] > button')],pcs=[...document.querySelectorAll('[data-ct="look-pieces"] > button')],sts=[...document.querySelectorAll('[data-ct="look-sets"] > button')];   /* LY41, batch 18: Merida left, so four styles; HM29, batch 18 B57: the four carved sets stand in a row of their own */
        const row1=(list)=>{if(!list.length)return 0;const t0=list[0].getBoundingClientRect().top;return list.filter(e=>Math.abs(e.getBoundingClientRect().top-t0)<2).length;};
        const NAMES=[...cols.map(e=>(e.getAttribute('title')||'').trim()).filter(Boolean),'Classic','Chessnut','Spatial','Symbol'];
        const named=(list)=>list.filter(e=>{const t=(e.innerText||'');return NAMES.some(n=>t.includes(n));}).length;   /* a chip's name PAINTED, read by the words (colour titles predate q50; the piece names are the app's five) - not by a hook the q50 build added; Symbol's chip paints a bare ♞ glyph either way */const bd=document.querySelector('[data-ct="look-board"]');
        return {intro:/Every screen uses what you pick here/.test(txt),cols:cols.length,pcs:pcs.length,colRow:row1(cols),pcRow:row1(pcs),colNamed:named(cols),pcNamed:named(pcs),sets:sts.length,setRow:row1(sts),setNamed:sts.filter(e=>(e.innerText||'').includes((e.getAttribute('title')||'?').trim())).length,
          titled:[...cols,...pcs,...sts].filter(e=>(e.getAttribute('title')||'').length>0).length,board:bd?Math.round(bd.getBoundingClientRect().width):null,vw:innerWidth};});
      const pbWant=Math.min(b.geo.w-52,290);
      if(L.geoIs(geo,320,568))L.say(!!q&&!q.intro&&q.cols===12&&q.pcs===4&&q.sets===4&&q.colRow===6&&q.pcRow===4&&q.setRow===4&&q.colNamed===0&&q.pcNamed===0&&q.setNamed===0&&q.titled===20&&Math.abs(q.board-pbWant)<=1,
        tag+' Q50 the chips are name-less, the colors in rows of six, the styles and the carved sets in rows of four (first rows '+(q&&q.colRow)+', '+(q&&q.pcRow)+' and '+(q&&q.setRow)+', '+(q&&q.colNamed)+'+'+(q&&q.pcNamed)+'+'+(q&&q.setNamed)+' painted names, '+(q&&q.titled)+' titles), the intro line is gone ('+(q&&q.intro)+') and the preview board keeps its size ('+(q&&q.board)+' for '+pbWant+')',q);
      // (4) TC-INV-08s Q50 TAP [#550 helper B; checker seat 2's GAP on q50, A11Y-15]: at 320x568 every chip takes a 44 tap that is its own - a
      //     finger anywhere in the 44x44 square on the chip's centre (nine points, 21px out) lands on that chip and not on a neighbour or nothing.
      //     Measured by hit-testing, so it reads the tap area however it is made (the box itself or a ::after). The tip had 42x35 swatches on a
      //     39 row pitch and 42x41 piece chips, none extended.
      if(L.geoIs(geo,320,568)){const t=await b.page.evaluate(()=>{const ch=[...document.querySelectorAll('[data-ct="look-sets"] > button, [data-ct="look-colours"] > button, [data-ct="look-pieces"] > button')];
          const bad=[];for(const c of ch){const r=c.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
            for(const dx of [-21,0,21])for(const dy of [-21,0,21]){const h=document.elementFromPoint(cx+dx,cy+dy);if(!h||!(h===c||c.contains(h))){bad.push((c.getAttribute('title')||'?')+' '+(dx<0?'L':dx>0?'R':'')+(dy<0?'T':dy>0?'B':'')+(dx||dy?'':'C')+'->'+(h?(h.getAttribute('title')||h.getAttribute('data-ct')||h.tagName):'none'));break;}}}
          const r0=ch[0]?ch[0].getBoundingClientRect():null;return {n:ch.length,bad,chip:r0?Math.round(r0.width)+'x'+Math.round(r0.height):null};});
        L.say(t.n===20&&t.bad.length===0,tag+' Q50 TAP every one of the 20 chips takes a 44 tap of its own ('+t.n+' chips, a swatch '+t.chip+'; '+(t.bad.length?t.bad.length+' miss: '+t.bad.slice(0,4).join(', '):'no miss')+')',t);
        // (5) TC-INV-08s Q50 CLOSE TAP [#550 helper test-system A; checker seat 2 on q50, A11Y-15]: the sheet's close button takes the whole 44x44
        //     square on its centre, the same nine points 21px out. Found by what it is (the Close label in the Look sheet), and the square is drawn
        //     from the centre, not from the box's own rect. On 68451db the box was 44x44 at 258,4 and only its top 36px answered: y 44..48 hit the
        //     content under the compact header, which comes later in the page and painted over it. One point is not the button's to own: the top
        //     right one sits outside the card's 18px rounded corner, which clips the card's children, so it lands on the sheet's own backdrop. That
        //     backdrop's click closes the sheet too, so a hit on the backdrop itself (and only on it) counts as a close and is named in the line.
        const x=await b.page.evaluate(()=>{const c=[...document.querySelectorAll('[data-ct="look"] button[aria-label="Close"]')].filter(e=>e.getBoundingClientRect().width>0)[0];
          if(!c)return {found:false,bad:[]};const r=c.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;const bad=[],backdrop=[];const ov=document.querySelector('[data-ct="look"]');
          for(const dx of [-21,0,21])for(const dy of [-21,0,21]){const h=document.elementFromPoint(cx+dx,cy+dy);if(h&&h===ov){backdrop.push((dx<0?'L':dx>0?'R':'')+(dy<0?'T':dy>0?'B':'')+(dx||dy?'':'C'));continue;}if(!h||!(h===c||c.contains(h)))bad.push((dx<0?'L':dx>0?'R':'')+(dy<0?'T':dy>0?'B':'')+(dx||dy?'':'C')+'->'+(h?(h.getAttribute('aria-label')||h.getAttribute('data-ct')||h.tagName):'none'));}
          return {found:true,text:(c.innerText||'').trim(),box:Math.round(r.width)+'x'+Math.round(r.height)+' at '+Math.round(r.left)+','+Math.round(r.top),square:(cx-22).toFixed(1)+'..'+(cx+22).toFixed(1)+' x '+(cy-22).toFixed(1)+'..'+(cy+22).toFixed(1),bad,backdrop,card:(()=>{const k=c.closest('.scroll');return k?{box:Math.round(k.getBoundingClientRect().height),content:k.scrollHeight,client:k.clientHeight}:null;})()};});
        L.say(x.found&&x.bad.length===0,tag+' Q50 CLOSE TAP the close button takes the whole 44x44 square on its centre ('+(x.found?'"'+x.text+'" box '+x.box+', square '+x.square+'; '+(x.bad.length?x.bad.length+' miss: '+x.bad.join(', '):'no miss')+(x.backdrop.length?', '+x.backdrop.join(' ')+' on the backdrop, which closes the sheet':''):'not found')+')',x);}
      else L.say(!!q&&q.intro&&q.cols===12&&q.pcs===4&&q.sets===4&&q.colNamed===12&&q.pcNamed===4&&q.setNamed===4&&Math.abs(q.board-pbWant)<=1,
        tag+' Q50 every word stays on a taller phone: the intro line ('+(q&&q.intro)+') and all '+(q?q.colNamed+q.pcNamed+q.setNamed:0)+' of 20 chip names are painted, and the preview board is '+(q&&q.board)+' for '+pbWant,q);}
    L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  for(const [nm,go,code] of [['Game Review summary',b=>R.states.summary(b),'AUD-R07'],['Puzzles roadmap',b=>Z.states.roadmap(b),'AUD-L16']]){
    const b=await L.launch({geo:'kunal761',dev:false,name:'fit159-m',store:{ct_pool:'3'}});await b.open();try{await go(b);await b.settle(1200);}catch(e){}
    const sc=await scrollers(b);L.note('MEASURED, NOT ASSERTED ('+code+', waits on Kunal): '+nm+' at kunal761 - '+(sc.map(x=>x.who+' '+x.sh+' in '+x.ch).join(', ')||'nothing scrolls'));await b.close();}
},'159-pages-fit-one-screen');
