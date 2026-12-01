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
// CONTROL-RECORD: c348e80f 2026-12-01 total=6 red=4 scope=trial:e55c2199af5d how=#554 his q14: THE TREE BEFORE THE SETTING (f153fdbb's chess.jsx, an on/off graph row; the gate as run is c348e80f) - TC-R544b (half 64 of 64), TC-R544c (none 64), TC-R544d (no ct_graphsize) and TC-R544e (the row reads ON, OFF) red at kunal761; the denominator and zero errors green. The setting 6/0 (trial 1fa4395cfac5)
// CONTROL-RECORD: a23b75a2 2026-12-01 total=9 red=3 scope=trial:03c138b7b745 how=#554 TC-R544f (found by gate 20 TC-R12b): THE TREE BEFORE THE FIX (22f1075a's chess.jsx: a stored ct_graphsize won over a synced ct_evalgraph '0'; the gate as run is a23b75a2) - all three TC-R544f lines red (full+0 drew 64, half+0 drew 32, none+1 drew 0); a..e and zero errors green. The fix 9/0 (src c238e1ec7dc5)
const L=require('../lib');const R=require('../drive/review');const M=require('../drive/menu');
const gh=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-graph-band"] [data-ct="eval-graph"] svg');return s?Math.round(s.getBoundingClientRect().height):0;});
L.run(async()=>{
  const H={};
  for(const size of ['full','half','none']){const b=await L.launch({geo:'kunal761',name:'303-'+size,store:{ct_graphsize:size}});
    try{await b.open();await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,0);await b.settle(1200);H[size]=await gh(b);
      H[size+'_eg']=await b.page.evaluate(()=>localStorage.getItem('ct_evalgraph'));}catch(e){L.note(size+': '+String(e).slice(0,140));}
    await b.browser.close();}
  L.say(H.full>=40,'kunal761: TC-R544a DENOMINATOR full draws the graph at the start, '+H.full+' tall (at least 40)',H);
  const r=H.full?H.half/H.full:0;
  L.say(H.half>=16&&r>=0.4&&r<=0.6,'kunal761: TC-R544b half draws it at about half: '+H.half+' of '+H.full+' ('+Math.round(r*100)+'%, 40 to 60)',H);
  L.say(H.none===0,'kunal761: TC-R544c none draws no graph ('+H.none+')',H);
  {const b=await L.launch({geo:'kunal761',name:'303-legacy',store:{ct_evalgraph:'0'}});let g=null;
    try{await b.open();g=await b.page.evaluate(()=>({gs:localStorage.getItem('ct_graphsize'),eg:localStorage.getItem('ct_evalgraph')}));}catch(e){}
    L.say(!!g&&g.gs==='none'&&g.eg==='0'&&H.full_eg==='1'&&H.half_eg==='1'&&H.none_eg==='0','kunal761: TC-R544d an old "off" starts at none, and the synced on/off follows the size ('+JSON.stringify(g)+', full '+H.full_eg+', half '+H.half_eg+', none '+H.none_eg+')',{g,H});
    await b.browser.close();}
  // TC-R544f [#554, found by gate 20 TC-R12b]: ct_evalgraph is the on/off an account syncs, so a '0' arriving on a device that already
  // stored a size switches the graph off; and a stored 'none' under a synced '1' reads as full.
  for(const [st,want,tag] of [[{ct_graphsize:'full',ct_evalgraph:'0'},0,'full+0'],[{ct_graphsize:'half',ct_evalgraph:'0'},0,'half+0'],[{ct_graphsize:'none',ct_evalgraph:'1'},1,'none+1']]){
    const b=await L.launch({geo:'kunal761',name:'303-sync-'+tag,store:st});let h=null;
    try{await b.open();await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,0);await b.settle(1200);h=await gh(b);}catch(e){L.note(tag+': '+String(e).slice(0,140));}
    L.say(h!=null&&(want?h>=40:h===0),'kunal761: TC-R544f the synced on/off wins over a stored size ('+tag+': graph '+h+', want '+(want?'drawn':'none')+')',{st,h});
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
