'use strict';
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/531-four-small-faults-of-practising-a-lesson.js - LS29. TC-LS29-01..TC-LS29-05. WHAT IS LIT AGREES WITH THE NOTE AFTER A LESSON IS OPENED AGAIN, AN EARLIER DAY'S WRONG TRY DOES NOT SPOIL A NEW RUN,
// ANOTHER MATE THAN THE BOOK'S COUNTS, AND NO NAME IS CUT IN THE LIST BEHIND THE COUNT BOX.
//
// WHY [batch 18, jobs/four-small-faults-of-practising-a-lesson-2026-12-23; the lessons reader of the final read, findings 5, 7, 8 and 11]. (1) Two misses, the lesson closed and opened: "Try again with the lit
// piece", and no piece was lit - the place kept the note and not the count of misses. (2) A wrong try, the app closed; days later Try again and a clean run: "A wrong try slipped in", no day - LS18 kept the mark for
// good, which had ended with the sitting. (3) In the Fishing Pole Trap 8...Qh2# was praised and counted for nothing. (4) At 320 wide nine of the Gambits' names ended in dots.
//
//  TC-LS29-01  LIT. The Italian Game, its second move missed twice, and Two Bishops Mate, where the king answers, its first missed twice: the note says to try again with the lit piece and a piece is lit. The lesson
//              closed and opened: the same note, the same square. The app closed and opened: the same. After a third miss the move is lit, and still is when the lesson is opened again.
//  TC-LS29-02  CLEAN. A wrong try, the app closed and opened, the lesson opened, Try again, the line played: flawless, one day kept. The same with the app left open to the next day.
//  TC-LS29-03  STILL COUNTS. A wrong try and Try again in one sitting; a kept run that he goes on with after the app was closed; a kept run in which he misses again before Try again: each played to its end says that a
//              wrong try slipped in, and keeps no day.
//  TC-LS29-04  THE OTHER MATE. The Fishing Pole Trap to 8...g3 9.d3, then Qh1#, where the book plays Qh2#: Complete!, flawless, one day, and the lesson is kept as finished. With a wrong try on the way, the same
//              mate says so and keeps no second day. [LS36, #557, B11, 24 Dec 2026: the trap's line took a queen at move 8 with mate on the board, and the other mates were 8...Qh2# and 8...Qh1#; it ends
//              8.f3 g3 9.d3 Qh2# now, so the one other mate is 9...Qh1#.]
//  TC-LS29-05  THE LIST, at 320x568, 375x761 and 568x320: every name whole inside its row, 12 points or more, rows 44 tall or more and none over another; a name on two lines opens its lesson.
//  Zero app errors in each. Not covered: how the lit square is drawn (gate 457), every other thing a place keeps (gate 479). CT_G531_ONLY = lit,free,clean,counts,mate,list picks arms.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=40 red=8 scope=trial:be54c3165e3a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/four-small-faults-of-practising-a-lesson-2026-12-23.json, break the-count-of-misses-is-not-kept: the tree before: the place keeps the note and not the misses it speaks of, so nothing is lit when the lesson is opened again - red: TC-LS29-01; the real code (bundle e120760959b6) 40 of 40 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=40 red=2 scope=trial:61380293f81b how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/four-small-faults-of-practising-a-lesson-2026-12-23.json, break an-old-wrong-try-is-kept-for-good: the tree before: a wrong try stays on the record until the line is finished once, so an earlier day's spoils a clean run - red: TC-LS29-02; the real code (bundle e120760959b6) 40 of 40 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=40 red=2 scope=trial:174f9da2709f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/four-small-faults-of-practising-a-lesson-2026-12-23.json, break try-again-wipes-the-wrong-try: a wrong try, Try again, and the run counts as flawless in the same sitting - red: TC-LS29-03; the real code (bundle e120760959b6) 40 of 40 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=40 red=1 scope=trial:aebdae2e7261 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/four-small-faults-of-practising-a-lesson-2026-12-23.json, break a-kept-runs-wrong-try-is-forgotten: a run with a wrong try, closed and gone on with, counts as flawless - red: TC-LS29-03; the real code (bundle e120760959b6) 40 of 40 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=40 red=3 scope=trial:d0bec5e2d04d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/four-small-faults-of-practising-a-lesson-2026-12-23.json, break another-mate-does-not-count: the tree before: 8...Qh2# is praised, and no day is kept and no word says why - red: TC-LS29-04; the real code (bundle e120760959b6) 40 of 40 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=40 red=1 scope=trial:a3e43ada9108 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/four-small-faults-of-practising-a-lesson-2026-12-23.json, break the-list-cuts-long-names: the tree before: one line a name, cut with dots where it is longer - red: TC-LS29-05; the real code (bundle e120760959b6) 40 of 40 in the same run
const L=require('../lib'),D=require('../drive/lesson'),E=require('../engine-extract'),fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G531_ONLY||'').split(',').filter(Boolean),runs=(x)=>!ONLY.length||ONLY.includes(x);
const LIB=(()=>{const w={};new Function('window',fs.readFileSync(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'),'utf8'))(w);const C=w.CTLESSONS;return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);})();
const op=(n)=>LIB.find(o=>o.name===n),short=(e)=>String(e&&e.message||e).slice(0,220),A='375x761 ';
const name=(n)=>new RegExp('^'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$');
// the squares painted in the bulb's colour, by name (gate 457's reading)
const lit=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;const k=[...g.children].slice(0,64),t=(i)=>k[i]?(k[i].innerText||k[i].textContent||''):'';
  const flip=/h/.test(t(56))||/a/.test(t(63)),out=[];k.forEach((x,i)=>{if([...x.children].some(d=>d.style&&d.style.background==='rgba(255, 200, 30, 0.75)')){const c=i%8,w=Math.floor(i/8);out.push('abcdefgh'[flip?7-c:c]+(flip?w+1:8-w));}});return out.sort().join(' ');});
const note=async(b)=>((await D.noteText(b))||'').trim();
const see=async(b)=>({note:(await note(b)).slice(0,150),lit:await lit(b)}),same=(x,y)=>!!x&&!!y&&!!x.lit&&x.note===y.note&&x.lit===y.lit;
const days=(b,k)=>b.page.evaluate((k)=>{try{const p=JSON.parse(localStorage.getItem('ct_learnprog')||'{}')[k];return p&&p.days?p.days.length:0;}catch(e){return -1;}},k);
// his moves of a lesson's line, in order, each as two squares
const his=(o)=>{let g=o.fen?E.fromFEN(o.fen):E.initGame();const out=[],at=(f,r)=>'abcdefgh'[f]+(8-r);for(const s of o.line){const m=E.findMoveBySAN(g,s);if(g.turn===o.side)out.push([at(m.fc,m.fr),at(m.tc,m.tr)]);g=E.makeMove(g,m);}return out;};
const TRY=/^(✋ Now I'll try it|Now I'll try it)$/;
async function practice(b,grp,n){await D.openLesson(b,grp,name(n));await D.startDemoPaused(b);await D.toEnd(b);await D.tapBtn(b,TRY,700);await D.ready(b);await b.settle(300);}
async function close(b){await b.page.locator('button[aria-label="Close lesson"]').first().click({timeout:6000});await b.settle(300);}
async function reopen(b,grp,n){await D.openLesson(b,grp,name(n),{keep:true});await b.settle(600);await D.ready(b);await b.settle(200);}
// the app closed and opened: the page is loaded again over the same store
async function restart(b){await b.page.evaluate(()=>{window.__g531=1;});await b.open();await b.settle(900);if(await b.page.evaluate(()=>window.__g531===1))throw new Error('the page was not loaded again');}
const again=(b)=>D.tapBtn(b,/^(↻ )?Try again$/,800);
async function play(b,mv){let n='';for(const [f,t] of mv){await b.move(f,t,1250);n=await note(b);if(/Complete!/.test(n))break;}return n;}
const start=async(n,opt)=>{const b=await L.launch(L.geoOpts(Object.assign({geo:'kunal761',name:'ls29-'+n,store:{ct_pool:'3'}},opt||{})));await b.open();return b;};
const done=async(b,T)=>{L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();};

// ── the note and what is lit ──
async function litArm(grp,n,right,miss,third){const T='TC-LS29-01 '+A+n+': ';const b=await start('lit');const r={};
  try{await practice(b,grp,n);for(const [f,t] of right)await b.move(f,t,1400);for(const [f,t] of miss)await b.move(f,t,900);await b.settle(300);r.two=await see(b);
    L.say(/Try again with the lit piece/.test(r.two.note)&&/^[a-h][1-8]$/.test(r.two.lit||''),T+'PRECONDITION missed twice: the note says to try again with the lit piece, and one square is lit',r.two);
    await close(b);await reopen(b,grp,n);r.open=await see(b);L.say(same(r.two,r.open),T+'the lesson closed and opened again: the same note, and the same piece is lit',r.open);
    await restart(b);await reopen(b,grp,n);r.app=await see(b);L.say(same(r.two,r.app),T+'the app closed and opened again: the same note, and the same piece is lit',r.app);
    await b.move(third[0],third[1],900);await b.settle(300);r.three=await see(b);L.say((r.three.lit||'').split(' ').length===2,T+'one more miss after that is the third: the move is lit, both its squares',r.three);
    await close(b);await reopen(b,grp,n);r.last=await see(b);L.say(same(r.three,r.last),T+'and still lit when the lesson is opened again, under the same note',r.last);
  }catch(e){L.say(false,T+'the arm stopped: '+short(e),r);}await done(b,T);}

// ── the wrong try and its run ──
async function runArm(T,b,n,steps,want){const o=op(n),mv=his(o),t=T+n+', '+want.say+': ';let end='';
  try{await practice(b,'Openings',n);end=await steps(o,mv)||'';const d=await days(b,n);
    L.say(/Complete!/.test(end)&&(want.day?/No mistakes/.test(end)&&d===1:/One wrong move, so this one does not count|Nearly there\. Play it once with no hints and no wrong moves/.test(end)&&d===0),t+(want.day?'flawless, and its day is kept':'it says that a wrong try slipped in, and keeps no day'),{note:end.slice(0,110),days:d});
  }catch(e){L.say(false,t+'the run stopped: '+short(e));}}
async function clean(){const T='TC-LS29-02 '+A,b=await start('clean');
  await runArm(T,b,"Bird's Opening",async(o,mv)=>{await b.move('a2','a3',800);await restart(b);await reopen(b,'Openings',o.name);await again(b);return play(b,mv);},{day:true,say:'a wrong try, the app closed and opened, Try again and a clean run'});
  await runArm(T,b,"Grob's Attack",async(o,mv)=>{await b.move('a2','a3',800);await b.page.evaluate(()=>{const n=Date.now.bind(Date);Date.now=()=>n()+864e5;});await again(b);return play(b,mv);},{day:true,say:'a wrong try, the app left open to the next day, Try again and a clean run'});
  await done(b,T);}
async function counts(){const T='TC-LS29-03 '+A,b=await start('counts');
  await runArm(T,b,'Richter-Veresov Attack',async(o,mv)=>{await b.move('a2','a3',800);await again(b);return play(b,mv);},{say:'a wrong try, Try again in the same sitting'});
  await runArm(T,b,'Nimzo-Larsen Attack',async(o,mv)=>{await play(b,mv.slice(0,1));await b.move('a2','a3',800);await restart(b);await reopen(b,'Openings',o.name);return play(b,mv.slice(1));},{say:'a wrong try, the app closed and opened, and he goes on with that run'});
  await runArm(T,b,'Sokolsky Opening',async(o,mv)=>{await b.move('a2','a3',800);await restart(b);await reopen(b,'Openings',o.name);await b.move('h2','h3',800);await again(b);return play(b,mv);},{say:'a wrong try, the app closed and opened, another wrong try, then Try again'});
  await done(b,T);}

// ── another mate than the book's ──
async function mate(){const n='Fishing Pole Trap',T='TC-LS29-04 '+A+n+': ',b=await start('mate');const o=op(n),mv=his(o).slice(0,8),r={book:o.line[o.line.length-1]};
  try{await practice(b,'Gambits',n);await play(b,mv);r.before=await note(b);await b.move('h4','h1',1300);r.note=await note(b);r.days=await days(b,n);r.kept=await b.page.evaluate((n)=>JSON.stringify((JSON.parse(localStorage.getItem('ct_lessonplace')||'{}'))[n]||null),n);
    L.say(!/Complete!/.test(r.before)&&mv.length===8&&r.book==='Qh2#',T+'PRECONDITION eight moves played, the line not over, and the book\'s own last move is '+r.book,{note:r.before.slice(0,90)});
    L.say(/Complete!/.test(r.note)&&/Qh1#/.test(r.note)&&/No mistakes/.test(r.note),T+'9…Qh1# ends the run: Complete!, by its name, and flawless',{note:r.note.slice(0,140)});L.say(r.days===1&&r.kept==='{}',T+'its day is kept, and the lesson is kept as finished',{days:r.days,kept:r.kept});
    const go=b.page.locator('[data-ct="lesson-finish-again"]');if(await go.count()){await go.first().click({timeout:6000});await b.settle(800);}else await again(b);
    await b.move('a7','a6',800);await play(b,mv);await b.move('h4','h1',1300);r.two=await note(b);r.d2=await days(b,n);L.say(/Complete!/.test(r.two)&&/Qh1#/.test(r.two)&&/One wrong move, so this one does not count|Nearly there\. Play it once with no hints and no wrong moves/.test(r.two)&&r.d2===1,T+'with a wrong try on the way, 9…Qh1# says so and keeps no second day',{note:r.two.slice(0,140),days:r.d2});
  }catch(e){L.say(false,T+'the arm stopped: '+short(e),r);}await done(b,T);}

// ── the list behind the count box ──
const ROWS=(b)=>b.page.evaluate(()=>{const r1=(v)=>Math.round(v*10)/10;const rows=[...document.querySelectorAll('[data-ct="lesson-pick-row"]')].map(e=>{const s=[...e.querySelectorAll('span')][1],r=e.getBoundingClientRect(),q=s.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(s);const c=[...g.getClientRects()].filter(x=>x.width>0);
    const right=Math.max(...c.map(x=>x.right)),top=Math.min(...c.map(x=>x.top)),bottom=Math.max(...c.map(x=>x.bottom));
    return {name:(s.textContent||'').trim(),want:(e.getAttribute('aria-label')||'').replace(/^\d+\. /,'').replace(/, this lesson$/,''),t:r1(r.top),b:r1(r.bottom),h:r1(r.height),fs:parseFloat(getComputedStyle(s).fontSize),lines:new Set(c.map(x=>Math.round(x.top))).size,cut:right>q.right+0.6||right>r.right-6||top<r.top-0.5||bottom>r.bottom+0.5};});
  const head=[...document.querySelectorAll('[data-ct="lesson-pick"] span')].map(e=>(e.textContent||'').trim()).find(t=>/ lessons$/.test(t))||'';return {rows,head};});
async function list(){for(const [geo,at] of [['se','320x568 '],['kunal761',A],['w568h320','568x320 ']]){const T='TC-LS29-05 '+at,b=await start('list-'+geo,{geo});
  try{await D.openLesson(b,'Gambits',/^Fishing Pole Trap$/);await D.startDemoPaused(b);
    const box=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-count"]'),r=e&&e.getBoundingClientRect();return !!r&&r.width>0&&r.top>=0&&r.bottom<=innerHeight+1;});if(!(await box()))await D.tapBtn(b,/^More for this lesson$/,500);
    await b.page.locator('[data-ct="lesson-count"]').first().click({timeout:6000});await b.settle(500);if(process.env.CT_SHOTS)await b.shot('557-ls29-list-'+geo);const s=await ROWS(b),n=+(/(\d+) lessons$/.exec(s.head)||[])[1]||0,cut=s.rows.filter(x=>x.cut),bad=s.rows.filter((x,i)=>x.h<44||x.fs<12||x.name!==x.want||(i&&x.t<s.rows[i-1].b-0.5)),two=s.rows.filter(x=>x.lines>1);
    L.say(n>=40&&s.rows.length===n,T+'DENOMINATOR the list of the Gambits has its '+n+' rows',{rows:s.rows.length,head:s.head});L.say(!cut.length,T+'no name is cut: each stands whole inside its row ('+two.length+' take two lines)'+(cut.length?' - CUT '+cut.length+': '+cut.map(x=>x.name).join(', '):''),cut.slice(0,3));
    L.say(!bad.length,T+'each row has its own lesson\'s name, 12 points or more, and is 44 tall or more, none over another',bad.slice(0,3));
    const pick=two[0]||s.rows[2];if(pick){const k=s.rows.indexOf(pick);const e=b.page.locator('[data-ct="lesson-pick-row"]').nth(k);await e.scrollIntoViewIfNeeded();await e.click({timeout:6000});await b.settle(900);if(await D.hasBtn(b,/^Watch the moves/))await D.tapBtn(b,/^Watch the moves/,500);const nm=await b.page.evaluate(()=>((document.querySelector('[data-ct="lesson-name"]')||{}).innerText||'').replace(/\s+/g,' ').trim());
      L.say(nm.indexOf(pick.name)===0,T+'a tap on "'+pick.name+'"'+(two[0]?', on two lines,':'')+' opens it',{title:nm});}
  }catch(e){L.say(false,T+'the arm stopped: '+short(e));}await done(b,T);}}

L.run(async()=>{if(runs('lit'))await litArm('Openings','Italian Game',[['e2','e4']],[['a2','a3'],['h2','h3']],['b2','b3']);if(runs('free'))await litArm('Endgames','Two Bishops Mate',[],[['d4','f6'],['d4','f6']],['d4','f6']);if(runs('clean'))await clean();if(runs('counts'))await counts();if(runs('mate'))await mate();if(runs('list'))await list();},'531-four-small-faults-of-practising-a-lesson');
