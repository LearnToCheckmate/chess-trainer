'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool, so the wait screen is a pooled review's; what this gate reads does not depend on which engine a
// device takes (the counts are the app's own, the two puzzles have stored answers, and the wait screen is read while the first moves are still being checked).
// gates/regress/499-one-daily-goal-on-every-screen.js - ONE DAILY GOAL: HOME, PUZZLES, THE COACH AND REVIEW'S WAIT SCREEN SAY THE SAME 1 OF 3. TC-PZ16a..j, US-R309.
//
// WHY [#557 PZ16, batch 18 B13; jobs/one-daily-goal-puzzles-and-the-coach-show-the-daily-3-2026-12-23, his question 270, answer A, Wed 23 Dec 2026: one goal]: "Take the 5 a
// day Puzzle goal off the screens. Puzzles' top card shows the day's Daily 3 in its place, from the same count Home reads, with the same number (1 of 3) and the bar a third
// full for each step done; the coach screen says the same in place of 'Solve 5 more puzzles to finish today's goal'. The day streak beside it stays and is one number
// everywhere. Nothing on any screen counts a lesson as a puzzle." The app audit's finding A1-01: after one lesson and no puzzle Home said 1 of 3 and Puzzles 1 / 5, because
// the second goal counted a finished lesson as a puzzle.
//
// WHAT IT READS: the bundle under test (CT_APP). THE COUNTS ARE FOUND BY WHAT THE SCREENS SAY, NOT FROM A LIST OF PLACES: on every screen the gate opens, SAYS() goes through
// every line with letters on it and takes each count ('1 of 3', '2 / 5') that stands in a line with today, day, goal or streak, each '4-day streak', and any line that names the
// old goal. So a second goal on a screen nobody thought of is seen as soon as the gate opens that screen. The three cards are read a second time by their own words, for their
// bar, their button and whether they are drawn whole; none of it uses a hook this job added.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-PZ16a DENOMINATOR in each state of the day Home's card, Puzzles' line and the coach's line were all read.
//  TC-PZ16b all three say the same number of 3, the right one for that state: nothing done, one lesson, two lessons (still 1), a lesson and one puzzle, two puzzles and no
//           lesson, all three, and yesterday's three on a new day (0).
//  TC-PZ16c the day streak is one number on all three (and on none where there is no streak yet).
//  TC-PZ16d the coach says what is left in words - 'Today 1 of 3: 2 puzzles or drills to go.' - and its button is for that: Solve while a puzzle is left, Learn when only the lesson is;
//           all done, it says so and has no button. At kunal761 the two buttons are pressed: Solve opens Puzzles, Learn the first lesson for a player who has started none (HM19).
//  TC-PZ16e Puzzles' bar is filled a third for each step done.
//  TC-PZ16f no line on the three names a puzzle goal, and no other count stands beside the day.
//  TC-PZ16g Puzzles' line and the coach's are drawn whole, 12 points or more, Puzzles' on one line; the coach's button is 44 tall.
//  TC-PZ16h THE DAY BY HAND at kunal761: a lesson is finished on the board (1 of 3 everywhere), then two puzzles are solved (3 of 3, all done), and the app's own two stores
//           say a lesson, two puzzles and three solves of the day. With the lesson done EVERY SCREEN IS OPENED - Discover, the openings list, Train, Puzzles, a puzzle, Free
//           play, the games list and his progress, the badges, Play's setup, the menu, the account sheet - and none shows another count for the day or names the old goal.
//  TC-PZ16i Review's wait screen says the same count on one line: 'Today 1 of 3: 2 to go'; two puzzles and no lesson, 'lesson left'; all three, 'all done'. All three wordings
//           are read at 320x568 and on his phone held sideways. [Thu 24 Dec 2026, this line's red sideways: THE APP. The card's column was the sideways board's limit, 280 at
//           812x375 with his side strips and without, and its type follows the window, 15 points: the line needed 172.7 beside Try it and had 172, so it took two lines.]
//           [RE-KEYED batch 18 LY36 (jobs/reviews-list-and-waiting-screen-use-the-width-held-sideways-2026-12-23, his pick A on question 307): SIDEWAYS THE BOARD STANDS BESIDE THE WORDS
//           now, not over them, so what the one line guarded there, the board's height, is read itself: the same board in every wording, 320 tall or more on his phone and 224 on the
//           smallest, and the line whole beside Try it on two lines at the most. Upright it is one line, as before.]
//  TC-PZ16j zero app errors.
// AND HM18 (jobs/homes-coach-line-says-what-it-opens-2026-12-23, US-R320), on the same two screens: Home's coach line named a lesson ('New to chess? Lock in the endgame basics')
// and opened the coach, where that lesson was the sixth row, and the plan of a player with no games opened on 'Import one of your games'.
//  TC-HM18a the line says 'Your coach: today's plan', whole, at a strength of 800, 1200 and 1700.
//  TC-HM18b the screen it opens has those words: its title is 'Your coach' and its first card 'Today's plan'.
//  TC-HM18c with no games the plan is a lesson, then the day, then the import: a player who has learned nothing gets his first opening, one with an opening due gets that, one
//           with nothing due a new one. At kunal761 the first row's button opens the lessons.
//  TC-HM18d a player with games that are not reviewed yet is asked to review one first, as before.
// Geometries: kunal761 (his phone) runs all of it; w568h320 (the smallest phone held sideways) the wait screen's line alone, in its longest wording; se (320x568), w812h375r (his phone sideways with his real insets) and w1280h800 run three states of the day, the coach line at one
// strength and, the phones, the wait screen. CT_G499_GEOS narrows a run (a subset is never the whole gate), CT_G499_ONLY takes the blocks day, line, hand and wait. CT_G499_SHOT
// (or CT_SHOTS)=<folder> saves the pictures: Home, Puzzles and the coach with one lesson done, and the wait screen.
// KNOW ITS LIMIT: the coach's Mastery plan (his own five lessons, 'N/5 learned this tier') is another count and shows only once he has picked lessons, which this gate does not.
// CONTROLS: gates/pairs/jobs/one-daily-goal-puzzles-and-the-coach-show-the-daily-3-2026-12-23.json and homes-coach-line-says-what-it-opens-2026-12-23.json.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=27 red=12 scope=trial:b694a49f4c9e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/homes-coach-line-says-what-it-opens-2026-12-23.json, break the-coach-line-names-a-lesson-again: the tree before: the line names a lesson by his strength and opens the coach, where that lesson is the sixth row - red: TC-HM18a, TC-HM18b; the real code (bundle d63e6f3d074d) 27 of 27 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=27 red=9 scope=trial:2b9bae463729 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/homes-coach-line-says-what-it-opens-2026-12-23.json, break the-plan-opens-on-the-import-again: a player with no games is asked for a game first, and the lesson comes last - red: TC-HM18c; the real code (bundle d63e6f3d074d) 27 of 27 in the same run
const L=require('../lib');const Z=require('../drive/puzzles');const LS=require('../drive/lesson');const R=require('../drive/review');
const GEOS=(process.env.CT_G499_GEOS||'kunal761,se,w812h375r,w1280h800,w568h320').split(',').filter(Boolean);
const WAIT_ONLY=['w568h320'];   // the smallest phone held sideways: the wait screen's line alone, in its longest wording (the column there was 224 wide)
const ONLY=(process.env.CT_G499_ONLY||'day,line,hand,wait').split(',');
const SHOT=process.env.CT_G499_SHOT||process.env.CT_SHOTS||'';
// what every screen in front says about the day, line by line
const SAYS=()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();
  const vis=e=>{const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none')return false;}return true;};
  const DAY=/\b(today|daily|goal|streak)\b|\bday\b/i,LESSON=/to master|toward master/i;const out={counts:[],old:[],streaks:[],lines:0};const seen=new Set();
  const add=(k,l,v)=>{if(!seen.has(k)){seen.add(k);l.push(v);}};
  for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|TEXTAREA)$/i.test(e.tagName))continue;if(![...e.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim())||!vis(e))continue;
    const t=norm(e.textContent);out.lines++;if(t.length>200)continue;   // a line, not a page of text
    if(/puzzle goal|daily goal|today.s goal|\b(5|five)[ -]a[ -]day\b/i.test(t))add('o'+t,out.old,t);
    const s=/(\d+)-day streak/.exec(t);if(s)add('s'+t,out.streaks,+s[1]);
    const p=e.parentElement?norm(e.parentElement.textContent):'';const line=p.length<=90?p:t;   // the line it stands in: its own words, or its short parent's
    if(!(DAY.test(t)||DAY.test(line))||LESSON.test(line))continue;
    for(const m of t.matchAll(/(\d+)\s*(?:of|\/)\s*(\d+)/g))add('c'+m[0]+'|'+line,out.counts,{line,n:+m[1],of:+m[2]});}
  return out;};
