'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761) plus the window sizes its own list builds with L.geoKey (it is about EVERY window width, so it sweeps widths rather than the named phones).
// gates/regress/141-home-one-column-every-width.js - HOME IS ONE CENTRED COLUMN AT EVERY WINDOW SIZE, FITTED TO THE HEIGHT. US-R149 / TC-R217a..d.
//
// WHY [#550, run-answers build__1794388896663-hold-landing, THREE MORE CHECKS (1); docs/desktop-check-2026-11-12 DSK-01 (P1) and DSK-02;
// Kunal 12 Nov, two screenshots of Home on his computer: "Like the first look, which fits really nicely. It should continue to look like
// that, but for some reason, when I expand the screen, it looks like this and it looks messy and loses all alignment." He accepted the rule:
// pages without a board are one centred column, capped at 660, never two columns, fitted to the window height (scaled to 85 percent at
// most, then the compact 420 column)]. Home split into two columns whenever the window was wider than tall and at least 720 wide.
// WHAT IT READS: the bundle under test (CT_APP), Home as a new player sees it, at 1920x970, 1440x780, 1366x648, 1280x600 (laptops), 960x970
// (his half window), 820x1180 (iPad upright) and kunal761. the tiles are found by their words, and the column and scroller from the tiles (the hooks this build adds are not used, #432).
// WHAT IT ASSERTS: (a) the four tiles sit in ONE column's 2x2 grid whose centre is the window's centre (|dx| <= 2), never in a right-hand
// column; (b) the column is no wider than 660 (420 when compact); (c) nothing scrolls - the page fits the window; (d) his phone is unchanged:
// no zoom on the column at kunal761.
// CONTROL-RECORD: 1603f06 2026-11-12 total=37 red=13 scope=trial:b35a3777 how=#550 the tree before DSK-01 (t141): at 1920x970, 1440x780, 1366x648 and 1280x600 the tiles sit in a right-hand column (TC-R217a), the column is 1000 wide (TC-R217b) and Home overflows by 57, 247, 379 and 427 px (TC-R217c, the audit's own figures), and 960x970 overflows by 133; on t142 4e6cd77c 37/0
// AND DSK-06 (TC-R217e/f): Discover takes the upright layout at computer window sizes, and the tab bar's tabs sit in the centred 660 column.
// CONTROL-RECORD: 33c1546 2026-11-12 total=52 red=6 scope=trial:4470ec9e how=#550 DSK-06 arm: t143, the tree before it - at 1920x970, 1440x780 and 1280x600 Discover's tiles stop at y 359 (TC-R217e) and the tabs span the window (TC-R217f); on t144 6694a8b0 52/0
// AND DSK-08 (TC-R217g): the Openings list and the Puzzles roadmap are the same centred 660 column on a computer window.
// CONTROL-RECORD: a5691bb 2026-11-12 total=59 red=2 scope=trial:6694a8b0 how=#550 DSK-08 arm: t144, the tree before it - at 1920x970 the Openings rows are 872 wide and the roadmap 838 (TC-R217g); on t145 315c163e 59/0
// KNOW ITS LIMIT: Home, Discover and two lists; the other no-board pages (DSK-08) and the sideways board group (DSK-03/04) are separate jobs.
// CONTROL-RECORD: 306ce27 2026-11-14 total=59 red=1 scope=trial:a23f65203248 how=#550 helper app A, jobs/home-is-2px-over-at-1280x600-gate-141-tc-r217c-2026-11-14: the branch tree before the fix - at 1280x600 the compact column took zoom 0.759 (its fit ratio counted the scroller's unzoomed 12+20px padding) and the scroller read 602 in 600 (TC-R217c); on t6 f65d734958ef 59/0 at zoom 0.75
// CONTROL-RECORD: 47dbb25b 2026-12-11 total=59 red=2 scope=trial:4f9753656c82 how=#555 B2x, the Openings section rows (lib-sec, div role=button since 5d73f82a) drawn 80px short of their column (width calc(100% - 80px)) - TC-R217g Openings red at 1920x970 (580 wide, centre 920) and kunal761 (271, centre 148), the roadmap line green; the #555 bundle c8766586b794 59/0, main's 6fb0fcd83928 59/0 (its rows were <button>s)
// CONTROL-RECORD: 0b642105 2026-12-26 total=59 red=3 scope=trial:53b5a25951e3 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--141.json, break homes-column-is-1000-wide-again: Home's one column may be 1000 wide on a computer, where the page's column is 660 - red: TC-R217b; each of them passes on the code as it stands (59 of 59 in the checks' own run, k5)
const L=require('../lib');
/* #550 helper A, r19 audit A4 [jobs/r19-phone-geometry-audit-is-red-on-the-branch-and-a4c-reads-short-as-a-dead-geos-key-2026-11-14]:
   a geometry is asked by its ENTRY (w, h), never its key or label, so a renamed GEOS key throws here instead of silently skipping a branch. */
