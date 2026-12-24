// gates/regress/65-promotion-after-gameover.js
// US-PL-14 / TC-PL-036. #439, from
// jobs/a-pawn-can-be-promoted-into-a-game-that-already-ended-on-time-2026-09-30, found by #438's auditor pass
// and measured by #438 as PRE-EXISTING on the #437 bundle (so not a #438 regression).
//
// ── THE DEFECT IS WIDER THAN THE JOB THAT ASKED FOR THIS GATE, AND THE WIDENING IS MEASURED ──────────────────
// The job says "the promotion dialog's own render and its handler" and that "the clock is the only route in".
// The first half is right and incomplete; the second half is right ONLY of the dialog. Measured on the REAL
// shipped #438 bundle (md5 166a99dd02e5) at 375x730, 0 console errors:
//   * THE DIALOG. Pass & Play, 1 min clock, 1.d4 e5 2.dxe5 a6 3.e6 b6 4.exf7+ Ke7, then f7-g8 to open the
//     picker, left open while White's clock ran out (57.5s). At the flag: result card 'Time! Black wins', the
//     control row correctly swapped to the game-over set (Moves/Back/Forward/Review/Rematch/More), AND the
//     picker still up with four ENABLED 52x52 buttons. Tapping the queen: move row 8 plies -> 9, appending
//     '5.fxg8=Q' to a game that had already ended, captured material +2 -> +13.
//   * THE BOARD, which the job does not name at all. The same flag with NO picker involved: a plain legal move
//     was accepted, plies 4 -> 5, '3.Bc4' appended. AND THE CLOCK IS NOT THE ONLY ROUTE - RESIGN IS ONE TOO,
//     and resign is one tap from the More sheet of every game: vs Computer, resigned, board accepted 3.Bc4
//     (plies 4 -> 5); Pass & Play, resigned, board accepted 1...e5 (plies 1 -> 2).
//   * THE COUNTER-EXAMPLE THAT LOCATES THE CAUSE. A MATED game correctly REFUSED the board (plies 4 -> 4).
//     That is what says the hole is in `playEnd` and not in the status check, and it is why D1/D2 below must
//     stay green on BOTH bundles.
//
// TWO SITES, TWO SEPARATE HOLES, AND THE SECOND IS NOT REACHED BY FIXING THE FIRST:
//   (1) humanCanMove() (chess.jsx, the play branch) tested getStatus(game) for checkmate/stalemate - the BOARD -
//       and never consulted playEnd, which is where resign, the clock flag and the #414 auto-draws live. It
//       governs every board tap and drag.
//   (2) the promotion picker's buttons call doMove(promo.g, m) DIRECTLY, so they never pass through
//       humanCanMove at all. Fixing (1) leaves the picker working perfectly on a dead game.
//
// ── WHY CLEARING THE STATE MATTERS AND A RENDER GUARD ALONE WOULD HAVE SHIPPED A NEW DEFECT ──────────────────
// The obvious fix is to stop PAINTING the picker when the game is over. Measured before writing it: fullReset -
// what Rematch and New game call - resets playEnd, the board, the clock and the move list but never touched
// `promo`. So a paint-only guard leaves the choice SET, and the next Rematch (where _gameOver is false again)
// raises a picker over the fresh game still holding the dead game's moves. A3 is the assertion for that, and it
// is the reason the fix clears the state in an effect and guards the paint only to close the one-frame race
// between the flag and a finger already on its way down.
//
// ── WHAT MAKES EACH ASSERTION ABLE TO FAIL, run against the REAL shipped #438 bundle rather than argued ──────
// MEASURED: the whole gate against gates/.trial/app-438-shipped.js (md5 166a99dd02e5) scores 38 pass / 9 FAIL.
//   A1 picker gone once the result card exists      -> #438: FAIL (up, 4 enabled 52x52 buttons)
//   A2 a tap where its pieces were changes nothing  -> #438: FAIL (plies 8 -> 9, '5.fxg8=Q' appended)
//   A2a no promotion in the row after the result    -> #438: FAIL ('5.fxg8=Q')
//   A2b captured material unchanged by that tap     -> #438: FAIL (+2 -> +13)
//   B1 board refuses a legal move after a flag      -> #438: FAIL (plies 4 -> 5, '3.Bc4')
//   C1 board refuses after resign, vs Computer      -> #438: FAIL (plies 4 -> 5) at BOTH geometries
//   C2 board refuses after resign, Pass & Play      -> #438: FAIL (plies 1 -> 2) at BOTH geometries
//
// A3 IS DIFFERENT AND THE FIRST DRAFT OF THIS TABLE GOT IT WRONG [R18]. It read "A3 -> #438: FAIL (stale picker
// survives fullReset)". MEASURED: A3 PASSES on #438, and it has to - on that bundle the A2 tap COMMITS the
// promotion and the handler's own setPromo(null) clears the state, so nothing stale is left for Rematch to find.
// A3 cannot be reddened by the shipped bundle at all. What it IS able to fail against is the PAINT-ONLY
// candidate - the fix a later run would naturally reach for - and that was built and run rather than argued:
// gates/.trial/app-nc2-paintonly.js (md5 14905f6f0ce3, the render guard kept and the clearing effect deleted)
// scores 12 pass / 1 FAIL, and the single red is A3. A1, A2, A2a and A2b all go GREEN on it. So the cheap fix
// closes the reported P0, looks complete to every other assertion in this gate, and raises a picker holding a
// dead game's moves over the next game. A3 is the only thing standing between those two outcomes, which is why
// it is here and why the fix clears the state rather than only hiding it.
//   A0, E1, E2, D1, D2 PASS ON BOTH BUNDLES BY DESIGN and are not part of the control count. They are what stops
//   this gate being satisfiable the cheap way - by disabling the board, or the picker, for everyone:
//     A0 INSTRUMENT VALIDATION. The picker must be UP, with four enabled buttons, on the LIVE game before the
//        flag. Every "it was gone / the tap did nothing" claim below is vacuous unless A0 passes first (#385's
//        rule that an absence assertion must first prove presence, and gate 64's B0).
//     A3b OVER-APPLICATION CONTROL, the rematch path. The rematched game must be PLAYABLE. It is here because A3
//        and A3a could not see its failure: the fix makes an ended game refuse the board by reading playEnd, so the
//        one way it could break the app is a playEnd outliving its game, and Rematch is the ONLY path where playEnd
//        was non-null the instant before. fullReset clears it synchronously so this passes - but that is a READING,
//        and the first version of this block asserted only "0 plies", which stays green on a stone-dead rematch.
//     E1 OVER-APPLICATION CONTROL, the board. A LIVE game must still ACCEPT a legal move. Without it, returning
//        false from humanCanMove unconditionally passes B1, C1 and C2 and breaks every game in the app.
//     E2 OVER-APPLICATION CONTROL, the picker. A LIVE promotion must still COMPLETE end to end and put the new
//        queen on the board. Without it, never rendering the picker passes A1/A2/A3 and makes promotion
//        impossible, which is strictly worse than the defect.
//     D1/D2 THE PREDICATE CONTROL. A MATED game refuses the board, and the control row is the game-over set.
//        Green on both bundles by construction; they are here so that a later change which swapped playEnd for
//        something coarser could not quietly pass.
//
// ── NOT CHECKED, said plainly ────────────────────────────────────────────────────────────────────────────────
//   * The FLAG block (A0..A3, B1) runs at 375x730 only, because each flag costs a real 60-second clock. The
//     original reason given here - that "two geometries would put this gate past two minutes on its own" - is a
//     COST argument and #488 decided against it for ONE more geometry, not for all: block H below pays a fourth
//     real clock (~+75s measured) to drive the landscape cell. No claim in THIS block is a claim at 320x568, and
//     320x568 is still not driven for the flag path. The RESIGN, MATE and LIVE blocks run at both.
//   * An ONLINE game. Its own branch in humanCanMove already gates on og.status/og.result and the fix is a no-op
//     there, but sign-in and egress are both blocked in this sandbox so it is untraced rather than passed.
//   * vs-COMPUTER: BOTH HALVES ARE DRIVEN NOW. Block I drives the CLOCK-FLAG BOARD path against the engine at both geometries (#495), and
//     block M the PICKER, open in a clocked game against the computer when his clock runs out, upright and sideways (#557); in two of its four runs the
//             keyboard is tried first and reaches nothing behind the picker - a resignation there has had no road since HM17.
//     Until #557 this entry said the picker could not be reached: #495 played 17 games from the START position and none came to a
//     promotion (block I's header has the numbers), and it knew no way to start from another one. The board scan is one, on the New Game
//     sheet's clock: gate 63 block F has started a game against the computer that way since #549. Still not driven: that cell at 320x568.
//   * LANDSCAPE: PARTLY DRIVEN SINCE #488, and this entry is rewritten rather than deleted so the remaining hole
//     is visible. Block H drives 730x375 for the PASS & PLAY picker-at-a-clock-flag path (12 assertions). NOT
//     driven at 730x375: the vs-Computer path, the RESIGN/MATE/LIVE blocks C/D/E, the drag block G, and A3's
//     Rematch-resurrection assertion - so block H run ALONE would go green on the paint-only candidate bundle
//     (gates/.trial/app-nc2-paintonly.js, md5 14905f6f0ce3) that only A3 can distinguish. Block A still carries that.
//     UPDATED #495: the vs-Computer entry in that "NOT driven at 730x375" list is now PARTLY wrong and is
//     corrected here rather than left to mislead - block I drives the vs-Computer CLOCK-FLAG path at 730x375.
//     The rest of that list stands: C/D/E, G and A3 are still portrait-only. The vs-Computer PICKER is driven sideways too, by block M (#557).
//   * The #414 auto-draws by repetition and fifty-move. They set playEnd by the same path as resign, so the fix
//     covers them, and this gate does not reach them.
'use strict';
const L=require('../lib');
// ANY PROMOTION, NOT ONLY A QUEEN [#545, item (49)]. chess.jsx's SAN builder writes '='+promo.toUpperCase(), so an
// under-promotion after the result reads =R, =B or =N; the row checks below used /=Q/ and could not see those.
const PROMO65=/=[QRBN]/;
const P=require('../drive/play');
const SC=require('../drive/scan');   // block M's route: a game against the computer from a chosen position
// ── THE NINE CLOCKS ARE WAITED OUT TOGETHER [batch 18 QA3, #557; jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18] ──
// This gate pays nine real 60-second clocks (blocks A, B, G, H, I twice, KF, L twice; eleven since QA27's block M, twice) and used to pay them one after another, with
// nothing driven while each ran: 828 s of the suite's 900-second limit in the last quiet full suite (556g), 837 s on a loaded machine.
// No clock is shortened and none is faked - a real flag on the app's own timer is what those blocks are about. Each block is driven
// ALONE up to its clock wait, exactly as before; at waitFlag it steps off the stage (gates/drive/stage.js) and the next block is driven
// while that clock runs; its readings after the flag are taken at its flag, as before. No block's code changed: the only lines this
// touches are the require below, the first line of waitFlag and the list of blocks at the foot of the file.
// CT_STAGE_SERIAL=1 runs the gate as it was (every clock waited out alone), for telling a red the overlap causes from one it does not.
const ST=require('../drive/stage')(L);

const GEOS=['kunal730','se'];

const plies=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');if(!e)return -1;
  const t=(e.innerText||'').trim();const m=[...t.matchAll(/(\d+)(\.|…)\s*(\S+)/g)];if(!m.length)return 0;
  const last=m[m.length-1];return last[2]==='.'?2*(+last[1])-1:2*(+last[1]);});
const row=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
const card=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="result-card"]')||document.querySelector('[data-ct="land-result"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});   /* #550 a23: a finished sideways game states its result in land-result, not in a card over the board */
const ctrls=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;}).map(x=>(x.innerText||'').replace(/\s+/g,' ').trim()||x.getAttribute('aria-label')||'').filter(Boolean).join(' | '));   // batch 13: icons-only row, named by aria-label
// the captured-material readout, the "+13" the defect inflated
const taken=(b)=>b.page.evaluate(()=>[...new Set([...document.querySelectorAll('div,span')].map(d=>(d.innerText||'').trim()).filter(x=>/^[+-]\d+$/.test(x)))].join(','));
// the promotion picker: the position:fixed overlay whose own text starts "Promote to"
const picker=(b)=>b.page.evaluate(()=>{
  const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');
  if(!ov)return null;
  const btns=[...ov.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});
  return {n:btns.length,glyphs:btns.map(x=>(x.innerText||'').trim()).join(''),
          boxes:btns.map(x=>{const q=x.getBoundingClientRect();return Math.round(q.width)+'x'+Math.round(q.height);}).join(' '),
          enabled:btns.filter(x=>!x.disabled).length,
          centres:btns.map(x=>{const q=x.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];})};
});
// where the picker's four buttons WERE, remembered so a tap can be aimed there after it has gone (A2)
let PICKER_CENTRES=null;
// THE PIECE STANDING ON A SQUARE, identified by its own image rather than by text. Pieces are
// <img src="data:image/svg+xml;base64,…"> inside a transform:scale(1.06) wrapper, so a square's innerText is its
// rank/file LABEL and never its piece - the first draft of E2 counted '♕' glyphs off the 64 squares and returned 0
// Compared against the white queen's own image read off d1, which never moves in E's line.
// NOT via elementsFromPoint, which was the second draft and ALSO measured nothing: the piece images sit under
// pointer-events:none so the square itself takes the tap, so elementsFromPoint never returned the img and the helper
// gave null for BOTH squares - whereupon `a8After===wq` was null===null, a vacuous TRUE on every bundle. E1b is the
// assertion that caught it, which is why it is in the gate and not in a comment. The square's child index is computed
// from the board's own flip flag, because Pass & Play flips to whoever is to move and a fixed index is wrong after
// every ply; the arithmetic is lib.js's own sqCenter, reused rather than reinvented.
const pieceAt=async(b,sq)=>{const bd=await b.board();if(!bd)return null;
  return b.page.evaluate(([s,flip])=>{
    const f=s.charCodeAt(0)-97,r=parseInt(s[1],10)-1;
    const col=flip?7-f:f,row=flip?r:7-r;
    const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
    let best=null;for(const e of g){const rc=e.getBoundingClientRect();if(rc.width<40)continue;if(!best||rc.width>best.w)best={w:rc.width,el:e};}
    if(!best)return null;
    const cell=best.el.children[row*8+col];if(!cell)return null;
    const img=cell.querySelector('img');return img?img.src:null;
  },[sq,bd.flip]);};

async function tapBtn(b,re,wait){
  const h=await b.page.evaluateHandle((src)=>{const re=new RegExp(src[0],src[1]);let best=null,ba=1e12;
    for(const el of document.querySelectorAll('button')){const t=(el.innerText||'').trim();if(!re.test(t)&&!(!/[A-Za-z0-9]/.test(t)&&re.test(el.getAttribute('aria-label')||'')))continue;   // batch 13: a wordless button also answers to its aria-label
      const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const a=r.width*r.height;if(a<ba){ba=a;best=el;}}
    if(best)best.scrollIntoView({block:'center',inline:'center'});return best;},[re.source,re.flags]);
  const el=h.asElement();if(!el)return false;
  await b.page.waitForTimeout(150);const box=await el.boundingBox();
  await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(wait==null?500:wait);return true;
}
// Pass & Play with a 1-minute clock (drive/play's setup-passplay deliberately chooses No clock)
async function ppClock(b){
  await b.home();await b.tile('Play');await b.settle(500);
  await tapBtn(b,/^Pass & Play$/,400);
  await require('../drive/play').selectTime(b,'1 min');   // #550 q44: the time control is one dropdown
  await b.page.evaluate(()=>{for(const el of document.querySelectorAll('div')){const st=getComputedStyle(el);if((st.overflowY==='auto'||st.overflowY==='scroll')&&el.scrollHeight>el.clientHeight+1)el.scrollTop=0;}});
  await tapBtn(b,/^Start game$/,900);
  if(!(await b.page.evaluate(()=>{const p=document.querySelector('[data-ct="moves-panel"]');return p?getComputedStyle(p).visibility==='visible':false;})))
    await tapBtn(b,/^Moves$/,400);
}
// selDots: the board's selection overlay and legal-target dots, both counted BY STRUCTURE inside the widest repeat(8,...) grid
// and never by a hook [#432]. dots = round absolutely placed divs of the two target-dot colours; sel = absolute inset-0 divs painted
// HL_SEL (chess.jsx: HL_SEL='rgba(255,255,0,.5)'), which the last-move tint (.35) and the review grade tint do not match. -1 = no board.
const selDots=(b)=>b.page.evaluate(()=>{const gr=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!gr)return {dots:-1,sel:-1};
  const ds=[...gr.querySelectorAll('div')];
  return {dots:ds.filter(d=>{const st=d.style;return st.position==='absolute'&&st.borderRadius==='50%'&&/rgba\(0, ?0, ?0, ?0?\.(18|22)\)/.test(st.background||'');}).length,
    sel:ds.filter(d=>{const st=d.style;return st.position==='absolute'&&/rgba\(255, ?255, ?0, ?0?\.5\)/.test(st.background||'');}).length};});
async function resignHere(b){await tapBtn(b,/^More$/,500);await tapBtn(b,/^Resign$/,600);await tapBtn(b,/^Tap again to resign$/,1100);}
async function waitFlag(b,ms){ST.stepOff();   /* [QA3] from here the block only waits on its own clock: it leaves the stage and the next block is driven while this clock runs */
  const t0=Date.now();while(Date.now()-t0<(ms||140000)){if(await card(b))return Date.now()-t0;await b.page.waitForTimeout(250);}return null;}

