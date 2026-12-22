'use strict';
// gates/regress/406-navigation-row-under-the-buttons.js - LESSONS, TACTICS, STRATEGY AND THE MISTAKES DRILL END WITH PUZZLES' ROW UNDER THE
// BUTTONS: PREVIOUS AND NEXT AS WORDS (ICONS WHERE A WORD DOES NOT FIT), THE COUNT BOX BETWEEN THEM; LESSONS TAKE IT FROM 600 TALL. TC-LY21a..g.
//
// WHY [batch 18 #557 B3; jobs/the-navigation-row-under-the-buttons-on-lessons-tactics-strategy-and-the-drill-2026-12-19]: his Desk 229 A, 'the
// three-box row as drawn, at 375x761, on Lessons, Tactics, Strategy and the mistakes drill' (claude/agents/shots/ly21-mock-375x761.png); his Desk
// 230 A, 'short phones match his phone ... Lessons take C2 under 700 tall: the moves line sits above the board, the board keeps its width ... At
// 320 wide, where the word Previous does not fit, the arrows show as icons'; and his Desk 244 B, 'on 568-tall phones, lessons keep TODAY's layout
// (the Lesson row in More) with the board full width. The change applies from about 600 tall up'. Standing rule (Desk 244): the board always has
// to be full size. The drill on a phone under 700 tall is NOT read here: its row there is his open question q12.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine.
// WHAT IT READS: the bundle under test (CT_APP). Lessons by drive/lesson 'demo-m4' (the Italian Game, move 4 of the demo) and
// 'practice-complete'; Tactics by drive/lesson 'tactics', Strategy by a tap on its chip there; the mistakes drill from the Review screen with three
// cards (gate 123's store). Every control by its NAME (aria-label), the count by its WORDS, the board as the widest 8-column grid - never by a hook
// this change added (#432). Geometries: kunal761 (his phone), 390 (390x844), w375h667 and w360 (600 to 699 tall), se (320x568).
//  TC-LY21a THE ROW: Previous and Next (lesson / motif / idea / card) are under the board, level, 44 tall, the same width (within 1), with the count
//           ('Lesson N of M', 'Motif N of M', 'N of M', 'Idea N of M', 'Card N of M') between them in a box with a face (a painted background),
//           at least 1.5 times as wide as either end box - Puzzles' 1 : 1.7 : 1 - all three on screen.
//  TC-LY21b THE WORDS: on his phone and at 390 wide the ends read 'Previous' and 'Next', whole (no box narrower than its content); where a word
//           does not fit (the box narrower than it) the word goes and the arrow stays, at least 24 wide - never a cut word.
//  TC-LY21c the board is the screen's width and #root holds its content (nothing scrolls).
//  TC-LY21d LESSONS FROM 600 TALL (w375h667, w360): the moves line ('1. e4 ...') is above the board, the icon row (Play) under it, the Lesson row under
//           the icon row - C2, as at his phone.
//  TC-LY21e LESSONS AT 568 TALL (se): today's layout - no Lesson row on the screen (it is the More sheet's) and the board 320 wide.
//  TC-LY21f the lesson's finish card (practice-complete) at w375h667 covers the rows under the board, never the board: its top at or under the
//           board's foot, its foot on screen.
//  TC-LY21g zero app errors.
// CONTROL-RECORD: e1b78b3f 2026-12-22 total=90 red=28 scope=trial:8ebfbf139afe how=batch 18 B3, THE TREE BEFORE (3ec8dbf9's chess.jsx, the run head with B2's LY24 merged): TC-LY21a and b red on all four pages at kunal761 and 390 (bare 44 arrows, the count with no box), a, b and d red on lessons at w375h667 and w360 (the Lesson row in More, the moves line under the board), a red on Tactics and Strategy at w375h667, w360 and se; the tree after (trial 49aa72c0c5fe, 43440ce2's chess.jsx) 90/0
const L=require('../lib');const D=require('../drive/lesson');
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7','d2d7'];
const ROWS=FENS.map((f,i)=>({fen:f,uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Blunder',drop:25}}));
const PAGES={lesson:{nav:'lesson',cnt:/^Lesson \d+ of \d+/},tactics:{nav:'motif',cnt:/^(Motif )?\d+ of \d+/},strategy:{nav:'idea',cnt:/^(Idea )?\d+ of \d+/},drill:{nav:'card',cnt:/^(Card )?\d+ of \d+/}};
const READ=(nav)=>{
  const R=e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
  const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const btn=re=>[...document.querySelectorAll('button,[role=button]')].filter(e=>vis(e)&&re.test(e.getAttribute('aria-label')||'')).map(e=>{const svg=e.querySelector('svg');return {...R(e),txt:(e.innerText||'').trim(),sw:e.scrollWidth,cw:e.clientWidth,svg:svg?R(svg):null};});
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  const face=e=>{for(let x=e;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x).backgroundColor;const m=c.match(/rgba?\(([^)]+)\)/);if(m){const a=m[1].split(',').map(Number);if((a.length<4||a[3]>0.01))return {...R(x),bg:c};}}return null;};
  const cnt=[...document.querySelectorAll('div,span,button')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim())).map(e=>({e,txt:(e.textContent||'').trim()})).filter(o=>/^(Lesson |Motif |Idea |Card )?\d+ of \d+/.test(o.txt)).map(o=>({...R(o.e),txt:o.txt.slice(0,40),face:face(o.e)}));
  const ml=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&/^1\.\s*e4/.test((e.innerText||'').trim())).map(R).sort((p,q)=>p.w*p.h-q.w*q.h)[0]||null;
  const play=[...document.querySelectorAll('button')].filter(e=>vis(e)&&/^(Play|Pause)/i.test(e.getAttribute('aria-label')||'')).map(R)[0]||null;
  const fin=[...document.querySelectorAll('[role=dialog]')].filter(e=>vis(e)&&/Lesson complete/i.test(e.getAttribute('aria-label')||'')).map(R)[0]||null;
  const root=document.getElementById('root');
  return {vw:innerWidth,vh:innerHeight,root:[root.scrollHeight,root.clientHeight],board:g?R(g):null,
    prev:btn(new RegExp('^Previous '+nav,'i')),next:btn(new RegExp('^Next '+nav,'i')),cnt,ml,play,fin};};
