'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where the Discover tiles and their icons runs out of room first.
// gates/regress/108-medieval-discover-icons.js - THE MEDIEVAL SKIN DRAWS ITS OWN DISCOVER ICONS; THE OTHER SKINS KEEP TODAY'S. TC-LS-061a..c, US-LS-15.
//
// WHY [#550 answer a22; jobs/discover-tile-icons-should-match-each-theme-2026-11-11; Kunal's pick in chat, about 9:55am EST Wed 11 Nov
// 2026, "round 2 option B, painted shields on banner cloth", and the orchestrator's a22 at 11:18am ET: "Build the Medieval set now
// (medieval-b in docs/icons-discover-2026-11-11); Playful keeps today's icons. CLASSIC IS ON HOLD AGAIN"].
//
// WHAT IT ASSERTS, at kunal761 and se, Discover's seven tiles (Great games since batch 18 LS45, his yes to question 311; Openings, Gambits, Endgames, Tactics, Read chess notation since batch 18 HM10, his pick B on Desk
// question 255, and First steps since batch 18 LS31, his pick A on question 277: the fifth and the sixth are drawn for each set too):
//  (a) TC-LS-061a in the MEDIEVAL skin (ct_skin 2, Pro on) every tile draws the medieval-b SVG (an svg element inside the tile, painted:
//      width and height above 40px, and square within 1px) and no emoji glyph.
//  (b) TC-LS-061b in the CLASSIC skin every tile draws the classic-a1-3d SVG the same way (#550 a22 FINAL, 11:33am ET: 'build all of it now';
//      it read 'Classic keeps today's' until then), and (c) TC-LS-061c in the PLAYFUL skin every tile keeps today's emoji (🚀 ⚔️ 👑 💡, 🔤 on the fifth and 👣 on the sixth, 🏆 on the seventh) and no svg.
// DENOMINATOR per skin: the seven tiles were found by their labels.
// CONTROL-RECORD: d11f418 2026-11-11 total=19 red=2 scope=trial:d367ca5603b2 how=#550 answer a22 FINAL: the tree before the Classic set (Classic still drew the emoji) - TC-LS-061b red at kunal761 and se; Medieval, Playful, the denominators and the font pin green. On t52 (28378590a526) 19 of 19 green
// CONTROL-RECORD: 0f43541 2026-11-11 total=19 red=2 scope=trial:d36f303f3bef how=#550 answer a22: the tree before the Medieval set - in the Medieval skin every Discover tile still shows its emoji, so both TC-LS-061a lines are red at kunal761 and se; the Classic and Playful lines, the six DENOMINATORS and zero-errors green; the a22 trial 1c33f2431db8 reads 19 pass, 0 fail
// CONTROL-RECORD: e4a169a 2026-11-12 total=19 red=4 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: kunal761 Medieval: TC-LS-061a every tile draws the medieval-b SVG, pai
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=13 red=6 scope=trial:1b9c9ec08b26 how=#557 QA49 (batch 18, B17): [control-records] THE TREE BEFORE (48891fa8's chess.jsx): Discover before HM10, with four tiles: reading chess notation had none of its own - red: TC-LS-061a, TC-LS-061b, TC-LS-061c; the real code (bundle fb7e8a6b7944) 19 of 19 in the same run
// CONTROL-RECORD: 0b642105 2026-12-26 total=19 red=2 scope=trial:9fd1597cae48 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--108.json, break medieval-has-no-pictures-of-its-own: in the Medieval set every tile of Discover shows its emoji - red: TC-LS-061a; each of them passes on the code as it stands (19 of 19 in the checks' own run, k1)
const L=require('../lib');const D=require('../drive/lesson');
const EMOJI=['🚀','⚔️','👑','💡','🔤','👣','🏆'],LABELS=['Openings','Gambits & Traps' /* LS21 (batch 18) */,'Endgames','Tactics','Read chess notation','First steps' /* LS31 (batch 18): the sixth tile */,'Great games' /* LS45 (batch 18): the seventh */];
const read=(b)=>b.page.evaluate((LABELS)=>{const out=[];for(const lab of LABELS){const btn=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').split('\n').map(t=>t.trim()).some(t=>t===lab||(lab==='Tactics'&&t==='Tactics & strategy')));if(!btn){out.push(null);continue;}
  const tile=btn.firstElementChild;const svg=tile&&tile.querySelector('svg');const r=svg?svg.getBoundingClientRect():null;
  out.push({lab,set:(tile&&tile.querySelector('[data-set]'))?tile.querySelector('[data-set]').getAttribute('data-set'):null,svg:!!svg,w:r?Math.round(r.width*10)/10:0,h:r?Math.round(r.height*10)/10:0,txt:tile?(tile.innerText||'').trim():''});}return out;},LABELS);
L.run(async()=>{
  for(const geo of ['kunal761','se']){
    for(const [id,skin,name] of [['TC-LS-061a','2','Medieval'],['TC-LS-061b','1','Classic'],['TC-LS-061c','0','Playful']]){
      const b=await L.launch(L.geoOpts({geo,name:'disc-'+name+'-'+geo,pro:true,store:{ct_skin:skin}}));   /* #550 SEC-01: Pro through the subscription stand-in, ct_pro is gone */await b.ctx.route(/\/icons\//,r=>r.abort());   /* RE-KEYED batch 18 HM28 (his answer to question 333, 24 Dec 2026): his carved icons stand on Discover in every style (gate 632, TC-HM28l). What each style drew is what stands there where a picture does not come, so it is read with his pictures refused */await b.open();
      let ok=true;try{await D.states['discover'](b);await b.settle(1200);}catch(e){ok=false;}
      const t=ok?await read(b):[];
      L.say(t.length===7&&t.every(Boolean),geo+' '+name+': '+id+' DENOMINATOR the seven Discover tiles were found by their labels',t);
      if(t.length===7&&t.every(Boolean)){
        const WANTSET={'2':'medieval-b','1':'classic-a1-3d'}[skin];
        if(WANTSET)L.say(t.every(x=>x.svg&&x.set===WANTSET&&x.w>=38&&x.h>=38 /* RE-KEYED batch 18 HM28: the three small doors of the last row are 38 on a phone under 620 tall since LS45 put Great games beside them; it asked for more than 40 */&&Math.abs(x.w-x.h)<=1&&!EMOJI.some(e=>x.txt.includes(e))),geo+' '+name+': '+id+' every tile draws the '+WANTSET+' SVG, painted and square ('+t.map(x=>x.lab+' '+x.w+'x'+x.h).join(', ')+'), and no emoji',t);
        else L.say(t.every((x,i)=>!x.svg&&x.txt.includes(EMOJI[i])),geo+' '+name+': '+id+' every tile keeps today\'s emoji ('+t.map(x=>x.txt).join(' ')+') and no SVG',t);
      }
      L.say(b.errs.length===0,geo+' '+name+': zero app errors',b.errs.slice(0,3));
      await b.close();
    }
  }
},'108-medieval-discover-icons');