// ── A: the picker at a clock flag, and the Rematch resurrection. 375x730 only (each flag is a real 60s). ──────
async function blockA(){
  const b=await L.launch({geo:'kunal730',name:'65A'});await b.open();
  await ppClock(b);
  for(const [f,t] of [['d2','d4'],['e7','e5'],['d4','e5'],['a7','a6'],['e5','e6'],['b7','b6'],['e6','f7'],['e8','e7']]) await b.move(f,t,200);
  const p0=await plies(b);
  L.say(p0===8,'A0a the 8-ply promotion position was reached',{plies:p0,row:await row(b)});
  await b.move('f7','g8',400);
  const up=await picker(b);
  // A0 INSTRUMENT VALIDATION: the thing A1 asserts absent must be present, and usable, first
  L.say(!!up&&up.n===4&&up.enabled===4,'A0 INSTRUMENT: the picker is up with four enabled buttons on the LIVE game',up);
  if(up)PICKER_CENTRES=up.centres;
  const pDuring=await plies(b);
  L.say(pDuring===8,'A0b opening the picker commits no move',{plies:pDuring});
  const takenBefore=await taken(b);
  // TC-PL-051 [#548, item (127); jobs/the-clock-gives-no-low-time-warning-until-after-the-flag-2026-09-29, Kunal's default
  // questions/B8-SMALL-DEFAULTS (1)]: this flag is the only place the suite watches a clock run down, so the low-time warning is
  // sampled here. The clocks are found BY WHAT THEY SHOW (a leaf div whose whole text is m:ss in a monospace face), never by the
  // data-ct hook #548 adds, so main's bundle - which has the hook's absence AND the defect - is red on the colour, not on a selector
  // (#432). Every 150ms each clock's seconds and painted colour are read while White's 1-minute clock runs out.
  await b.page.evaluate(()=>{window.__clk=[];window.__clkT=setInterval(()=>{for(const e of document.querySelectorAll('div')){if(e.children.length)continue;const m=(e.innerText||'').trim().match(/^(\d+):(\d\d)$/);if(!m)continue;const cs=getComputedStyle(e);if(!/monospace/.test(cs.fontFamily))continue;window.__clk.push({s:(+m[1])*60+(+m[2]),col:cs.color});}},150);});
  const ms=await waitFlag(b,140000);
  const CK=await b.page.evaluate(()=>{clearInterval(window.__clkT);return window.__clk;});
  {/* readability check A11Y-03, Kunal's pick 12 Nov: each band now has a cream-bar (White's) and a dark-bar (Black's) ink, each >= 4.5:1 on its bar
      (CLK_INK in chess.jsx); the old one-colour pair (232,163,23 and 210,59,46) read 1.35 and 2.97 on the cream bar. Either bar's ink counts here. */
   const AMBERS=['rgb(110, 67, 0)','rgb(242, 178, 51)'],REDS=['rgb(149, 28, 20)','rgb(255, 154, 144)'];const AMBER=AMBERS.join(' or '),RED=REDS.join(' or ');
   const band=(x)=>x<10?'red':x<30?'amber':'plain';
   const by={plain:CK.filter(c=>band(c.s)==='plain'),amber:CK.filter(c=>band(c.s)==='amber'),red:CK.filter(c=>band(c.s)==='red')};
   L.say(by.plain.length>0&&by.amber.length>0&&by.red.length>0,'TC-PL-051 DENOMINATOR the run-down was sampled in all three bands - '+CK.length+' readings',{plain:by.plain.length,amber:by.amber.length,red:by.red.length});
   L.say(by.amber.length>0&&by.amber.every(c=>AMBERS.indexOf(c.col)>=0),'TC-PL-051 under 30 seconds the clock is painted AMBER ('+AMBER+') at every reading from 0:29 to 0:10',{cols:[...new Set(by.amber.map(c=>c.col))]});
   L.say(by.red.length>0&&by.red.every(c=>REDS.indexOf(c.col)>=0),'TC-PL-051 under 10 seconds it is painted RED ('+RED+') at every reading, BEFORE the flag and not only at 0:00',{cols:[...new Set(by.red.map(c=>c.col))]});
   L.say(by.plain.length>0&&by.plain.every(c=>AMBERS.indexOf(c.col)<0&&REDS.indexOf(c.col)<0),'TC-PL-051 at 0:30 and above it is neither amber nor red',{cols:[...new Set(by.plain.map(c=>c.col))]});}
  L.say(ms!==null,'A0c White'+"'"+'s clock flagged with the picker open',{ms});
  const cd=await card(b);
  L.say(/Time/i.test(cd||''),'A0d the game ended on time',{card:cd});
  const cr=await ctrls(b);
  L.say(/Rematch/.test(cr),'A0e the control row swapped to the game-over set',{ctrls:cr.slice(0,120)});
  // A1: THE HEADLINE
  const after=await picker(b);
  L.say(after===null,'A1 the picker is GONE once the result card exists',after||'absent');
  await b.shot('439-65-A1-picker-at-flag');
  // A2: and a tap where its pieces were changes nothing
  const pFlag=await plies(b);
  if(PICKER_CENTRES&&PICKER_CENTRES.length){await b.page.mouse.click(PICKER_CENTRES[0][0],PICKER_CENTRES[0][1]);await b.page.waitForTimeout(700);}
  const pTap=await plies(b),rTap=await row(b);
  L.say(pTap===pFlag,'A2 a tap where the queen button was appends no move',{before:pFlag,after:pTap,row:rTap});
  {const yes=['e8=Q','e8=R','exd8=N+','b1=B#','h1=Q'],no=['Qe8','Rxe8+','Nd7','O-O-O','e8','Bb1#'];
   L.say(yes.every(t=>PROMO65.test(t))&&!no.some(t=>PROMO65.test(t)),'TC-SUITE-265 A2a the promotion pattern catches all four promotion pieces and no non-promotion SAN (checked both ways)',{missed:yes.filter(t=>!PROMO65.test(t)),wronglyCaught:no.filter(t=>PROMO65.test(t))});}
  L.say(!PROMO65.test(rTap||''),'A2a the move row carries no promotion played after the result',{row:rTap});
  const takenAfter=await taken(b);
  L.say(takenAfter===takenBefore,'A2b the captured-material readout is unchanged by that tap',{before:takenBefore,after:takenAfter});
  // A3: Rematch must not resurrect the stale choice (fullReset never cleared `promo`)
  await tapBtn(b,/^Rematch$/,1200);
  const resurrect=await picker(b);
  const pFresh=await plies(b);
  L.say(resurrect===null,'A3 Rematch raises no picker on the fresh game',resurrect||'absent');
  L.say(pFresh===0,'A3a the rematch is a fresh game at 0 plies',{plies:pFresh});
  // A3b THE OVER-APPLICATION CONTROL FOR THE REMATCH PATH, and it exists because A3/A3a could not see its failure.
  // The fix makes an ENDED game refuse the board by reading playEnd, so the one way it could break the app is a
  // playEnd that outlives its game - and Rematch is the ONLY path where playEnd was non-null the instant before.
  // fullReset clears it synchronously, so this passes; but that is a READING of the source, and A3 and A3a would
  // both stay green on a build where the rematched game was stone dead. This is the assertion that would not.
  await b.move('e2','e4',400);
  const pPlayed=await plies(b);
  L.say(pPlayed===1,'A3b CONTROL: the rematched game is PLAYABLE - it accepts a legal move',{before:pFresh,after:pPlayed,row:await row(b)});
  L.say(b.errs.length===0,'A4 no console errors in the flag block',{errs:b.errs.length});
  await b.close();
}

// ── B: the BOARD at a clock flag - the half the job does not name. 375x730 only, same 60s reason. ─────────────
async function blockB(){
  const b=await L.launch({geo:'kunal730',name:'65B'});await b.open();
  await ppClock(b);
  for(const [f,t] of [['e2','e4'],['e7','e5'],['g1','f3']]) await b.move(f,t,200);
  const p0=await plies(b);
  await b.move('b8','c6',300);
  const pLive=await plies(b);
  L.say(pLive===p0+1,'B0 INSTRUMENT: the same tap advances a LIVE game',{before:p0,after:pLive});
  const ms=await waitFlag(b,140000);
  L.say(ms!==null,'B0a the game ended on time',{ms,card:await card(b)});
  const pFlag=await plies(b);
  await b.move('f1','c4',500);
  const pAfter=await plies(b),rAfter=await row(b);
  L.say(pAfter===pFlag,'B1 the board refuses a legal move after a clock flag',{before:pFlag,after:pAfter,row:rAfter});
  L.say(b.errs.length===0,'B2 no console errors in the board-flag block',{errs:b.errs.length});
  await b.shot('439-65-B1-board-after-flag');
  await b.close();
}

// ── C, D, E: resign, mate and live. No clock, so both geometries. ────────────────────────────────────────────
async function blockCDE(geo){
  const g=L.GEOS[geo]?L.GEOS[geo].w+'x'+L.GEOS[geo].h:geo;  // #544: derived from the geometry, not from its name - see blockI below
  // C1 vs Computer, resigned
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'65C1-'+geo});await b.open();
    await P.states['cpu-resigned'](b);
    const cd=await card(b),p0=await plies(b);
    L.say(/Resign/i.test(cd||''),'C0 ['+g+'] the vs-Computer game is resigned',{card:cd});
    await b.move('f1','c4',500);
    const p1=await plies(b);
    L.say(p1===p0,'C1 ['+g+'] the board refuses a legal move after resign, vs Computer',{before:p0,after:p1,row:await row(b)});
    L.say(b.errs.length===0,'C1e ['+g+'] no console errors',{errs:b.errs.length});
    await b.close();
  }
  // C2 Pass & Play, resigned
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'65C2-'+geo});await b.open();
    await P.states['pp-1'](b);
    await resignHere(b);
    const cd=await card(b),p0=await plies(b);
    L.say(/Resign/i.test(cd||''),'C2a ['+g+'] the Pass & Play game is resigned',{card:cd});
    await b.move('e7','e5',500);
    const p1=await plies(b);
    L.say(p1===p0,'C2 ['+g+'] the board refuses a legal move after resign, Pass & Play',{before:p0,after:p1,row:await row(b)});
    await b.close();
  }
  // C3 vs COMPUTER WITH THE HUMAN PLAYING BLACK, RESIGNED. THE ONE CELL OF THIS DEFECT'S INPUT SPEC THAT
  // NOTHING IN THIS REPOSITORY REACHED, and the reason is worth one sentence: every arm above and below plays
  // the human as WHITE. C1 is vs Computer and C2 is Pass & Play, and in both the human owns the side that
  // moves first, so the whole gate exercises `humanCanMove`'s colour term on one value of it.
  // THE GAP WAS MEASURED BEFORE THIS BLOCK WAS WRITTEN, by closer__1791506804699 and re-derived here:
  // `grep -rn cpu-black gates/` on origin/main hits gates/drive/play.js:34, gates/drive/play.js:136 and
  // gates/audit/play.js:88 and NOTHING under gates/regress - so the driver has DEFINED a human-plays-Black
  // state since before #439 and no gate has ever driven it. The parent job
  // (jobs/a-pawn-can-be-promoted-into-a-game-that-already-ended-on-time-2026-09-30) asks for the ending in
  // Pass & Play AND vs Computer; this is the vs-Computer, human-as-Black half.
  //
  // WHAT THIS BLOCK DOES NOT COVER, SAID HERE SO A GREEN C3 IS NOT READ AS THE WHOLE CELL [R06, R18]. The
  // parent's input spec asks for the human-plays-Black cell AT A CLOCK FLAG and WITH THE PICKER OPEN. This
  // block uses RESIGN, not a clock flag, and touches no promotion picker. Both omissions are deliberate and
  // measured rather than conceded:
  //   * RESIGN RATHER THAN THE FLAG. The gate's own header records resign as a route into the same state -
  //     "AND THE CLOCK IS NOT THE ONLY ROUTE - RESIGN IS ONE TOO, and resign is one tap from the More sheet
  //     of every game" - and it is the route C1 and C2 already use, so the ONE variable this block adds is
  //     the human's colour. A flag variant needs the clock composed onto cpu-black, which gates/drive/play.js
  //     does not offer (cpu-clock-m0 selects the default White) and which this lane did not take a second
  //     artefact lock to add [R44].
  //   * NO PICKER. #495 measured 17 games across six probes - greedy raid, single-file raid, queenside raid,
  //     seeded and unseeded - and ZERO reached a promotion against the built-in engine, because the bot must
  //     cooperate and cannot be made to, and 10 of its 12 sweep games ended with the probe's own generator
  //     running dry. Its conclusion, recorded as theROUTEISPROVENEXPENSIVE, is that a vs-Computer promotion
  //     needs a POSITION FIXTURE that play setup does not offer - there is no FEN entry, and pp-mate reaches
  //     its mate move by move. So the picker half of this cell is blocked on missing harness capability, not
  //     on anybody's attention, and asserting it here would mean driving a state nothing can reach.
  //     [#557 QA27: the board scan starts a game from a position, and block M is that cell, his colour Black in two of its four runs.]
  // The BOARD half is the half that is reachable today, and the board half is where the measured defect was:
  // the gate's own header records "THE BOARD, which the job does not name at all" as a second, separate hole.
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'65C3-'+geo});await b.open();
    await P.states['cpu-black'](b);
    const pStart=await plies(b),rStart=await row(b),bdStart=await b.board();
    // C3a THE CELL IS THE CELL, asserted and not assumed. Two independent readings, because the whole value of
    // this block is that the human is BLACK: the engine has already moved (so the move row is non-empty before
    // the human has touched the board, which cannot happen on the White side) AND the board is FLIPPED.
    L.say(pStart>=1&&!!bdStart&&bdStart.flip===true,
      'C3a ['+g+'] the human really is on the BLACK side - the engine has already moved and the board is flipped',
      {plies:pStart,row:rStart,flip:bdStart?bdStart.flip:null});
    // C3b INSTRUMENT VALIDATION, and it is not optional: C3 below asserts that a tap DOES NOTHING, and "it did
    // nothing" is worthless unless the same kind of tap is shown to do something first [the parent job's own
    // wording]. g8-f6 is BLACK's knight and is legal after any White first move.
    await b.move('g8','f6',900);
    const pLive=await plies(b),rLive=await row(b);
    L.say(pLive>pStart,
      'C3b ['+g+'] INSTRUMENT: a BLACK move from the human side is accepted while the game is LIVE',
      {before:pStart,after:pLive,row:rLive});
    await resignHere(b);
    const cd=await card(b),pOver=await plies(b),rOver=await row(b);
    L.say(/Resign/i.test(cd||''),'C3c ['+g+'] the game is over by resignation, so playEnd is set',{card:cd});
    // C3d THE PRECONDITION THAT STOPS C3 PASSING VACUOUSLY. A refusal assertion over an ILLEGAL move is a
    // PASS for the wrong reason - the board would decline it on a live game too - so the move C3 attempts must
    // be legal in the position on screen, and that is established by reading the two squares rather than by
    // assuming the engine's replies left them alone. The knight that answered C3b is on f6; g8 is the square it
    // came from and the king has not moved, so f6-g8 is the retreat and it is legal iff f6 still holds that
    // knight and g8 is empty.
    const onF6=await pieceAt(b,'f6'),onG8=await pieceAt(b,'g8');
    L.say(!!onF6&&onG8===null,
      'C3d PRECONDITION: the Black knight is still on f6 and g8 is empty, so f6-g8 is a legal Black move in this position',
      {f6:!!onF6,g8empty:onG8===null});
    await b.move('f6','g8',600);
    const pAfter=await plies(b),rAfter=await row(b);
    L.say(pAfter===pOver&&rAfter===rOver,
      'C3 ['+g+'] the board refuses a legal BLACK move after resign, with the human playing Black - no ply appended and the move row unchanged',
      {before:pOver,after:pAfter,rowBefore:rOver,rowAfter:rAfter});
    L.say(b.errs.length===0,'C3e ['+g+'] no console errors in the human-plays-Black block',{errs:b.errs.length});
    await b.close();
  }
  // D THE PREDICATE CONTROL: a mated game already refused, on both bundles
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'65D-'+geo});await b.open();
    await P.states['pp-mate'](b);
    const p0=await plies(b),cd=await card(b);
    L.say(/Checkmate/i.test(cd||''),'D0 ['+g+'] the game is mated',{card:cd});
    await b.move('e1','e2',500);
    const p1=await plies(b);
    L.say(p1===p0,'D1 ['+g+'] CONTROL: a mated game refuses the board (green on both bundles)',{before:p0,after:p1});
    L.say(/Rematch/.test(await ctrls(b)),'D2 ['+g+'] CONTROL: the mated game carries the game-over row',{});
    await b.close();
  }
  // E THE OVER-APPLICATION CONTROLS: a live game still plays, and a live promotion still completes
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'65E-'+geo});await b.open();
    await P.states['pp-m0'](b);
    const p0=await plies(b);
    await b.move('e2','e4',400);
    const p1=await plies(b);
    L.say(p1===p0+1,'E1 ['+g+'] CONTROL: a LIVE game still accepts a legal move',{before:p0,after:p1});
    // a live promotion, end to end: 1.e4 d5 2.exd5 c6 3.dxc6 a6 4.cxb7 a5 5.bxa8=Q
    for(const [f,t] of [['d7','d5'],['e4','d5'],['c7','c6'],['d5','c6'],['a7','a6'],['c6','b7'],['a6','a5']]) await b.move(f,t,200);
    const wq=await pieceAt(b,'d1');          // the white queen's own image, from the square she has not left
    const a8Before=await pieceAt(b,'a8');
    L.say(!!wq&&a8Before!==wq,'E1b ['+g+'] INSTRUMENT: a white queen is identifiable and a8 does not hold one yet',{d1:!!wq,a8IsQueen:a8Before===wq});
    await b.move('b7','a8',400);
    const up=await picker(b);
    L.say(!!up&&up.enabled===4,'E2a ['+g+'] CONTROL: a LIVE promotion still opens the picker',up);
    if(up&&up.centres.length){await b.page.mouse.click(up.centres[0][0],up.centres[0][1]);await b.page.waitForTimeout(700);}
    const a8After=await pieceAt(b,'a8'),rE=await row(b);
    L.say(!!wq&&!!a8After&&a8After===wq,'E2 ['+g+'] CONTROL: a LIVE promotion COMPLETES and a WHITE QUEEN now stands on a8',{matchesWhiteQueen:a8After===wq,a8Empty:a8After===null,row:rE});
    L.say(/=Q/.test(rE||''),'E2b ['+g+'] CONTROL: the promotion is written into the move row',{row:rE});
    L.say((await picker(b))===null,'E2c ['+g+'] CONTROL: the picker closes after a live choice',{});
    L.say(b.errs.length===0,'E3 ['+g+'] no console errors in the live block',{errs:b.errs.length});
    await b.shot('439-65-E2-live-promotion-'+geo);
    await b.close();
  }
}


