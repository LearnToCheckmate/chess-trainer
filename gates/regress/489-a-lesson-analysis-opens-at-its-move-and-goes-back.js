'use strict';
// GEOMETRY [LS19, batch 18 B11]: the lesson's Analyze button stands in another place at each size, and so does the way back, so the main lines run at his phone
// (kunal761, 375x761 with insets, R19), the small phone (se, 320x568, where the button is a row of the lesson's More sheet), his phone held sideways (812x375
// with its real insets, 47 at each side and 21 at the foot), the smallest phone sideways (568x320) and a computer window (1280x800). CT_G489_GEOS picks the sizes, CT_G489_ONLY the blocks.
// THE ENGINE BRANCH, STATED: no launch names ct_pool; the analysis board's engine line runs as it does on a phone of this machine's cores and no line reads it.
// Block (behind) holds the engine's 'go' while the lesson is opened, so the other game's review is still being worked out when the board comes up.
// gates/regress/489-a-lesson-analysis-opens-at-its-move-and-goes-back.js - ANALYZE THIS LINE IN A LESSON OPENS THE BOARD AT THE LESSON'S MOVE, AND THE WAY BACK
// IS THE LESSON AT THAT MOVE. TC-LS19-01..11.
//
// WHY [LS19, batch 18; jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23, his pick B on question 267, 23 Dec 2026; the audit's A5-14]: the magnifier at move
// 2 of the Italian Game ran a review of four book moves ("Analyzing move 1 of 4", 11 seconds), ended on "Nothing to score yet" and a table of zeros, and its back
// button led to the list of games. The lesson was gone. An endgame lesson's line does not start from the opening position, so there it could not be read at all.
//
// THE LINES
//  TC-LS19-01  THE WALKTHROUGH, move 2 of the Italian Game, at every size: one tap opens Analysis on the lesson's position at once - no waiting screen and no
//              summary on any frame - with 1.e4 e5 2.Nf3 Nc6 in its move list, the last one marked; another move can be tried and Reset brings the lesson's position
//              back; the arrow at the top left says Back to the lesson, is whole, 44 and under the finger, and gives back the lesson: the same position, note and
//              move, not playing by itself; it goes on from there. Stepping it quickly takes no timer away: the glide's second frame was stopped with clearTimeout,
//              and a page counts frames and timers apart, each from 1, so whichever timer had that number was lost (the book's answer in practice, in the Node tool).
//  TC-LS19-02  PRACTICE, his third move to play: the board shows the four moves played and none of those to come; Lesson in the button row goes back; the prompt,
//              the position and the progress are as they were, and his next move is taken and answered, once. A finished practice looked back at two moves from its
//              end opens there and comes back there.
//  TC-LS19-03  tapped in the half second before the book answers: the answer is on the board, the board stays as it is, and the lesson goes on once.
//  TC-LS19-04  AN ENDGAME, from a position: its own position, not the opening's; and back.
//  TC-LS19-05  left by New game in the board's More sheet instead: Review's own page, and the lesson is closed, as it always was: Discover shows its lists, and
//              the lesson opened again is at the move where he left it (LS18), with no first card.
//  TC-LS19-06  A REVIEW HE LEFT WORKING goes on behind the board: no waiting screen over it, the board stays when the review ends, and back at the lesson the
//              card says Your review is ready and opens it.
//  TC-LS19-07  the drill card's analysis, which is the same board, still opens on its card's position alone and goes back to the card.
//  TC-LS19-08  A LESSON WHERE THE KING ANSWERS FOR HIMSELF (King and Queen Mate), tapped while the king is thinking: the board shows his move, nothing moves on it,
//              and back is his last turn, where his move is taken and answered, once; a run that ended in mate is still mate when he comes back, its card still closed.
//  TC-LS19-09  THE LIST BEHIND IT (LS18): from row 41 of the Openings, Analyze, back, and the lesson closed: the row is where it was tapped.
//  TC-LS19-10  WHAT WAS UNDER WAY WHEN HE LEFT IS MADE GOOD. Every wait in a lesson gives up while the lesson is not on the screen, and the final read of 23 Dec 2026
//              found the one that then never ended: the Two-Rook Checkmate opened again two moves in, Analyze tapped while the note says the king is getting ready,
//              and the king ready before he comes back: the note is the lesson's own again and his next move is taken and answered; the same when he comes back first
//              and the king is ready after. Then every other wait of every kind of run: the king thinking (by the engine, by his table), the king moving in a lesson
//              in stages, and a refused move or the king's way out of it being shown: nothing moves on the analysis board, back is his turn, on the board before that
//              move, with the reason where it was refused, and his next move is taken and answered.
//  TC-LS19-11  A FINISH THAT IS STILL PLAYING (the Traxler Counterattack ends two moves before mate, and the app plays them) moves no other board: not the analysis
//              board, and not a game he takes up again; back at the lesson it goes on to the mate. A puzzle's finish does not touch his game either.
//
// LIMITS: the engine's own words on the board are not read. Row 41's place is a place on the screen, so (09) says nothing in a tool that has no layout.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=109 red=70 scope=trial:8160b352c69b how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break a-lesson-line-is-reviewed-again: the tree before: the lesson's line goes to Game review, which works, ends on a summary of zeros and leads back to the list of games - red: TC-LS19-01, TC-LS19-02, TC-LS19-03, TC-LS19-04, TC-LS19-05, TC-LS19-06, TC-LS19-08, TC-LS19-09, TC-LS19-10, TC-LS19-11; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=142 red=46 scope=trial:683ef76f48d7 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break back-starts-the-lesson-again: the way back opens the lesson from its start, with its first card up, and not at the move he left - red: TC-LS19-01, TC-LS19-02, TC-LS19-03, TC-LS19-04, TC-LS19-06, TC-LS19-08, TC-LS19-09, TC-LS19-10, TC-LS19-11; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=142 red=18 scope=trial:7a9a0b069d57 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break the-king-never-answers: a run left while the king was thinking comes back with the king still to move, and nobody moves it - red: TC-LS19-08, TC-LS19-10; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=142 red=1 scope=trial:f7e57c52a504 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break the-list-is-forgotten: the place of the list behind the lesson is lost on the way to the board, so closing the lesson puts its row in the middle and not where he tapped it - red: TC-LS19-09; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=142 red=5 scope=trial:67fa6c6dc989 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break a-frames-number-stops-a-timer: the tree before: a quick step through the walkthrough gives clearTimeout the number of a drawing frame, and whichever timer has that number is lost - red: TC-LS19-01; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=142 red=3 scope=trial:5455b3535a8a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break the-sideways-rows-do-not-fit: the tree before: sideways the word Analysis stands twice and its line takes two lines, so the rows are taller than the screen and the buttons run past its foot - red: TC-LS19-01; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=142 red=6 scope=trial:e272fcbda9c4 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break a-wait-that-ended-is-not-made-good: the tree before: a run is put right on the way back only when it is the king's turn, so one left while the king was getting ready says so for ever and takes no move - red: TC-LS19-10; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=142 red=4 scope=trial:3258aa08bec0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break a-finish-moves-another-board: the tree before: the finish of a line goes on over the board that came next, the analysis board or his game - red: TC-LS19-11; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=141 red=2 scope=trial:ef90cb31158e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break a-finished-review-takes-the-board: a review that ends while he is on the lesson's board puts itself in its place - red: TC-LS19-06; the real code (bundle 17c674edfb41) 142 of 142 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=142 red=1 scope=trial:d46b73478a4b how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23.json, break a-finish-ends-at-the-analysis-board: as it was between PZ18 and its mend: the way back starts the finish in the step that changes the screen, the finish is marked for the screen he is leaving, and the mate never comes - red: TC-LS19-11; the real code (bundle 17c674edfb41) 142 of 142 in the same run
const L=require('../lib');
const D=require('../drive/lesson');
const R=require('../drive/review');
const K=require('../drive/kept');
const path=require('path');const fs=require('fs');
const E=require('../engine-extract');
// ── TWO ARMS AT A TIME, THE TIMED ONES ALONE [batch 18 QA51, #557] ── this gate read 417 s when it last ran: some twenty browsers one after another, much of it fixed settles
// with the machine idle. The arms that read a settled screen, or a wait this gate holds and lets go itself, go on gates/drive/stage.js now, two wide, through the same steps and
// settles: 02, 05, 06, 07, the mate of 08, 09, the two held tables of 10, and 11. The others run one after another when the stage is empty (`alone`): the arms that read every
// frame (01 and 04) and the ones that tap at a moment they must catch (03, tapped in the half second before the answer; 08, while the king thinks; the seven of 10). No L.say
// line and no wait is changed. CT_STAGE_SERIAL=1 drives one arm at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});const alone=[];
const SIZE={kunal761:{geo:'kunal761',n:'375x761'},se:{geo:'se',n:'320x568'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47',n:'812x375 sideways'},w568h320:{geo:'w568h320',n:'568x320 sideways'},w1280h800:{geo:'w1280h800',n:'1280x800'}};
const GEOS=(process.env.CT_G489_GEOS||'kunal761,se,w812h375,w568h320,w1280h800').split(',').filter(Boolean);
const ONLY=(process.env.CT_G489_ONLY||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const FULL='kunal761';const SHOTS=process.env.CT_SHOTDIR||null;
const errs=(b,T)=>L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));
const start=async(geo,name,o)=>{const z=SIZE[geo];return L.launch(Object.assign({geo:z.geo,name:'ls19-'+name},z.realInsets?{realInsets:z.realInsets}:{},o||{}));};
const shot=async(b,n)=>{if(SHOTS)await b.page.screenshot({path:path.join(SHOTS,n+'.png')}).catch(()=>{});};
const ITALIAN=/^Italian Game$/;

// ── readings ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// which of Review's screens is painted, the board's move list, and the way back at the top left: its name, its box, whether a finger on its middle lands on it,
// and how far up and down a finger still does (on the small phone it is drawn 30 tall in the player's bar, with its touch area longer than its box); every button of the
// row: whole on the screen or not; and what the sideways column, or the band of words in it, still has to scroll (its rows are then taller than their room)
const at=(b)=>b.page.evaluate(()=>{const q=(s)=>[...document.querySelectorAll(s)].find(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';})||null;const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():'';
  const bk=q('[data-ct="rev-back"]');let back=null;if(bk){const r=bk.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);back={n:(bk.getAttribute('aria-label')||tx(bk)),x:r.left+r.width/2,y:r.top+r.height/2,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,in:r.left>=-0.5&&r.top>=-0.5&&r.right<=innerWidth+0.5&&r.bottom<=innerHeight+0.5,hit:!!h&&(h===bk||bk.contains(h)),reach:0};for(let y=Math.max(0,Math.floor(r.top)-16);y<r.bottom+24;y++){const e=document.elementFromPoint(back.x,y);if(e&&(e===bk||bk.contains(e)))back.reach++;}}
  const mv=[...document.querySelectorAll('[data-ct="strip-ana-move"]')];const row=q('[data-ct="rev-row1"]');const col=document.querySelector('.ctside');const band=q('[data-ct="rev-compact"]');const over=col?(col.scrollHeight-col.clientHeight)+(band?Math.max(0,band.scrollHeight-band.clientHeight-1):0):0;
  return {title:tx(q('[data-ct="top-title"]')),wait:!!q('[data-ct="ana-wait"]')||/Analyzing move \d+ of/.test(document.getElementById('root').innerText||''),sum:!!q('[data-ct="rev-summary"]'),lesson:!!q('[data-ct="lesson-note"]'),back,
    moves:mv.filter(e=>!e.dataset.ahead).map(e=>(e.innerText||'').trim()),ahead:mv.filter(e=>e.dataset.ahead).map(e=>(e.innerText||'').trim()),cur:mv.findIndex(e=>e.dataset.cur==='1'),nos:[...document.querySelectorAll('[data-ct="strip-no"]')].map(e=>(e.innerText||'').trim()),
    row:row?[...row.querySelectorAll('button')].map(e=>{const r=e.getBoundingClientRect();return {n:e.getAttribute('aria-label')||tx(e),t:tx(e),cut:e.scrollWidth>e.clientWidth+1,on:r.top>=-0.5&&r.bottom<=innerHeight+0.5&&r.left>=-0.5&&r.right<=innerWidth+0.5};}):[],over};});
// a recorder of every frame since it was started: did the waiting screen or a summary paint, and did the board ever hold another position
const watch=(b)=>b.page.evaluate(()=>{const W=window.__ls19={wait:0,sum:0,other:0,n:0,on:true};const sig=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  return g?[...g.children].slice(0,64).map(k=>{const i=k.querySelector('img');return i?i.src.length+'.'+i.src.slice(-30):'-';}).join(' '):null;};const s0=sig();
  const f=()=>{W.n++;if(document.querySelector('[data-ct="ana-wait"]'))W.wait++;if(document.querySelector('[data-ct="rev-summary"]'))W.sum++;const s=sig();if(s!==s0)W.other++;if(W.on)requestAnimationFrame(f);};requestAnimationFrame(f);});
