'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with ct_safe 51,31); the card list and its groups do not depend on the screen size.
// INPUT SPACE: VISITS the Preview gallery from Home, its card data (window.__ctGallery, the queue as the app built it) and the harness's fixed-state list below the line. NEVER VISITS: the
//   recordings being played (gate 468 plays both phone recordings to their end, gate 397 the other three), or what a step shows (gate 468, step by step).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/377-gallery-two-record-buttons.js - THE PREVIEW GALLERY IS TWO BUTTONS, AND EVERY LOOK HE OWES HAS A CARD IN ITS GROUP.
// TC-R556qa44a..f. Batch 17 QA44 (jobs/preview-gallery-two-record-buttons-and-a-card-for-every-look-he-owes-2026-12-15; his words 8:38-8:43pm
// EST Tue 15 Dec 2026: "properly flushed, then properly seeded ... organized conveniently for me to just be able to press click once ...
// one in landscape, one in portrait ... Don't land without it"). The looks are claude/agents/qa44/inventory.json's (B3), settled by the
// orchestrator's q10 answers (the lead, 10:38pm ET): OWED below is that settlement.
//  RE-KEYED [batch 18 QA47, B7]: every #556 card he had judged is flushed, and the queue is the batch 18 set. OWED was by look (L01..L30, S01..S03); it is by JOB now, in the group whose
//  recording shows it, from claude/agents/qa47-cards-557.md. FLUSHED is every card that went. The two groups are played whole, card by card and step by step, by gate 468 (TC-R557gal-d),
//  so the two plays that stood here (TC-R556qa44e) are gone.
//  TC-R556qa44a the gallery shows the five Record buttons first (upright, then sideways), then the hands-on opener, and no other control above the line.
//  TC-R556qa44b every job he owes a look on has a card in its group (OWED).
//  TC-R556qa44c no card sits in the wrong group: each card's jobs are owed in that card's group (upright, sideways, and since LY37 to LY40 an iPad upright, and an iPad sideways with the computer).
//  TC-R556qa44d the flush: no #556 card is left (FLUSHED), no job that only his hands or a second device can show has a card (DESK), and every caption says what to look at.
//  TC-R556qa44f the harness's fixed states are below the line, labelled '^N \u00b7 <id> \u00b7' as before.
// CONTROL-RECORD: afb6fc88 2026-12-16 total=45 red=38 scope=trial:bbb4c82964d0 how=QA44 (batch 17, B2), THE TREE BEFORE: f9a3dcaf's chess.jsx (one Play all button, the 15 Dec PASS steps, DSK/SPD/DSX in the queue, no window.__ctGallery) - red on the two Record buttons (none above the line), the queue it exposes (none), per-look and per-job coverage, the groups and RECORDING COMPLETE; green only on the 8 state cards and the walk below the line, which that tree already had
// CONTROL-RECORD: 3a931f08 2026-12-16 total=43 red=36 scope=trial:bbb4c82964d0 how=QA44 q11 (batch 17, B2), re-run at this text (INP and ONU to the Desk, 29 cards) on THE TREE BEFORE QA44, f9a3dcaf's chess.jsx - red on the two Record buttons, the exposed queue, per-look and per-job coverage, the groups and RECORDING COMPLETE; green on the state cards and the walk below the line
const L=require('../lib');
/* OWED: what each recording shows him, by job. Changed in the same commit as the cards, never read from them. */
const OWED={up:'HM29 HM30 HM31 LS47 HM24 HM25 HM26 HM27 HM28 DR21 DR22 PL19 PZ27 RV86 RV87 RV88 WB6 WB14 DR20 PZ25 PZ26 DR18 LS45 LS46 DR15 DR16 DR19 DR17 DR13 DR14 LS40 LS42 PZ23 RV85 TS13 TS14 HM18 RV82 LS43 DR12 LS27 HM22 HM23 RV78 LS37 LS38 LS41 TS11 TS12 LS39 PZ24 PZ21 RV77 RV80 RV81 RV74 RV75 LY33 RV63 LS30 LS31 PL16 RV73 RV76 BR8 RV72 AC14 AC17 TS10 LS34 PZ10 PZ11 LS32 RV64 TS9 DR9 DR10 LS19 RV61 LY6 LY13 LY27 LS18 LS20 LS21 TS6 TS7 TS8 PZ15 DR7 DR8 RV58 RV60 PL13 HM11 LS13 LS14 LS15 LS16 LS7 LY21 LY24 RV26 QA36 RV18 PL10 PL11 PL5 LY8 LY14 LY23 HM4 LY26 TS2 TS5 TS4 PZ5 PZ8 PZ4 PZ6 PZ12 PZ13 DR6 DR4 DR3 LY22 RV44 RV53 RV5 RV14 RV25 RV29 RV39 RV9 RV47 RV49 RV50 RV51 RV32 RV7 PL12 PL8 RV41 RV28 RV19 RV20 RV24 RV30 SP3 RV48 RV33 RV23 RV27 RV46 RV37'.split(' '),
  sw:'DR21 DR22 HM25 HM26 HM28 PL19 RV86 RV88 PZ25 PZ26 DR18 LS45 DR15 DR16 LY41 LS27 LY36 PL17 BR15 ON7 ON8 RV79 ON9 ON6 PZ20 BR13 PZ16 PZ18 PZ19 TS9 LS26 LY27 RV52 LY32 RV40 HM13 RV56 LS22 PZ14 AC9 RV45 RV43 RV42 LY5 LY10 LY30 BR10 BR14 LS12 LS9 LS17 LY12 TS3 TS1 LY25 PZ13 LY26 PL9 PL7 LY1 SC5 AC8 HM10 AC7 BR2 BR3 BR6 BR7 BR9 BR12 RV54 RV55 RV57 LY24 LY3 ON4 HM7'.split(' '),
  pd:'LY37 LY38 LY40'.split(' '),wd:'LY39 LY40'.split(' ')/* what only an iPad held upright, and an iPad held sideways or a computer, can show: each group's own card is played first in its recordings (gate 397) */};