// Home's Today card, Puzzles' line under the rank and the coach's line, each by its own words (the tree before too: 'Puzzle goal ... 1 / 5', '... to finish today's goal')
const CARDS=()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r1=x=>Math.round(x*10)/10;const wide=e=>e.getBoundingClientRect().width>1;
  const whole=(e)=>{const g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect(),o=e.getBoundingClientRect(),cs=getComputedStyle(e);const ys=[];for(const c of g.getClientRects())if(c.width>0&&!ys.some(y=>Math.abs(y-c.top)<4))ys.push(c.top);
    return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),fs:parseFloat(cs.fontSize),lines:ys.length,cut:e.scrollWidth>e.clientWidth+1&&cs.display!=='inline'||(cs.overflow==='hidden'&&(q.right>o.right+0.5||q.bottom>o.bottom+0.5))};};
  const out={vw:innerWidth,vh:innerHeight,home:null,pz:null,coach:null};
  const h=[...document.querySelectorAll('button')].find(x=>/\bToday \d of \d\b/.test(norm(x.innerText))&&/streak/i.test(x.innerText||'')&&wide(x));
  if(h){const t=norm(h.innerText),n=/\bToday (\d) of (\d)\b/.exec(t),s=/(\d+)-day streak/.exec(t);out.home={t,n:+n[1],of:+n[2],streak:s?+s[1]:0};}
  const sp=[...document.querySelectorAll('span')].find(e=>/^\u{1F4C5}/u.test(norm(e.textContent))&&wide(e)&&/\d\s*(of|\/)\s*\d/.test((e.parentElement||{}).textContent||''));
  if(sp){const line=sp.parentElement,right=line.lastElementChild,bar=line.nextElementSibling,fill=bar&&bar.firstElementChild;const m=/(\d+)\s*(?:of|\/)\s*(\d+)/.exec(norm(right.textContent)),s=/(\d+)-day streak/.exec(norm(sp.textContent));
    out.pz={t:norm(sp.textContent)+' | '+norm(right.textContent),n:+m[1],of:+m[2],streak:s?+s[1]:0,says:fill?r1(parseFloat(fill.style.width)):null,bar:bar?r1(bar.getBoundingClientRect().width):0,fill:fill?r1(fill.getBoundingClientRect().width):null,L:whole(sp),R:whole(right),h:r1(line.getBoundingClientRect().height)};}
  const tp=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^Today's plan$/i.test(norm(e.textContent))&&wide(e));
  if(tp){const rows=[...tp.nextElementSibling.children].map(r=>{const bt=r.querySelector('button');const b=bt&&bt.getBoundingClientRect();return {t:norm(r.children[1].textContent),go:bt?norm(bt.textContent):null,x:b?b.left+b.width/2:0,y:b?b.top+b.height/2:0,bh:b?r1(b.height):0,bl:b?r1(b.left):null,T:whole(r.children[1])};});
    const i=rows.findIndex(r=>/\bToday \d of \d\b|today's goal/i.test(r.t));const row=i<0?null:rows[i];const m=row&&/\bToday (\d) of (\d)\b/.exec(row.t),s=row&&/(\d+)-day streak/.exec(row.t);
    out.coach={rows:rows.map(r=>r.t+(r.go?' ['+r.go+']':'')),row,n:m?+m[1]:null,of:m?+m[2]:null,streak:s?+s[1]:0};}
  return out;};