const watched=(b)=>b.page.evaluate(()=>{const W=window.__ls19;W.on=false;return {wait:W.wait,sum:W.sum,other:W.other,n:W.n};});
const boardUp=(b,ms)=>K.until(b,ms||4000,async()=>{const a=await at(b);return a.back&&a.row.length===3&&!a.lesson?a:null;});   // not by its title: the small phone draws no title row
const lessonUp=(b)=>K.until(b,3000,async()=>(await at(b)).lesson&&!(await at(b)).back);
const goBack=async(b)=>{const a=await at(b);if(!a.back)throw new Error('no way back at the top left');await b.page.mouse.click(a.back.x,a.back.y);await b.settle(700);};
const rowBtn=async(b,n)=>{const ok=await b.page.evaluate((n)=>{const e=[...document.querySelectorAll('[data-ct="rev-row1"] button')].find(x=>(x.getAttribute('aria-label')||'')===n);if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},n);if(!ok)throw new Error('no button "'+n+'" in the row');await b.page.mouse.click(ok.x,ok.y);await b.settle(500);};
const sq=(s)=>s?s.sq+'|'+s.files:null;
// the lesson open at `n` moves of its walkthrough, paused
const demoAt=async(b,grp,which,n)=>{await D.openLesson(b,grp,which);await D.startDemoPaused(b);await D.fwd(b,n);await b.settle(700);return {ply:await D.demoPly(b),note:await D.noteText(b),s:await K.seen(b)};};