// ── F: THE OVER-APPLICATION CONTROL THAT COSTS THE MOST TO REACH, AND THE REASON THE FIX IS SCOPED TO PLAY MODE ──
// `playEnd` is cleared by exactly ONE function, fullReset, and NOTHING clears it on the way into Review or Analyze
// (grep: 5 setPlayEnd sites, 4 of them setting an ending and 1 clearing it inside fullReset). `_gameOver` is
// `playEnd || getStatus(game)` and SHORT-CIRCUITS on playEnd, so after a resign or a flag it stays true for as long
// as the player stays out of a new game - INCLUDING once they walk Review -> Start review -> the round Analyze
// button onto a live analysis board. A picker guard written as `!_gameOver` with no mode term therefore suppresses
// the promotion picker on the ANALYSIS board too, where the game being over is irrelevant and the player is just
// trying moves: they push a pawn to the last rank and NOTHING HAPPENS. That is a silent dropped move, which is
// worse for that player than the defect this gate exists to fix. F1 is the assertion that catches it; the shipped
// fix scopes both the effect and the render guard to `mode==='play'`, and NC3 (gates/.trial/app-nc3-broadguard.js)
// is the unscoped version, on which F1 is the red.
async function blockF(){
  const b=await L.launch({geo:'kunal730',name:'65F'});await b.open();
  await P.states['cpu-resigned'](b);
  const cd=await card(b);
  L.say(/Resign/i.test(cd||''),'F0 the play game is over by resignation, so playEnd is set',{card:cd});
  /* #451: THIS ARRIVAL WAS UNDER-SETTLED AND IT MADE THIS GATE NON-DETERMINISTIC ACROSS MACHINES, not across runs -
     which is why "run it twice" never caught it. The review of a PLAYED game is engine-bound: it analyses the game
     before the summary mounts. The fixed 3000ms wait below was enough on the machine #450 ran on (its committed log
     has this gate green at 58 pass / 0 fail on bundle ce2d8b7896c3) and is NOT enough here: measured on that SAME
     bundle, `[data-ct="rev-summary"]` is ABSENT at +0ms after the 3000ms wait and PRESENT ~2000ms later, so the real
     arrival is around 5s. The gate then went 49 pass / 2 fail, reproducibly, twice, on the bundle its own log calls
     green - two readings of one bundle, which is the instrument fault this project has now hit twice (gate 26's
     short375 row is the other). F0a and F0b are ARRIVAL CHECKS whose whole job is to stop the assertions after them
     being vacuous, so a race in them is strictly worse than useless: it reds a healthy bundle and names the wrong
     cause. POLLED, not lengthened: a fixed 8000ms would be the same bug with a bigger number and would also spend
     5s on every run that does not need it. The ASSERTION IS UNCHANGED - the summary must open - and the bound is
     generous enough to be about the app rather than about the machine.
     Pre-existing: block F arrived at #439. Not caused by #451, measured on #450's own bundle before being touched.
     jobs/gate-65-block-f-arrival-is-engine-bound-and-was-fixed-wait-2026-10-01. */
  await b.tapText(/^Review$/,{wait:600});
  let onSummary=false;
  for(let i=0;i<30;i++){                                  // up to ~15s, polled; exits the moment it mounts
    onSummary=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-summary"]'));
    if(onSummary)break;
    await b.settle(500);
  }
  L.say(onSummary,'F0a the review summary of the played game opened (polled - it is engine-bound, see the note above)',{onSummary});
  if(!onSummary){L.say(false,'F0a-guard block F cannot continue without the summary, so the rest of F is NOT reported as passing [#393]');return b.close();}
  await b.tapText(/^Start review ›$/,{wait:1500});
  await b.tapCt('rev-fab',900);
  const inAna=await b.page.evaluate(()=>[...document.querySelectorAll('button')].some(x=>/Exit analysis/.test((x.innerText||''))));
  L.say(inAna,'F0b the analysis board is up (Exit analysis is offered), with the finished game still behind it',{});
  // 1.h4 a5 2.h5 a4 3.h6 a3 4.hxg7 axb2  then 5.gxh8 is a promotion with a choice
  for(const [f,t] of [['h2','h4'],['a7','a5'],['h4','h5'],['a5','a4'],['h5','h6'],['a4','a3'],['h6','g7'],['a3','b2']]) await b.move(f,t,260);
  await b.move('g7','h8',700);
  const up=await picker(b);
  L.say(!!up&&up.enabled===4,'F1 CONTROL: a promotion on the ANALYSIS board still opens the picker after the play game ended',up||'ABSENT - the picker was suppressed by a _gameOver guard with no mode term');
  if(up&&up.centres.length){await b.page.mouse.click(up.centres[0][0],up.centres[0][1]);await b.page.waitForTimeout(800);}
  const stillUp=await picker(b);
  L.say(stillUp===null,'F1b CONTROL: and choosing a piece closes it',{});
  // #356's allowed engine trap, EXACT TEXT ONLY, the same filter gates 14, 15, 20 and 21 already use. The
  // analysis board runs Stockfish, and this route produces 3 of these on the SHIPPED #438 bundle too - measured,
  // not assumed - so an assertion of "zero errors" here is red on a healthy build, which is how an assertion
  // becomes decoration. Everything that is NOT that exact trap still fails this.
  const badF=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  L.say(badF.length===0,'F2 no app error in the analysis block beyond the allowed engine trap (#356)',{allowed:b.errs.length-badF.length,other:badF.slice(0,3)});
  await b.shot('439-65-F1-analysis-promotion');
  await b.close();
}


// ── G: THE DRAG, which is the half of the board's input space b.move() cannot reach ──────────────────────────
// FOUND BY ANTAGONIST A, which vetoed the first version of this fix. lib.js's b.move() is tap-then-tap
// (two mouse.click calls), so the pointer is NEVER down across a state change and every assertion above is blind
// to a drag in flight. onPtrUp reaches commitOrPromote WITHOUT re-checking humanCanMove - only onPtrDown calls it -
// so on the first candidate a piece picked up while the game was live and released after the clock flagged still
// committed: A measured '3...Nf6' appended to a game whose card read 'Time! White wins', 0 console errors.
// This is an INPUT, not an assertion: the same G1 is red on that candidate and green once doMove itself is guarded.
async function blockG(){
  const b=await L.launch({geo:'kunal730',name:'65G'});await b.open();
  await ppClock(b);
  for(const [f,t] of [['e2','e4'],['e7','e5'],['g1','f3']]) await b.move(f,t,200);
  // INSTRUMENT: a press-drag-release must commit a move in a LIVE game, or G1 is vacuous
  const drag=async(from,to)=>{const a=await b.sqCenter(from),z=await b.sqCenter(to);
    await b.page.mouse.move(a.x,a.y);await b.page.mouse.down();
    await b.page.mouse.move(a.x+14,a.y+14,{steps:3});await b.page.mouse.move(z.x,z.y,{steps:8});
    await b.page.waitForTimeout(80);await b.page.mouse.up();await b.page.waitForTimeout(500);};
  const p0=await plies(b);
  await drag('b8','c6');
  const pLive=await plies(b);
  L.say(pLive===p0+1,'G0 INSTRUMENT: press-drag-release commits a move in a LIVE game',{before:p0,after:pLive,row:await row(b)});
  // now pick a piece UP and hold it while the clock runs out
  const a=await b.sqCenter('f1');
  await b.page.mouse.move(a.x,a.y);await b.page.mouse.down();
  await b.page.mouse.move(a.x+16,a.y+16,{steps:3});          // past the drag threshold, piece in hand
  const ms=await waitFlag(b,140000);
  L.say(ms!==null,'G0a the clock flagged WITH THE PIECE STILL HELD',{ms,card:await card(b)});
  const pFlag=await plies(b);
  const z=await b.sqCenter('c4');
  await b.page.mouse.move(z.x,z.y,{steps:8});await b.page.waitForTimeout(80);
  await b.page.mouse.up();await b.page.waitForTimeout(600);
  const pAfter=await plies(b),rAfter=await row(b);
  L.say(pAfter===pFlag,'G1 releasing a piece held across the ending appends NO move',{before:pFlag,after:pAfter,row:rAfter});
  L.say(b.errs.length===0,'G2 no console errors in the drag block',{errs:b.errs.length});
  await b.shot('439-65-G1-drag-across-the-flag');
  await b.close();
}

// ── H: LANDSCAPE, 730x375. The axis the job's own `case` names and that nothing in this project has driven. ───
// jobs/a-pawn-can-be-promoted-into-a-game-that-already-ended-on-time-2026-09-30 carries a FOUR-cell input spec -
// {375x730, 730x375} x {Pass & Play, vs Computer} - and at #439 exactly ONE cell of the four was driven. The
// gate said so itself under NOT CHECKED (that entry is now rewritten above to name what is still undriven) and gave
// its reason for the picker in the next bullet up: "The picker is position:fixed inset:0 and centred, so it is
// geometry-independent by construction - but that is a READING, not a measurement."
// THIS BLOCK TESTS THAT READING INSTEAD OF REPEATING IT. ONE SENTENCE OF THE FIRST DRAFT WAS FALSE AND IS
// WITHDRAWN HERE [R18, #488 antagonist A veto 3]: it said 730x375 is an axis "nothing in this project has ever
// visited" and "the one shape in this project where it is a live question". MEASURED, `grep -rn 'w:730' gates/regress/`:
// THREE existing gates already launch at 730x375 - 62-landscape-board-stable.js:50, 64-landscape-gameover-row.js:56
// and 16-cpu-result-line.js:457 - and gate 62:63 already carries H00's viewport self-check verbatim. The claim that
// survives is the narrow one and it is the only one this block earns: NO GATE HAD DRIVEN THE PROMOTION PICKER, OR
// ANY GAME-OVER INPUT PATH, AT 730x375. The geometry is well travelled; this corner of the input space was not.
// What makes it worth driving here: the picker's content is four 52px buttons plus a "Promote to" label, and in landscape the
// viewport is 375px TALL against 730 in every cell the gate already visits - the same wide-and-short corner
// lib.js's own `short375` entry was added for at #406, turned on its side.
// H0b IS AN INSTRUMENT AND A GEOMETRY MEASUREMENT, NOT A DEFECT ASSERTION, and the first draft of this comment
// oversold it as "the assertion that reading could not make" [#488 antagonist A, concern 5]. IT IS READ BEFORE THE
// CLOCK FLAG (:~449), so no bundle that reverts game-over logic can move it, and it was green on both sides of this
// block's negative control by construction. It is also not a tight pin: the picker's card is ~271x115 centred in
// 730x375, so there is roughly 130px of vertical slack and its threshold sits nowhere near its measured value. What
// it DOES do is replace a reading with a number and print the four rects, so the next reader can see the slack
// rather than infer it from `position:fixed inset:0`.
// H0b IS DELIBERATELY A SEPARATE ASSERTION FROM H0, and that separation is the point: `picker()` finds the
// overlay by its text and its position, so a picker clipped to half a button still satisfies H0. Without H0b a
// picker whose fourth piece is painted off the bottom of a 375px screen - a player who cannot choose a knight -
// reads as a clean pass. H0 asks whether it is THERE; H0b asks whether a finger can reach all four of it.
// ── BLOCK H'S OWN CONTROL, recorded HERE and not only in a commit message [#488 antagonist B concern 5, A9] ──
//   MEASURED on the shipped bundle c87a4050df97 (= origin/main's #487 app.js): block H 12 pass / 0 fail.
//   MEASURED on a negative control built for it: 8 pass / 4 fail, md5 1dfde5cabcec.
//   THE RECIPE, verbatim rather than described, because the control bundle is NOT on disk and gates/.trial does
//   not exist on this tree - so the only reproducible artefact is the source edit. In a scratch copy of chess.jsx,
//   revert these THREE #439 sites, then `CT_OUT=<path> gates/build.sh '#487'`:
//     (1) chess.jsx:3123  delete  useEffect(()=>{if(mode==='play'&&_gameOver&&promo)setPromo(null);},[mode,_gameOver,promo]);
//     (2) chess.jsx:7636  rewrite {promo&&!(mode==='play'&&_gameOver)&&(()=>{   to   {promo&&(()=>{
//     (3) chess.jsx:4339  delete  if(modeRef.current==='play'&&playEndRef.current)return;   (inside doMove)
//   RUN IT AS:  CT_APP=<bundle> CT_B65=H node gates/regress/65-promotion-after-gameover.js
//   THE FOUR REDS ARE H1, H2, H2a, H2b; the seven instruments and H3 stay green, so the control CROSSES the
//   threshold the assertions draw: picker still up with 4 enabled buttons, plies 8 -> 9, '5.fxg8=Q' appended
//   after the result card, captured material +2 -> +13.
//   TWO HONEST QUALIFICATIONS. (a) Of the three sites, only (1) and (3) can move block H's numbers: the picker's
//   buttons call doMove() directly and never pass through humanCanMove, and every H assertion is read >250ms after
//   the flag, long past the clearing effect, so the render guard (2) has NO negative control here and is not
//   claimed to have one. (b) The 12/0 green was measured on c87a4050df97 and this gate ships on 8d8785ea40c4;
//   chess.jsx is 9951461ed2ae on both, so they differ ONLY in the --define:__BUILD__ stamp - but an md5 names an
//   ARTEFACT and not a source tree [#454], so the two numbers are stated against the two bundles rather than merged.
//
// ── THE GEOMETRY FIGURE IS DISPUTED AND THIS BLOCK CHOSE DELIBERATELY [#488 antagonist B concern 2] ──────────
//   R19 (prompts/common, SETTLED 2026-10-03) says Kunal's phone is 375x761 and that "the figure 730 is wrong and
//   should be corrected wherever it appears"; contradictions/r19-height-settled-against-the-phone-card-still-asking
//   and the READY P1 jobs/the-priority-14-geometry-migration-is-pointed-at-the-figure-R19-corrects-2026-10-04
//   exist to stop the fleet propagating 730. This block nevertheless uses 730x375, and the reasons are stated so
//   the migration sweep can overrule them rather than re-derive them: it is the figure this job's own `case` field
//   names; it is the figure the three existing landscape gates already use (62:50, 64:56, 16:457), so the sweep
//   should move four instances together rather than leave this one inconsistent with its neighbours; and the
//   choice is MEASURED not to change what is tested - chess.jsx:3140-3141 and :5048 take the same `wide` and
//   `hLand` branches at 730x375, 761x375 and 730x350 alike. So this is a migration cost, not a measurement error,
//   and it is 31px of width. It is a NEW instance of a disputed literal and that is named here rather than hidden.
//
// ── WHAT BLOCK H DOES NOT COVER, and it is more than the cell it adds [#488 antagonist B concern 3] ──────────
//   EVERY ASSERTION IN THIS BLOCK READS TEXT OR A COUNT. None reads paint, width or position except H0b, which
//   points at the picker. So block H is the first gate in this project to enter landscape GAME-OVER and it walks
//   past four open READY P1s at or beside its own geometry without seeing them, and that is a property of this
//   block rather than evidence those defects are absent:
//     landscape-control-row-buttons-are-under-the-44px-minimum-width-2026-09-30 (four of six under 44px AT 730x375)
//     landscape-game-over-banner-is-cut-mid-letter-2026-09-29
//     the-landscape-result-line-lives-in-a-scroller-that-can-take-it-off-screen-2026-09-29
//     review-screen-in-landscape-buries-its-own-tab-bar-and-transport-row-2026-09-30
//   H0e IS THE SHARP CASE AND IT IS WORTH STATING AGAINST MYSELF: it asserts /Time/i over the result card's
//   innerText, and innerText is COMPLETE on a visually clipped element - so H0e passes over a bundle on which the
//   player reads 'Tim'. That is this project's own 'a container is not its contents' rule (#395) and 'assert WHICH
//   THING DID THE CUTTING' (#387). H0e is an arrival check, not a rendering assertion, and must not be cited as one.
//
// ── WHAT IT COSTS, priced rather than left implicit [#488 antagonists A8 / B6] ───────────────────────────────
//   Block H adds a FOURTH real 60-second clock flag to a gate that already pays three: ~+75s, about +18% on gate 65
//   and about +1.5% on a 56-section suite. Three open jobs name the suite's 88-minute length as the binding
//   constraint on this project (the-only-route-to-a-push-is-an-85-minute-suite-this-container-does-not-reliably-
//   survive-2026-10-06 among them), so the cost is real and small and is recorded rather than absorbed silently.
//
// 730x375 IS NOT IN lib.js's GEOS AND IS PASSED AS A LITERAL {w,h}: L.launch already accepts an object
// (lib.js:236, `typeof opts.geo==='object'`), so this block adds an input while touching ONE file and leaves the
// shared geometry table alone [R44].
const LAND={w:730,h:375,safe:'',label:'730x375 = landscape'};
const vp=(b)=>b.page.evaluate(()=>({w:innerWidth,h:innerHeight}));