const HELD={up:'upright',sw:'sideways',pd:'on an iPad held upright',wd:'on an iPad held sideways and on the computer'};
/* every #556 card, flushed (BRX keeps its id with other steps) */
const FLUSHED=['SCR','LSN','DRL','PLY','RVW','LST','PZS','BRD','RVX','HOM','SDU','ROW','PZW','PZL','DRX','RV6','RE1','RVF','RVE','TLY','MNU','KEV','LNG','SDW','SPZ','SRV','SBD','SRW','RVQ','RVA'];
/* looks the app cannot set up honestly: a second device, his own account or game, his own finger. Each is a hands-on line or a Desk item, never a card */
const DESK=['RV8','SC1','SC2','AC4','AC5','AC6','LY4','LY7','LY15','LY17','LY18','ON1','ON2','ON3','ON5','RV2','RV10','RV11','RV12','RV13','RV15','RV21','RV22','RV31','QA23','PZ9','LS4','LS6','HM5','HM9','RV59'];
const openGallery=async(b)=>{await b.home();const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.page.waitForTimeout(500);};
L.run(async()=>{
    const b=await L.launch({geo:'kunal761',name:'g377-static',store:{ct_pool:'3'}});await b.open();await openGallery(b);
    const m=await b.page.evaluate(()=>{const P=document.querySelector('[data-ct="gallery-panel"]');const line=document.querySelector('[data-ct="gal-line"]');
      const lt=line?line.getBoundingClientRect().top:Infinity;
      const above=[...(P?P.querySelectorAll('button'):[])].filter(x=>{const r=x.getBoundingClientRect();return r.height>0&&r.top<lt&&!/^Close the preview gallery$/.test(x.getAttribute('aria-label')||'')&&!/gallery-blurb-more/.test(x.getAttribute('data-ct')||'');}).map(x=>(x.getAttribute('data-ct')||'')+'|'+(x.innerText||'').trim().slice(0,40));
      const ts=[...document.querySelectorAll('button[data-ct="state-card"]')].map(x=>{const r=x.getBoundingClientRect();return {t:(x.innerText||'').split('\n')[0],below:r.top>=lt};});
      const wk=document.querySelector('[data-ct="preview-walk"]');
      return {gal:window.__ctGallery||null,above,ts,walkBelow:!!wk&&wk.getBoundingClientRect().top>=lt};});
    L.say(!!m.gal&&m.gal.length>0,'TC-R556qa44 PRECONDITION the gallery exposes its queue (window.__ctGallery): '+(m.gal?m.gal.length:0)+' cards',m.gal&&m.gal.length);
    const gal=m.gal||[];
    /* QA47 (batch 18, B3): the two Record buttons are the FIRST TWO of five one-press items and a sixth control opens the hands-on list; gate 397 owns the five and the list, this line pins that nothing ELSE sits above the line and that the two iPhone buttons still come first, upright then sideways */
    L.say(m.above.length===6&&/^gal-rec-up\|/.test(m.above[0])&&/^gal-rec-sw\|/.test(m.above[1])&&/^gal-rec-pdu\|/.test(m.above[2])&&/^gal-rec-pds\|/.test(m.above[3])&&/^gal-rec-dsk\|/.test(m.above[4])&&/^gal-hands\|/.test(m.above[5]),'TC-R556qa44a above the line: exactly the five Record buttons (iPhone upright, iPhone sideways, iPad upright, iPad sideways, the computer screen) and the hands-on opener ('+m.above.join(' ; ')+')',m.above);
    for(const g of Object.keys(OWED)){const has=new Set(gal.filter(x=>x.g===g).flatMap(x=>x.jobs));const miss=OWED[g].filter(j=>!has.has(j));
      L.say(gal.some(x=>x.g===g)&&miss.length===0,'TC-R556qa44b each of the '+OWED[g].length+' jobs he looks at '+HELD[g]+' has a card in that group (missing: '+(miss.join(', ')||'none')+')',miss);}
    const wrong=gal.filter(x=>!OWED[x.g]||!x.jobs.length||x.jobs.some(j=>!OWED[x.g].includes(j)));
    L.say(gal.length>0&&wrong.length===0,'TC-R556qa44c no card sits in the wrong group: each card\'s jobs are owed in its group ('+(wrong.map(x=>x.id+'['+x.g+':'+x.jobs.filter(j=>!(OWED[x.g]||[]).includes(j)).join('/')+']').join(', ')||'none of '+gal.length)+')',wrong.map(x=>x.id));
    const left=gal.map(x=>x.id).filter(id=>FLUSHED.includes(id));
    L.say(gal.length>0&&left.length===0,'TC-R556qa44d flushed: no #556 card is left ('+(left.join(', ')||'none')+')',left);
    const desk=gal.filter(x=>x.jobs.some(j=>DESK.includes(j)));
    L.say(gal.length>0&&desk.length===0,'TC-R556qa44d no job that needs his hands or a second device has a card ('+(desk.map(x=>x.id).join(', ')||'none')+')',desk.map(x=>x.id));
    const noCap=gal.filter(x=>!x.c||x.c.length<10||!x.steps.length||x.steps.some(s=>!s.l||s.l.length<20));
    L.say(gal.length>0&&noCap.length===0,'TC-R556qa44d every card has a title and every step says what to look at (20 characters or more): '+(noCap.map(x=>x.id).join(', ')||'all '+gal.length+' cards, '+gal.flatMap(x=>x.steps).length+' steps'),noCap.map(x=>x.id));
    /* from gate 374: an upright recording never asks him to turn the phone, and never says sideways */
    const turns=gal.filter(x=>x.g==='up'||x.g==='pd').flatMap(x=>[x.c].concat(x.steps.map(s=>s.l)).filter(t=>/sideways|landscape|turn the phone/i.test(t)).map(t=>x.id+': '+t.slice(0,50)));
    L.say(gal.some(x=>x.g==='up')&&turns.length===0,'TC-R556qa44c no upright card asks him to turn the phone or says sideways ('+(turns.join(' | ')||'none')+')',turns);
    L.say(m.ts.length===8&&m.ts.every(x=>x.below&&/^\d+ \u00b7 [A-Za-z0-9-]+ \u00b7 /.test(x.t))&&m.walkBelow,'TC-R556qa44f the harness fixed states sit below the line: the 8 state cards, each labelled N \u00b7 id \u00b7, and the full walk ('+m.ts.map(x=>x.t.split(' \u00b7 ')[1]).join(', ')+'; walk below: '+m.walkBelow+')',m.ts.slice(0,4));
    L.say(b.errs.length===0,'TC-R556qa44 zero app errors',b.errs.slice(0,3));await b.browser.close();
},'377-gallery-two-record-buttons');
