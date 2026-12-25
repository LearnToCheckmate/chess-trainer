'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here (Discover, Tactics and the course's own page, whose answers come from the app's move rules); ct_pool '3'
// keeps the review's workers off.
// gates/regress/544-first-steps-lessons-one-to-five.js - FIRST STEPS: A NEW PLAYER LEARNS HOW THE PIECES MOVE BY TAPPING AND MOVING, LESSONS 1 TO 5. TC-LS30a..o, US-R358.
//
// WHY [#557 batch 18 B9, LS30; jobs/first-steps-lessons-one-to-five-2026-12-23; his pick A on question 277, Wed 23 Dec 2026: "Yes, ten short lessons where you learn by moving
// the pieces"]: nothing in the app taught how a piece moves - New to chess opened the Italian Game. The course is ten lessons of about two minutes on the Tactics page's layout: one line
// at the top, the words in the white bubble, the board full size in the same place, then the bulb, the eye and Flip, then Previous, "Lesson 4 of 10" and Next. This gate holds the
// page and lessons 1 to 5 (the board and the squares; rook, bishop and queen; the king; the knight; the pawn, and becoming a queen); gate 545 holds lessons 6 to 10 and the way in.
// WHAT IT READS: the bundle under test (CT_APP); the app's move rules out of chess.jsx (gates/engine-extract.js); the course's words and positions out of lessons.js (window.CTFIRST;
// CT_LESSONS names another copy), where they live since 24 Dec 2026 so that the bundle Home waits for does not carry them; and the words as they were approved
// (claude/agents/first-steps/first-steps.md). gates/drive/first-steps.js holds the three to one another and says how a step is walked.
// GEOMETRY: the sizes the job names - his phone (kunal761, R19), 375x667, 320x568 (se), an iPad upright (820x1180), and sideways his phone with its real insets (812x375,
// 0,21,47,47) and 568x320. THE ENGINE BRANCH: see the first line.
//  node, no browser:
//  (a) DENOMINATOR ten lessons in the app and in the document, 25 steps in lessons 1 to 5; every title, sentence, bulb line and last line is the approved one, and every board is the
//      one the document names; the words and positions are read from the lessons file, none of their sentences stands in the app's own source, and the app's count (FS_N) is the file's;
//  (b) what is right comes from the app's move rules: the squares to tap, the fewest moves - counted here from the rules, counted by the page, and written in the document;
//  (c) no wrong tap is met with silence: every square that is not right gets a line of its own; the document's own wrong taps get the document's own lines;
//  at each size, in a browser:
//  (d) PRECONDITION Discover shows First steps beside Read chess notation, both whole, 44 or more tall and under a finger; a tap opens lesson 1 at its first step;
//  (e) the board is the Tactics board's box, and it does not move through the whole walk;
//  (f) every step comes up with its title, its words and its pieces;
//  (g) the eye lights what is right and nothing else, and the bulb says the document's line;
//  (h) a wrong tap gets the document's line in the red ink, counts nothing and marks its square (every wrong tap of the document on his phone, the first of each step elsewhere);
//  (i) done right the count runs up ("3 of 8 found"), each step ends with its own line, a line to read waits for Go on, the others go on by themselves; each lesson ends with its
//      last line and Next lesson;
//  (j) the words are 14 points on 18 (on the iPad 18 on 25, LY37) and whole: all of them shown at every step on his phone, at 375x667, on the iPad and on his phone held sideways; in whole lines with the rest
//      reached by scrolling the bubble at 320x568 and 568x320; the bubble stays off the board, under the top row and on the screen;
//  (k) no words under 12 points; Back, the menu, the bulb, the eye, Flip, Previous, the count, Next and the bubble's close are 44 and under a finger at every step;
//  (l) the place is kept: after two steps of lesson 2, Back and the tile again open that step, and so does a fresh load of the page; a lesson left finished opens the next one;
//  (m) the list (a tap on the count) says how many of ten are done, ticks the finished ones, its rows are 44, and a tap on a row opens that lesson;
//  (p) a title in it breaks only where its row has no room for it (his pictures, 24 Dec 2026: three titles stood on two lines beside 70 free points), and then no word stands alone;
//  (n) a finished lesson is the day's lesson, once a day: "That is today's lesson done." after the first one, not after the second, and Daily 3 counts one lesson;
//  (o) zero app errors.
// CT_G544_CELLS=<a,b> runs some sizes; CT_G544_ONLY=node runs the node lines alone (a subset is never the whole gate). CT_G544_SHOT=<path prefix> takes a picture of the first step
// and of the end of each lesson at each size.
// CONTROLS: gates/pairs/jobs/first-steps-lessons-one-to-five-2026-12-23.json. The one for (p), the-tick-keeps-its-place-in-every-row, has not run yet (24 Dec 2026).
// KNOW ITS LIMIT: see gates/drive/first-steps.js; the walk uses the document's wrong taps, so a wrong tap the document does not name is read in node only.
// CONTROL-RECORD: 85130d28 2026-12-24 total=6 red=2 scope=env:CT_G544_ONLY=node how=THE PAIRS BREAK 544-one-square-a-piece-can-reach-is-left-out applied to the tree, the lines that need no browser: TC-LS30b and TC-LS30c red; the same lines on the tree as it stands all pass. The browser lines have no record yet: no browser has run them
const L=require('../lib');
const F=require('../drive/first-steps');
const TC='TC-LS30',FROM=1,TO=5,STEPS=25;
const CELLS=[{tag:'kunal761',all:true,roomy:true},{tag:'w375h667',roomy:true},{tag:'se'},{tag:'w820h1180',roomy:true,type:[18,25] /* batch 18 LY37 (B20; his A on question 282, gate 591): what he reads on an upright iPad is 17 to 20 points */},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47',roomy:true},{tag:'w568h320'}];
const ONLY=(process.env.CT_G544_CELLS||'').split(',').filter(Boolean),NODE=process.env.CT_G544_ONLY==='node',SHOT=process.env.CT_G544_SHOT||'';
// ── TWO SIZES AT A TIME [batch 18, B60, 25 Dec 2026, #557] ── as test 545, which was stopped at its 900 seconds: six browsers one after another, nearly all of it fixed waits with the machine idle. Each size is a block of
// gates/drive/stage.js now, two wide, in the order they always ran in, and a tap is read when the page has answered it and not after a time (first-steps.js, until and drawn). No L.say line is changed. CT_STAGE_SERIAL=1
// runs one size at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
L.run(async()=>{
  const N=F.node({tc:TC,from:FROM,to:TO});
  if(NODE){L.note('CT_G544_ONLY=node: the browser lines were not run');return;}
  if(!N){L.say(false,TC+'d the document or the app could not be read, so nothing was walked');return;}
  await L.serve();   // two first launches at once would each start the bundle's server
  for(const cell of CELLS){if(ONLY.length&&!ONLY.includes(cell.tag))continue;const T=cell.tag+' ',ins=(cell.ins||'0,0,0,0').split(',').map(Number);
    ST.play('the walk '+cell.tag,async()=>{const b=await L.launch(Object.assign({geo:cell.geo||cell.tag,name:'g544-'+cell.tag,store:{ct_pool:'3'}},cell.ins?{realInsets:cell.ins}:{}));await b.open();await b.settle(500);
    const pic=SHOT?(n)=>b.page.screenshot({path:SHOT+'-'+cell.tag+'-'+n+'.png'}):null;
    // ════════ the way to the page, and the board it has to equal ════════
    const tac=await F.tacticsBoard(b);const t=await F.openCourse(b);let r=await F.READ(b);
    const bar=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).position==='fixed'&&d.getBoundingClientRect().width>1&&/Discover/.test(d.innerText||'')&&/Puzzles/.test(d.innerText||'')&&/Review/.test(d.innerText||'')).pop();return e?e.getBoundingClientRect().height:0;});
    const tile=(x)=>!!x&&x.met&&x.h>=44-0.05&&x.l>=ins[2]-0.5&&x.r<=t.vw-ins[3]+0.5&&x.t>=ins[0]-0.5&&x.b<=t.vh-ins[1]+0.5;
    L.say(!!tac&&tile(t.first)&&tile(t.note)&&/First steps/.test(t.first.txt)&&r.title==='First steps'&&r.head===F.E.FSTEPS[0].steps[0].head&&!!r.board&&bar===0,TC+'d '+T+'PRECONDITION Discover shows First steps ('+(t.first?Math.round(t.first.w)+'x'+Math.round(t.first.h):'absent')+') beside Read chess notation ('+(t.note?Math.round(t.note.w)+'x'+Math.round(t.note.h):'absent')+'), whole and under a finger; a tap opens lesson 1 at "'+r.head+'", with no tab bar on the page',{first:t.first,note:t.note,title:r.title});
    if(!r.board){L.say(false,TC+'f '+T+'the page did not open, so nothing was walked');await b.close();return;}
    // ════════ the walk of lessons 1 to 5, and what a finished lesson does to the day ════════
    const days=[];
    const W=await F.walk(b,{from:FROM,to:TO,all:!!cell.all,roomy:!!cell.roomy,type:cell.type,ins,D:N.D,pic,atEnd:async(l,e)=>{days.push({l,count:e.count,d3:e.d3,place:e.place});}});
    F.sayWalk(W,{tc:TC,T,tac,steps:STEPS,lessons:TO-FROM+1,span:'lessons 1 to 5',roomy:!!cell.roomy,type:cell.type});
    const d3=(x)=>{try{return JSON.parse(x.d3||'null');}catch(e){return null;}},pl=(x)=>{try{return JSON.parse(x.place||'null');}catch(e){return null;}};
    L.say(days.length===TO-FROM+1&&days[0].count==='That is today\'s lesson done.'&&days.slice(1).every(x=>!x.count)&&days.every(x=>d3(x)&&d3(x).lesson===1),TC+'n '+T+'a finished lesson is the day\'s lesson once: "'+(days[0]?days[0].count:'')+'" after lesson 1, nothing after the next '+Math.max(0,days.length-1)+', and Daily 3 counts one lesson',days.map(x=>[x.l,x.count,x.d3]));
    L.say(days.length===TO-FROM+1&&days.every((x,i)=>{const p=pl(x);return p&&p.l===x.l-1&&JSON.stringify(p.d)===JSON.stringify(Array.from({length:i+1},(_,k)=>k));}),TC+'l '+T+'each finished lesson is written down as done ('+days.map(x=>(pl(x)||{d:[]}).d.length).join(', ')+' of ten after lessons 1 to 5)',days.map(x=>x.place));
    // ════════ the list ════════
    await F.tapCt(b,'fs-count-box',450);const li=await b.page.evaluate(()=>{const p=document.querySelector('[data-ct="fs-pick"]');if(!p)return null;const tx=e=>(e.innerText||'').replace(/\s+/g,' ').trim();const s=p.firstElementChild.getBoundingClientRect();
      return {head:tx(p.firstElementChild.firstElementChild),sheet:[s.left,s.top,s.right,s.bottom].map(Math.round),vw:innerWidth,vh:innerHeight,rows:[...p.querySelectorAll('button')].filter(e=>/^\d+ /.test(tx(e))).map(e=>{const q=e.getBoundingClientRect(),cs=getComputedStyle(e);
        // the title: the piece of the row that is neither its number nor its tick; its lines as they are painted, the width it needs on one line, and the room from its left edge to the tick or to the row's own padding
        const kids=[...e.children],n=kids.find(x=>/[A-Za-z]{3}/.test(tx(x))),g=document.createRange();const ln=[];if(n)for(const w of n.textContent.matchAll(/\S+/g)){g.setStart(n.firstChild,w.index);g.setEnd(n.firstChild,w.index+w[0].length);const t=Math.round(g.getBoundingClientRect().top);const last=ln[ln.length-1];if(last&&Math.abs(last.t-t)<4)last.n++;else ln.push({t,n:1});}
        const m=document.createElement('span');m.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font:'+(n?getComputedStyle(n).font:'');m.textContent=n?n.textContent:'';document.body.appendChild(m);const need=m.getBoundingClientRect().width;m.remove();
        const tick=kids.find(x=>x!==n&&/\u2713/.test(tx(x))),end=tick?tick.getBoundingClientRect().left-parseFloat(cs.columnGap||0):q.right-parseFloat(cs.paddingRight)-parseFloat(cs.borderRightWidth);
        return {t:tx(e),h:Math.round(q.height*10)/10,in:q.left>=-0.5&&q.right<=innerWidth+0.5,fs:parseFloat(cs.fontSize),lines:ln.map(x=>x.n),need:Math.round(need*10)/10,room:n?Math.round((end-n.getBoundingClientRect().left)*10)/10:0};})};});
    const names=F.E.FSTEPS.map((x,k)=>(k+1)+' '+x.n+(k<5?' \u2713':''));
    L.say(!!li&&/^First steps, 5 of 10 done/.test(li.head)&&JSON.stringify(li.rows.map(x=>x.t))===JSON.stringify(names)&&li.rows.every(x=>x.h>=44-0.05&&x.in&&x.fs>=12)&&li.sheet[0]>=-0.5&&li.sheet[2]<=li.vw+0.5&&li.sheet[3]<=li.vh+0.5,TC+'m '+T+'the list says "'+(li?li.head:'(none)')+'", names the ten lessons with a tick on the five finished, and its rows are 44 ('+(li?li.rows.map(x=>x.h).join('/'):'')+')',li);
    const two=li?li.rows.filter(x=>x.lines.length>1):[],bad=two.filter(x=>x.need<=x.room-0.5||x.lines.some(k=>k<2)||x.lines.length>2);
    L.say(!!li&&li.rows.length===10&&li.rows.every(x=>x.lines.length>0&&x.need>20&&x.room>60)&&!bad.length,TC+'p '+T+'a title breaks only where its row has no room for it, and then no word stands alone: '+(two.length?two.map(x=>'"'+x.t.replace(/^\d+ | \u2713$/g,'')+'" in '+x.lines.join(' and ')+' words (needs '+x.need+', has '+x.room+')').join('; '):'all ten on one line')+(bad.length?' - NOT '+bad.length:''),li&&li.rows.map(x=>[x.t,x.lines,x.need,x.room]));
    // a row opens its lesson: lesson 2 again, two steps of it, then away and back
    const row=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="fs-pick"] button')].find(x=>/^2 /.test((x.innerText||'').replace(/\s+/g,' ').trim()));if(!e)return null;const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:Math.min(innerHeight-4,q.top+q.height/2)};});
    if(row){await b.page.mouse.click(row.x,row.y);await b.settle(500);}r=await F.READ(b);const s2=F.E.FSTEPS[1].steps;
    L.say(!!row&&!r.pick&&r.head===s2[0].head&&/^Lesson 2 of 10/.test(r.navTxt||''),TC+'m '+T+'a tap on the second row opens lesson 2 at its first step ("'+r.head+'", "'+r.navTxt+'") and puts the list away',{head:r.head});
    // 2.1 done by the ends of its four lines, then 2.2 is up; one move of it; Back; the tile; a fresh load
    for(const s of ['d8','d1','a4','h4'])await F.tapSq(b,s,120);await b.settle(1400);const at22=await F.READ(b);await F.tapSq(b,'a2',120);await F.tapSq(b,'a7',250);const moved=await F.READ(b);
    await F.tapCt(b,'fs-back',600);const out=await F.TILE(b);if(out.first){await b.page.mouse.click(out.first.x,out.first.y);await b.settle(800);}const back=await F.READ(b);
    await b.open();await b.settle(500);await F.openCourse(b);const again=await F.READ(b);
    L.say(at22.head===s2[1].head&&moved.count==='1 move so far'&&!!out.first&&back.head===s2[1].head&&/^Lesson 2 of 10/.test(back.navTxt||'')&&again.head===s2[1].head&&/^Lesson 2 of 10/.test(again.navTxt||''),TC+'l '+T+'the place is kept: left on "'+at22.head+'" of lesson 2, Back and the tile again open "'+back.head+'", and so does a fresh load of the page ("'+again.head+'", "'+again.navTxt+'")',{at22:at22.head,moved:moved.count,back:back.head,again:again.head,place:again.place});
    // a lesson left finished opens the next one that is not
    await b.page.evaluate((n)=>localStorage.setItem('ct_firststeps',JSON.stringify({l:0,s:n,d:[0,1,2,3,4]})),F.E.FSTEPS[0].steps.length);await b.open();await b.settle(500);await F.openCourse(b);const nx=await F.READ(b);
    L.say(nx.head===F.E.FSTEPS[5].steps[0].head&&/^Lesson 6 of 10/.test(nx.navTxt||''),TC+'l '+T+'left at the end of a finished lesson with five done, it opens the next one that is not: "'+nx.head+'", "'+nx.navTxt+'"',{head:nx.head,nav:nx.navTxt});
    L.say(b.errs.length===0,TC+'o '+T+'zero app errors',b.errs.slice(0,3));await b.close();});}
  await ST.all();
},'544-first-steps-lessons-one-to-five');