async function blockH(){
  const b=await L.launch({geo:L.geoKey(LAND),name:'65H'});await b.open();
  const v=await vp(b);
  L.say(v.w===730&&v.h===375,'H00 INSTRUMENT: the viewport really is 730x375 landscape',v);
  await ppClock(b);
  for(const [f,t] of [['d2','d4'],['e7','e5'],['d4','e5'],['a7','a6'],['e5','e6'],['b7','b6'],['e6','f7'],['e8','e7']]) await b.move(f,t,200);
  const p0=await plies(b);
  // THE INSTRUMENT COMES FIRST AND IT IS NOT A FORMALITY HERE. Every assertion below is about something being
  // ABSENT or INERT, and #385's rule is that such a claim is vacuous unless presence was proved first. In
  // landscape it is also the thing most likely to break: the New Game sheet, the clock chips and ▶ Start game
  // all have to be reachable in a 375px-tall window before a promotion can be reached at all.
  L.say(p0===8,'H0a the 8-ply promotion position was reached in landscape',{plies:p0,row:await row(b)});
  await b.move('f7','g8',400);
  const up=await picker(b);
  L.say(!!up&&up.n===4&&up.enabled===4,'H0 INSTRUMENT: the picker is up with four enabled buttons on the LIVE landscape game',up);
  // H0b: and every one of those four is actually ON the 375px-tall screen. This is the assertion the
  // "geometry-independent by construction" reading cannot make for itself.
  let offs=null;
  if(up){
    offs=await b.page.evaluate(()=>{
      const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');
      if(!ov)return null;
      return [...ov.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;})
        .map(x=>{const r=x.getBoundingClientRect();
          return {glyph:(x.innerText||'').trim(),top:Math.round(r.top),bottom:Math.round(r.bottom),left:Math.round(r.left),right:Math.round(r.right),
                  off:(r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth)};});
    });
  }
  // THE COUNT IS PART OF THE ASSERTION, and the first version of this line left it out [#488 antagonist A, veto 1].
  // It read `offs?offs.filter(x=>x.off).length:-1`, which covers offs===null (no overlay) and NOT offs===[].
  // An empty array filters to length 0, so offCount===0 and this PASSED - on a picker whose buttons had collapsed
  // to zero size or gone display:none, i.e. THE PLAYER WHO CANNOT CHOOSE A KNIGHT, which is the exact failure the
  // paragraph above says H0b exists for. The selector at :437 filters to width>1&&height>1, so the degenerate case
  // the measurement is about is excluded from the set being measured: this project's standing trap, the eleventh
  // costume - the check and the thing being checked were the same object.
  const offCount=(offs&&offs.length===4)?offs.filter(x=>x.off).length:-1;
  L.say(offCount===0,'H0b all FOUR promotion buttons exist and are fully inside the 730x375 viewport',{offCount,n:offs?offs.length:null,vp:v,boxes:offs});
  let LAND_CENTRES=up?up.centres:null;
  const pDuring=await plies(b);
  L.say(pDuring===8,'H0c opening the picker commits no move in landscape',{plies:pDuring});
  const takenBefore=await taken(b);
  const ms=await waitFlag(b,140000);
  L.say(ms!==null,'H0d White'+"'"+'s clock flagged with the picker open, in landscape',{ms});
  const cd=await card(b);
  L.say(/Time/i.test(cd||''),'H0e the landscape game ended on time',{card:cd});
  // H1: THE HEADLINE, at the geometry the job named and #439 did not visit
  const after=await picker(b);
  L.say(after===null,'H1 [730x375] the picker is GONE once the result card exists',after||'absent');
  await b.shot('488-65-H1-picker-at-flag-landscape');
  const pFlag=await plies(b);
  // WHAT IS UNDER THAT COORDINATE IN LANDSCAPE IS NOT CHARACTERISED BY ANYONE [#488 antagonist A, concern 7].
  // In portrait the queen button's centre sits over the board; at 730x375 the board caps near 216px wide (gate
  // 62's own constant) and the picker card is centred, so ~(247,201) is chrome nobody has named. If a later layout
  // change puts Rematch or More there, H2 reddens for a reason that has nothing to do with this defect - a false
  // P0 of exactly the class this project keeps filing. So the payload records WHAT THE FINGER HIT rather than
  // leaving the next reader to re-derive it. This is evidence, not an assertion: it cannot redden on its own.
  let hitAt=null;
  if(LAND_CENTRES&&LAND_CENTRES.length){
    hitAt=await b.page.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);
      return e?{tag:e.tagName,ct:e.getAttribute&&e.getAttribute('data-ct'),txt:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,40)}:null;},LAND_CENTRES[0]);
    await b.page.mouse.click(LAND_CENTRES[0][0],LAND_CENTRES[0][1]);await b.page.waitForTimeout(700);
  }
  const pTap=await plies(b),rTap=await row(b);
  L.say(pTap===pFlag,'H2 [730x375] a tap where the queen button was appends no move',{before:pFlag,after:pTap,row:rTap,tapLandedOn:hitAt,at:LAND_CENTRES&&LAND_CENTRES[0]});
  L.say(!PROMO65.test(rTap||''),'H2a [730x375] the move row carries no promotion played after the result',{row:rTap});
  const takenAfter=await taken(b);
  L.say(takenAfter===takenBefore,'H2b [730x375] the captured-material readout is unchanged by that tap',{before:takenBefore,after:takenAfter});
  L.say(b.errs.length===0,'H3 no console errors in the landscape flag block',{errs:b.errs.length});
  await b.close();
}

// ── I: vs COMPUTER AT A CLOCK FLAG, BOTH GEOMETRIES. The opponent axis of the job's own `case`. ───────────────
// jobs/a-pawn-can-be-promoted-into-a-game-that-already-ended-on-time-2026-09-30 carries a FOUR-cell input spec,
// {375x730, 730x375} x {Pass & Play, vs Computer}. Block A drove portrait/Pass&Play, block H drove
// landscape/Pass&Play, and BOTH vs-Computer cells were open with a measured blocker recorded by #488.
//
// ── WHAT THIS BLOCK COVERS, STATED IN THE UNIT THE REMAINDER IS COUNTED IN, AND IT IS NOT THE PICKER ─────────
// BE PRECISE, because #488's antagonist B had to correct that run for mixing up axes and cells, and the same
// trap is wider here. The `case` field asks for TWO things: (i) the DIALOG is gone once the result card exists,
// and (ii) a tap where its pieces were changes nothing. BOTH REQUIRE A PROMOTION, AND THIS BLOCK REACHES NO
// PROMOTION. So this block does NOT close either vs-Computer cell of that spec, and nothing below should be
// cited as having done so. What it DOES close is a different cell of the input space that no gate had entered:
// THE CLOCK-FLAG BOARD PATH AGAINST THE ENGINE. The existing coverage either flags with no engine (B1 is
// clock-flag x Pass & Play) or faces the engine with no clock (C1 is resign x vs Computer); the diagonal - the
// engine present AND the ending produced by the clock - was driven by nothing, at either geometry.
//
// ── WHY THERE IS NO PROMOTION HERE, MEASURED OVER SIX PROBES RATHER THAN ASSERTED ────────────────────────────
// #488 left this cell with a real blocker: chess.jsx:189 scores every candidate as
// `v+(Math.random()-0.5)*randomness`, so the bot's replies are not reproducible and R36 forbids admitting a
// non-deterministic test. It named two ways out, "a seeded engine or a fixture route".
// THE SEEDED-ENGINE HALF IS SOLVED AND IT IS NOT THE BINDING CONSTRAINT. `eloParams` (chess.jsx:1490) is
// `r=max(0,round((1850-elo)*0.075))`, which is 0 only from elo 1844 up (integer elo: (1850-elo)*0.075 < 0.5
// needs elo > 1843.33), and it is 101 for Pip at 500. TWO FIGURES IN THE FIRST DRAFT OF THIS PARAGRAPH WERE
// WRONG AND ARE CORRECTED HERE ON ANTAGONIST A'S VETO [#495, R18], because this paragraph exists to be RELIED
// ON by the next run and a wrong premise written for that purpose is CLAUDE.md's #433 exactly:
//   (i) it said "elo>=1500 takes the Stockfish branch". THE THRESHOLD IS 1320, not 1500:
//       chess.jsx:3670 is `if(sfRef.current&&sfReadyRef.current&&cpuElo>=1320){`. 1500 is a DIFFERENT number
//       on a DIFFERENT line - the movetime cut at chess.jsx:3709,
//       `const _mvTime=(cpuElo<1500?1100:cpuElo<2000?1900:2600);` - and the wrong one was copied in.
//   (ii) it said the built-in engine's randomness "is never 0 on the built-in-engine branch (elo<=1300)".
//       That is true of the elo RANGE but false of the BRANCH: the branch also requires the worker, and the
//       handshake-failure path at chess.jsx:3705-3708 falls back to the built-in engine for ANY elo up to
//       ELO_MAX=2400 (chess.jsx:1488), where r IS 0 from 1844 up. So a deterministic built-in engine is
//       reachable with no worker, which the original sentence denied.
// NONE OF THIS CHANGES THE CONCLUSION - Pip at 500 is r=101 and d=1, so the bot this block faces is random and
// fast - but the premise is what a later run would build on, so it is corrected rather than left standing. But the
// harness can pin it from outside the bundle: `b.ctx.addInitScript` replacing Math.random with a seeded LCG
// before the app loads makes the built-in engine fully deterministic, touching no app code. That works.
// WHAT DOES NOT WORK IS REACHING A PROMOTION AT ALL, and determinism was never the obstacle: CONTROLLABILITY
// was. MEASURED in this run across six discovery probes (scratchpad disc.js..disc6.js) over 17 games, seeded and
// unseeded, driving White through the app's own taps and letting the app judge every move's legality:
//   * a greedy "advance the most advanced pawn" raid    -> blocked, then White mated on ply 46
//   * a single-file raid with a knight shuffle for tempo -> a2-a6 then STUCK for 18 plies: a7 held a black pawn
//     and b7 was empty, which is the rook-file block, and no promotion is possible on that file ever again
//   * a queenside raid keeping White's king shelter home -> stalemate on ply 58
//   * a seed sweep, 6 seeds x 2 file sets = 12 games      -> ZERO promoted (promotion-seed-sweep.log)
// A pawn cannot be walked to the eighth rank against even a 500-Elo opponent by any heuristic cheap enough to
// live in a gate, because the bot has to COOPERATE and it cannot be made to. Seeding fixes reproducibility and
// does nothing about that. So the honest position is: the promotion route into a vs-Computer game needs a
// position fixture the app does not offer (there is no FEN entry in play setup - `pp-mate` reaches its mate by
// playing fool's mate move by move), and that is a feature-sized piece of work, not a line in this gate.
// IT IS NAMED ON THE JOB rather than left here, and the NOT CHECKED list below carries it.
// [SUPERSEDED, #557 QA27: the board scan starts a game against the computer from a position, on the sheet's clock (gate 63 block F has used it
// since #549), and block M reaches the picker that way. What stands is that no game from the START position gets there.]
//
// ── SAY THE UNIT, BECAUSE "22 ASSERTIONS" WAS NEVER ONE [#495, both antagonists, independently] ─────────────
// This block emits TEN assertions at TWO geometries = 20 PASS lines (eleven and 22 before I2 was deleted above).
// Of the ten, SIX are instruments or preconditions (I00, I0a, I0b, I0c, I0d, I0e) and one is a console-error
// check, so the block carries THREE defect assertions - I1, I1b, I1c - and all three read the SAME DOM node,
// [data-ct="play-moverow"], at two different times. So the reds on the control are ONE defect x TWO geometries
// x THREE views of one scalar, not six independent findings. That is the 15-gallery-playall pattern CLAUDE.md
// records as "two of which are the same measurement written twice", and it is stated here rather than left for
// a reader to divide out. BLOCK I READS NO PAINT AND NO BOARD: `taken()`, the captured-material instrument
// block A uses, is defined at the top of this file and is deliberately NOT used here.
//
// ── WHAT MAKES I1 ABLE TO FAIL, and the control is the same two lines every other block here reverts ─────────
// THE RECIPE, verbatim, against chess.jsx as this gate ships (the bundle is on no disk, so the source edit is
// the reproducible artefact). In a scratch copy, revert BOTH guards, then `CT_OUT=<path> gates/build.sh '#NNN'`:
//   (1) chess.jsx:4634  delete  if(modeRef.current==='play'&&playEndRef.current)return;        (inside doMove)
//   (2) chess.jsx:5017  delete  if(modeRef.current==='play'&&playEndRef.current)return false;  (humanCanMove)
// AND THE MIRROR CASE, WHICH THE FIRST DRAFT DID NOT STATE AND WHICH IS THE WORSE OF THE TWO [#495,
// antagonist B]. Reverting (2) chess.jsx:5017 ALONE leaves doMove's own guard in place, so the commit is still
// refused, the ply count and the move row never move, and EVERY assertion in this block - and in blocks A, B,
// C, D, E, G and H - STAYS GREEN. What the player gets is a dead board that still LIFTS the piece and PAINTS
// its legal targets, because onPtrDown is humanCanMove's only caller (chess.jsx:5034) and it writes
// UI.current={sel,tgts,...} before doMove is ever consulted. CONFIRMED BY GREP, not assumed: no file in
// gates/regress reads selection or target highlighting, so chess.jsx:5017 has NO negative control anywhere in
// this suite, this block included. It IS reachable - each square paints `isSel` and `tgt` as child divs at
// chess.jsx:8517-8518 - so the assertion is possible, and it is filed as its own job rather than improvised
// here, because a new assertion is worth nothing without its own single-revert control bundle.
// [SUPERSEDED, #548 and #549 item (4)]: that job was built. Blocks K and KF below now read the target dots AND the HL_SEL
// selection overlay after a resignation and after a real clock flag, and the single-revert control for (2) is recorded in
// their CONTROL-RECORD lines - so (2) HAS a negative control now. The paragraph above is kept as the reason they exist.
//
// BOTH are required and that is the point of the pair: (2) alone stops the piece being lifted, so reverting only
// (1) leaves the tap refused earlier and I1 stays green over a bundle whose committer is wide open. Run it as:
//   CT_APP=<bundle> CT_B65=I node gates/regress/65-promotion-after-gameover.js
// THE MEASURED RESULT, so the recipe carries its numbers rather than promising them [#411/#412]:
//   SHIPPED  app.js md5 c84bfbeb53e2 (= origin/main's #494 bundle):  block I  22 pass /  0 fail  [11 assertions]
//   CONTROL  md5 99034453392e (the two lines above reverted):        block I  16 pass /  6 fail  [11 assertions]
//   THOSE TWO ROWS ARE THE ELEVEN-ASSERTION BLOCK AS IT WAS ACTUALLY RUN, md5-pinned, and they are kept rather
//   than edited away. RE-MEASURED AFTER THE I2 DELETION, same two bundles, same command:
//   SHIPPED  5a098cd24dae:  block I  20 pass /  0 fail  [10 assertions]  <- THE BUNDLE THAT SHIPS
//   CONTROL  99034453392e:  block I  14 pass /  6 fail  [10 assertions]
//   THE RE-MEASUREMENT IS ON 5a098cd24dae AND NOT ON #494's BUNDLE, DELIBERATELY [#495, antagonist B]: B noted
//   that the 22/0 rows above were taken on c84bfbeb53e2 and that THE COMMITTED BYTES HAD NEVER BEEN BLOCK-I'd
//   before the push. They have now. The six reds are I1/I1b/I1c at both geometries, every instrument green.
//   THE SIX REDS ARE I1, I1b AND I1c AT BOTH GEOMETRIES, and every instrument - I00, I0a, I0b, I0c, I0d, I0e -
//   plus I2 and I3 stays GREEN on both bundles. So the control crosses the threshold the assertions draw rather
//   than merely disturbing the mechanism [CLAUDE.md, #384 and #416]: on the control the board ACCEPTED d2-d4
//   after the flag and the row reads '1.e4 1...Nf6 2.d4' at 375x730 and '1.e4 1...Nc6 2.d4' at 730x375 - a move
//   written into a game that had already ended on time. The instruments staying green is what says the reds are
//   the defect and not a broken probe; the bot's reply differs between the two geometries (Nf6 and Nc6) and
//   nothing asserts which, which is the invariance recorded at the head of this block.
//
// ── WHAT THIS BLOCK DOES NOT COVER, said against itself [#405, and the empty-denominator rule] ───────────────
//   * THE PICKER, in vs Computer. See above; it was the job's remainder until #557, and block M drives it.
//   * applyMv's OWN GUARD, chess.jsx:3662 `if(playEndRef.current){setThinking(false);return;}`, which is the one
//     mechanism that is genuinely vs-Computer-only: the bot's queued reply landing after the game has ended.
//     I1b DOES redden on this block's control, so it is a real assertion - but it CANNOT TELL THAT GUARD APART
//     from the one I1 already covers, and the distinction is the whole point. At the flag it is WHITE's turn, so
//     no search is in flight, and the effect at chess.jsx:3657 already carries `playEnd` in its own early
//     return, so nothing is ever pending for :3662 to refuse in this state: reverting :3662 alone leaves every
//     assertion in this block green. Driving it needs the game to END DURING a search - the bot's own clock
//     expiring mid-think - which is a race, and a racy assertion is worse than no assertion [R36]. So I1b must
//     not be cited as cover for :3662, which has NO control anywhere in this suite.
//     THE FIRST DRAFT OF THIS BLOCK LABELLED I1b "OBSERVATION (no negative control)" IN ITS OWN ASSERTION TEXT.
//     That was FALSE and the control is what caught it [R18]: I1b went red at BOTH geometries on bundle
//     99034453392e, because the move the tap committed is still on the row 2.2s later. A label asserting an
//     assertion cannot fail, printed on a line that then fails, is worse than no label - it would have taught
//     the next reader to discount a real red. Withdrawn, and the honest limit is the paragraph above.
//   * Every assertion here reads a COUNT or TEXT. Nothing reads paint, width or position, so this block says
//     nothing about landscape rendering - the same limit block H recorded, and the four open landscape P1s it
//     names are no more covered by this block than by that one.
//
// ── WHAT IT COSTS, priced rather than absorbed [#488 antagonists A8 / B6] ────────────────────────────────────
//   Two more real 60-second clock flags, one per geometry: ~+125s, taking gate 65's four flags to six. That is
//   about +2% on a 58-section suite whose length three open jobs name as the binding constraint on this project.
//   Recorded rather than hidden. It buys the only cell of the geometry x opponent grid that had no coverage at
//   either geometry, and the setup is deliberately 1.e4-and-wait so the cost is the clock and nothing else.
//
// NO PRNG IS SEEDED IN THIS BLOCK, DELIBERATELY, and this is the simplification worth keeping: not one assertion
// below depends on WHICH move the bot chose, only that it moved.
// AND THE EVIDENCE FOR THAT IS BETTER THAN "TWO IDENTICAL RUNS", WHICH IS WHAT THE FIRST DRAFT CLAIMED AND IS
// BOTH WEAKER AND WRONG [#495, antagonist A]. Across the six block-I runs made while building and controlling
// this block THE BOT PLAYED FIVE DIFFERENT REPLIES to 1.e4 - Nf6, d5, Nc6, e6 and h6 - and the verdict vector
// was identical every time: 20/0 on the shipping bundle, 14/6 on the control, the same six reds. Two runs that
// agree because the bot repeated itself would show nothing; five different replies with one verdict is the
// invariance this paragraph asserts, measured. (It also means I1's d2-d4 was accepted as legal after five
// distinct black first moves, which is the empirical half of the legality argument below.) I0a asserts the reply arrived; everything after
// the flag asserts that NOTHING moves. So the block is invariant to the bot's choice and is deterministic under
// R36 without pinning the engine at all - which also means it cannot be broken by a future change to the
// engine's eval, move ordering or styleBias. The seeded-LCG fixture is written up above because it is the part
// of #488's blocker that IS solved and the next run should not re-derive it, not because this block needs it.
// #544. THE TOKEN IS A KEY AND NOTHING ELSE, AND IT USED TO BE THE DISCRIMINATOR. This read
// `const isLand=geoKey!=='kunal730'` and then launched `isLand?LAND:'kunal730'`, so ANY token but that one
// literal - the correct 375x761 included - routed the portrait case into the landscape branch, and the
// landscape branch ignores its argument and launches LAND. I00, the instrument that exists to catch exactly
// that, was built from the same `isLand`, so it asserted the viewport it had been TOLD to expect rather than
// the one it got: the check and the thing being checked were the same TOKEN.
// CONTROLLED AT #496 by the external UAT challenger, twice on one bundle: the one-token swap the 761 migration
// prescribes printed 'I00 [730x375]' TWICE, deleted the portrait run, and the gate still read 20 pass / 0 fail.
// Identical verdict, identical count, half the coverage. Now every one of the four derived values - the
// orientation, the tag, the launched geometry and I00's expected rect - comes from GEOS, so a rename moves
// them together or is caught by gates/audit/r19-phone-geometry.sh A4.
// 'land' is NOT a GEOS key (LAND is a literal at :566), which is why the fallback is needed and is not slack.
// jobs/the-geometry-token-is-a-control-flow-discriminator-so-the-761-migration-stays-green-while-deleting-coverage-2026-10-08
async function blockI(geoKey){
  const G=L.GEOS[geoKey]||LAND;
  const isLand=G.w>G.h;
  const tag=G.w+'x'+G.h;
  const b=await L.launch({geo:L.geoKey(isLand?LAND:geoKey),name:'65I-'+(isLand?'land':'port')});await b.open();
  const v=await vp(b);
  L.say(v.w===G.w&&v.h===G.h,'I00 ['+tag+'] INSTRUMENT: the viewport really is '+tag,v);
  await P.states['cpu-clock-m0'](b);
  await b.settle(500);
  // I0a IS THE INSTRUMENT AND THE OVER-APPLICATION CONTROL IN ONE, and without it everything below is vacuous
  // [#385: assert X was PRESENT before asserting it absent]. It proves three things at once: the vs-Computer
  // game actually started at this geometry (the New Game sheet, the 1 min chip and Start are all reachable in a
  // 375px-tall window), the board accepts a human move, AND THE ENGINE IS RUNNING AND REPLIED. If the fix ever
  // over-applied and froze the bot, this is the assertion that goes red.
  const pStart=await plies(b);
  await b.move('e2','e4',0);
  let pReply=pStart;
  for(let w=0;w<40;w++){await b.page.waitForTimeout(150);pReply=await plies(b);if(pReply>=2)break;}
  L.say(pReply===2,'I0a ['+tag+'] INSTRUMENT: the game is LIVE, White moved and THE BOT REPLIED',{plies:pReply,row:await row(b)});
  L.say((await card(b))===null,'I0b ['+tag+'] INSTRUMENT: no result card while the game is live',{card:await card(b)});
  const rowBefore=await row(b);
  const pBefore=await plies(b);
  // Now simply wait. It is White's move and White never moves again, so White's clock runs out.
  const ms=await waitFlag(b,140000);
  L.say(ms!==null,'I0c ['+tag+'] White'+"'"+'s clock flagged with the engine as opponent',{ms});
  const cd=await card(b);
  L.say(/Time/i.test(cd||''),'I0d ['+tag+'] the vs-Computer game ended ON TIME',{card:cd});
  L.say(/Rematch/.test(await ctrls(b)),'I0e ['+tag+'] the control row swapped to the game-over set',{});
  // I1 THE HEADLINE: the diagonal nothing covered - the engine present AND the ending produced by the clock.
  // d2-d4 is chosen because it is legal after 1.e4 and ANY single black reply: no black piece can reach d3 or
  // d4 in one move, and black cannot give check in one move, so this does not depend on what the bot played.
  await b.move('d2','d4',600);
  const pAfter=await plies(b);
  L.say(pAfter===pBefore,'I1 ['+tag+'] the board refuses a legal move after a clock flag, vs COMPUTER',{before:pBefore,after:pAfter,row:await row(b)});
  // I1b: the ending must still hold 2.2s later. This DOES redden on the control (the committed move is still on
  // the row), so it is a real assertion - but it cannot distinguish applyMv's :3662 guard from doMove's, and
  // :3662 is uncontrolled everywhere in this suite. See the NOT COVERED note above; do not cite it for :3662.
  await b.settle(2200);
  const pSettled=await plies(b);
  L.say(pSettled===pBefore,'I1b ['+tag+'] the ending still holds 2.2s later - no move has appeared',{before:pBefore,after:pSettled});
  L.say((await row(b))===rowBefore,'I1c ['+tag+'] the move row is byte-identical to what it was before the flag',{before:rowBefore,after:await row(b)});
  // I2 WAS HERE AND IT HAS BEEN DELETED ON ANTAGONIST B'S VETO [#495]. It read
  //   L.say((await picker(b))===null,'I2 no promotion picker is on screen in this state', ...)
  // and IT COULD NOT FAIL. This block plays 1.e4, one bot reply, a 60-second flag and one tap on
  // d2-d4: no pawn ever comes within six ranks of the eighth, so the `position:fixed` overlay whose
  // text starts "Promote to" cannot exist in ANY state this input reaches, on ANY bundle. It logged
  // [absent] on the shipped bundle AND on the control, and the first draft of this header presented
  // that as a virtue. It is the fourth vacuity shape in CLAUDE.md's list - the thing it asserts
  // absent was never present - and it is the rule A0, B0 and H0 enforce on themselves three times in
  // this same file. Uniquely, it could not be given an instrument: a picker here is the very thing
  // the block says is unreachable. THE HARM WAS CONCRETE AND IT IS WHY THIS IS A DELETION AND NOT A
  // RE-WORDING: a line reading "no promotion picker is on screen" printed twice in a block headlined
  // vs-COMPUTER, inside a gate whose own NOT CHECKED list says the vs-Computer PICKER CELL IS STILL
  // OPEN, tells a reader scanning the log for "is the picker covered against the engine?" that it is.
  // The prose said open; the log said PASS. That is the mirror image of the I1b label this same build
  // withdrew, for the same reason. The picker's absence here is recorded in the NOT CHECKED list,
  // which is where a thing nothing drove belongs.
  L.say(b.errs.length===0,'I3 ['+tag+'] no console errors in the vs-Computer flag block',{errs:b.errs.length});
  await b.shot('495-65-I1-cpu-flag-'+(isLand?'land':'port'));
  await b.close();
}

