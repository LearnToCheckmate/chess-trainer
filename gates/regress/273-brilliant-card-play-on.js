'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: a move he plays on is judged by the app's analysis engine.
// gates/regress/273-brilliant-card-play-on.js - AFTER THE BRILLIANT MOVE HE MAY PLAY ON: THE LINE'S MOVE IS RIGHT, A MOVE AS GOOD IS RIGHT,
// A MOVE THAT LOSES IS NAMED WITH WHY, MARKED ??, THE CELEBRATION ENDS, AND THE CURLED ARROW TAKES HIM BACK. US-R127 / TC-R512a..e.
//
// WHY [#554 seat B3, batch 15 item 120, jobs/when-he-plays-on-after-the-brilliant-move-and-loses-the-card-names-the-move-that-lost-and-why-
// ends-the-celebration-and-lets-him-retry-2026-11-22]. Kunal, Sun 22 Nov 2026, on card evergreen:20Rxe7 after he played on and was mated:
// "I don't understand how this is a good thing I'm losing". His Desk card 70 answer (3) as changed at 6:00pm EST Mon 23 Nov
// (docs/run-answers orchestrator-B14-CARD70-CHANGE3-2026-11-23): the celebration glyph goes, the box names the move and why and ends with how
// to retry ("fxe7 gives no check, so Black mates on g2. Every move here must be a check. Tap the curled arrow to try again from 20.Rxe7+."),
// the move gets a ?? mark, there is NO separate Try again button - the curled arrow (not blue) is the retry and returns to his last right
// move; a move the engine rates as good as the line counts as right.
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 and 320x568 (se). The famous cards' stored lines, from chess.jsx's
// BRIL_CLASSICS, stored as his own brilliant cards WITH that line (the same field a famous card carries, o.bline), so the drill opens on the
// card at once: Anderssen v Dufresne 20.Rxe7+ (he plays 21.fxe7 after 20...Nxe7, the move he played; Black mates with Qxg2) and Edward Lasker
// v Thomas 11.Qxh7+ (at the last move he castles long, 18.O-O-O#, which mates as 18.Kd2# does). The judging is the app's analysis engine.
// ON THE REAL TREE: 30/0 on trial 326a2eddd515 (chess.jsx cd3c11b2f53e), 1 Dec 2026.
// CONTROL-RECORD: f3278d3a 2026-12-01 total=30 red=16 scope=trial:6897a60b2e9c how=#554 B3 item 120: the tree before (item 114 built, no play-on): a solved card refuses every move, so 21.fxe7 is never judged - TC-R512a, b (mark, celebration), c, d and e red at both sizes; green there by design: the preconditions, 'the board did not move' and zero errors
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=30 red=8 scope=trial:612a1c159b5a how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/when-he-plays-on-after-the-brilliant-move-and-loses-the-card-names-the-move-that-lost-and-why-ends-the-celebration-and-lets-him-retry-2026-11-22--554.json, CHECKED at base 52c47fe5; the real tree bundle b1c6eccb4ae4): break a-losing-move-counts-as-right, every move off the line is called as good as the line's, so 21.fxe7 is praised while Black mates - the gate's one run over every situation
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=30 red=4 scope=trial:eda2fe4e7c27 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/when-he-plays-on-after-the-brilliant-move-and-loses-the-card-names-the-move-that-lost-and-why-ends-the-celebration-and-lets-him-retry-2026-11-22--554.json, CHECKED at base 52c47fe5; the real tree bundle b1c6eccb4ae4): break retry-goes-to-the-start, the curled arrow goes back to the position after his brilliant move, not to where he went wrong - the gate's one run over every situation
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=30 red=2 scope=trial:f5dd29904ea7 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/when-he-plays-on-after-the-brilliant-move-and-loses-the-card-names-the-move-that-lost-and-why-ends-the-celebration-and-lets-him-retry-2026-11-22--554.json, CHECKED at base 52c47fe5; the real tree bundle b1c6eccb4ae4): break why-says-nothing-of-the-checks, the why never says every move here must be a check - the gate's one run over every situation
// SELECTOR-OPENED: pz-on-say reading=presence B6 batch 17: TC-R512a matches the play-on box's words (the move, Black mates with Qxg2, every move a check) read through this hook
// CONTROL-RECORD: 3616e27a 2026-12-14 total=32 red=4 scope=trial:0a033924ec8a how=QA12 (batch 17, B6), the hook renamed AND the defect planted: pz-line-why renamed (pz-line-whx) and the explanation kept in the box after the losing move - the new TC-R512b words line red at kunal761 and se, and the old TC-R512b red too (its celebration-glyph check sees the kept text, so the old line was partly guarded by words already); the real tree 32/0 on trial c43eebae6bcb
// CONTROL-RECORD: 0b7517de 2026-12-16 total=32 red=2 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - TC-R512c (the row of six with Flip, the retry the curled arrow) red at kunal761 and se (base: five). Trial ce65786b6336 32/0
// SELECTOR-OPENED: pz-line-why control=3616e27a QA12: the explanation is read by its words (the card's why from BRIL_CLASSICS) in the box when solved and gone after 21.fxe7; the recorded control renamed the hook and kept the explanation, and TC-R512b went red
const L=require('../lib');
const E=require('../engine-extract.js');
const row=(id)=>{const r=(E.BRIL_CLASSICS||[]).find(x=>x[0]===id);return r?{fen:r[2],uci:r[3],label:'Brilliant',ts:1791000000000,last:null,why:r[6],no:r[4],line:String(r[5]).split(' ')}:null;};
const EVG=row('evergreen:20Rxe7'),LAS=row('lasker-thomas:11Qxh7');
const GEOS=(process.env.CT_G273_GEOS||'kunal761,se').split(',');
L.run(async()=>{
  L.say(!!EVG&&EVG.line.join(' ')==='Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#'&&!!LAS&&LAS.line.length===14,'TC-R512 PRECONDITION the two famous cards and their stored lines');
  for(const geo of GEOS){
    const open=async(card)=>{const b=await L.launch(L.geoOpts({geo,name:'bril-on-'+geo,store:{ct_mybrilliancies:[card],ct_bril_reset_v1:'1',ct_bril_lib:'0',ct_pool:'3'}}));await b.open();
      let ok=true;try{await b.tile('Review');await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(1500);}catch(e){ok=false;}return {b,ok};};
    const box=(b)=>b.page.evaluate(()=>{const g=(s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};const m=document.querySelector('[data-ct="pz-msg"]');
      const rs=document.querySelector('[data-ct="drill-reset-solved"]');const bd=document.querySelector('[data-ct="rev-badge"]');
      return {on:g('[data-ct="pz-on-say"]'),lost:!!document.querySelector('[data-ct="pz-on-say"][data-lost="1"]'),say:g('[data-ct="pz-line-say"]'),why:g('[data-ct="pz-line-why"]'),msg:m?(m.innerText||'').replace(/\s+/g,' ').trim():null,
        ink:(()=>{const e=document.querySelector('[data-ct="pz-on-say"]');return e?getComputedStyle(e).color:null;})(),badge:bd?(bd.textContent||'').trim():null,resetLabel:rs?rs.getAttribute('aria-label'):null,resetInk:rs?getComputedStyle(rs).color:null,
        rowN:document.querySelectorAll('[data-ct="drill-row"] button').length,blue:[...document.querySelectorAll('[data-ct="drill-row"] svg')].filter(s=>/5b9bd5/i.test(s.outerHTML)).length};});
    const tap=async(b,ct)=>{try{await b.page.locator('[data-ct="'+ct+'"]').first().click({timeout:3000});await b.settle(500);return true;}catch(e){return false;}};
    const until=async(b,pred,ms)=>{const t0=Date.now();let s=null;while(Date.now()-t0<ms){s=await box(b);if(pred(s))return s;await b.settle(300);}return s;};
    // ── the evergreen card: 20.Rxe7+, 20...Nxe7, and he plays 21.fxe7 ───────────────────────────────────────────────────────────────
    {const {b,ok}=await open(EVG);let solved=ok;try{await b.move('e1','e7',0);await b.settle(2500);}catch(e){solved=false;}
     const s0=await box(b);
     L.say(solved&&!!s0&&/Rd8|Qxd7|queen|rook/i.test(s0.msg||'')&&s0.badge==='!!'&&!s0.lost,geo+' TC-R512 PRECONDITION 20.Rxe7+ solves the card: its explanation shows and the move is marked !!',s0);
     await tap(b,'pz-line-fwd');const s1=await box(b);
     L.say(!!s1&&/^1 of 8: 20…Nxe7\.$/.test(s1.say||''),geo+' TC-R512 PRECONDITION one step plays the line\'s 20...Nxe7 ("'+(s1&&s1.say)+'"); his turn');
     const bd0=await b.board();let played=true;try{await b.move('f6','e7',0);}catch(e){played=false;}
     const s2=await until(b,s=>s&&s.lost,12000);const bd1=await b.board();
     L.say(played&&!!s2&&s2.lost&&/^✗ 21\.fxe7 gives no check, and it loses\./.test(s2.on||''),geo+' TC-R512a he plays 21.fxe7 off the line and the box names the move: "'+(s2&&s2.on)+'"',s2);
     L.say(!!s2&&/Black mates with Qxg2\./.test(s2.on||'')&&/Every move here must be a check\./.test(s2.on||''),geo+' TC-R512a and says why, from the board: Black mates with Qxg2, and every move of his left in the line is a check');
     L.say(!!s2&&/Tap the curled arrow to try again from 20\.Rxe7\.?\+?\.?$/.test(s2.on||'')||(!!s2&&/Tap the curled arrow to try again from 20\.Rxe7\+\.$/.test(s2.on||'')),geo+' TC-R512a and ends with how to retry, from 20.Rxe7+ ("'+(s2&&(s2.on||'').slice(-60))+'")');
     /* QA12 (batch 17, B6; jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29): "the explanation is gone" read the
        hook ONLY (s2.why===null) and no line here asserts that hook present, so a build that renamed it and left the explanation up passed. It is
        now read by its WORDS too: the card's own explanation (its why, from BRIL_CLASSICS) is in the box when the card is solved (s0) and is not
        in it after the losing move (s2). */
     const WHY0=String(EVG&&EVG.why||'').slice(0,40),whyIn=(x)=>!!WHY0&&!!x&&(x.msg||'').indexOf(WHY0)>=0;
     L.say(!!s0&&whyIn(s0)&&!!s2&&!whyIn(s2),geo+' TC-R512b by its words: the card\'s explanation ("'+WHY0+'...") is in the box when it is solved ('+whyIn(s0)+') and gone after 21.fxe7 ('+(s2?!whyIn(s2):'not read')+')');
     L.say(!!s2&&s2.badge==='??'&&!/🎉/.test(s2.msg||'')&&s2.why===null&&s2.ink==='rgb(163, 49, 31)',geo+' TC-R512b the celebration ends: his move is marked ?? (badge "'+(s2&&s2.badge)+'"), the explanation and its glyph are gone, and the words are in the red a wrong move has ('+(s2&&s2.ink)+')');   /* RE-KEYED batch 18 LY26 (his picture H): the words are in the white bubble, which has no coloured edge; the red of a wrong move is in its words. Was the box's left edge, no longer green */
     L.say(!!s2&&s2.resetLabel==='Try again'&&s2.rowN===6&&!/91, 155, 213/.test(s2.resetInk||''),geo+' TC-R512c no separate Try again button: the curled arrow on the same row of six is the retry (RE-PINNED batch 17 LY20, pick A: Flip before the forward arrow; the row reads '+(s2&&s2.rowN)+' buttons; at #555 B3 from seven: upright the card arrows are in the top row, his q17; '+(s2&&s2.resetLabel)+', ink '+(s2&&s2.resetInk)+', not blue)');
     L.say(!!bd0&&!!bd1&&Math.abs(bd1.y-bd0.y)<0.5&&Math.abs(bd1.w-bd0.w)<0.5,geo+' TC-R512b the board did not move');
     await tap(b,'drill-reset-solved');const s3=await box(b);
     L.say(!!s3&&!s3.lost&&s3.on===null&&/^1 of 8: 20…Nxe7\.$/.test(s3.say||'')&&s3.resetLabel==='Reset',geo+' TC-R512c one tap on the curled arrow takes him back to where he went wrong: after 20...Nxe7, his turn again ("'+(s3&&s3.say)+'")');
     // the line's own move is right, and the reply comes from the line
     let p2=true;try{await b.move('a4','d7',0);}catch(e){p2=false;}const s4=await until(b,s=>s&&/^3 of 8: /.test(s.say||''),4000);
     L.say(p2&&!!s4&&/^3 of 8: 21…Kxd7\.$/.test(s4.say||'')&&!s4.lost&&s4.on===null,geo+' TC-R512d the line\'s 21.Qxd7+ is right: the reply 21...Kxd7 comes from the line ("'+(s4&&s4.say)+'")');
     L.say(b.errs.length===0,geo+' TC-R512 zero app errors (evergreen)',b.errs.slice(0,3));
     await b.close();}
    // ── the Lasker card: at the last move he castles long, which mates as Kd2 does ───────────────────────────────────────────────────
    {const {b,ok}=await open(LAS);let solved=ok;try{await b.move('h5','h7',0);await b.settle(2500);}catch(e){solved=false;}
     for(let k=0;k<13;k++){await b.page.locator('[data-ct="pz-line-fwd"]').first().click({timeout:3000}).catch(()=>{});await b.settle(300);}   // a finger's pace: each step lands before the next
     await b.settle(500);const s0=await box(b);
     L.say(solved&&!!s0&&/^13 of 14: 17…Kg1\.$/.test(s0.say||''),geo+' TC-R512 PRECONDITION the Lasker card stepped to 17...Kg1, his last move to play ("'+(s0&&s0.say)+'")');
     let played=true;try{await b.move('e1','c1',0);}catch(e){played=false;}
     const s1=await until(b,s=>s&&s.on&&/works too|could not judge/.test(s.on),10000);
     L.say(played&&!!s1&&/^✓ 18\.O-O-O# works too: the engine rates it as good as 18\.Kd2#\./.test(s1.on||'')&&!s1.lost&&s1.badge!=='??',geo+' TC-R512e a move as good as the line\'s counts as right: 18.O-O-O# mates too ("'+(s1&&s1.on)+'")',s1);
     L.say(b.errs.length===0,geo+' TC-R512 zero app errors (Lasker)',b.errs.slice(0,3));
     await b.close();}
  }
},'273-brilliant-card-play-on');
