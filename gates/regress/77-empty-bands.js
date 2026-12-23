'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it is report-only over band heights.
// gates/regress/77-empty-bands.js - REPORT-ONLY. THE EMPTY-BAND MEASUREMENT, TC-S04 / TC-S05 / TC-S06, US-INV-06.
//
// WHY THIS EXISTS [#545, item (25) of directOpening_2026_10_29_batch5;
// jobs/empty-band-cases-and-clause-at-375x761-report-only-first-2026-10-12]. Kunal adopted one rule on 11 Oct 2026
// (Decision Desk card empty-space-limit-per-screen-2026-10-10, "Yes, adopt the 60px rule"): on a screen that does not
// scroll, no empty vertical band is over 60px, certified at 375x761 with the real insets (51 top, 31 bottom; the top
// 51px status area does not count); other heights are reported, not asserted. Until this file nothing could measure a
// band at that height, so no screen fix queued for the rule could show it had met it.
//
// REPORT-ONLY. THIS GATE ASSERTS NO BAND. It asserts only that each state was REACHED and MEASURED (a measurement over
// an empty page is reported, never credited), so it cannot go silent. Every band is printed with L.note, which is the
// suite's own reported-not-asserted mechanism (gates/regress/26-invariants.js prints invariant 3 that way).
//
// PROMOTION RULE. A state moves from report-only to asserted (largest band at most 60px at 375x761 with real insets)
// in the SAME COMMIT as the fix that brings it to 60px or under, or on a re-measure that finds it already there.
// Owners today: the Review move screen - jobs/eval-graph-into-the-band; Puzzles right after a solve -
// jobs/puzzle-screen-celebration-overlaps-and-dead-space-2026-09-24; Discover - its own Desk card (owed to Kunal, a
// taste call) and then its own build (answered 'tiles', promoted at #549); the drill - jobs/board-jumps-on-drill-verdict and then
// jobs/drill-empty-bands-at-375x761-once-the-float-has-landed-2026-10-12 (the drill states are NOT driven here yet).
// The Puzzles rankup state has no owner job and stays report-only.
//
// THE INK DEFINITION, in words (the job's inkDefinition, verbatim in substance). A vertical point of the viewport is
// INK if any of these covers it: (1) the glyph box of any non-empty text node that is visible (not display none, not
// visibility hidden, not opacity 0.05 or less, on the element or any ancestor) and is not covered at its own centre by
// another element; (2) the box of any replaced or form element (img, svg, canvas, video, input, textarea, select, hr)
// that is visible and not covered; (3) the box of any element that is an opaque surface (background alpha over 0.99
// and a colour different from the one painted behind it), or has a visible border, or has a box shadow, provided its
// height is not more than 90 percent of the viewport height and it is not covered. An EMPTY BAND is a maximal run of
// vertical points with no ink; bands under 8pt are ignored; the empty total is the sum of the remaining bands and the
// largest band is the longest. INK below is the job's methodScriptInk, pasted UNCHANGED.
//
// THE TOP 51px, AND EXACTLY HOW. The pasted function scans from y 0 and has no clip at 51. The exclusion is applied
// AFTER it, to its output, at the 375x761 column only: every band is cut to start no higher than y 51 and is then
// dropped if it is under 8px. That is exact rather than approximate, because cutting can only SHORTEN a band, so a
// band the function already dropped for being under 8px can never come back above it. Both readings print, the raw
// one first, so the card's numbers (taken with no exclusion) can be compared like for like. The 730 and 812 columns
// carry no insets at all, so nothing is excluded there; they are REPORTED, never asserted.
//
// THE 375x761 COLUMN applies BOTH halves of the real insets, as the card's readings were taken: lib's kunal761 geometry
// (ct_safe 51,31) plus Chromium's Emulation.setSafeAreaInsetsOverride top 51 bottom 31, so CSS env(safe-area-inset-*)
// reads 51 and 31 rather than 0.
// CONTROL-RECORD: 6e02e303 2026-11-20 total=6 red=2 scope=trial:cc8f247ec3db how=batch 13 red repair B3, the row buttons' faces read as ink (FACES, after INK): the head with ROW_BTN_BG made transparent (the face not drawn) - TC-S07 drill mistakes asked @375x761 real PROMOTED red (60.7 @613.3-674) and PAINTED red (63 @611-674); run on that one state at 375x761 real (a copy of this gate holding the captured card and that state alone); on the head (trial:0075dfcc49e3) 52 @622-674 green and on c58695d5 (trial:8cd98b615beb) 52 @622-674 green, INK alone 60.7 on the head
// CONTROL-RECORD: 752b6d3 2026-10-29 total=61 red=6 scope=trial:dfd2bce100c5 how=the Home tile relabelled "Discovery" so home discover cannot be reached; the REACHED and MEASURED pair reddens at all three columns [#545 item (25)]
// CONTROL-RECORD: 8f55589 2026-11-06 total=93 red=1 scope=trial:14ea26b79b33 how=the #549 base bundle (rows read against the viewport less 56, icons at 0.52 of the row); restricted to home discover, the PROMOTED line reds at 375x761 real reading 89 @379.2-468.2; a row-fix-reverted bundle 05984d62dcd7 reds it at 68 [#549 item (18)]
// CONTROL-RECORD: 3620b52 2026-11-06 total=124 red=34 scope=trial:092470ec1943 how=mistake capture disabled (if(0)caps.push) and both pz-top marginTop 90: FAIL TC-S07 PHASE 1 mistakes x2, every drill-mistakes REACHED and MEASURED at all three columns (24), the four drill-brilliant PROMOTED lines (98.5/94.5 @51) and the four promoted puzzles states; the trial 96d043bdf18f reads 128 pass 0 fail [#549 item (21)]
// CONTROL-RECORD: b40b9d3 2026-11-12 total=127 red=13 scope=trial:9bceb4fee152 how=#550 round 5, Hint re-key: the drills' Hint button does nothing - the twelve TC-S07 drill-hint lines red (hint tapped and no hint line), plus TC-S04 moves-last 63px; on 764a0b1dc097 128/1 (TC-S04 alone)
// CONTROL-RECORD: 160af61 2026-11-12 total=135 red=6 scope=full:c5269256d63e how=#550 the wrong move is now chosen LEGAL (wrongFor): the round-7 suite's run of the old fixed a7a6 on this same card (Black in check after Bd7+) - the drill mistakes wrong state not entered at 375x761, 375x730 and 375x812 (6 red, gates/logs 550-77-empty-bands.log of the bg-r7 clone); on t142 4e6cd77c 129/0 with e8d8 played
// CONTROL-RECORD: e324617 2026-11-14 total=45 red=16 scope=subset:d4bfaeecdb76 how=#550 helper lessons, the PAINTED reading's control: the drill row pushed 70px down (marginTop:70 on data-ct=drill-row; the board fit shrinks the board and the gap opens above the row) - the eight drill states at 375x761 real only (the gate's own code with STATES filtered to the drills and COLS to the real column, scratchpad lh/p77.js): PAINTED red x8 (68 @525-593) and PROMOTED red x8 (76.8); the full gate on c638b795f1ee 161/0
const L=require('../lib');
const HM=require('../drive/home');
const PZ=require('../drive/puzzles');
const R=require('../drive/review');
// ONE ANALYSIS OF THE REFERENCE GAME [#555 B2, jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18, part 2]: each review
// state imports and analyses the Opera Game in its own launch; this gate reads the screens' layout, not the analysis, so it takes drive/review's
// shared analysis (the app's own cache path, the one a player takes on reopening a game). Every state and every assertion is unchanged.
R.shareAnalysis();

