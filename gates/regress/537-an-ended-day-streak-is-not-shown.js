'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here (Home, Puzzles' first screen, the coach's plan and one built-in puzzle with its own answer); ct_pool keeps the
// review's workers off.
// gates/regress/537-an-ended-day-streak-is-not-shown.js - A DAY STREAK IS SHOWN WHILE IT STANDS, AND NOT AFTER. TC-HM20a..g, US-R351.
//
// WHY [#557 HM20, batch 18 B13; jobs/a-streak-that-has-ended-is-not-shown-as-if-it-went-on-2026-12-23, seen while PZ16 was built]: two days after his last lesson or puzzle Home said "7-day streak" and "any one
// keeps your streak", Puzzles and the coach said it too, and the next puzzle made it "1-day streak". Nothing had said that it ended, and the promise was not true.
//
// WHAT IT READS: the bundle under test (CT_APP): every line on Home, on Puzzles and on the coach's screen that says 'N-day streak', and Home's card. The day's store is written as the app
// writes it, with its last day so many days back.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-HM20a DENOMINATOR the last day is today: Home, Puzzles and the coach all say 7-day streak.
//  TC-HM20b the last day was yesterday: they say it still, and Home says it is at risk.
//  TC-HM20c it was two days ago: none of the three says a streak of any length, and Home's card says Start a streak.
//  TC-HM20d nor three or forty days after.
//  TC-HM20e BY HAND: the next puzzle starts one, and Home says 1-day streak.
//  TC-HM20f the app left open over the second midnight: on the way back to Home the streak is gone.
//  TC-HM20g zero app errors.
// Geometries: kunal761 (his phone) runs all of it; se (320x568), w812h375r (his phone sideways with his real insets) and w1280h800 a and c. CT_G537_GEOS narrows a run (a subset is never
// the whole gate).
// CONTROLS: gates/pairs/jobs/a-streak-that-has-ended-is-not-shown-as-if-it-went-on-2026-12-23.json.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=17 red=6 scope=trial:a3c6d668b60c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-streak-that-has-ended-is-not-shown-as-if-it-went-on-2026-12-23.json, break an-ended-streak-keeps-its-number: the tree before: the last day's number is shown however long ago that day was - red: TC-HM20c, TC-HM20d, TC-HM20f; the real code (bundle 1858efc235a6) 17 of 17 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=17 red=2 scope=trial:e8b5843b4c6e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-streak-that-has-ended-is-not-shown-as-if-it-went-on-2026-12-23.json, break yesterdays-streak-is-dropped-too: the streak is shown only on a day that already has its lesson or puzzle, so a streak he can still keep looks lost every morning - red: TC-HM20b, TC-HM20f; the real code (bundle 1858efc235a6) 17 of 17 in the same run
process.env.TZ='America/New_York';   // his time zone, for the browser the harness starts too: the day's edge is his midnight
const L=require('../lib');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G537_GEOS||'kunal761,se,w812h375r,w1280h800').split(',').filter(Boolean);
// the page's clock is the machine's plus an offset, kept over a reload
const CLOCK=()=>{const D=window.Date;let off=0;try{off=+localStorage.getItem('gate537_clock')||0;}catch(e){}
  const N=function(...a){return a.length?new D(...a):new D(D.now()+off);};N.now=()=>D.now()+off;N.parse=D.parse;N.UTC=D.UTC;N.prototype=D.prototype;window.Date=N;
  window.__to=(h,m,days)=>{const d=new D();d.setDate(d.getDate()+(days||0));d.setHours(h,m,0,0);off=d.getTime()-D.now();localStorage.setItem('gate537_clock',String(off));};};
