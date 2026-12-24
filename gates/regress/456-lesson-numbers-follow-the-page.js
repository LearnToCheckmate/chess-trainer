'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/456-lesson-numbers-follow-the-page.js - 'LESSON N OF M', PREVIOUS, NEXT AND THE COUNT BOX'S LIST RUN IN THE ORDER THE LESSON PAGE
// SHOWS ITS LESSONS, SECTION BY SECTION FROM THE TOP, AND A FINISHED LESSON STAYS FINISHED. TC-LS16a..j.
//
// WHY [#557 batch 18 B5; jobs/lesson-numbers-follow-the-page-2026-12-23, his question 260, pick A; the app audit's finding A5-03]. The Openings
// and Gambits pages sort their lessons into sections (White's and Black's, by the first move, the best known first); the number, Previous, Next,
// the count box's list and the finish card's Next counted along the library, the order the lessons were added in. Sicilian Defense, the 38th row
// of the Openings page, read 'Lesson 5 of 92'; Next from the Vienna Game went to it, a Black defence in another section, while the row under the
// Vienna Game is the Four Knights Game; Albin Counter-Gambit: Lasker Trap, row 51 of the Gambits page, read 'Lesson 9 of 53'. Measured outside
// the browser over lessons.js: 87 of the 92 openings and 52 of the 53 gambits carried a number that was not their row's; Endgames had none wrong.
// Now one function beside the library (libGroups, chess.jsx) gives the page its sections and everything that numbers or steps its order.
//
// WHAT IS COMPARED WITH WHAT: the rows the page PAINTS, read down the screen with every section open, against the words and the buttons of the
// lesson screen. Neither side is asked for a library index. The page and the numbers do read one function, so a change to the page's own order
// moves both and stays green here, which is what he asked for; what this gate pins of the order itself is his own example, by name.
//
// HOW, AND WHERE. ct_learnprog is seeded with four lessons whose number moves (one with ten days, a star) and one endgame.
//   375x761+51,31 (his phone), each of Openings, Gambits and Endgames - every page that numbers its lessons by this function; the Tactics and
//   Strategy pages are lists with no section, numbered by their own rows, and are not read here:
//  TC-LS16a DENOMINATOR  the page draws as many rows as its count badge says, every name once, one under the other
//  TC-LS16b  every lesson, opened, reads the number of ITS OWN ROW ('Lesson N of M', painted and spoken): all of them, on the two walks below
//  TC-LS16c  Next from the first row walks the page's rows in order to the last, the button naming the row below each time, off at the last
//  TC-LS16d  Previous walks them back up, naming the row above, off at the first
//  TC-LS16e  the count box's list holds the page's rows in the page's order, numbered 1 to M, the lesson on the board marked at its own number
//  TC-LS16f  finished lessons stay finished: after the walks the page's rows and the marks on them are what they were, on the seeded lessons only
//   and on his phone once, through real taps:
//  TC-LS16g  his example: Sicilian Defense's row opens 'Lesson 38 of 92' (the literal is read while the page has 92 rows), Next is the row under
//            it, Previous the row above; and in Gambits, Albin Counter-Gambit: Lasker Trap opens at its own row's number
//  TC-LS16h  the other doors: Home's Today card (Continue, which keeps a library index) and the coach's pick name a lesson, with no number on the
//            card, and open it at its row's number
//  TC-LS16i  the Vienna Game played to Complete!: the finish card's Next lesson and the icon row's name the Four Knights Game, a tap opens it, the
//            More sheet names its two neighbours on the page; and the day is kept under the Vienna Game: its row is ticked, no other row's mark moves
//   812x375+0,21,47,47 (his phone on its side, with the real insets), 320x568 (where the count row is in the More sheet) and 1280x800 (a laptop):
//  TC-LS16j  Sicilian Defense's number, its list and its Previous and Next, as each screen draws them. At 320x568 the lesson is opened from Home's
//            Continue with ct_lastlesson seeded as an older build left it (a library index): it still opens the same lesson
//
// WAITS: a lesson has opened when its name on the screen has changed (at most 4 s); no fixed wait is read as a state.
// NOT COVERED: that the page's own order is the best one (it is unchanged by this job); the Tactics and Strategy lists.
// CELLS: CT_G456_CELLS=phone,side,small,laptop picks cells (all by default). CT_G456_GROUPS=Openings,Gambits,Endgames picks the phone's walks.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=44 red=24 scope=trial:f3e440fd3bd1 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/lesson-numbers-follow-the-page-2026-12-23.json, break numbers-along-the-library: libOrder gives the lessons in the order the library holds them, as the numbers, the steps and the list all counted before this job: Sicilian Defense reads Lesson 5 of 92 on row 38 again - red: TC-LS16b, TC-LS16c, TC-LS16d, TC-LS16e, TC-LS16g, TC-LS16h, TC-LS16i, TC-LS16j; the real code (bundle 47cc28e03a30) 44 of 44 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=44 red=14 scope=trial:c59859803440 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/lesson-numbers-follow-the-page-2026-12-23.json, break next-along-the-library: libStep alone walks the library: the numbers and the list are right, and Previous, Next and the finish card's Next lead to another lesson than the row beside this one - red: TC-LS16c, TC-LS16d, TC-LS16g, TC-LS16i, TC-LS16j; the real code (bundle 47cc28e03a30) 44 of 44 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=44 red=5 scope=trial:98aeea7b5bb5 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/lesson-numbers-follow-the-page-2026-12-23.json, break list-along-the-library: the count box's list alone counts along the library: row 5 of the list is Sicilian Defense where row 5 of the page is the Four Knights Game - red: TC-LS16e, TC-LS16j; the real code (bundle 47cc28e03a30) 44 of 44 in the same run
const fs=require('fs'),path=require('path'),vm=require('vm');
const L=require('../lib');const D=require('../drive/lesson');
const CELLS=(process.env.CT_G456_CELLS||'phone,side,small,laptop').split(',').map(s=>s.trim()).filter(Boolean);
const GROUPS=(process.env.CT_G456_GROUPS||'Openings,Gambits,Endgames').split(',').map(s=>s.trim()).filter(Boolean);
const LABEL={Openings:'Openings',Gambits:'Gambits & Traps',Endgames:'Endgames'};   // the words under the count
const HIS='Sicilian Defense',HIS_ROW='Lesson 38 of 92';                              // his question 260's own example
const DAYS=(n)=>Array.from({length:n},(_,i)=>'2026-11-'+String(i+1).padStart(2,'0'));
const SEED={'Sicilian Defense':10,"King's Gambit":2,'Albin Counter-Gambit: Lasker Trap':1,'Four Knights Game':3,'Back-Rank Mate':1};
const MARK=(n)=>n>=10?'\u2605':'\u2713 '+n+'/10';
const PROG=()=>JSON.stringify(Object.fromEntries(Object.entries(SEED).map(([k,n])=>[k,{learned:true,days:DAYS(n)}])));
// the library's own order, for one seed only (ct_lastlesson is an index into it): the names, from the file the page loads
const LIBN=(()=>{const w={};vm.runInContext(fs.readFileSync(path.join(__dirname,'..','..','lessons.js'),'utf8'),vm.createContext({window:w,console}));const C=w.CTLESSONS;return [...C.OPENINGS,...C.ENDGAMES,...C.MORE].map(o=>o.name);})();
const store=(x)=>({ct_pool:'3',ct_learnprog:PROG(),ct_elo:'1200' /* the coach's pick is an opening at this level, so its number is one that moved */,...x});
// THIS GATE'S CHECKS GO THROUGH `say`, ITS OWN NAME FOR L.say [batch 18, QA49]: gates/control-audit.js counts `L.say(` lines, and with none in the file no control record of this gate could be read.
// CONTROL-ASSERT-CALL: say
const say=L.say;const short=(e)=>String(e&&e.message||e).slice(0,200);