const INK=()=>{
  const vh=innerHeight, vw=innerWidth, iv=[];
  const add=(t,b)=>{t=Math.max(0,t);b=Math.min(vh,b);if(b-t>0.01)iv.push([t,b]);};
  const vis=(el)=>{const st=getComputedStyle(el);if(st.display==='none'||st.visibility==='hidden'||parseFloat(st.opacity)<=0.05)return false;
    // any ancestor display none / hidden / opacity
    for(let p=el.parentElement;p;p=p.parentElement){const s=getComputedStyle(p);if(s.display==='none'||s.visibility==='hidden'||parseFloat(s.opacity)<=0.05)return false;}
    return true;};
  const occluded=(el,r)=>{const x=Math.min(vw-1,Math.max(0,r.left+r.width/2)),y=Math.min(vh-1,Math.max(0,r.top+r.height/2));const top=document.elementFromPoint(x,y);return !(top&&(top===el||el.contains(top)||top.contains(el)));};
  // (1) text
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=tw.nextNode())){const t=(n.textContent||'').replace(/\s+/g,'');if(!t)continue;const el=n.parentElement;if(!el||!vis(el))continue;
    if(['SCRIPT','STYLE','NOSCRIPT'].includes(el.tagName))continue;
    const rg=document.createRange();rg.selectNodeContents(n);const r=rg.getBoundingClientRect();if(r.width<1||r.height<1)continue;if(r.bottom<0||r.top>vh)continue;
    if(occluded(el,r))continue;add(r.top,r.bottom);}
  // (2) replaced
  for(const el of document.querySelectorAll('img,svg,canvas,video,input,textarea,select,hr')){if(!vis(el))continue;const r=el.getBoundingClientRect();if(r.width<1||r.height<1)continue;if(occluded(el,r))continue;add(r.top,r.bottom);}
  // (3) surfaces
  const alpha=(c)=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return 0;const p=m[1].split(',').map(s=>parseFloat(s));return p.length>=4?p[3]:1;};
  const paintedBg=(el)=>{for(let p=el.parentElement;p;p=p.parentElement){const c=getComputedStyle(p).backgroundColor;if(alpha(c)>0.99)return c;}return 'rgb(255, 255, 255)';};
  for(const el of document.body.querySelectorAll('*')){if(!vis(el))continue;const r=el.getBoundingClientRect();if(r.width<1||r.height<1)continue;if(r.bottom<0||r.top>vh)continue;if(r.height>0.9*vh)continue;
    const st=getComputedStyle(el);let surf=false;
    if(alpha(st.backgroundColor)>0.99&&st.backgroundColor!==paintedBg(el))surf=true;
    const bw=parseFloat(st.borderTopWidth)+parseFloat(st.borderBottomWidth)+parseFloat(st.borderLeftWidth)+parseFloat(st.borderRightWidth);
    if(bw>0&&st.borderTopStyle!=='none'&&alpha(st.borderTopColor)>0.05)surf=true;
    if(st.boxShadow&&st.boxShadow!=='none')surf=true;
    if(!surf)continue;if(occluded(el,r))continue;add(r.top,r.bottom);}
  iv.sort((a,b)=>a[0]-b[0]);const m=[];for(const x of iv){if(m.length&&x[0]<=m[m.length-1][1]+0.0001)m[m.length-1][1]=Math.max(m[m.length-1][1],x[1]);else m.push([x[0],x[1]]);}
  const bands=[];let cur=0;for(const [a,b] of m){if(a>cur)bands.push([cur,a]);cur=Math.max(cur,b);}if(cur<vh)bands.push([cur,vh]);
  const real=bands.filter(([a,b])=>b-a>=8);const empty=real.reduce((s,[a,b])=>s+(b-a),0);
  let big=null;for(const [a,b] of real){if(!big||b-a>big[1]-big[0])big=[a,b];}
  return {vh,empty:+empty.toFixed(1),pct:+(100*empty/vh).toFixed(1),largest:big?+(big[1]-big[0]).toFixed(1):0,at:big?big[0].toFixed(1)+'-'+big[1].toFixed(1):'',bands:real.map(([a,b])=>[+a.toFixed(1),+b.toFixed(1),+(b-a).toFixed(1)])};
};

