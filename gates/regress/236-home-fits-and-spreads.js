'use strict';
// gates/regress/236-home-fits-and-spreads.js - HOME ON A PHONE FITS THE SCREEN AND SPREADS EVENLY DOWN TO ITS FOOT, THE COLOURS AND STYLE
// ROW LAST. TC-R413..414, US-R240.
//
// WHY [#553 batch 14 B2; jobs/home-spread-down-to-the-tab-bar-with-a-board-and-play-sign-as-the-play-icon-2026-11-18]. Kunal, FB-06 (17 Nov
// 2026): spread Home's content evenly over the whole height; card 86, his pick A (run-answers orchestrator-B14-Q13-2026-11-24): the colours
// and style row stays the last item, spaced like everything else, and the 320x568 overflow is fixed first. Amber:
// flags/amber-553-home-phone-fit-and-spread. Measured on 475be0b8 before the change: a returning player's Home ended 137px above the foot at
// 375x761 and 188px at 375x812, and ran 56px past the screen at 320x568 (a brand-new player: 21, 72 and 172 over).
//
// HOW: Home on a fresh launch (the store: a returning player has ct_demodone set, so the New here card is gone; a brand-new player has
// nothing), settled 2.5s. The column is [data-ct="home-col"] and its items are its laid-out children; the colours and style row is the
// one holding the button whose aria-label begins 'Colors & pieces' (found by what it says, not by a hook this build added).
// WHAT IT ASSERTS, each line prefixed with its geometry and player:
//  TC-R413 at 320x568 a returning player's Home does not scroll (the scroller's scrollHeight within 1px of its height) and the colours and
//          style row ends inside it; a brand-new player's Home is scaled no smaller than 85 percent and its colours and style row is
//          reached by scrolling Home's own scroller.
//  TC-R414 at 375x761 (his phone), 375x812 and 390x844, both players: Home does not scroll, the colours and style row is the LAST item and
//          ends within 2px of the column's foot (the scroller's height less its bottom padding), and every gap between two items is at
//          least what it was before the change (0 between the pawns, the Today card and the tiles; 8 over and 8 under New here since HM23, 16 under it until then; 12 above the
//          colours and style row) - and where the free space allows (a returning player at all three, a brand-new player at 375x812 and
//          390x844), the gaps are within 8px of each other.
//  TC-HM23 [batch 18 #557, seat B8, jobs/a-gap-between-the-today-card-and-the-new-here-card-on-home-2026-12-24] a brand-new player's Today card and New here card stand apart by 8 points of Home's own
//          scale or more at every size here, the gap the game's row has above the Today card, and beside each other with 10 between them on his phone held sideways.
// CONTROL: run against 475be0b8's bundle (trial 594085a5eebf, the tree before this change) the gate reads 24 pass / 12 fail - every
// TC-R414 foot and evenness line at all three geometries and TC-R413's 320x568 returning-player fit. The pairs job's three breaks are
// the per-mechanism controls (packed at the top, overflow at 320, the last row pinned to the foot): all CAUGHT at e5435040.
// CONTROL-RECORD: e5435040 2026-11-24 total=36 red=12 scope=trial:594085a5eebf how=the tree before the change (475be0b8) - no fit, no spread
// CONTROL-RECORD: c588e2e6 2026-12-01 total=51 red=16 scope=trial:37291d11c9d6 how=#554 B4c: the Playful lines added (the job's 'both skins') run on the tree before the fit and spread (475be0b8), CT_SRC its chess.jsx - the twelve Classic lines red as before plus four Playful: TC-R414's foot and evenness lines at 375x761 (returning; the foot for a new player) and TC-R413's 320x568 fit (624 in 568). The head c588e2e6 51/0 (trial 4ed31843ad60)
// CONTROL-RECORD: 02d92d2c 2026-12-09 total=51 red=24 scope=trial:a2a6dda2417f how=#555 B2 (the re-key to 'Look and feel', 32f9d4a7, and the no-hang read): the head's chess.jsx with the Look and feel button's aria-label renamed 'Appearance' - every DENOMINATOR (no look button last) and the lines that read it red at every cell, 27/24 in 47 s (it used to hang to its kill, so the pairs break run was never cited); the head trial 5844e54e5e5a 51/0
// CONTROL-RECORD: 02d92d2c 2026-12-09 total=51 red=16 scope=trial:754e51eaacb8 how=#555 B2: the tree before the fit and spread (475be0b8's chess.jsx, 'Colors & pieces' - the re-keyed look regex finds it), run with the head's gate: the twelve Classic lines and four Playful red as in the #554 record (35/16)
const L=require('../lib');const fs=require('fs'),path=require('path');
/* #554 B4c (the job's close condition (1): 'on kunal761 and 320x568, both skins'): the Playful skin (a Pro skin, its own font and icons) is
   run too, at his phone and the small one, each line prefixed '<size> <player> playful'. Classic, the default, runs at all four sizes. */
