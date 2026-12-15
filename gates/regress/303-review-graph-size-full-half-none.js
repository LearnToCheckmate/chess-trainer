'use strict';
// gates/regress/303-review-graph-size-full-half-none.js - EACH PLAYER CHOOSES THE REVIEW GRAPH'S SIZE: FULL, HALF OR NONE. TC-R544a..e.
//
// WHY [#554; jobs/game-review-six-icons-and-the-key-moves-graph-between-the-moves-and-the-buttons-light-for-white-dark-for-black-2026-11-18,
// his answer to q14 (card 112, docs/run-answers orchestrator-B15-DESK-ANSWERS-Q12-TO-Q19-2026-12-01 part 3): "a setting so each player
// chooses the graph's size: full, half or none"]. The menu's Evaluation graph row (menu-evalgraph) steps Full, Half, Off; it is stored as
// ct_graphsize on the device, and the synced ct_evalgraph keeps following on/off so an account's 'off' still comes down (gate 145).
//  f  the synced ct_evalgraph wins: '0' over a stored full or half is none; a stored none under '1' is full (TC-R544f).
// WHAT IT ASSERTS, at kunal761, on the Opera Game's review at the start (where the graph has its full room):
//  a  DENOMINATOR with ct_graphsize full the graph is drawn and at least 40 tall (item 115's start-of-review graph);
//  b  half draws it at about half that height (40 to 60 per cent of full, never under 16);
//  c  none draws no graph at all;
//  d  a device with only ct_evalgraph '0' starts at none (the old off carries over), and ct_evalgraph follows ct_graphsize;
//  e  the menu row steps Full -> Half -> Off -> Full, reading FULL, HALF, OFF.
// RE-KEYED TO THE ROOM LEFT [#554, the lead's recorded call under his q19 C pick (65bdd101, chess.jsx _q19Cards: 'the graph slims to what is
// left'); his choice between that and a roomier Full is run question q31, which this landing does not wait on]. On an upright phone the line
// cards take the band above the graph, so the graph's room (rev-graph-band's eval-graph box, revBandH - revBandOff) is what decides its
// height: Full draws room-8 (capped at 84), Half about half of that and never under 16, None nothing. So a and b read the measured room and
// hold the 40 floor and the 40-60% band only where the room allows it (48 or more); at kunal761 the room is about 25 and both are printed, not
// asserted. 390x844 is kept as the geometry where they genuinely bite - a DENOMINATOR line asserts its room is 48 or more, so losing the
// bite there is a red, not a silent pass. f asserts 'drawn' as a height above 0 wherever the room is 24 or more (GRAPH_SLIM_MIN).
// CONTROL-RECORD: c348e80f 2026-12-01 total=6 red=4 scope=trial:e55c2199af5d how=#554 his q14: THE TREE BEFORE THE SETTING (f153fdbb's chess.jsx, an on/off graph row; the gate as run is c348e80f) - TC-R544b (half 64 of 64), TC-R544c (none 64), TC-R544d (no ct_graphsize) and TC-R544e (the row reads ON, OFF) red at kunal761; the denominator and zero errors green. The setting 6/0 (trial 1fa4395cfac5)
// CONTROL-RECORD: a23b75a2 2026-12-01 total=9 red=3 scope=trial:03c138b7b745 how=#554 TC-R544f (found by gate 20 TC-R12b): THE TREE BEFORE THE FIX (22f1075a's chess.jsx: a stored ct_graphsize won over a synced ct_evalgraph '0'; the gate as run is a23b75a2) - all three TC-R544f lines red (full+0 drew 64, half+0 drew 32, none+1 drew 0); a..e and zero errors green. The fix 9/0 (src c238e1ec7dc5)
// CONTROL-RECORD: d76455f2 2026-12-03 total=18 red=2 scope=trial:8f3f34822aa8 how=#554 B2 q19 C, Half's formula made equal to Full (max(16,min(84,room-8))) on f4cfdbf8's chess.jsx, trial #990 - TC-R544b red at 390x844 (room 93: half 84 of 84, 100%), kunal761 unmoved (17 vs 16-17 inside its 1px); the re-key 18/0 on 47c224e35e5c
// CONTROL-RECORD: 8ce0ec22 2026-12-10 total=20 red=4 scope=trial:90e9f7d5ea3e how=#555 B2, the one board height's re-key (the graph read in rev-graph-top first): the head's chess.jsx with the slot graph's Half drawn at Full's height (height={Math.min(84,boardAtFor('rev')-8)} for every size) - both TC-R544b lines red at kunal761 and 390x844 (room 60: half 52 of 52, 100%, want 26); the head (trial 74d7542c0bff) green
// SELECTOR-OPENED: rev-graph-top reading=fallback B6 batch 17: the graph is read under this hook or, without it, under rev-graph-band
const L=require('../lib');const R=require('../drive/review');const M=require('../drive/menu');
const gh=(b)=>b.page.evaluate(()=>{const s=(document.querySelector('[data-ct="rev-graph-top"] [data-ct="eval-graph"] svg')||document.querySelector('[data-ct="rev-graph-band"] [data-ct="eval-graph"] svg'));return s?Math.round(s.getBoundingClientRect().height):0;});
// the graph's room: the eval-graph box inside rev-graph-band (revBandH - revBandOff); 0 when no box is drawn. RE-KEYED [#555 B2, jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09]: on a tall phone the graph is under the top row (rev-graph-top, the room that puts the board at 226), read there first; the band is kept for the short phones
const room=(b)=>b.page.evaluate(()=>{const e=(document.querySelector('[data-ct="rev-graph-top"] [data-ct="eval-graph"]')||document.querySelector('[data-ct="rev-graph-band"] [data-ct="eval-graph"]'));return e?Math.round(e.getBoundingClientRect().height):0;});
const ROOMY=48,SLIM=24;
L.run(async()=>{
  const H={};
  for(const geo of ['kunal761','390']){const G=geo+': ';const h={};
  for(const size of ['full','half','none']){const b=await L.launch({geo,name:'303-'+geo+'-'+size,store:{ct_graphsize:size}});
    try{await b.open();await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,0);await b.settle(1200);h[size]=await gh(b);h[size+'_room']=await room(b);
      h[size+'_eg']=await b.page.evaluate(()=>localStorage.getItem('ct_evalgraph'));}catch(e){L.note(geo+' '+size+': '+String(e).slice(0,140));}
    await b.browser.close();}
  if(geo==='kunal761')Object.assign(H,h);
  const rm=h.full_room||0,want=Math.min(84,rm-8),half=Math.max(16,Math.round(want/2)),r=h.full?h.half/h.full:0;
  L.say(rm>=SLIM&&h.full>0,G+'TC-R544a DENOMINATOR full draws the graph at the start (room '+rm+', graph '+h.full+')',h);
  L.say(Math.abs(h.full-want)<=1,G+'TC-R544a full is the room left less 8, capped at 84 (room '+rm+': want '+want+', drawn '+h.full+')',h);
  if(rm>=ROOMY)L.say(h.full>=40,G+'TC-R544a and with room for it ('+rm+' >= '+ROOMY+') full is at least 40 ('+h.full+')',h);
  else L.note(G+'TC-R544a the 40 floor is NOT CHECKED here: room '+rm+' is under '+ROOMY+' (q19 C: the graph slims to what is left; q31 asks him)');
  L.say(Math.abs(h.half-half)<=1&&h.half>=16,G+'TC-R544b half is about half the full drawing, never under 16 (room '+rm+': want '+half+', drawn '+h.half+' of '+h.full+', '+Math.round(r*100)+'%)',h);
  if(rm>=ROOMY)L.say(r>=0.4&&r<=0.6,G+'TC-R544b and with room for it half is 40 to 60 per cent of full (room '+rm+': '+h.half+' of '+h.full+', '+Math.round(r*100)+'%)',h);
  else L.note(G+'TC-R544b the 40-60% band is NOT CHECKED here: room '+rm+' is under '+ROOMY+', where half meets its 16 floor ('+h.half+' of '+h.full+')');
  L.say(h.none===0,G+'TC-R544c none draws no graph ('+h.none+', room '+(h.none_room||0)+')',h);
  if(geo==='390')L.say(rm>=ROOMY,G+'TC-R544a DENOMINATOR the 40 floor and the half band are exercised here: the room is '+rm+' (at least '+ROOMY+')',{room:rm});
  }
  {const b=await L.launch({geo:'kunal761',name:'303-legacy',store:{ct_evalgraph:'0'}});let g=null;
    try{await b.open();g=await b.page.evaluate(()=>({gs:localStorage.getItem('ct_graphsize'),eg:localStorage.getItem('ct_evalgraph')}));}catch(e){}
    L.say(!!g&&g.gs==='none'&&g.eg==='0'&&H.full_eg==='1'&&H.half_eg==='1'&&H.none_eg==='0','kunal761: TC-R544d an old "off" starts at none, and the synced on/off follows the size ('+JSON.stringify(g)+', full '+H.full_eg+', half '+H.half_eg+', none '+H.none_eg+')',{g,H});
    await b.browser.close();}
  // TC-R544f [#554, found by gate 20 TC-R12b]: ct_evalgraph is the on/off an account syncs, so a '0' arriving on a device that already
  // stored a size switches the graph off; and a stored 'none' under a synced '1' reads as full.
  for(const [st,want,tag] of [[{ct_graphsize:'full',ct_evalgraph:'0'},0,'full+0'],[{ct_graphsize:'half',ct_evalgraph:'0'},0,'half+0'],[{ct_graphsize:'none',ct_evalgraph:'1'},1,'none+1']]){
    const b=await L.launch({geo:'kunal761',name:'303-sync-'+tag,store:st});let h=null;
    let rm=null;try{await b.open();await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,0);await b.settle(1200);h=await gh(b);rm=await room(b);}catch(e){L.note(tag+': '+String(e).slice(0,140));}
    /* drawn = a height above 0 wherever the room is 24 or more (GRAPH_SLIM_MIN); for the off cases the room is the full run's at kunal761 */
    const rmF=want?rm:(H.full_room||0);
    L.say(h!=null&&(want?(rmF>=SLIM&&h>0):h===0),'kunal761: TC-R544f the synced on/off wins over a stored size ('+tag+': graph '+h+', room '+rmF+', want '+(want?'drawn':'none')+')',{st,h,room:rmF});
    await b.browser.close();}
  {const b=await L.launch({geo:'kunal761',name:'303-menu',store:{ct_graphsize:'full'}});const seen=[];
    try{await b.open();await M.states['menu-discover'](b);
      for(let i=0;i<4;i++){const t=await b.page.evaluate(()=>{let r=document.querySelector('[data-ct="menu-evalgraph"]');if(!r){const m=[...document.querySelectorAll('button')].find(x=>/More settings/.test(x.innerText||''));if(m)m.click();}return null;});
        await b.settle(300);const v=await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="menu-evalgraph"]');return r?(r.innerText||'').replace(/\s+/g,' ').trim():null;});seen.push(v);
        await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="menu-evalgraph"]');if(r)r.click();});await b.settle(300);}}catch(e){L.note('menu: '+String(e).slice(0,140));}
    const vals=seen.map(x=>x&&(/FULL/.test(x)?'FULL':/HALF/.test(x)?'HALF':/OFF/.test(x)?'OFF':x));
    L.say(vals.join(',')==='FULL,HALF,OFF,FULL','kunal761: TC-R544e the menu row steps Full, Half, Off, Full ('+vals.join(', ')+')',seen);
    L.say(b.errs.length===0,'kunal761: TC-R544 zero app errors',b.errs.slice(0,3));await b.browser.close();}
});