const click=(b,sel)=>b.page.locator(sel).first().click({timeout:6000});   // a real press, once the button is on the screen and nothing is over it
// ── readers ──
// the page: its rows down the screen, each with the mark it carries, the badge's count and the sections' counts
const page=(b)=>b.page.evaluate(()=>{
  const rows=[...document.querySelectorAll('button')].filter(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&x.getBoundingClientRect().width>200).map(x=>{const nm=x.querySelector('span[style*="block"]');const tn=nm&&[...nm.childNodes].find(n=>n.nodeType===3);const mk=nm&&nm.querySelector('span');
    return {name:(tn?tn.data:(nm?nm.innerText:'')).trim(),mark:mk?(mk.innerText||'').trim():'',y:Math.round(x.getBoundingClientRect().top)};});
  const bg=document.querySelector('[data-ct="lib-group-n"]');
  return {rows,badge:bg?parseInt(bg.innerText):null,secs:[...document.querySelectorAll('[data-ct="lib-sec-n"]')].map(e=>+e.innerText)};});
// the lesson on the board: its name, the count as painted and as spoken, and what Previous and Next say (wherever this screen draws them)
// (put on every page load as window.__g456: the page's script policy has no 'unsafe-eval', so the reader is a function there and never a string)
const READ=()=>{window.__g456=()=>{const vis=s=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>x.getBoundingClientRect().height>0)||null;const t=e=>e?(e.innerText||'').replace(/\s+/g,' ').trim():'';
  const p=vis('lesson-prev-lesson'),n=vis('lesson-next-lesson'),c=vis('lesson-count');const nm=vis('lesson-name');
  return {name:t(nm),cnt:t(vis('lesson-count-txt')).replace(/\s*\u25be$/,''),lab:c?c.getAttribute('aria-label')||'':'',pv:p?p.getAttribute('aria-label')||'':'',pvOff:p?p.disabled:null,nx:n?n.getAttribute('aria-label')||'':'',nxOff:n?n.disabled:null};};};
