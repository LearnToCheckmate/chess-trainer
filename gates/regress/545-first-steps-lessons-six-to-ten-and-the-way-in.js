'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here. The king of lesson 10 answers from the app's own table of the ending (chess.jsx mateTable), the same on
// every device, and this gate's moves come from the gates' own table (gates/lone-king-table.js); ct_pool '3' keeps the review's workers off.
// gates/regress/545-first-steps-lessons-six-to-ten-and-the-way-in.js - FIRST STEPS, LESSONS 6 TO 10, AND THE WAY IN FOR A BRAND NEW PLAYER. TC-LS31a..z, US-R359.
//
// WHY [#557 batch 18 B9, LS31; jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23; his pick A on question 277, Wed 23 Dec 2026]: the other five lessons of the course -
// taking, and what each piece is worth; check and the three ways out of it; checkmate and stalemate; castling and en passant; a first mate with king and queen against the app's own
// replies - and the way in: for a brand new player only (the blue New here card's own rule) the card on Home opens First steps, the Today card's Next opens the lesson the course is
// on, one small line on lesson 1 ("I know how the pieces move") goes to his first opening, and after lesson 10 the Italian Game is next. For everybody else nothing on Home changes.
// A player who told the welcome that he plays ("I play sometimes", "I'm a strong player") was promised an opening there and keeps today's card (this seat's reading of "brand new").
// WHAT IT READS: the bundle under test (CT_APP); the app's move rules out of chess.jsx (gates/engine-extract.js); the course's words and positions out of lessons.js (window.CTFIRST); the words as they were approved
// (claude/agents/first-steps/first-steps.md); the gates' own table of king and queen against king. gates/drive/first-steps.js says how a step is walked and how lesson 10 is played.
// GEOMETRY: the walk at the sizes gate 544 names (his phone kunal761, 375x667, 320x568, an iPad upright 820x1180, sideways 812x375 with his insets and 568x320); the way in on his
// phone, at 320x568 and on his phone held sideways.
//  node, no browser:
//  (a) DENOMINATOR ten lessons, 22 steps in lessons 6 to 10; the words are the approved ones and the boards the ones the document names;
//  (b) what is right comes from the app's move rules: the pieces to tap and the moves that do it, three times over (here, the page, the document);
//  (c) no wrong tap or wrong move is met with silence; the document's own wrong taps get the document's own lines;
//  at each size, the walk of lessons 6 to 10 (the letters are gate 544's):
//  (e) the board is the Tactics board and does not move; (f) every step comes up with its title, words and pieces; (g) the eye and the bulb; (h) the document's wrong taps and wrong
//  moves get their lines, a wrong move is shown and taken back; (i) each step ends with its own line; (j) the words whole; (k) nothing under 12 points, the buttons 44;
//  (p) lesson 10 is won against the app's own king: a queen put where the king takes it and (on his phone) a move that leaves the king no move are refused with their lines and taken
//      back, a move that wins more slowly is kept, every answer of the king is legal and holds out as long as any could, the bubble's count is the table's, and it ends in checkmate;
//  (q) the end of lesson 10 says the Italian Game is next, and its button opens the Italian Game;
//  the way in:
//  (r) a brand new phone: the welcome's first answer says "you start with First steps: how the pieces move" (it promised the Italian Game); New to chess picked (and Skip for
//      now): Home's card says "New here? Start here", "First steps: how the pieces move" and the approved line,
//      whole and on the screen; a tap opens lesson 1; its Back comes back to Home;
//  (s) the Today card's Next opens the lesson the course is on (lesson 3, two finished), and with the day's lesson done it goes where it went before;
//  (t) lesson 1 shows the small line "I know how the pieces move", 44 to a finger; a tap opens his first lesson, the Italian Game, and the course is his next step no longer: Home's
//      card says "Learn your first opening" again and it and Next open that lesson; so does a finished course (ten of ten);
//  (u) "I play sometimes" and "I'm a strong player" keep today's card and their own first lesson;
//  (v) with any progress saved (a solved puzzle, a mistake card, a learned line, a walkthrough watched, a day banked) Home has no New here card and reads the same box by
//      box whether the course was never opened, is half done or was skipped; HM19 still holds: with one solved puzzle and no lesson started Next opens the first lesson;
//  (w) zero app errors;
//  (x) on his phone, the card tapped BEFORE the lessons file is here (the course's words are in lessons.js since 24 Dec 2026; this gate holds the file back on a context of its own, as gate
//      434 does): the screen says Loading the lessons, the course is not drawn and nothing breaks; when the file comes the course opens on lesson 1 by itself.
//  (y) who is brand new, on his phone and at 320x568 [the orchestrator's finding, 24 Dec 2026: a player with his Chess.com account linked, or with a game finished here, was offered First steps until his
//      first lesson or puzzle]: with nothing learned and no puzzle solved, his own account linked (its games already in the app's own store, so they are read after Home is drawn), one game finished here, or a
//      rated online game: the card says "Learn your first opening", whole, the same from its first frame on, and it and Next open that lesson. MUST NOT: a linked account that he said is somebody else's, and a
//      name typed for which no games came, say nothing of him: the card is the course's.
//  (z) [the last read's lessons-3, 24 Dec 2026, B42] THE TICK COMES WITH THE LAST RIGHT MOVE, on his phone: lessons 1, 9 and 10 end on a line that waits for Go on, and the tick and the day's lesson came only
//      with that tap, or a second later where the end comes by itself. Left right after the last step, lessons 9, 1 and 4 are ticked, count for the day and are not asked again; who stays sees the end, counted once.
//      And (s) and (v), re-keyed by lessons-4: whoever has begun the course finds it by Next, and by Learn in the coach's plan, until it is done, a solved puzzle or not; it was the Italian Game from the second puzzle on.
// CT_G545_CELLS=<a,b> runs some sizes; CT_G545_ONLY=node|walk|leave|wayin|known runs a part (a subset is never the whole gate). CT_G545_SHOT=<path prefix> takes pictures.
// CONTROLS: gates/pairs/jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23.json.
// KNOW ITS LIMIT: see gates/drive/first-steps.js. "Home is the same as before this job" is read here as: the same whatever the course's place is; the tree before is the pairs' side.
// CONTROL-RECORD: 85130d28 2026-12-24 total=6 red=1 scope=env:CT_G545_ONLY=node how=THE PAIRS BREAK 545-a-check-counts-as-checkmate applied to the tree, the lines that need no browser: TC-LS31b red; the same lines on the tree as it stands all pass. The browser lines have no record yet: no browser has run them
// CONTROL-RECORD: e3f09d2f 2026-12-24 total=7 red=1 scope=env:CT_G545_ONLY=known,CT_G545_CELLS=se how=the break 545-a-linked-account-says-nothing-of-him: red, the line of the linked account alone (the card is the course's, and it and Next open it); every other line of (y) green
// CONTROL-RECORD: e3f09d2f 2026-12-24 total=7 red=2 scope=env:CT_G545_ONLY=known,CT_G545_CELLS=se how=the break 545-a-game-finished-here-says-nothing-of-him: red, the lines of the finished game and of the rated online game, no other
// CONTROL-RECORD: e3f09d2f 2026-12-24 total=7 red=1 scope=env:CT_G545_ONLY=known,CT_G545_CELLS=se how=the break 545-somebody-elses-account-counts-as-his: red, the must-not line of the account that is somebody else's, no other. The tree itself: 13 of 13 at kunal761 and se
// CONTROL-RECORD: 77aa1732 2026-12-25 total=11 red=4 scope=trial:baaa43a0c2b3 how=#557 LS31 (batch 18, B33), the break 545-the-way-out-lies-under-the-fold, CT_G545_CELLS=se CT_G545_ONLY=wayin: the small line at 126 to 144 with 0 to a finger, as the check round of 24 Dec 2026 read it, and the three lines after it. The tree itself: 11 of 11
const L=require('../lib');
const F=require('../drive/first-steps');
const H=require('../drive/home');
const TC='TC-LS31',FROM=6,TO=10,STEPS=22;
const CELLS=[{tag:'kunal761',all:true,roomy:true,way:'all',known:true},{tag:'w375h667',roomy:true},{tag:'se',way:'new',known:true},{tag:'w820h1180',roomy:true,type:[18,25] /* batch 18 LY37 (B20; his A on question 282, gate 591): what he reads on an upright iPad is 17 to 20 points */},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47',roomy:true,way:'new'},{tag:'w568h320'}];
const ONLY=(process.env.CT_G545_CELLS||'').split(',').filter(Boolean),PART=process.env.CT_G545_ONLY||'',SHOT=process.env.CT_G545_SHOT||'';
const CARD=['New here? Start here','First steps: how the pieces move \u2192','Ten short lessons, two minutes each. You move the pieces yourself from the first tap.'];
const OLD=['New here? Start here','Learn your first opening \u2192','Two minutes, move by move. Then play it yourself from memory.'];
const NAMES=['Italian Game','Queen\'s Gambit','Sicilian Defense'];
const says=(c,want)=>!!c&&c.lines.length===want.length&&c.lines.every((x,i)=>i?x===want[i]:x.toLowerCase()===want[i].toLowerCase());   // the card's first line is drawn in capitals
// Home and what is over it: the cards by their words, a lesson by its name, the course by its board. A card counts only when the point at its middle meets it.
const LOOK=(b)=>b.page.evaluate((NAMES)=>{const tx=e=>(e.innerText||'').replace(/\s+/g,' ').trim(),r1=x=>Math.round(x*10)/10;
  const front=e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return null;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return null;const h=document.elementFromPoint(x,y);return h&&(h===e||e.contains(h))?{x,y,l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom)}:null;};
  const on=e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;};
  const btns=[...document.querySelectorAll('button')];const card=re=>{for(const e of btns){const t=tx(e);if(!re.test(t))continue;const p=front(e);if(p)return Object.assign({txt:t,lines:[...e.children].map(tx),cut:[...e.children].some(c=>c.scrollWidth>c.clientWidth+1)},p);}return null;};
  const leaf=[...document.querySelectorAll('div,span,h1,h2,h3,b')].filter(e=>e.children.length===0&&on(e));const nm=[...document.querySelectorAll('[data-ct="lesson-name"]')].filter(on).map(tx)[0]||null;
  const bd=document.querySelector('[data-ct="fs-board"]'),title=[...document.querySelectorAll('[data-ct="top-title"]')].filter(on).map(tx);
  return {today:card(/Today [0-3] of 3/),nh:card(/^New here\? Start here/i),name:nm||[...new Set(leaf.map(tx).map(t=>t.replace(/\u2019/g,'\'')).filter(t=>NAMES.includes(t)))][0]||null,discover:leaf.some(e=>/^What do you want to learn\?$/.test(tx(e))&&!!front(e)),
    course:!!bd&&on(bd)&&title.includes('First steps'),roadmap:leaf.some(e=>/^\d+ of \d+ ranks reached/.test(tx(e))&&!!front(e)),welcome:!!btns.find(e=>/New to chess(?!\?)/.test(tx(e))&&front(e)),vw:innerWidth,vh:innerHeight,place:localStorage.getItem('ct_firststeps'),ll:localStorage.getItem('ct_lastlesson')};},NAMES);