// ════════════════════════════════════════════════════════════════════════════════════════════════
// BLOCK J - #496. WHICH SIDE'S PIECES THE PROMOTION PICKER DRAWS.
// jobs/auditor-433-two-smaller-game-over-states-2026-09-29, finding 1, raised by the #433 auditor pass:
// "Black's promotion picker is drawn in White's pieces."
//
// WHY IT LIVES IN THIS FILE AND NOT A NEW ONE, said plainly because the filename does not cover it.
// This gate is named after the #439 after-game-over defect and this block is about a LIVE promotion, so
// the name is a poor fit. It is here anyway for three reasons, in order of weight: this file already owns
// the only `picker()` locator and the only `pieceAt()` sprite reader in the suite, and block E already
// drives a live promotion end to end, so a new file would have copied all three; gate 65 is already
// `required` in gates/gate-manifest.tsv, where a new file would need a manifest row and gates/verify-log.sh
// REFUSES a log reporting an unlisted gate, so a new gate is not a free addition; and the subject of both
// blocks is the same overlay. If this file is ever split, J goes with the picker and not with the clock.
//
// THE DEFECT, read off the source before it was touched and then measured on a control bundle rather than
// argued. chess.jsx picked a glyph SET correctly by side -
//     const col=promo.g.turn; const gl={w:{q:'♕',...},b:{q:'♛',...}}[col]
// - and then painted it with a hard-coded `color:'#fff'`. So BOTH sets came out white: Black's solid
// glyphs rendered as filled WHITE silhouettes next to a board drawing Black in dark sprites. The #433
// auditor's own numbers are the tell that it is a COLOUR defect and not a shape one - bright(>170) 2.0%
// for White against 3.6% for Black on the identical 273x114 crop - the two differed in FILL, not in hue.
// The second half of that finding is that the picker used text glyphs at all, so it ignored whichever of
// the four piece skins the player had chosen. One change closes both: render the board's own `Piece`.
//
// HOW THIS IS MEASURED, AND WHY NOT WITH PIXELS. A luminance scan is the obvious instrument and it is the
// weaker one here. CLAUDE.md records a pixel scan on this app reading the BACKGROUND as the ink because the
// threshold's polarity was wrong on a dark theme, and it tells you to derive the threshold from the crop's
// own min and max. All true, and avoidable: the board already identifies a piece by its OWN SPRITE, which
// is what `pieceAt` reads, so the question "is the picker showing Black's queen?" has an exact answer that
// needs no threshold at all - compare the picker's <img> src against the sprite the BOARD uses for a black
// queen, read off d8 at the start position. That is this project's own "cross-check against whatever else
// on screen shows the same quantity" rule, with the second readout being the board itself, and it is not
// circular: the board's sprite is not fed by the picker.
//
// THE TRAP I WROTE AND THEN DID NOT SHIP, recorded because it is the one this suite keeps paying for.
// The natural third assertion is "the picker's queen is NOT the white queen sprite", which states the
// defect in the words the job uses. It is VACUOUS ON THE BROKEN BUNDLE: there is no <img> there at all,
// so `src !== whiteQueen` is satisfied by `null !== whiteQueen` and the assertion passes loudest on the
// one bundle in existence where the screen does exactly what the job complains about. That is #432's
// "a check that reads only what the fix added cannot see the defect the fix removes" and #398's
// absorbed-overrun, in one line. So the colour claim is carried by the POSITIVE identity (J2) with the
// two sprite sets proved DIFFERENT in their own assertion first (J0c), and the "draws text, not a piece"
// half is a SEPARATE assertion (J3) rather than a conjunct, per the non-empty-denominator rule.
//
// NEGATIVE CONTROL, MEASURED BOTH DIRECTIONS at both geometries. Control bundle md5 4c7585a3697f, built
// from this tree by reverting exactly the two edited regions of chess.jsx (the `gl` map and the button's
// `fontSize/color/{gl[pt]}`), everything else identical:
//     SHIPPED bundle 01387f706cea :  24 pass / 0 fail.
//     CONTROL A, the ORIGINAL defect (main's chess.jsx, bundle 4c7585a3697f) : 16 pass / 8 fail - J1, J2, J3 and
//                J4 at both geometries. J1b PASSES on it, CORRECTLY: the old build's text glyph WAS the button's
//                accessible name, so that control cannot redden an assertion about a name it still had.
//     CONTROL C, for J1b alone (the 48c5ffa tree: image drawn, no aria-label, bundle cba731dce809) : 22 pass /
//                2 fail, the two reds being exactly J1b at both geometries with names ['','','',''].
//     Block JS carries its own control; see its header. THREE controls, because the three things this build
//     changed fail in three different places and one bundle cannot exercise all of them.
//   THE FIGURES ABOVE REPLACE '22 pass / 0 fail' AND '14 pass / 8 fail', WHICH WERE TRUE OF AN EARLIER TREE
//   [R18]. The count moved from 22 to 24 because J1b was added at both geometries on an upheld veto.
//   CORRECTED BY ITS OWN AUTHOR BEFORE THE PUSH [R18]: the first draft of this paragraph said the control
//   reddens "J1, J2, J3" - THREE assertions. It is FOUR, and 8 reds over the two geometries, because J4
//   reddens on the control as well: the broken bundle draws text glyphs for WHITE too, so "shows the board's
//   four WHITE sprites" is false there. J4's job as an over-application control is to catch a DIFFERENT
//   hypothetical - a fix hard-coded to black - and it happens to redden on this control too. Publishing 3
//   where the command prints 4 is #411's defect (a count with no scope) in the one paragraph a reader uses
//   to check the control, so it is corrected here rather than left to be rediscovered.
// and on the control every INSTRUMENT stays green - the position is reached, the picker opens 4/4 enabled
// at 52x52, the two queen sprites are readable and differ, 0 console errors - so the reds are the four
// assertions about the thing under test and nothing else. That is the property #385 asks for: assert the
// state was reached before asserting what is in it.
//
// J4 IS THE OVER-APPLICATION CONTROL AND IT IS NOT OPTIONAL. "Draw the black pieces" is satisfiable by
// hard-coding black, which would break White's picker and leave every assertion above green. J4 drives a
// WHITE promotion and requires the picker to show the board's four WHITE sprites, so the fix is pinned to
// being KEYED ON THE SIDE rather than to a constant.
//
// RUN IT AS:  CT_APP=<bundle> CT_B65=J node gates/regress/65-promotion-after-gameover.js
//
// NOT CHECKED, and these are holes rather than passes:
//   * THE SKIN HALF IS PROVED ONLY BY MECHANISM, NOT BY SWITCHING. J2 proves the picker reads the same
//     sprite source the board reads, which IS how a skin reaches it, but no assertion here changes
//     `ct_pieceSet` and re-reads the picker. A build that hard-coded PIECE_IMG would pass J1..J4 and still
//     ignore a skin. Driving the skin picker needs the look sheet, which this block does not open.
//   * THE `useFallback` BRANCH. With `ct_pieceSet='symbol'`, or after an image load failure, `Piece` draws
//     a text glyph again - correctly coloured by side ('#fff' against '#1a1a1a' with an inverted
//     text-shadow) - and NOTHING here enters that state, so J1 and J3 would both go red there by design.
//     That is a real uncovered branch and it is this app's documented "a code path chosen by the device"
//     shape, so it is named rather than implied.
//   * LANDSCAPE. J runs portrait only, at 375x730 and 320x568. Block H covers the picker's LAYOUT at
//     730x375 and says nothing about which side's pieces it draws.
//   * No assertion reads the knight or bishop's identity INDEPENDENTLY of the board's own read of that square:
//     J2 compares against sprites `pieceAt` took off a8/c8/b8, so a build that corrupted BOTH the picker and the
//     board identically would still pass. WITHDRAWN FROM THIS LIST BY ANTAGONIST B [R18]: the first draft said
//     'a transposition inside the set that preserved the four members would pass'. FALSE - J2 is
//     `JSON.stringify(imgs.srcs)===JSON.stringify([bq,br,bb,bn])`, an ORDERED array compare, so a picker drawing
//     n,b,r,q reddens it. The gate was understating its own coverage and disagreeing with TC-R51, which had it right.
// ════════════════════════════════════════════════════════════════════════════════════════════════
async function blockJ(geo){
  const g=L.GEOS[geo]?L.GEOS[geo].label:geo;
  const b=await L.launch({geo:L.geoKey(geo),name:'65J-'+geo});await b.open();
  await P.states['pp-m0'](b);

  // BOTH queen sprites off the START position, before a move, so J2 and J4 have a basis and J0c can
  // prove they are distinguishable at all. If these two were ever equal, J2 would be unfalsifiable.
  const bq=await pieceAt(b,'d8'), br=await pieceAt(b,'a8'), bb=await pieceAt(b,'c8'), bn=await pieceAt(b,'b8');
  const wq=await pieceAt(b,'d1');
  L.say(!!bq&&!!wq&&bq!==wq,'J0c ['+g+'] INSTRUMENT: the board\'s black and white queen sprites are both readable and DIFFERENT',
    {blackQueen:!!bq,whiteQueen:!!wq,differ:bq!==wq});

  // BLACK promotes. 1.d4 e5 2.c3 exd4 3.h3 dxc3 4.h4 cxb2 5.h5, then b2xa1 opens the picker with Black
  // to move. It is the mirror of block E's white line and White's h-pawn moves are the waiting moves.
  for(const [f,t] of [['d2','d4'],['e7','e5'],['c2','c3'],['e5','d4'],['h2','h3'],['d4','c3'],['h3','h4'],['c3','b2'],['h4','h5']])
    await b.move(f,t,220);
  const rB=await row(b);
  L.say(/cxb2/.test(rB||''),'J0a ['+g+'] the black pawn reached b2, so a black promotion is one move away',{row:rB});
  await b.move('b2','a1',500);
  const up=await picker(b);
  // #496 the SIZE is in the predicate and not merely in the payload. Both antagonists caught the prose
  // ("the picker opens 4/4 enabled at 52x52") attributing a figure to an assertion that only PRINTED it -
  // the register-against-executable drift this project keeps paying for. Now it is asserted or it is not said.
  L.say(!!up&&up.n===4&&up.enabled===4&&up.boxes==='52x52 52x52 52x52 52x52',
    'J0b ['+g+'] the picker is open with four enabled 52x52 buttons',up||'ABSENT');

  const imgs=up?await b.page.evaluate(()=>{
    const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');
    if(!ov)return null;
    const btns=[...ov.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});
    return {srcs:btns.map(x=>{const i=x.querySelector('img');return i?i.src:null;}),
            texts:btns.map(x=>(x.innerText||'').trim()).join('')};
  }):null;

  const nImg=imgs?imgs.srcs.filter(Boolean).length:0;
  L.say(nImg===4,'J1 ['+g+'] all FOUR picker buttons draw a PIECE IMAGE rather than a text glyph',
    {withImage:nImg,of:imgs?imgs.srcs.length:0});
  L.say(!!imgs&&JSON.stringify(imgs.srcs)===JSON.stringify([bq,br,bb,bn]),
    'J2 ['+g+'] the picker shows the BOARD\'S OWN four BLACK sprites, in order q r b n - so Black is offered Black\'s pieces',
    {matches:!!imgs&&JSON.stringify(imgs.srcs)===JSON.stringify([bq,br,bb,bn]),
     firstIsBlackQueen:!!imgs&&imgs.srcs[0]===bq, firstIsWhiteQueen:!!imgs&&imgs.srcs[0]===wq});
  L.say(!!imgs&&imgs.texts==='','J3 ['+g+'] no picker button carries a text glyph',{texts:imgs?imgs.texts:null});
  // #496 J1b - UPHELD VETO FROM ANTAGONIST B. Drawing the piece as an <img alt=""> left the four buttons with NO
  // ACCESSIBLE NAME AT ALL: before this build the text glyph WAS the button's name, so a screen-reader user went
  // from "Queen, button" to "button, button, button, button". J3 above pins the empty-innerText state, so without
  // this assertion the suite would have REQUIRED the unlabelled picker and reddened any later build that fixed it.
  // aria-label is not innerText, so the two do not fight. The house style already labels every icon-only control
  // in chess.jsx (:5938, :5959, :6020, :6591, :6798, :7053, :7357, :7661); the picker was the exception.
  const names=await b.page.evaluate(()=>{
    const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');
    if(!ov)return null;
    return [...ov.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;})
      .map(x=>(x.getAttribute('aria-label')||x.getAttribute('title')||(x.innerText||'').trim()||''));
  });
  L.say(!!names&&names.length===4&&names.every(n=>n.length>0),
    'J1b ['+g+'] every picker button has a non-empty accessible name',{names});
  L.say(b.errs.length===0,'J5 ['+g+'] no console errors in the black-promotion block',{errs:b.errs.length});
  await b.shot('496-65-J-black-picker-'+geo);
  await b.close();

  // J4 THE OVER-APPLICATION CONTROL, in its own browser: a WHITE promotion must still show WHITE's pieces.
  {
    const c=await L.launch({geo:L.geoKey(geo),name:'65J4-'+geo});await c.open();
    await P.states['pp-m0'](c);
    const wq2=await pieceAt(c,'d1'), wr=await pieceAt(c,'a1'), wb=await pieceAt(c,'c1'), wn=await pieceAt(c,'b1');
    const bq2=await pieceAt(c,'d8');
    L.say(!!wq2&&!!bq2&&wq2!==bq2,'J4a ['+g+'] INSTRUMENT: the white sprites are readable and differ from the black queen',
      {whiteQueen:!!wq2,differ:wq2!==bq2});
    // block E's own line: 1.e4 d5 2.exd5 c6 3.dxc6 a6 4.cxb7 a5, then b7-a8
    for(const [f,t] of [['e2','e4'],['d7','d5'],['e4','d5'],['c7','c6'],['d5','c6'],['a7','a6'],['c6','b7'],['a6','a5']])
      await c.move(f,t,220);
    await c.move('b7','a8',500);
    const upW=await picker(c);
    L.say(!!upW&&upW.enabled===4,'J4b ['+g+'] the white promotion opens the picker',upW||'ABSENT');
    const iw=upW?await c.page.evaluate(()=>{
      const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');
      if(!ov)return null;
      const btns=[...ov.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});
      return btns.map(x=>{const i=x.querySelector('img');return i?i.src:null;});
    }):null;
    L.say(!!iw&&JSON.stringify(iw)===JSON.stringify([wq2,wr,wb,wn]),
      'J4 ['+g+'] CONTROL: a WHITE promotion shows the board\'s four WHITE sprites, so the fix is keyed on the SIDE and not hard-coded to black',
      {matches:!!iw&&JSON.stringify(iw)===JSON.stringify([wq2,wr,wb,wn]), firstIsWhiteQueen:!!iw&&iw[0]===wq2, firstIsBlackQueen:!!iw&&iw[0]===bq2});
    L.say(c.errs.length===0,'J4c ['+g+'] no console errors in the white-promotion control',{errs:c.errs.length});
    await c.shot('496-65-J4-white-picker-'+geo);
    await c.close();
  }
}