const open456=async(o)=>{const b=await L.launch(o);await b.page.addInitScript(READ);await b.open();return b;};
const read=(b)=>b.page.evaluate(()=>window.__g456());
// press Next (dir 1) or Previous (dir -1) until it is off, reading the lesson at each step. In the page, so the walk of a whole group takes seconds
const walk=(b,dir)=>b.page.evaluate(async(dir)=>{const rd=window.__g456;const fr=()=>new Promise(r=>requestAnimationFrame(r));const out=[rd()];
  for(let i=0;i<400;i++){const k=[...document.querySelectorAll('[data-ct="'+(dir>0?'lesson-next-lesson':'lesson-prev-lesson')+'"]')].find(x=>x.getBoundingClientRect().height>0);if(!k||k.disabled)break;
    const a=out[out.length-1].name;k.click();const t0=performance.now();while(rd().name===a&&performance.now()-t0<4000)await fr();await fr();await fr();const s=rd();out.push(s.name===a?{...s,stuck:true}:s);if(s.name===a)break;}
  return out;},dir);
const list=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="lesson-pick-row"]')].map(e=>{const s=[...e.querySelectorAll('span')];return {n:((s[0]||{}).innerText||'').trim(),name:((s[1]||{}).innerText||'').trim(),lab:e.getAttribute('aria-label')||'',on:e.getAttribute('data-on')==='1'};}));
const gotIt=async(b)=>{if(await D.hasBtn(b,/^Watch the moves/))await D.tapBtn(b,/^Watch the moves/,200);};
// a real press of a button by its hook; then the lesson that opened, its card put away
async function press(b,ct){const was=(await read(b)).name;await click(b,'[data-ct="'+ct+'"]');
  await b.page.waitForFunction((was)=>{const n=window.__g456().name;return n&&n!==was;},was,{timeout:4000}).catch(()=>{});await b.settle(150);await gotIt(b);return read(b);}
async function backToPage(b){await click(b,'[data-ct="lesson-close"]');await b.settle(400);await D.openSections(b);await b.settle(150);return page(b);}