const COLS=[
  {n:'375x761 real', geo:'kunal761', real:true, cut:51},
  {n:'375x730',      geo:{w:375,h:730,safe:'',label:'375x730, no insets (reported column)'}, real:false, cut:0},
  {n:'375x812',      geo:{w:375,h:812,safe:'',label:'375x812, no insets (reported column)'}, real:false, cut:0},
];
// THE ROW BUTTONS' FACES [batch 13 red repair, B3]. INK above is pasted unchanged and counts a surface only at a fill over 0.99 alpha, a
// visible border or a shadow. Since 1cc57a16 (jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18, Kunal's
// questions/Q24 'A, icons only') every row button is an icon on ONE translucent face, ROW_BTN_BG rgba(255,255,255,.08), no border, no shadow -
// so INK sees only the icon's svg (586..613.7 on the drill row) where the old emoji's text box reached the row's foot (622), and the drills'
// band read 60.7 @613.3-674 against 52 @622-674 on c58695d5 while the PAINTED reading of the same screen says 52 @622-674 (the face is
// drawn: .08 white over the ground is 20 levels, over PAINT_TOL). A control drawn as a translucent face IS painted, so its face is ink: any
// visible, unoccluded BUTTON whose own background has alpha 0.05 or more (and under 90 percent of the viewport tall) adds its box. Applied
// AFTER INK to its bands, as the 51px cut is, so the pasted method stays byte-identical; it can only shorten a band.
const FACES=()=>{const vh=innerHeight,vw=innerWidth;const alpha=(c)=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return 0;const p=m[1].split(',').map(s=>parseFloat(s));return p.length>=4?p[3]:1;};
  const vis=(el)=>{for(let e=el;e&&e!==document.documentElement;e=e.parentElement){const st=getComputedStyle(e);if(st.display==='none'||st.visibility==='hidden'||parseFloat(st.opacity)<=0.05)return false;}return true;};
  const out=[];for(const el of document.querySelectorAll('button')){const r=el.getBoundingClientRect();if(r.width<1||r.height<1||r.bottom<0||r.top>vh||r.height>0.9*vh)continue;
    if(!(alpha(getComputedStyle(el).backgroundColor)>=0.05)||!vis(el))continue;
    const x=Math.min(vw-1,Math.max(0,r.left+r.width/2)),y=Math.min(vh-1,Math.max(0,r.top+r.height/2));const t=document.elementFromPoint(x,y);if(!(t&&(t===el||el.contains(t))))continue;
    out.push([r.top,r.bottom]);}return out;};
const withFaces=(bands,faces)=>{let bs=bands.map(x=>[x[0],x[1]]);for(const [a,z] of faces){const nx=[];for(const [p,q] of bs){if(z<=p||a>=q){nx.push([p,q]);continue;}if(a>p)nx.push([p,a]);if(z<q)nx.push([z,q]);}bs=nx;}
  return bs.filter(([p,q])=>q-p>=8).map(([p,q])=>[+p.toFixed(1),+q.toFixed(1),+(q-p).toFixed(1)]);};
// [case, label, driver state, store]. TC-S04 is the draft's nine states; TC-S05 is Discover; TC-S06 is the Review move
// screen in the card's three states (moves-ply10 mid-game, moves-ply0 move 0, analysis engine lines open). The ninth
// TC-S04 state moves-last and the extra moves-ply0 are named, as the job asks.
// #549 item (21), jobs/drill-empty-bands-at-375x761-once-the-float-has-landed-2026-10-12: THE DRILL CARDS ARE CAPTURED BY THE APP, never
// hand-written (the job's mustNotDo; #548 seeded three invented one-move cards here). PHASE 1 below reviews the Opera Game through the
// stored-account path twice, as gate 51 does: as BLACK the app captures 2 mistakes (e7b4 after 10.Nxb5, e6d7 after 15.Bxd7+), as WHITE
// it captures 1 brilliancy (c3b5, 10.Nxb5), measured on the #549 trial 96d043bdf18f at about 15s each. Each drill state then re-seeds
// ONE harvested card (gate 51's pattern (b): deterministic, nothing inherited from a previous card) - the FIRST captured one (e7b4 and
// c3b5 on that trial, neither side in check), and the wrong move is a single pawn push (a7a6 for Black, a2a3 for White).
const PGN77=`[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.09.01"]
[White "Jsmiller1112"]
[Black "DukeKarlCountIsouard99"]
[Result "1-0"]
[TimeControl "600"]

1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0`;
const ACCT77=(u,wr)=>({ct_acctask_swept:'1',ct_accts:['cc:'+u],ct_acctgames:{['cc:'+u]:[{src:'cc',acct:u,pgn:PGN77,white:'Jsmiller1112',black:'DukeKarlCountIsouard99',wr,tc:'blitz',date:Date.now()-86400000}]},ct_pool:'3',ct_bril_reset_v1:'1'});
const DRSEED={mistakes:null,brilliant:null};   // filled by PHASE 1 with the app's own capture
const DRCARD={mistakes:null,brilliant:null};
const WRONG={w:'a2a3',b:'a7a6'};
/* #550: the fixed a-pawn push is the wrong move only when it is LEGAL. With the drill taking Blunders and Mistakes only (item 20 / a37), the
   first captured mistakes card is now 15...Nxd7's position, where Black is in CHECK (Bd7+) and a7a6 is illegal - so nothing was played and the
   state was never entered (round 7, 77 red). The fixed push is kept when legal; otherwise the first legal move that is not the card's answer,
   read from the app's own move generator (gates/engine-extract.js), so the wrong state is entered on whatever card the app captures. */
const wrongFor=(card)=>{const fx=WRONG[card.fen.split(' ')[1]];try{const E=require('../engine-extract.js');const g=E.fromFEN(card.fen);
  const uci=(m)=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr);const all=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)all.push(...E.getMovesFrom(g,r,c).map(uci));
  if(all.includes(fx)&&fx!==card.uci)return fx;const o=all.find(u=>u!==card.uci);return o||fx;}catch(e){return fx;}};
