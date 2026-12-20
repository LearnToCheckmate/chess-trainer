'use strict';
// #554 card 100 BACK ON (orchestrator-B15-CARD-100-IS-NOT-BRILLIANT-2026-12-01): this is gate 297 as re-keyed to his q19 C, under a new number (306; 305 is B3's item 31).
// 297 stays RETIRED in gates/gate-manifest.tsv because the floor register is append-only and its lowering row for 297 requires 297 to read
// 'retired' (gatemanifest.sh refuses a lowered gate coming back as required), so the restored gate takes the next free number and raises the floor.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62]: every launch here passes ct_pool '3'.
// gates/regress/306-review-best-three-lines-as-cards-q19c.js - REVIEW SHOWS THE BEST THREE LINES AS SHORT CARDS AT EVERY POSITION, THE GRADE AND
// THE EXPLANATION IN A SHEET, AND PLAYS A LINE OUT. US-R261 / TC-R538a..f.
// RE-KEYED TO HIS q19 PICK C [#554, docs/run-answers orchestrator-B15-DESK-ANSWERS-Q12-TO-Q19-2026-12-01 part 7: "three short one-line cards
// (rank, first move, score) at every position, with the grade row and the explanation moved into a sheet so all three fit"; the lead's calls of
// 1 Dec: side by side in one 44px row under 360 wide, stacked as drawn on his phone; the graph slims to what is left; the 'why' chip at the end
// of the move strip and a tap on the current move open the sheet]. It was B3's engine-on reading of card 100 (pick A), kept below as history.
// WHAT IT READS: the bundle under test (CT_APP), the Opera game at the start, after 4.dxe5 (ply 7) and after 9...b5 (ply 18), engine line OFF,
// then ON, at kunal761 and 320x568.
//  TC-R538a at each of the three positions, engine line off: three short cards, ranked 1, 2, 3, each a first move and a score, ALL THREE IN
//           VIEW - under the move strip and above the button row, inside the screen - stacked 27 tall at 375x761, side by side 44 tall at 320x568;
//           and no grade row and no explanation in the band.
//  TC-R538b the grade sheet: the 'why' chip opens it with the move's grade row and its explanation; a tap on the current move in the strip opens
//           it too; its cross closes it.
//  TC-R538c the board shows the three first moves as numbered arrows (1, 2, 3).
//  TC-R538d the board is untouched: 375 wide at 118 at 375x761, 320 wide at 58 at 320x568 - the figures of the tree before (8048dc15, 1f68f966),
//           at every position, with the engine line on and with a line open.
//  TC-R538e a tap on card 1 plays its first move on the board, the card shows its idea sentence (it starts with that move), the solid triangles
//           step the line on (another note) and back, and the cross brings the three cards back; with the engine line on there are still three.
//  TC-R538f zero app errors.
//  TC-R538g [#554 item 63] at the last ply (the mate) the cards say 'No moves here: the game is over.' within 5 s, no card waiting on the engine.
// HISTORY (B3, card 100 pick A): ON THE REAL TREE: 13 pass, 0 fail on trial c9a6d06f092a (e076c0ab's chess.jsx), 1 Dec 2026.
// HISTORY (B3, card 100 pick A), a control record no longer in force (its line kept, not in the audit format): e076c0ab 2026-12-01 total=13 red=6 scope=trial:ea0b95315140 how=#554 B3 the gate as committed at e076c0ab against the tree before the change (8048dc15's chess.jsx, no line cards): TC-R538b, TC-R538c and TC-R538e red at kunal761 and 320x568; TC-R538a, d, f and the font pin green
// CONTROL-RECORD: 083b8c98 2026-12-08 total=29 red=2 scope=trial:3bcfdd285290 how=#555 B3, the tree before the result line (a545fd5e's chess.jsx): TC-R538g red at kunal761 and se - the box says 'No moves here: the game is over.' where 'Checkmate. White wins, 1-0' is asked for (TC-R538g2, the line fits, passes there because the old words fit too). The fixed bundle reads 29 pass, 0 fail
// CONTROL-RECORD: ef63360f 2026-12-01 total=25 red=20 scope=trial:a74862839544 how=#554 card 100 as his q19 C (seat B5): the lead's tree with card 100's cards switched off (50279598 + the gate 250 fix, REV_LINE_CARDS_ON=false, the band as before C) - TC-R538a and TC-R538c red at every ply at kunal761 and se, TC-R538b, one TC-R538d and two TC-R538e red at each; the C tree 25/0 (trial 6c1b46a03cf8)
// CONTROL-RECORD: 945a1c05 2026-12-02 total=27 red=2 scope=trial:5877bb434214 how=#554 item 63 (seat B5), TC-R538g: 945a1c05's bundle, before the fix (the reading at a position with no legal moves was null) - TC-R538g red at kunal761 and 320x568, the cards pending for the whole 5 s with three placeholder cards; the merged tree with the fix (trial de6b994922db) 27/0
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=27 red=2 scope=trial:b03c7e7b30e0 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/review-shows-the-best-three-lines-and-their-ideas-as-line-cards-2026-12-01--554.json, run at base 3bd69f73; the real tree bundle aed2cba0426c passed every checked line): break the-idea-is-written-by-hand, every card says the same invented sentence instead of reading its idea off its own line - red: TC-R538e
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=27 red=6 scope=trial:9cc262c5ddb0 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/review-shows-the-best-three-lines-and-their-ideas-as-line-cards-2026-12-01--554.json, run at base 3bd69f73; the real tree bundle aed2cba0426c passed every checked line): break the-arrows-carry-no-number, the three arrows are drawn without their rank - red: TC-R538c
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=27 red=2 scope=trial:fd9e393d14a6 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/review-shows-the-best-three-lines-and-their-ideas-as-line-cards-2026-12-01--554.json, run at base 3bd69f73; the real tree bundle aed2cba0426c passed every checked line): break the-line-never-reaches-the-board, a tap selects the card and steps its note, but the board never shows the line - red: TC-R538e
// CONTROL-RECORD: 42a104aa 2026-12-10 total=29 red=3 scope=trial:425964f38c18 how=#555 B2, the one board height re-key (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): THE TREE BEFORE (a33b4ddf's chess.jsx) - TC-R538d (twice) and TC-R538e red at kunal761 (the board at 118 against 225.5); TC-R538a stays green there, the old cards also lie under the bottom bar; on trial 430548cddc07 (the re-keyed tree) green
// CONTROL-RECORD: d1d704b6 2026-12-10 total=29 red=3 scope=trial:0622d6838e8a how=#555 B2 job 34 (his q24 A), the re-key to one 44 row on Full: THE TREE BEFORE (044d2055's chess.jsx, the cards stacked 21 tall at kunal761) - TC-R538a red at kunal761 at plies 0, 7 and 18; the change (trial a49d6563bbe7) 29/0
// SELECTOR-OPENED: rev-line-card reading=presence B6 batch 17: TC-R538a needs three cards read through this hook (cards.length===3, ranks 1-3); the later cards===0 at the mate sits behind that presence
// SELECTOR-OPENED: rev-line-first reading=presence B6 batch 17: TC-R538a needs each card's first move, two characters or more, read through this hook
// SELECTOR-OPENED: rev-line-score reading=presence B6 batch 17: TC-R538a matches each card's score against the eval shapes, read through this hook
// SELECTOR-OPENED: rev-line-idea reading=presence B6 batch 17: TC-R538h needs the open card's idea to start with the first move and run past it, read through this hook
// SELECTOR-OPENED: rev-line-note reading=presence B6 batch 17: TC-R538h needs the note to change between two positions; on absence both read empty and the line is red
// SELECTOR-OPENED: rev-lines reading=presence B6 batch 17: TC-R538g needs data-state none read off this hook at the mate
// SELECTOR-OPENED: rev-grade-sheet reading=presence B6 batch 17: TC-R538b needs the sheet (s1, s3) with its grade row and words; its closed read (s2) sits behind that presence
// SELECTOR-OPENED: rev-grade-close reading=nav B6 batch 17: clicked; on absence the click throws, s2 and s3 stay null and TC-R538b is red
// SELECTOR-OPENED: rev-why-chip reading=nav B6 batch 17: clicked; on absence the click throws and s1 stays null (TC-R538b red)
// SELECTOR-OPENED: rev-line-next reading=nav B6 batch 17: clicked; on absence the click throws and p2..p4 stay null (TC-R538h red)
// SELECTOR-OPENED: rev-line-prev reading=nav B6 batch 17: clicked; on absence the click throws and p3, p4 stay null (TC-R538h red)
// SELECTOR-OPENED: rev-line-close reading=nav B6 batch 17: clicked; on absence the click throws and p4 stays null (TC-R538h red)
const L=require('../lib');const R=require('../drive/review');
// RE-KEYED [#555 B2, jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his pick docs/run-answers
// build__1796689671409-q18-answer: "the engine lines card showing as many lines as fit above the buttons (2 at kunal761; the third is reached in
// the card as it is reached today)"]: at 375x761 the board is at 226 (225.5 read), the cards sit under the BOTTOM PLAYER BAR, two whole in view
// at 21 to 27 tall above the buttons and the third under them in the band (it scrolls); 320x568 is unchanged (58, the 44 row side by side).
// RE-KEYED AGAIN [#555 B2, jobs/on-full-the-three-line-cards-share-one-row-so-the-graph-gets-58-points-2026-12-04, his q24 answer A]: on the graph's
// Full setting - the default, which every launch here has - the three cards share ONE 44 row at kunal761 as at 320x568, all three in view above the
// buttons (TC-R538a reads side by side at both geometries now); the stack, which Half keeps, is gate 350-review-line-cards-one-row-on-full's.
const BOARD={kunal761:{w:375,top:225.5},se:{w:320,top:58}};
const read=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];const r=g&&g.getBoundingClientRect();
  const pos=g?[...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?(im.getAttribute('src')||'').slice(-24):'.';}).join('|'):null;
  const R=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return {t:Math.round(q.top),b:Math.round(q.bottom),l:Math.round(q.left),r:Math.round(q.right),h:Math.round(q.height)};};
  const strip=R(document.querySelector('[data-ct="strip-row"]')),pb=R(document.querySelector('[data-ct="pbar-bottom"]')),tb=R(document.querySelector('[data-ct="rev-toolbar"]'));
  const cards=[...document.querySelectorAll('[data-ct="rev-line-card"]')].map(c=>({rank:c.getAttribute('data-rank'),on:c.getAttribute('data-on')==='1',first:((c.querySelector('[data-ct="rev-line-first"]')||{}).innerText||'').trim(),
    score:((c.querySelector('[data-ct="rev-line-score"]')||{}).innerText||'').trim(),idea:((c.querySelector('[data-ct="rev-line-idea"]')||(c.getAttribute('data-on')==='1'&&document.querySelector('[data-ct="rev-line-bubble"] [data-ct="rev-line-idea"]'))||{}).innerText||'').trim(),box:R(c)}));   /* batch 18 RV39: an open card's idea is drawn in the bubble at the top (rev-line-bubble), not in the card */
  const band=document.querySelector('[data-ct="rev-compact"]');const sheet=document.querySelector('[data-ct="rev-grade-sheet"]');
  return {board:r?{w:+r.width.toFixed(1),top:+r.top.toFixed(1)}:null,pos,cards,strip,pb,tb,vw:innerWidth,vh:innerHeight,
    arrows:[...document.querySelectorAll('[data-arrow-n]')].map(a=>a.getAttribute('data-arrow-n')).sort().join(','),state:(document.querySelector('[data-ct="rev-lines"]')||{getAttribute:()=>null}).getAttribute('data-state'),
    gradeInBand:!!(band&&(band.querySelector('[data-ct="rev-move-line"]')||band.querySelector('[data-ct="rev-why"]'))),
    sheet:sheet?{grade:!!sheet.querySelector('[data-ct="rev-move-line"]'),why:((sheet.querySelector('[data-ct="rev-why-txt"]')||{}).innerText||'').trim().slice(0,80)}:null,
    note:((document.querySelector('[data-ct="rev-line-note"]')||{}).innerText||'').trim()};});
