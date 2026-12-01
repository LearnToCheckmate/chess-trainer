'use strict';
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
//  b  (kunal761, se) in the sheet, picking King hunt on the famous-games shelf shows one line under that shelf, 'King hunt: ' and its
//     sentence - DENOMINATOR: before the pick, no meaning line is shown; unpicking it takes the line away;
//  c  the line is inside the screen's width and inside the sheet's scroller;
//  d  the King hunt deck practised and its first card solved (Qh5-h7, Edward Lasker v Thomas), the solved box opens with 'King hunt: ' and
//     its sentence, ABOVE the card's own explanation (its words 'The queen is given up' come after it). The card names the kind he PICKED:
//     that card's first kind is Queen sacrifice, and the first draft named it so under the King hunt deck - found by this assertion, fixed by
//     dealing a famous card with the kind it was chosen under (_kind).
// CONTROL-RECORD: e061f3e4 2026-12-01 total=14 red=7 scope=trial:c86583298fcd how=#554 n108: the tree before (no BRIL_KIND_MEANING, no meaning line, no kind line on the card), CT_SRC its chess.jsx - TC-R468a, both TC-R468b pick lines, both TC-R468c and both TC-R468d red; the denominators, the unpick lines and zero errors green. The fix 14/0 (trial d628bf27e5a4); gate 168 69/0 on it
const L=require('../lib');const E=require('../engine-extract.js');
const MEAN=E.BRIL_KIND_MEANING||{},NAME=E.BRIL_KIND_NAME||{};
L.run(async()=>{
  {const keys=Object.keys(NAME);const bad=keys.filter(k=>{const s=MEAN[k];return !(typeof s==='string'&&/^[A-Z]/.test(s)&&/\.$/.test(s)&&s.split(/\s+/).length<=20);});
    const extra=Object.keys(MEAN).filter(k=>!(k in NAME));
    L.say(keys.length>=17&&bad.length===0&&extra.length===0,'node TC-R468a every one of the '+keys.length+' kinds has one plain sentence of at most 20 words ('+bad.length+' without: '+bad.join(', ')+'; '+extra.length+' for no kind)',{bad,extra});}
  const KH=MEAN['king-hunt']||'(no sentence)';
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch({geo,name:'280-'+geo,store:{ct_bril_reset_v1:'1',ct_pool:'3'}});let ok=true;
    const means=()=>b.page.evaluate(()=>{const sc=document.querySelector('[data-ct="bril-lib-scroll"]');const q=sc&&sc.getBoundingClientRect();
      return [...document.querySelectorAll('[data-ct="bril-kind-mean"]')].map(e=>{const r=e.getBoundingClientRect();return {kd:e.getAttribute('data-kd'),tx:(e.innerText||'').replace(/\s+/g,' ').trim(),
        in:r.left>=-0.5&&r.right<=innerWidth+0.5&&!!q&&r.left>=q.left-0.5&&r.right<=q.right+0.5,shelf:!!e.closest('[data-ct="bril-classics"]')};});});
    const chip=async(k)=>{const el=b.page.locator('[data-ct="bril-ckind"][data-k="'+k+'"]').first();await el.scrollIntoViewIfNeeded({timeout:3000}).catch(()=>{});await el.click({timeout:3000});await b.settle(400);};
    let m0=null,m1=null,m2=null;
    try{await b.open();await b.tile('Review');await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(700);
      m0=await means();await chip('classic|king-hunt');m1=await means();await chip('classic|king-hunt');m2=await means();await chip('classic|king-hunt');}catch(e){ok=false;L.note(T+'sheet: '+String(e).slice(0,160));}
    L.say(ok&&!!m0&&m0.length===0,T+'TC-R468b DENOMINATOR the sheet is open and, with nothing picked, no meaning line shows ('+(m0&&m0.length)+')',m0);
    const want='King hunt: '+KH;
    L.say(!!m1&&m1.length===1&&m1[0].kd==='king-hunt'&&m1[0].tx===want&&m1[0].shelf,T+'TC-R468b picking King hunt shows its sentence under the famous-games shelf: "'+(m1&&m1[0]&&m1[0].tx)+'"',m1);
    L.say(!!m2&&m2.length===0,T+'TC-R468b unpicking it takes the line away ('+(m2&&m2.length)+')',m2);
    L.say(!!m1&&m1.length===1&&m1[0].in,T+'TC-R468c the line is inside the screen and the sheet\'s width',m1);
    let d=null;
    try{await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000});await b.settle(1500);await b.move('h5','h7',0);await b.settle(2500);
      d=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-msg-text"]');const k=document.querySelector('[data-ct="pz-kind-line"]');
        return {all:t?(t.innerText||'').replace(/\s+/g,' ').trim():null,kind:k?(k.innerText||'').replace(/\s+/g,' ').trim():null,first:!!(t&&k&&t.firstElementChild===k)};});}catch(e){L.note(T+'drill: '+String(e).slice(0,160));}
    const iK=d&&d.all?d.all.indexOf(want):-1,iW=d&&d.all?d.all.indexOf('The queen is given up'):-1;
    L.say(!!d&&d.kind===want&&d.first&&iK===0&&iW>iK,T+'TC-R468d the solved card opens with "'+want+'" above its explanation (at '+iK+', the explanation at '+iW+')',d);
    L.say(b.errs.length===0,T+'TC-R468 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
});