// ── what a reading should be, from the page's rows ──
const num=(s)=>{const m=/^(?:Lesson )?(\d+) of (\d+)$/.exec(s||'');return m?[+m[1],+m[2]]:null;};
const numOk=(s,names,g)=>{const k=names.indexOf(s.name)+1,m=num(s.cnt);return k>0&&!!m&&m[0]===k&&m[1]===names.length&&s.lab==='Lesson '+k+' of '+names.length+', '+LABEL[g]+': choose a lesson';};
const nxOk=(s,names)=>{const k=names.indexOf(s.name),N=names.length;return k>=0&&(k<N-1?(s.nxOff===false&&s.nx==='Next lesson: '+names[k+1]):s.nxOff===true);};
const pvOk=(s,names)=>{const k=names.indexOf(s.name);return k>=0&&(k>0?(s.pvOff===false&&s.pv==='Previous lesson: '+names[k-1]):s.pvOff===true);};
const stepOk=(s,names)=>nxOk(s,names)&&pvOk(s,names);
const listBad=(Ls,names,cur)=>{const bad=[];if(Ls.length!==names.length)bad.push(Ls.length+' rows for '+names.length+' lessons');
  Ls.forEach((r,k)=>{const on=r.name===cur;if(r.name!==names[k]||r.n!==String(k+1)||r.lab!==(k+1)+'. '+r.name+(on?', this lesson':'')||r.on!==on)bad.push('row '+(k+1)+' is '+r.n+' '+r.name+(r.on?' (marked)':'')+', the page has '+(names[k]||'nothing'));});
  if(!Ls.some(r=>r.on&&r.name===cur))bad.push(cur+' is not marked');return bad;};
const say3=(s)=>s?s.name+' "'+s.cnt+'", '+(s.pvOff?'no Previous':s.pv)+', '+(s.nxOff?'no Next':s.nx):'nothing read';

// ── one group on his phone: the page, the walk down and up, the list, the marks ──
async function group(b,at,g){const T=at+' '+g+': ';let P=null,err=null;
  try{await D.group(b,g);P=await page(b);}catch(e){err=short(e);}
  const names=P?P.rows.map(r=>r.name):[],N=names.length;
  say(!err&&N>0&&N===P.badge&&new Set(names).size===N&&names.every(Boolean)&&P.rows.every((r,i)=>!i||r.y>P.rows[i-1].y),T+'TC-LS16a DENOMINATOR the page draws its '+(P&&P.badge)+' lessons as '+N+' rows, each name once, one under the other'+(P&&P.secs.length?', in sections of '+P.secs.join('+'):', with no section')+(N?' ('+names[0]+' first, '+names[N-1]+' last)':''),{err});
  if(!N)return null;
  let down=[],up=[],Ls=[],on='',P2=null;err=null;
  try{await D.openRow(b,0);await gotIt(b);down=await walk(b,1);on=(await read(b)).name;await gotIt(b);await click(b,'[data-ct="lesson-count"]');await b.settle(400);Ls=await list(b);
    await click(b,'[data-ct="lesson-pick-close"]');await b.settle(250);up=await walk(b,-1);await gotIt(b);P2=await backToPage(b);}catch(e){err=short(e);}
  const all=[...down,...up],seen=new Set(all.map(s=>s.name)),nb=all.filter(s=>!numOk(s,names,g));
  say(!err&&names.every(n=>seen.has(n))&&!nb.length,T+'TC-LS16b every lesson reads the number of its own row: '+names.filter(n=>seen.has(n)).length+' of '+N+' opened, '+new Set(nb.map(s=>s.name)).size+' with another number'+(nb.length?' (first: '+nb[0].name+' reads "'+nb[0].cnt+'", its row is '+(names.indexOf(nb[0].name)+1)+')':''),{err,first:nb.slice(0,3)});
  const wd=down.map((s,k)=>s.name===names[k]&&nxOk(s,names)?null:'step '+(k+1)+' is '+say3(s)+'; the page has '+(names[k]||'nothing')+', then '+(names[k+1]||'no more')).filter(Boolean);
  say(!err&&down.length===N&&!wd.length,T+'TC-LS16c Next walks the page from '+names[0]+' to '+names[N-1]+': '+down.length+' lessons for '+N+' rows, '+wd.length+' out of place, Next off at the last'+(wd.length?' (first: '+wd[0]+')':''),{err,first:wd.slice(0,3)});
  const wu=up.map((s,k)=>s.name===names[N-1-k]&&pvOk(s,names)?null:'step '+(k+1)+' is '+say3(s)+'; the page has '+(names[N-1-k]||'nothing')).filter(Boolean);
  say(!err&&up.length===N&&!wu.length,T+'TC-LS16d Previous walks it back up to '+names[0]+': '+up.length+' lessons, '+wu.length+' out of place, Previous off at the first'+(wu.length?' (first: '+wu[0]+')':''),{err,first:wu.slice(0,3)});
  const lb=listBad(Ls,names,on);
  say(!err&&Ls.length>0&&!lb.length,T+'TC-LS16e the count box\'s list is the page: '+Ls.length+' rows numbered 1 to '+N+' in its order, '+on+' marked'+(lb.length?'. '+lb.length+' out of place (first: '+lb[0]+')':''),{err,first:lb.slice(0,3)});
  const want=(n)=>SEED[n]?MARK(SEED[n]):'';const mk=P2?P2.rows.filter(r=>r.mark):[],seeded=names.filter(n=>SEED[n]);
  say(!err&&!!P2&&seeded.length>0&&P2.rows.length===N&&P2.rows.every((r,k)=>r.name===names[k]&&r.mark===want(r.name)&&P.rows[k].mark===r.mark),T+'TC-LS16f finished lessons stay finished: after '+(all.length-2)+' lessons opened, the same rows and the same marks, on '+(mk.map(r=>r.name+' '+r.mark).join(', ')||'none'),{err,seeded});
  return names;}

