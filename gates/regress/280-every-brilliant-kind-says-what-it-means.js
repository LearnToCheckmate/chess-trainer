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
//  b  (kunal761, se) in the sheet, Deflection then King hunt picked on the famous-games shelf: one line, 'King hunt: ' and its sentence
//     (the kind last picked) - DENOMINATOR: before any pick, no meaning line; King hunt unpicked, the line is Deflection's;
//  c  the line is on screen with no scroll, inside the sheet, above the Practice button. The first draft put it under the shelf's chips,
//     where at 375x761 it sat below the fold (seen in the picture for his Desk card, not by this gate's then width-only check);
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
const L=require('../lib');const E=require('../engine-extract.js');
const MEAN=E.BRIL_KIND_MEANING||{},NAME=E.BRIL_KIND_NAME||{};
L.run(async()=>{
  {const keys=Object.keys(NAME);const bad=keys.filter(k=>{const s=MEAN[k];return !(typeof s==='string'&&/^[A-Z]/.test(s)&&/\.$/.test(s)&&s.split(/\s+/).length<=20);});
    const extra=Object.keys(MEAN).filter(k=>!(k in NAME));
    L.say(keys.length>=17&&bad.length===0&&extra.length===0,'node TC-R468a every one of the '+keys.length+' kinds has one plain sentence of at most 20 words ('+bad.length+' without: '+bad.join(', ')+'; '+extra.length+' for no kind)',{bad,extra});}
  const KH=MEAN['king-hunt']||'(no sentence)';
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch({geo,name:'280-'+geo,store:{ct_bril_reset_v1:'1',ct_pool:'3'}});let ok=true;
    const means=()=>b.page.evaluate(()=>{const go=document.querySelector('[data-ct="bril-lib-go"]');const g=go&&go.getBoundingClientRect();const lib=document.querySelector('[data-ct="bril-lib"]');
      return [...document.querySelectorAll('[data-ct="bril-kind-mean"]')].map(e=>{const r=e.getBoundingClientRect();return {kd:e.getAttribute('data-kd'),tx:(e.innerText||'').replace(/\s+/g,' ').trim(),
        on:r.top>=-0.5&&r.bottom<=innerHeight+0.5&&r.left>=-0.5&&r.right<=innerWidth+0.5&&r.height>0,above:!!g&&r.bottom<=g.top+0.5,inSheet:!!lib&&lib.contains(e),t:Math.round(r.top),b:Math.round(r.bottom),goT:g?Math.round(g.top):null};});});
    const chip=async(k)=>{const el=b.page.locator('[data-ct="bril-ckind"][data-k="'+k+'"]').first();await el.scrollIntoViewIfNeeded({timeout:3000}).catch(()=>{});await el.click({timeout:3000});await b.settle(400);};
    let m0=null,m1=null,m2=null;
    try{await b.open();await b.tile('Review');await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(700);
      m0=await means();await chip('classic|deflection');await chip('classic|king-hunt');m1=await means();await chip('classic|king-hunt');m2=await means();await chip('classic|deflection');await chip('classic|king-hunt');}catch(e){ok=false;L.note(T+'sheet: '+String(e).slice(0,160));}
    L.say(ok&&!!m0&&m0.length===0,T+'TC-R468b DENOMINATOR the sheet is open and, with nothing picked, no meaning line shows ('+(m0&&m0.length)+')',m0);
    const want='King hunt: '+KH;
    L.say(!!m1&&m1.length===1&&m1[0].kd==='king-hunt'&&m1[0].tx===want&&m1[0].inSheet,T+'TC-R468b with Deflection then King hunt picked, the sheet shows the LAST kind\'s sentence: "'+(m1&&m1[0]&&m1[0].tx)+'"',m1);
    L.say(!!m2&&m2.length===1&&m2[0].kd==='deflection'&&m2[0].tx===('Deflection: '+(MEAN['deflection']||'')),T+'TC-R468b unpicking King hunt shows the kind still picked, Deflection ('+(m2&&m2[0]&&m2[0].kd)+')',m2);
    L.say(!!m1&&m1.length===1&&m1[0].on&&m1[0].above,T+'TC-R468c the line is on screen with no scroll, above the Practice button ('+(m1&&m1[0]&&(m1[0].t+'-'+m1[0].b+', Practice at '+m1[0].goT))+')',m1);
    let d=null,bd0=null,bd1=null;
    try{await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000});await b.settle(1500);bd0=await b.board();await b.move('h5','h7',0);await b.settle(2500);bd1=await b.board();
      d=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-msg-text"]');const k=document.querySelector('[data-ct="pz-kind-line"]');const g=document.querySelector('[data-ct="pz-kind-goal"]');
        const top=document.querySelector('[data-ct="pz-top"]');
        return {all:t?(t.innerText||'').replace(/\s+/g,' ').trim():null,kind:k?(k.innerText||'').replace(/\s+/g,' ').trim():null,goal:g?(g.textContent||'').replace(/\s+/g,' ').trim():null,
          goalCut:g?g.scrollHeight-g.clientHeight:null,top:top?(top.innerText||'').replace(/\s+/g,' ').trim():null,vh:innerHeight};});}catch(e){L.note(T+'drill: '+String(e).slice(0,160));}
    const iK=d&&d.all?d.all.indexOf(want):-1,iW=d&&d.all?d.all.indexOf('The queen is given up'):-1;
    L.say(!!d&&iW>=0&&d.kind===want&&iK>iW,T+'TC-R468d the solved box holds the card\'s own explanation first, then "'+want+'" (explanation at '+iW+', kind line at '+iK+')',d);
    let seen=null;try{const more=b.page.locator('[data-ct="pz-msg-more"]');if(await more.count()){await more.first().click({timeout:3000});await b.settle(600);}
      seen=await b.page.evaluate(()=>{const k=document.querySelector('[data-ct="pz-kind-line"]');if(!k)return null;k.scrollIntoView({block:'nearest'});const r=k.getBoundingClientRect();const x=r.left+Math.min(40,r.width/2),y=r.top+Math.min(9,r.height/2);const h=document.elementFromPoint(x,y);return {hit:!!h&&(h===k||k.contains(h)),top:Math.round(r.top),bottom:Math.round(r.bottom),vh:innerHeight,on:r.top>=0&&r.bottom<=innerHeight};});}catch(e){L.note(T+'more: '+String(e).slice(0,120));}
    L.say(!!seen&&seen.hit&&seen.on,T+'TC-R468d ... and it can be SEEN: with the box opened (more) or scrolled, the kind line is on screen and is what a finger hits at its own place ('+(seen?seen.top+'-'+seen.bottom+', hit '+seen.hit:'none')+')',seen);
    L.say(!!bd0&&!!bd1&&Math.abs(bd0.y-bd1.y)<0.5&&Math.abs(bd0.w-bd1.w)<0.5,T+'TC-R468d the board did not move when the card was solved and the kind appeared',{bd0,bd1});
    L.say(b.errs.length===0,T+'TC-R468 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
});