// ASKED, WRONG (a legal non-solution move; the ✗ verdict must render), HINT (the 💡 button; the 💡 line must render), SOLVED (the
// captured uci played). The wrong and hint states assert they were entered, not merely driven (CLAUDE.md, "a gate that enters a state
// by the shortest route often enters the wrong one").
const DR=(k,path)=>async(b)=>{const card=DRCARD[k];if(!card)throw new Error('PHASE 1 captured no '+k+' card');
  await b.tile('Review');await b.settle(700);
  await b.tapText(k==='mistakes'?/find the move you missed/:/can you spot them again\?/,{wait:1800});
  await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});
  const leaf=(re)=>b.page.evaluate((src)=>{const re=new RegExp(src,'u');const t=document.querySelector('[data-ct="pz-top"]');if(!t)return '';
    const own=(e)=>[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.nodeValue).join('').trim();
    const c=[...t.querySelectorAll('div,span')].filter(e=>(typeof __ctLeaf==='function'?__ctLeaf(e):e.children.length===0)?re.test((e.innerText||'').trim()):re.test(own(e)));return c.length?(e=>(typeof __ctLeaf==='function'?__ctLeaf(e):e.children.length===0)?(e.innerText||'').trim():own(e))(c[c.length-1]):'';},re.source);
  /* #554 B3 (the lead's 77 red, 'drill brilliant solved' at all three columns): a verdict is read from the element whose OWN text carries it,
     not only from a leaf. Since fda24563 (n108) the solved box holds the 🎉 sentence as a bare text node beside the kind line's div
     (pz-kind-line), so pz-msg-text has an element child and no LEAF starts with 🎉 - the card was accepted and the verdict painted
     (probe on 7d138805ad83: "🎉 You gave up the knight for a pawn. If cxb5, Bxb5+ and you are winning." then "Sacrifice: ..."), and
     the leaf-only reader said it was not. The sentence stays a direct text node because gates 118 and 124 find it that way. */
  /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026]: the ✗ and 🎉 words are in the white bubble over the card (drive/puzzles said()); the hint is where it was */
  if(path==='wrong'){const w=wrongFor(card);await b.move(w.slice(0,2),w.slice(2,4),900);await b.settle(1100);
    if(!/^✗/.test(((await PZ.said(b))||{}).t||''))throw new Error('wrong move '+w+' played and no ✗ verdict rendered - the wrong-move state was not entered');}
  if(path==='hint'){const _hb=b.page.locator('button[aria-label="Hint"]:visible');if(await _hb.count())await _hb.first().click({timeout:4000});else await b.tapText(/^\u{1F4A1} Hint$/u);await b.page.waitForTimeout(900);   /* #550 item (66): the drills' Hint is an icon named by aria-label on phones; the text form stays for any wider screen */
    if(!(await leaf(/^\u{1F4A1}/u)))throw new Error('hint tapped and no 💡 line rendered - the hint state was not entered');}
  if(path==='solved'){await b.move(card.uci.slice(0,2),card.uci.slice(2,4),900);await b.settle(1500);
    if(!/^🎉/u.test(((await PZ.said(b))||{}).t||''))throw new Error('captured move '+card.uci+' played and no 🎉 verdict rendered - the solved state was not entered');}
};
// PROMOTED BY RE-MEASURE [#549 item (21)], per the promotion rule's "or on a re-measure that finds it already there": every drill state
// read at or under 60px at 375x761 real on the #549 trial 96d043bdf18f (the readings are in this item's CONTROL-RECORD and the job's
// outcome). Kept apart from PROMOTED77 and appended to it at run start.
const PROMOTED77D=['drill mistakes asked','drill mistakes wrong','drill mistakes hint','drill mistakes solved','drill brilliant asked','drill brilliant wrong','drill brilliant hint','drill brilliant solved'];
const STATES=[
  ['TC-S04 TC-S05','home discover',      HM.states['discover'],      {}],
  ['TC-S04','puzzles train',             PZ.states['train'],         {}],
  ['TC-S04','puzzles train-solved',      PZ.states['train-solved'],  {}],
  ['TC-S04','puzzles train-fail',        PZ.states['train-fail'],    {}],
  ['TC-S04','puzzles train-hint',        PZ.states['train-hint'],    {}],
  ['TC-S04','puzzles rankup',            PZ.states['rankup'],        {}],
  ['TC-S04 TC-S06','review moves-ply10', R.states['moves-ply10'],    R.SEED],
  ['TC-S04','review moves-last',         R.states['moves-last'],     R.SEED],
  ['TC-S04 TC-S06','review analysis',    R.states['analysis'],       R.SEED],
  ['TC-S06','review moves-ply0',         R.states['moves-ply0'],     R.SEED],
  // #548 item (146), jobs/drill-empty-bands-at-375x761-once-the-float-has-landed-2026-10-12: THE TWO DRILLS, now that the drill float
  // build (#547 item (80), e384760, the solved board no longer jumps) is on main. #549 item (21) adds the wrong-move and hint states the
  // job's acceptance B names, and captures the cards through the app (PHASE 1) instead of seeding invented ones.
  ['TC-S07','drill mistakes asked',    DR('mistakes','asked'), ()=>DRSEED.mistakes],
  ['TC-S07','drill mistakes wrong',    DR('mistakes','wrong'), ()=>DRSEED.mistakes],
  ['TC-S07','drill mistakes hint',     DR('mistakes','hint'), ()=>DRSEED.mistakes],
  ['TC-S07','drill mistakes solved',   DR('mistakes','solved'), ()=>DRSEED.mistakes],
  ['TC-S07','drill brilliant asked',   DR('brilliant','asked'), ()=>DRSEED.brilliant],
  ['TC-S07','drill brilliant wrong',   DR('brilliant','wrong'), ()=>DRSEED.brilliant],
  ['TC-S07','drill brilliant hint',    DR('brilliant','hint'), ()=>DRSEED.brilliant],
  ['TC-S07','drill brilliant solved',  DR('brilliant','solved'), ()=>DRSEED.brilliant],
];
// #549 item (18), jobs/bench-discover-is-57-per-cent-empty-2026-09-30: HOME DISCOVER PROMOTED in the same commit as its fix, per the rule
// above. On the #549 base (md5 14ea26b79b33) it read 89 @379.2-468.2 at 375x761 real; the fix (rows measured against the real tab bar,
// icon at 0.64 of the row) reads 52 @381.7-433.7. 375x730 (78) and 375x812 (119) stay reported, as the rule says.
const PROMOTED77=['home discover','puzzles train','puzzles train-solved','puzzles train-fail','puzzles train-hint','review moves-ply10','review moves-last','review analysis','review moves-ply0'];   // moves-ply0 PROMOTED at #554 (jobs/eval-graph-into-the-band, its whatIsLeft C): 37 at 375x761 real on #554's tree (71 at #550)
// PAINT_REPORT77: promoted states whose PAINTED reading is reported, not asserted - see the PAINTED READING note above PAINT. Empty means every promoted state is asserted on paint too.
const PAINT_REPORT77=[];
// THE PUZZLES FOOT, RE-KEYED TO HIS q15 ANSWER [#555 B2; docs/run-answers build__1796689671409-q15-answer, his words in chat about 7:49am EST
// Wed 9 Dec 2026: "For puzzles. The board can move Down. But the buttons should stay right under it. Like they are today."]. On the Puzzles
// screen the board and its five-button row move down together and the spare height goes above the board, under the goal card, with a band
// kept at the foot "about as his lesson layout keeps 70 points above its icons". His answer outranks this gate's 60px rule for that ONE
// band: in these four states at 375x761 real the band UNDER the button row (from the row's bottom down) may be up to FOOT77_MAX, and it must
// be there (at least FOOT77_MIN); the room above the board (goal card to board, read from the boxes) is there and at most 60, and the band that
// ends at the board's top is held by that line instead (INK also reads the translucent goal card's lower part as empty: 86.6 at train on
// trial 17732eb01ee8, of which 50 is the room); every other band keeps the 60 rule, box and painted readings alike; and the row sits right under the board
// (its top within 12px of the board's bottom). The old layout (all 122 of the spare under the row) is red on the foot line.
// RE-KEYED ONCE MORE TO THE ONE BOARD HEIGHT [#555 B2; jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his pick
// docs/run-answers build__1796689671409-q18-answer, 3:21pm EST Wed 9 Dec 2026: "Puzzles, the mistakes drill (this settles q18) ... the board and
// its button row move together, the buttons right under the board, the board at 226; the room goes above the board, the rest stays at the
// foot"]. The drill's eight states join the four Puzzles states (q18 is settled: the drill does the same). The room above the board is now
// the room that puts the board's top at 226 (within 1) - it is no longer capped at 60, and on the drill it is 92 at 375x761 real - and the
// foot under the row is the rest, at least FOOT77_MIN and at most FOOT77_MAX (108 on both at 375x761 real). The row stays right under the
// board and every other band keeps the 60 rule. The old layouts (Puzzles at 295, the drill at 144 with all its spare at the foot) are red on
// the 226 line; the drill's sixteen q18 reds were the 60 rule read on that foot.
const Q15_77=['puzzles train','puzzles train-solved','puzzles train-fail','puzzles train-hint'].concat(PROMOTED77D);const FOOT77_MIN=40,FOOT77_MAX=120,TOP77=226;
const PZGEO77=()=>{let g=null;for(const e of document.querySelectorAll('div'))if(/repeat\(8,/.test(e.style.gridTemplateColumns||'')){const q=e.getBoundingClientRect();if(!g||q.width>g.width)g=q;}
  const bt=document.querySelector('[data-ct="pz-bottom"]');const tp=document.querySelector('[data-ct="pz-top"]');const r=(q)=>q?{top:+q.top.toFixed(1),bottom:+q.bottom.toFixed(1)}:null;
  return {board:r(g),row:r(bt&&bt.getBoundingClientRect()),top:r(tp&&tp.getBoundingClientRect())};};
const ONLY77=(process.env.CT_G77_ONLY||'').split(',').filter(Boolean);   // CT_G77_ONLY=<comma list of state labels>: a probe, never the whole gate
// THE PAINTED READING [#550 helper lessons, jobs/drills-leave-a-141px-empty-band-at-375x761-while-gate-77-reads-50-2026-11-14].
// INK above is a reading of BOXES: a text node's glyph box, a replaced element's box, a surface's box. A box is not paint, and on the
// drills it read 50.2 where a pixel scan of the same screen reads 141 (CLAUDE.md: "a crop is a reading, not a measurement", and
// "a container is not its contents"). PAINT reads the screenshot itself: a pixel row is EMPTY when every pixel in it is within TOL of
// every other (no ink, no edge, no surface boundary) AND its colour is the app ground's - the commonest colour among uniform rows - so
// a flat bar of a colour of its own (the tab bar's safe-area padding) is a surface, not empty space. Bands under 8px are dropped and the
// 375x761 column cuts the top 51px, exactly as for INK. The colour test is derived from the screen, never hard-coded (#397's polarity rule).
// WHAT THE 141 WAS. The checker's 141px band (576-716 on both drills) did not come from the screen this gate measures: its probe
// launched kunal761 WITHOUT Chromium's Emulation.setSafeAreaInsetsOverride, so env(safe-area-inset-*) read 0 - the stack started 51px
// higher and the tab bar sat 31px lower than on his phone, and the two offsets landed in one band. Its own scanner, re-run on trial
// beeca0a9f010 with the override this gate applies, reads 59 @627-685 (41 once solved); this PAINT reads 47 @627-674 and INK 52
// @622-674. So TC-S07 was right at 375x761 real, and the drills need no layout change for the 60px rule. The painted reading stays as a
// second instrument the box reading cannot vouch for. KNOW ITS LIMIT: the tab bar's bottom safe-area padding (721-761, 40px) is painted
// within 12 of the ground, so PAINT counts it as empty; INK counts the bar's box as ink. It is under 60, and it is reported.
const PAINT_TOL=8;
const PAINT=async(b)=>{const buf=await b.page.screenshot();
  return b.page.evaluate(async([src,tol])=>{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=src;});
    const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);
    const W=c.width,H=c.height,d=x.getImageData(0,0,W,H).data,k=H/innerHeight;const uni=[],col=[];
    for(let y=0;y<H;y++){let mn=[255,255,255],mx=[0,0,0];for(let xx=0;xx<W;xx++){const i=(y*W+xx)*4;for(let q=0;q<3;q++){if(d[i+q]<mn[q])mn[q]=d[i+q];if(d[i+q]>mx[q])mx[q]=d[i+q];}}
      uni.push(Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])<=tol);col.push([0,1,2].map(q=>(mn[q]+mx[q])>>1));}
    const tally=new Map();for(let y=0;y<H;y++)if(uni[y]){const key=col[y].map(v=>v>>3).join(',');tally.set(key,(tally.get(key)||0)+1);}
    let gk=null,gn=0;for(const [kk,n] of tally)if(n>gn){gk=kk;gn=n;}
    const ground=gk?gk.split(',').map(v=>(+v<<3)+4):null;
    const empty=(y)=>uni[y]&&ground&&col[y].every((v,q)=>Math.abs(v-ground[q])<=tol+4);
    const bands=[];let s=-1;for(let y=0;y<=H;y++){const e=y<H&&empty(y);if(e&&s<0)s=y;if(!e&&s>=0){bands.push([+(s/k).toFixed(1),+(y/k).toFixed(1)]);s=-1;}}
    return {vh:innerHeight,ground,uniformRows:uni.filter(Boolean).length,bands:bands.filter(([a,z])=>z-a>=8).map(([a,z])=>[a,z,+(z-a).toFixed(1)])};
  },['data:image/png;base64,'+buf.toString('base64'),PAINT_TOL]);};