const at=(b,f)=>b.page.evaluate(f);
// a button whose words begin like this, pressed at its middle
// (fl: the pattern's flags. 'iu' where the words are drawn in capitals by their style: a browser reads a button as it is drawn)
/* RE-KEYED batch 18 (LS27): the coach is one tap away on every Home, and where it has no room for his line (320x568) the tap is a button with his picture in the foot row, named with the line's words */
const press=async(b,src,wait,fl)=>{const h=await b.page.evaluate(([src,fl,door])=>{const re=new RegExp(src,fl||'u');const el=[...document.querySelectorAll('button')].filter(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1)[0]||(door?[...document.querySelectorAll('[data-ct="home-coach-door"]')].filter(x=>x.getBoundingClientRect().width>1)[0]:null);if(!el)return null;el.scrollIntoView({block:'nearest'});const q=el.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},[src,fl,src===COACH]);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(wait||900);return true;};
// the Home button a finger meets on the screen in front
const goHome=async(b)=>{const h=await b.page.evaluate(()=>{for(const x of document.querySelectorAll('button[aria-label="Home"]')){const q=x.getBoundingClientRect();if(q.width<2)continue;const e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);if(e&&(e===x||x.contains(e)))return {x:q.left+q.width/2,y:q.top+q.height/2};}return null;});if(h){await b.page.mouse.click(h.x,h.y);await b.settle(600);}await b.home();return !!h;};
const COACH='^\\u{1F393} ';
// the day as the stores hold it: s = {l lessons, p puzzles, count, streak, ago days} or {} for a player who has done nothing yet
const setDay=async(b,s)=>{await b.page.evaluate((s)=>{const D=(k)=>{const d=new Date();d.setDate(d.getDate()-k);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
    if(s.count==null){localStorage.removeItem('ct_daily');localStorage.removeItem('ct_daily3');}else{localStorage.setItem('ct_daily',JSON.stringify({date:D(s.ago||0),count:s.count,streak:s.streak}));localStorage.setItem('ct_daily3',JSON.stringify({date:D(s.ago||0),lesson:s.l,puz:s.p}));}
    localStorage.setItem('ct_coachfree','0');localStorage.setItem('ct_streak_dismiss',D(0));   /* the coach's looks are free, and his line is not the streak warning */},s);await b.open();};
const STATES={none:{k:'nothing done yet',l:0,p:0,streak:0},one:{k:'one lesson and no puzzle',l:1,p:0,count:1,streak:4},two:{k:'two lessons and no puzzle',l:1,p:0,count:2,streak:4},half:{k:'a lesson and one puzzle',l:1,p:1,count:2,streak:4},
  pz:{k:'two puzzles and no lesson',l:0,p:2,count:2,streak:4},all:{k:'a lesson and two puzzles',l:1,p:2,count:3,streak:4},old:{k:'yesterday\'s three, on a new day',l:0,p:0,count:5,streak:4,ago:1,was:{l:1,p:2}}};
const RUN={kunal761:['none','two','half','pz','old'],se:['one','old','all'],w812h375r:['one','old','all'],w1280h800:['one','pz','all']};
// the three screens, one after the other, from Home
async function three(b,shot){const r={says:[]};await b.home();if(shot)await b.page.screenshot({path:shot+'-home.png'}).catch(()=>{});r.a=await at(b,CARDS);r.says.push(['Home',await at(b,SAYS)]);
  await b.tile('Puzzles');await b.settle(700);r.b=await at(b,CARDS);r.says.push(['Puzzles',await at(b,SAYS)]);if(shot)await b.page.screenshot({path:shot+'-puzzles.png'}).catch(()=>{});
  await b.home();await b.settle(300);r.open=await press(b,COACH,900);r.c=await at(b,CARDS);r.says.push(['the coach',await at(b,SAYS)]);if(shot)await b.page.screenshot({path:shot+'-coach.png'}).catch(()=>{});return r;}
const leftOf=(l,p)=>[l?'':'a lesson',p>=2?'':p===1?'a puzzle or drill':'2 puzzles or drills'].filter(Boolean).join(' and ');   // RE-KEYED batch 18 HM24 (question 323): a drill is one of the day's two puzzles too
function judge(P,r,l,p,streak,vw){const n=(l?1:0)+Math.min(2,p),H=r.a.home,Q=r.b.pz,C=r.c.coach,row=C&&C.row;
  L.say(!!H&&!!Q&&!!row,P+'TC-PZ16a DENOMINATOR the three were read: Home "'+(H?H.t.slice(0,60):'no card')+'", Puzzles "'+(Q?Q.t:'no line')+'", the coach "'+(row?row.t:'no line: '+(C?C.rows.join(' / '):'not open'))+'"',{open:r.open});
  L.say(!!H&&!!Q&&!!C&&[H,Q,C].every(x=>x.n===n&&x.of===3),P+'TC-PZ16b one number on all three, '+n+' of 3: Home '+(H?H.n+' of '+H.of:'none')+', Puzzles '+(Q?Q.n+' of '+Q.of:'none')+', the coach '+(C&&C.n!=null?C.n+' of '+C.of:'none'));
  L.say(!!H&&!!Q&&!!C&&[H,Q,C].every(x=>x.streak===streak),P+'TC-PZ16c one day streak on all three, '+(streak||'none yet')+': Home '+(H&&H.streak)+', Puzzles '+(Q&&Q.streak)+', the coach '+(C&&C.streak));
  const want='Today '+n+' of 3: '+(n===3?'all done':leftOf(l,p)+' to go')+'.'+(streak?' '+streak+'-day streak.':''),go=n===3?null:p>=2?'Learn':'Solve';
  L.say(!!row&&row.t===want&&row.go===go,P+'TC-PZ16d the coach says "'+(row?row.t:'nothing')+'"'+(row&&row.go?' with '+row.go:' and no button'),{want,go});
  L.say(!!Q&&Q.bar>1&&Math.abs(Q.says-n*100/3)<=1&&Math.abs(Q.fill/Q.bar-n/3)<=0.02,P+'TC-PZ16e Puzzles\' bar is '+(Q?Math.round(Q.fill/Q.bar*100):'?')+' percent full for '+n+' of 3',Q&&{says:Q.says,bar:Q.bar,fill:Q.fill});
  const bad=quiet(r.says,n);L.say(bad.length===0,P+'TC-PZ16f no puzzle goal is named and no other count stands beside the day'+(bad.length?': '+bad.join('; '):''),bad);
  const inX=(x)=>!!x&&x.l>=-0.5&&x.r<=vw+0.5&&x.fs>=12-0.01&&!x.cut;
  L.say(!!Q&&!!row&&inX(Q.L)&&inX(Q.R)&&Q.L.lines===1&&Q.R.lines===1&&Q.L.r<=Q.R.l+0.5&&inX(row.T)&&(!row.go||(row.bh>=44-0.5&&row.T.r<=row.bl+0.5)),P+'TC-PZ16g both lines are drawn whole: Puzzles\' '+(Q?Q.L.lines+' line of '+Q.L.fs+' points, '+Q.h+' tall':'none')+'; the coach\'s '+(row?row.T.lines+' lines of '+row.T.fs+' points'+(row.go?', its button '+row.bh+' tall':''):'none'),{pz:Q&&{L:Q.L,R:Q.R},coach:row&&{T:row.T,bl:row.bl}});}
// on these screens: what names the old goal, and what counts the day another way
const quiet=(says,n)=>{const bad=[];for(const [w,s] of says){for(const t of s.old)bad.push(w+' says "'+t+'"');for(const c of s.counts)if(!(c.n===n&&c.of===3))bad.push(w+' counts '+c.n+' of '+c.of+' in "'+c.line+'"');}return bad;};
// Review's wait screen: the line beside Try it
const WAIT=()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const tr=[...document.querySelectorAll('button')].find(x=>norm(x.textContent)==='Try it'&&x.getBoundingClientRect().width>1);if(!tr)return null;const box=tr.parentElement.firstElementChild,e=box.firstElementChild,u=box.children[1];
  const f=(x)=>{const g=document.createRange();g.selectNodeContents(x);const q=g.getBoundingClientRect(),o=x.getBoundingClientRect();const ys=[];for(const c of g.getClientRects())if(c.width>0&&!ys.some(y=>Math.abs(y-c.top)<4))ys.push(c.top);return {t:norm(x.textContent),lines:ys.length,fs:parseFloat(getComputedStyle(x).fontSize),over:Math.round((q.right-o.right)*10)/10,r:q.right,btn:tr.getBoundingClientRect().left,h:Math.round(o.height*10)/10};};
  const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect().width).sort((x,y)=>y-x)[0]||0;return {title:f(e),sub:u?f(u):null,tryH:Math.round(tr.getBoundingClientRect().height*10)/10,board:Math.round(bd*10)/10};};
