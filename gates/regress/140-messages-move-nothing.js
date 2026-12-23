'use strict';
// gates/regress/140-messages-move-nothing.js - A MESSAGE APPEARING OR GOING MOVES NOTHING, AND THE SHORT PHONES' PUZZLE BOARD IS FULL WIDTH.
// US-R148 / TC-R216a..d.
//
// WHY [#550, run-answers build__1794388896663-a42, Kunal 12 Nov: "The rule is the board should be maximized every time ... We can do the
// overlays, right? Where the tactics come up and then disappear ... make sure the board is maximized and there are no jumps on the page";
// the orchestrator's ruling: "no box keeps a fixed amount of space for text that comes and goes ... with a gate that a message appearing or
// going moves nothing on the page"]. On a short upright phone the Puzzles screen kept a 30px box under the card for the verdict and a row of
// motif/level chips, so the board was 288 of 320 at 320x568 (277 after the round-7 fix). Now the chips live behind the Hint, a wrong-move or
// step note shows over the top of the board and fades, and the explanation after a solve shows over the bottom of the board until tapped.
// WHAT IT READS: the bundle under test (CT_APP), Puzzles training (gates/drive/puzzles.js states train, train-hint, train-fail, train-step1,
// train-solved, and the fail note 3.5s later) and the mistakes drill (a seeded card: Hint, a wrong move, the solve), at kunal761, 375x667
// and 320x568. For each state it records the board's rect, every visible button's rect, and the app scroller's overflow.
// WHAT IT ASSERTS: (a) in every state the board's rect, and the top and height of every button that is in both states, are what they were at the start, to 0.5px;
// (b) nothing scrolls; (c) at 320x568 and 375x667 the Puzzles board is the full width (>= viewport - 1); (d) the short-screen note is in
// the bubble over the card, its foot at or above the board, still there to read 3.5s after a wrong move, and gone once its close is tapped; and the motif is in the
// hint text. [(d) RE-KEYED batch 18 LY26, his 'Yes, as drawn' on picture H and 'x to close', 19 Dec 2026: it read 'an overlay that is gone 3.5s after a wrong move'.]
// CONTROL-RECORD: c5e038e 2026-11-12 total=81 red=5 scope=trial:0b494f6c50db how=#550 the tree before a42's overlays (t140): the 320x568 board is 277 (TC-R216c) and at both short sizes the wrong-move note is in its reserved box, not an overlay, and the hint carries no motif (TC-R216d x2 each); TC-R216a/b stay green there because the reserved box never moved either - they guard the overlays from bringing a jump, and are named, not credited, as controlled by this record; on t141 b35a3777 81/0
// CONTROL-RECORD: 3e082a9 2026-11-13 total=83 red=7 scope=trial:0b494f6c50db how=#550 jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control part (b), the pz-overlay pair opened: the same pre-a42 tree t140 - 'the note is gone 3.5s later' now RED at 375x667 and 320x568 (the '✗ Re7 hangs the rook' note still painted in its reserved box) where the hook-only version PASSED there because no overlay existed; the new by-text precondition green; on 08ba147127fb 83/0
// CONTROL-RECORD: cf4522df 2026-12-08 total=83 red=10 scope=trial:5465ead56e0a how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the puzzle message overlay put in the flow (pz-overlay position relative, not fixed), so a message appearing pushes the board and the buttons down - red: TC-R216a, TC-R216d; CT_SRC the mutant's chess.jsx
// KNOW ITS LIMIT: Puzzles and the mistakes drill; Tactics and lessons are gate 139's (the formatting standard) and Play's hint is gate 130's.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');const Z=require('../drive/puzzles');
/* #550 helper A, r19 audit A4 [jobs/r19-phone-geometry-audit-is-red-on-the-branch-and-a4c-reads-short-as-a-dead-geos-key-2026-11-14]:
   a geometry is asked by its ENTRY (w, h), never its key or label, so a renamed GEOS key throws here instead of silently skipping a branch. */