const SRC=fs.readFileSync(process.env.CT_SRC||path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=SRC.indexOf('const SKINS=[');const keys=[...SRC.slice(a,SRC.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);return keys.indexOf(key);};
const STORES={returning:{ct_demodone:'1'},fresh:{}};
const BASE={returning:[0,0,0,12],fresh:[0,8,8,0,12]};   // the gaps on 475be0b8, measured (claude/agents notes in the commit); RE-KEYED batch 18 HM23 (seat B8): the 16 under New here stands 8 over it and 8 under it, so it no longer touches the Today card (it was [0,0,16,0,12])
const CASES=['kunal761',{w:375,h:812,safe:''},'390','se'];   /* #553 B2 (r19 audit A4d): each case is keyed on its GEOS entry's size, never on a label */
const read=(b)=>b.page.evaluate(()=>{const sc=document.querySelector('[data-ct="home-scroller"]');const col=document.querySelector('[data-ct="home-col"]');if(!sc||!col)return null;
  const kids=[...col.children].filter(x=>{const cs=getComputedStyle(x);return cs.position!=='absolute'&&cs.position!=='fixed'&&x.getBoundingClientRect().height>0;});
  const r=kids.map(x=>x.getBoundingClientRect());const gaps=r.slice(1).map((q,i)=>Math.round((q.top-r[i].bottom)*10)/10);
  const look=[...document.querySelectorAll('button')].find(x=>/^(Colors & pieces|Look and feel)/.test(x.getAttribute('aria-label')||''));
  const lastHasLook=!!look&&kids.length>0&&kids[kids.length-1].contains(look);
  const cs=getComputedStyle(sc);const foot=sc.getBoundingClientRect().top+sc.clientHeight-parseFloat(cs.paddingBottom);
  return {n:kids.length,gaps,lastBottom:r.length?Math.round(r[r.length-1].bottom*10)/10:null,foot:Math.round(foot*10)/10,scH:sc.scrollHeight,scC:sc.clientHeight,zoom:parseFloat(getComputedStyle(col).zoom)||1,lastHasLook,
    lookTop:look?look.getBoundingClientRect().top:null,lookBottom:look?look.getBoundingClientRect().bottom:null};});
L.run(async()=>{
  for(const geo of CASES){const GE=typeof geo==='string'?L.GEOS[geo]:geo;const lbl=GE.w+'x'+GE.h;const SMALL=GE.w===320&&GE.h===568,HIS=GE.w===375&&GE.h===761;
   const SK=[['classic',null,false]].concat((SMALL||HIS)?[['playful',String(skinIdx('playful')),true]]:[]);
   for(const [skin,sIdx,pro] of SK)for(const who of ['returning','fresh']){const P=lbl+' '+who+' '+(skin==='classic'?'':skin+' ');
    const b=await L.launch({geo:L.geoKey(geo),name:'236-'+lbl+'-'+who+'-'+skin,store:Object.assign({},STORES[who],sIdx!=null?{ct_skin:sIdx}:{}),dev:false,pro});await b.open();await b.settle(2500);   // the PLAYER's Home: the developer tools add a dev row and the build stamp under the colours and style row
    const m=await read(b);
    L.say(!!m&&m.n===BASE[who].length+1&&m.lastHasLook,P+'TC-R413 DENOMINATOR Home is up with its '+(BASE[who].length+1)+' items and the colours and style row last ('+(m?m.n:0)+' items)',m);
    if(m&&who==='fresh')L.say(m.gaps[1]>=8*m.zoom-0.6,P+'TC-HM23 the Today card and the New here card do not touch: '+m.gaps[1]+' points between them (8 at Home\'s scale of '+m.zoom+' is '+(8*m.zoom).toFixed(1)+')',m.gaps);
    if(m&&SMALL){
      if(who==='returning')L.say(m.scH<=m.scC+1&&m.lookBottom!=null&&m.lookBottom<=m.foot+1,P+'TC-R413 Home fits the screen: no scrolling ('+m.scH+' in '+m.scC+'), the colours and style row ends at '+Math.round(m.lookBottom)+' within the foot '+m.foot+' (scale '+m.zoom+')',m);
      else{const re=await b.page.evaluate(()=>{const sc=document.querySelector('[data-ct="home-scroller"]');sc.scrollTop=sc.scrollHeight;return new Promise(r=>setTimeout(()=>{const look=[...document.querySelectorAll('button')].find(x=>/^(Colors & pieces|Look and feel)/.test(x.getAttribute('aria-label')||''));if(!look){r({top:null,bottom:null,vh:innerHeight,missing:true});return;}const q=look.getBoundingClientRect();r({top:q.top,bottom:q.bottom,vh:innerHeight});},300));});   /* #555 B2: a missing look button resolves (and the line below is red) - it threw inside the timer, so the promise never settled and the gate hung to its kill (the 1200 s pairs-break hang) */
        L.say(!re.missing&&m.zoom>=0.85&&re.bottom<=re.vh&&re.top>=0,P+'TC-R413 a brand-new player\'s Home is scaled no smaller than 85 percent ('+m.zoom+') and its colours and style row is reached by scrolling Home ('+Math.round(re.top)+'..'+Math.round(re.bottom)+' of '+re.vh+')',{zoom:m.zoom,re});}
    }else if(m){
      const base=BASE[who];const ok1=m.scH<=m.scC+1&&m.lastHasLook&&Math.abs(m.lastBottom-m.foot)<=2;
      L.say(ok1,P+'TC-R414 Home does not scroll and its last item, the colours and style row, ends at the column\'s foot ('+m.lastBottom+' against '+m.foot+')',m);
      const notLess=m.gaps.length===base.length&&m.gaps.every((v,i)=>v>=base[i]-0.6);
      L.say(notLess,P+'TC-R414 no gap is smaller than it was ('+JSON.stringify(m.gaps)+' against '+JSON.stringify(base)+')',m.gaps);
      const even=!(who==='fresh'&&HIS);
      if(even)L.say(Math.max(...m.gaps)-Math.min(...m.gaps)<=8,P+'TC-R414 the gaps are even, within 8px of each other ('+JSON.stringify(m.gaps)+')',m.gaps);
      else L.note(P+'a brand-new player on his phone has 21px free, not enough to even every gap; the gaps read '+JSON.stringify(m.gaps));
    }
    L.say(b.errs.length===0,P+'TC-R413 zero app errors',b.errs.slice(0,3));
    await b.close();}}
  /* HM23: held sideways the two cards stand beside each other */
  {const b=await L.launch(L.geoOpts({geo:'w812h375',realInsets:'0,21,47,47',name:'236-side-fresh',store:{},dev:false}));await b.open();await b.settle(2000);
    const g=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="home-today"]'),n=[...document.querySelectorAll('button')].find(x=>/^new here/i.test((x.innerText||'').trim()));if(!t||!n)return null;const a=t.getBoundingClientRect(),c=n.getBoundingClientRect();return {across:Math.round((c.left-a.right)*10)/10,row:Math.abs(a.top-c.top)<1};});
    L.say(!!g&&g.row&&g.across>=8,'812x375 fresh TC-HM23 held sideways the Today card and the New here card stand beside each other with '+(g&&g.across)+' points between them',g);await b.close();}
},'236-home-fits-and-spreads');
