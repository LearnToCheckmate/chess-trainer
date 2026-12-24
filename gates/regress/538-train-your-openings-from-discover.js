'use strict';
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/538-train-your-openings-from-discover.js - LS32. TC-LS32-01..TC-LS32-04. THE OPENINGS TRAINER HAS A WAY IN AT THE TOP OF THE OPENINGS, ONCE A LINE HAS BEEN LEARNED.
//
// WHY [batch 18, jobs/train-your-openings-has-a-way-in-from-discover-2026-12-23; run question q27, answer A of 23 Dec 2026]: Train your openings could only be reached from the coach page, and that page locks after three
// looks (question 255 B), so most players would lose it.
//
//  TC-LS32-01  NOTHING LEARNED, and only an endgame learned: the Openings have no such row, and the filter stands right under the count, as before.
//  TC-LS32-02  A LINE LEARNED (an opening's; a gambit's side line): the row is there, over the filter, by its name; the Gambits and the Endgames have none; a tap opens the trainer, which counts what he has learned.
//  TC-LS32-03  AT 375x761, 320x568, 812x375 with his sideways insets and 1280x800: the row is 44 tall or more, as wide as the lesson rows, its words whole and 12 points or more, under the finger; with it the filter and
//              every section stand lower by its height and its gap and by nothing else, each as large as it was; words typed in the filter move nothing.
//  TC-LS32-04  Zero app errors.
// Not covered: the trainer's own page (its counts, what is due), the coach page's row. CT_G538_ONLY = none,learned,size picks arms.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=27 red=12 scope=trial:e1dedd7a9cad how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/train-your-openings-has-a-way-in-from-discover-2026-12-23.json, break no-way-in-from-the-openings: the tree before: the trainer can only be reached from the coach page - red: TC-LS32-02, TC-LS32-03; the real code (bundle 181081466c1e) 41 of 41 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=41 red=10 scope=trial:e2a266b912c6 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/train-your-openings-has-a-way-in-from-discover-2026-12-23.json, break the-row-is-there-with-nothing-learned: a new player finds a row to a trainer that has nothing of his in it - red: TC-LS32-01, TC-LS32-03; the real code (bundle 181081466c1e) 41 of 41 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=41 red=2 scope=trial:30baeb2db17e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/train-your-openings-has-a-way-in-from-discover-2026-12-23.json, break the-row-stands-in-every-list: the Gambits and the Endgames have the row too - red: TC-LS32-02; the real code (bundle 181081466c1e) 41 of 41 in the same run
const L=require('../lib'),D=require('../drive/lesson');
const ONLY=(process.env.CT_G538_ONLY||'').split(',').filter(Boolean),runs=(x)=>!ONLY.length||ONLY.includes(x);const short=(e)=>String(e&&e.message||e).slice(0,220);
// what a clean run leaves on the phone: the line's day, and the trainer's own count of the lesson (due again the day after)
const day=(k)=>({ct_learnprog:{[k]:{learned:true,days:['2026-12-01'],bseq:1}},ct_train:{[k.split('\u00A7')[0]]:{learned:true,reps:1,last:Date.UTC(2026,11,1,12),due:Date.UTC(2026,11,2,12)}}});const ITALIAN=day('Italian Game');
const start=async(n,store,geo)=>{const b=await L.launch(L.geoOpts({geo:geo||'kunal761',name:'ls32-'+n,store:Object.assign({ct_pool:'3'},store||{},geo==='w812h375'?{ct_safe:'0,21,47,47'}:null)}));await b.open();return b;};
// the page's boxes: the count, the row, the filter, each section's head
const READ=(b)=>b.page.evaluate(()=>{const r1=(v)=>Math.round(v*10)/10,box=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {t:r1(r.top),b:r1(r.bottom),l:r1(r.left),r:r1(r.right),h:r1(r.height)};};const q=(s)=>document.querySelector(s),f=q('[data-ct="lib-filter"]'),w=q('[data-ct="lib-train"]'),n=q('[data-ct="lib-group-n"]');
  const words=w?[...w.querySelectorAll('span')].filter(s=>!s.querySelector('span')&&/[A-Za-z]{3}/.test(s.textContent||'')).map(s=>{const g=document.createRange();g.selectNodeContents(s);const c=[...g.getClientRects()].filter(x=>x.width>0),p=w.getBoundingClientRect();return {t:(s.textContent||'').trim(),fs:parseFloat(getComputedStyle(s).fontSize),whole:c.every(x=>x.left>=p.left&&x.right<=p.right&&x.top>=p.top&&x.bottom<=p.bottom)};}):[];
  const c=w&&w.getBoundingClientRect(),at=c&&document.elementFromPoint(c.left+c.width/2,c.top+c.height/2);
  return {n:n?(n.textContent||'').trim():'',row:box(w),text:w?(w.innerText||w.textContent||'').replace(/\s+/g,' ').trim():'',words,hit:!!at&&!!w&&w.contains(at),filter:box(f),over:!!f&&!!f.previousElementSibling&&!!f.previousElementSibling.querySelector('[data-ct="lib-group-n"]'),after:!!w&&w.nextElementSibling===f,secs:[...document.querySelectorAll('[data-ct="lib-sec"]')].map(box),lesson:box(q('[data-lib-row]'))};});