// ── the cells ──
async function phone(){const at='375x761+51,31';const b=await open456({geo:'kunal761',name:'g456-phone',store:store()});const R={};
  for(const g of GROUPS)R[g]=await group(b,at,g);
  const O=R.Openings,G=R.Gambits;
  if(O){const T=at+' Openings: ';let s=null,n1=null,p1=null,err=null;const k=O.indexOf(HIS);
    // g: his example, by taps
    try{await D.group(b,'Openings');await D.openRow(b,k);await gotIt(b);s=await read(b);n1=await press(b,'lesson-next-lesson');await press(b,'lesson-prev-lesson');p1=await press(b,'lesson-prev-lesson');}catch(e){err=short(e);}
    say(k>0&&!!s&&s.name===HIS&&numOk(s,O,'Openings')&&(O.length!==92||s.cnt===HIS_ROW),T+'TC-LS16g '+HIS+', row '+(k+1)+' of the page, opens as "'+(s&&s.cnt)+'"'+(O.length===92?' (his own example: '+HIS_ROW+')':''),{err,s});
    if(O.length!==92)L.note(T+'TC-LS16g his words "'+HIS_ROW+'" not read as a literal: the page has '+O.length+' rows, not 92');
    say(!err&&!!n1&&!!p1&&n1.name===O[k+1]&&p1.name===O[k-1]&&stepOk(n1,O)&&stepOk(p1,O),T+'TC-LS16g a tap on Next opens the row under it ('+O[k+1]+'): '+say3(n1)+'; Previous twice, the row above ('+O[k-1]+'): '+say3(p1),{err});
    // h: Home's Continue, then the coach's pick
    let c0='',c1=null,q0='',q1=null;err=null;
    try{await D.group(b,'Openings');await D.openRow(b,k);await gotIt(b);await b.home();await b.settle(300);
      c0=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="home-today"]');const s=c&&[...c.querySelectorAll('span')].map(e=>(e.innerText||'').trim()).filter(t=>t.startsWith('Continue: '));return s&&s.length?s[s.length-1]:'';});
      await click(b,'[data-ct="home-today"]');await b.settle(600);await gotIt(b);c1=await read(b);}catch(e){err=short(e);}
    say(!err&&c0==='Continue: '+HIS&&!!c1&&c1.name===HIS&&numOk(c1,O,'Openings'),T+'TC-LS16h Home\'s Today card reads "'+c0+'" and opens it as "'+(c1&&c1.cnt)+'"',{err,c1});
    err=null;try{await b.home();await b.settle(300);await click(b,'[data-fix44="1"]');await b.settle(600);
      q0=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>0).find(x=>/Coach's pick/.test(x.innerText||''));if(!e)return '';const l=(e.innerText||'').split('\n').map(t=>t.trim()).filter(Boolean);e.setAttribute('data-g456','1');return l.find(t=>t.startsWith('Try '))||'';});
      await click(b,'[data-g456="1"]');await b.settle(600);await gotIt(b);q1=await read(b);}catch(e){err=short(e);}
    say(!err&&!!q1&&!!q1.name&&q0==='Try '+q1.name&&numOk(q1,O,'Openings'),T+'TC-LS16h the coach\'s pick reads "'+q0+'" and opens it as "'+(q1&&q1.cnt)+'", its row on the page is '+(q1?O.indexOf(q1.name)+1:'?'),{err,q1});}
  if(G){const T=at+' Gambits: ',W='Albin Counter-Gambit: Lasker Trap';let s=null,err=null;const k=G.indexOf(W);
    try{await D.group(b,'Gambits');await D.openRow(b,k);await gotIt(b);s=await read(b);}catch(e){err=short(e);}
    say(!err&&k>=0&&!!s&&s.name===W&&numOk(s,G,'Gambits')&&stepOk(s,G),T+'TC-LS16g '+W+', row '+(k+1)+' of the page, opens as "'+(s&&s.cnt)+'", between '+(s&&s.pv)+' and '+(s&&s.nx),{err,s});}
  if(O){const T=at+' Openings: ',V='Vienna Game',F='Four Knights Game',k=O.indexOf(V);let c=null,o=null,sh='',P=null,pr=null,err=null;
    // i: a lesson played to its end
    try{await D.group(b,'Openings');await D.openRow(b,k);const pairs=await D.lineSquares(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);await D.playLine(b,pairs,'w');await b.page.waitForSelector('[data-ct="lesson-finish-next"]',{timeout:8000});
      c=await b.page.evaluate(()=>{const l=(s)=>{const e=document.querySelector('[data-ct="'+s+'"]');return e?e.getAttribute('aria-label')||'':'';};return {card:l('lesson-finish-next'),row:l('lesson-next')};});
      o=await press(b,'lesson-finish-next');await D.tapBtn(b,/^More for this lesson$/,500);sh=await b.page.evaluate(()=>[...((document.querySelector('[data-ct="lesson-sheet-nav"]')||document.createElement('i')).querySelectorAll('button'))].map(e=>(e.innerText||'').replace(/[\u2039\u203a]/g,'').replace(/\s+/g,' ').trim()).join(' | '));
      await D.closeSheet(b);await D.group(b,'Openings');P=await page(b);pr=await b.page.evaluate(()=>{const p=JSON.parse(localStorage.getItem('ct_learnprog')||'{}');return Object.fromEntries(Object.entries(p).map(([k,v])=>[k,(v.days||[]).length]));});}catch(e){err=short(e);}
    say(O[k+1]===F&&!!c&&c.card==='Next lesson: '+F&&c.row===c.card,T+'TC-LS16i '+V+' played to Complete!: the finish card says "'+(c&&c.card)+'" and the icon row "'+(c&&c.row)+'"; the row under it on the page is '+O[k+1],{err});
    say(!!o&&o.name===F&&numOk(o,O,'Openings')&&sh===V+' | '+O[k+2],T+'TC-LS16i a tap on the card opens '+(o&&o.name)+' as "'+(o&&o.cnt)+'", and its More sheet names '+(sh||'nothing')+' (on the page: '+V+' | '+O[k+2]+')',{err});
    const want=(n)=>n===V?MARK(1):SEED[n]?MARK(SEED[n]):'';const wp={...SEED,[V]:1};
    say(!err&&!!P&&P.rows.length===O.length&&P.rows.every((r,i)=>r.name===O[i]&&r.mark===want(r.name))&&!!pr&&Object.keys(pr).length===Object.keys(wp).length&&Object.keys(wp).every(n=>pr[n]===wp[n]),T+'TC-LS16i the day is kept under '+V+': the page ticks '+(P?P.rows.filter(r=>r.mark).map(r=>r.name+' '+r.mark).join(', '):'nothing')+', and the stored days are '+(pr?Object.entries(pr).map(([n,d])=>n+' '+d).join(', '):'none'),{err});}
  say(b.errs.length===0,at+': TC-LS16 zero app errors',b.errs.slice(0,3));await b.close();}

