'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it reads the kinds' sentences.
// gates/regress/280-every-brilliant-kind-says-what-it-means.js - EVERY BRILLIANT KIND SAYS WHAT IT MEANS IN ONE PLAIN SENTENCE, IN THE
// KINDS SHEET AND ABOVE A SOLVED CARD'S EXPLANATION. TC-R468a..d.
//
// WHY [#554; jobs/every-brilliant-kind-says-what-it-means-in-one-plain-sentence-in-the-kinds-sheet-and-on-each-card-2026-11-22, his words
// of Sun 22 Nov 2026 and his answer (1) on Desk card 70]. A card told him it was a clearance, the kind he had picked, and not what a
// clearance is. Each kind in BRIL_KIND_NAME now has one sentence (BRIL_KIND_MEANING), shown in the kinds sheet when the kind is picked
// (the job's "under the chip or on a tap") and above the solved card's explanation.
// WHAT IT ASSERTS:
//  a  (node, chess.jsx through gates/engine-extract.js) every kind in BRIL_KIND_NAME has a sentence: a capital first, a full stop last,
//     at most 20 words; and no sentence for a kind the app does not have;
//  b  (kunal761, se) his q5 answer, 1 Dec ('Keep only on the solved card'): with King hunt picked in the kinds sheet (DENOMINATOR: the
//     sheet open, the chip pressed) the sheet shows NO kind sentence, by its words (its innerText) and by its old hook (bril-kind-mean);
//  c  none with nothing picked, nor after unpicking. (Until 1 Dec the sheet showed the last-picked kind's sentence above Practice; its
//     first draft sat under the chips, below the fold at 375x761 - both records below are history.)
//  d  the King hunt deck practised and its first card solved (Qh5-h7, Edward Lasker v Thomas): the solved message box holds the card's own
//     explanation first and then 'King hunt: ' and its sentence; with the box opened (more) or scrolled, that line is on screen and is what a
//     finger hits at its own place (a hit test, not a read of its text); the board does not move. R18, TWICE: the first version opened the
//     BOX with the kind line, and gates 118, 123 and 181 went red on the merged tree (seat B3: at kunal761 0 of the explanation's 3 lines
//     showed in the box's window); the second put it in the solved goal line, and this gate PASSED it on its text and its clip while the
//     solved message box floats over that line at every phone height - the Desk picture showed it. Hence the hit test. The card names the
//     kind he PICKED: that card's first kind is Queen sacrifice, and the first draft named it so under the King hunt deck - found by this
//     assertion, fixed by dealing a famous card with the kind it was chosen under (_kind).
// CONTROL-RECORD: e061f3e4 2026-12-01 total=14 red=9 scope=trial:c86583298fcd how=#554 n108: the tree before (no BRIL_KIND_MEANING, no meaning line, no kind line on the card), CT_SRC its chess.jsx - TC-R468a and, at both phones, both TC-R468b, TC-R468c and TC-R468d red; the denominators and zero errors green. The fix 14/0 (trial f620bea74335); gate 168 69/0 on it
// CONTROL-RECORD: 06493e72 2026-12-01 total=14 red=4 scope=trial:3ab0248aac2d how=#554 n108: the first draft (the line under the shelf's chips, every picked kind) - both TC-R468b last-kind lines and both TC-R468c red (the line at 716-753 below the Practice button at 697 at kunal761, 493-548 at se)
// CONTROL-RECORD: 7cca42eb 2026-12-01 total=16 red=4 scope=trial:f76d8daf2c82 how=#554 n108, his q5 answer (1 Dec, 'Keep only on the solved card'): the tree before taking the sheet line out - both TC-R468b answer lines and both TC-R468c lines red (the sheet showed King hunt's, then Deflection's sentence); the fix 16/0 (trial 6cf4075f225d) (the gate as run is 7cca42eb; the control tree 1c58db90)
// SELECTOR-OPENED: pz-kind-line reading=presence B6 batch 17: TC-R468d compares the kind line's words read through this hook to the card's kind and hit-tests it
// SELECTOR-OPENED: pz-kind-goal reading=unread B6 batch 17: read into d.goal and d.goalCut, which no line asserts on; the hook is gone from chess.jsx since the sentence left the goal line
// CONTROL-RECORD: 3616e27a 2026-12-14 total=16 red=2 scope=trial:0fb07fc7ac28 how=QA12 (batch 17, B6), THE DEFECT PLANTED under another hook: the deflection sentence drawn in the kinds sheet (data-ct planted-mean, no bril-kind-mean) - TC-R468c red at kunal761 and se on the sheet's words (1 sentence found at both moments); the OLD gate text on the same bundle was 16/0, green (the hook-only line could not see it); the real tree 16/0 on trial c43eebae6bcb
// SELECTOR-OPENED: bril-kind-mean control=3616e27a QA12: the hook is emitted nowhere in chess.jsx since his q5 answer; TC-R468c now reads the kinds' sentences in the sheet's words, and the recorded control planted one and went red
const L=require('../lib');const E=require('../engine-extract.js');const Z=require('../drive/puzzles');
const MEAN=E.BRIL_KIND_MEANING||{},NAME=E.BRIL_KIND_NAME||{};
L.run(async()=>{
  {const keys=Object.keys(NAME);const bad=keys.filter(k=>{const s=MEAN[k];return !(typeof s==='string'&&/^[A-Z]/.test(s)&&/\.$/.test(s)&&s.split(/\s+/).length<=20);});
    const extra=Object.keys(MEAN).filter(k=>!(k in NAME));
    L.say(keys.length>=17&&bad.length===0&&extra.length===0,'node TC-R468a every one of the '+keys.length+' kinds has one plain sentence of at most 20 words ('+bad.length+' without: '+bad.join(', ')+'; '+extra.length+' for no kind)',{bad,extra});}
  const KH=MEAN['king-hunt']||'(no sentence)';
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'280-'+geo,store:{ct_bril_reset_v1:'1',ct_pool:'3'}}));let ok=true;
    const means=()=>b.page.evaluate(()=>{const go=document.querySelector('[data-ct="bril-lib-go"]');const g=go&&go.getBoundingClientRect();const lib=document.querySelector('[data-ct="bril-lib"]');
      return [...document.querySelectorAll('[data-ct="bril-kind-mean"]')].map(e=>{const r=e.getBoundingClientRect();return {kd:e.getAttribute('data-kd'),tx:(e.innerText||'').replace(/\s+/g,' ').trim(),
        on:r.top>=-0.5&&r.bottom<=innerHeight+0.5&&r.left>=-0.5&&r.right<=innerWidth+0.5&&r.height>0,above:!!g&&r.bottom<=g.top+0.5,inSheet:!!lib&&lib.contains(e),t:Math.round(r.top),b:Math.round(r.bottom),goT:g?Math.round(g.top):null};});});
    const chip=async(k)=>{const el=b.page.locator('[data-ct="bril-ckind"][data-k="'+k+'"]').first();await el.scrollIntoViewIfNeeded({timeout:3000}).catch(()=>{});await el.click({timeout:3000});await b.settle(400);};
    let m0=null,m1=null,m2=null,w0=null,w2=null;
    const SENT=Object.values(MEAN).filter(x=>typeof x==='string'&&x.length>10);
    const words=()=>b.page.evaluate((S)=>{const lib=document.querySelector('[data-ct="bril-lib"]');const t=lib?(lib.innerText||'').replace(/\s+/g,' '):'';return {lib:!!lib,found:S.filter(x=>t.indexOf(x)>=0)};},SENT);
    try{await b.open();await b.tile('Review');await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(700);
      m0=await means();w0=await words();await chip('classic|deflection');await chip('classic|king-hunt');m1=await means();await chip('classic|king-hunt');m2=await means();w2=await words();await chip('classic|deflection');await chip('classic|king-hunt');}catch(e){ok=false;L.note(T+'sheet: '+String(e).slice(0,160));}
    const want='King hunt: '+KH;
    const sheetHas=()=>b.page.evaluate((s)=>{const lib=document.querySelector('[data-ct="bril-lib"]');return {lib:!!lib,has:!!lib&&(lib.innerText||'').replace(/\s+/g,' ').indexOf(s)>=0,pressed:!!document.querySelector('[data-ct="bril-ckind"][data-k="classic|king-hunt"][aria-pressed="true"]')};},KH);
    let sh=null;try{sh=await sheetHas();}catch(e){L.note(T+'sheet pick: '+String(e).slice(0,120));}
    L.say(ok&&!!sh&&sh.lib&&sh.pressed,T+'TC-R468b DENOMINATOR the kinds sheet is open with King hunt picked',sh);
    L.say(!!sh&&!sh.has&&!!m1&&m1.length===0,T+'TC-R468b his q5 answer ("Keep only on the solved card"): the sheet shows no kind sentence, by its words and by its hook ('+(sh&&sh.has)+', '+(m1&&m1.length)+')',{sh,m1});
    /* QA12 (batch 17, B6; jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29): TC-R468c read the hook ONLY (no
       bril-kind-mean), and since his q5 answer took the sentence out of the sheet chess.jsx emits that hook nowhere, so the line could not fail -
       a build that put a kind's sentence back in the sheet under any other hook passed it. It now also reads the sheet's WORDS at both moments:
       none of the kinds' sentences (BRIL_KIND_MEANING) is in the sheet's text. */
    L.say(!!m0&&m0.length===0&&!!m2&&m2.length===0&&!!w0&&w0.lib&&w0.found.length===0&&!!w2&&w2.lib&&w2.found.length===0,T+'TC-R468c ... with nothing picked and after unpicking, none either - by its hook and by its words (sentences found in the sheet: '+(w0&&w0.found.length)+', '+(w2&&w2.found.length)+')',{m0,m2,w0,w2});
    let d=null,bd0=null,bd1=null;
    try{await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000});await b.settle(1500);bd0=await b.board();await b.move('h5','h7',0);await b.settle(2500);bd1=await b.board();
      d=await b.page.evaluate(()=>{const k=document.querySelector('[data-ct="pz-kind-line"]');const g=document.querySelector('[data-ct="pz-kind-goal"]');
        const top=document.querySelector('[data-ct="pz-top"]');
        /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026]: the solved words are the white bubble's: its bold first sentence and the text under it, read whole */
        const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)');
        return {all:bub?(bub.textContent||'').replace(/\s+/g,' ').trim():null,kind:k?(k.innerText||'').replace(/\s+/g,' ').trim():null,goal:g?(g.textContent||'').replace(/\s+/g,' ').trim():null,
          goalCut:g?g.scrollHeight-g.clientHeight:null,top:top?(top.innerText||'').replace(/\s+/g,' ').trim():null,vh:innerHeight};});}catch(e){L.note(T+'drill: '+String(e).slice(0,160));}
    const iK=d&&d.all?d.all.indexOf(want):-1,iW=d&&d.all?d.all.indexOf('The queen is given up'):-1;
    L.say(!!d&&iW>=0&&d.kind===want&&iK>iW,T+'TC-R468d the solved box holds the card\'s own explanation first, then "'+want+'" (explanation at '+iW+', kind line at '+iK+')',d);
    let seen=null;try{   /* the bubble's own text scrolled until the kind line's first line is at its top, as a finger does (it was: opened with 'more') */
      seen=await b.page.evaluate(()=>{const k=document.querySelector('[data-ct="pz-kind-line"]');if(!k)return null;let sc=k.parentElement;while(sc&&!/auto|scroll/.test(getComputedStyle(sc).overflowY))sc=sc.parentElement;if(!sc)return null;const s0=sc.getBoundingClientRect();if(k.getBoundingClientRect().bottom>s0.bottom+0.5)sc.scrollTop+=k.getBoundingClientRect().top-s0.top;
        const r=k.getBoundingClientRect(),sr=sc.getBoundingClientRect();const x=r.left+Math.min(40,r.width/2),y=r.top+9;const h=document.elementFromPoint(x,y);return {hit:!!h&&(h===k||k.contains(h)),top:Math.round(r.top),bottom:Math.round(r.bottom),vh:innerHeight,on:r.top>=sr.top-0.5&&r.top+18<=sr.bottom+0.5&&sr.top>=0&&sr.bottom<=innerHeight,scroller:[Math.round(sr.top),Math.round(sr.bottom)],bubble:!!k.closest('[role=dialog]')};});}catch(e){L.note(T+'kind: '+String(e).slice(0,120));}
    L.say(!!seen&&seen.bubble&&seen.hit&&seen.on,T+'TC-R468d ... and it can be SEEN: in the white bubble, scrolled to it where the words run past its room, the kind line is on screen and is what a finger hits at its own place ('+(seen?seen.top+'-'+seen.bottom+', hit '+seen.hit:'none')+')',seen);
    L.say(!!bd0&&!!bd1&&Math.abs(bd0.y-bd1.y)<0.5&&Math.abs(bd0.w-bd1.w)<0.5,T+'TC-R468d the board did not move when the card was solved and the kind appeared',{bd0,bd1});
    L.say(b.errs.length===0,T+'TC-R468 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
});