const open=async(b,g)=>{await D.group(b,g);await b.settle(250);return READ(b);};
async function none(){for(const [say,n,st] of [['nothing learned','fresh',null],['only an endgame learned','endgame',day('King & Queen Mate')]]){const T='TC-LS32-01 375x761 '+say+': ',b=await start(n,st);
  try{const s=await open(b,'Openings');L.say(!!s.filter&&/^\d+$/.test(s.n)&&+s.n>50,T+'DENOMINATOR the Openings are open, with their count and their filter',{n:s.n});L.say(!s.row&&s.over,T+'no row to the trainer, and the filter follows the count',{row:s.row,over:s.over});}catch(e){L.say(false,T+'the arm stopped: '+short(e));}
  L.say(b.errs.length===0,'TC-LS32-04 375x761 '+say+': zero app errors',b.errs.slice(0,3));await b.close();}}
async function learned(){for(const [say,n,st] of [['the Italian Game learned','italian',ITALIAN],['a side line of a gambit learned','gambit',day('Halloween Gambit\u00A7Greedy knight (5...Nc6)')]]){const T='TC-LS32-02 375x761 '+say+': ',b=await start(n,st);
  try{const s=await open(b,'Openings');L.say(/^\S* ?Train your openings/.test(s.text)&&s.after,T+'the row is at the top of the Openings, over the filter, by its name',{text:s.text,after:s.after});
    const g=await open(b,'Gambits'),e=await open(b,'Endgames');L.say(!!g.filter&&!!e.filter&&!g.row&&!e.row,T+'the Gambits and the Endgames have none',{gambits:g.n,endgames:e.n});
    await open(b,'Openings');await b.page.locator('[data-ct="lib-train"]').first().click({timeout:6000});await b.settle(600);const t=(await b.page.evaluate(()=>(document.getElementById('root').innerText||document.getElementById('root').textContent||''))).replace(/\s+/g,' ');
    L.say(/What you have learned so far/i.test(t)&&/Good openings to start with/i.test(t)&&/\b1\/\d{2,}/.test(t)&&/\b1 learned\b/.test(t),T+'a tap opens the trainer, and it counts the line he has learned',{page:t.slice(0,120)});L.say(!(await b.page.locator('[data-ct="lib-filter"]').count()),T+'and the list is gone from the screen');
  }catch(e){L.say(false,T+'the arm stopped: '+short(e));}
  L.say(b.errs.length===0,'TC-LS32-04 375x761 '+say+': zero app errors',b.errs.slice(0,3));await b.close();}}
async function size(){for(const [geo,at] of [['kunal761','375x761 '],['se','320x568 '],['w812h375','812x375 '],['w1280h800','1280x800 ']]){const T='TC-LS32-03 '+at,b0=await start('size0-'+geo,null,geo),b=await start('size-'+geo,ITALIAN,geo);
  try{const p=await open(b0,'Openings'),s=await open(b,'Openings');if(process.env.CT_SHOTS)await b.shot('557-ls32-openings-'+geo);const w=s.row;
    L.say(!!w&&!!p.filter&&!p.row&&s.secs.length>=3&&s.secs.length===p.secs.length,T+'DENOMINATOR the Openings without the row and with it, '+s.secs.length+' sections in each',{row:w});if(!w)throw new Error('there is no row');
    L.say(w.h>=44&&s.hit&&!!s.lesson&&Math.abs(w.l-s.lesson.l)<=0.6&&Math.abs(w.r-s.lesson.r)<=0.6,T+'the row is 44 tall or more, as wide as a lesson\'s row, and under the finger ('+w.h+' tall, '+w.l+' to '+w.r+')',{row:w,lesson:s.lesson});
    L.say(s.words.length===2&&s.words.every(x=>x.whole&&x.fs>=12),T+'its words are whole and 12 points or more',s.words);
    const d=s.filter.t-p.filter.t,gap=s.filter.t-w.b;L.say(Math.abs(d-(w.h+gap))<=0.6&&gap>=8&&gap<=16&&Math.abs(w.t-p.filter.t)<=0.6&&s.secs.every((x,i)=>Math.abs(x.t-p.secs[i].t-d)<=0.6&&Math.abs(x.h-p.secs[i].h)<=0.6&&x.l===p.secs[i].l&&x.r===p.secs[i].r)&&Math.abs(s.filter.h-p.filter.h)<=0.6,T+'the filter and every section stand lower by the row and its gap ('+Math.round(d*10)/10+') and by nothing else, each as large as it was',{gap,d,was:p.filter,is:s.filter});
    await b.page.locator('[data-ct="lib-filter"]').first().fill('sicilian');await b.settle(400);const f=await READ(b);L.say(!!f.row&&Math.abs(f.row.t-w.t)<=0.6&&Math.abs(f.filter.t-s.filter.t)<=0.6,T+'words in the filter move neither the row nor the filter',{row:f.row,filter:f.filter});
  }catch(e){L.say(false,T+'the arm stopped: '+short(e));}
  L.say(b0.errs.length+b.errs.length===0,'TC-LS32-04 '+at+'zero app errors',b0.errs.concat(b.errs).slice(0,3));await b0.close();await b.close();}}
L.run(async()=>{if(runs('none'))await none();if(runs('learned'))await learned();if(runs('size'))await size();},'538-train-your-openings-from-discover');
