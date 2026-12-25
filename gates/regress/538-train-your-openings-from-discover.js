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
//  TC-LS32-05  THE TRAINER'S OWN ARROW [the second part, B11; asked by the seat and answered yes on 23 Dec 2026] at 375x761 and at 812x375 with his sideways insets. Opened from the row, the arrow at the trainer's top leads back
//              to the Openings (it led to Discover, while the browser's Back went to the Openings), and the browser's Back from there shows Discover, not the trainer again; the browser's Back from the trainer shows the
//              Openings, as it did. At 375x761 then: from the trainer Home by the tab bar, the coach's page, its row Train your openings, and there the arrow leads to Discover, as before.
//              EVERY TAP IS A REAL ONE (the browser's mouse), because the app adds a step to the browser's history only at a tap; a screen counts as in front when a mark of it is what a finger would hit.
// Not covered: the trainer's own page (its counts, what is due); the arrow of the trainer on an iPhone's Home Screen app, which has no steps (it reads the same note of where he came from). CT_G538_ONLY = none,learned,size,arrow picks arms.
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
  const words=w?[...w.querySelectorAll('span,[data-ct="lib-train-sub"]')].filter(s=>!s.querySelector('span,div')&&!(s.parentElement.closest('[data-ct="lib-train-sub"]'))&&/[A-Za-z]{3}/.test(s.textContent||'')).map(s=>{const g=document.createRange();g.selectNodeContents(s);const c=[...g.getClientRects()].filter(x=>x.width>0),p=w.getBoundingClientRect();return {t:(s.textContent||'').trim(),fs:parseFloat(getComputedStyle(s).fontSize),whole:c.every(x=>x.left>=p.left&&x.right<=p.right&&x.top>=p.top&&x.bottom<=p.bottom)};}):[];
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
// ── TC-LS32-05 ── what is in front: the Openings by their filter with the row over it, Discover by its Openings tile, the trainer by its line '1 learned', Home by its Play tile, the coach's page by its Home corner. Every
// mark but the row is older than LS32, and the row is the first part's. arrow: the way back at the trainer's top that a finger would hit (the top row's upright, the page's own '‹ Back' sideways).
const FRONT=(b)=>b.page.evaluate(()=>{const btn=(x)=>x&&x.closest?x.closest('button,[role=button]'):null;
  const hit=(e)=>{if(!e)return false;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h)||(!!btn(e)&&btn(e)===btn(h)));};
  const q=(s)=>document.querySelector(s),own=(re)=>[...document.querySelectorAll('div,span,button')].filter(e=>re.test((e.innerText||e.textContent||'').replace(/\s+/g,' ').trim())&&![...e.children].some(k=>re.test((k.innerText||k.textContent||'').replace(/\s+/g,' ').trim())));
  const a=[q('[data-ct="top-back"]')].concat(own(/^\u2039\s*Back$/)).filter(hit)[0],r=a&&a.getBoundingClientRect();
  return {openings:hit(q('[data-ct="lib-filter"]')),row:hit(q('[data-ct="lib-train"]')),discover:hit(q('[data-ct="disc-ic-openings"]')),trainer:own(/^\d+ learned( \u00b7 \d+ to repeat)?$/).some(hit),home:hit(q('[data-ct="tile-ic-play"]')),coach:hit(q('[data-ct="coach-home"]')),arrow:r?{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)}:null};});
const is=(f,k)=>['openings','discover','trainer','home','coach'].every(x=>!!f[x]===(x===k));     // this screen is in front and none of the others
const back=async(b)=>{try{await b.page.goBack({waitUntil:'commit',timeout:4000});}catch(e){}await b.settle(500);return FRONT(b);};
// a button by its words, brought on the screen as a finger would and tapped where it is
const tapWord=async(b,src,wait)=>{const at=await b.page.evaluate(async(src)=>{const re=new RegExp(src,'iu');const el=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(!el)return null;el.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,200));const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},src);if(!at)throw new Error('no button that reads '+src);await b.page.mouse.click(at.x,at.y);await b.settle(wait||900);};
// to the trainer by real taps from Home: Discover, the Openings, the row; what was in front on the Openings and on the trainer
const toTrainer=async(b)=>{await b.tile('Discover');await b.settle(400);await b.tapText(/^Openings$/,{wait:600});const o=await FRONT(b);await b.tapCt('lib-train',700);return [o,await FRONT(b)];};
async function arrow(){for(const [geo,at] of [['kunal761','375x761 '],['w812h375','812x375 ']])for(const part of ['the arrow','the browser\'s Back'].concat(geo==='kunal761'?['from the coach\'s page']:[])){
  const Q='TC-LS32-05 '+at+part+': ',b=await start('arrow-'+geo+'-'+part.replace(/\W+/g,''),ITALIAN,geo);
  try{const [o0,t0]=await toTrainer(b);L.say(is(o0,'openings')&&o0.row&&is(t0,'trainer')&&!!t0.arrow,Q+'DENOMINATOR the Openings with the row in front, then the trainer the row opens, a way back at its top',{openings:o0,trainer:t0});
    if(part==='the arrow'){if(!t0.arrow)throw new Error('the trainer shows no way back');await b.page.mouse.click(t0.arrow.x,t0.arrow.y);await b.settle(700);const o1=await FRONT(b);
      L.say(is(o1,'openings')&&o1.row,Q+'the trainer\'s own arrow leads back to the Openings, the row at their top',o1);
      const d1=await back(b);L.say(is(d1,'discover'),Q+'and the browser\'s Back from there shows Discover, not the trainer again',d1);}
    else if(part==='the browser\'s Back'){const o2=await back(b);L.say(is(o2,'openings')&&o2.row,Q+'Back from the trainer shows the Openings, as it did',o2);}
    else{await b.tab('Home');await b.settle(400);const h=await FRONT(b);await tapWord(b,'^\\u{1F393} .* (open|PRO)$',1200);const c=await FRONT(b);await tapWord(b,'^\\S* ?Train your openings',900);const t3=await FRONT(b);
      L.say(is(h,'home')&&is(c,'coach')&&is(t3,'trainer')&&!!t3.arrow,Q+'DENOMINATOR from the trainer Home by the tab bar, the coach\'s page, and its row Train your openings opens the trainer again',{home:h,coach:c,trainer:t3});if(!t3.arrow)throw new Error('the trainer shows no way back');
      await b.page.mouse.click(t3.arrow.x,t3.arrow.y);await b.settle(700);const d2=await FRONT(b);L.say(is(d2,'discover'),Q+'the arrow leads to Discover, as before',d2);}
  }catch(e){L.say(false,Q+'the arm stopped: '+short(e));}
  L.say(b.errs.length===0,'TC-LS32-04 '+at+part+': zero app errors',b.errs.slice(0,3));await b.close();}}
L.run(async()=>{if(runs('none'))await none();if(runs('learned'))await learned();if(runs('size'))await size();if(runs('arrow'))await arrow();},'538-train-your-openings-from-discover');