const geoOf=(geo)=>{const g=typeof geo==='string'?L.GEOS[geo]:geo;if(!g||!(g.w>0))throw new Error('no geometry '+JSON.stringify(geo));return g;};
const isPhone=(geo)=>{const g=geoOf(geo);return g.w===375&&g.h===761;};   // Kunal's phone, R19
const GEOS=[['kunal761','kunal761'],[{w:375,h:667,safe:'',label:'375x667'},'375x667'],['se','320x568']];
const snap=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const R=(e)=>{const r=e.getBoundingClientRect();return [Math.round(r.left*10)/10,Math.round(r.top*10)/10,Math.round(r.width*10)/10,Math.round(r.height*10)/10];};
  const btn={};[...document.querySelectorAll('button')].forEach(x=>{const r=x.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>innerHeight)return;if(getComputedStyle(x).visibility==='hidden')return;
    const k=(x.getAttribute('aria-label')||x.innerText||'').replace(/\s+/g,' ').trim().slice(0,24);if(k&&!(k in btn))btn[k]=R(x);});
  const root=document.getElementById('root');
  /* RE-KEYED [batch 18 LY26, jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20, his 'Yes, as drawn' on picture H]:
     the note is in the white bubble, found by its colour and its mark, never by a hook */
  const ov=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^(\u2717|\u2713|\u{1F389}|\u{1F441}|\u{1F4A1})/u.test((e.textContent||'').trim()))||null;
  return {board:g?R(g):null,btn,scroll:root?root.scrollHeight-root.clientHeight:null,vw:innerWidth,ov:ov&&getComputedStyle(ov).display!=='none'?{txt:(ov.textContent||'').replace(/\s+/g,' ').trim(),op:+getComputedStyle(ov).opacity,r:R(ov),x:[...ov.querySelectorAll('button')].filter(e=>/^Close/.test(e.getAttribute('aria-label')||'')).map(R)[0]||null}:null,hint:ov&&/^\u{1F4A1}/u.test((ov.textContent||'').trim())?(ov.textContent||'').replace(/\s+/g,' ').trim():'' /* PZ13 (his pick A on question 258): the hint is in the bubble, it took the header row before */,
    /* the wrong-move note FOUND BY ITS TEXT, not by the pz-overlay hook a42 added: every painted leaf whose text starts with the cross, with its
       effective opacity (the product up its ancestor chain, since the overlay fades by opacity) above 0.05 */
    xs:[...document.querySelectorAll('div,span,p,b')].filter(e=>((typeof __ctLeaf==='function'?__ctLeaf(e):e.children.length===0)||e.hasAttribute('data-san'))&&/^\u2717/.test((e.textContent||'').trim())).filter(e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1||r.bottom<0||r.top>innerHeight)return false;
      let o=1;for(let p=e;p&&p.nodeType===1;p=p.parentElement){const cs=getComputedStyle(p);if(cs.display==='none'||cs.visibility==='hidden')return false;o*=+cs.opacity;}return o>0.05;}).map(e=>(e.textContent||'').trim().slice(0,40))};});
function same(a,b){const out=[];if(!a.board||!b.board)return ['no board'];for(let i=0;i<4;i++)if(Math.abs(a.board[i]-b.board[i])>0.5)out.push('board '+JSON.stringify(a.board)+' -> '+JSON.stringify(b.board));
  for(const k of Object.keys(a.btn))if(k in b.btn){if(Math.abs(a.btn[k][1]-b.btn[k][1])>0.5||Math.abs(a.btn[k][3]-b.btn[k][3])>0.5)out.push('"'+k+'" '+JSON.stringify(a.btn[k])+' -> '+JSON.stringify(b.btn[k]));}return [...new Set(out)];}
/* buttons are compared on their TOP and HEIGHT: a jump is a vertical move. After a solve Next widens across its own row (the chevron becomes the
   row's main button) by design; its top and height hold, which is what this reads. */
