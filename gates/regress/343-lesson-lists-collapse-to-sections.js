'use strict';
// gates/regress/343-lesson-lists-collapse-to-sections.js (placeholder number; the lead numbers it)
// TC-R555l08 (jobs/app-audit-findings-2026-11-11, AUD-L08; his answer 'collapse' on B10-OPENING-LISTS: "Collapse each section (After
// King's Pawn, etc.) to a header row with a count; tap to open").
//
// Before #555 the Openings list scrolled 5867 below the fold at 375x761 (Gambits 3340, Endgames 710), every lesson drawn. On every phone
// column, from Discover, each list is read on arrival (NOT through gates/drive/lesson.js group(), which opens every section for the older
// gates) and sections are found by their own header buttons (data-ct lib-sec, this build's - so (a) also asserts NO lesson row is drawn,
// which needs no hook: the rows carry the side badge they had before):
//   a  every section is a header button at least 44 tall carrying its count, closed, and no lesson row is drawn
//   b  Openings fits one screen at 375x761 and 390x844: its last header is wholly above the tab bar with nothing scrolled
//   c  a tap on a header opens it - exactly as many lesson rows as its count - and a second tap closes it
//   d  words in the filter box list every match with no section opened (Italian finds the Italian Game)
//   e  Gambits starts closed too, its header counts adding up to the group's lessons (each lesson in one section); Endgames is one
//      category, so it has no section to collapse and draws all its lessons
// CONTROL-RECORD: 454980b3 2026-12-09 total=5 red=4 scope=trial:00bbd4aee66e how=(run at cfbd31b1) #555 B2, THE TREE BEFORE (c82411db's chess.jsx): the lists draw every lesson with no section header, so the DENOMINATOR (section headers found) is red at all four phones and the rest of each phone's block does not run
// SELECTOR-OPENED: lib-sec reading=presence B6 batch 17: TC-R555l08's denominator needs four section headers read through this hook; they are also tapped
const L=require('../lib');const D=require('../drive/lesson');
const GEOS=(process.env.CT_G995_GEOS||'kunal761,390,kunal,se').split(',');
const GROUP_RE={Openings:/^Openings$/,Gambits:/^Gambits( & Traps)?$/ /* LS21 (batch 18): the tile's name */,Endgames:/^Endgames$/};
const read=(b)=>b.page.evaluate(()=>{const secs=[...document.querySelectorAll('[data-ct="lib-sec"]')].map(e=>{const r=e.getBoundingClientRect();const n=e.querySelector('[data-ct="lib-sec-n"]');
    return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),open:e.getAttribute('aria-expanded'),n:n?+n.innerText:null,h:r.height,y:r.y,b:r.bottom};});
  const rows=[...document.querySelectorAll('button')].filter(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&x.getBoundingClientRect().width>200).map(x=>(x.innerText||'').replace(/\s+/g,' ').trim().slice(0,40));
  const tb=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).position==='fixed'&&/Discover/.test(d.innerText||'')&&/Puzzles/.test(d.innerText||'')).map(d=>d.getBoundingClientRect()).filter(q=>q.height>0).sort((a,c)=>c.top-a.top)[0];
  const scrolled=[document.querySelector('#root'),document.scrollingElement].concat([...document.querySelectorAll('div')].filter(d=>/auto|scroll/.test(getComputedStyle(d).overflowY))).filter(Boolean).reduce((m,e)=>Math.max(m,e.scrollTop||0),0);
  const bg=document.querySelector('[data-ct="lib-group-n"]');const badge=bg?(bg.innerText||'').trim():null;   /* the group's lesson count (#550 item 77's hook, not this build's) */
  return {secs,rows,tab:tb?tb.top:innerHeight,vh:innerHeight,scrolled,badge};});