L.run(async()=>{
  for(const geo of GEOS){const r=/r$/.test(geo)&&geo!=='w1280h800',P0=geo+' ';const open=async(name)=>{const b=await L.launch(Object.assign(L.geoOpts({geo:r?geo.slice(0,-1):geo,name:'499-'+name+'-'+geo,store:{ct_pool:'1'}}),SHOT?{dpr:2}:{},r?{realInsets:'0,21,47,47'}:{}));await b.open();return b;};
    const errs=(b,w)=>{const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,P0+'TC-PZ16j '+w+': zero app errors ('+bad.length+')',bad.slice(0,2));};
    // ── the states of the day, each from the stores the app itself writes ──
    if(ONLY.includes('day')&&!WAIT_ONLY.includes(geo)){const b=await open('day');
      for(const k of (RUN[geo]||['one','all'])){const s=STATES[k];await setDay(b,s.was?{...s,l:s.was.l,p:s.was.p}:s);let d=null;try{d=await three(b,SHOT&&k==='one'?SHOT+'/499-'+geo:'');}catch(e){L.note(P0+s.k+': '+String(e.message||e).slice(0,160));}
        if(!d){L.say(false,P0+s.k+': TC-PZ16a DENOMINATOR the three were read');continue;}judge(P0+s.k+': ',d,s.l,s.p,s.streak,d.a.vw);
        if(geo==='kunal761'&&(k==='half'||k==='pz')){const go=k==='pz'?'Learn':'Solve';const q=d.c.coach&&d.c.coach.row;let there=null;if(q&&q.go===go){await b.page.mouse.click(q.x,q.y);await b.settle(1000);there=await at(b,()=>({coach:/today's plan/i.test(document.body.innerText||''),pz:/\d+ of \d+ ranks reached/.test(document.body.innerText||''),learn:/What do you want to learn\?/.test(document.body.innerText||''),first:(/\bItalian Game\b/.test(document.body.innerText||'')&&/\bWatch the moves\b/.test(document.body.innerText||''))||/\bLesson 1 of 10\b[\s\S]*\bFirst steps\b/.test(document.body.innerText||'')/* LS31: the first lesson of a brand new player is the first of First steps */}));}
          L.say(!!there&&!there.coach&&(go==='Solve'?there.pz&&!there.learn&&!there.first:there.first&&!there.learn&&!there.pz),P0+s.k+': TC-PZ16d '+go+' opens '+(there?(there.pz?'Puzzles':there.first?'his first lesson':there.learn?'Discover':'another screen'):'nothing, it is not there'),there);}}
      errs(b,'the states of the day');await b.close();}
    // ── HM18: the coach line's words, the screen it opens and the order of a plan with no games ──
    if(ONLY.includes('line')&&!WAIT_ONLY.includes(geo)){const b=await open('line');
      const COLINE=()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const e=[...document.querySelectorAll('button')].find(x=>/^\u{1F393} /u.test(norm(x.innerText))&&x.getBoundingClientRect().width>1);if(!e){const d=[...document.querySelectorAll('[data-ct="home-coach-door"]')].find(x=>x.getBoundingClientRect().width>1);if(!d)return null;const q=d.getBoundingClientRect(),n=(d.getAttribute('aria-label')||'').replace(/ \(Pro\)$/,'');return {door:true,words:n,all:n+' open',fs:12,whole:q.left>=0&&q.right<=innerWidth+0.5&&q.bottom<=innerHeight+0.5&&q.height>=36};}const m=e.children[1],c=getComputedStyle(m);const g=document.createRange();g.selectNodeContents(m);const q=g.getBoundingClientRect(),o=e.getBoundingClientRect();
        return {words:norm(m.textContent),all:norm(e.innerText),fs:parseFloat(c.fontSize),whole:m.scrollWidth<=m.clientWidth+1&&m.scrollHeight<=m.clientHeight+1&&q.right<=o.right+0.5&&q.bottom<=o.bottom+0.5};};
      const set=async(o)=>{await b.page.evaluate((o)=>{for(const k of ['ct_daily','ct_daily3','ct_train','ct_gamestats'])localStorage.removeItem(k);localStorage.setItem('ct_coachfree','0');for(const k in o)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));},o);await b.open();await b.home();};
      const plan=async()=>{const l=await at(b,COLINE);const o=await press(b,COACH,900);const c=await at(b,CARDS);const t=await at(b,()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const hit=e=>{const q=e.getBoundingClientRect();if(q.width<1)return false;const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h)||h.contains(e));};
          const leaf=re=>[...document.querySelectorAll('div,span')].filter(e=>e.children.length===0&&re.test(norm(e.textContent))&&hit(e)).map(e=>norm(e.textContent))[0]||'';return {title:leaf(/^Your coach$/),card:leaf(/^Today's plan$/i)};});return {l,o,rows:c.coach?c.coach.rows:[],row:c.coach,...t};};
      const LESSON=/^Learn your first opening, move by move\. \[Learn\]$/,DAY=/^Today \d of 3: .* \[Solve\]$/,GAME=/^Add one of your games so I can show you where it turned\. \[Review\]$/;const say3=(r)=>r?r.rows.map((x,i)=>(i+1)+' '+x).join('; '):'not read';
      for(const elo of (geo==='kunal761'?[800,1200,1700]:[1200])){let x=null;try{await set({ct_elo:String(elo)});x=await plan();}catch(e){L.note(P0+'strength '+elo+': '+String(e.message||e).slice(0,160));}
        const w=x&&x.l;L.say(!!w&&w.words==="Your coach: today's plan"&&w.whole&&w.fs>=12&&/open$/.test(w.all),P0+'at a strength of '+elo+': TC-HM18a the coach '+(w&&w.door?'has a button in the foot row, whose name':'line')+' says "'+(w?w.words:'nothing')+'", whole, '+(w?w.fs+' points':''),w);
        L.say(!!x&&!!w&&x.o&&(x.title+': '+x.card).toLowerCase()===w.words.toLowerCase(),P0+'at a strength of '+elo+': TC-HM18b and the screen it opens is titled "'+(x?x.title:'')+'", its first card "'+(x?x.card:'')+'"',x&&{o:x.o});
        L.say(!!x&&x.rows.length===3&&LESSON.test(x.rows[0])&&DAY.test(x.rows[1])&&GAME.test(x.rows[2]),P0+'at a strength of '+elo+': TC-HM18c with no games the plan is a lesson, the day, a game: '+say3(x),x&&x.rows);}
      if(geo==='kunal761'){let g=null,d=null,n=null,t=null;const DAYMS=864e5,now=Date.now();
        try{await set({ct_elo:'1200'});g=await plan();const f=await b.page.evaluate(()=>{const c=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^Today's plan$/i.test((e.textContent||'').trim())&&e.getBoundingClientRect().width>1);const e=c&&c.nextElementSibling.children[0].querySelector('button');if(!e)return null;const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};});
          if(f){await b.page.mouse.click(f.x,f.y);await b.settle(1000);t=await at(b,()=>/What you have learned so far/i.test(document.body.innerText||'')&&!/Today's plan/i.test(document.body.innerText||''));}
          await set({ct_elo:'1200',ct_train:{'Italian Game':{learned:true,reps:2,last:now-9*DAYMS,due:now-DAYMS}}});d=await plan();
          await set({ct_elo:'1200',ct_train:{'Italian Game':{learned:true,reps:2,last:now,due:now+9*DAYMS}}});n=await plan();}catch(e){L.note(P0+'plans: '+String(e.message||e).slice(0,160));}
        L.say(t===true,P0+'TC-HM18c and its first button opens the lessons',{t});
        L.say(!!d&&/^Practice 1 opening you learned before\. \[Train\]$/.test(d.rows[0]||'')&&DAY.test(d.rows[1]||'')&&GAME.test(d.rows[2]||''),P0+'TC-HM18c no games and an opening due: '+say3(d),d&&d.rows);
        L.say(!!n&&/^Explore a new opening over in Discover\. \[Discover\]$/.test(n.rows[0]||'')&&DAY.test(n.rows[1]||'')&&GAME.test(n.rows[2]||''),P0+'TC-HM18c no games and nothing due: '+say3(n),n&&n.rows);
        let h=null;try{await set({ct_elo:'1200',ct_gamestats:{'cc:1791000000:me:you':{bril:0,great:0,inacc:1,mist:1,blun:1,src:'est'}}});h=await plan();}catch(e){L.note(P0+'games: '+String(e.message||e).slice(0,160));}
        L.say(!!h&&/^Review one of your games in full so I can show you where it turned\. \[Review\]$/.test(h.rows[0]||'')&&DAY.test(h.rows[1]||'')&&LESSON.test(h.rows[2]||''),P0+'TC-HM18d with games, none reviewed yet, the plan is as it was: '+say3(h),h&&h.rows);}
      errs(b,'the coach line');await b.close();}
    // ── the day by hand ──
    if(ONLY.includes('hand')&&geo==='kunal761'){const b=await open('hand');let ok=true;
      try{await LS.states['practice-complete'](b);await b.settle(600);}catch(e){ok=false;L.note(P0+'the lesson: '+String(e.message||e).slice(0,160));}
      const st=()=>b.page.evaluate(()=>{const J=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};const a=J('ct_daily')||{},c=J('ct_daily3')||{};return {l:c.lesson,p:c.puz,count:a.count,streak:a.streak,same:a.date===c.date};});
      const s1=await st();let d=null;if(ok){try{await b.home();d=await three(b);}catch(e){L.note(P0+'after the lesson: '+String(e.message||e).slice(0,160));}}
      L.say(ok&&s1.l===1&&!s1.p&&s1.streak===1,P0+'TC-PZ16h DENOMINATOR a lesson was finished on the board and the app counted it: '+JSON.stringify(s1),s1);
      if(d)judge(P0+'by hand, after the lesson: ',d,1,0,1,d.a.vw);else L.say(false,P0+'by hand, after the lesson: TC-PZ16a DENOMINATOR the three were read');
      // every screen there is, with that lesson done
      const seen=[],missed=[];const go=async(name,how,mark)=>{try{await how();await b.settle(400);const t=await at(b,()=>document.body.innerText||'');if(!mark.test(t))throw new Error('its words are not there');seen.push([name,await at(b,SAYS)]);}catch(e){missed.push(name+' ('+String(e.message||e).split('\n')[0].slice(0,90)+')');}};
      const esc=async()=>{await b.page.keyboard.press('Escape');await b.settle(400);};
      if(d)await go('Train',async()=>{if(!(await press(b,'^Train your openings' /* RE-KEYED batch 18 HM28: the bullseye before the goal is gone, the words stay */,900)))throw new Error('no row on the coach');},/What you have learned so far/i);
      await go('Discover',async()=>{await b.home();await b.tile('Discover');},/What do you want to learn\?/);
      await go('the openings list',async()=>{await b.tapText(/^Openings$/,{wait:600});},/King.s Pawn|As White/);
      await go('Puzzles',async()=>{await b.home();await b.tile('Puzzles');},/\d+ of \d+ ranks reached/);
      await go('Free play',async()=>{await Z.tapBtn(b,Z.FREE,900);},/Puzzle \d+ of \d+|\d+ ?(of|\/) ?890/);
      await go('the games list',async()=>{await b.home();await b.tile('Review');},/Analyze [Gg]ame|games/i);
      await go('Play\'s setup',async()=>{await b.home();await b.tile('Play');},/Pass & Play/);
      await go('the menu',async()=>{await b.home();await b.tapCt('home-menu',600);},/Look and feel/);
      await esc();
      await go('the account sheet',async()=>{await b.home();const q=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^(Account|Sign in)$/.test(x.getAttribute('title')||''));if(!e)return null;const z=e.getBoundingClientRect();return {x:z.left+z.width/2,y:z.top+z.height/2};});if(!q)throw new Error('no account button');await b.page.mouse.click(q.x,q.y);await b.settle(500);},/Sign in with Google|Continue with Google/);
      await esc();
      // two puzzles, solved on the board
      let solved=0;try{await b.open();await Z.startTraining(b);await Z.toPz(b,'g0'); /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */await go('a puzzle',async()=>{},/Puzzle \d+ of \d+|\d+ of 115/);
        await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1400);solved++;
        await Z.tapAria(b,'Next puzzle',900);await b.move('c8','c1',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('c1','d1',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1400);solved++;}catch(e){L.note(P0+'the puzzles: '+String(e.message||e).slice(0,160));}
      const s2=await st();
      /* THE ROW IS FOUND WHATEVER ITS CASE [Thu 24 Dec, this line's red in its first browser run]: its first words are drawn in capitals by their style (YOUR PROGRESS), and a browser
         reads a button as it is drawn; the no-browser tool reads the words as they are written, so the step passed there. Not found, the step says so by name. */
      await go('his progress',async()=>{await b.home();await b.tile('Review');if(!(await press(b,'^(Your progress|Progress)\\b',600,'iu')))throw new Error('no progress row on the games list');},/Best streak/);
      await go('the badges',async()=>{const q=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('span')].find(x=>x.children.length===0&&/^Achievements$/.test((x.textContent||'').trim())&&x.getBoundingClientRect().width>1);if(!e)return null;e.scrollIntoView({block:'center'});/* RE-KEYED batch 18 HM25: the row stands at the foot of the page Your week, which that line opens now */const z=e.getBoundingClientRect();return {x:z.left+z.width/2,y:z.top+z.height/2};});if(!q)throw new Error('no Achievements row');await b.page.mouse.click(q.x,q.y);await b.settle(600);},/\d+ of \d+ unlocked/);
      const n0=seen.filter(x=>!/^(his progress|the badges)$/.test(x[0])),n1=seen.filter(x=>/^(his progress|the badges)$/.test(x[0]));
      L.say(missed.length===0&&seen.length>=12&&seen.every(x=>x[1].lines>3),P0+'TC-PZ16h DENOMINATOR every screen was opened: '+seen.map(x=>x[0]).join(', ')+(missed.length?'; NOT '+missed.join(', '):''),missed);
      const bad=quiet(n0,1).concat(quiet(n1,3));L.say(seen.length>=12&&bad.length===0,P0+'TC-PZ16h none of them names a puzzle goal or counts the day another way'+(bad.length?': '+bad.join('; '):''),bad);
      L.say(solved===2&&s2.l===1&&s2.p===2&&s2.count===3&&s2.streak===1&&s2.same,P0+'TC-PZ16h two puzzles solved on the board, and the app counted them: '+JSON.stringify(s2),{solved,s2});
      let e3=null;try{await b.page.evaluate(()=>localStorage.setItem('ct_coachfree','0'));await b.open();e3=await three(b);}catch(e){L.note(P0+'after the puzzles: '+String(e.message||e).slice(0,160));}
      if(e3)judge(P0+'by hand, after two puzzles: ',e3,1,2,1,e3.a.vw);else L.say(false,P0+'by hand, after two puzzles: TC-PZ16a DENOMINATOR the three were read');
      errs(b,'the day by hand');await b.close();}
    // ── Review's wait screen ──
    const turned=/^w(812h375|568h320)/.test(geo);let brd=null;
    if(ONLY.includes('wait')&&geo!=='w1280h800')for(const k of (geo==='kunal761'?['one']:WAIT_ONLY.includes(geo)?['pz']:['one','pz','all'])){   /* the longest wording, 'lesson left', sideways too: the room beside Try it is smallest there */const s=STATES[k];const b=await open('wait-'+k);let w=null,says=null;
      try{await setDay(b,s);await b.tile('Review');await b.settle(500);await b.page.locator('textarea').first().fill(R.PGN_OPERA);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:100});const t0=Date.now();while(Date.now()-t0<15000&&!(w=await at(b,WAIT)))await b.page.waitForTimeout(120);says=await at(b,SAYS);
        if(SHOT&&k==='one'&&w)await b.page.screenshot({path:SHOT+'/499-'+geo+'-wait.png'}).catch(()=>{});}catch(e){L.note(P0+s.k+', the wait screen: '+String(e.message||e).slice(0,160));}
      const n=s.l+Math.min(2,s.p),want='Today '+n+' of 3: '+(n===3?'all done':s.p>=2?'lesson left':(3-n)+' to go'),T=w&&w.title;const bad=says?quiet([['the wait screen',says]],n):['it was not read'];
      L.say(!!T&&T.t===want&&!!says&&says.counts.length>=1&&bad.length===0,P0+s.k+': TC-PZ16i the wait screen says "'+(T?T.t:'nothing')+'"'+(bad.length?' - '+bad.join('; '):''),{want,bad,counts:says&&says.counts});
      const held=!turned||(!!w&&w.board>=(geo==='w568h320'?224:320)&&(brd===null||Math.abs(w.board-brd)<=0.5));if(w)brd=w.board;
      L.say(!!T&&(turned?T.lines<=2:T.lines===1)&&held&&T.fs>=12&&T.over<=0.5&&T.r<=T.btn+0.5&&w.tryH>=44-0.5,P0+s.k+': TC-PZ16i '+(turned?'whole, beside Try it, the board beside them one size: ':'on one line, whole, beside Try it: ')+(T?T.lines+' line(s) of '+T.fs+' points, '+T.h+' tall; the board '+(turned?'':'above it ')+'is '+w.board:'none'),w);
      errs(b,'the wait screen');await b.close();}
  }
},'499-one-daily-goal-on-every-screen');