// Home box by box: every button and every line of words that is drawn in the Home layer, with where it stands
const BOXES=(b)=>b.page.evaluate(()=>{const h=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');if(!h)return null;const r1=x=>Math.round(x*2)/2;const out=[];const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let x;
  while((x=w.nextNode())){const t=(x.textContent||'').replace(/\s+/g,' ').trim();if(!t)continue;const g=document.createRange();g.selectNodeContents(x);const q=g.getBoundingClientRect();if(q.width<1||q.height<1)continue;out.push(t+' @'+r1(q.left)+','+r1(q.top)+' '+r1(q.width)+'x'+r1(q.height));}
  for(const e of h.querySelectorAll('button')){const q=e.getBoundingClientRect();if(q.width>1)out.push('['+r1(q.left)+','+r1(q.top)+' '+r1(q.width)+'x'+r1(q.height)+']');}return out;});
// ── TWO PARTS AT A TIME [batch 18, B60, 25 Dec 2026, #557] ── the second machine stopped this test at its 900 seconds, alone and with nothing else running, at step 18 of 22 of the last size: twelve browsers one after
// another, nearly all of it this file's fixed waits with the machine idle. Each part of each size is a block of gates/drive/stage.js now, two wide, in the order they always ran in and through the same steps, and a tap is
// read when the page has answered it and not after a time (first-steps.js, until and drawn; left and home here). No L.say line is changed. CT_STAGE_SERIAL=1 runs one part at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
// Home's Today card is under a finger, or no longer; ms is how long after the tap it was read before
const HOME=()=>[...document.querySelectorAll('button')].some(e=>{if(!/Today [0-3] of 3/.test(e.innerText||''))return false;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&(h===e||e.contains(h));});
const home=async(b,ms)=>{const t0=Date.now();await F.until(b,HOME,null,ms,200);await F.pace(b,t0);},left=async(b,ms)=>{const t0=Date.now();while(Date.now()-t0<ms&&await b.page.evaluate(HOME))await b.settle(40);await b.settle(250);await F.pace(b,t0);};
L.run(async()=>{
  const N=(!PART||PART==='node')?F.node({tc:TC,from:FROM,to:TO}):{D:F.words()};
  if(PART==='node'){L.note('CT_G545_ONLY=node: the browser lines were not run');return;}
  if(!N){L.say(false,TC+'f the document or the app could not be read, so nothing was walked');return;}
  await L.serve();   // two first launches at once would each start the bundle's server
  for(const cell of CELLS){if(ONLY.length&&!ONLY.includes(cell.tag))continue;const T=cell.tag+' ',ins=(cell.ins||'0,0,0,0').split(',').map(Number);const base=Object.assign({geo:cell.geo||cell.tag},cell.ins?{realInsets:cell.ins}:{});
    // ════════ the walk of lessons 6 to 10 ════════
    if(!PART||PART==='walk')ST.play('walk '+cell.tag,async()=>{
      const b=await L.launch(Object.assign({},base,{name:'g545-'+cell.tag,store:{ct_pool:'3',ct_firststeps:JSON.stringify({l:5,s:0,d:[0,1,2,3,4]})}}));await b.open();await b.settle(500);
      const pic=SHOT?(n)=>b.page.screenshot({path:SHOT+'-'+cell.tag+'-'+n+'.png'}):null;
      const tac=await F.tacticsBoard(b);await F.openCourse(b);let r=await F.READ(b);
      L.say(!!tac&&r.title==='First steps'&&r.head===F.E.FSTEPS[5].steps[0].head&&F.countSays(r,6),TC+'f '+T+'PRECONDITION with five lessons finished the course opens on lesson 6 ("'+r.head+'", "'+r.navTxt+'")',{head:r.head,nav:r.navTxt});
      if(r.board){const W=await F.walk(b,{from:FROM,to:TO,all:!!cell.all,roomy:!!cell.roomy,type:cell.type,ins,D:N.D,pic,play:F.play});
        F.sayWalk(W,{tc:TC,T,tac,steps:STEPS,lessons:TO-FROM+1,span:'lessons 6 to 10',roomy:!!cell.roomy,type:cell.type});
        L.say(W.playN>=(cell.all?12:8)&&W.play.length===0,TC+'p '+T+'lesson 10 is won against the app\'s own king: a queen put where the king takes it'+(cell.all?' and a move that leaves it no move are':' is')+' refused and taken back, a slower winning move is kept, every answer of the king is legal and holds out as long as any could, and the count is the table\'s ('+W.playN+' readings)'+(W.play.length?' - '+W.play.length+' wrong':''),W.play.slice(0,8));
        const e=W.lastEnd;let it=null;if(e&&e.go&&e.go.txt==='Italian Game \u203a'){await F.tapCt(b,'fs-go',1500);it=await LOOK(b);}
        L.say(!!e&&e.words===F.E.FSTEPS[9].end&&!!it&&it.name==='Italian Game'&&!it.course,TC+'q '+T+'the end of lesson 10 says "'+(e?e.words:'')+'", and its button opens '+(it?(it.name||'no lesson'):'nothing'),{end:e&&e.words,go:e&&e.go,name:it&&it.name});}
      L.say(b.errs.length===0,TC+'w '+T+'zero app errors in the walk',b.errs.slice(0,3));await b.close();});
    // ════════ z: the tick comes with the last right move ════════
    if(cell.way==='all'&&(!PART||PART==='leave'))ST.play('left at the end '+cell.tag,async()=>{const S=F.E.FSTEPS,day=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');})();
      const b=await L.launch(Object.assign({},base,{name:'g545z-'+cell.tag,store:{ct_pool:'3',ct_welcome:'new'}}));await b.open();
      const kept=()=>b.page.evaluate(()=>{const j=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};return {fs:j('ct_firststeps'),d3:j('ct_daily3'),daily:j('ct_daily')};});
      const last=async(l)=>{const st=S[l].steps[S[l].steps.length-1];let g=F.game(st.fen||st.boards[0]);   // the last step, done right by the gate's own reading of the rules
        if(st.k==='men'){for(const [t] of st.ask)for(const s of F.men(g,'w',t))await F.tapSq(b,s,120);}
        else if(st.k==='do'){const m=F.legal(g).find(m=>F.does(st,g,m));await F.tapSq(b,F.SQ(m.fr,m.fc),200);await F.tapSq(b,F.SQ(m.tr,m.tc),200);}
        else if(st.k==='go'){let at=st.at;for(const t of F.way(g,st.at,st.to)){await F.tapSq(b,at,150);await F.tapSq(b,t,150);at=t;}}return st;};
      const at=async(l)=>{await b.page.evaluate(([l,s])=>{for(const k of ['ct_daily3','ct_daily'])localStorage.removeItem(k);localStorage.setItem('ct_firststeps',JSON.stringify({l,s,d:Array.from({length:l},(_,i)=>i)}));},[l,S[l].steps.length-1]);await b.open();await b.settle(400);await F.openCourse(b);return F.READ(b);};
      const ends=S.map((x,i)=>x.steps[x.steps.length-1].then?i+1:0).filter(Boolean);L.say(ends.join()==='1,9,10',TC+'z node DENOMINATOR the lessons whose last step waits for Go on: '+ends.join(', '),ends);
      for(const l of [8,0,3]){const T2=T+'lesson '+(l+1)+(S[l].steps[S[l].steps.length-1].then?', whose last step waits for Go on: ':', whose end comes by itself: ');let r0=null,k0=null,k=null,r1=null,r2=null,err=null;
        try{r0=await at(l);k0=await kept();await last(l);await b.settle(250);r1=await F.READ(b);await F.tapCt(b,'fs-back',500);k=await kept();await F.openCourse(b);r2=await F.READ(b);}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
        const st=S[l].steps[S[l].steps.length-1];L.say(!err&&!!r0&&r0.head===st.head&&!!k0.fs&&!k0.fs.d.includes(l)&&!(k0.d3&&k0.d3.lesson)&&!!r1&&r1.head===st.head,TC+'z '+T2+'PRECONDITION its last step ("'+st.head+'") is done right and he is still on it, not ticked before',{err,r0:r0&&r0.head,r1:r1&&r1.head,k0});
        L.say(!!k&&!!k.fs&&k.fs.d.includes(l)&&!!k.d3&&k.d3.date===day&&k.d3.lesson===1,TC+'z '+T2+'he leaves there, and it is ticked and counts as today\'s lesson'+(k&&k.fs&&k.fs.d.includes(l)?'':' - NOT: the ticks are '+JSON.stringify(k&&k.fs&&k.fs.d)),k);
        L.say(!!r2&&r2.head===S[l+1].steps[0].head,TC+'z '+T2+'opened again, the course goes on with lesson '+(l+2)+' ("'+(r2?r2.head:'')+'")',{head:r2&&r2.head});}
      {let k=null,r=null,err=null;try{await at(3);await last(3);await b.settle(1900);r=await F.READ(b);k=await kept();}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
        L.say(!err&&!!r&&r.head==='Lesson 4 is done'&&!!k.daily&&k.daily.count===1&&k.d3.lesson===1&&k.fs.d.join()==='0,1,2,3',TC+'z '+T+'who stays sees the end of the lesson, and it is counted once',{err,head:r&&r.head,k});}
      L.say(b.errs.length===0,TC+'w '+T+'zero app errors where a lesson is left at its end',b.errs.slice(0,3));await b.close();});
    // ════════ the way in ════════
    if(cell.way&&(!PART||PART==='wayin'))ST.play('the way in '+cell.tag,async()=>{
      const b=await L.launch(Object.assign({},base,{name:'g545w-'+cell.tag,welcome:true,store:{ct_pool:'3'}}));await b.open();await b.settle(400);
      const reset=async(store)=>{await b.page.evaluate((o)=>{const k2={};for(const k of ['ct_safe','ct_engdet','ct_pool','ct_fullh']){const v=localStorage.getItem(k);if(v!=null)k2[k]=v;}localStorage.clear();for(const k in k2)localStorage.setItem(k,k2[k]);for(const k in o)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));},store||{});await b.open();await b.page.waitForFunction(()=>!!window.__ctLessonsLoaded,null,{timeout:15000}).catch(()=>L.note(T+'the lessons did not load in 15 s'));await b.settle(400);};
      const pick=async(words)=>{await b.page.locator('[data-ct="welcome"] button',{hasText:words}).first().click();await F.until(b,()=>{const e=document.querySelector('[data-ct="welcome"]');return !e||e.getBoundingClientRect().width<2;},null,700,300);};
      const tap=async(c)=>{await b.page.mouse.click(c.x,c.y);await left(b,1200);};
      const where=(m)=>(m.today?'Home':m.course?'First steps':m.name?'the lesson '+m.name:m.discover?'Discover':m.roadmap?'the puzzles':'nothing known');
      const whole=(c,m)=>!!c&&!c.cut&&c.l>=ins[2]-0.5&&c.r<=m.vw-ins[3]+0.5&&c.t>=ins[0]-0.5&&c.b<=m.vh-ins[1]+0.5;
      const closeLesson=async()=>{await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(g)g.click();});await b.settle(500);
        const ok=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button[aria-label="Close lesson"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2;});if(!x)return false;x.click();return true;});await home(b,900);return ok;};
      for(const words of cell.way==='all'?['New to chess','Skip for now']:['New to chess']){const P=T+'"'+words+'": ';
        // r: the welcome's own words for a brand new player, then the card, the course, Back
        await reset();const wl=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="welcome"] button')].map(e=>(e.innerText||'').replace(/\s+/g,' ').trim()));
        if(words==='New to chess')L.say(wl.some(t=>/New to chess/.test(t)&&/Gentle computer, and you start with First steps: how the pieces move$/.test(t))&&!wl.some(t=>/New to chess/.test(t)&&/Italian Game/.test(t))&&wl.some(t=>/Queen.s Gambit$/.test(t))&&wl.some(t=>/Sicilian Defense$/.test(t)),TC+'r '+P+'the welcome says where each answer starts: New to chess with First steps (it promised the Italian Game, which is no longer first), the other two with their openings',wl);
        await pick(words);let h=await LOOK(b);if(SHOT)await b.page.screenshot({path:SHOT+'-'+cell.tag+'-home-new.png'});
        L.say(!h.welcome&&!!h.today&&/Start a streak/.test(h.today.txt)&&says(h.nh,CARD)&&whole(h.nh,h),TC+'r '+P+'Home\'s card for a brand new player says "'+(h.nh?h.nh.lines.join('" / "'):'(no card)')+'", whole and on the screen',{nh:h.nh,today:h.today&&h.today.txt});
        let a=null,r=null,back=null;if(h.nh){await tap(h.nh);a=await LOOK(b);r=await F.READ(b);if(SHOT)await b.page.screenshot({path:SHOT+'-'+cell.tag+'-lesson-1-from-home.png'});await F.tapCt(b,'fs-back',0);await home(b,700);back=await LOOK(b);}
        L.say(!!a&&a.course&&!a.today&&!!r&&r.head===F.E.FSTEPS[0].steps[0].head&&/^Lesson 1 of 10/.test(r.navTxt||'')&&!!back&&!!back.today&&!!back.nh&&!back.discover,TC+'r '+P+'a tap on it opens '+(a?where(a):'nothing')+' at "'+(r?r.head:'')+'", and its Back comes back to '+(back?where(back):'nothing'),{a:a&&where(a),head:r&&r.head,back:back&&where(back)});
        // t: the small line on lesson 1
        const sk=r&&r.skip;L.say(!!sk&&sk.txt==='I know how the pieces move'&&sk.met&&sk.reach>=43.5&&sk.l>=ins[2]-0.5&&sk.r<=h.vw-ins[3]+0.5,TC+'t '+P+'lesson 1 shows the small line "'+(sk?sk.txt:'(none)')+'", '+(sk?sk.reach:0)+' to a finger',{sk});
        let s=null,cl=false,after=null;if(back&&back.nh){await tap(back.nh);if(await F.tapCt(b,'fs-skip',0)){await F.until(b,()=>!document.querySelector('[data-ct="fs-board"]')&&[...document.querySelectorAll('[data-ct="lesson-name"]')].some(e=>e.getBoundingClientRect().width>1),null,1500,300);s=await LOOK(b);cl=await closeLesson();after=await LOOK(b);}}
        const k=(()=>{try{return JSON.parse((s&&s.place)||'null');}catch(e){return null;}})();
        L.say(!!s&&s.name==='Italian Game'&&!s.course&&!s.today&&!!k&&k.k===1,TC+'t '+P+'a tap on it opens '+(s?where(s):'nothing')+', and the course is written down as known ('+(s?s.place:'')+')',{s:s&&where(s),place:s&&s.place});
        L.say(cl&&!!after&&!!after.today&&says(after.nh,OLD),TC+'t '+P+'closing that lesson comes back to Home, where the card says "'+(after&&after.nh?after.nh.lines[1]:'(no card)')+'" again',{after:after&&after.nh});
        let c2=null;if(after&&after.nh){await tap(after.nh);c2=await LOOK(b);}
        L.say(!!c2&&c2.name==='Italian Game'&&!c2.course,TC+'t '+P+'and that card opens '+(c2?where(c2):'nothing')+', as before this job',{c2:c2&&where(c2)});}
      // s: the Today card's Next, on the lesson the course is on
      {await reset({ct_welcome:'new',ct_firststeps:{l:1,s:0,d:[0]},'chesstrainer.progress.v1':{solved:{g0:1,g1:1},streak:2,best:2,xp:120,online:0,onlineIds:{}}});const h0=await LOOK(b);let a0=null,r0=null;if(h0.today){await tap(h0.today);a0=await LOOK(b);r0=a0.course?await F.READ(b):null;}
        L.say(!!h0.today&&!!a0&&a0.course&&!!r0&&/^Lesson 2 of 10/.test(r0.navTxt||''),TC+'s '+T+'the day after his first lesson and its two puzzles Next opens '+(a0?where(a0):'nothing')+(r0?', "'+r0.navTxt+'"':''),{a:a0&&where(a0)});}
      {await reset({ct_welcome:'new',ct_firststeps:{l:1,s:6,d:[0,1]}});const h=await LOOK(b);let a=null,r=null;if(h.today){await tap(h.today);a=await LOOK(b);r=await F.READ(b);}
        L.say(!!h.nh&&h.nh.lines[1]===CARD[1]&&!!a&&a.course&&!!r&&r.head===F.E.FSTEPS[2].steps[0].head&&/^Lesson 3 of 10/.test(r.navTxt||''),TC+'s '+T+'with two lessons finished the Today card\'s Next opens '+(a?where(a):'nothing')+' on lesson 3 ("'+(r?r.head:'')+'", "'+(r?r.navTxt:'')+'")',{a:a&&where(a),head:r&&r.head});
        const d=new Date(),day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
        await reset({ct_welcome:'new',ct_firststeps:{l:1,s:6,d:[0,1]},ct_daily3:{date:day,lesson:1,puz:0},ct_daily:{date:day,count:1,streak:1}});const h2=await LOOK(b);let a2=null;if(h2.today){await tap(h2.today);a2=await LOOK(b);}
        L.say(!!h2.today&&/Today 1 of 3/.test(h2.today.txt)&&!!a2&&!a2.course&&!a2.today,TC+'s '+T+'with the day\'s lesson done Next goes on to the puzzles, as before ('+(a2?where(a2):'nothing')+'; the card "'+(h2.today?h2.today.txt.slice(0,40):'')+'")',{a2:a2&&where(a2)});}
      if(cell.way==='all'){
        // t: a finished course
        await reset({ct_welcome:'new',ct_firststeps:{l:9,s:3,d:[0,1,2,3,4,5,6,7,8,9]}});{const h=await LOOK(b);let a=null,n=null;if(h.today){await tap(h.today);a=await LOOK(b);}await reset({ct_welcome:'new',ct_firststeps:{l:9,s:3,d:[0,1,2,3,4,5,6,7,8,9]}});const h2=await LOOK(b);if(h2.nh){await tap(h2.nh);n=await LOOK(b);}
          L.say(says(h.nh,OLD)&&!!a&&a.name==='Italian Game'&&!!n&&n.name==='Italian Game',TC+'t '+T+'with ten of ten finished the card says "'+(h.nh?h.nh.lines[1]:'(no card)')+'", and it and Next open the Italian Game ('+(a?where(a):'nothing')+', '+(n?where(n):'nothing')+')',{a:a&&where(a),n:n&&where(n)});}
        // u: the welcome's two other answers
        for(const [words,want] of [['I play sometimes','Queen\'s Gambit'],['a strong player','Sicilian Defense']]){await reset();await pick(words);const h=await LOOK(b);let a=null;if(h.nh){await tap(h.nh);a=await LOOK(b);}
          L.say(says(h.nh,OLD)&&!!a&&a.name===want&&!a.course,TC+'u '+T+'"'+words+'": the card says "'+(h.nh?h.nh.lines[1]:'(no card)')+'" and opens '+(a?where(a):'nothing')+', the lesson the welcome promised',{a:a&&where(a)});}
        // v: progress saved - no New here card, and Home the same box by box whatever the course's place
        const now=Date.now(),day=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');})();
        const CARD1=[{fen:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',uci:'e7e5',played:'a7a6',label:'Mistake'}];
        const SAVED=[['a solved puzzle',{'chesstrainer.progress.v1':{solved:{g0:1},streak:1,best:1,xp:60,online:0,onlineIds:{}}}],['a mistake card',{ct_mymistakes:CARD1}],
          ['a learned line',{ct_train:{'Italian Game':{learned:true,reps:1,last:now,due:now+864e5}}}],['a walkthrough watched',{ct_demodone:'1'}],['a day banked',{ct_learnprog:{'Italian Game':{days:[day],bseq:1}}}]];
        const PLACES=[['never opened',null],['half done',{l:3,s:1,d:[0,1,2]}],['skipped',{l:0,s:0,d:[],k:1}]];const diff=[];let seen=0;
        for(const [nm,st] of SAVED){const got=[];for(const [pn,pl] of PLACES){await reset(Object.assign({ct_welcome:'new'},st,pl?{ct_firststeps:pl}:{}));const h=await LOOK(b);if(h.nh)diff.push(nm+', the course '+pn+': the New here card is up');if(!h.today)diff.push(nm+', the course '+pn+': Home is not up');got.push(JSON.stringify(await BOXES(b)));seen++;}
          if(got[1]!==got[0])diff.push(nm+': Home with the course half done is not Home with the course never opened');if(got[2]!==got[0])diff.push(nm+': Home with the course skipped is not Home with the course never opened');if(got[0].length<200)diff.push(nm+': Home was not read');}
        L.say(seen===SAVED.length*PLACES.length&&diff.length===0,TC+'v '+T+'with progress saved ('+SAVED.map(x=>x[0]).join(', ')+') Home has no New here card and is the same box by box whether the course was never opened, is half done or was skipped ('+seen+' Homes read)',diff.slice(0,6));
        // HM19 holds: one solved puzzle, no lesson started
        await reset(Object.assign({ct_welcome:'new',ct_firststeps:{l:3,s:1,d:[0,1,2]}},SAVED[0][1]));{const h=await LOOK(b);let a=null;if(h.today){await tap(h.today);a=await LOOK(b);}
          const r=a&&a.course?await F.READ(b):null;L.say(!h.nh&&!!a&&a.course&&!!r&&/^Lesson 4 of 10/.test(r.navTxt||''),TC+'v '+T+'with a solved puzzle and the course half done Home has no New here card, and Next opens '+(a?where(a):'nothing')+(r?', "'+r.navTxt+'"':'')+': the course he has begun is his next lesson until it is done',{a:a&&where(a),nav:r&&r.navTxt});}
        // and the coach's plan sends him to the same lesson: its row of the day, with the two puzzles done and the lesson to go
        {await reset(Object.assign({ct_welcome:'new',ct_firststeps:{l:3,s:1,d:[0,1,2]},ct_daily3:{date:day,lesson:0,puz:2},ct_daily:{date:day,count:2,streak:1}},SAVED[0][1]));await F.tapWords(b,'^\\u{1F393} .* open$',1200);const row=await F.tapWords(b,'^Learn$',1200,'Today 2 of 3: a lesson to go');const a=await LOOK(b),r=a&&a.course?await F.READ(b):null;L.say(row&&!!a&&a.course&&!!r&&/^Lesson 4 of 10/.test(r.navTxt||''),TC+'v '+T+'and Learn in the coach\'s plan, on the day\'s row, opens the same lesson, '+(a?where(a):'nothing')+(r?', "'+r.navTxt+'"':''),{a:a&&where(a)});}
        await reset(Object.assign({ct_welcome:'new'},SAVED[0][1]));{const h=await LOOK(b);let a=null;if(h.today){await tap(h.today);a=await LOOK(b);}
          L.say(!h.nh&&!!a&&a.name==='Italian Game'&&!a.course&&!a.discover,TC+'v '+T+'HM19 holds: with one solved puzzle, no lesson started and the course never opened, Next opens '+(a?where(a):'nothing')+' (the first lesson, not the course and not Discover)',{a:a&&where(a)});}}
      L.say(b.errs.length===0,TC+'w '+T+'zero app errors on the way in',b.errs.slice(0,3));await b.close();});
    // x: the card tapped before the lessons file is here. The file is held on this launch's own context; no service worker, so the one request held is the app's own (gate 434's way)
    if(cell.way==='all'&&(!PART||PART==='wayin'))ST.play('the lessons late '+cell.tag,async()=>{const b2=await L.launch(Object.assign({},base,{name:'g545x-'+cell.tag,store:{ct_pool:'3',ct_welcome:'new'}}));const net={hold:true,held:[],n:0};
        await b2.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;}catch(e){}});
        await b2.ctx.route(/\/lessons\.js(\?.*)?$/,async(r)=>{net.n++;if(net.hold)await new Promise(ok=>net.held.push(ok));await r.continue().catch(()=>{});});
        await b2.open();await b2.settle(900);const WAIT=()=>b2.page.evaluate(()=>{const w=document.querySelector('[data-ct="lessons-wait"]'),bd=document.querySelector('[data-ct="fs-board"]');const up=e=>!!e&&e.getBoundingClientRect().width>1;
          return {wait:up(w),state:w?w.getAttribute('data-state'):null,text:w?(w.innerText||'').replace(/\s+/g,' ').trim():'',board:up(bd),loaded:!!window.__ctLessonsLoaded};});
        const h=await LOOK(b2),w0=await WAIT();let w1=null,w2=null,a=null,r=null;
        L.say(says(h.nh,CARD)&&!w0.loaded&&!w0.wait&&net.n>=1,TC+'x '+T+'DENOMINATOR with the lessons file held back ('+net.n+' request out, not answered) Home is up with the card for a brand new player, and nothing says Loading yet',{nh:h.nh&&h.nh.lines,w0,n:net.n});
        if(h.nh){await b2.page.mouse.click(h.nh.x,h.nh.y);await b2.settle(1200);w1=await WAIT();
          net.hold=false;net.held.splice(0).forEach(f=>f());await b2.page.waitForFunction(()=>!!window.__ctLessonsLoaded,null,{timeout:15000}).catch(()=>{});await b2.settle(900);w2=await WAIT();a=await LOOK(b2);r=await F.READ(b2);}
        L.say(!!w1&&w1.wait&&/Loading the lessons/.test(w1.text)&&!w1.board&&!w1.loaded,TC+'x '+T+'a tap on the card before the lessons file is here: the screen says "'+(w1?w1.text.slice(0,40):'')+'" and the course is not drawn',{w1});
        L.say(!!w2&&w2.loaded&&!w2.wait&&w2.board&&!!a&&a.course&&!!r&&r.head===F.E.FSTEPS[0].steps[0].head&&/^Lesson 1 of 10/.test(r.navTxt||''),TC+'x '+T+'when the file comes the course opens by itself on lesson 1 ("'+(r?r.head:'')+'", "'+(r?r.navTxt:'')+'")',{w2,head:r&&r.head});
        L.say(b2.errs.length===0,TC+'x '+T+'zero app errors with the file late',b2.errs.slice(0,3));await b2.close();});
    // ════════ who is brand new ════════
    if(cell.known&&(!PART||PART==='known'))ST.play('who is new '+cell.tag,async()=>{
      const b=await L.launch(Object.assign({},base,{name:'g545y-'+cell.tag,store:{ct_pool:'3',ct_welcome:'new'}}));
      await b.ctx.addInitScript(()=>{const S=window.__g545y=[];const t=()=>{const e=document.querySelector('[data-ct="home-newhere"]'),x=e&&e.children[1]?(e.children[1].textContent||'').trim():'';if(x&&S[S.length-1]!==x)S.push(x);requestAnimationFrame(t);};requestAnimationFrame(t);});   // every heading the card has had since the page began
      await b.open();
      const begin=async(st,n)=>{await b.page.evaluate((o)=>{for(const k of Object.keys(localStorage))if(!/^ct_(safe|engdet|pool|fullh)$/.test(k))localStorage.removeItem(k);for(const k in o)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));},Object.assign({ct_welcome:'new'},st));
        for(let i=0;i<n;i++){await b.open();await b.page.waitForFunction(()=>!!window.__ctLessonsLoaded,null,{timeout:15000}).catch(()=>L.note(T+'the lessons did not load in 15 s'));await b.settle(500);}   // 2: the first start moves the account's games into the app's own store, so the second is the one he has every day
        const h=await LOOK(b);return Object.assign(h,await b.page.evaluate(()=>({heads:window.__g545y.slice(),moved:localStorage.getItem('ct_acctgames')==null})));};
      const at=(m)=>(m.today?'Home':m.course?'First steps':m.name?'the lesson '+m.name:m.discover?'Discover':'nothing known'),go=async(c)=>{if(!c)return 'nothing';await b.page.mouse.click(c.x,c.y);await left(b,1300);return at(await LOOK(b));};
      const theirs=Object.assign({},H.LINKED,{ct_acctmine:{'cc:example-player':false}});
      for(const [nm,st,known] of [['his own Chess.com account is linked, with a game',H.LINKED,true],['he has finished a game here',H.played(),true],['he has finished a rated online game',{ct_rating:{r:1210,n:1}},true],
          ['the account that is linked is somebody else\'s',theirs,false],['he has typed a Chess.com name, and no games came',{ct_ccuser:'example-player'},false]]){
        const want=known?OLD:CARD,to=known?'the lesson Italian Game':'First steps',h=await begin(st,2),c=h.nh,ok=!!c&&!c.cut&&c.l>=-0.5&&c.r<=h.vw+0.5&&c.t>=-0.5&&c.b<=h.vh+0.5;if(SHOT&&st===H.LINKED)await b.page.screenshot({path:SHOT+'-'+cell.tag+'-home-linked.png'});
        const a=await go(c),h2=await begin(st,1),n=await go(h2.today);
        L.say(says(c,want)&&ok&&h.moved&&h.heads.length===1&&h.heads[0]===want[1]&&a===to&&n===to,TC+'y '+T+'nothing learned and no puzzle solved, '+(known?'but ':'(must not) and ')+nm+': the card says "'+(c?c.lines[1]:'(no card)')+'", '+(ok?'whole, ':'NOT WHOLE, ')+
          'from its first frame on ('+h.heads.join(' / ')+'), it opens '+a+' and Next opens '+n,{nh:c,heads:h.heads,moved:h.moved,a,n});}
      L.say(b.errs.length===0,TC+'y '+T+'zero app errors',b.errs.slice(0,3));await b.close();});
  }
  await ST.all();
},'545-first-steps-lessons-six-to-ten-and-the-way-in');