L.run(async()=>{
  for(const [geo,tag] of GEOS){
    const shot={};
    for(const st of ['train','train-hint','train-fail','train-step1','train-solved']){
      const b=await L.launch({geo:L.geoKey(geo),name:'msg140'});await b.open();let ok=true;try{await Z.states[st](b);}catch(e){ok=false;L.note(tag+' '+st+': '+String(e).slice(0,120));}await b.settle(250);
      shot[st]=ok?await snap(b):null;
      if(st==='train-fail'&&ok){await b.page.waitForTimeout(3500);shot['train-fail-later']=await snap(b);
        const x=shot['train-fail-later'].ov&&shot['train-fail-later'].ov.x;if(x){await b.page.mouse.click(x[0]+x[2]/2,x[1]+x[3]/2);await b.settle(300);shot['train-fail-closed']=await snap(b);}}   /* LY26: his 'x to close' */
      L.say(b.errs.length===0,tag+': TC-R216 '+st+' zero app errors',b.errs.slice(0,3));await b.close();}
    const base=shot['train'];
    L.say(!!base&&!!base.board,tag+': TC-R216 PRECONDITION Puzzles training opened with a board ('+(base&&JSON.stringify(base.board))+')',base&&base.board);
    for(const st of ['train-hint','train-fail','train-fail-later','train-fail-closed','train-step1','train-solved']){const s=shot[st];if(!base||!s){L.say(false,tag+': TC-R216a '+st+' could not be measured',null);continue;}
      const d=same(base,s);L.say(d.length===0,tag+': TC-R216a Puzzles '+st+': the board and every button stay where they were ('+(d.length?d.slice(0,3).join('; '):'none moved')+')',d);
      L.say(s.scroll!=null&&s.scroll<=0,tag+': TC-R216b Puzzles '+st+': nothing scrolls ('+s.scroll+')',s.scroll);}
    if(!isPhone(geo)){
      L.say(!!base&&base.board[2]>=base.vw-1,tag+': TC-R216c the Puzzles board is the full width ('+(base&&base.board[2])+' of '+(base&&base.vw)+'; it was 277 at 320x568 and 375 at 375x667)',base&&base.board);
      const f=shot['train-fail'],fl=shot['train-fail-later'],fc=shot['train-fail-closed'];
      L.say(!!f&&!!f.ov&&/^✗/.test(f.ov.txt)&&!!f.board&&f.ov.r[1]+f.ov.r[3]<=f.board[1]+0.5,tag+': TC-R216d PRECONDITION the wrong-move note shows in the bubble over the card, its foot at or above the board ("'+(f&&f.ov?f.ov.txt:'none')+'", '+(f&&f.ov?JSON.stringify(f.ov.r):'-')+')',f&&f.ov);
      // THE 'GONE' LINE READS THE NOTE BY ITS TEXT TOO [#550; jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29,
      // part (b), this pair opened]: keyed only to [data-ct="pz-overlay"], which a42 added, it PASSED on the pre-a42 tree t140 (0b494f6c50db)
      // because no overlay existed to still be showing - while the note sat in its reserved box. It now also requires that no painted '✗' note is
      // left on screen, and the note's presence by text right after the wrong move is its own denominator line.
      L.say(!!f&&f.xs.length>0,tag+': TC-R216d PRECONDITION the wrong-move note was on screen by its TEXT right after the wrong move ('+(f?JSON.stringify(f.xs):'not measured')+'), so the next line has something to see go',f&&f.xs);
      /* RE-KEYED [LY26, his words 'x to close']: the note no longer fades after 3 s - over the board's foot or its top rows it had to; over the card it covers nothing he needs
         and can be read at his own pace. It is there 3.5 s later, whole, and gone once its close is tapped, with no painted note left. */
      L.say(!!fl&&!!fl.ov&&fl.ov.op>0.95&&fl.xs.length>0,tag+': TC-R216d the note is still there to read 3.5s later (opacity '+(fl&&fl.ov?fl.ov.op:'no bubble')+')',fl&&{ov:fl.ov,xs:fl.xs});
      L.say(!!fc&&!fc.ov&&fc.xs.length===0,tag+': TC-R216d and its close takes it away (painted \u2717 notes by text: '+(fc?JSON.stringify(fc.xs):'not closed')+')',fc&&{ov:fc.ov,xs:fc.xs});
      const h=shot['train-hint'];L.say(!!h&&/^\u{1F4A1} Back-rank mate \u00b7 /u.test(h.hint),tag+': TC-R216d the motif lives behind the Hint, in its bubble ("'+(h?h.hint.slice(0,80):'')+'")',h&&h.hint);}
  }
  // the mistakes drill: the same rule, on a seeded card (marked already re-graded, so the a41 pass leaves it)
  const card={fen:'r5k1/3r1p1p/3p2pP/pp1Pp3/4R3/5N2/Pn3PP1/1R4K1 b - - 0 1',uci:'b2a4',label:'Mistake',played:'Nd3',ts:1791000000000,last:null,wc:{g:'Mistake',drop:20}};
  for(const [geo,tag] of GEOS){
    const b=await L.launch({geo:L.geoKey(geo),name:'msg140d',store:{ct_mymistakes:[card],ct_pool:'3'}});await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(900);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(700);}catch(e){ok=false;}
    const s0=ok?await snap(b):null;L.say(!!s0&&!!s0.board,tag+': TC-R216 PRECONDITION the mistakes drill opened with a board',s0&&s0.board);
    const steps=[['hint',async()=>{const h=b.page.locator('button[aria-label="Hint"]:visible');if(await h.count())await h.first().click({timeout:4000});await b.settle(700);}],
      ['wrong move',async()=>{await b.move('b2','c4',1200);await b.settle(900);}],['solve',async()=>{await b.move('b2','a4',1500);await b.settle(900);}]];
    for(const [nm,fn] of steps){if(!s0){L.say(false,tag+': TC-R216a drill '+nm+' not reached',null);continue;}try{await fn();}catch(e){L.note(tag+' drill '+nm+': '+String(e).slice(0,100));}
      const s=await snap(b);const d=s.board&&s0.board?[0,1,2,3].filter(i=>Math.abs(s.board[i]-s0.board[i])>0.5):['no board'];
      L.say(d.length===0,tag+': TC-R216a mistakes drill after '+nm+': the board stays where it was ('+JSON.stringify(s0.board)+' -> '+JSON.stringify(s.board)+')',{was:s0.board,now:s.board});
      L.say(s.scroll!=null&&s.scroll<=0,tag+': TC-R216b mistakes drill after '+nm+': nothing scrolls ('+s.scroll+')',s.scroll);}
    L.say(b.errs.length===0,tag+': TC-R216 mistakes drill zero app errors',b.errs.slice(0,3));await b.close();}
},'140-messages-move-nothing');
