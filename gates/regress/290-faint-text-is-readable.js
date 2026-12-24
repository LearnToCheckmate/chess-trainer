'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where text contrast on the named screens runs out of room first.
// gates/regress/290-faint-text-is-readable.js - THE REALLY FAINT TEXT IS READABLE: ON THE SCREENS HIS FAINT-TEXT PICK NAMED, NO TEXT READS UNDER
// 4.5 TO 1 (3 TO 1 LARGE), AT HIS PHONE AND THE SMALL ONE, IN BOTH SKINS. TC-R530a..b.
//
// WHY [#554; jobs/the-really-faint-text-made-readable-leaving-the-board-letters-and-switched-off-buttons-2026-11-18, his pick on
// questions/FAINT-TEXT, 9:15pm EST Tue 17 Nov 2026: "Fix the really faint ones; leave the board letters and switched off buttons"]. The
// 16 Nov sweep and its list live in the claude.ai project, not here; this gate measures the screens itself with gates/contrast.js (gate
// 144's compositor over every visible text element, the same measure as `CT_SWEEP_MEASURE=contrast node gates/drive/sweep.js`).
// WHAT IT ASSERTS, for each state below at kunal761 and se, Classic and Playful (Playful as lib's Pro stand-in):
//  a  DENOMINATOR the state's drive step ran and the measure read text on it (seen > 0);
//  b  nothing in `low`: every visible text element at or over its line, leaving out (as his pick says, and counted by the measure) the
//     board's a-h / 1-8 letters, text in a switched-off button, icons (text with no letter or digit) and text another element covers.
//     ONE NAMED EXCEPTION: the 'G' of the Google sign-in mark (rgb(66,133,244) on white, 3.56:1) is Google's own colour, which the job
//     says to leave if it may not change - it may not (Google's sign-in branding).
// The `unsure` readings (text drawn outside the box it was composited against, e.g. the puzzle road's labels under their nodes) are
// printed, not asserted: the compositor cannot measure them, and crediting or failing them would both be a guess.
// KNOW ITS LIMIT: the screens below are the ones the job and the 1 Dec sweep (704 runs over every drive state, scratchpad log, summarised
// on the job) found faint text on; a NEW faint text on another screen is the sweep's to find, not this gate's.
// CONTROL-RECORD: 91e9d49d 2026-12-01 total=113 red=52 scope=trial:d1391d8d1122 how=#554 item 119: the tree before the faint-text passes (06493e72's chess.jsx, unchanged to c0afba0e) - TC-R530b red on 27 runs at kunal761 and 25 at se across both skins (the build lines, Play setup's sub-lines, the review summary's notes and skills, the games list's counts, the openings descriptions, the menu's notes, the White openings count, Great and Book as text); every denominator green. The fix 113/0 (trial 4ad55ffc8846, 1c58db90) (the gate as run is 91e9d49d; the control tree 06493e72)
const L=require('../lib');const fs=require('fs'),path=require('path');const {COMP,LOW}=require('../contrast');
const src=fs.readFileSync(path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=src.indexOf('const SKINS=[');const keys=[...src.slice(a,src.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);return keys.indexOf(key);};
const SKIN={classic:{store:{ct_skin:String(skinIdx('classic'))},pro:false},playful:{store:{ct_skin:String(skinIdx('playful'))},pro:true}};
const STATES=['home.home','home.discover-menu','home.discover-openings','play.setup','play.setup-bots','menu.menu-play-live','review.list-stored','review.summary-scrolled','review.moves-last','review.moves-ply5','review.moves-ply10','lesson.openings-list','lesson.practice-complete','puzzles.train-hint'];
const ONLY=(process.env.CT_G290_ONLY||'').split(',').filter(Boolean);
// ONE ANALYSIS OF THE REFERENCE GAME [#555 B2, jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18]: the review states
// (summary-scrolled, moves-last, moves-ply5, moves-ply10) each import and analyse the Opera Game from nothing in their own launch, 16 times
// over the two phones and two skins. This gate reads the contrast of the text on those screens, not the analysis, so it takes
// drive/review's shared analysis (shareAnalysis, the app's own cache path - the one a player takes on reopening a game): the first import
// analyses, the later ones are seeded with that one complete pass. Every state and every assertion is unchanged.
require('../drive/review').shareAnalysis();
// ── TWO SCREENS AT A TIME [batch 18 QA51, #557] ── this gate read 379 s when it last ran: 56 browsers, one a phone, skin and screen, one after another, nearly all of it fixed settles
// with the machine idle. Each goes on gates/drive/stage.js now, two wide, in the order they always ran in, through the same steps and settles. No line reads two screens together. No
// L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one screen at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
const GOOGLE=(x)=>x.t==='G'&&x.ink==='rgb(66, 133, 244)';
const withTimeout=(p,ms,what)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error(what+': timed out after '+ms+' ms')),ms))]);
L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  for(const geo of ['kunal761','se'])for(const sk of ['classic','playful']){const K=SKIN[sk];
    for(const id of STATES){const tag=geo+' '+sk+' '+id;if(ONLY.length&&!ONLY.some(o=>tag.indexOf(o)>=0))continue;const [m,s]=id.split('.');const M=require('../drive/'+m);
      ST.play(tag,async()=>{
      const b=await L.launch(L.geoOpts({geo,name:'290',store:K.store,pro:K.pro}));let r=null,err=null;
      try{await b.open();await withTimeout(M.states[s](b),90000,id);await b.settle(800);await b.page.evaluate(COMP);r=await b.page.evaluate(LOW);}catch(e){err=String(e&&e.message||e).slice(0,160);}
      L.say(!!r&&r.seen>0,tag+': TC-R530a DENOMINATOR reached, '+(r?r.seen:0)+' text elements read'+(err?' ('+err+')':''),r&&r.left);
      const low=r?r.low.filter(x=>!GOOGLE(x)):null;
      L.say(!!low&&low.length===0,tag+': TC-R530b no text under its line ('+(low?low.length:'?')+(low&&low.length?': '+low.slice(0,4).map(x=>'"'+x.t.slice(0,24)+'" '+x.ratio+':1 '+x.ink+' on '+x.bg+(x.ct?' ['+x.ct+']':'')).join('; '):'')+')',low);
      if(r&&r.unsure&&r.unsure.length)L.note(tag+': unsure (not measured): '+r.unsure.map(x=>'"'+x.t.slice(0,16)+'" outside '+x.outside).join(', '));
      await b.browser.close();});}}
  await ST.all();
});