async function reach(b,pg){
  if(pg==='lesson')await D.states['demo-m4'](b);
  else if(pg==='lessonend')await D.states['practice-complete'](b);
  else if(pg==='tactics')await D.states['tactics'](b);
  else if(pg==='strategy'){await D.states['tactics'](b);await b.tapText(/^Strategy$/);}
  else{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});}
  await b.settle(1500);}
L.run(async()=>{
  const GEOS=(process.env.CT_G406_GEOS||'kunal761,390,w375h667,w360,se').split(',').filter(x=>x&&x!=='-');
  const PG=(process.env.CT_G406_PAGES||'lesson,tactics,strategy,drill,lessonend').split(',');
  for(const geo of GEOS)for(const pg of PG){
    const vh0=L.GEOS&&L.GEOS[geo]?L.GEOS[geo].h:null;
    if(pg==='drill'&&vh0!=null&&vh0<700)continue;   /* his open question q12: the drill under 700 tall is not this job's */
    if(pg==='lessonend'&&geo!=='w375h667')continue;
    const tag=geo+' '+pg;const P=PAGES[pg==='lessonend'?'lesson':pg];
    const b=await L.launch({geo,name:'g406-'+pg+'-'+geo,store:pg==='drill'?{ct_mymistakes:ROWS,ct_pool:'3'}:{ct_pool:'3'}});await b.open();let ok=true;
    try{await reach(b,pg);}catch(e){ok=false;L.note(tag+' could not reach the page: '+String(e&&e.message||e).split('\n')[0]);}
    const m=await b.page.evaluate(READ,P.nav);
    L.say(ok&&!!m.board,'TC-LY21 '+tag+' PRECONDITION the page is up with its board ('+(m.board&&(m.board.t+' / '+m.board.w))+', '+m.vw+'x'+m.vh+')',m.board);
    const lessonFold=(pg==='lesson'||pg==='lessonend')&&m.vh<600;
    if(pg==='lessonend'){
      const f=m.fin,bd=m.board;
      L.say(!!f&&!!bd&&f.t>=bd.b-0.5&&f.b<=m.vh+0.5,'TC-LY21f '+tag+' the finish card ('+(f&&(f.t+'..'+f.b))+') sits under the board ('+(bd&&bd.b)+') and on screen ('+m.vh+')',{f,bd});
      L.say(!!bd&&Math.abs(bd.w-m.vw)<=0.6&&m.root[0]<=m.root[1],'TC-LY21c '+tag+' the board is '+(bd&&bd.w)+' of '+m.vw+' wide and #root holds its content ('+m.root[0]+' of '+m.root[1]+')',{bd,root:m.root});
    }else if(lessonFold){
      const onRow=m.prev.concat(m.next);
      L.say(onRow.length===0&&!!m.board&&Math.abs(m.board.w-m.vw)<=0.6&&m.root[0]<=m.root[1],'TC-LY21e '+tag+' at 568 tall the lesson keeps today\'s layout: '+onRow.length+' Lesson-row buttons on the screen (the row is the More sheet\'s), the board '+(m.board&&m.board.w)+' of '+m.vw+', #root '+m.root[0]+' of '+m.root[1],{onRow,board:m.board});
    }else{
      const bd=m.board;const pv=m.prev.find(x=>bd&&x.t>=bd.b-0.5),nx=m.next.find(x=>bd&&x.t>=bd.b-0.5);
      const c=m.cnt.filter(x=>pv&&nx&&P.cnt.test(x.txt)&&x.l>=pv.r-0.5&&x.r<=nx.l+0.5&&x.t>=pv.t-1&&x.b<=pv.b+1).sort((p,q)=>p.w*p.h-q.w*q.h)[0];
      const box=c&&c.face&&c.face.l>=pv.r-0.5&&c.face.r<=nx.l+0.5?c.face:null;
      L.say(!!pv&&!!nx&&Math.abs(pv.t-nx.t)<=1&&Math.abs(pv.h-44)<=1&&Math.abs(nx.h-44)<=1&&Math.abs(pv.w-nx.w)<=1&&pv.b<=m.vh+0.5&&!!box&&box.w>=1.5*pv.w&&Math.abs(box.h-44)<=1,
        'TC-LY21a '+tag+' Previous and Next '+P.nav+' under the board ('+(bd&&bd.b)+'), level and 44 tall, '+(pv&&pv.w)+' and '+(nx&&nx.w)+' wide; the count "'+(c&&c.txt)+'" in a box with a face '+(box&&(box.w+'x'+box.h+' '+box.bg))+' between them, on screen ('+(pv&&pv.b)+' of '+m.vh+')',{prev:m.prev,next:m.next,cnt:m.cnt.slice(0,4)});
      const wordOk=x=>x&&(x.txt===''?(!!x.svg&&x.svg.w>=24):(x.sw<=x.cw+0.5));
      const wantWords=geo==='kunal761'||geo==='390';
      L.say(!!pv&&!!nx&&wordOk(pv)&&wordOk(nx)&&(!wantWords||(pv.txt==='Previous'&&nx.txt==='Next'))&&(pv.txt===''||pv.txt==='Previous')&&(nx.txt===''||nx.txt==='Next'),
        'TC-LY21b '+tag+' the ends read "'+(pv&&pv.txt)+'" and "'+(nx&&nx.txt)+'"'+(wantWords?' (the words, his phone and 390)':'')+', whole (content '+(pv&&pv.sw)+' in '+(pv&&pv.cw)+'), or a bare arrow at least 24 wide ('+(pv&&pv.svg&&pv.svg.w)+')',{pv,nx});
      L.say(!!bd&&Math.abs(bd.w-m.vw)<=0.6&&m.root[0]<=m.root[1],'TC-LY21c '+tag+' the board is '+(bd&&bd.w)+' of '+m.vw+' wide and #root holds its content ('+m.root[0]+' of '+m.root[1]+')',{bd,root:m.root});
      if(pg==='lesson'&&m.vh<700){
        L.say(!!m.ml&&!!bd&&m.ml.b<=bd.t+0.5&&!!m.play&&m.play.t>=bd.b-0.5&&!!pv&&pv.t>=m.play.b-0.5,'TC-LY21d '+tag+' C2 under 700 tall: the moves line ('+(m.ml&&(m.ml.t+'..'+m.ml.b))+') above the board ('+(bd&&bd.t)+'), Play ('+(m.play&&m.play.t)+') under it, the Lesson row ('+(pv&&pv.t)+') under the icon row',{ml:m.ml,play:m.play,bd});}
    }
    L.say(b.errs.length===0,'TC-LY21g '+tag+' zero app errors',b.errs.slice(0,3));
    await b.close();}
},'406-navigation-row-under-the-buttons');