// ════════════════════════════════════════════════════════════════════════════════════════════════
// BLOCK JS - #496. THE SYMBOL PIECE SET, which is the branch that caught this build out.
//
// WHY IT EXISTS. My first version of the #496 fix rendered `Piece` into the picker and left the button's
// face as `rgba(var(--acr),.14)` over the #1f1f30 panel. With `ct_pieceSet='symbol'` - one of five chips in
// the look sheet, so an ordinary player setting - `_Piece` takes its `useFallback` branch and draws Black's
// glyph in #1a1a1a, a colour calibrated for a BOARD SQUARE. MEASURED in the browser on that face: ink
// rgb(26,26,26) on a composited rgb(39,48,71), CONTRAST 1.33:1 against a 3:1 floor. Before the build the
// same glyph was painted '#fff' there, about 12.5:1. So the fix traded "legible but the wrong colour" for
// "the right colour and invisible", and the commit, the source comment and USER-STORIES.md all asserted the
// opposite as fact - "so even the symbol set comes out right" - with nothing having measured it.
//
// BOTH BLIND ANTAGONISTS FOUND IT INDEPENDENTLY, from the diff door and from the shipped-surface door, in a
// run where they could not see each other. That is what the pair is for, and it is why this block exists
// rather than a line in a NOT CHECKED list: CLAUDE.md's #375 rule says that when a code path is chosen by a
// `ct_*` override the gate covers EVERY branch or it is not a gate, and ct_pieceSet is exactly such an override.
//
// WHAT IT ASSERTS, and the instrument is the composited background rather than the nearest opaque ancestor -
// the #432 error, where stopping at the first opaque layer returned 4.51 against a true 4.37 and put the
// threshold between the two readings. This walks every ancestor, compositing each rgba layer in order.
// It also prints the ink, the effective background and the layer list, so the next reader can see which
// number to believe instead of taking the ratio on trust.
//
// MEASURED BOTH DIRECTIONS at kunal730, and both figures are this block's own output rather than arithmetic:
//     SHIPPED bundle 01387f706cea (opposite-square face)     8 pass / 0 fail. black 13.84:1, white 4.24:1.
//     CONTROL bundle e25df6971f4b (the VETOED first version,  7 pass / 1 fail. black 1.33:1 - the single red is
//             built by reverting ONLY the button's face)      JS1 - while white reads 13.06:1 and JS2 stays GREEN.
//   THAT ASYMMETRY IS THE DEFECT'S OWN SHAPE and is why JS2 is not redundant: on the accent-tinted face WHITE was
//   always fine and only BLACK was lost, so a control that reddened both would have been measuring something else.
//   The composite is visible in the payload - ['rgba(91,155,213,0.14)','rgb(31,31,48)'] -> rgb(39,48,71) - so a
//   reader can re-derive 1.33 rather than trust it.
//   AND LOOK AT THE TWO RENDERS, do not only read the ratios: claude/agents/shots/496-RENDER-SYMBOL-VETOED-
//   firstversion-375x730.png and ...-SYMBOL-SHIPPED-375x730.png. On the vetoed one the glyph's FILL is invisible
//   and only its 2px white halo is perceptible, so a black piece reads as a faint WHITE outline - wrong colour and
//   barely there, which is worse than the defect this build set out to fix. On the shipped one it is a solid black
//   piece on a light square, as in any printed diagram.
// and the instruments - the symbol set is actually in effect, the picker opens 4/4, the glyphs are Black's -
// stay green on BOTH, so the red is the contrast assertion and nothing else.
//
// ONE GEOMETRY ONLY, kunal730, and that is a deliberate cost decision rather than an oversight: the contrast
// of an ink on a face has no viewport term - the same two colours composite to the same ratio at 320 as at
// 375 - so a second geometry would buy repetition, not coverage, and block J already launches four browsers.
// Stated because #411's rule is that a count with no scope cannot be checked.
//
// NOT CHECKED HERE: the other ELEVEN themes. This drives whatever theme the fresh store defaults to, and
// TH.light/TH.dark differ per theme. The twelve-theme table is computed in the commit message from THEMES
// (chess.jsx:1571) - black's worst case is 10.52:1 on Dragonstone and white's is 2.86:1 on Candy, the one
// cell under the floor, where the glyph carries its own '0 0 2px #000' outline. No assertion here covers
// a non-default theme, and switching themes needs the look sheet.
//
// RUN IT AS:  CT_APP=<bundle> CT_B65=JS node gates/regress/65-promotion-after-gameover.js
// ════════════════════════════════════════════════════════════════════════════════════════════════
// #496 String.raw IS LOAD-BEARING, and my own first version got it wrong in a way worth recording.
// This block is a TEMPLATE LITERAL handed to page.evaluate as a string, and in a template literal `\\(` is not
// an escape - it collapses to a bare `(`. So /rgba?\\(([^)]+)\\)/ arrived in the page as /rgba?(([^)]+))/, where the
// literal paren had become a CAPTURE GROUP: m[1] came back as '(219, 231, 240' and parseFloat('(219') is NaN,
// so every ratio was null. It was caught in one run because the assertion PRINTS its own inputs - the payload
// read effectiveBg 'rgb(NaN,231,240)' - which is this project's own rule from #432 ('make a ratio print its
// inputs so the next reader can see which of two numbers to believe') earning its keep inside the gate that quotes it.
const CONTRAST=String.raw`(()=>{
  const parse=(s)=>{const m=(s||'').match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(',').map(x=>parseFloat(x));return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1};};
  const over=(fg,bg)=>({r:fg.r*fg.a+bg.r*(1-fg.a),g:fg.g*fg.a+bg.g*(1-fg.a),b:fg.b*fg.a+bg.b*(1-fg.a),a:1});
  const lin=(c)=>{c/=255;return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);};
  const lum=(c)=>0.2126*lin(c.r)+0.7152*lin(c.g)+0.0722*lin(c.b);
  const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');
  if(!ov)return null;
  const btns=[...ov.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});
  const b0=btns[0]; if(!b0)return null;
  const inner=b0.firstElementChild;
  const layers=[]; let el=b0, eff=null;
  while(el){const c=parse(getComputedStyle(el).backgroundColor);
    if(c&&c.a>0){layers.push(getComputedStyle(el).backgroundColor);
      eff = (eff===null)? c : over(eff,c);
      if(c.a===1)break;}
    el=el.parentElement;}
  if(eff&&eff.a<1)eff=over(eff,{r:255,g:255,b:255,a:1});
  const ink=parse(getComputedStyle(inner||b0).color);
  const L1=Math.max(lum(ink),lum(eff)), L2=Math.min(lum(ink),lum(eff));
  return {n:btns.length, text:btns.map(x=>(x.innerText||'').trim()).join(''),
          imgs:btns.filter(x=>x.querySelector('img')).length,
          ink:getComputedStyle(inner||b0).color, effectiveBg:'rgb('+Math.round(eff.r)+','+Math.round(eff.g)+','+Math.round(eff.b)+')',
          layers, ratio:+(((L1+0.05)/(L2+0.05)).toFixed(2))};
})()`;

async function blockJS(){
  const geo='kunal730', g=L.GEOS[geo].label;
  // BLACK promotes, with the symbol set selected before the app loads.
  const b=await L.launch({geo:L.geoKey(geo),name:'65JS',store:{ct_pieceSet:'symbol'}});await b.open();
  await P.states['pp-m0'](b);
  const boardImgs=await b.page.evaluate(()=>{
    const gg=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
    let best=null;for(const e of gg){const r=e.getBoundingClientRect();if(r.width<40)continue;if(!best||r.width>best.w)best={w:r.width,el:e};}
    return best?best.el.querySelectorAll('img').length:-1;});
  L.say(boardImgs===0,'JS0a ['+g+'] INSTRUMENT: the SYMBOL set is actually in effect - the board draws no piece images',{boardImgs});
  for(const [f,t] of [['d2','d4'],['e7','e5'],['c2','c3'],['e5','d4'],['h2','h3'],['d4','c3'],['h3','h4'],['c3','b2'],['h4','h5']])
    await b.move(f,t,220);
  await b.move('b2','a1',500);
  const m=await b.page.evaluate(CONTRAST);
  L.say(!!m&&m.n===4,'JS0b ['+g+'] INSTRUMENT: the picker opened with four buttons in the symbol set',m||'ABSENT');
  L.say(!!m&&m.imgs===0&&m.text==='♛♜♝♞',
    'JS0c ['+g+'] INSTRUMENT: the fallback branch is the one under test - four BLACK glyphs, no images',
    {imgs:m?m.imgs:null,text:m?m.text:null});
  L.say(!!m&&m.ratio>=3.0,
    'JS1 ['+g+'] BLACK\'s symbol glyph clears 3:1 against its own composited button face',
    {ratio:m?m.ratio:null,ink:m?m.ink:null,effectiveBg:m?m.effectiveBg:null,layers:m?m.layers:null});
  L.say(b.errs.length===0,'JS3 ['+g+'] no console errors in the symbol black block',{errs:b.errs.length});
  await b.shot('496-65-JS-symbol-black');
  await b.close();
  // WHITE, the over-application control: fixing black must not cost white its legibility.
  {
    const c=await L.launch({geo:L.geoKey(geo),name:'65JSw',store:{ct_pieceSet:'symbol'}});await c.open();
    await P.states['pp-m0'](c);
    for(const [f,t] of [['e2','e4'],['d7','d5'],['e4','d5'],['c7','c6'],['d5','c6'],['a7','a6'],['c6','b7'],['a6','a5']])
      await c.move(f,t,220);
    await c.move('b7','a8',500);
    const w=await c.page.evaluate(CONTRAST);
    L.say(!!w&&w.n===4&&w.text==='♕♖♗♘',
      'JS2a ['+g+'] INSTRUMENT: the white promotion opened the picker with four WHITE glyphs',
      {n:w?w.n:null,text:w?w.text:null});
    L.say(!!w&&w.ratio>=3.0,
      'JS2 ['+g+'] CONTROL: WHITE\'s symbol glyph also clears 3:1, so black was not fixed at white\'s expense',
      {ratio:w?w.ratio:null,ink:w?w.ink:null,effectiveBg:w?w.effectiveBg:null});
    L.say(c.errs.length===0,'JS3w ['+g+'] no console errors in the symbol white block',{errs:c.errs.length});
    await c.shot('496-65-JS-symbol-white');
    await c.close();
  }
}