// one lesson, its list and its two neighbours, as this screen draws them (the list only where the screen has the count button)
async function other(at,opt,x){const b=await open456({...opt,store:store(x.store)});const T=at+' Openings: ';let O=[],P=null,s=null,Ls=[],n1=null,p1=null,home='',err=null;
  const show=async()=>{if(x.sheet)await D.tapBtn(b,/^More for this lesson$/,500);};
  try{await D.group(b,'Openings');P=await page(b);O=P.rows.map(r=>r.name);
    if(x.home){await b.home();await b.settle(300);home=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="home-today"]');return c?(c.innerText||'').replace(/\s+/g,' '):'';});await click(b,'[data-ct="home-today"]');await b.settle(600);}
    else await D.openRow(b,O.indexOf(HIS));
    await gotIt(b);await show();s=await read(b);await click(b,'[data-ct="lesson-count"]');await b.settle(400);Ls=await list(b);await click(b,'[data-ct="lesson-pick-close"]');await b.settle(250);
    await show();n1=await press(b,'lesson-next-lesson');await show();await press(b,'lesson-prev-lesson');await show();p1=await press(b,'lesson-prev-lesson');}catch(e){err=short(e);}
  const k=O.indexOf(HIS);
  say(O.length>0&&!!P&&O.length===P.badge&&new Set(O).size===O.length&&k>0,T+'TC-LS16j DENOMINATOR the page draws its '+(P&&P.badge)+' lessons as '+O.length+' rows, '+HIS+' at row '+(k+1),{err});
  if(!(k>0)){await b.close();return;}
  if(x.home)say(home.includes(' '+HIS+' Puzzle')/* batch 18, 24 Dec 2026: at 320 wide the card says the name without 'Continue:' */&&!!s&&s.name===HIS,T+'TC-LS16j with ct_lastlesson '+x.store.ct_lastlesson+' stored, as an older build left it, Home names '+HIS+' and opens '+(s&&s.name),{err,home:home.slice(0,120)});
  say(!!s&&s.name===HIS&&numOk(s,O,'Openings')&&stepOk(s,O),T+'TC-LS16j '+HIS+' reads "'+(s&&s.cnt)+'"'+(x.sheet?' in the More sheet':'')+', its row is '+(k+1)+'; '+(s&&s.pv)+', '+(s&&s.nx),{err,s});
  const lb=listBad(Ls,O,HIS);
  say(Ls.length>0&&!lb.length,T+'TC-LS16j the list under the count is the page: '+Ls.length+' rows in its order'+(lb.length?'. '+lb.length+' out of place (first: '+lb[0]+')':''),{err,first:lb.slice(0,3)});
  say(!err&&!!n1&&!!p1&&n1.name===O[k+1]&&p1.name===O[k-1],T+'TC-LS16j a tap on Next opens '+(n1&&n1.name)+' (the row under it is '+O[k+1]+'), Previous twice '+(p1&&p1.name)+' (the row above is '+O[k-1]+')',{err});
  say(b.errs.length===0,at+': TC-LS16 zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{
  for(const c of CELLS){
    if(c==='phone')await phone();
    else if(c==='side')await other('812x375+0,21,47,47',{geo:'w812h375',realInsets:'0,21,47,47',name:'g456-side'},{});
    else if(c==='small')await other('320x568',{geo:'se',name:'g456-small'},{sheet:true,home:true,store:{ct_lastlesson:String(LIBN.indexOf(HIS)),ct_lastlessonname:HIS,ct_libmig549:'1',ct_libmig550:'1'}});
    else if(c==='laptop')await other('1280x800',{geo:'w1280h800',name:'g456-laptop'},{});
    else throw new Error('CT_G456_CELLS: no cell called '+c);}
},'456-lesson-numbers-follow-the-page');