const geoOf=(geo)=>{const g=typeof geo==='string'?L.GEOS[geo]:geo;if(!g||!(g.w>0))throw new Error('no geometry '+JSON.stringify(geo));return g;};
const isPhone=(geo)=>{const g=geoOf(geo);return g.w===375&&g.h===761;};   // Kunal's phone, R19
const SIZES=[[1920,970],[1440,780],[1366,648],[1280,600],[960,970],[820,1180],['kunal761']];
L.run(async()=>{
  for(const sz of SIZES){
    const geo=typeof sz[0]==='string'?sz[0]:{w:sz[0],h:sz[1],safe:'',label:sz[0]+'x'+sz[1]};const tag=geo.label||geo;
    const b=await L.launch({geo:L.geoKey(geo),name:'home141'});await b.open();await b.settle(1500);
    const m=await b.page.evaluate(()=>{const tiles={};for(const w of ['Discover','Puzzles','Review','Play']){const e=[...document.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&d.textContent.trim()===w&&d.getBoundingClientRect().width>0);if(e){const r=e.getBoundingClientRect();tiles[w]={cx:Math.round((r.left+r.right)/2),cy:Math.round((r.top+r.bottom)/2)};}}
      /* found from the tiles, not from the hooks this build adds (#432): the column is the nearest ancestor of the Discover tile with a max-width,
         the scroller the nearest ancestor that is position:fixed */
      const d0=[...document.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&d.textContent.trim()==='Discover'&&d.getBoundingClientRect().width>0);
      let c=null,s=null;for(let e=d0;e;e=e.parentElement){if(!c&&e.style&&e.style.maxWidth)c=e;if(!s&&getComputedStyle(e).position==='fixed'){s=e;break;}}
      const cr=c?c.getBoundingClientRect():null;
      return {vw:innerWidth,vh:innerHeight,over:s?s.scrollHeight-s.clientHeight:null,col:cr?{l:Math.round(cr.left),w:Math.round(cr.width),cx:Math.round((cr.left+cr.right)/2)}:null,zoom:c?+getComputedStyle(c).zoom:null,maxW:c?c.style.maxWidth:null,tiles};});
    const t=m.tiles;const four=['Discover','Puzzles','Review','Play'].every(k=>t[k]);
    L.say(four&&!!m.col,tag+': TC-R217 PRECONDITION Home is up, with its four tiles found by their words',m);
    if(four&&m.col){const gx=(t.Discover.cx+t.Puzzles.cx)/2;const grid=Math.abs(t.Discover.cx-t.Review.cx)<=2&&Math.abs(t.Puzzles.cx-t.Play.cx)<=2&&t.Review.cy>t.Discover.cy+20&&Math.abs(t.Discover.cy-t.Puzzles.cy)<=2;
      L.say(grid&&Math.abs(gx-m.vw/2)<=2&&Math.abs(m.col.cx-m.vw/2)<=2,tag+': TC-R217a the tiles are one 2x2 grid in one column centred on the window (grid centre '+gx+', column centre '+m.col.cx+', window '+m.vw/2+')',{tiles:t,col:m.col});
      /* RE-KEYED batch 18 LY38 (B20; his A on question 283, 'yes, the pages without a board fill an upright iPad'; gate 592): on an upright iPad, or a window of its shape, the same 660 column is
         drawn as much larger as the screen has room for, so there it is the screen it must stay inside, 10 from each edge */
      const pad=m.vw>=600&&m.vw<m.vh&&m.vh<m.vw*1.6,most=pad?m.vw-20:660;const cap=parseFloat(m.maxW)||9999;L.say(cap<=660&&m.col.w<=most,tag+': TC-R217b the column is at most '+most+' wide ('+m.col.w+', cap '+m.maxW+(pad?', drawn '+m.zoom+' times as large':'')+')',m.col);}
    L.say(m.over!=null&&m.over<=1,tag+': TC-R217c Home fits the window, nothing scrolls ('+m.over+'px over'+(m.zoom&&m.zoom<1?', column at '+m.zoom:'')+')',m);
    if(isPhone(geo))L.say(m.zoom===1,'kunal761: TC-R217d his phone is unchanged - the column is not scaled ('+m.zoom+')',m.zoom);
    L.say(b.errs.length===0,tag+': TC-R217 zero app errors',b.errs.slice(0,3));await b.close();}
  // DSK-06: Discover takes the upright layout at a computer window size (rows fill to the tab bar), and the tab bar's five tabs sit in the 660
  // column, centred, on any window wider than 660. Found by words: the tile labels and the tab labels.
  for(const sz of [[1920,970],[1440,780],[1280,600],['kunal761']]){
    const geo=typeof sz[0]==='string'?sz[0]:{w:sz[0],h:sz[1],safe:'',label:sz[0]+'x'+sz[1]};const tag=geo.label||geo;
    const b=await L.launch({geo:L.geoKey(geo),name:'disc141'});await b.open();let ok=true;try{await b.tile('Discover');}catch(e){ok=false;}await b.settle(1500);
    const m=await b.page.evaluate(()=>{const lab=(w)=>[...document.querySelectorAll('div,span')].filter(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&(d.textContent||'').trim()===w&&d.getBoundingClientRect().width>0);
      const tile=lab('Read chess notation')[0]||lab('Endgames')[0];   /* batch 18 HM10: the lowest tile is the notation one now, under the four */const tabs=['Home','Discover','Puzzles','Review','Play'].map(w=>{const e=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').trim()===w&&x.getBoundingClientRect().width>0&&x.getBoundingClientRect().top>innerHeight-90);return e?e.getBoundingClientRect():null;});
      return {vw:innerWidth,vh:innerHeight,endB:tile?Math.round(tile.getBoundingClientRect().bottom):null,tabT:tabs[0]?Math.round(tabs[0].top):null,tabL:tabs[0]?Math.round(tabs[0].left):null,tabR:tabs[4]?Math.round(tabs[4].right):null};});
    L.say(ok&&m.endB!=null&&m.tabT!=null,tag+': TC-R217 PRECONDITION Discover is up, its tiles and the tab bar found by their words',m);
    if(!isPhone(geo)){
      L.say(m.endB!=null&&m.tabT!=null&&m.tabT-m.endB<=160,tag+': TC-R217e Discover\'s tiles fill the page down to the tab bar, as upright (lowest tile label '+m.endB+', tab bar '+m.tabT+')',m);
      L.say(m.tabL!=null&&m.tabR!=null&&m.tabR-m.tabL<=662&&Math.abs((m.tabL+m.tabR)/2-m.vw/2)<=2,tag+': TC-R217f the five tabs sit in a centred column no wider than 660 ('+m.tabL+' to '+m.tabR+')',m);}
    else L.say(m.tabL!=null&&m.tabL<=4&&m.tabR>=m.vw-4,'kunal761: TC-R217f his phone\'s tab bar still spans the screen ('+m.tabL+' to '+m.tabR+')',m);
    L.say(b.errs.length===0,tag+': TC-R217 Discover zero app errors',b.errs.slice(0,3));await b.close();}
  // DSK-08: the lists without a board (Openings, the Puzzles roadmap) are the same 660 column on a computer window, centred; read as the widest
  // list button above the tab bar.
  // #555 B2x: since 5d73f82a (job 15, L08) the Openings list opens grouped - its rows are section headers drawn as div role="button"
  // (lib-sec, 351 wide at kunal761), not <button>s, so the read found only the 44px Back and read 44 wide; it now reads both kinds of button.
  for(const sz of [[1920,970],['kunal761']]){
    const geo=typeof sz[0]==='string'?sz[0]:{w:sz[0],h:sz[1],safe:'',label:sz[0]+'x'+sz[1]};const tag=geo.label||geo;
    const b=await L.launch({geo:L.geoKey(geo),name:'lists141'});await b.open();
    const widest=()=>b.page.evaluate(()=>{let w=0,l=0,r=0;for(const d of document.getElementById('root').querySelectorAll('button,[role="button"]')){const q=d.getBoundingClientRect();if(q.top>innerHeight-80||q.height<=40)continue;if(q.width>w&&q.width<innerWidth-2){w=q.width;l=q.left;r=q.right;}}return {w:Math.round(w),c:Math.round((l+r)/2),vw:innerWidth};});
    let ok=true,op=null,rm=null;try{await b.tile('Discover');await b.settle(800);await b.tapText(/^Openings$/,{wait:900});op=await widest();await b.tile('Puzzles');await b.settle(900);rm=await widest();}catch(e){ok=false;}
    L.say(ok&&!!op&&!!rm&&op.w>0&&rm.w>0,tag+': TC-R217 PRECONDITION the Openings list and the Puzzles roadmap opened, their rows read',{op,rm});
    if(!isPhone(geo))for(const [n,x] of [['Openings',op],['Puzzles roadmap',rm]])L.say(!!x&&x.w<=662&&Math.abs(x.c-x.vw/2)<=12,tag+': TC-R217g the '+n+' rows sit in the centred 660 column ('+(x&&x.w)+' wide, centre '+(x&&x.c)+')',x);
    // #550 re-keyed for the formatting audit A-08/B-05 (Kunal's pick 12 Nov): pages with no board take a 12px gutter, so the rows are
    // 375-24 = 351 on his phone (were 367 at the old 3.8 gutter); measured 351, centre 188 on t163 7719e5a7fd39. Still the full column, centred.
    else L.say(!!op&&op.w>=349&&Math.abs(op.c-op.vw/2)<=2,'kunal761: TC-R217g his phone\'s Openings rows keep the screen width less the 12px gutters ('+(op&&op.w)+', centre '+(op&&op.c)+')',op);
    L.say(b.errs.length===0,tag+': TC-R217 lists zero app errors',b.errs.slice(0,3));await b.close();}
},'141-home-one-column-every-width');