const waitReady=async(b)=>{let r=null;for(let i=0;i<40;i++){await b.page.waitForTimeout(400);r=await read(b);if(r.state==='ready'||r.state==='none'||r.state==='open')break;}return r;};
const boardOk=(r,geo)=>!!r&&!!r.board&&Math.abs(r.board.w-BOARD[geo].w)<0.6&&Math.abs(r.board.top-BOARD[geo].top)<0.6;
L.run(async()=>{
  for(const geo of ['kunal761','se']){
    const b=await L.launch({geo,name:'g297-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await R.ensureReview(b,'opera');await R.startReview(b);}catch(e){ok=false;L.note(geo+': review not reached: '+String(e).slice(0,120));}
    const side=true;const boards=[];   /* RE-KEYED [#555 B2 job 34, his q24 A]: on the graph's Full setting (the default; no launch here sets ct_graphsize) the three share one 44 row at kunal761 too, all three in view; Half's stack is gate 350-review-line-cards-one-row-on-full's */
    for(const ply of [0,7,18]){let r=null;try{await R.goPly(b,ply);await b.settle(600);r=await waitReady(b);}catch(e){L.note(geo+' ply '+ply+': '+String(e).slice(0,100));}
      r=r||{cards:[]};boards.push(r);const t='TC-R538a '+geo+' ply '+ply+': ';
      const inView=(c,k)=>!!c.box&&!!r.tb&&(side?(!!r.strip&&c.box.t>=r.strip.b-0.5&&c.box.b<=r.tb.t+0.5):(!!r.pb&&c.box.t>=r.pb.b-0.5&&(k===2||c.box.b<=r.tb.t+0.5)))&&c.box.l>=-0.5&&c.box.r<=r.vw+0.5;
      const shape=(c)=>side?c.box.h===44:(c.box.h>=21&&c.box.h<=27);
      const row=side?(r.cards.length===3&&r.cards.every(c=>Math.abs(c.box.t-r.cards[0].box.t)<1)):(r.cards.length===3&&r.cards[1].box.t>=r.cards[0].box.b&&r.cards[2].box.t>=r.cards[1].box.b);
      L.say(ok&&r.cards.length===3&&r.cards.every((c,k)=>c.rank===String(k+1)&&c.first.length>=2&&/^(?:[+-]?\d+\.\d|-?M\d+|1-0|0-1)$/.test(c.score))&&r.cards.every(inView)&&r.cards.every(shape)&&row&&!r.gradeInBand,
        t+'three short cards ranked 1-3, a first move and a score each, '+(side?'all three in view under the strip and above the buttons (side by side, 44 tall)':'under the bottom player bar, the first two in view above the buttons and the third in the band under them (stacked, 21 to 27 tall)')+', no grade row or explanation in the band ('+r.cards.map(c=>c.rank+' '+c.first+' '+c.score+' @'+(c.box&&c.box.t)+'-'+(c.box&&c.box.b)).join(' | ')+'; strip ends '+(r.strip&&r.strip.b)+', buttons start '+(r.tb&&r.tb.t)+')',{cards:r.cards,gradeInBand:r.gradeInBand});
      L.say(r.arrows==='1,2,3','TC-R538c '+geo+' ply '+ply+': the board shows the three first moves as numbered arrows ('+(r.arrows||'none')+')');
    }
    L.say(boards.length===3&&boards.every(r=>boardOk(r,geo)),'TC-R538d '+geo+': the board is untouched at every position - '+BOARD[geo].w+' wide at '+BOARD[geo].top+', the tree before\'s figures ('+boards.map(r=>r.board&&(r.board.w+'@'+r.board.top)).join(', ')+')');
    // b: the sheet, at ply 7
    let s1=null,s2=null,s3=null;try{await R.goPly(b,7);await b.settle(600);await b.page.click('[data-ct="rev-why-chip"]');await b.settle(500);s1=await read(b);
      await b.page.click('[data-ct="rev-grade-close"]');await b.settle(400);s2=await read(b);
      await b.page.evaluate(()=>{const cur=[...document.querySelectorAll('[data-mstrip] [role="button"]')].find(e=>/rgba\(240|var\(--ac\)|outline/.test(e.getAttribute('style')||'')&&e.getBoundingClientRect().width>0);return null;});
      await b.page.locator('[data-mstrip] [role="button"]').nth(6).click();await b.settle(500);s3=await read(b);if(s3.sheet)await b.page.click('[data-ct="rev-grade-close"]');await b.settle(300);}catch(e){L.note(geo+' sheet: '+String(e).slice(0,140));}
    L.say(!!s1&&!!s1.sheet&&s1.sheet.grade&&s1.sheet.why.length>10&&!!s2&&!s2.sheet&&!!s3&&!!s3.sheet,'TC-R538b '+geo+': the why chip opens the sheet with the grade row and the explanation ("'+(s1&&s1.sheet&&s1.sheet.why)+'"), its cross closes it, and a tap on the current move opens it too ('+(!!(s3&&s3.sheet))+')',{s1:s1&&s1.sheet,closed:!!(s2&&!s2.sheet),viaStrip:!!(s3&&s3.sheet)});
    // e: play line 1 at ply 18
    let p0=null,p1=null,p2=null,p3=null,p4=null;
    try{await R.goPly(b,18);await b.settle(600);p0=await waitReady(b);await b.page.locator('[data-ct="rev-line-card"][data-rank="1"]').click();await b.settle(700);p1=await read(b);
      await b.page.click('[data-ct="rev-line-next"]');await b.settle(500);p2=await read(b);
      await b.page.click('[data-ct="rev-line-prev"]');await b.settle(500);p3=await read(b);
      await b.page.click('[data-ct="rev-line-close"]');await b.settle(500);p4=await read(b);}catch(e){L.note(geo+' line: '+String(e).slice(0,140));}
    const f1=p0&&p0.cards[0]?p0.cards[0].first.replace(/^\d+(\.\.\.|\.|…)/,''):'';
    L.say(!!p1&&!!p2&&!!p3&&!!p4&&p1.pos!==p0.pos&&p1.cards.length===1&&p1.cards[0].on&&p1.cards[0].idea.indexOf(f1)===0&&p1.cards[0].idea.length>f1.length+5&&p2.pos!==p1.pos&&p2.note!==p1.note&&p3.pos===p1.pos&&p4.cards.length===3&&p4.pos===p0.pos,
      'TC-R538e '+geo+': card 1 plays its first move on the board with its idea ("'+(p1&&p1.cards[0]&&p1.cards[0].idea)+'"), the triangles step the line on ("'+(p2&&p2.note)+'") and back, and the cross brings the three back',{played:p1&&p0&&p1.pos!==p0.pos,stepped:p2&&p1&&p2.pos!==p1.pos,back:p3&&p1&&p3.pos===p1.pos,three:p4&&p4.cards.length});
    L.say(!!p1&&boardOk(p1,geo),'TC-R538d '+geo+': and with a line open ('+(p1&&p1.board&&(p1.board.w+'@'+p1.board.top))+')');
    let on=null;try{await R.engineSet(b,true);await R.gradeSheet(b,false);await b.settle(500);on=await waitReady(b);}catch(e){L.note(geo+' engine on: '+String(e).slice(0,120));}
    L.say(!!on&&on.cards.length===3&&!on.gradeInBand&&boardOk(on,geo),'TC-R538e '+geo+': with the engine line on, still three cards, no grade row in the band, the board untouched ('+(on&&on.cards.length)+' cards, '+(on&&on.board&&(on.board.w+'@'+on.board.top))+')');
    // g [#554 item 63, seat B5]: at the game's last ply (the mate) there are no lines, and the cards must SAY so within a short wait - never sit
    // on 'the engine is finding it'. On 945a1c05 the reading stayed null there and the three placeholder cards read pending for ever.
    let g0=null,gN=0,seen=[];try{const N=await R.goPly(b,999);for(let i=0;i<20;i++){await b.page.waitForTimeout(250);g0=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-lines"]');const n=document.querySelector('[data-ct="rev-lines-none"]');
        return {state:e?e.getAttribute('data-state'):null,none:n?(n.innerText||'').trim():null,fits:!n||(n.scrollWidth<=n.clientWidth+1&&n.getBoundingClientRect().right<=innerWidth&&n.getBoundingClientRect().left>=0),cards:document.querySelectorAll('[data-ct="rev-line-card"]').length};});seen.push(g0.state);if(g0.state==='none')break;}gN=N;}catch(e){L.note(geo+' last ply: '+String(e).slice(0,120));}
    L.say(!!g0&&g0.none!=null&&g0.fits===true,'TC-R538g2 '+geo+': and the result line is whole inside the screen, cut by nothing ('+(g0&&g0.fits)+')',{g0});
    L.say(!!g0&&g0.state==='none'&&g0.none==='Checkmate. White wins, 1-0'&&g0.cards===0,'TC-R538g '+geo+': at the last ply (a mate) the cards box gives the result and how the game ended ("Checkmate. White wins, 1-0", his pick A on question 140, #555; it read "No moves here: the game is over.") within 5 s and no card waits on the engine ('+(g0&&g0.state)+', "'+(g0&&g0.none)+'", '+(g0&&g0.cards)+' cards)',{states:seen,plies:gN});
    L.say(b.errs.length===0,'TC-R538f '+geo+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'306-review-best-three-lines-as-cards-q19c');
