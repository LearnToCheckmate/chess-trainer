'use strict';
// gates/regress/579-the-coach-picks-by-level-and-the-plan-says-its-rule.js - TC-HM22 (US-R394)
// HM22 (batch 18 #557, seat B8), jobs/the-coach-picks-by-level-and-the-plan-says-its-real-rule-2026-12-23, from the second app audit of 23 Dec 2026 (docs/app-audit-2-lessons, findings B2-10 and
// B2-11, and docs/app-audit-2-words, B4-09, each checked by a second agent). His "Go" on that audit, Wed 23 Dec 2026.
// WHY. (1) Coach's pick was the day's turn in a list of every lesson of a group, so on 7 January a beginner was offered Bishop & Knight Mate, the hardest of the basic mates. (2) The Mastery plan
// counts a lesson when every line of it was played once with no mistakes (his choice in build 141), and its row lost its button for the day after one line, its head line said "1 done today" where
// no lesson was learned, a lesson never opened was tested at once, and "you pick for me" gave three gambits in five. (3) The lock on the coach said nothing of what stays free, and Coach mode on
// New game said nothing of what it does.
// WHAT IT READS. IN NODE (block lists): the coach's lists and the function that picks, as they stand in chess.jsx (CT_SRC, else the repository's), over the app's own library. The three lists below
// are the auditor's, written here by hand.
//  TC-HM22a DENOMINATOR the library was read, and each lesson of the three lists and of the sound openings is in it.
//  TC-HM22b for players of 800, 1200 and 1600, sixty days from 24 December, learning nothing, a lesson every twelve days, every five, every two and every day: no pick is learned already, and while
//           a lesson of their own list is left the pick is the first of those.
//  TC-HM22c with his list done the next level's comes, then the ones before, then the library in its order, and nothing when everything is learned; 999 is the first list and 1000 the second, 1499
//           the second and 1500 the third.
//  TC-HM22d the sound openings: fifteen, none a gambit, the middle list first.
// IN THE BROWSER.
//  TC-HM22e (pick, his phone) on 7 January 2027 the coach's page offers a new player of 800, 1200 and 1600 the first lesson of his list, and with two of it learned the third; the row opens it.
//  TC-HM22f (steps, his phone and 320x568) five lessons on the plan and seven moments from nothing to all fifteen lines: the head line's two counts, each row's words and each row's button are what
//           the lines say. The model is this file's own, from the lesson library and the store it wrote. Learn while the next line was never open, Practice when it was, none when a learned lesson
//           has had its clean run today; and "Level 1 complete!" with the last line and not before.
//  TC-HM22g (steps) nothing of the plan is cut, no row's words touch its button, every button is 44 or more, and a row is no taller than it was (60 at 375 wide, 72 at 320: gate 378).
//  TC-HM22h (learn, his phone) by hand, a lesson never opened: Learn shows its moves and asks for nothing; watched, tried and played clean, its row reads "1 of 4 lines learned" and still has its
//           button, and that button opens the next line on its first card.
//  TC-HM22i (level, his phone) by hand, one line of fifteen left: Practice starts that line, and played clean the plan says 5/5, 15 of 15 lines and "Level 1 complete!".
//  TC-HM22j (choose, his phone) "you pick for me" gives the first five sound openings, and to a player who has learned two of them the next five.
//  TC-HM22k (lock, his phone and 320x568) the three free looks used, the Account sheet's first line says what is locked and that Coach mode and the reviews stay free, whole and at 12 points or more.
//  TC-HM22l (setup, his phone, also with a game in progress, and a computer window of 1280x800) New game has one line under the Coach mode switch that says what it does, whole, and every row of the sheet is still on the screen.
//  TC-HM22m (setup, must not) at 375x679, 320x568 and 568x320 there is no such line, as there is no room, and the switch's spoken name says it.
//  TC-HM22z zero app errors.
// KNOW ITS LIMIT: which lesson comes first for whom is the audit's reading, not this gate's. The seven moments are written into the store; two of the steps between them are played by hand.
// CT_G579_BLOCKS=lists,pick,steps,learn,level,choose,lock,setup CT_G579_GEOS=kunal761,se run parts of it (never the graded run).
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no line depends on it: lists, days, words and places are read, and no game is played. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: c33d8904 2026-12-24 total=4 red=2 scope=env:CT_G579_BLOCKS=lists how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/the-coach-picks-by-level-and-the-plan-says-its-real-rule-2026-12-23.json, break the-pick-is-the-days-turn-again: the coach's pick is the day's turn in the list of every lesson of a group again, so a beginner is offered Bishop & Knight Mate on 7 January and a lesson he has learned comes back - red: TC-HM22b, TC-HM22c; the code as it stands 4 of 4 in the same scope
const L=require('../lib');const D=require('../drive/lesson');const H=require('../drive/home');const P=require('../drive/play');const K=require('../drive/kept');const E=require('../engine-extract');const fs=require('fs'),path=require('path');
const BLOCKS=(process.env.CT_G579_BLOCKS||'lists,pick,steps,learn,level,choose,lock,setup').split(','),GEOS=(process.env.CT_G579_GEOS||'kunal761,se').split(',');const on=(k)=>BLOCKS.includes(k);
const NAME={kunal761:'his phone',se:'320x568',kunal:'375x679',w568h320:'568x320',w1280h800:'1280x800'};
const LIB=(()=>{try{const w={};new Function('window',fs.readFileSync(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'),'utf8'))(w);const C=w.CTLESSONS;return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);}catch(e){return [];}})();
const op=(n)=>LIB.find(o=>o.name===n);
const SRC=(()=>{try{return fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');}catch(e){return [];}})();
const APP=(()=>{try{const a=SRC.findIndex(l=>l.startsWith('const groupOf=')),z=SRC.findIndex(l=>l.startsWith('const COACH_SOUND='));if(a<0||z<a)throw new Error('chess.jsx has no COACH_SOUND after groupOf');
  return Function(SRC.slice(a,z+1).join('\n')+'\n;return {groupOf,pickOf:coachPickOf,SOUND:COACH_SOUND};')();}catch(e){return {err:String(e.message||e)};}})();
// the auditor's three lists, in teaching order
const LISTS={800:['Back-Rank Mate','Queen Mate: the Box Method','Two-Rook Checkmate','King & Rook Mate','Square of the Pawn'],1200:['Italian Game','London System',"Queen's Gambit",'Caro-Kann Defense','Scandinavian Defense'],
  1600:['Scotch Gambit','Evans Gambit','Smith-Morra Gambit','Fried Liver Attack','Marshall Attack']};
const FIVE=LISTS[1200],LONG='Notes, hints and a look at the best move while you play',SHORT='Notes, hints and the best move while you play';
const few=(l)=>l.length?': '+l.slice(0,4).join('; '):'';const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,220));

function lists(){const T='node: ';const all=[].concat(...Object.values(LISTS)),miss=all.concat(APP.SOUND||[]).filter(n=>!op(n));
  L.say(LIB.length>150&&!APP.err&&miss.length===0,T+'TC-HM22a DENOMINATOR '+LIB.length+' lessons, and each of the '+all.length+' of the three lists and the '+(APP.SOUND||[]).length+' sound openings is one of them'+few(miss)+(APP.err?' ('+APP.err+')':''));if(APP.err)return;
  const bad=[];let days=0;const seen=[];
  for(const elo of [800,1200,1600])for(const every of [0,12,5,2,1]){const done=new Set(),got=[];for(let d=0;d<60;d++){const p=APP.pickOf(LIB,elo,o=>done.has(o.name));days++;const left=LISTS[elo].filter(n=>!done.has(n)),day=new Date(Date.UTC(2026,11,24+d)).toISOString().slice(0,10);
      if(!p||!LIB[p.idx]||LIB[p.idx].name!==p.name)bad.push(elo+' on '+day+': no lesson');else{if(done.has(p.name))bad.push(elo+' on '+day+': '+p.name+' is learned already');if(left.length&&p.name!==left[0])bad.push(elo+' on '+day+': '+p.name+' and not '+left[0]);if(got[got.length-1]!==p.name)got.push(p.name);
        if(every&&d%every===every-1)done.add(p.name);}}
    if(every===12)seen.push(elo+': '+got.join(', '));}
  L.say(days===900&&bad.length===0,T+'TC-HM22b over '+days+' days no pick is learned already and each is the first left of the player\'s own list ('+seen.join(' | ')+')'+few(bad),bad.slice(0,12));
  {const own=(elo,done)=>{const p=APP.pickOf(LIB,elo,o=>done.includes(o.name));return p&&p.name;};const A=LISTS[800],B=LISTS[1200],C=LISTS[1600],rest=LIB.map(o=>o.name).filter(n=>!all.includes(n));
    const want=[['800, his list done',own(800,A),B[0]],['800, two lists done',own(800,A.concat(B)),C[0]],['1200, his list done',own(1200,B),C[0]],['1200, the two harder done',own(1200,B.concat(C)),A[0]],['1600, his list done',own(1600,C),B[0]],['1600, two lists done',own(1600,C.concat(B)),A[0]],['all three done',own(1200,all),rest[0]],['everything learned',own(1200,LIB.map(o=>o.name)),null],
      ['999',own(999,[]),A[0]],['1000',own(1000,[]),B[0]],['1499',own(1499,[]),B[0]],['1500',own(1500,[]),C[0]]],off=want.filter(([k,a,b])=>a!==b).map(([k,a,b])=>k+' offers '+a+' and not '+b);
    L.say(want.length===12&&off.length===0,T+'TC-HM22c what comes after his own list, and where the levels meet: '+want.map(([k,a])=>k+' '+(a||'nothing')).join('; ')+few(off),off);}
  {const g=APP.SOUND.filter(n=>op(n)&&APP.groupOf(op(n).cat)!=='openings'),dup=APP.SOUND.length-new Set(APP.SOUND).size;L.say(APP.SOUND.length===15&&dup===0&&g.length===0&&APP.SOUND.slice(0,5).join()===FIVE.join(),T+'TC-HM22d fifteen sound openings, none of them a gambit'+few(g)+', the middle list first: '+APP.SOUND.slice(0,5).join(', '),{g,dup});}}

// ── the screen ──
// the clock moved to a day, still running
const AT=(iso)=>[(at)=>{try{const R=Date,off=at-R.now();class D extends R{constructor(...x){if(x.length)super(...x);else super(R.now()+off);}static now(){return R.now()+off;}}D.parse=R.parse;D.UTC=R.UTC;window.Date=D;}catch(e){}},Date.parse(iso)];
const NOW='2027-01-07T15:00:00Z',TODAY='2027-01-07';
const start=async(geo,name)=>{const b=await L.launch(L.geoOpts({geo,dev:false,name:'g579-'+name+'-'+geo,store:{ct_pool:'3'}}));await b.ctx.addInitScript(...AT(NOW));await b.open();await b.settle(800);return b;};
// the phone at a moment: what is learned (the days by the lines' keys), which lessons were opened, which other lines have shown their first card, the plan's lessons, the strength
const put=async(b,s)=>{const o={ct_coachfree:'0',ct_learnprog:JSON.stringify(Object.fromEntries(Object.entries(s.days||{}).map(([k,d])=>[k,{learned:true,days:d,bseq:1}]))),ct_lessonplace:JSON.stringify(Object.fromEntries((s.opened||[]).map(n=>[n,{}]))),ct_lineintro:JSON.stringify(Object.fromEntries((s.seen||[]).map(k=>[k,1]))),ct_coachtargets:JSON.stringify(s.slate||[]),ct_elo:String(s.elo||1200)};
  await H.fresh(b,Object.assign(o,s.more||{}));};
// Home's door to the coach: the line where Home has room for it, else the Coach button in the foot row (LS27: at 320x568 a new player's Home); gates/drive/home.js finds the one that is there, by its words
const door=async(b,wait)=>{const d=await H.coachDoor(b);if(!(d.line||d.button))throw new Error('Home has no door to the coach');await b.page.mouse.click(d.x+d.w/2,d.y+d.h/2);await b.settle(wait);return d;};
const toCoach=async(b)=>{await b.home();await b.settle(200);await door(b,1100);};
// the plan's card stays open once it was opened, also when he comes back from a lesson: a second tap would close it
const planOpen=(b)=>b.page.evaluate(()=>{const mp=[...document.querySelectorAll('button')].find(x=>/MASTERY PLAN/i.test(x.innerText||'')&&x.getBoundingClientRect().width>1);return !!mp&&/Pick any \d lessons/.test(mp.parentElement.innerText||'');});
const toPlan=async(b)=>{await toCoach(b);if(!(await planOpen(b)))await H.tapBtn(b,/MASTERY PLAN/i,700);};
const see=(b)=>b.page.evaluate(()=>{const q=(s)=>[...document.querySelectorAll(s)].find(e=>e.getBoundingClientRect().height>1),t=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():'';const m=q('[data-ct="lesson-moves-line"]');return {name:t(q('[data-ct="lesson-name"]')),card:t(q('[data-ct="lesson-intro"]')) /* whole: its button stands at its end */,moves:m?(m.textContent||'').replace(/\s+/g,''):'',practice:!!q('[data-ct="lesson-try-again"]'),demo:!!q('[data-ct="lesson-try"]')};});
// his moves of a line, in order, each as two squares
const his=(o,line)=>{let g=o.fen?E.fromFEN(o.fen):E.initGame();const out=[],at=(f,r)=>'abcdefgh'[f]+(8-r);for(const s of line){const m=E.findMoveBySAN(g,s);if(g.turn===o.side)out.push([at(m.fc,m.fr),at(m.tc,m.tr)]);g=E.makeMove(g,m);}return out;};
const playOn=async(b,mv)=>{let n='';for(const [f,t] of mv){await b.move(f,t,1200);n=(await D.noteText(b))||'';if(/Complete!/.test(n))break;}return n;};
// out of a lesson, by a finger: its first card lies over the top row while it is up, so it is answered first
const leave=async(b)=>{await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim())&&x.getBoundingClientRect().height>1);if(g)g.click();});await b.settle(500);
  const x=b.page.locator('button[aria-label="Close lesson"]:visible');if(await x.count())await x.first().click({timeout:6000});await b.settle(400);};

const keys=(n)=>[n].concat((op(n).vars||[]).map(v=>n+'\u00A7'+v.name));
// WHAT THE PLAN MUST SAY, from the lines themselves: the head line, and per lesson its words and its button
function model(s){const dl=(k)=>(s.days||{})[k]||[];const rows=s.slate.map(n=>{const ks=keys(n),got=ks.filter(k=>dl(k).length),all=got.length===ks.length,days=new Set([].concat(...ks.map(dl))),today=ks.some(k=>dl(k).includes(TODAY)),next=ks.find(k=>!dl(k).length);
    const open=next===undefined||(next===n?(s.opened||[]).includes(n):(s.seen||[]).includes(next));
    return {n,all,lines:ks.length,got:got.length,words:all?'Learned \u00b7 '+days.size+'/10 clean runs'+(today?' \u00b7 done today':''):ks.length>1?got.length+' of '+ks.length+' lines learned':'Not learned yet',button:all&&today?'':open?'Practice':'Learn'};});
  const L1=rows.reduce((a,r)=>a+r.lines,0),G1=rows.reduce((a,r)=>a+r.got,0),done=rows.filter(r=>r.all).length;
  return {rows,head:done+'/5 learned at this level \u00b7 '+G1+' of '+L1+' lines \u00b7 0 mastered overall',level:done===5};}
const readPlan=(b)=>b.page.evaluate((names)=>{const tx=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim(),r1=(x)=>Math.round(x*10)/10;const mp=[...document.querySelectorAll('button')].find(x=>/MASTERY PLAN/i.test(x.innerText||'')&&x.getBoundingClientRect().width>1);if(!mp)return null;const card=mp.parentElement;
  const cut=[...card.querySelectorAll('span,div,button')].filter(e=>[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&e.getBoundingClientRect().width>1&&(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')&&getComputedStyle(e).overflowX!=='visible').map(e=>tx(e).slice(0,40));
  const rows=names.map(n=>{const nm=[...card.querySelectorAll('span')].find(e=>e.children.length===0&&(e.textContent||'').trim()===n);if(!nm)return {n};const words=nm.nextElementSibling,row=nm.parentElement.parentElement,bs=[...row.querySelectorAll('button')],go=bs.find(x=>/^(Learn|Practice|Run)$/.test(tx(x)));const q=row.getBoundingClientRect();
    const ink=(e)=>{const g=document.createRange();g.selectNodeContents(e);return Math.max(...[...g.getClientRects()].map(z=>z.right));};
    return {n,words:words?tx(words):'',button:go?tx(go):'',bs:bs.map(x=>{const z=x.getBoundingClientRect();return [r1(z.width),r1(z.height)];}),end:r1(Math.max(ink(nm),words?ink(words):0)),from:bs.length?r1(Math.min(...bs.map(x=>x.getBoundingClientRect().left))):null,right:r1(q.right),h:r1(q.height)};});
  const h=[...mp.querySelectorAll('span')].map(tx).filter(t=>/learned at this level/.test(t)).sort((a,c)=>a.length-c.length)[0]||'';   // the line itself: the piece round it holds 'MASTERY PLAN, LEVEL 1' as well
  return {head:h,rows,cut,level:[...card.querySelectorAll('div')].some(e=>e.children.length===0&&/Level 1 complete!$/.test(tx(e))),next:[...card.querySelectorAll('button')].some(x=>/^Start Level 2/.test(tx(x)))};},FIVE);

async function pick(){const T='his phone: ',b=await start('kunal761','pick'),out=[];
  try{for(const elo of [800,1200,1600])for(const n of [0,2]){const days={};LISTS[elo].slice(0,n).forEach(x=>keys(x).forEach(k=>{days[k]=['2027-01-02'];}));await put(b,{elo,days});await toCoach(b);
      const row=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>0).find(x=>/Coach's pick/.test(x.innerText||''));if(!e)return '';e.setAttribute('data-g579','1');e.scrollIntoView({block:'center'});return ((e.innerText||'').split('\n').map(t=>t.trim()).find(t=>t.startsWith('Try '))||'').slice(4);});
      let opened='';if(n===2&&row){await b.page.locator('[data-g579="1"]').click();await b.settle(700);opened=(await see(b)).name;await leave(b);}out.push({elo,n,row,opened,want:LISTS[elo][n]});}
    const off=out.filter(x=>x.row!==x.want||(x.n===2&&x.opened!==x.want)).map(x=>x.elo+' with '+x.n+' learned: "'+x.row+'"'+(x.n===2?', opens "'+x.opened+'"':'')+', not '+x.want);
    L.say(out.length===6&&off.length===0,T+'TC-HM22e on 7 January the coach\'s pick is '+out.map(x=>x.elo+(x.n?' with two learned ':' ')+x.row).join('; ')+', and the row opens it'+few(off),out);
  }catch(e){arm(T+'TC-HM22e ',e);}
  L.say(b.errs.length===0,T+'TC-HM22z the pick: zero app errors',b.errs.slice(0,3));await b.close();}

const OLD='2027-01-02',I=keys('Italian Game'),all15=[].concat(...FIVE.map(keys)),last=all15[all15.length-1];
const day1=(ks,d)=>Object.fromEntries(ks.map(k=>[k,[d||OLD]]));
const STEPS=[
  ['a new plan, nothing opened',{}],
  ['the first line learned today',{opened:['Italian Game'],days:day1([I[0]],TODAY)}],
  ['three of its four lines, the fourth seen',{opened:['Italian Game'],seen:I.slice(1),days:Object.assign(day1(I.slice(0,2)),day1([I[2]],TODAY))}],
  ['the whole lesson, its last line today',{opened:['Italian Game'],seen:I.slice(1),days:Object.assign(day1(I.slice(0,3)),day1([I[3]],TODAY))}],
  ['the day after',{opened:['Italian Game'],seen:I.slice(1),days:Object.assign(day1(I.slice(0,3)),day1([I[3]],'2027-01-06'))}],
  ['fourteen of the fifteen lines',{opened:FIVE,seen:all15,days:day1(all15.slice(0,-1))}],
  ['all fifteen',{opened:FIVE,seen:all15,days:day1(all15)}]];
async function steps(geo){const T=NAME[geo]+': ',b=await start(geo,'steps'),rowMax=geo==='se'?72:60;let k=0;
  for(const [say,s] of STEPS){k++;const S=Object.assign({slate:FIVE},s),want=model(S);
    try{await put(b,S);await toPlan(b);const got=await readPlan(b);if(k===6){await b.page.evaluate(n=>{const e=[...document.querySelectorAll('span')].find(x=>x.children.length===0&&(x.textContent||'').trim()===n&&x.getBoundingClientRect().width>1);if(e)e.scrollIntoView({block:'center'});},FIVE[4]);await b.settle(300);}   // the plan's last row, its tallest, stands under the first screen
      if(k===1||k===2||k===6||k===7)await b.shot('557-hm22-plan-'+k+'-'+geo);
      const off=[];if(!got)off.push('no plan');else{if(got.head!==want.head)off.push('the head line reads "'+got.head+'" and not "'+want.head+'"');want.rows.forEach((w,i)=>{const g=got.rows[i]||{};if(g.words!==w.words)off.push(w.n+' reads "'+g.words+'" and not "'+w.words+'"');if(g.button!==w.button)off.push(w.n+' has '+(g.button?'the button '+g.button:'no button')+' and not '+(w.button||'none'));});
        if(got.level!==want.level||got.next!==want.level)off.push('Level 1 complete is '+(got.level?'':'not ')+'there');}
      L.say(!!got&&off.length===0,T+'TC-HM22f step '+k+', '+say+': "'+want.head+'", '+want.rows[0].n+' "'+want.rows[0].words+'" '+(want.rows[0].button||'no button')+(want.level?', and Level 1 complete':'')+few(off),off);
      if(got){const w=got.rows.filter(r=>r.h>rowMax+0.5).map(r=>r.n+' is '+r.h+' tall'),t=got.rows.filter(r=>r.from!=null&&r.end>r.from+0.5).map(r=>r.n+' ends at '+r.end+', its button starts at '+r.from),s1=[].concat(...got.rows.map(r=>(r.bs||[]).filter(x=>x[0]<43.5||x[1]<43.5).map(x=>r.n+' '+x.join('x'))));
        L.say(got.cut.length===0&&w.length===0&&t.length===0&&s1.length===0,T+'TC-HM22g step '+k+': no words cut, none under a button, buttons 44 or more, rows up to '+Math.max(...got.rows.map(r=>r.h||0))+' of '+rowMax+few(got.cut.concat(w,t,s1)),{cut:got.cut,w,t,s1,rows:got.rows.map(r=>[r.n,r.h,'words end at '+r.end,'buttons from '+r.from])});}
    }catch(e){arm(T+'TC-HM22f step '+k+', '+say+': ',e);}}
  L.say(k===7&&b.errs.length===0,T+'TC-HM22z the plan: zero app errors',b.errs.slice(0,3));await b.close();}

const tapRow=async(b,n,re)=>{const at=await b.page.evaluate(async([n,src])=>{const nm=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&(e.textContent||'').trim()===n&&e.getBoundingClientRect().width>1&&/lines? learned|clean runs|Not learned/.test((e.nextElementSibling||{}).innerText||''));if(!nm)return null;const x=[...nm.parentElement.parentElement.querySelectorAll('button')].find(e=>new RegExp(src).test((e.innerText||'').trim()));if(!x)return null;x.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,200));const r=x.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,t:(x.innerText||'').trim()};},[n,re]);
  if(!at)return '';await b.page.mouse.click(at.x,at.y);await b.settle(1000);return at.t;};
async function learn(){const T='his phone: ',o=op('Italian Game'),v=o.vars[0],b=await start('kunal761','learn');
  try{await put(b,{slate:[o.name]});await toPlan(b);const t=await tapRow(b,o.name,'^(Learn|Practice)$'),s=await see(b);
    L.say(t==='Learn'&&s.name===o.name&&!s.practice&&/Watch the moves/.test(s.card),T+'TC-HM22h a lesson never opened: '+(t||'no button')+' opens it on its card, and asks for no move',s);
    await D.tapBtn(b,/^Watch the moves/,400);await D.toEnd(b);await D.tapBtn(b,/^(\u270b Now I'll try it|Now I'll try it)$/,700);const n=await playOn(b,his(o,o.line));await b.settle(700);const s1=await see(b);
    await leave(b);await toPlan(b);const p=await readPlan(b),r=p&&p.rows[0];
    L.say(/Complete!/.test(n)&&!!r&&r.words==='1 of 4 lines learned'&&r.button==='Learn'&&/^0\/5 learned at this level \u00b7 1 of 4 lines /.test(p.head),T+'TC-HM22h watched, tried and played clean, the plan says "'+(p&&p.head)+'", its row "'+(r&&r.words)+'", and the button is still there ('+((r&&r.button)||'none')+')',{n:n.slice(0,90),r,s1});
    const t2=await tapRow(b,o.name,'^(Learn|Practice)$'),s2=await see(b);
    L.say(t2==='Learn'&&s2.name.includes(v.name)&&!s2.practice&&/Watch the moves/.test(s2.card),T+'TC-HM22h and it opens the next line, '+v.name+', on its first card',s2);
  }catch(e){arm(T+'TC-HM22h ',e);}
  L.say(b.errs.length===0,T+'TC-HM22z the lesson never opened: zero app errors',b.errs.slice(0,3));await b.close();}
async function level(){const T='his phone: ',n=last.split('\u00A7')[0],o=op(n),v=o.vars.find(x=>x.name===last.split('\u00A7')[1]),b=await start('kunal761','level');
  try{await put(b,{slate:FIVE,opened:FIVE,seen:all15,days:day1(all15.slice(0,-1))});await toPlan(b);const p0=await readPlan(b),t=await tapRow(b,n,'^(Learn|Practice)$'),s=await see(b);
    L.say(!!p0&&!p0.level&&/^4\/5 .* 14 of 15 lines/.test(p0.head)&&t==='Practice'&&s.practice&&s.name.includes(v.name),T+'TC-HM22i one line of fifteen left ("'+(p0&&p0.head)+'"): '+(t||'no button')+' starts it, '+s.name,s);
    const end=await playOn(b,his(o,v.line));await b.settle(700);await leave(b);await toPlan(b);const p=await readPlan(b);await b.shot('557-hm22-level');
    L.say(/Complete!/.test(end)&&!!p&&/^5\/5 .* 15 of 15 lines/.test(p.head)&&p.level&&p.next,T+'TC-HM22i played clean, the plan says "'+(p&&p.head)+'" and "Level 1 complete!" ('+(p&&p.level)+')',{end:end.slice(0,90),head:p&&p.head,level:p&&p.level,next:p&&p.next});
  }catch(e){arm(T+'TC-HM22i ',e);}
  L.say(b.errs.length===0,T+'TC-HM22z the last line: zero app errors',b.errs.slice(0,3));await b.close();}
async function choose(){const T='his phone: ',b=await start('kunal761','choose'),got=[],want=[FIVE,["Queen's Gambit",'Caro-Kann Defense','Scandinavian Defense','Ruy L\u00f3pez (Spanish)','Scotch Game']];
  try{for(const days of [{},day1(keys(FIVE[0]).concat(keys(FIVE[1])))]){await put(b,{days});await toPlan(b);await H.tapBtn(b,/you pick for me$/,600);got.push(await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_coachtargets')||'[]');}catch(e){return [];}}));}
    L.say(got[0].join()===want[0].join(),T+'TC-HM22j "you pick for me" puts five sound openings on a new plan: '+got[0].join(', '),got[0]);L.say(got[1].join()===want[1].join(),T+'TC-HM22j and, the first two learned, the next five: '+got[1].join(', '),got[1]);
  }catch(e){arm(T+'TC-HM22j ',e);}
  L.say(b.errs.length===0,T+'TC-HM22z the lessons picked for him: zero app errors',b.errs.slice(0,3));await b.close();}
async function lock(geo){const T=NAME[geo]+': ',b=await start(geo,'lock');
  try{await put(b,{more:{ct_coachfree:'3'}});await b.home();await b.settle(300);await door(b,1000);
    const w=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="acct-why"]');if(!e)return null;const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),l:Math.round(r.left),r:Math.round(r.right),top:Math.round(r.top),b:Math.round(r.bottom),pt:parseFloat(getComputedStyle(e).fontSize),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,hit:!!h&&(h===e||e.contains(h)),vw:innerWidth,vh:innerHeight};});await b.shot('557-hm22-lock-'+geo);
    L.say(!!w&&/^You have used your 3 free looks at your coach\u2019s plan\. It is part of Pro\b/.test(w.t)&&/ Coach mode in New game and your reviews stay free\.$/.test(w.t),T+'TC-HM22k the lock says what is locked and what stays free: "'+(w?w.t:'nothing')+'"',w);
    if(w)L.say(!w.cut&&w.hit&&w.pt>=12&&w.l>=0&&w.r<=w.vw&&w.top>=0&&w.b<=w.vh,T+'TC-HM22k it is whole, on the screen and '+w.pt+' points (from '+w.top+' to '+w.b+' of '+w.vh+')',w);
  }catch(e){arm(T+'TC-HM22k ',e);}
  L.say(b.errs.length===0,T+'TC-HM22z the lock: zero app errors',b.errs.slice(0,3));await b.close();}
async function setup(geo,live){const T=NAME[geo]+(live?', with a game in progress':'')+': ',b=await start(geo,'setup'+(live?'-live':'')),wide=geo==='w1280h800',room=wide||geo==='kunal761';
  try{await put(b,{});if(live){await K.clockGame(b,{bot:'Pip'});await b.move('e2','e4',900);await K.goHome(b);await b.settle(400);await b.tile('Play');await b.settle(600);}else await P.states['setup'](b);await b.settle(300);
    const s=await b.page.evaluate(()=>{const sh=document.querySelector('[data-ct="setup-sheet"]'),sw=document.querySelector('[data-ct="setup-coach"]');if(!sh||!sw)return null;const tx=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim(),r1=(x)=>Math.round(x*10)/10;
      const e=[...sh.querySelectorAll('div,span')].find(x=>x.children.length===0&&/^Notes, hints /.test(tx(x))&&x.getBoundingClientRect().height>1),q=sw.getBoundingClientRect(),r=e&&e.getBoundingClientRect();
      const ck=[...sh.querySelectorAll('div,span')].find(x=>x.children.length===0&&/^3\+1 means /.test(tx(x))&&x.getBoundingClientRect().height>1),kr=ck&&ck.getBoundingClientRect();
      const flat=(e)=>[].concat(...[...e.children].map(c=>getComputedStyle(c).display==='contents'?flat(c):[c]));   // LY27: on a phone held sideways the level, the colour and the clock stand in the two halves by themselves, their wrappers draw no box; their own rows are read
      const rows=flat(sh).filter(c=>c.getAttribute('data-ct')!=='setup-build'&&c.getBoundingClientRect().height>0),off=rows.filter(c=>c.getBoundingClientRect().bottom>innerHeight+0.5).map(c=>tx(c).slice(0,30));
      const st=document.querySelector('[data-ct="setup-start"]'),z=st&&st.getBoundingClientRect(),h=z&&document.elementFromPoint(z.left+z.width/2,z.top+z.height/2);
      return {clock:ck?{l:r1(kr.left),pt:parseFloat(getComputedStyle(ck).fontSize)}:null,t:e?tx(e):'',line:e?{l:r1(r.left),r:r1(r.right),t:r1(r.top),b:r1(r.bottom),pt:parseFloat(getComputedStyle(e).fontSize),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1}:null,sw:{b:r1(q.bottom),h:r1(q.height)},say:sw.getAttribute('aria-label')||'',rows:rows.length,rowNames:rows.map(c=>tx(c).slice(0,24)),off,resume:rows.some(c=>/^Resume your game/.test(tx(c)))||/Resume your game/.test(tx(sh)),start:!!h&&(h===st||st.contains(h)),scroll:sh.parentElement.scrollTop,vw:innerWidth};});
    await b.shot('557-hm22-setup-'+geo+(live?'-live':''));
    if(room)L.say(!!s&&(s.t===LONG||s.t===SHORT)&&!!s.line&&!s.line.cut&&s.line.pt>=12&&s.line.t>=s.sw.b-0.5&&s.line.t<=s.sw.b+8&&s.line.l>=0&&s.line.r<=s.vw+0.5&&(!live||s.resume),T+'TC-HM22l under the Coach mode switch New game says "'+(s&&s.t)+'", whole, '+(s&&s.line&&s.line.pt)+' points',s);
    if(room&&geo==='kunal761')L.say(!!s&&!!s.line&&!!s.clock&&Math.abs(s.line.l-s.clock.l)<=0.5&&s.line.pt===s.clock.pt,T+'TC-HM22l it starts where the clock\'s line under it starts, in the same size ('+(s&&s.line?s.line.l+', '+s.line.pt+' points':'none')+' and '+(s&&s.clock?s.clock.l+', '+s.clock.pt:'none')+')',s);
    if(!room)L.say(!!s&&s.t===''&&/^Coach mode: notes, hints, takebacks and the engine's view while you play$/.test(s.say),T+'TC-HM22m (must not) New game has no line under the switch, whose spoken name is "'+(s&&s.say)+'"',s);
    L.say(!!s&&s.rows>=(wide?2:6)&&s.off.length===0&&s.start&&s.scroll===0,T+'TC-HM22'+(room?'l':'m')+' every row of the sheet is on the screen at rest ('+(s&&s.rows)+' rows'+(s&&s.off.length?', NOT: '+s.off.join(', '):'')+') and Start game is under the finger',s);
  }catch(e){arm(T+'TC-HM22l ',e);}
  L.say(b.errs.length===0,T+'TC-HM22z New game: zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{if(on('lists'))lists();const his1=GEOS.includes('kunal761');if(on('pick')&&his1)await pick();if(on('steps'))for(const g of GEOS)await steps(g);if(on('learn')&&his1)await learn();if(on('level')&&his1)await level();if(on('choose')&&his1)await choose();if(on('lock'))for(const g of GEOS)await lock(g);
  if(on('setup')){if(his1){await setup('kunal761');await setup('kunal761',true);}for(const g of ['w1280h800','kunal','se','w568h320'])if(!process.env.CT_G579_GEOS||GEOS.includes(g))await setup(g);}},'579-the-coach-picks-by-level-and-the-plan-says-its-rule');