const openGroup=async(b,g)=>{await b.home();await b.tile('Discover');await b.settle(400);await b.tapText(GROUP_RE[g],{wait:600});await b.page.evaluate(()=>window.scrollTo(0,0));await b.settle(300);};
L.run(async()=>{
  for(const geo of GEOS){const b=await L.launch({geo,name:'g995-'+geo});await b.open();let err=null,m=null;
    try{await openGroup(b,'Openings');m=await read(b);}catch(e){err=String(e).slice(0,160);}
    L.say(!err&&!!m&&m.secs.length>=4,geo+': TC-R555l08 DENOMINATOR the Openings list is up with its section headers ('+(m&&m.secs.length)+')',{err});
    if(!m||!m.secs.length){await b.close();continue;}
    L.say(m.secs.every(s=>s.h>=44-0.5&&s.n>0&&s.open==='false')&&m.rows.length===0,geo+': TC-R555l08a Openings: every section is a closed header at least 44 tall with its count, and no lesson row is drawn ('+m.secs.map(s=>s.n).join('+')+' in '+m.secs.length+' headers; rows '+m.rows.length+')',{secs:m.secs,rows:m.rows.length});
    if(geo==='kunal761'||geo==='390'){const last=m.secs[m.secs.length-1];
      L.say(m.scrolled===0&&last.b<=m.tab+0.5,geo+': TC-R555l08b Openings fits one screen: the last header ends at '+Math.round(last.b)+', above the tab bar at '+Math.round(m.tab)+', nothing scrolled',{last,tab:m.tab});}
    // c: open the first section, count its rows, close it
    const n0=m.secs[0].n;await b.page.evaluate(()=>document.querySelector('[data-ct="lib-sec"]').click());await b.settle(400);const m1=await read(b);
    L.say(m1.secs[0].open==='true'&&m1.rows.length===n0,geo+': TC-R555l08c a tap opens the first section: '+m1.rows.length+' lesson rows for its count of '+n0,{rows:m1.rows.slice(0,3)});
    await b.page.evaluate(()=>document.querySelector('[data-ct="lib-sec"]').click());await b.settle(400);const m2=await read(b);
    L.say(m2.secs[0].open==='false'&&m2.rows.length===0,geo+': TC-R555l08c a second tap closes it ('+m2.rows.length+' rows)',{});
    // d: the filter
    await b.page.fill('[data-ct="lib-filter"]','Italian');await b.settle(500);const m3=await read(b);
    L.say(m3.rows.some(r=>/Italian Game/.test(r))&&!m3.secs.some(s=>s.open==='false'),geo+': TC-R555l08d words in the filter list every match with no section to open ('+m3.rows.join(' | ').slice(0,90)+')',{rows:m3.rows});
    await b.page.fill('[data-ct="lib-filter"]','');await b.settle(300);
    for(const g of ['Gambits','Endgames']){let mg=null;try{await openGroup(b,g);mg=await read(b);}catch(e){err=String(e).slice(0,160);}
      const sum=mg?mg.secs.reduce((t,s)=>t+(s.n||0),0):0;const tot=mg&&mg.badge?parseInt(mg.badge):null;
      if(g==='Gambits')L.say(!!mg&&mg.secs.length>=2&&mg.secs.every(s=>s.open==='false'&&s.h>=44-0.5)&&mg.rows.length===0&&tot!=null&&sum===tot,geo+': TC-R555l08e '+g+' starts closed and its header counts add up to its '+tot+' lessons ('+(mg?mg.secs.map(s=>s.n).join('+'):'none')+' = '+sum+')',{secs:mg&&mg.secs,badge:mg&&mg.badge,err});
      /* Endgames is ONE category, so the list has no section labels to collapse (chess.jsx draws a label only where a group has more than one) -
         read as that: no header, and every one of its lessons drawn, rather than credited as closed */
      else L.say(!!mg&&mg.secs.length===0&&tot!=null&&mg.rows.length===tot,geo+': TC-R555l08e '+g+' has no sections (one category) and draws all its '+tot+' lessons ('+(mg?mg.rows.length:0)+' rows, '+(mg?mg.secs.length:0)+' headers)',{rows:mg&&mg.rows.length,badge:mg&&mg.badge,err});}
    L.say(b.errs.length===0,geo+': TC-R555l08 zero app errors',b.errs.slice(0,3));
    await b.close();}
},'343-lesson-lists-collapse-to-sections');
