'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where the ten drive states it reaches runs out of room first.
// gates/regress/254-drive-states-the-sweep-missed.js - THE TEN DRIVE STATES THE 16 NOV SWEEP COULD NOT REACH ARE REACHED, AT HIS PHONE AND THE
// SMALL ONE, IN BOTH SKINS; A SIGNED-OUT STATE IS NAMED SO IN A SIGNED-IN SKIN. TC-SUITE-254a..c.
//
// WHY [#554; jobs/the-sweep-reaches-the-9-screens-it-missed-2026-11-17]. The overnight contrast sweep of 16 Nov 2026 could not reach 10 states
// in 34 of 704 runs, so their text was never measured. Re-run on #554's tree (gates/drive/sweep.js over those ten, kunal761 and se, Classic
// and Playful): 32 of 40 failed - the Style chip's and the Openings list's Back's names moved to aria-label, the Tactics tile reads 'Tactics &
// strategy', the lesson's Analyze is the icon 'Analyze this line', 'Other lines' lives in the ⋯ sheet on the small phone, the lesson board's
// last-move highlight became an overlay so lineSquares read no move at all, and neither home.js nor menu.js exported the `signedOut` list
// sweep.js reads, so their Sign in states failed in the signed-in Playful skin instead of reading N/A. The drive steps are repaired and this
// gate keeps them reached: every gate that drives these states, and the sweep, depend on them.
// WHAT IT ASSERTS, for each of the ten states at kunal761 and se, in Classic and in Playful (lib's opts.pro stand-in, ct_skin from SKINS):
//  a  the state's drive step runs to its end without throwing, inside 90 s;
//  b  the run stays in its skin (ct_skin unchanged);
//  c  a state its module lists as signedOut (home-wave, menu-signin, and home-style: the Style chip as a player without Pro) is skipped in
//     Playful and named N/A - and the lists must contain exactly those three, so a state cannot be hidden from the sweep by adding it there.
// CONTROL-RECORD: 939d00d3 2026-12-01 total=82 red=61 scope=trial:5af36d16a9ab how=#554 n35: origin/main 939d00d3 drive files (gates/drive/home.js, menu.js, lesson.js as main has them) - green only where main's steps already reached the state (feedback-menu in all four runs, home-wave and menu-signin in Classic, demo-end-lines at kunal761: 20 lines plus the font pin), every other 254a/254b line red, and TC-SUITE-254c (main exports no signedOut list)
// CONTROL-RECORD: 9dc8c733 2026-12-03 total=76 red=4 scope=trial:d26c4cada2e5 how=#554 B3, the lesson driver's demo-analyze re-keyed (culprit 03235ab9): f4cfdbf8 with the More sheet's Analyze this line row removed - se lesson.demo-analyze 254a red in both skins (demo-analyze throws by name) and 254b with it; kunal761 green (its foot row); on f4cfdbf8 (47c224e35e5c) 76/0
const L=require('../lib');const fs=require('fs'),path=require('path');
const STATES=['home.home-style','home.discover-tactics','home.discover-tactics-end','home.discover-back','home.home-wave','menu.feedback-menu','menu.menu-signin','lesson.demo-analyze','lesson.demo-end-lines','lesson.endgame-practice-complete'];
const src=fs.readFileSync(path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=src.indexOf('const SKINS=[');const keys=[...src.slice(a,src.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);return keys.indexOf(key);};
const SKIN={classic:{store:{ct_skin:String(skinIdx('classic'))},pro:false},playful:{store:{ct_skin:String(skinIdx('playful'))},pro:true}};
const ONLY=(process.env.CT_G254_ONLY||'').split(',').filter(Boolean);
const withTimeout=(p,ms,what)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error(what+': timed out after '+ms+' ms')),ms))]);
L.run(async()=>{
  const signed=[];for(const m of ['home','menu','lesson']){const M=require('../drive/'+m);for(const s of (M.signedOut||[]))signed.push(m+'.'+s);}
  L.say(signed.sort().join(',')==='home.home-style,home.home-wave,menu.menu-signin','TC-SUITE-254c the signedOut lists name exactly home.home-style, home.home-wave and menu.menu-signin ('+signed.join(',')+')',signed);
  for(const geo of ['kunal761','se'])for(const sk of ['classic','playful']){const K=SKIN[sk];
    for(const id of STATES){const [m,s]=id.split('.');const tag=geo+' '+sk+' '+id;if(ONLY.length&&!ONLY.some(o=>tag.indexOf(o)>=0))continue;
      const M=require('../drive/'+m);
      if(K.pro&&(M.signedOut||[]).includes(s)){L.say(true,tag+': TC-SUITE-254c a signed-out state, N/A in the signed-in '+sk+' skin');continue;}
      let b=null,err='',skinNow=null;
      try{b=await L.launch(L.geoOpts({geo,name:'254-'+geo+'-'+sk+'-'+s,store:K.store,pro:K.pro}));await b.open();await withTimeout(M.states[s](b),90000,id);
        skinNow=await b.page.evaluate(()=>{try{return localStorage.getItem('ct_skin');}catch(e){return null;}});}
      catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
      L.say(!err,tag+': TC-SUITE-254a the drive step reaches its state'+(err?(' - '+err):''),err||null);
      L.say(!err&&skinNow===K.store.ct_skin,tag+': TC-SUITE-254b and the run stays in the '+sk+' skin (ct_skin '+skinNow+')',{skinNow});
      if(b)try{await b.close();}catch(e){}}}
});