// ── K: AN ENDED GAME LIFTS NO PIECE AND PAINTS NO TARGET [#548, item (46); the job folded into
// jobs/playendref-lags-playend-by-one-effect-flush-2026-09-30]. humanCanMove's playEnd guard (#439) is the line that stops a
// RESIGNED game - an ending that is not on the board - from admitting a move, and nothing under gates/regress read selection or
// targets, so the guard had no negative control. Pass & Play, no clock: 1.e4 e5, then resign; tap White's d2 pawn (White to move,
// a pawn with two legal pushes on a live board). The legal-target dots are counted BY STRUCTURE (round absolutely placed divs of
// the two dot colours inside the board), never by a hook. Arrival first (#385): on the live board, before the resignation, the same
// tap DOES paint targets, so the counter can see them; then the tap after the resignation paints none and moves nothing.
// Control: a trial with the guard line removed (chess.jsx, search "playEndRef.current)return false") reddens K2.
// #549 item (4): K0s and K2s add the HL_SEL selection overlay (the folded case TC-PL-SEL-01, registered as TC-PL-058).
async function blockK(){
  const b=await L.launch({geo:'kunal730',name:'65K'});await b.open();
  await b.home();await b.tile('Play');await b.settle(500);await tapBtn(b,/^Pass & Play$/,400);await tapBtn(b,/^Start game$/,900);
  await b.move('e2','e4',400);await b.move('e7','e5',500);
  const dots=async()=>(await selDots(b)).dots;
  await b.tapSq('d2');await b.settle(300);const liveSD=await selDots(b);const live=liveSD.dots;
  await b.tapSq('d2');await b.settle(300);   // deselect
  L.say(liveSD.sel===1,'TC-PL-058 K0s ARRIVAL on the LIVE board the tapped d2 pawn paints the selection overlay (HL_SEL) on exactly one square ('+liveSD.sel+'), so the overlay counter below can see it',liveSD);
  L.say(live>=2,'K0 ARRIVAL on the LIVE board the d2 pawn, tapped, paints its legal targets ('+live+' dots), so the counter below can see them',{live});
  const p0=await plies(b);
  await resignHere(b);await b.settle(600);
  const cd=await card(b);
  L.say(/Resign/i.test(cd||''),'K1 ARRIVAL the game ended by resignation (an ending that is not on the board)',{card:cd});
  await b.tapSq('d2');await b.settle(300);const afterSD=await selDots(b);const after=afterSD.dots;
  L.say(afterSD.sel===0,'TC-PL-058 K2s after the resignation, tapping the d2 pawn paints no selection overlay (HL_SEL) on any square ('+afterSD.sel+')',afterSD);
  L.say(after===0,'K2 after the resignation, tapping the d2 pawn lifts nothing: no legal-target dot is painted ('+after+')',{after,live});
  await b.tapSq('d4');await b.settle(500);const p1=await plies(b);
  L.say(p1===p0,'K3 and tapping a target square after it commits no move ('+p0+' -> '+p1+' plies)',{p0,p1});
  L.say(b.errs.length===0,'K4 zero app errors',b.errs.slice(0,2));
  await b.close();
}
// ── KF: THE SAME GUARD, THE GAME ENDED BY A REAL CLOCK FLAG [#549, item (4); jobs/playendref-lags-playend-by-one-effect-flush-2026-09-30,
// the folded case TC-PL-SEL-01, registered as TC-PL-059]. Block K ends the game by RESIGNATION; the folded case asks for the ending
// the job is named for - a clock flag, the setPlayEnd site whose ref used to lag by one effect flush. vs Computer, 1 min, the human
// White at move 0, at 375x761 (Kunal's phone, R19). Arrival first (#385): on the live board the d2 tap paints the HL_SEL overlay and
// its target dots (after 1.e4 and the bot's reply, because the clock starts on White's first move); then White never moves again,
// White's clock runs out, and the same tap paints neither and a tap on d4 commits nothing.
// Control: the same trial as block K (the humanCanMove guard line removed) reddens KF2s and KF2; KF3 is held by doMove's own guard.
// CONTROL-RECORD: 00ecd5b 2026-11-12 total=166 red=2 scope=trial:c3792a12131c how=#550 a23 re-key of card(): the land-result row's headline blanked (it reads 'Black wins' / 'You lose' with no Time) - H0e and I0d [730x375] red; on the un-mutated trial 10a6845dd946 166/0
// CONTROL-RECORD: 5fec51b 2026-11-06 total=14 red=4 scope=blocks:K,KF how=#549 item (4): the humanCanMove playEnd guard line removed (chess.jsx, search "playEndRef.current)return false"), trial md5 89a3e1cf3286, CT_B65=K,KF at 375x730 and 375x761: K2s, K2, KF2s and KF2 red; K0, K0s, K1, K3, KF0, KF1, KF3 and the rest stay green (K3 and KF3 are held by doMove's own guard, so neither is independently controlled); the shipped trial 0ec547e8eecc is 14 PASS 0 FAIL
// CONTROL-RECORD: 573d94a 2026-11-11 total=165 red=4 scope=trial:f35b7965fd8d how=#550 item (7) [jobs/playendref-lags-playend-by-one-effect-flush-2026-09-30]: the WHOLE gate (not blocks K,KF) over guard-only control c7 - the humanCanMove playEnd guard removed - TC-PL-058 K2s and K2, TC-PL-059 KF2s and KF2 red, the other 161 green; the same whole gate on trial t15 8998b82943c2 is 165/0
// CONTROL-RECORD: 68dffa0 2026-11-11 total=14 red=2 scope=blocks:L how=#550 item (121): trial c121 (md5 35ca5e9ed670) in which the engine never replies after its first move when the human plays Black - L0c2 red (1 -> 2 plies, no reply) and L0e red (WHITE'S clock flagged, the card reads 'Time! You win!'), the job's own testCase; every other line green. Good trial 762fd238c730 14/0
// CONTROL-RECORD: 8d5936c9 2026-12-08 total=27 red=2 scope=env:CT_B65=L how=on trial bundle 593b72c09994, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/gate-65-block-ks-k0d-and-k0e-do-not-read-which-side-flagged-so-they-pass-for-block-is-cell-2026-10-13.json): break the-time-card-names-the-wrong-side, the vs-Computer result card's side is inverted, so the human's own flag reads 'Time! You win!' - the card still says Time!, which is all the old K0e read - situation the gate's one run over every situation
// CONTROL-RECORD: 8d5936c9 2026-12-08 total=27 red=6 scope=env:CT_B65=L how=on trial bundle 75758d94eab2, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) back-fill from the grading machine (gates/pairs/jobs/gate-65-block-ks-k0d-and-k0e-do-not-read-which-side-flagged-so-they-pass-for-block-is-cell-2026-10-13.json): break a-flagged-game-takes-moves-again, both playEnd guards are gone - humanCanMove's and doMove's - so after the human's clock flags the board accepts f6-g8 (the #438 defect this cell guards). Removing humanCanMove's alone is BLIND here, measured at #553: doMove's own guard holds the ply (as the 5fec51b record says of K3), so the break removes the two together - situation the gate's one run over every situation
async function blockKF(){
  const b=await L.launch({geo:'kunal761',name:'65KF'});await b.open();
  await P.states['cpu-clock-m0'](b);await b.settle(500);
  // The clock runs from White's first move (block I does the same), so 1.e4 and the bot's reply first; then White never moves again.
  await b.move('e2','e4',0);for(let w=0;w<40&&(await plies(b))<2;w++)await b.page.waitForTimeout(150);
  await b.tapSq('d2');await b.settle(300);const live=await selDots(b);
  await b.tapSq('d2');await b.settle(300);   // deselect
  L.say(live.sel===1&&live.dots>=2,'TC-PL-059 KF0 ARRIVAL on the LIVE clocked board the d2 pawn, tapped, paints the selection overlay on one square and its legal targets ('+live.sel+' sel, '+live.dots+' dots)',live);
  const p0=await plies(b);
  const ms=await waitFlag(b,140000);const cd=await card(b);
  L.say(ms!==null&&/Time/i.test(cd||'')&&/You lose/.test(cd||''),'TC-PL-059 KF1 ARRIVAL the game ended by a real clock flag on the HUMAN\'s (White\'s) clock',{ms,card:cd});
  await b.tapSq('d2');await b.settle(300);const after=await selDots(b);
  L.say(after.sel===0,'TC-PL-059 KF2s after the flag, tapping the d2 pawn paints no selection overlay (HL_SEL) ('+after.sel+')',after);
  L.say(after.dots===0,'TC-PL-059 KF2 after the flag, tapping the d2 pawn paints no legal-target dot ('+after.dots+')',after);
  await b.tapSq('d4');await b.settle(500);const p1=await plies(b);
  L.say(p1===p0,'TC-PL-059 KF3 and tapping a target square after it commits no move ('+p0+' -> '+p1+' plies)',{p0,p1});
  L.say(b.errs.length===0,'TC-PL-059 KF4 zero app errors',b.errs.slice(0,2));
  await b.close();
}
// #548 item (141), jobs/gate-65-never-drives-the-human-plays-black-clock-flag-cell-and-a-register-clause-says-it-was-filed-2026-10-09,
// Kunal's 'move-close' on questions/B8-LANE-JOBS: REBUILT BY HAND from the parked patch
// patches/proc-lane4-art-gates-regress-65-promotion-after-gameover-js-blockk-2026-10-10 (authored by lane 4, run recorded there),
// renamed from block K to block L because #548 item (46) took K, with its L0e answering the standing veto.
// ── BLOCK L  vs COMPUTER, THE HUMAN PLAYING BLACK, ENDED ON A CLOCK FLAG ─────────────────────────────────────
// RUN IT AS:  CT_APP=<bundle> CT_B65=L node gates/regress/65-promotion-after-gameover.js
//
// THE CELL, AND IT IS THE LAST REACHABLE ONE OF THE PARENT JOB'S INPUT SPEC. Block C3 drives the human as BLACK
// and ends the game by RESIGN; block I drives the engine AND a real clock flag and plays the human as WHITE. So
// COLOUR x ENDING had one empty square - human as Black, ended by the clock - and C3's own header says so in
// terms: "A flag variant needs the clock composed onto cpu-black, which gates/drive/play.js does not offer
// (cpu-clock-m0 selects the default White) and which this lane did not take a second artefact lock to add".
// This block is that variant. gates/drive/play.js now offers `cpu-black-clock`, and the two artefacts were
// claimed together [R44] because the state and its only consumer cannot be delivered separately.
//
// WHY THE CELL IS NOT A DUPLICATE OF C3 OR I, stated as a mechanism rather than as a grid cell. The defect this
// gate exists for is in `playEnd`, and the three routes that set it - resign, the clock flag and the #414
// auto-draws - are different code paths, while `humanCanMove`'s colour term is a different term again. C3 varies
// the colour over RESIGN only; I varies the ending over WHITE only. If a future change guarded the board on
// (playEnd && humanIsWhite), or cleared playEnd on a flag for the side that is not to move, C3 and I would both
// stay green and this block is the only thing that goes red.
//
// AND THE FLAG HERE IS THE HUMAN'S OWN CLOCK, WHICH NO OTHER BLOCK IN THIS FILE DRIVES. In block I White - the
// human - is to move and never moves, so the human flags; but the human is also the side the board belongs to.
// Here the human is BLACK: the engine opens, the human answers once (K0b, the instrument), the engine replies,
// and then the human simply never moves again, so it is BLACK'S clock that runs out and the result card reads
// for WHITE. That asymmetry is the whole content of the cell.
//
// WHAT THIS BLOCK DOES NOT COVER, said here so a green K is not read as more than it is [R06, R18]:
//   * NO PICKER, for the same measured reason block I gives: #495 drove 17 games over six probes and none
//     reached a promotion against the built-in engine, so the vs-Computer picker needs a position fixture play
//     setup does not offer. Nothing below asserts anything about the promotion overlay, in either direction.
//     [#557 QA27: the board scan offers one, and block M drives that cell, his colour Black included.]
//   * ONE GEOMETRY, 375x730 (kunal730). Each flag costs a real 60-second clock and this block pays one. No
//     claim here is a claim at 320x568 or at 730x375. Block H pays the landscape clock for the Pass & Play
//     picker path and block I pays both geometries for the vs-Computer WHITE path; this cell is portrait-only
//     and that is a cost choice, recorded rather than hidden.
//   * NOT SEEDED, and deliberately, exactly as block I is not: no assertion below depends on WHICH move the bot
//     chose, only that it moved. K0a reads the ply count and the board flip, K0b reads that a Black move was
//     accepted, and everything after the flag asserts that NOTHING moves.
//
// THE LEGALITY OF THE REFUSED MOVE IS ESTABLISHED BY READING THE BOARD AND NOT BY ASSUMING IT, which is the
// discipline C3d introduced in this file: a refusal assertion over an ILLEGAL move passes for the wrong reason.
// The human's one live move is g8-f6, legal after any White first move, and the move attempted after the flag is
// the retreat f6-g8 - legal iff the knight is still on f6 and g8 is still empty, which K1pre asserts by reading
// both squares. The move row at the flag is logged on that same assertion so a reader can see the engine's two
// moves rather than take the geometry on trust.
async function blockL(geo){
  // #553 B3 [jobs/gate-65-block-ks-k0d-and-k0e-do-not-read-which-side-flagged-so-they-pass-for-block-is-cell-2026-10-13, the 14 Nov
  // checker's sideNote]: this block ran at the superseded 730 column only. It now runs at kunal761 too (375x761 with insets
  // 51/31, R19's settled size), one more 60-second flag. The 730 lines keep their exact text; the 761 lines carry '375x761' after the case id.
  const T=L.geoIs(geo,375,730)?'TC-PL-054':'TC-PL-054 375x761';const G=L.GEOS[geo];
  const b=await L.launch({geo:L.geoKey(geo),name:'65L-port-'+geo});await b.open();
  const v=await vp(b);
  L.say(v.w===G.w&&v.h===G.h,T+' L00 INSTRUMENT: the viewport really is '+G.w+'x'+G.h,v);
  await P.states['cpu-black-clock'](b);
  await b.settle(500);
  const pStart=await plies(b),bdStart=await b.board();
  // K0a THE CELL IS THE CELL, and it is two independent readings for the same reason C3a gives: the whole value
  // of this block is that the human is BLACK, so the engine has already moved before the human has touched the
  // board (which cannot happen on the White side) AND the board is flipped.
  L.say(pStart>=1&&!!bdStart&&bdStart.flip===true,
    T+' L0a the human really is on the BLACK side with the clock running - the engine has already moved and the board is flipped',
    {plies:pStart,row:await row(b),flip:bdStart?bdStart.flip:null});
  L.say((await card(b))===null,T+' L0b INSTRUMENT: no result card while the game is live',{card:await card(b)});
  // K0c INSTRUMENT, AND THE OVER-APPLICATION CONTROL IN ONE. "The board refused a tap" is worthless unless the
  // same kind of tap is shown to do something first, and if the fix ever over-applied and froze the board for
  // the Black side, or froze the engine under a clock, this is the assertion that goes red.
  await b.move('g8','f6',900);
  const pLive=await plies(b);
  L.say(pLive>pStart,
    T+' L0c INSTRUMENT: a BLACK move from the human side is accepted while the game is LIVE and the clock runs',
    {before:pStart,after:pLive,row:await row(b)});
  // #550 item (121) [jobs/gate-65-block-ks-k0d-and-k0e-do-not-read-which-side-flagged-so-they-pass-for-block-is-cell-2026-10-13,
  // antagonist B's P1-3 of #517]: pBefore and rowBefore WERE captured here, straight after the human's move and BEFORE the
  // engine's reply, so a reply landing inside the 140s flag wait made them stale and L1, L1b and L1c would go RED on a
  // healthy bundle. Wait for the reply first (one more ply), then read; a reply that never comes is its own red.
  // The target is pStart+2 (the human's move AND the engine's reply), not pLive+1: b.move waits 900ms and the reply
  // often lands inside it (measured: pLive already 3 = 1.Nc3 Nf6 2.e4), so pLive may or may not include it.
  const replied=await P.waitPlies(b,pStart+2,30000).then(()=>true,()=>false);
  await b.settle(300);
  const rowBefore=await row(b),pBefore=await plies(b);
  L.say(replied&&pBefore===pStart+2,T+' L0c2 INSTRUMENT: the engine replied (the human\'s move plus the reply, '+pStart+' -> '+pBefore+' plies) before the board is read for the flag comparison, so pBefore is not stale',{pStart,pLive,pBefore,replied});
  // Now simply wait. It is BLACK's move - the human's - and Black never moves again, so BLACK's clock runs out.
  const ms=await waitFlag(b,140000);
  L.say(ms!==null,T+' L0d BLACK'+"'"+'s clock - the HUMAN'+"'"+'s - flagged with the engine as opponent',{ms});
  const cd=await card(b);
  // L0e CARRIES THE VETO THAT DROPPED THIS BLOCK THREE TIMES (integrationResult517/518/520 on the parked patch): 'Time!' is the
  // head for ANY time-out, whichever clock ran out, so /Time/ alone cannot say whose clock it was. The card's sub line is
  // 'You lose' vs the computer when the HUMAN'S side ran out (chess.jsx _winTxt: _winSide===pColor ? 'You win!' : 'You lose'),
  // and a flag on the ENGINE'S clock would read 'You win!'. So the side is asserted, not only the ending.
  L.say(/Time/i.test(cd||'')&&/You lose/.test(cd||'')&&!/You win/.test(cd||''),T+' L0e the vs-Computer game ended ON TIME and it was the HUMAN (Black) who flagged - the card reads "You lose", not "You win"',{card:cd});
  L.say(/Rematch/.test(await ctrls(b)),T+' L0f the control row swapped to the game-over set',{});
  const onF6=await pieceAt(b,'f6'),onG8=await pieceAt(b,'g8');
  L.say(!!onF6&&onG8===null,
    T+' L1pre PRECONDITION: the Black knight is still on f6 and g8 is empty, so f6-g8 is a legal Black move in this position',
    {f6:!!onF6,g8empty:onG8===null,rowAtFlag:rowBefore});
  // K1 THE HEADLINE: the cell nothing covered - the human on the BLACK side, the engine present, and the ending
  // produced by the HUMAN'S OWN CLOCK rather than by a resignation.
  await b.move('f6','g8',600);
  const pAfter=await plies(b);
  L.say(pAfter===pBefore,
    T+' L1 the board refuses a legal BLACK move after a clock flag, vs COMPUTER, with the human playing Black - no ply appended',
    {before:pBefore,after:pAfter,row:await row(b)});
  await b.settle(2200);
  const pSettled=await plies(b);
  L.say(pSettled===pBefore,T+' L1b the ending still holds 2.2s later - no move has appeared',{before:pBefore,after:pSettled});
  L.say((await row(b))===rowBefore,T+' L1c the move row is byte-identical to what it was before the flag',{before:rowBefore,after:await row(b)});
  L.say(b.errs.length===0,T+' L1d no console errors in the human-plays-Black clock-flag block',{errs:b.errs.length});
  await b.shot('65-L-black-clock-flag'+(L.geoIs(geo,375,730)?'':'-'+geo));
  await b.close();
}