// ── 01 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function walkthrough(geo){
  const T='TC-LS19-01 '+SIZE[geo].n+' the Italian Game at move 2: ';const b=await start(geo,'demo-'+geo);
  // a page counts its frames and its timers apart, each from 1: here a frame's number starts at a thousand million, so one that is given to clearTimeout is seen
  await b.ctx.addInitScript(()=>{const ra=window.requestAnimationFrame.bind(window),ca=window.cancelAnimationFrame.bind(window),ct=window.clearTimeout.bind(window),ci=window.clearInterval.bind(window);const A=1e9;window.__frames=0;window.__wrong=0;
    window.requestAnimationFrame=(f)=>{window.__frames++;return A+ra(f);};window.cancelAnimationFrame=(n)=>ca(n>A?n-A:n);window.clearTimeout=(n)=>{if(n>A)window.__wrong++;else ct(n);};window.clearInterval=(n)=>{if(n>A)window.__wrong++;else ci(n);};});await b.open();
  try{
    const l0=await demoAt(b,'Openings',ITALIAN,4);
    L.say(l0.ply===4&&!!l0.s&&l0.s.n===32&&/2…\s*Nc6/.test(l0.note||''),T+'DENOMINATOR the walkthrough stands at 2...Nc6, paused',{ply:l0.ply,note:(l0.note||'').slice(0,60)});
    await watch(b);const t0=Date.now();await D.tapAnalyze(b);const a=await boardUp(b,6000);const ms=Date.now()-t0;await b.settle(900);const w=await watched(b),a1=await at(b),s1=await K.seen(b);
    if(geo===FULL||geo==='w812h375')await shot(b,'557-ls19-analysis-'+(geo===FULL?'375x761':'812x375'));
    L.say(!!a&&w.wait===0&&w.sum===0&&!a1.wait&&!a1.sum,T+'one tap opens Analysis at once: no waiting screen and no summary on any frame ('+w.n+' frames read)',{title:a1.title,ms,watched:w});
    L.say(!!s1&&sq(s1)===sq(l0.s)&&w.other===0,T+'on the position the lesson shows, the same way round, and no frame shows another',{diff:K.diff(l0.s,s1),watched:w});
    L.say(a1.moves.join(' ')==='e4 e5 Nf3 Nc6'&&a1.cur===3&&a1.ahead.length===0,T+'the moves that led to it are in the move list, the last one marked',{moves:a1.moves,cur:a1.cur,nos:a1.nos});
    L.say(!!a1.back&&a1.back.n==='Back to the lesson'&&a1.back.in&&a1.back.w>=44&&a1.back.reach>=44&&a1.back.hit,T+'the arrow at the top left says Back to the lesson, whole on the screen, and takes a finger over 44 by 44',a1.back);
    L.say(a1.row.length>=3&&a1.row.every(x=>!x.cut&&x.on)&&a1.over<=0&&a1.row.some(x=>x.n==='Back to the lesson'),T+'and so does the button at the end of its row, its words whole and the row on the screen with nothing left to scroll',{row:a1.row,left:a1.over});
    await b.move('f1','c4',500);const a2=await at(b),s2=await K.seen(b);await rowBtn(b,'Back to the lesson\'s position').catch(()=>{});const a3=await at(b),s3=await K.seen(b);
    L.say(a2.moves.join(' ')==='e4 e5 Nf3 Nc6 Bc4'&&sq(s2)!==sq(l0.s)&&a3.moves.join(' ')==='e4 e5 Nf3 Nc6'&&sq(s3)===sq(l0.s),T+'another move can be tried, and Reset brings the lesson\'s position back',{tried:a2.moves,reset:a3.moves});
    await b.move('f1','b5',500);await rowBtn(b,'Back to the lesson\'s position');await watch(b);await goBack(b);const up=await lessonUp(b);await b.settle(300);const wb=await watched(b);const n1=await D.noteText(b),p1=await D.demoPly(b),s4=await K.seen(b);await b.settle(1900);const p2=await D.demoPly(b),lab=await D.playBtnLabel(b);
    L.say(!!up&&p1===4&&n1===l0.note&&sq(s4)===sq(l0.s)&&wb.other===0,T+'back: the lesson at the same move, with its note and its position, on every frame',{ply:p1,note:(n1||'').slice(0,60),diff:K.diff(l0.s,s4),watched:wb});
    L.say(p2===4&&lab==='\u25b6',T+'and it waits there, as he left it',{ply:p2,button:lab});
    await D.fwd(b,1);const p3=await D.demoPly(b);L.say(p3===5,T+'it goes on from there',{ply:p3});
    await D.fwd(b,5);const n=await b.page.evaluate(()=>({frames:window.__frames,wrong:window.__wrong}));L.say(n.frames>20&&n.wrong===0,T+'and quick steps take no timer away: clearTimeout is never given the number of a frame',n);
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 02 and 03 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const prog=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-progress"] > div');return e?e.style.width:null;});
async function practice(){
  const T='TC-LS19-02 '+SIZE[FULL].n+' practice, his third move to play: ';const b=await start(FULL,'practice');await b.open();
  try{
    await demoAt(b,'Openings',ITALIAN,4);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,600);await b.move('e2','e4',1200);await b.move('g1','f3',1300);const n0=await D.noteText(b),s0=await K.seen(b),g0=await prog(b);
    L.say(/Your move|Nf3/.test(n0||'')&&!!s0&&s0.n===32,T+'DENOMINATOR two moves of his and two answers are on the board',{note:(n0||'').slice(0,80),progress:g0});
    await D.tapAnalyze(b);await boardUp(b,6000);await b.settle(700);const a=await at(b),s1=await K.seen(b);
    L.say(a.title==='Analysis'&&a.moves.join(' ')==='e4 e5 Nf3 Nc6'&&a.ahead.length===0&&sq(s1)===sq(s0),T+'the board shows the four moves played, and none of those he is being asked for',{title:a.title,moves:a.moves,ahead:a.ahead});
    await b.move('d2','d4',500);await rowBtn(b,'Back to the lesson');await b.settle(400);await lessonUp(b);const n1=await D.noteText(b),s2=await K.seen(b),g1=await prog(b);
    L.say(n1===n0&&sq(s2)===sq(s0)&&g1===g0,T+'Lesson in the row goes back: the prompt, the position and the progress are as they were',{note:(n1||'').slice(0,80),progress:g1,diff:K.diff(s0,s2)});
    await b.move('f1','c4',2300);const n2=await D.noteText(b),s3=await K.seen(b),g2=await prog(b);await D.tapAnalyze(b);await boardUp(b,6000);await b.settle(400);const a2=await at(b);
    L.say(/\u2713 Bc4/.test(n2||'')&&sq(s3)!==sq(s0)&&g2!==g0&&a2.moves.join(' ')==='e4 e5 Nf3 Nc6 Bc4 Bc5',T+'his next move is taken and answered, once',{note:(n2||'').slice(0,80),progress:g2,moves:a2.moves});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}
async function finished(){
  const T='TC-LS19-02 '+SIZE[FULL].n+' a finished practice, looked back at: ';const b=await start(FULL,'over');await b.open();
  const closed=()=>b.page.evaluate(()=>!document.querySelector('[data-ct="lesson-finish-close"]'));
  try{
    await D.states['practice-complete-closed'](b);await b.tapCt('lesson-over-back',400);await b.tapCt('lesson-over-back',500);const s0=await K.seen(b);
    await D.tapAnalyze(b);await boardUp(b,6000);await b.settle(600);const a=await at(b),s1=await K.seen(b);
    L.say(a.title==='Analysis'&&a.moves.length===8&&sq(s1)===sq(s0),T+'two moves back from the end, the board opens there, with the eight moves that led to it',{title:a.title,moves:a.moves,diff:K.diff(s0,s1)});
    await goBack(b);await lessonUp(b);await b.settle(400);const s2=await K.seen(b),shut=await closed();const fwd=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-over-forward"]');return !!e&&!e.disabled;});
    L.say(sq(s2)===sq(s0)&&fwd&&shut,T+'and the lesson is still two moves back, its finish card still closed',{forward:fwd,cardClosed:shut,diff:K.diff(s0,s2)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}
async function beforeTheAnswer(){
  const T='TC-LS19-03 '+SIZE[FULL].n+' practice, tapped before the book has answered: ';const b=await start(FULL,'answer');await b.open();
  try{
    await demoAt(b,'Openings',ITALIAN,2);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,600);
    await b.tapSq('e2');const c=await b.sqCenter('e4');await b.page.mouse.click(c.x,c.y);await b.page.waitForTimeout(120);const early=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-row-analyze"]');if(!e||e.disabled)return false;e.click();return true;});
    const a=await boardUp(b,6000);const s1=await K.seen(b);await b.settle(1200);const a2=await at(b),s2=await K.seen(b);
    L.say(early&&!!a&&a2.moves.join(' ')==='e4 e5'&&sq(s1)===sq(s2),T+'the book\'s answer is on the board, and nothing moves there afterwards',{early,first:a&&a.moves,then:a2.moves});
    await goBack(b);await lessonUp(b);await b.settle(700);const s3=await K.seen(b),n=await D.noteText(b);
    L.say(sq(s3)===sq(s2)&&!!n,T+'the lesson has the same two moves',{note:(n||'').slice(0,80),diff:K.diff(s2,s3)});
    await b.move('g1','f3',1300);const n2=await D.noteText(b);await D.tapAnalyze(b);await boardUp(b,6000);await b.settle(400);const a3=await at(b);
    L.say(/\u2713 Nf3/.test(n2||'')&&a3.moves.join(' ')==='e4 e5 Nf3 Nc6',T+'and goes on once',{note:(n2||'').slice(0,80),moves:a3.moves});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 04 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function endgame(){
  const T='TC-LS19-04 '+SIZE[FULL].n+' King and Queen Mate, two moves in: ';const b=await start(FULL,'endgame');await b.open();
  try{
    const l0=await demoAt(b,'Endgames',/^King & Queen Mate$/,2);L.say(l0.ply===2&&!!l0.s&&l0.s.n<=4,T+'DENOMINATOR the walkthrough stands on its own few men',{ply:l0.ply,men:l0.s&&l0.s.n});
    await watch(b);await D.tapAnalyze(b);await boardUp(b,6000);await b.settle(700);const w=await watched(b),a=await at(b),s1=await K.seen(b);
    L.say(a.title==='Analysis'&&w.wait===0&&w.sum===0&&a.moves.length===2&&sq(s1)===sq(l0.s),T+'Analysis opens on the lesson\'s own position with its two moves',{title:a.title,moves:a.moves,diff:K.diff(l0.s,s1)});
    await goBack(b);await lessonUp(b);const s2=await K.seen(b),p=await D.demoPly(b);L.say(p===2&&sq(s2)===sq(l0.s),T+'and back to the lesson at the same move',{ply:p,diff:K.diff(l0.s,s2)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 05 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function otherDoor(){
  const T='TC-LS19-05 '+SIZE[FULL].n+' left by the board\'s More sheet: ';const b=await start(FULL,'door');await b.open();
  try{
    const l0=await demoAt(b,'Openings',ITALIAN,4);await D.tapAnalyze(b);const a=await boardUp(b,6000);await b.tapCt('rev-more',500);await b.tapText(/^New game$/,{wait:900});
    const r=await at(b);const list=await b.page.evaluate(()=>!!document.querySelector('textarea')||!!document.querySelector('[data-ct="add-games-toggle"]'));
    L.say(!!a&&r.title!=='Analysis'&&!r.back&&!r.lesson&&list,T+'New game there goes to Review\'s own page, and the board is gone',{board:!!a,title:r.title,list});
    await b.home();await b.tile('Discover');await b.settle(700);const d=await at(b);const lists=await b.page.evaluate(()=>['Openings$','Gambits','Endgames$'].filter(t=>[...document.querySelectorAll('button,div')].some(e=>new RegExp('^'+t).test((e.innerText||'').trim())&&e.children.length===0&&e.getBoundingClientRect().height>0)));
    L.say(!d.lesson&&d.title!=='Analysis'&&!d.back&&lists.length===3,T+'and Discover shows its lists: the lesson was closed, as it always was',{title:d.title,lists});
    await D.openLesson(b,'Openings',ITALIAN,{keep:true});await b.settle(700);const card=await D.hasBtn(b,/^Watch the moves/),p=await D.demoPly(b),s2=await K.seen(b);
    L.say(!card&&p===4&&sq(s2)===sq(l0.s),T+'opened again, it is at the move where he left it, with no first card',{ply:p,firstCard:card,diff:K.diff(l0.s,s2)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 06 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function behind(){
  const T='TC-LS19-06 '+SIZE[FULL].n+' a review left working: ';const b=await start(FULL,'behind');
  // the engine's 'go' waits while __holdGo is on and is sent when it is let go, so the review cannot end before the lesson's board is up
  await b.ctx.addInitScript(()=>{const pm=Worker.prototype.postMessage;window.__heldGo=[];Worker.prototype.postMessage=function(m,...a){if(window.__holdGo&&typeof m==='string'&&/^go /.test(m)){window.__heldGo.push([this,m,a]);return;}return pm.call(this,m,...a);};window.__letGo=()=>{window.__holdGo=0;for(const [w,m,a] of window.__heldGo.splice(0))pm.call(w,m,...a);};});await b.open();
  try{
    await R.toList(b);await R.openAdd(b);await b.page.locator('textarea').fill('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 *');await b.settle(150);await b.page.evaluate(()=>{window.__holdGo=1;});await b.tapText(/^⚡ Analyze [Gg]ame$/);
    const up=await b.page.locator('[data-ct="ana-wait"]').waitFor({state:'visible',timeout:30000}).then(()=>true,()=>false);
    await b.page.locator('div[style*="position: fixed"][style*="bottom: 0px"] button',{hasText:/^Home$/}).last().click({timeout:4000});await b.settle(300);
    const l0=await demoAt(b,'Openings',ITALIAN,4);const going=await b.page.evaluate(()=>!window.__ctReview);await D.tapAnalyze(b);const a=await boardUp(b,6000);await b.settle(500);const a1=await at(b),s1=await K.seen(b);
    L.say(up&&going&&l0.ply===4,T+'DENOMINATOR another game\'s review was started, and it is still being worked out when the lesson\'s line is analyzed',{up,going,ply:l0.ply});
    L.say(!!a&&!a1.wait&&sq(s1)===sq(l0.s),T+'the lesson\'s board comes up alone, with no waiting screen over it',{title:a1.title,wait:a1.wait,diff:K.diff(l0.s,s1)});
    await b.page.evaluate(()=>window.__letGo());const done=await K.until(b,150000,async()=>b.page.evaluate(()=>!!window.__ctReview));await b.settle(900);const a2=await at(b),s2=await K.seen(b);
    L.say(!!done&&a2.title==='Analysis'&&!a2.sum&&sq(s2)===sq(l0.s),T+'the review ends and the board stays as it is',{done:!!done,title:a2.title,summary:a2.sum});
    await goBack(b);await b.settle(400);const l=await D.inLesson(b),p=await D.demoPly(b);const card=await b.text('[data-ct="rev-ready-title"]');
    L.say(l&&p===4&&/^Your review is ready$/.test(card||''),T+'back at the lesson, at the same move, the card says Your review is ready',{lesson:l,ply:p,card});
    await b.tapCt('rev-ready-open',900);const a3=await at(b);const names=await b.page.evaluate(()=>(document.getElementById('root').innerText||'').slice(0,400));
    L.say(a3.sum,T+'and opens it',{summary:a3.sum,title:a3.title,text:names.replace(/\s+/g,' ').slice(0,80)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 07 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// one stored mistake at the start position, solved with 1.e4 (gate 196's route)
async function drillCard(){
  const T='TC-LS19-07 '+SIZE[FULL].n+' a drill card: ';
  const b=await start(FULL,'drill',{store:{ct_mymistakes:[{fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',no:1,uci:'e2e4',label:'Mistake',ts:1791000000000,last:null,why:'the centre is open',hint:'take the centre'}]}});await b.open();
  try{
    await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.move('e2','e4',900);const ok=await b.page.locator('[data-ct="drill-analyse"]').waitFor({state:'visible',timeout:15000}).then(()=>true,()=>false);
    L.say(ok,T+'DENOMINATOR the card is solved and offers its analysis');
    await b.tapCt('drill-analyse',900);const a=await boardUp(b,6000);await b.settle(400);const a1=await at(b),s1=await K.seen(b);await b.move('d2','d4',500);const a2=await at(b);
    L.say(!!a&&!!s1&&s1.n===32&&a1.moves.length===0&&!!a1.back&&a1.back.n==='Back'&&a1.row.some(x=>x.n==='Back to the same drill card')&&!a1.row.some(x=>/lesson/i.test(x.n))&&a2.moves.join(' ')==='d4',T+'its board opens on the card\'s position with an empty list, takes a move, and its way back is the card\'s',{moves:a1.moves,tried:a2.moves,back:a1.back&&a1.back.n,row:a1.row.map(x=>x.n)});
    await rowBtn(b,'Back to the card\'s position');const s2=await K.seen(b),a3=await at(b);L.say(sq(s2)===sq(s1)&&a3.moves.length===0,T+'Reset is the card\'s position again',{moves:a3.moves});
    await goBack(b);await b.settle(500);const a4=await at(b);const card=await b.page.evaluate(()=>!!document.querySelector('[data-ct="drill-analyse"]')||/Find the move|find the move|Your move/.test(document.getElementById('root').innerText||''));
    L.say(a4.title!=='Analysis'&&!a4.lesson&&card,T+'and the arrow goes back to the card',{title:a4.title,card});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 08 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the lesson as the app has it, and the squares of the last of some of its moves
const KQ=/^King & Queen Mate$/;
const queen=()=>{const w={};new Function('window',fs.readFileSync(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'),'utf8'))(w);return (w.CTLESSONS.ENDGAMES||[]).find(o=>KQ.test(o.name));};
const lastOf=(op,n)=>{let g=E.fromFEN(op.fen),m=null;for(const s of op.line.slice(0,n)){m=E.findMoveBySAN(g,s);g=E.makeMove(g,m);}const at=(f,r)=>'abcdefgh'[f]+(8-r);return [at(m.fc,m.fr),at(m.tc,m.tr)];};
async function ownKing(){
  const op=queen(),N=op.line.length;
  alone.push(async()=>{const T='TC-LS19-08 '+SIZE[FULL].n+' King and Queen Mate, tapped while the king is thinking: ';const b=await start(FULL,'king');await b.open();
  try{
    await demoAt(b,'Endgames',KQ,0);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);const s0=await K.seen(b);const [f,t]=lastOf(op,1);
    await b.tapSq(f);const c=await b.sqCenter(t);await b.page.mouse.click(c.x,c.y);
    const early=await b.page.evaluate(()=>new Promise(res=>{let n=0;const look=()=>{const w=((document.querySelector('[data-ct="lesson-note"]')||{}).innerText||'').replace(/\s+/g,' ').trim(),e=document.querySelector('[data-ct="lesson-row-analyze"]');if(/the king is thinking/.test(w)&&e&&!e.disabled){e.click();res(w.slice(0,60));return;}if(++n>300){res(null);return;}setTimeout(look,8);};look();}));
    const a=await boardUp(b,6000),s1=await K.seen(b);await b.settle(3200);const a1=await at(b),s2=await K.seen(b);
    L.say(!!early&&!!a&&a1.moves.length===1&&sq(s1)===sq(s2)&&sq(s2)!==sq(s0),T+'the board shows his move, and nothing moves on it afterwards',{note:early,moves:a1.moves,diff:K.diff(s1,s2)});
    await goBack(b);await lessonUp(b);const s3=await K.seen(b),n3=await D.noteText(b);await b.settle(3200);const s4=await K.seen(b);
    L.say(sq(s3)===sq(s0)&&sq(s4)===sq(s0)&&/^Your move/.test(n3||''),T+'back is his last turn, and it stays so',{note:(n3||'').slice(0,60),diff:K.diff(s0,s4)});
    await b.move(f,t,900);const n5=await K.until(b,12000,async()=>{const n=await D.noteText(b);return /the king answers/.test(n||'')?n:null;});await b.settle(700);await D.tapAnalyze(b);await boardUp(b,6000);const a2=await at(b);
    L.say(!!n5&&a2.moves.length===2,T+'where his move is taken and answered, once',{note:(n5||'').slice(0,80),moves:a2.moves});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();});
  ST.play('08 the mate',async()=>{const T='TC-LS19-08 '+SIZE[FULL].n+' King and Queen Mate, a run that ended in mate: ';
  const b=await start(FULL,'king-mate',{store:{ct_lessonplace:JSON.stringify({[op.name]:{p:'p',v:'',k:N-1,s:op.line.slice(0,-1),msg:'',h:0,m:0,b:0,f:{K:1,hint:null,stage:1}}})}});await b.open();
  const closed=()=>b.page.evaluate(()=>!document.querySelector('[data-ct="lesson-finish-close"]'));
  try{
    await D.openLesson(b,'Endgames',KQ,{keep:true});await b.settle(500);const [f,t]=lastOf(op,N);await b.move(f,t,1200);const n0=await D.noteText(b);
    // his first clean run of a lesson with one line is Learned, and a card over the whole screen says so: he taps Keep going, then closes the lesson's own card
    if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="celebrate"]')))await b.tapText(/^Keep going$/,{wait:500});
    const had=!(await closed());if(had)await b.tapCt('lesson-finish-close',500);const over=await b.page.evaluate(()=>!!document.querySelector('[data-ct="celebrate"]')),s0=await K.seen(b);
    L.say(/is checkmate/.test(n0||'')&&had&&!over&&await closed(),T+'DENOMINATOR the last move of the run is mate, and its cards came up and were closed',{note:(n0||'').slice(0,80),card:had});
    await D.tapAnalyze(b);await boardUp(b,6000);await b.settle(500);const a=await at(b),s1=await K.seen(b);await goBack(b);await lessonUp(b);await b.settle(500);const s2=await K.seen(b),n2=await D.noteText(b),shut=await closed();
    L.say(a.moves.length===N&&sq(s1)===sq(s0)&&sq(s2)===sq(s0)&&n2===n0&&shut,T+'the board has all its moves, and back it is still mate, with the same note and its card closed',{moves:a.moves.length,of:N,note:(n2||'').slice(0,80),cardClosed:shut,diff:K.diff(s0,s2)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();});
}

// ── 10 and 11 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// two waits are held until the gate lets them go: the king's table, worked out in slices of setTimeout 0 (a slice is known by its own text), and a finish's steps (1000 ms, then 780 each)
const HOLD=()=>{const st=window.setTimeout.bind(window);const H=window.__hold={table:0,finish:0,t:[],f:[],n:0,last:0};
  window.setTimeout=(fn,ms,...a)=>{const s=typeof fn==='function'&&!ms?String(fn):'';if(s&&/performance\.now\(\)/.test(s)&&/\.next\(\)/.test(s)){H.n++;H.last=Date.now();if(H.table){H.t.push(fn);return 0;}}
    else if(H.finish&&(ms===1000||ms===780)){H.f.push([fn,ms]);return 0;}return st(fn,ms,...a);};
  window.__letGo=(k)=>{H[k]=0;H.last=Date.now();if(k==='table')for(const f of H.t.splice(0))st(f,0);else for(const [f,ms] of H.f.splice(0))st(f,ms);};};
const tableDone=(b)=>K.until(b,60000,()=>b.page.evaluate(()=>{const H=window.__hold;return !H.table&&H.n>0&&Date.now()-H.last>600;}));
const answered=(b,not)=>K.until(b,12000,async()=>{const n=await D.noteText(b);return /the king answers/.test(n||'')&&!(n||'').includes(not)?n:null;});
const squares=(op,n)=>lastOf(op,n);
const lesson=(re)=>{const w={};new Function('window',fs.readFileSync(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'),'utf8'))(w);const C=w.CTLESSONS;return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]).find(o=>re.test(o.name));};
// what he is waiting for, the lesson, his move (null: the book's), and when Analyze is tapped: the note's words, or how many boards were shown since (1 his move, 2 the king's step after it)
const RUNS=[['the king is thinking, by the engine',/^Two Bishops Mate$/,null,'is thinking'],['the king is thinking, by his table',/^Rook & Knight Mate$/,null,'is thinking'],['the king is moving',/^Queen Mate: the Box Method$/,null,'is moving'],
  ['a refused move is shown',/^King & Rook Mate$/,['a6','a4'],1],['the way out of it is shown',/^King & Rook Mate$/,['a6','a4'],2],['a refused move is shown',/^Queen Mate: the Box Method$/,['e4','e2'],1],['the way out of it is shown',/^Queen Mate: the Box Method$/,['e4','e2'],2]];
// taps the lesson's Analyze button in the page itself, at the moment asked for
const tapWhen=(b,when)=>b.page.evaluate((when)=>{const sig=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];return g?[...g.children].slice(0,64).map(k=>{const i=k.querySelector('img');return i?i.src.length+'.'+i.src.slice(-24):'-';}).join(' '):null;};
  const W=window.__due={saw:[sig()],tapped:0,note:null},t0=Date.now();const look=()=>{const s=sig();if(s!==W.saw[W.saw.length-1])W.saw.push(s);const w=((document.querySelector('[data-ct="lesson-note"]')||{}).innerText||'').replace(/\s+/g,' ').trim(),e=document.querySelector('[data-ct="lesson-row-analyze"]');
    if((typeof when==='number'?W.saw.length-1===when:w.includes(when))&&e&&!e.disabled){W.tapped=1;W.note=w.slice(0,60);e.click();return;}if(Date.now()-t0<9000)setTimeout(look,10);};look();},when);
async function waits(){
  const RR=/^Two-Rook Checkmate$/,rr=lesson(RR),SAY='\u2713 Rh5+: the king answers Kc6.';
  for(const late of [false,true])ST.play('10 the king ready '+(late?'after':'before'),async()=>{const T='TC-LS19-10 '+SIZE[FULL].n+' the Two-Rook Checkmate two moves in, the king ready '+(late?'after':'before')+' he is back: ';
    const b=await start(FULL,'wait-'+(late?'after':'before'),{store:{ct_lessonplace:JSON.stringify({[rr.name]:{p:'p',v:'',k:2,s:rr.line.slice(0,2),msg:SAY,h:0,m:0,b:0,f:{K:null,hint:null,stage:0}}})}});await b.ctx.addInitScript(HOLD);await b.ctx.addInitScript(()=>{window.__hold.table=1;});await b.open();
    try{
      await D.openLesson(b,'Endgames',RR,{keep:true});await b.settle(500);const n0=await D.noteText(b),s0=await K.seen(b),kept=await b.page.evaluate((k)=>{try{return JSON.parse(localStorage.getItem('ct_lessonplace'))[k].msg;}catch(e){return null;}},rr.name);await D.tapAnalyze(b);const a=await boardUp(b,6000);let n1=null;
      if(!late){await b.page.evaluate(()=>window.__letGo('table'));await tableDone(b);await goBack(b);await lessonUp(b);}
      else{await b.settle(600);await goBack(b);await lessonUp(b);n1=await D.noteText(b);await b.page.evaluate(()=>window.__letGo('table'));await tableDone(b);}
      await b.settle(600);const n2=await D.noteText(b),s2=await K.seen(b);
      L.say(/getting ready/.test(n0||'')&&!!a&&a.moves.join(' ')==='Rh5+ Kc6'&&(!late||/getting ready/.test(n1||'')),T+'DENOMINATOR opened again, the note says the king is getting ready; the board has the two moves'+(late?'; back, he still is':''),{note:(n0||'').slice(0,60),moves:a&&a.moves,back:n1&&n1.slice(0,60)});
      if(!late)L.say(kept===SAY,T+'and if he closed the app now, the place kept on the phone has the lesson\'s note, not the words of the wait',{kept});
      L.say((n2||'').includes(SAY)&&sq(s2)===sq(s0),T+'the lesson is as it was, and the note says what it said before the wait',{note:(n2||'').slice(0,80),diff:K.diff(s0,s2)});
      const [f,t]=squares(rr,3);await b.move(f,t,900);const n3=await answered(b,SAY);
      L.say(!!n3,T+'his next move is taken and answered',{move:f+t,note:(n3||await D.noteText(b)||'').slice(0,80)});
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();});
  // and every other wait of every kind of run where the king answers for himself (a line with the book's answers has its own two: TC-LS19-03 and 11)
  alone.push(async()=>{
  const b=await start(FULL,'waits');await b.ctx.addInitScript(HOLD);await b.open();
  for(const [what,re,his,when] of RUNS){const op=lesson(re),T='TC-LS19-10 '+SIZE[FULL].n+' '+op.name+', tapped while '+what+': ';
    try{
      await b.page.evaluate(([k,s])=>localStorage.setItem('ct_lessonplace',JSON.stringify({[k]:{p:'p',v:'',k:2,s,msg:'',h:0,m:0,b:0,f:{K:null,hint:null,stage:0}}})),[op.name,op.line.slice(0,2)]);
      await D.openLesson(b,'Endgames',re,{keep:true});await b.settle(400);await K.until(b,30000,async()=>!/getting ready/.test(await D.noteText(b)||''));await b.settle(400);const s0=await K.seen(b),next=lastOf(op,3),[f,t]=his||next;
      await b.tapSq(f);const c=await b.sqCenter(t);await tapWhen(b,when);await b.page.mouse.click(c.x,c.y);const a=await boardUp(b,12000),s1=await K.seen(b),r=await b.page.evaluate(()=>({tapped:window.__due.tapped,boards:window.__due.saw.length-1,note:window.__due.note}));await b.settle(2600);const a1=await at(b),s2=await K.seen(b);
      const N=2+(typeof when==='number'?when:1);L.say(!!a&&r.tapped===1&&a1.moves.length===N&&sq(s1)===sq(s2)&&sq(s2)!==sq(s0),T+'the board shows what he was looking at, and nothing moves there',{at:r,moves:a1.moves,diff:K.diff(s1,s2)});
      await goBack(b);await lessonUp(b);await b.settle(2600);const s3=await K.seen(b),n3=await D.noteText(b)||'';
      L.say(sq(s3)===sq(s0)&&(his?/^\u2717 .*its box grows from \d+ squares? to \d+/:/^Your move/).test(n3),T+'back is his turn, on the board before that move'+(his?', with the reason':''),{note:n3.slice(0,90),diff:K.diff(s0,s3)});
      await b.move(next[0],next[1],900);const n4=await answered(b,'its box grows');L.say(!!n4,T+'his next move is taken and answered',{move:next.join(''),note:(n4||await D.noteText(b)||'').slice(0,80)});
    }catch(e){arm(T,e);}}
  errs(b,'TC-LS19-10 '+SIZE[FULL].n+' the other waits: ');await b.close();
  });
}
async function finishes(){
  const TX=/^Traxler Counterattack$/,tx=lesson(TX),N=tx.line.length,place=JSON.stringify({[tx.name]:{p:'p',v:'',k:N-1,msg:'',h:0,m:0,b:1}});
  // his last move, with the finish held: its cards closed as a player does
  const toEnd=async(b)=>{await D.openLesson(b,'Gambits',TX,{keep:true});await b.settle(400);await b.page.evaluate(()=>{window.__hold.finish=1;});let g=E.initGame(),m=null;for(const x of tx.line){m=E.findMoveBySAN(g,x);g=E.makeMove(g,m);}const sq=(f,r)=>'abcdefgh'[f]+(8-r);
    await b.move(sq(m.fc,m.fr),sq(m.tc,m.tr),900);const n=await D.noteText(b);if(await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="celebrate"]');return !!e&&e.dataset.kind!=='bank';}))await b.tapText(/^Keep going$/,{wait:500});if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-finish-close"]')))await b.tapCt('lesson-finish-close',500);return n;};
  const held=(b)=>b.page.evaluate(()=>window.__hold.f.length);
  ST.play('11 the finish',async()=>{const T='TC-LS19-11 '+SIZE[FULL].n+' the Traxler Counterattack, its finish still to play: ';const b=await start(FULL,'finish',{store:{ct_lessonplace:place}});await b.ctx.addInitScript(HOLD);await b.open();
  try{
    const n0=await toEnd(b),h=await held(b);await b.settle(3000);const s0=await K.seen(b);await D.tapAnalyze(b);const a=await boardUp(b,6000),s1=await K.seen(b);await b.page.evaluate(()=>window.__letGo('finish'));await b.settle(3200);const a1=await at(b),s2=await K.seen(b);
    L.say(/Complete!.*Watch how it finishes/.test(n0||'')&&h>0&&!!a&&a.moves.length===N,T+'DENOMINATOR the line is played, its finish is due, and the board has its '+N+' moves',{note:(n0||'').slice(0,90),held:h,moves:a&&a.moves.length});
    L.say(sq(s1)===sq(s0)&&sq(s2)===sq(s0)&&a1.moves.length===N,T+'nothing moves on the analysis board',{moves:a1.moves.slice(-3),diff:K.diff(s0,s2)});
    await goBack(b);await lessonUp(b);const on=await K.until(b,6000,async()=>sq(await K.seen(b))!==sq(s0));await b.settle(3000);await D.tapAnalyze(b);await boardUp(b,6000);await b.settle(400);const a2=await at(b);
    L.say(!!on&&a2.moves.length>N&&/#$/.test(a2.moves[a2.moves.length-1]||''),T+'back at the lesson the finish goes on to the mate',{went:!!on,last:a2.moves.slice(N-1)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();});
  // a puzzle's finish is played out the same way (#358; the puzzle is gate 375's, g56 of the first rank (number 57 until batch 18 PZ24): Rxe6, and after the answer Qxg6+)
  const puzzle=async(b)=>{await require('../drive/puzzles').states['train'](b);await b.tapCt('pz-count',400);await b.page.locator('[data-ct="pz-go-num"]').first().fill(String(require('../drive/puzzles').place('g56').n));await b.tapCt('pz-go-btn',900);await b.move('e1','e6',1500);await b.page.evaluate(()=>{window.__hold.finish=1;});await b.move('c2','g6',700);return (await b.page.evaluate(()=>(document.getElementById('root').innerText||''))).replace(/\s+/g,' ');};
  for(const [what,go] of [['the Traxler Counterattack',async(b)=>{const n=await toEnd(b);await b.page.locator('button[aria-label="Close lesson"]').first().click({timeout:6000});await b.settle(200);return /Watch how it finishes/.test(n||'');}],['a puzzle solved two moves before mate',async(b)=>{const w=await puzzle(b);await b.tapCt('pz-back',300);/* the Journey, where the tab bar has Home */return /Next puzzle|Solved|solved|Nicely|nicely|mate/.test(w);}]])ST.play('11 '+what,async()=>{
    const T='TC-LS19-11 '+SIZE[FULL].n+' '+what+', its finish still to play, and he takes up his game: ';const b=await start(FULL,'finish-game',{store:{ct_lessonplace:place}});await b.ctx.addInitScript(HOLD);await b.open();
  try{
    await K.clockGame(b,{pp:1});for(const [f,t] of [['e2','e4'],['c7','c5'],['g1','f3']])await b.move(f,t,350);const g0=await K.seen(b);await K.goHome(b);const done=await go(b),h=await held(b);await b.page.evaluate(()=>{window.__stay=1;});/* from here on: the driver may load the page on its way to the puzzle */await b.home();await b.settle(400);await K.tapRow(b,700);const g1=await K.seen(b),stay=await b.page.evaluate(()=>window.__stay===1);await b.page.evaluate(()=>window.__letGo('finish'));await b.settle(3200);const g2=await K.seen(b);await b.move('d7','d6',500);const k=await K.rec(b);
    L.say(done&&h>0&&stay&&K.same(g0,g1),T+'DENOMINATOR the finish is due, and Home gives his game back, the page never loaded again',{done,held:h,stay,diff:K.diff(g0,g1)});
    L.say(K.same(g0,g2)&&!!k&&k.mv&&k.mv.length===4,T+'the finish does not touch it, and his next move is the fourth',{diff:K.diff(g0,g2),moves:k&&k.mv&&k.mv.length});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();});
}

// ── 09 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function listBehind(){
  const T='TC-LS19-09 '+SIZE[FULL].n+' the list behind the lesson: ';const b=await start(FULL,'list');await b.open();
  const row=(nm,mid)=>b.page.evaluate(([nm,mid])=>{const e=[...document.querySelectorAll('button')].filter(x=>/^\s*[\u2654\u265A]/.test(x.innerText||'')&&x.getBoundingClientRect().width>200).find(x=>((x.querySelector('span[style*="block"]')||x).innerText||'').split('\n')[0].trim()===nm);if(!e)return null;if(mid){e.scrollIntoView({block:'center'});document.getElementById('root').scrollTop+=170;}const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return {x,y:Math.round(y*10)/10,on:r.top>=0&&r.bottom<=innerHeight&&!!h&&e.contains(h)};},[nm,!!mid]);   // tapped well above the middle, where a list that has lost its place would put the row
  try{
    await D.group(b,'Openings');const all=await D.rows(b),nm=all[40]&&all[40].name;const r0=nm&&await row(nm,true);if(!r0||!r0.on)throw new Error('the Openings have no row 41 to tap ('+all.length+' rows)');await b.settle(200);await b.page.mouse.click(r0.x,r0.y);await b.settle(500);
    await D.startDemoPaused(b);await D.fwd(b,2);await D.tapAnalyze(b);const a=await boardUp(b,6000);   // at the start position, before any move, the button is off
    await goBack(b);await lessonUp(b);await b.page.locator('button[aria-label="Close lesson"]').first().click({timeout:6000});await b.settle(400);const r1=await row(nm);
    L.say(!!a&&!!r1&&r1.on&&Math.abs(r1.y-r0.y)<=1.5&&all[40].y>1500,T+'row 41, "'+nm+'", is where it was tapped, after the lesson was analyzed, gone back to and closed',{before:r0,after:r1,rows:all.length,down:all[40].y});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  // each of these puts its arms in line: on the stage, or behind it in `alone`
  if(runs('demo'))for(const g of GEOS)alone.push(()=>walkthrough(g));
  if(runs('practice')){ST.play('02 practice',practice);ST.play('02 finished',finished);}
  if(runs('answer'))alone.push(beforeTheAnswer);
  if(runs('endgame'))alone.push(endgame);
  if(runs('door'))ST.play('05 the other door',otherDoor);
  if(runs('behind'))ST.play('06 a review behind',behind);
  if(runs('drill'))ST.play('07 the drill card',drillCard);
  if(runs('king'))await ownKing();
  if(runs('list'))ST.play('09 the list behind',listBehind);
  if(runs('waits'))await waits();
  if(runs('finish'))await finishes();
  await ST.all();
  for(const arms of alone)await arms();   // one browser on the machine, in the order they always ran in
},'489-a-lesson-analysis-opens-at-its-move-and-goes-back');
