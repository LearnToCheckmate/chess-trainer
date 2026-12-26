'use strict';
// gates/regress/241-boards-at-larger-text.js - THE BOARDS STAY ON SCREEN, ABOVE THE TAB BAR AND STILL AT LARGER TEXT: THE PUZZLE BOARD AT THE OTHER
// FOUR OF THE DRILL SEVEN, AND THE MISTAKES DRILL AND LESSON BOARDS. US-R249 / TC-R429..430.
// Job: jobs/the-suite-varies-seven-geometries-and-exactly-one-font-so-no-gate-covers-a-larger-accessibility-font-2026-10-06, the part gate 205 named as
// not covered (#553, seat B1, taken as the least-left job with builder work, orchestrator-B14-PARTLY-BUILT-LEAST-LEFT-2026-11-24).
//   * THE INPUT is gate 205's (gate 205 itself still drives x1.6 and x2.4, past his bar; that is its own record): gates/drive/textscale.js multiplies every text-owning element's font-size and px line-height by S from the first paint and
//     after every re-render. Not iOS Larger Text (fixed px boxes keep their heights; the platform's own layout is not reproduced). The gate proves the
//     input moved the quantity before it reads under it: the text height grew and (for the screens whose board is sized from the text) the board moved.
//   * THE SCREENS: (A) the Puzzles trainer ("Start training", fresh store) at the other four of THE DRILL SEVEN, 360x640, 390x844, 414x896, 440x956
//     (gate 205 holds 320x568, 375x667 and kunal761); (B) the mistakes drill on three seeded K+Q cards (as gate 172) and (C) the lesson demo at ply 4,
//     each at 320x568, 375x667 and kunal761. Scales 1 and 1.25: his bar (see SCALES).
//   * THE INVARIANTS are gate 205's, relative and not absolute pixels: (a) the board's right edge is inside the viewport, (b) its bottom is above the
//     tab bar where the screen has one (the lesson hides it: then above the lesson footer, else the viewport's foot), (c) its width and top are the same
//     across two settles, (d) #root has nothing to scroll.
// NOT COVERED, NAMED: a real iOS Larger Text (his phone). [batch 17 B4, QA23] Review and Play, named here as not covered until then, are now block PR
// below (TC-R430e/f): their boards are sized by revFit/playFit row floors and the one board height, not by the text, so the assertion is the stronger
// one - the larger text moves NEITHER the board NOR its control row - and gate 48's control-row budget is read the way it now applies (since #554 Q28 the
// lesson row is the foot row, the screen's width, so it no longer depends on the board's width; what "the board is never trimmed below its controls"
// asks on these two screens is that the button row under the board stays whole, 44 tall, on one line, inside the screen and above the floor).
// CT_G241_ONLY=<regex on 'screen geo'> runs only those launches (a subset is never the whole gate).
// CONTROL-RECORD: 089a17e9 2026-11-25 total=40 red=1 scope=trial:2d13612720bd how=#553 B1, break 241-drill-board-ignores-its-text (pzStackH dropped from the height cap AND the fit loop skipped for the drill), CT_G241_ONLY=^drill: TC-R430d red at drill 320x568 x1.25 (#root 604 of 568), every other line green; the real tree's trial be6e3f495d40 reads 131/0
// CONTROL-RECORD: 089a17e9 2026-11-25 total=92 red=1 scope=trial:18f17af5a150 how=#553 B1, break 241-board-ignores-its-text-and-the-loop-is-blind (pzStackH dropped and the fit loop reading zero overflow), CT_G241_ONLY=^(drill|puzzle): TC-R430d red at drill 320x568 x1.25 (#root 604 of 568); the larger phones and the other sizes have the room, so they are not asked to go red
// CONTROL-RECORD: a685175e 2026-12-08 total=40 red=1 scope=env:CT_G241_ONLY=^(drill_(se|kunal761)|puzzle_w360)$ how=on trial bundle 81bb1a88b2d0, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/the-suite-varies-seven-geometries-and-exactly-one-font-so-no-gate-covers-a-larger-accessibility-font-2026-10-06--boards-at-125.json, run at base 15c04624; the real tree bundle 6a075be48691 passed every checked line): break drill-board-ignores-its-text, the drill board no longer gives way to the text around it (pzStackH dropped from the height cap and the fit loop skipped for the drill), so at 125% text the 320x568 screen runs past its foot - red: TC-R430d
// CONTROL-RECORD: a685175e 2026-12-08 total=40 red=1 scope=env:CT_G241_ONLY=^(drill_(se|kunal761)|puzzle_w360)$ how=on trial bundle 1692a07c7c09, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/the-suite-varies-seven-geometries-and-exactly-one-font-so-no-gate-covers-a-larger-accessibility-font-2026-10-06--boards-at-125.json, run at base 15c04624; the real tree bundle 6a075be48691 passed every checked line): break board-ignores-its-text-and-the-loop-is-blind, the puzzle screens' height cap drops the text's height and the fit loop runs but reads no overflow, so at 125% text the drill on the small phone scrolls - red: TC-R430d
// CONTROL-RECORD: 8ce0ec22 2026-12-10 total=40 red=2 scope=trial:76dfe3615389 how=#555 B2, the one board height's re-key (the room above the board counts as the quantity that moved), CT_G241_ONLY=^drill: the head's chess.jsx with the one-height slot taking the room that puts the board at 226 whatever the column needs (want=h+(T-bt): no spare clamp, no overflow given back) - TC-R430d red at drill se x1 and x1.25 (#root 606 of 568, the board at 226); the head 40/0 under the same switch (trial 74d7542c0bff, 241-head). Two mutants read 40/0 and are not controls: the pairs break 241-board-ignores-its-text-and-the-loop-is-blind (trial 1807ed8493c2) and the slot made rigid by flex (trial 7293a7553ec3) - the slot's own size recomputes from the layout, so it still gives way
// CONTROL-RECORD: 13f3b0a6 2026-12-14 total=91 red=10 scope=trial:e6b1e60cb779 how=batch 17 B4 QA23, CT_G241_PR_ONLY=1: Play's moves slot above the board made content-sized (its _playTop height -> minHeight) with the 'Moves' heading's line-height 12, so the slot grows with the text and pushes the board down - TC-R430e red at play kunal761 (top 316 -> 353.5 at x1.25), TC-R430f red at play w375h667 and kunal761 (the row off the screen's foot), TC-R430b/d with them; Review and se green; the head trial 6b1f1c5560e7 97/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=227 red=4 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B6) PRECONDITION-ONLY: TC-R429 PRECONDITION (the board and its 7-button Review row) red at w375h667 and kunal761 at text x1 and x1.25 - this proves the gate notices a 6-button Review row (the count), not that a larger-text measurement can go red with seven. Trial 35612533357e 223/0
// CONTROL-RECORD: 0b642105 2026-12-26 total=49 red=6 scope=env:CT_G241_PR_ONLY=1,CT_G241_ONLY=^review,trial:52503333c98d how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--241.json, break reviews-row-hangs-under-its-place: the seven buttons of Review stand 48 points under their place and run over the foot of the screen - red: TC-R430f; each of them passes on the code as it stands (227 of 227 in the checks' own run, k1)
// SELECTOR-OPENED: pz-above-board reading=alternative B6 batch 17: one term of TC-R429's precondition OR (moved); on absence the slot reads 0 and the other terms must hold
// SELECTOR-OPENED: pz-types reading=precondition B6 batch 17: only subtracts the type row's text from the measured text height in TC-R429's precondition; no verdict line reads it
// TWO BREAKS THAT LOOKED LIKE CONTROLS WERE BLIND AT x1.25 AND ARE NOT SHIPPED: the fit loop skipped for the drill alone, and for the lessons alone (40/0 each) - at his 125% the drill gives way through pzStackH and the lesson board does not need to give way at all.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');
const TS=require('../drive/textscale');
const Z=require('../drive/puzzles'),D=require('../drive/lesson');
// ── TWO SCREENS AT A TIME [batch 18 QA51, #557] ── this gate read 329 s when it last ran: 32 browsers one after another, nearly all of it fixed settles with the machine idle. Each
// screen at each size goes on gates/drive/stage.js now, two wide, in the order they always ran in; its two text sizes stay one block, one after the other, because x1.25 is held to
// what x1 read. The Opera Game of the three Review blocks is analysed once and shared (drive/review.js shareAnalysis: nothing here is about the analysis). No L.say line and no wait
// is changed. CT_STAGE_SERIAL=1 drives one screen at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});require('../drive/review').shareAnalysis();
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7','d2d7'];
const DSTORE={ct_mymistakes:FENS.map((f,i)=>({fen:f,uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Blunder',drop:25}})),ct_pool:'3'};
const drill=async(b)=>{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(900);};
const SCREENS=[
  ['puzzle',b=>Z.states['train-first'](b), /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */['w360','390','w414','w440'],null,true],
  ['drill',drill,['se','w375h667','kunal761'],DSTORE,true],
  ['lesson',b=>D.states['demo-m4'](b),['se','w375h667','kunal761'],null,false],
];
const SCALES=[1,1.25];   // HIS BAR, NOT THE JOB'S [orchestrator-B13-Q25-2026-11-19 part 2, '125 percent (Recommended)', the largest text every screen must
// stay clean at; orchestrator-B13-TEXT-FIXED-2026-11-19, the Home Screen app keeps its text fixed and the zoom axis stays at 125% for Safari users]. The
// job's own x1.6 / x2.4 predate those picks; this gate follows the picks.
const ONLY=process.env.CT_G241_ONLY?new RegExp(process.env.CT_G241_ONLY):null;
const rd=(b)=>b.page.evaluate(()=>{const gs=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).gridTemplateColumns.split(' ').length===8&&d.getBoundingClientRect().width>100).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);
  if(!gs.length)return null;const r=gs[0].getBoundingClientRect();
  const vis=e=>{if(!e)return false;const q=e.getBoundingClientRect();return q.height>0&&q.width>0&&getComputedStyle(e).visibility!=='hidden';};
  const bar=document.querySelector('[data-ct="tabbar"]'),foot=document.querySelector('[data-ct="lesson-footer"]');
  const floor=vis(bar)?bar.getBoundingClientRect().top:(vis(foot)?foot.getBoundingClientRect().top:innerHeight);
  const root=document.getElementById('root');
  return {top:Math.round(r.top*10)/10,right:Math.round(r.right*10)/10,bottom:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10,floor:Math.round(floor*10)/10,floorIs:vis(bar)?'tab bar':(vis(foot)?'lesson footer':'viewport foot'),iw:innerWidth,sh:root.scrollHeight,ch:root.clientHeight,slot:(()=>{const e=document.querySelector('[data-ct="pz-above-board"]');return e?Math.round(e.getBoundingClientRect().height*10)/10:0;})()};});
// ════════ BLOCK PR - REVIEW AND PLAY AT x1 AND x1.25 [batch 17 B4, QA23; the job's remainingToClose: "Review and Play under the text scaler" and
// "board-never-trimmed-below-its-controls"] ════════
// A live game vs the Computer at 4 plies (drive/play cpu-4ply) and a review on the move screen at ply 10 (drive/review moves-ply10), each at se, w375h667
// and kunal761. MEASURED before it was written (trial 6b1f1c5560e7): at x1.25 the scaler reached 40 (Play) and 98..112 (Review) elements and the text
// height grew 18-26%, and the board's top and width and the six-button row did not move a pixel (Review at kunal761: top 225.5 -> 226). So:
//   TC-R430e the board is the same width and at the same top (within 1px) at x1.25 as at x1 - the larger text neither trims it nor pushes it down;
//   TC-R430f the control row under the board is whole: its six buttons (Review's seven at 360 wide and up, since LY20), each at least 44 tall, on one line, inside the screen's width, at or below the
//            board's bottom and at or above the floor (the tab bar, else the viewport's foot), and at the same place as at x1;
// plus gate 241's own (a)..(d) at each launch. TC-R429's PRECONDITION here asks only that the text grew (these boards are not sized from text).
// CT_G241_ONLY applies (on 'play <geo>' / 'review <geo>'); CT_G241_PR_ONLY=1 runs this block alone.
const PR=[['play',b=>require('../drive/play').states['cpu-4ply'](b),'[data-ct="play-ctlrow"]'],['review',b=>require('../drive/review').states['moves-ply10'](b),'[data-ct="rev-row1"]']];
const rowRd=(b,sel)=>b.page.evaluate((sel)=>{const row=document.querySelector(sel);if(!row)return null;const vis=e=>{const q=e.getBoundingClientRect();return q.height>0&&q.width>0&&getComputedStyle(e).visibility!=='hidden';};
  return [...row.querySelectorAll('button')].filter(vis).map(x=>{const q=x.getBoundingClientRect();return {l:Math.round(q.left*10)/10,t:Math.round(q.top*10)/10,r:Math.round(q.right*10)/10,b:Math.round(q.bottom*10)/10,h:Math.round(q.height*10)/10,n:(x.title||x.getAttribute('aria-label')||'').trim()};});},sel);
async function blockPR(){
  for(const [scr,enter,sel] of PR)for(const g of ['se','w375h667','kunal761'])ST.play(scr+' '+g,async()=>{
    const base={};
    for(const S of SCALES){
      const tag=scr+' '+g+' text x'+S;if(ONLY&&!ONLY.test(scr+' '+g))continue;
      const b=await L.launch(L.geoOpts({geo:g,name:'g241-'+scr+'-'+g+'-'+S}));await TS.install(b,S);await b.open();let ok=true,err='';
      try{await enter(b);await b.settle(1200);}catch(e){ok=false;err=String(e.message||e).slice(0,160);}
      const m1=ok?await rd(b):null,r1=ok?await rowRd(b,sel):null;await b.settle(700);const m2=ok?await rd(b):null;const st=await TS.stats(b);
      const _nRow=(scr==='review'&&L.GEOS[g]&&L.GEOS[g].w>=360)?7:6;   /* RE-KEYED batch 17 LY20 (pick A): Review's row holds Flip at 360 and up - seven */
      L.say(!!m1&&!!m2&&st.scaled>=10&&!!r1&&r1.length===_nRow,'TC-R429 PRECONDITION '+tag+': the board and its '+_nRow+'-button row are on screen and the text scaler reached '+st.scaled+' elements'+(err?' - '+err:''),{m1,st,row:r1&&r1.map(x=>x.n)});
      if(S===1){base.m=m1;base.r=r1;base.th=st.textHeight;}
      else L.say(st.textHeight>=base.th*(1+(S-1)*0.3),'TC-R429 PRECONDITION '+tag+': the larger text moved the measured quantity - the text height grew '+base.th+' -> '+st.textHeight,{base:base.th,now:st.textHeight});
      if(m1&&m2){
        L.say(m1.right<=m1.iw+0.5&&m2.right<=m2.iw+0.5,'TC-R430a '+tag+': the board\'s right edge ('+m2.right+') is inside the viewport ('+m2.iw+')',{m1,m2});
        L.say(m1.bottom<=m1.floor+0.5&&m2.bottom<=m2.floor+0.5,'TC-R430b '+tag+': the board ends above the '+m2.floorIs+' ('+m2.bottom+' against '+m2.floor+')',{m1,m2});
        L.say(Math.abs(m1.w-m2.w)<=0.5&&Math.abs(m1.top-m2.top)<=0.5,'TC-R430c '+tag+': the board is the same size and place across two settles ('+m1.w+' at '+m1.top+' then '+m2.w+' at '+m2.top+')',{m1,m2});
        L.say(m1.sh<=m1.ch+1&&m2.sh<=m2.ch+1,'TC-R430d '+tag+': the screen needs no scrolling - #root holds its content ('+m2.sh+' of '+m2.ch+')',{m1,m2});
        if(S>1&&base.m)L.say(Math.abs(m2.w-base.m.w)<=1&&Math.abs(m2.top-base.m.top)<=1,'TC-R430e '+tag+': the larger text neither trims nor moves the board - '+m2.w+' wide at '+m2.top+' against '+base.m.w+' at '+base.m.top+' at x1',{x1:base.m,now:m2});
      }
      /* ASKED AT EVERY LAUNCH [batch 18 QA49, B17; B21 found it in QA51]: this line stood behind "if the row has six buttons", and since LY20 Review's row has seven at 360 wide and up, so at 375x667 and on his
         phone, at both text sizes, it was left out without a word and nothing was red. It holds the row to its own number, and a row or a board that cannot be read is this line's red, with the reason in it */
      {const row=r1||[],n=row.length,read=!!m2&&n===_nRow;
        const oneLine=read&&row.every(x=>Math.abs(x.t-row[0].t)<=1),tall=read&&row.every(x=>x.h>=44-0.5),inW=read&&row.every(x=>x.l>=-0.5&&x.r<=m2.iw+0.5),below=read&&row.every(x=>x.t>=m2.bottom-0.5),above=read&&row.every(x=>x.b<=m2.floor+0.5);
        const same=S===1||!base.r||(base.r.length===n&&row.every((x,i)=>Math.abs(x.t-base.r[i].t)<=1&&Math.abs(x.l-base.r[i].l)<=1));
        L.say(oneLine&&tall&&inW&&below&&above&&same,'TC-R430f '+tag+': the board is never trimmed below its controls - '+(read?'its '+n+' buttons ('+row.map(x=>x.n).join(', ')+') are whole, on one line at '+row[0].t+', 44 tall, inside the width, under the board ('+m2.bottom+') and above the '+m2.floorIs+' ('+m2.floor+')'+(S>1?', where they were at x1':''):'NOT READ: '+(m2?n+' buttons in the row, '+_nRow+' expected':'no board on the screen')),{oneLine,tall,inW,below,above,same,row:r1});
      }
      L.say(b.errs.length===0,'TC-R429 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}}
  );
}
L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  if(process.env.CT_G241_PR_ONLY==='1'){L.note('CT_G241_PR_ONLY=1: block PR alone - a control or a probe, never the whole gate');await blockPR();await ST.all();return;}
  for(const [scr,enter,geos,store,boardFromText] of SCREENS)for(const g of geos)ST.play(scr+' '+g,async()=>{
    const base={};
    for(const S of SCALES){
      const tag=scr+' '+g+' text x'+S;if(ONLY&&!ONLY.test(scr+' '+g))continue;
      const b=await L.launch(L.geoOpts({geo:g,name:'g241-'+scr+'-'+g+'-'+S,store:store||undefined}));await TS.install(b,S);await b.open();let ok=true,err='';
      try{await enter(b);await b.settle(900);}catch(e){ok=false;err=String(e.message||e).slice(0,160);}
      const m1=ok?await rd(b):null;await b.settle(700);const m2=ok?await rd(b):null;const st=await TS.stats(b);
      /* RE-KEYED batch 18 LY24/PZ9: and WITHOUT Puzzles' count row, whose count steps down to fit at a larger text ('Puzzle 1 of 111' -> '1 of 111', the tier line drops the rating) by design, so its text leaves the sum as the text grows too (390 and w414 at x1.25 read 458.3 of the 461.4 wanted on trial cb5f93e73622) */ /* #555 B2 (job 38 step 2, his q25 C): the mistakes drill's type row is drawn in the room above the board and gives way when that room is under 32 (320x568 at x1.25: 54 -> 18), so its ten chips' text leaves the sum exactly when the text grows. The precondition reads the text height WITHOUT the row, so the row's own give-way is not read as the text shrinking */
      {const ty=await b.page.evaluate(()=>{let h=0;const rs=[...document.querySelectorAll('[data-ct="pz-types"],[data-ct="pz-count-row"]')];if(!rs.length)return 0;for(const el of rs.flatMap(r=>[...r.querySelectorAll('*')])){let own=false;for(const c of el.childNodes)if(c.nodeType===3&&c.nodeValue.trim()){own=true;break;}if(!own)continue;const q=el.getBoundingClientRect();if(q.width>0&&q.height>0&&q.bottom>0&&q.top<innerHeight)h+=q.height;}return h;});if(ty>0)st.textHeight=Math.round((st.textHeight-ty)*10)/10;}
      if(S===1){base.top=m1&&m1.top;base.th=st.textHeight;base.slot=m1?m1.slot:0;}
      L.say(!!m1&&!!m2&&st.scaled>=10,'TC-R429 PRECONDITION '+tag+': the board is on screen and the text scaler reached '+st.scaled+' elements'+(err?' - '+err:''),{m1,m2,st});
      if(S>1&&m1){const grew=st.textHeight>=base.th*(1+(S-1)*0.3),moved=!boardFromText||(m1.top-base.top>=3)||(base.w&&m1.w<base.w-3)||(base.slot-m1.slot>=3);   /* #555 B2 (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): the room above the board (pz-above-board) now gives way to the text first, so on a tall phone the board stays at 226 and the slot shrinks - that is the measured quantity moving too */   /* calibrated at x1.25 on this gate's own first run: the board moved 4 to 7px down at the four puzzle sizes and the drill's shrank 320 -> 284 at 320x568 (gate 205's 10px was read at x1.6 and x2.4) */
        L.say(grew&&moved,'TC-R429 PRECONDITION '+tag+': the larger text moved the measured quantity - the text height grew '+base.th+' -> '+st.textHeight+(boardFromText?(' and the board moved '+(Math.round((m1.top-base.top)*10)/10)+'px down or narrowed '+(base.w?Math.round((base.w-m1.w)*10)/10:'?')+'px or the room above it gave '+(Math.round((base.slot-m1.slot)*10)/10)+'px'):' (this screen\'s board is not sized from its text, so only the text is asked to move)'),{base,m1,st});}
      if(S===1&&m1)base.w=m1.w;
      if(m1&&m2){
        L.say(m1.right<=m1.iw+0.5&&m2.right<=m2.iw+0.5,'TC-R430a '+tag+': the board\'s right edge ('+m2.right+') is inside the viewport ('+m2.iw+')',{m1,m2});
        const sayOr=(ok,id,msg,d)=>L.say(ok,id+' '+msg,d);
        sayOr(m1.bottom<=m1.floor+0.5&&m2.bottom<=m2.floor+0.5,'TC-R430b',tag+': the board ends above the '+m2.floorIs+' ('+m2.bottom+' against '+m2.floor+')',{m1,m2});
        L.say(Math.abs(m1.w-m2.w)<=0.5&&Math.abs(m1.top-m2.top)<=0.5,'TC-R430c '+tag+': the board is the same size and place across two settles ('+m1.w+' at '+m1.top+' then '+m2.w+' at '+m2.top+')',{m1,m2});
        sayOr(m1.sh<=m1.ch+1&&m2.sh<=m2.ch+1,'TC-R430d',tag+': the screen needs no scrolling - #root holds its content ('+m2.sh+' of '+m2.ch+')',{m1,m2});}
      L.say(b.errs.length===0,'TC-R429 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}}
  );
  await blockPR();
  await ST.all();
},'241-boards-at-larger-text');