// ── M: THE PROMOTION PICKER IN A CLOCKED GAME AGAINST THE COMPUTER, WHICH IS HOW HE PLAYS [#557 QA27, TC-PL-075;
// jobs/gate-65-never-drives-the-human-plays-black-clock-flag-cell-and-a-register-clause-says-it-was-filed-2026-10-09] ────────────────
// RUN IT AS:  CT_APP=<bundle> CT_B65=M node gates/regress/65-promotion-after-gameover.js
// Blocks A and H end a game with the picker open in Pass & Play; C, I, KF and L end games against the computer and touch no picker, because no
// game from the START position could be brought to a promotion (block I's header, 17 games). This is the cell between them.
//
// THE ROUTE IS THE APP'S OWN: the New Game sheet's clock set to 1 min, a picture given to Upload a photo (the reader's answer doubled at the seam
// gates 28, 63 and 174 use), Check the board, who moves next, which side he is, Play. The game takes the sheet's clock (chess.jsx scanStart).
// THE POSITION has TWO of his pawns one step from the last rank. Promoting the first gives check and leaves the computer ONE legal reply, so on
// every run, whatever the engine is: the picker's own button is seen to play a move in this very game, the computer is seen to answer by itself, and
// the second picker opens over a position known square by square. M0a, M0b and M0c assert all of that before anything is said to be absent.
// THEN THE GAME ENDS WITH THE SECOND PICKER OPEN, the one way a person can end it there: his clock runs out (a real 60-second flag).
// A RESIGNATION WITH THE PICKER OPEN HAS NO ROAD ANY MORE, AND TWO RUNS HOLD THAT IT IS CLOSED [#557, B11, 23 Dec 2026; gate 65 was 203 pass, 12 fail on the
// merged tree c3d44714, all twelve in the two runs that resigned]. A finger never could: the picker's backdrop covers the whole screen, so a tap on More closes
// the picker first. Until HM17 the keyboard could - Tab and Enter reached More and Resign behind the picker, and this block resigned that way. HM17 switches a
// covered screen off for the keyboard and the screen reader (the audit's A1-09: Enter opened a list from behind Home), and the picker's layer fills the window,
// so everything under it is off: 80 Tab presses now go round the picker's own four buttons and nothing else. (On the merged tree the old walk's last Enter
// therefore pressed one of THOSE: the promotion was played and the game went on - M0c to M5 red for a reason of the test's own.) Two jobs that did not fit, and
// HM17 is right. So those two runs TRY THE KEYBOARD - line M0k: the focus stays in the picker, More and Resign are never reached, no sheet opens, the game is not
// over, the picker keeps its four buttons, no move is added - and then end as the other two do, by the clock, so M1 to M5 are still read in all four cells.
// M0k'S CONTROL is HM17's own break, 492-nothing-is-switched-off (this block's pairs job names it): with the guard gone the walk reaches More again.
// FOUR RUNS, so that each of (his colour, way up) is met with the ending and two of the four try the keyboard first: clock White upright, clock Black sideways,
// keyboard then clock Black upright, keyboard then clock White sideways. Upright is his phone (375x761), sideways the same phone on its side (761x375).
// WHAT IT COSTS: about 50 seconds on the stage, and two more real clocks waited out beside the others (the gate read 349 and 365 s with it, 291 and 293 s before).
// ITS CONTROLS, at 9f00dedc, the first three from its pairs job (gates/pairs/jobs/, this job's id):
// CONTROL-RECORD: 9f00dedc 2026-12-23 total=37 red=12 scope=trial:9344ba7bed70 how=#557 QA27 block M (CT_B65=M), break the-picker-outlives-a-game-against-the-computer (the clearing effect, the paint guard and doMove's guard let go against the computer and hold in Pass & Play): M1, M2 and M3 red in all four runs, the second pawn's queen added to a finished game; the real tree (bundle f3d75ab984a4) 37/0
// CONTROL-RECORD: 9f00dedc 2026-12-23 total=37 red=10 scope=trial:8c9559cdcc11 how=#557 QA27 block M (CT_B65=M), break a-resignation-leaves-the-picker-up-and-its-button-revives-the-game: M1 to M5 red in both resign runs (M4: the result is gone and the computer plays on), both clock runs green
// CONTROL-RECORD: 9f00dedc 2026-12-23 total=37 red=4 scope=trial:466569e8cbb2 how=#557 QA27 block M (CT_B65=M), break a-flagged-game-takes-moves-again (humanCanMove's and doMove's playEnd guards gone): M5 red in all four runs, his king's move added to a finished game
// CONTROL-RECORD: 9f00dedc 2026-12-23 total=215 red=12 scope=trial:d1a895ad001e how=#557 QA27, the WHOLE gate over the first of those breaks: block M's M1, M2 and M3 are the only red lines and the other 203 are green, so nothing else in this gate can see the picker outlive a game against the computer; the whole gate on the head's bundle 08fc860a8818 215/0
const M_SET={
  w:{fen:'6k1/P1P2pp1/7p/8/8/8/5PPP/6K1 w - - 0 1',one:['a7','a8'],two:['c7','c8'],king:['g1','h1'],row:'1.a8=Q+ 1…Kh7',on:'a8 c7 f2 f7 g1 g2 g7 h2 h6 h7'},
  b:{fen:'6k1/5ppp/8/8/8/7P/p1p2PP1/6K1 b - - 0 1',one:['a2','a1'],two:['c2','c1'],king:['g8','h8'],row:'1…a1=Q+ 2.Kh2',on:'a1 c2 f2 f7 g2 g7 g8 h2 h3 h7'}};
// One reading of everything the ending must leave alone, taken in one go so its parts belong to one moment: the move row, the result as the screen states
// it (the card for its first 3.3 seconds, then, upright, the line above the board), whether the control row is the finished game's, the open picker's
// live buttons (null when there is no picker), the two clocks, and the piece on each of the 64 squares, known by its image.
const snapM=(b)=>b.page.evaluate(()=>{
  const tx=(s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():'';};
  const hash=(t)=>{let x=5381;for(let i=0;i<t.length;i++)x=((x*33)^t.charCodeAt(i))>>>0;return x.toString(36);};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const cells=g?[...g.children].slice(0,64).map(c=>{const i=c.querySelector('img');return i?hash(i.src):'';}):[];
  const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');
  return {row:tx('[data-ct="play-moverow"]'),said:tx('[data-ct="result-card"]')||tx('[data-ct="play-opening"]'),card:!!document.querySelector('[data-ct="result-card"]'),
    over:[...document.querySelectorAll('button[aria-label="Rematch"]')].some(x=>x.getBoundingClientRect().width>1),pick:ov?ov.querySelectorAll('button:not(:disabled)').length:null,
    clk:[...document.querySelectorAll('div')].filter(e=>!e.children.length&&/^\d+:\d\d$/.test((e.innerText||'').trim())&&/monospace/.test(getComputedStyle(e).fontFamily)).map(e=>(e.innerText||'').trim()),
    pieces:cells.filter(Boolean).length,cells:cells.join(',')};});
const movedM=(x,y)=>{const a=x.cells.split(','),c=y.cells.split(',');return a.length!==c.length?-1:a.filter((v,i)=>v!==c[i]).length;};   // how many of the 64 squares hold something else
// THE KEYBOARD WITH THE PICKER OPEN [#557, B11]: n Tab presses and NOTHING ELSE (no Enter, so the walk itself can play no move and open no sheet). After each press: what
// holds the focus, by its words or its name, and whether it stands in the picker. Then what is behind: is there a More button on the screen under the picker at all (so
// "not reached" is not for want of one), and is a Resign row showing (the More sheet).
async function keysWalk(b,n){const seen=[];
  for(let i=0;i<n;i++){await b.page.keyboard.press('Tab');
    seen.push(await b.page.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body)return 'the page itself';
      const ov=[...document.querySelectorAll('div')].find(d=>/^Promote to/.test((d.innerText||'').trim())&&getComputedStyle(d).position==='fixed');
      const words=(e.innerText||'').replace(/\s+/g,' ').trim(),name=e.getAttribute('aria-label')||'';   // a picker button is known by its name (its face is a picture, or a glyph in the symbol set); anything else by its words first, as the walk that resigned read it
      return ov&&ov.contains(e)?'in the picker: '+(name||words||e.tagName):'outside the picker: '+(words||name||e.tagName);}));}
  const behind=await b.page.evaluate(()=>{const name=(x)=>(x.innerText||'').replace(/\s+/g,' ').trim()||x.getAttribute('aria-label')||'';const vis=(x)=>x.getBoundingClientRect().width>1;
    const bs=[...document.querySelectorAll('button')].filter(vis);const m=bs.find(x=>/^More$/.test(name(x)));
    return {moreButton:!!m,moreSwitchedOff:!!m&&!!m.closest('[inert]'),resignRow:bs.some(x=>/^Resign$/.test(name(x)))};});
  const names=[...new Set(seen)];
  return {presses:n,met:names,firstMore:seen.findIndex(x=>/: More$/.test(x))+1,firstResign:seen.findIndex(x=>/: Resign$/.test(x))+1,inPicker:names.filter(x=>/^in the picker: (Queen|Rook|Bishop|Knight)$/.test(x)).length,behind};}
async function blockM(geo,side,end){
  const V=M_SET[side],G=L.GEOS[geo],him=side==='w'?'White':'Black',T='TC-PL-075 M ['+G.w+'x'+G.h+' '+him+', '+(end==='keys'?'the keyboard, then the clock':end)+'] ';
  const secs=(clk)=>clk.reduce((n,t)=>n+60*(+t.split(':')[0])+(+t.split(':')[1]),0);
  const b=await L.launch({geo:L.geoKey(geo),name:'65M-'+end+'-'+geo});await b.open();
  let st=null;
  try{st=await SC.through(b,{fen:V.fen,orientation:side==='w'?'white-bottom':'black-bottom',turn:side,side,kind:'Play',time:'1 min'});}catch(e){st='threw: '+String(e&&e.message||e).slice(0,160);}
  if(st!=='ok'){L.say(false,T+'M0a the game against the computer could not be started from the position by the scan route, so nothing after this line was run',{st});await b.shot('557-65-M-'+end+'-'+geo+'-not-started');return b.close();}
  const s0=await snapM(b);
  await b.move(V.one[0],V.one[1],400);const p1=await picker(b);
  if(p1)await b.page.mouse.click(p1.centres[0][0],p1.centres[0][1]);
  let s1=await snapM(b);for(let w=0;w<80&&s1.row!==V.row;w++){await b.page.waitForTimeout(150);s1=await snapM(b);}
  await b.settle(300);const on=(await SC.occupied(b)||{sq:[]}).sq.join(' ');
  L.say(s0.clk.join(' ')==='1:00 1:00'&&s0.pieces===10&&s1.row===V.row&&on===V.on&&!s1.over,
    T+'M0a ARRIVAL he is playing the COMPUTER on a one-minute clock from the position set up: the picker\'s queen played '+V.row.split(' ')[0].replace(/^1[.…]/,'')+' and the computer answered by itself ('+V.row+')',
    {route:st,clocks:s0.clk,row:s1.row,on,firstPicker:p1?p1.enabled:null});
  await b.move(V.two[0],V.two[1],400);
  const up=await picker(b),before=await snapM(b),onNow=(await SC.occupied(b)||{sq:[]}).sq.join(' ');
  L.say(!!up&&up.n===4&&up.enabled===4&&before.row===V.row&&onNow===V.on&&!before.over&&!before.card,
    T+'M0b ARRIVAL the picker is open on the LIVE game with four enabled buttons and a legal promotion is waiting: the pawn is still on '+V.two[0]+', '+V.two[1]+' is empty and no move has been added',
    {picker:up?{n:up.n,enabled:up.enabled}:'ABSENT',row:before.row,on:onNow});
  let how={};
  if(end==='keys'){const kw=await keysWalk(b,80),mid=await snapM(b);
    L.say(kw.behind.moreButton&&kw.inPicker===4&&!kw.firstMore&&!kw.firstResign&&!kw.behind.resignRow&&mid.pick===4&&mid.row===before.row&&movedM(before,mid)===0&&!mid.over&&!mid.card&&secs(mid.clk)<120,
      T+'M0k THE KEYBOARD CANNOT RESIGN FROM BEHIND THE PICKER: '+kw.presses+' Tab presses put the focus on the picker\'s own four buttons and never on More or Resign, though More is there on the screen under it; no sheet opened, the game is not over, the picker still has its four buttons, no move was added and his clock runs on',
      Object.assign({pickerButtons:mid.pick,row:mid.row,finishedRow:mid.over,clocks:mid.clk},kw));
    how.keys=kw.presses;}
  how.flagAfterMs=await waitFlag(b,140000);
  const at=await snapM(b);
  L.say(how.flagAfterMs!==null&&/^Time/.test(at.said)&&/You lose/.test(at.said)&&at.over,
    T+'M0c ARRIVAL HIS clock ran out with the picker open'+(end==='clock'?' and nothing touched':', the keyboard having reached nothing behind it')+': the game is over and he has lost',
    Object.assign({said:at.said,finishedRow:at.over},how));
  L.say(at.pick===null,T+'M1 the picker is GONE once the game is over',{picker:at.pick===null?'absent':'STILL UP, '+at.pick+' live buttons'});
  // M2: a finger comes down where its buttons stood. What is there is read before each tap: the board, or the button itself on a copy that left it up. Sideways some
  // of the four places are over the column beside the board, whose graph steps the board when tapped; those are not tapped, and the line says how many were.
  const met=[];
  for(const [x,y] of up?up.centres:[]){const w=await b.page.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);if(!e)return 'nothing';const k=e.closest('button');
      if(k&&/^(Queen|Rook|Bishop|Knight)$/.test(k.getAttribute('aria-label')||''))return 'ITS BUTTON';
      return [...document.querySelectorAll('div')].some(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.contains(e))?'the board':'beside the board';},[x,y]);
    met.push(w);if(w==='the board'||w==='ITS BUTTON'){await b.page.mouse.click(x,y);await b.page.waitForTimeout(50);}}
  await b.page.waitForTimeout(250);const af=await snapM(b);const taps=met.filter(w=>w==='the board'||w==='ITS BUTTON').length;
  L.say(taps>=(G.w>G.h?2:4)&&af.row===before.row,T+'M2 a tap where its buttons stood ('+taps+' of the 4 places, those over the board) adds no move',{before:before.row,after:af.row,met});
  L.say(before.pieces===10&&movedM(before,af)===0,T+'M3 and the board is as it was when the picker was open, all 64 squares',{squaresChanged:movedM(before,af),pieces:af.pieces});
  L.say(/^Time/.test(af.said)&&/You lose/.test(af.said)&&af.over,T+'M4 and the result stands: the card still says he lost and the control row is the finished game\'s',{said:af.said,finishedRow:af.over});
  await b.shot('557-65-M-'+end+'-'+geo);
  await b.move(V.king[0],V.king[1],500);const k=await snapM(b);
  L.say(k.row===af.row&&movedM(af,k)===0,T+'M5 the board refuses his plain legal move too ('+V.king.join('-')+'): no move added, no piece moved',{before:af.row,after:k.row,squaresChanged:movedM(af,k)});
  L.say(b.errs.length===0,T+'M6 no console errors',b.errs.slice(0,3));
  await b.close();
}

L.run(async()=>{
  const only=(process.env.CT_B65||'').split(',').filter(Boolean);
  const want=(x)=>!only.length||only.includes(x);
  // THE ORDER OF THE STAGE [QA3]: the blocks that wait on a real clock (eleven runs, block M's two the last) go first, in the order they always ran in, so each starts
  // its clock early and steps off; the blocks with no clock are then driven, in their own old order, while those clocks run. Every
  // block named by CT_B65 (or every block, with none named) is played, and ST.all() is red by name for one that did not end.
  if(want('A'))ST.play('A',blockA);
  if(want('B'))ST.play('B',blockB);
  if(want('G'))ST.play('G',blockG);
  if(want('H'))ST.play('H',blockH);
  if(want('I'))for(const g of ['kunal730','land'])ST.play('I '+g,()=>blockI(g));
  if(want('KF'))ST.play('KF',blockKF);
  if(want('L'))for(const g of ['kunal730','kunal761'])ST.play('L '+g,()=>blockL(g));
  if(want('M'))for(const [g,s] of [['kunal761','w'],['w761h375','b']])ST.play('M clock '+g,()=>blockM(g,s,'clock'));
  if(want('M'))for(const [g,s] of [['kunal761','b'],['w761h375','w']])ST.play('M keys '+g,()=>blockM(g,s,'keys'));   // #557, B11: these two resigned until HM17 closed that road; they wait on a clock now, so they stand with the clocks
  if(want('CDE'))for(const g of GEOS)ST.play('CDE '+g,()=>blockCDE(g));
  if(want('F'))ST.play('F',blockF);
  if(want('J'))for(const g of GEOS)ST.play('J '+g,()=>blockJ(g));
  if(want('JS'))ST.play('JS',blockJS);
  if(want('K'))ST.play('K',blockK);
  await ST.all();
},'65-promotion-after-gameover');
// SELECTOR-OPENED: land-result reading=fallback round 4: result-card first