const cutBands=(bands,top)=>bands.map(([a,b])=>[Math.max(a,top),b]).filter(([a,b])=>b-a>=8).map(([a,b])=>[+a.toFixed(1),+b.toFixed(1),+(b-a).toFixed(1)]);
const sum=(bands)=>+bands.reduce((s,x)=>s+x[2],0).toFixed(1);
const big=(bands)=>bands.reduce((m,x)=>(!m||x[2]>m[2])?x:m,null);
const fmt=(bands)=>bands.map(x=>x[2]+' @'+x[0]+'-'+x[1]).join(' ; ')||'none';

L.run(async()=>{
  const table=[];
  PROMOTED77.push(...PROMOTED77D);
  // PHASE 1 [#549 item (21)]: the app captures the drill cards. Its own two assertions, so an empty harvest is a RED and never a quiet
  // "no drill states" (CLAUDE.md, "before asserting a property of a collection, assert the collection is non-empty").
  for(const [k,u,wr,key] of [['mistakes','dukekarlcountisouard99','loss','ct_mymistakes'],['brilliant','jsmiller1112','win','ct_mybrilliancies']]){
    if(ONLY77.length&&!ONLY77.some(x=>x.indexOf('drill '+k)===0))continue;
    let got=[],err=null;const b=await L.launch({geo:L.geoKey({w:375,h:730,safe:''}),name:'eb-capture-'+k,store:ACCT77(u,wr)});
    try{await b.open();await b.tile('Review');await b.settle(700);
      await b.page.locator('[data-ct="game-row"]').first().click();
      await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});await b.settle(1200);
      got=await b.page.evaluate((key)=>JSON.parse(localStorage.getItem(key)||'[]'),key);}catch(e){err=String(e&&e.message||e).slice(0,160);}
    await b.close();
    const card=got.find(m=>m&&m.fen&&m.uci)||null;   // the FIRST captured card; if its side to move cannot make the pawn push the wrong state goes red and says so
    L.say(!err&&got.length>0,'TC-S07 PHASE 1 the app CAPTURED at least one '+k+' card by reviewing the Opera Game as '+(k==='mistakes'?'Black':'White')+' through the stored-account path ('+got.length+' in '+key+')',err?{err}:got.map(m=>({uci:m.uci,played:m.played,fen:m.fen})));
    L.say(!!card,'TC-S07 PHASE 1 a captured '+k+' card was chosen to drive the four drill states (the first captured)',card&&{uci:card.uci,fen:card.fen});
    if(card){DRCARD[k]=card;DRSEED[k]=k==='mistakes'?{ct_mymistakes:[card]}:{ct_mybrilliancies:[card],ct_bril_reset_v1:'1',ct_bril_lib:'0'};}   // batch 13 (jobs/brilliancy-library-and-motif-coverage-2026-09-23): since the famous-games shelf, the Your brilliant moves tile opens the library even for a store of one kind; this gate is about the DRILL, so its brilliant store seeds ct_bril_lib '0' and the tile starts the drill at once, as gate 72's stores have since #550 (gates 118 and 168 cover the library)
  }
  for(const [cs,label,drive,store] of STATES){
    if(ONLY77.length&&ONLY77.indexOf(label)<0)continue;
    const row={label,cs};
    for(const c of COLS){
      let m=null,err=null,ink=0,pm=null,pg=null;
      const b=await L.launch({geo:L.geoKey(c.geo),store:Object.assign({ct_pool:'3'},typeof store==='function'?(store()||{}):store),name:'eb-'+label.replace(/ /g,'-')+'-'+c.n.split(' ')[0]});
      try{
        if(c.real){const cdp=await b.ctx.newCDPSession(b.page);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:51,bottom:31,left:0,right:0}});}
        await b.open();
        await drive(b);
        await b.page.waitForTimeout(400);
        m=await b.page.evaluate(INK);{const f=await b.page.evaluate(FACES);const wb=withFaces(m.bands,f);m.inkOnly={largest:m.largest,at:m.at};m.bands=wb;const bb=big(wb);m.largest=bb?bb[2]:0;m.at=bb?bb[0].toFixed(1)+'-'+bb[1].toFixed(1):'';m.empty=sum(wb);}
        pm=await PAINT(b);
        if(Q15_77.indexOf(label)>=0)pg=await b.page.evaluate(PZGEO77);
        ink=await b.page.evaluate(()=>{let k=0;const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode()))if((n.textContent||'').trim())k++;return k;});
      }catch(e){err=String(e&&e.message||e).slice(0,160);}
      await b.close();
      // REACHED AND MEASURED, each its own line - the only two things this gate asserts.
      L.say(!err&&!!m, cs+' '+label+' @'+c.n+': the state was REACHED (its driver ran to the end without throwing)',err?{err}:undefined);
      L.say(!!m&&m.vh===(typeof c.geo==='object'?c.geo.h:L.GEOS[c.geo].h)&&ink>0, cs+' '+label+' @'+c.n+': the band scan MEASURED a painted page of the right height - a scan over nothing reports "no bands" and must not be believed',{vh:m&&m.vh,textNodes:ink});
      if(!m)continue;
      const raw=m.bands, cut=c.cut?cutBands(raw,c.cut):raw.map(x=>x.slice());
      const bg=big(cut);
      // PROMOTED [#547 items (87), (56)/(184)]: states measured at or under 60px at 375x761 real are now ASSERTED there, per the
      // promotion rule above. Measured on the #547 trial: train-solved 49 (was 89.4, item 87 centres the verdict card), review
      // moves-ply10 25.1, moves-last 42, analysis 11 (were 68.5/68.5/99, the graph moved into the band), puzzles train 46.6,
      // train-fail and train-hint 15.5 (already under). Rankup stays report-only; review moves-ply0 (71 at #550) was promoted at #554 at 37; Discover was promoted at #549 (see PROMOTED77).
      const q15=c.real&&Q15_77.indexOf(label)>=0;
      const isFoot=(x)=>!!(pg&&pg.row)&&x[0]>=pg.row.bottom-1;
      const isAbove=(x)=>!!(pg&&pg.board)&&Math.abs(x[1]-pg.board.top)<=2;   // the band that ends at the board's top: the room his answer puts there (it also takes in the goal card's unpainted lower part, which INK reads as empty)
      if(q15){const ft=cut.filter(isFoot),rest=cut.filter(x=>!isFoot(x)&&!isAbove(x));const bf=big(ft),br=big(rest);const gap=pg&&pg.board&&pg.top?+(pg.board.top-pg.top.bottom).toFixed(1):null;
        L.say(gap!=null&&gap>0&&!!pg.board&&Math.abs(pg.board.top-TOP77)<=1,cs+' '+label+' @'+c.n+': one height - the room above the board, between the goal card and the board, is there and puts the board at 226 (goal card ends '+(pg&&pg.top?pg.top.bottom:'?')+', board starts '+(pg&&pg.board?pg.board.top:'?')+': '+gap+')',pg);
        L.say(!!pg&&!!pg.board&&!!pg.row&&pg.row.top-pg.board.bottom>=0&&pg.row.top-pg.board.bottom<=12,cs+' '+label+' @'+c.n+': q15 the five-button row is right under the board ('+(pg&&pg.board&&pg.row?('board ends '+pg.board.bottom+', row starts '+pg.row.top):'not read')+')',pg);
        L.say(!!pg&&!!pg.row&&!!bf&&bf[2]>=FOOT77_MIN&&bf[2]<=FOOT77_MAX,cs+' '+label+' @'+c.n+': one height - the rest is a band at the foot, under the button row, of '+FOOT77_MIN+' to '+FOOT77_MAX+'px: '+(bf?bf[2]+' @'+bf[0]+'-'+bf[1]:'none'),{foot:bf,row:pg&&pg.row});
        L.say(!!pg&&!!pg.row&&(!br||br[2]<=60),cs+' '+label+' @'+c.n+': q15 every other band (not the foot, not the room above the board) is at most 60px: '+(br?br[2]+' @'+br[0]+'-'+br[1]:'none'),{largest:br,bands:rest});}
      else if(c.real&&PROMOTED77.indexOf(label)>=0)L.say(!!bg&&bg[2]<=60,cs+' '+label+' @'+c.n+': PROMOTED - the largest empty band is at most 60px (Kunal\'s rule, adopted 11 Oct): '+(bg?bg[2]+' @'+bg[0]+'-'+bg[1]:'none'),{largest:bg&&bg[2],at:bg&&(bg[0]+'-'+bg[1])});
      // THE PAINTED READING, asserted where the box reading is (PROMOTED states, 375x761 real) [#550 helper lessons]. Its own denominator
      // first: the scan found the app ground (a screen with no uniform row has no ground and would report no band at all).
      if(c.real&&PROMOTED77.indexOf(label)>=0){
        L.say(!!pm&&!!pm.ground&&pm.uniformRows>0,cs+' '+label+' @'+c.n+': PAINT DENOMINATOR the pixel scan found the app ground ('+(pm&&pm.ground)+', '+(pm&&pm.uniformRows)+' uniform rows)',pm&&{ground:pm.ground,uniformRows:pm.uniformRows});
        const pc0=pm?cutBands(pm.bands.map(x=>[x[0],x[1]]),c.cut):[];const pc=q15?pc0.filter(x=>!isFoot(x)&&!isAbove(x)):pc0;const pb=big(pc);   // q15: the foot band is held by the lines above
        if(PAINT_REPORT77.indexOf(label)>=0)L.note('    PAINT REPORT-ONLY '+cs+' '+label+' @'+c.n+': largest painted-empty band '+(pb?pb[2]+' @'+pb[0]+'-'+pb[1]:'none')+' ('+((pb?pb[2]:0)<=60?'within':'OVER')+' 60) - see PAINT_REPORT77');
        else L.say(!!pm&&(!pb||pb[2]<=60),cs+' '+label+' @'+c.n+': PAINTED - the largest band with nothing painted in it is at most 60px: '+(pb?pb[2]+' @'+pb[0]+'-'+pb[1]:'none')+' (the box reading above says '+(bg?bg[2]:'none')+')',{largest:pb&&pb[2],at:pb&&(pb[0]+'-'+pb[1]),bands:pc});
      }
      if(pm)L.note('    PAINT '+cs+' '+label+' @'+c.n+': painted-empty bands >= 8 '+(c.cut?'(top '+c.cut+'px cut) ':'')+fmt(c.cut?cutBands(pm.bands.map(x=>[x[0],x[1]]),c.cut):pm.bands));
      row[c.n]={largest:bg?bg[2]:0,at:bg?bg[0]+'-'+bg[1]:'',empty:sum(cut),rawLargest:m.largest,rawAt:m.at};
      L.note('    REPORT '+cs+' '+label+' @'+c.n+(c.cut?'  RAW from y 0: largest '+m.largest+' @'+m.at+', empty '+m.empty+'  |  TOP '+c.cut+'px EXCLUDED:':':')+
        ' largest '+(bg?bg[2]+' @'+bg[0]+'-'+bg[1]:'0')+', empty '+sum(cut)+', bands >= 8: '+fmt(cut)+(c.cut?'   (60px rule, not asserted: '+((bg?bg[2]:0)<=60?'within':'OVER')+')':'')+'   [INK alone, before the row buttons\' faces: largest '+(m.inkOnly?m.inkOnly.largest+' @'+m.inkOnly.at:'?')+']');
    }
    table.push(row);
  }
  L.note('    SUMMARY (largest band / total empty; 375x761 with the top 51px excluded; 730 and 812 reported, with 812 minus 730 for TC-S04):');
  for(const r of table){const a=r['375x761 real'],b=r['375x730'],c=r['375x812'];
    L.note('      '+r.label.padEnd(22)+' 761r '+(a?a.largest+' / '+a.empty:'-')+'   730 '+(b?b.largest+' / '+b.empty:'-')+'   812 '+(c?c.largest+' / '+c.empty:'-')+'   812-730 empty '+(b&&c?+(c.empty-b.empty).toFixed(1):'-'));}
  const over=table.filter(r=>r['375x761 real']&&r['375x761 real'].largest>60).map(r=>r.label);
  L.note('    OVER 60px at 375x761 real (REPORTED, not asserted): '+over.length+' of '+table.length+(over.length?' - '+over.join(', '):''));
},'77-empty-bands');
// CONTROL-RECORD: 2eda297 2026-11-13 total=129 red=4 scope=trial:bccde4af4e6d how=#550 lead: t181, the tree before the brilliant drill took the goal reserve - TC-S07 drill brilliant asked/wrong/hint/solved red at 375x761 real (86.2px band at 587.8-674); with the reserve on phones >=740 tall (t183 d3fde42f0182) 129/0, gate 72 357/0, gate 123 21/0
// CONTROL-RECORD: 14f5d9f3 2026-12-01 total=164 red=2 scope=trial:2718a3bff759 how=#554 n47 (the moves-ply0 promotion): pairs break 77-no-graph-at-move-0 (the Review band's graph not drawn at ply 0) - both promoted moves-ply0 lines at 375x761 real red (box and painted); main 939d00d3 is green on them too (37), so main is no control for this promotion
// CONTROL-RECORD: 4f01913f 2026-12-01 total=158 red=12 scope=trial:0a5f4c71325a how=#554 B3, the drill verdict read from the element's OWN text (leaf() above): the drills' solved sentence printed without its 🎉 (chess.jsx `const _m=_mb?(''+_mb):''`) - TC-S07 drill mistakes solved and drill brilliant solved red at all three columns (REACHED and MEASURED, 2 each x 3 x 2 = 12), every other state green; the same gate on the unmutated trial 7d138805ad83 reads 164 pass / 0 fail, where the leaf-only reader found 0 leaves starting with 🎉 (the lead's six reds)
// CONTROL-RECORD: 2b535f50 2026-12-03 total=164 red=2 scope=trial:47c224e35e5c how=#554 B2 q19 C, the f4cfdbf8 bundle itself, without the centring - TC-S04 moves-last @375x761 real PROMOTED and PAINTED red (74 @606-680); with the centring (2b535f50, trial db2e507cb0a4) 164/0, largest band 39
// CONTROL-RECORD: 83958aa1 2026-12-09 total=49 red=4 scope=trial:babc29398186 how=#555 B2 q15 re-key, CT_G77_ONLY=the four Puzzles states (train, train-solved, train-fail, train-hint): the tree before his answer (573258ee's chess.jsx) - the q15 foot line red at all four (110 @651-761, the spare all under the row), 45/4; the fix (trial 17732eb01ee8) 49/0. Pairs: run-pairs --job ...--555-q15 CHECKED at 6e4b73e2 (real 16/16, room-goes-under-the-row and row-leaves-the-board CAUGHT 4 each)
// CONTROL-RECORD: b3d5ea0f 2026-12-10 total=149 red=20 scope=env:CT_G77_ONLY=puzzles-train-x4,drill-x8 how=on trial bundle 425964f38c18, CT_G77_ONLY the four Puzzles and eight drill states, on trial bundle 425964f38c18, #555 B2, the one board height re-key (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): THE TREE BEFORE (a33b4ddf's chess.jsx) - the one-height lines red in the four Puzzles states (295) and the eight drill states (144); on trial 430548cddc07 (the re-keyed tree) green