const SAYS=()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const vis=e=>{const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none')return false;}return true;};
  const t=[];for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE)$/i.test(e.tagName)||![...e.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim())||!vis(e))continue;const s=norm(e.textContent);if(s.length<200&&/\d+-day streak/.test(s)&&!t.includes(s))t.push(s);}
  const h=[...document.querySelectorAll('button')].find(x=>/\bToday \d of 3\b/.test(norm(x.innerText))&&/streak/i.test(x.innerText||'')&&x.getBoundingClientRect().width>1);
  return {t,risk:(/Keep your streak: a lesson, puzzle or drill today[^\n]*/ /* the words since the day needs one of the three (25 Dec 2026) */.exec(document.body.innerText||'')||[''])[0],card:h?norm(h.innerText):null,pz:/\d+ of \d+ ranks reached/.test(document.body.innerText||''),plan:/today's plan/i.test(document.body.innerText||'')&&/Today \d of 3:/.test(document.body.innerText||'')};};
const press=async(b,src,wait)=>{const h=await b.page.evaluate(src=>{const re=new RegExp(src,'u');const el=[...document.querySelectorAll('button')].filter(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1)[0];if(!el)return null;el.scrollIntoView({block:'nearest'});const q=el.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},src);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(wait||900);return true;};
const setDay=async(b,ago,streak,keepRisk)=>{await b.page.evaluate(([ago,streak,keep])=>{const D=(k)=>{const d=new Date();d.setDate(d.getDate()-k);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
    localStorage.setItem('ct_daily',JSON.stringify({date:D(ago),count:1,streak}));localStorage.setItem('ct_daily3',JSON.stringify({date:D(ago),lesson:0,puz:1}));localStorage.setItem('ct_coachfree','0');if(keep)localStorage.removeItem('ct_streak_dismiss');else localStorage.setItem('ct_streak_dismiss',D(0));},[ago,streak,!!keepRisk]);await b.open();};
async function three(b){const r={};await b.home();r.home=await b.page.evaluate(SAYS);await b.tile('Puzzles');await b.settle(700);r.pz=await b.page.evaluate(SAYS);await b.home();await b.settle(300);await press(b,'^\\u{1F393}( |$)',900);/* at 320x568 the coach has no line on Home (LS27) but his door there, the cap alone */r.coach=await b.page.evaluate(SAYS);return r;}
const num=(s)=>s.t.map(x=>+/(\d+)-day streak/.exec(x)[1]);
const all=(r,n)=>!!r&&['home','pz','coach'].every(k=>{const v=num(r[k]);return n?v.length>0&&v.every(x=>x===n):v.length===0;});
const tell=(r)=>r?['Home','Puzzles','the coach'].map((w,i)=>{const v=num(r[['home','pz','coach'][i]]);return w+' '+(v.length?v.map(x=>x+'-day streak').join(' and '):'none');}).join(', '):'not read';
const open3=(r)=>!!r&&!!r.home.card&&r.pz.pz&&r.coach.plan;   // the three screens were there to be read
L.run(async()=>{
  for(const geo of GEOS){const w=geo==='w812h375r',P=geo+' ',full=geo==='kunal761';
    const b=await L.launch(Object.assign(L.geoOpts({geo:w?geo.slice(0,-1):geo,name:'537-'+geo,store:{ct_pool:'1'}}),w?{realInsets:'0,21,47,47'}:{}));await b.ctx.addInitScript(CLOCK);await b.open();await b.page.evaluate(()=>window.__to(12,0,0));
    const at=async(ago,keep)=>{let r=null;try{await setDay(b,ago,7,keep);r=await three(b);}catch(e){L.note(P+ago+' days ago: '+String(e.message||e).slice(0,160));}return r;};
    const a=await at(0);L.say(open3(a)&&all(a,7)&&/^\S+ 7-day streak Today 1 of 3/u.test(a.home.card),P+'TC-HM20a DENOMINATOR his last puzzle was today: '+tell(a),a&&a.home.card);
    if(full){await setDay(b,1,7,true);const h=await b.page.evaluate(SAYS);const y=await at(1);
      L.say(open3(y)&&all(y,7)&&!!h.risk,P+'TC-HM20b it was yesterday: '+tell(y)+', and Home\'s coach line says "'+(h.risk||'nothing of a risk')+'"',h.t);}
    const c=await at(2);L.say(open3(c)&&all(c,0)&&!c.home.risk&&/^\S+ Start a streak Today 0 of 3/u.test(c.home.card),P+'TC-HM20c it was two days ago: '+tell(c)+(c&&c.home.risk?', Home says "'+c.home.risk+'"':'')+'; Home\'s card says "'+(c&&c.home.card?c.home.card.slice(0,36):'nothing')+'"',c&&{h:c.home,p:c.pz.t,c:c.coach.t});
    if(full){const d=await at(3),e=await at(40);L.say(open3(d)&&open3(e)&&all(d,0)&&all(e,0),P+'TC-HM20d three days after: '+tell(d)+'; forty days after: '+tell(e));
      let f=null;try{await setDay(b,2,7);await Z.startTraining(b);await Z.toPz(b,'g0'); /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1200);await b.home();await b.settle(400);f=await b.page.evaluate(SAYS);}catch(x){L.note(P+'by hand: '+String(x.message||x).slice(0,160));}
      L.say(!!f&&/^\S+ 1-day streak Today 1 of 3/u.test(f.card||''),P+'TC-HM20e the next puzzle, solved on the board, starts one: "'+(f&&f.card?f.card.slice(0,34):'no card')+'"');
      // open since yesterday's last minutes: yesterday's puzzle still keeps the streak; two minutes later that day is the day before yesterday
      let g=null,k=null;try{await b.page.evaluate(()=>window.__to(23,58,0));await setDay(b,1,7);g=await b.page.evaluate(SAYS);await b.page.evaluate(()=>window.__to(0,2,1));await b.tile('Puzzles');await b.settle(700);await b.home();await b.settle(500);k=await b.page.evaluate(SAYS);}catch(x){L.note(P+'over midnight: '+String(x.message||x).slice(0,160));}
      L.say(!!g&&!!k&&/7-day streak/.test(g.card||'')&&num(k).length===0&&/Start a streak/.test(k.card||''),P+'TC-HM20f two minutes to midnight the card says "'+(g&&g.card?g.card.slice(0,20):'nothing')+'", and after midnight, back on Home, "'+(k&&k.card?k.card.slice(0,20):'nothing')+'"',{g:g&&g.t,k:k&&k.t});}
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,P+'TC-HM20g zero app errors ('+bad.length+')',bad.slice(0,2));await b.close();}
},'537-an-ended-day-streak-is-not-shown');
