'use strict';
// gates/regress/299-review-graph-button-while-the-explanation-is-coming.js - WHILE A MOVE'S EXPLANATION IS STILL COMING, A GRAPH BUTTON SHOWS
// THE EVAL GRAPH IN THAT BOX; THE WORDS STAY THE DEFAULT. TC-R540a..f, US-R85.
//
// WHY [#554 item 106, jobs/review-a-small-switch-shows-the-eval-graph-in-place-of-a-coming-explanation-2026-11-20]: batch 13 keeps the eval
// graph out of the explanation box while a Brilliant or Great move's explanation is still coming (his Q50 pick, gate 247 TC-R239). His comment
// asked for a small switch to see the graph there instead, the built behaviour staying the default; his q4 asked why it should not sit on the
// bottom row; his q12 A (Desk, 1 Dec 2026, docs/run-answers orchestrator-B15-DESK-ANSWERS-Q12-TO-Q19-2026-12-01 part 1): on the bottom row on
// his phone and wider (the row's gaps close from 8 to 6, seven at 45.6 wide), in the explanation box's corner on phones under 360 wide.
// WHY 364 AND NOT 360 [#554 item 106, the lead's approval 1 Dec 2026, after the measurement]: the row's content is the screen less 20 (10 each side),
// so seven buttons with 6 between are (w-20-36)/7 wide - 45.6 at 375, but 43.4 at 360, under the 44 minimum his q4 set ('every button at the 44
// minimum'). So the button joins the row only from 364 wide, where seven are 44.0, and 360 to 363 take the box's corner as under 360 does. No
// button is ever drawn under 44 wide.
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game (drive/review's seed), jumped to a ply whose explanation waits for its
// refutation clause (19, 10.Nxb5!!: gate 247's PEND_PLIES), at CT_G299_GEOS (kunal761 and se by default; the pairs file adds 390x844 and
// short375). The whole sequence runs inside the page in one evaluate, timed by animation frames, because the explanation is only coming for
// about 1.3 s: a driver round trip per tap could miss it on a busy machine. "Still coming" is read from the TEXT (the reason grows to its final
// words), not only from the app's own data-pending mark, so a build that never marks it is red rather than vacuous.
//  TC-R540 PRECONDITION the jump reached ply 19 and its explanation was still coming (the reason later grew to its final text).
//  TC-R540a [re-keyed batch 17 LY20: the graph button is in the box's corner at every width, the row holds Flip at 360 and up] while it is coming the graph button is there - on the bottom row where seven fit at 44 (364 wide and up; his q12 said 360, and at
//           360 seven would be 43.4), as one of SEVEN buttons, each at least 44 wide (44 tall, or card 74's thin 32 where the row is thin),
//           on screen, not overlapping, 6 apart; under 364 in the explanation box's corner with its 44 tap ending above the bottom row - and its
//           centre takes the tap (hit test).
//  TC-R540b the default is the words: before any tap the reason is painted and no eval graph sits inside its box.
//           [#554 B2: b, c and d are read as what is PAINTED, by hit test across the reason box - see paint() - since the grade sheet of his
//           q19 C covered the band graph, which c's rect overlap had taken for a graph in the box; the sheet now draws its own (rev-why-graph-plot).]
//  TC-R540c one tap shows the graph in the box: the reason is hidden and the eval graph is drawn with its top inside the reason's box; the
//           tap does not jump the review (the same ply, the board's rect unmoved to 0.6px).
//  TC-R540d another tap shows the words again: the reason painted, no graph in its box, still the same ply.
//  TC-R540e once the explanation is final the button is gone (left ON before that, so a mode that sticks is seen): the row is back to six
//           at the gap it had before (8 at 360 and up), and the final words are painted.
//  TC-R540f zero app errors.
// CONTROL-RECORD: 4047edc0 2026-12-01 total=41 red=15 scope=trial:6c09ce0ef558 how=#554 item 106, THE TREE BEFORE (1f68f966's chess.jsx: no graph button), CT_G299_GEOS=kunal761,390,short375,w360,se - TC-R540a, c and e red at all five (no button, no graph in the box, the left-on mode never seen); real bundle 55f6aa85d530 41/0
// CONTROL-RECORD: d96897f4 2026-12-03 total=17 red=13 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - TC-R540 PRECONDITION and a, c, d, e red at kunal761 and se (no reason in the sheet); the re-key 15/2 on 47c224e35e5c, its two red (TC-R540b, d at kunal761: the slim band graph under the sheet's reason box) a product question
// CONTROL-RECORD: 4da12e09 2026-12-03 total=18 red=2 scope=trial:47c224e35e5c how=#554 B2, the f4cfdbf8 bundle, which has no graph layer in the grade sheet (the tree before 70b706b1) - TC-R540c red at kunal761 and se: after the tap 0 of 6 points across the reason box hit a graph (the band graph sits under the opaque sheet, its centre hitting rev-grade-sheet); b, d and the band line green there; with 70b706b1 (trial 73f53d93d3b4) 18/0
// CONTROL-RECORD: 434614c6 2026-12-08 total=18 red=6 scope=trial:90a09b3b06df how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the pairs break the-button-never-shows (gates/pairs/breaks/299-the-button-never-shows.diff) at kunal761 and se (CT_G299_GEOS=kunal761,se): the graph switch is never drawn while the explanation is coming - red: TC-R540a, TC-R540c, TC-R540e; CT_SRC the break's chess.jsx
// CONTROL-RECORD: e0135bf5 2026-12-10 total=19 red=6 scope=trial:ed6b32443df0 how=#555 B2 (the sheet opened at ply 1), the pairs break the-button-never-shows (gates/pairs/breaks/299-the-button-never-shows.diff) on the head's chess.jsx, kunal761 and se - TC-R540a, c and e red at both; the head (trial 74d7542c0bff) 19/0, a33b4ddf's tree (8b1f12f45c3e) 20/0
// CONTROL-RECORD: e0135bf5 2026-12-10 total=19 red=15 scope=trial:5d549baf1f5f how=#555 B2, the head's chess.jsx with the why chip's onClick a no-op (the grade sheet never opens) - the new PRECONDITION (sheet up at ply 1) red at kunal761 and se, with every line after it but TC-R540f and kunal761's TC-R540a (the bottom row needs no sheet)
// SELECTOR-OPENED: rev-grade-sheet reading=presence B6 batch 17: the precondition (R.gradeSheet) needs the sheet up at ply 1; TC-R540b's band-hit line only runs with it
// SELECTOR-OPENED: rev-why-graph reading=presence B6 batch 17: TC-R540a needs the graph button read through this hook in its row or box, 44 by 44 and hit-tested; the final !fin.btn read sits behind that presence
// SELECTOR-OPENED: rev-why-graph-plot reading=presence B6 batch 17: TC-R540c counts hit-test points on a graph under this hook (or eval-graph); on absence the painted graph scores 0 and the line is red
// CONTROL-RECORD: 279bbe90 2026-12-15 total=20 red=6 scope=trial:c982774f4358 how=QA17 (batch 17, B6), a fresh control on the gate as it stands (its records were partial or cited lines since changed): 279bbe90's chess.jsx with the pairs break gates/pairs/breaks/299-the-button-never-shows.diff applied - TC-R540a, c and e red at kunal761 and se; the real tree 20/0 (trial d837557114f2)
// CONTROL-RECORD: 0b7517de 2026-12-16 total=20 red=2 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - TC-R540a (the graph button in the box's corner, never on the row, and the row seven) and TC-R540e (the row seven at gap 7 when the words are final) red at kunal761; se green (base's 320 already had the corner). Trial 20/0
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G299_GEOS||'kunal761,se').split(',').filter(Boolean);
const PLY=19;
L.run(async()=>{
  for(const g of GEOS){const tag=g+' ';
    /* #554 q19 C (65bdd101): on an upright phone the explanation (rev-why, rev-why-txt) and its graph button (rev-why-graph) are drawn only in
       the grade sheet (chess.jsx _q19). The jump to ply 19 happens inside one page evaluate, so the sheet is left open by the app's own stored
       choice (ct_revgrade, as gate 22 does) and is up the moment ply 19 lands. */
    const b=await L.launch(L.geoOpts({geo:g,store:Object.assign({ct_revgrade:'1'},R.SEED),name:'g299-'+g}));await b.open();let r=null,err=null;
    try{
      await R.states['moves-ply0'](b);
      /* #555 B2: since c892eb83 (the grade sheet closes on the summary, gate 951 TC-951e) the sheet ct_revgrade left open is shut by the time
         the moves screen is reached, so the jump to ply 19 found no reason anywhere (13 red, the same on a33b4ddf's tree and on the head, so not
         the one board height). The sheet is opened as a player opens it - the why chip, at ply 1, where there is a move to grade (the chip is
         hidden at the start position) - and it stays up across plies; the jump below is then from ply 1. */
      await R.goPly(b,1);await b.settle(500);const up=await R.gradeSheet(b,true);
      L.say(up===true,tag+'TC-R540 PRECONDITION the grade sheet is up at ply 1 before the jump (the why chip, as a player opens it)',{up});
      r=await b.page.evaluate(async(n)=>{
        const raf=()=>new Promise(res=>requestAnimationFrame(()=>res()));const sleep=(ms)=>new Promise(res=>setTimeout(res,ms));
        const RC=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:+q.left.toFixed(1),t:+q.top.toFixed(1),r:+q.right.toFixed(1),b:+q.bottom.toFixed(1),w:+q.width.toFixed(1),h:+q.height.toFixed(1)};};
        const board=()=>{const gs=[...document.querySelectorAll('div')].filter(d=>{const c=getComputedStyle(d).gridTemplateColumns||'';return c!=='none'&&c.trim().split(/\s+/).length===8;});gs.sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);return RC(gs[0]);};
        const count=()=>{const c=document.querySelector('[data-ct="rev-compact"]');const m=c&&/\b(\d+)\/(\d+)\b/.exec(c.innerText||'');if(m)return +m[1];const d=c&&c.getAttribute('data-ply');return (d!=null&&/^\d+$/.test(d))?+d:null;};   /* #554 q19 C (65bdd101): on an upright phone the N/M counter is in the grade sheet, so the band's own data-ply (rev-compact) is read where no counter is painted */
        const snap=()=>{const tx=document.querySelector('[data-ct="rev-why-txt"]');const w=document.querySelector('[data-ct="rev-why"]');const gr=document.querySelector('[data-ct="eval-graph"]');
          const row=document.querySelector('[data-ct="rev-row1"]');const bs=row?[...row.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0;}).map(x=>({lab:x.getAttribute('aria-label')||'',...RC(x)})):[];
          const btn=document.querySelector('[data-ct="rev-why-graph"]');const br=btn?RC(btn):null;
          let hit=null;if(br&&br.w>0){const h=document.elementFromPoint(br.l+br.w/2,br.t+br.h/2);hit=!!h&&(h===btn||btn.contains(h));}
          const txr=RC(tx),grr=(gr&&gr.getBoundingClientRect().height>0)?RC(gr):null;
          return {txt:tx?(tx.textContent||'').trim():'',pend:!!tx&&tx.getAttribute('data-pending')==='1',vis:tx?getComputedStyle(tx).visibility:null,tx:txr,why:RC(w),graph:grr,
            graphInBox:!!(grr&&txr&&grr.t<txr.b-0.5&&grr.b>txr.t+0.5),row:bs,gap:row?parseFloat(getComputedStyle(row).columnGap||getComputedStyle(row).gap)||0:null,rowR:RC(row),
            btn:br,btnInRow:!!(btn&&row&&row.contains(btn)),btnInWhy:!!(btn&&w&&(w.contains(btn)||(br&&br.t>=RC(w).t-0.5&&br.b<=RC(w).b+0.5))),hit,
            label:btn?btn.getAttribute('aria-label'):null,board:board(),ply:count(),vw:innerWidth,...paint(tx)};};
        /* #554 B2 (gate 299 re-key, the lead's call (i)): what is PAINTED in the reason box, by hit test - six points across it, each counted as
           landing in a graph (an svg inside eval-graph or rev-why-graph-plot) or in the words (rev-why-txt). A rect overlap cannot tell a graph in
           the box from one BEHIND the opaque grade sheet; that is how c passed at 375x761 on a box that showed nothing. bandHit: what the band
           graph's centre hit-tests to, so the band's graph and the box's graph stay told apart. The points stop at 70% across, clear of the
           graph button that sits in the box's corner under 364 wide. */
        const paint=(tx)=>{const out={pG:0,pW:0,pts:0,bandHit:null,sheet:!!document.querySelector('[data-ct="rev-grade-sheet"]')};
          if(tx){const q=tx.getBoundingClientRect();if(q.width>2&&q.height>2)for(const fx of [0.1,0.4,0.7])for(const fy of [0.25,0.75]){const h=document.elementFromPoint(q.left+q.width*fx,q.top+q.height*fy);out.pts++;
            if(h&&h.closest('svg')&&h.closest('[data-ct="eval-graph"],[data-ct="rev-why-graph-plot"]'))out.pG++;else if(h&&h.closest('[data-ct="rev-why-txt"]'))out.pW++;}}
          const bg=document.querySelector('[data-ct="rev-graph-band"] [data-ct="eval-graph"]');if(bg){const q=bg.getBoundingClientRect();if(q.width>2&&q.height>2){const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);const c=h&&h.closest('[data-ct]');out.bandHit=c?c.getAttribute('data-ct'):(h?h.tagName:null);}}
          return out;};
        const before=snap();
        const s=document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]');if(!s.length||n>s.length)throw new Error('ply '+n+' is past the strip ('+s.length+' moves)');
        s[n-1].click();await raf();await raf();
        const t0=performance.now();let s0=snap();while(!s0.btn&&performance.now()-t0<900){await raf();s0=snap();}
        const t1=Math.round(performance.now()-t0);
        const tap=async()=>{const x=document.querySelector('[data-ct="rev-why-graph"]');if(x)x.click();await raf();await raf();await raf();return snap();};
        const s1=await tap();const s2=await tap();const s3=await tap();   /* s3: left ON, to see whether it outlives the coming explanation */
        const tA=Math.round(performance.now()-t0);
        let last=snap(),changed=0;const T=performance.now();while(performance.now()-T<9000){await sleep(100);const z=snap();if(z.txt!==last.txt)changed++;last=z;if(!z.pend&&!z.btn&&changed>0&&performance.now()-T>800)break;}
        await sleep(600);const fin=snap();
        return {before,s0,s1,s2,s3,fin,t1,tA,grew:fin.txt!==s0.txt&&fin.txt.indexOf(s0.txt.replace(/\.$/,''))===0};},PLY);
    }catch(e){err=String(e&&e.message||e).slice(0,200);}
    const ok=!!r&&!err;
    L.say(ok&&r.s0.ply===PLY&&r.s0.pend&&r.grew,tag+'TC-R540 PRECONDITION the jump reached ply '+PLY+' and its explanation was still coming (marked, then grown to its final words)',ok?{ply:r.s0.ply,pend:r.s0.pend,first:r.s0.txt,final:r.fin.txt,at:r.t1,tapsBy:r.tA}:err);
    if(!ok){L.say(b.errs.length===0,tag+'TC-R540f zero app errors',b.errs.slice(0,3));await b.close();continue;}
    const {s0,s1,s2,s3,fin}=r;const wide=s0.vw>=364;   /* seven fit the bottom row at 44 with 6 between from 364 (45.6 at 375, 43.4 at 360) */
    const thin=s0.row.length>0&&s0.row.every(x=>Math.abs(x.h-32)<0.6);   /* card 74's thin row (REV_THIN_BTN): 32 tall by design where the rows give way, as gate 291 reads it */
    L.say(s1.pend&&s2.pend,tag+'TC-R540 PRECONDITION both taps landed while the explanation was still coming (else c and d prove nothing)',{s1:s1.pend,s2:s2.pend});
    /* batch 17 LY20 (his q6 = Desk 202 A, pick A on question 201): the bottom row holds FLIP at 360 and up (seven: Flip between Analyze and the
       forward arrows) and six under 360, and the graph button is NEVER on it - at every width it sits in the explanation box's corner. Before
       LY20 it was the row's seventh at 364 and up. */
    const rowN=s0.vw>=360?7:6;void wide;
    L.say(!!s0.btn&&!s0.btnInRow&&s0.btnInWhy&&s0.btn.w>=44-0.05&&s0.btn.h>=44-0.05&&s0.btn.r<=s0.vw+0.5&&s0.hit&&!!s0.rowR&&s0.btn.b<=s0.rowR.t+0.5&&s0.row.length===rowN,
      tag+'TC-R540a the graph button sits in the explanation box\'s corner (never on the bottom row, LY20), 44 or more, on screen, takes the tap, its tap area ends above the bottom row, and the row stays '+rowN+' ('+s0.row.length+')',{btn:s0.btn,why:s0.why,rowTop:s0.rowR&&s0.rowR.t,hit:s0.hit,row:s0.row.length});
    L.say(s0.vis==='visible'&&s0.pts===6&&s0.pW===6&&s0.pG===0,tag+'TC-R540b the default is the words: all six points across the reason box hit the painted words and none a graph ('+s0.pW+' words, '+s0.pG+' graph of '+s0.pts+')',{vis:s0.vis,pW:s0.pW,pG:s0.pG,tx:s0.tx});
    if(s0.sheet&&s0.bandHit)L.say(s0.bandHit!=='eval-graph',tag+'TC-R540b and the band graph under the grade sheet is not what shows: its centre hit-tests to '+s0.bandHit+', not to the graph',{bandHit:s0.bandHit});
    else L.note(tag+'TC-R540b band-graph check NOT CHECKED here: '+(s0.sheet?'no band graph is drawn (no room)':'no grade sheet on this screen'));
    const still=(a)=>a.ply===PLY&&a.board&&s0.board&&Math.abs(a.board.t-s0.board.t)<=0.6&&Math.abs(a.board.w-s0.board.w)<=0.6;
    L.say(s1.vis==='hidden'&&s1.pts===6&&s1.pG>=5&&s1.pW===0&&still(s1),tag+'TC-R540c one tap PAINTS the graph in the reason\'s box: at least five of six points hit a graph, none the words, and the review does not jump ('+s1.pG+' graph, '+s1.pW+' words of '+s1.pts+')',{vis:s1.vis,pG:s1.pG,pW:s1.pW,tx:s1.tx,ply:s1.ply,board:s1.board});
    L.say(s2.vis==='visible'&&s2.pts===6&&s2.pW===6&&s2.pG===0&&still(s2),tag+'TC-R540d another tap paints the words again and no graph in the box, the same ply ('+s2.pW+' words, '+s2.pG+' graph of '+s2.pts+')',{vis:s2.vis,pW:s2.pW,pG:s2.pG,ply:s2.ply});
    L.say(s3.vis==='hidden'&&!fin.btn&&fin.vis==='visible'&&!fin.pend&&fin.row.length===(s0.vw>=360?7:6)&&Math.abs(fin.gap-(s0.vw>=360?7:6))<0.01&&fin.txt.length>s0.txt.length,
      tag+'TC-R540e once the explanation is final the button is gone, the row is '+(s0.vw>=360?'seven':'six')+' at its own gap ('+fin.gap+'), and the final words are painted (left on before: '+s3.vis+')',{fin:{btn:fin.btn,vis:fin.vis,row:fin.row.length,gap:fin.gap,txt:fin.txt}});
    L.say(b.errs.length===0,tag+'TC-R540f zero app errors',b.errs.slice(0,3));await b.close();
  }
},'299-review-graph-button-while-the-explanation-is-coming');
