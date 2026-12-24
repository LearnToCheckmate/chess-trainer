'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no line here reads an engine number.
// gates/regress/457-each-lesson-miss-helps-a-little-more.js - IN LESSON PRACTICE THE FIRST MISS ON A MOVE READS AS IT DID, THE SECOND LIGHTS THE
// PIECE TO MOVE, THE THIRD LIGHTS THE MOVE AND NAMES IT; AND THE LINE DOES NOT OFFER THE BULB WHILE THE BULB IS ON. TC-LS15a..l.
//
// WHY [#557 batch 18 B5; jobs/more-help-on-the-second-and-third-miss-in-a-lesson-2026-12-23, his idea 6 of 23 Dec; the app audit's A5-15]. In the
// Italian Game's practice 1.d4, 1.a3 and 1.h3 each read "isn't the line. Try again. (Tap 💡 Hint to see it.)", the third exactly like the first, and
// with the bulb on and the move lit on the board the line still told him to tap Hint. A run with a wrong try cannot count as flawless any more, so more
// help from there costs him nothing.
//
// WHAT IS READ: the line as he reads it (the bubble's text, whole), and the lit squares by NAME - the squares painted in the bulb's own colour
// (rgba(255, 200, 30, .75), as gates 48, 84 and 156 read them). That the colour is the bulb's is read here too (TC-LS15g: the bulb lights both squares
// of the book move), so an unlit reading is a reading. The move's name and its note are READ from window.CTLESSONS, not typed.
//  TC-LS15a PRECONDITION practice at the lesson's first move: the board up, the bulb off, no square lit; playing White, his warn-first line is on the
//           screen, playing Black too (since LS22; the app drew none for Black when this gate was written, gate 478 TC-LS22i)
//  TC-LS15b the first miss reads as it did, word for word, and lights nothing
//  TC-LS15c the second miss lights the square of the piece to move and no other, and its line says to try again with the lit piece
//  TC-LS15d the third miss lights the move's two squares and no other, and its line names the move with the lesson's note for it and does not say Hint
//  TC-LS15e the board has not moved or changed a piece through the misses, and each line is whole in the bubble or can be scrolled to its end
//  TC-LS15f the right move puts the light out, and the first miss on the NEXT move reads and lights as a first miss again
//  TC-LS15g the bulb tapped after a miss: the move's two squares are lit and the line has no word of the Hint; tapped off, the offer is back and nothing
//           is lit
//  On his phone upright only:
//  TC-LS15h a fourth miss stays as the third; the run is played to Complete! with no bulb: its line says a wrong try slipped in, not that hints were on,
//           and no day is kept (ct_learnprog) - the help is not counted as a hint, and the run is not flawless, as before
//  TC-LS15i Practice again: the count starts from none (the first miss reads as a first), and with the bulb on a miss reads and lights as it always did
//  TC-LS15j a lesson where the king answers for himself (Two Bishops Mate): Bf6, which leaves the bishop to be taken, three times - the same three steps
//           with that lesson's own reason
//  TC-LS15k WENT [#557 B5, LS22; jobs/one-set-of-move-buttons-in-lessons-2026-12-23]: it stepped back in the middle of a run with the row marked LIVE
//           and read the light out there. That row is gone: during a run there is no stepping back, and once it is over there is no move to light.
//  TC-LS15l [#557, batch 18, B9] a lesson in stages (Two Bishops Mate) opens on its first stage's words, and under them, before the first move, stands the line saying what the bulb costs, as in every other
//           lesson; with the bulb on it says that hints are on, and it is gone after a try. Until then no lesson in stages had that line.
//
// GEOMETRY: 375x761+51,31 (his phone) and 320x568 upright, 812x375+0,21,47,47 (his phone on its side, with the real insets), 1280x800 (a laptop). The
// small phone plays Black (Sicilian Defense), so the lit squares are read on a turned board too.
// NOT COVERED: which wrong moves get a reason of their own (gate 124 and gate 11 TC-LS-064); the engine's refusals in a free run (gate 84), whose last
// sentence is the same three; the bulb's rules at the start of a run (gate 48).
// CELLS: CT_G457_CELLS=phone,small,side,laptop,free picks cells (all by default).
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=44 red=10 scope=trial:90749cb47c54 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/more-help-on-the-second-and-third-miss-in-a-lesson-2026-12-23.json, break no-light-after-misses: only the bulb lights the board, as before this job: the second and third miss say the piece or the move is lit and nothing is - red: TC-LS15c, TC-LS15d, TC-LS15h, TC-LS15j; the real code (bundle ef6ffb6b62db) 44 of 44 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=44 red=13 scope=trial:9f7e1444f203 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/more-help-on-the-second-and-third-miss-in-a-lesson-2026-12-23.json, break count-carried-to-the-next-move: the misses are counted over the whole run, not for the move in hand: the first miss on the next move gives the move away - red: TC-LS15f, TC-LS15i, TC-LS15g; the real code (bundle ef6ffb6b62db) 44 of 44 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=44 red=4 scope=trial:23d5efe37214 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/more-help-on-the-second-and-third-miss-in-a-lesson-2026-12-23.json, break offer-stays-with-the-bulb-on: the line still says to tap the Hint with the bulb on and the move lit on the board, the half of the finding everyone agreed on - red: TC-LS15g; the real code (bundle ef6ffb6b62db) 44 of 44 in the same run
const L=require('../lib');const D=require('../drive/lesson');
const CELLS=(process.env.CT_G457_CELLS||'phone,small,side,laptop,free').split(',').map(s=>s.trim()).filter(Boolean);
// THIS GATE'S CHECKS GO THROUGH `say`, ITS OWN NAME FOR L.say [batch 18, QA49]: gates/control-audit.js counts `L.say(` lines, and with none in the file no control record of this gate could be read.
// CONTROL-ASSERT-CALL: say
const say=L.say;const short=(e)=>String(e&&e.message||e).slice(0,200);
const ITALIAN={grp:'Openings',name:'Italian Game',re:/^Italian Game$/,miss:[['d2','d4','d4'],['a2','a3','a3'],['h2','h3','h3'],['h2','h4','h4']],book:['e2','e4'],
  next:{miss:['a2','a3','a3'],book:['g1','f3']},rest:[['g1','f3'],['f1','c4'],['c2','c3'],['d2','d3']]};
const SICILIAN={grp:'Openings',name:'Sicilian Defense',re:/^Sicilian Defense$/,miss:[['a7','a6','a6'],['h7','h6','h6'],['b8','a6','Na6']],book:['c7','c5'],next:{miss:['a7','a6','a6'],book:['d7','d6']}};
const HIT=' (Tap 💡 Hint to see it.)',HMV=' (Tap 💡 Hint to see the move.)';
const lc=(t)=>{t=String(t||'').trim();return t?t.charAt(0).toLowerCase()+t.slice(1).replace(/\.?$/,'.'):'';};   // the app's own way of joining a note to a sentence

const click=(b,sel)=>b.page.locator(sel).first().click({timeout:6000});   // a real press, once the button is on the screen and nothing is over it
// ── readers ──
// the squares painted in the bulb's colour, by name (gate 84's reading)
const lit=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const kids=[...g.children].slice(0,64);const bl=kids[56]?(kids[56].innerText||''):'',br=kids[63]?(kids[63].innerText||''):'';const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const nm=(i)=>{const c=i%8,rw=Math.floor(i/8);const f=flip?7-c:c,r=flip?rw:7-rw;return String.fromCharCode(97+f)+(r+1);};
  const out=[];kids.forEach((k,i)=>{if([...k.children].some(d=>d.style&&d.style.background==='rgba(255, 200, 30, 0.75)'))out.push(nm(i));});return out.sort();});
// the board's box and which picture stands on each square
const board=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;const r=g.getBoundingClientRect();
  const h=(s)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36);};return {x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,p:h([...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?h(im.getAttribute('src')||''):'.';}).join())};});
// the line under the board's name as he reads it, whole; and whether its box shows all of it or scrolls to the rest
const line=(b)=>b.page.evaluate(async()=>{const t=(e)=>e?(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim():'';const x=document.querySelector('[data-ct="lesson-bubble-txt"]');const p=x&&x.querySelector('[data-ct="lesson-prompt"]');const w=x&&x.querySelector('[data-ct="lesson-hint-warn"]');
  if(!x)return {t:t(document.querySelector('[data-ct="lesson-note"]')),warn:'',whole:false,box:null};
  const end0=x.scrollTop;x.scrollTop=x.scrollHeight;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const all=x.scrollTop+x.clientHeight>=x.scrollHeight-1;const sc=x.scrollTop;x.scrollTop=end0;
  return {t:t(p),warn:t(w),whole:all,box:x.clientHeight+' tall for '+x.scrollHeight+(sc>0?', scrolls to its end':'')};});
const notes=(b,name)=>b.page.evaluate((name)=>{const C=window.CTLESSONS||{};for(const k of Object.keys(C))for(const o of (C[k]||[]))if(o.name===name)return {line:o.line,notes:o.notes,side:o.side};return null;},name);
const at=(b)=>Promise.all([line(b),lit(b),board(b)]).then(([l,s,bd])=>({l,s,bd}));
const same=(a,c)=>!!a&&!!c&&Math.abs(a.x-c.x)<0.6&&Math.abs(a.y-c.y)<0.6&&Math.abs(a.w-c.w)<0.6&&a.p===c.p;
const sq=(a)=>a&&a.length?a.join(' and '):'none';const eq=(a,c)=>!!a&&a.join()===c.slice().sort().join();
async function miss(b,m){await b.move(m[0],m[1],700);await b.settle(250);return at(b);}
const bulb=async(b)=>{await D.tapBtn(b,/^Hints$/,450);return at(b);};
async function practice(b,x){await D.openLesson(b,x.grp,x.re);await D.startDemoPaused(b);await D.toEnd(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);await D.ready(b);await b.settle(300);}

// ── the three misses, the right move, the next move's first miss and the bulb: every cell ──
async function three(b,T,x,o){o=o||{};let err=null,s0=null,m=[],r=null,f=null,g1=null,g0=null,C=null;
  try{await practice(b,x);C=await notes(b,x.name);s0=await at(b);for(let i=0;i<3;i++)m.push(await miss(b,x.miss[i]));if(o.after3)await o.after3(m);}catch(e){err=short(e);}
  const k=C&&C.side==='b'?1:0,san=C?C.line[k]:'?',M=C?C.line.filter((_,i)=>i%2===k).length:0;
  say(!err&&!!s0&&!!C&&/^Your move/.test(s0.l.t)&&/this try does not count/.test(s0.l.warn)&&/^You can use a hint/.test(s0.l.warn)&&eq(s0.s,[]),T+'TC-LS15a PRECONDITION '+x.name+' practice at move 1, the bulb off and nothing lit: "'+(s0&&s0.l.t)+' '+(s0&&s0.l.warn)+'", lit '+sq(s0&&s0.s),{err,s0});
  if(m.length<3){say(false,T+'TC-LS15b the three misses were made',{err});return null;}
  const w1='✗ '+x.miss[0][2]+" is not the move in this lesson. Try again."+HIT+' · 1 of '+M,w2='✗ '+x.miss[1][2]+" is not the move in this lesson. Try again with the lit piece."+HMV+' · 1 of '+M,w3='✗ The move here is '+san+': '+lc(C.notes[k])+' Try again. · 1 of '+M;
  say(m[0].l.t===w1&&eq(m[0].s,[]),T+'TC-LS15b the first miss reads as it did: "'+m[0].l.t+'", lit '+sq(m[0].s),{want:w1});
  say(m[1].l.t===w2&&eq(m[1].s,[x.book[0]]),T+'TC-LS15c the second miss lights the piece to move ('+x.book[0]+'): lit '+sq(m[1].s)+'; "'+m[1].l.t+'"',{want:w2});
  say(m[2].l.t===w3&&eq(m[2].s,x.book),T+'TC-LS15d the third miss lights the move ('+x.book.join(' to ')+') and names it: lit '+sq(m[2].s)+'; "'+m[2].l.t+'"',{want:w3});
  say(m.every(q=>same(q.bd,s0.bd))&&m.every(q=>q.l.whole),T+'TC-LS15e through the misses the board stands still ('+(s0.bd&&(s0.bd.w+' wide at '+s0.bd.x+', '+s0.bd.y))+') with every piece on its square, and each line can be read to its end ('+m.map(q=>q.l.box).join('; ')+')',{b:m.map(q=>q.bd),s0:s0.bd});
  err=null;try{if(o.before4)await o.before4();await b.move(x.book[0],x.book[1],1500);await b.settle(400);r=await at(b);f=await miss(b,x.next.miss);if(o.noBulb!==true){g1=await bulb(b);g0=await bulb(b);}}catch(e){err=short(e);}
  const f1='✗ '+x.next.miss[2]+" is not the move in this lesson. Try again."+HIT+' · 2 of '+M;
  say(!err&&!!r&&!!f&&eq(r.s,[])&&f.l.t===f1&&eq(f.s,[]),T+'TC-LS15f the right move puts the light out (lit '+sq(r&&r.s)+'), and the first miss on the next move is a first miss again: "'+(f&&f.l.t)+'", lit '+sq(f&&f.s),{err,want:f1});
  if(o.noBulb!==true)bulbLines(T,g1,g0,x,f1,M,err);
  return {C,M,san,w1};}
function bulbLines(T,g1,g0,x,f1,M,err){const on='✗ '+x.next.miss[2]+" is not the move in this lesson. Try again. · 2 of "+M;
  say(!err&&!!g1&&g1.l.t===on&&eq(g1.s,x.next.book),T+'TC-LS15g with the bulb on the line does not offer it: "'+(g1&&g1.l.t)+'", and the move is lit ('+sq(g1&&g1.s)+')',{err,want:on,lit:x.next.book});
  say(!err&&!!g0&&g0.l.t===f1&&eq(g0.s,[]),T+'TC-LS15g with the bulb off again the offer is back: "'+(g0&&g0.l.t)+'", lit '+sq(g0&&g0.s),{err,want:f1});}

// ── his phone: the whole run with no bulb, then a second run ──
async function phone(){const A='375x761+51,31 ';const T=A;const b=await L.launch({geo:'kunal761',name:'g457-phone',store:{ct_pool:'3'}});await b.open();const x=ITALIAN;let m4=null,fin='',lp=null,err=null,n1=null,on=null,off=null,h2=null;
  const R=await three(b,T,x,{noBulb:true,before4:async()=>{m4=await miss(b,x.miss[3]);}});
  if(R){
    try{for(const [f,t] of x.rest){await b.move(f,t,1100);if(/Complete!/.test((await D.noteText(b))||''))break;}await b.settle(900);fin=(await D.noteText(b))||'';lp=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_learnprog')||'{}');}catch(e){return null;}});}catch(e){err=short(e);}
    const w3='✗ The move here is '+R.san+': '+lc(R.C.notes[0])+' Try again. · 1 of '+R.M;
    say(!!m4&&m4.l.t===w3&&eq(m4.s,x.book),T+'TC-LS15h a fourth miss stays as the third: lit '+sq(m4&&m4.s)+'; "'+(m4&&m4.l.t)+'"',{want:w3});
    const it=lp&&lp[x.name],days=it&&it.days?it.days.length:0;
    say(!err&&/Complete!/.test(fin)&&/One wrong move, so this one does not count|Nearly there\. Play it once with no hints and no wrong moves/.test(fin)&&fin.indexOf('You had hints on')<0&&!!lp&&days===0,T+'TC-LS15h the run played to its end with no bulb is not flawless, as before: "'+fin.slice(0,150)+'", days kept '+days,{err,lp});
    // i: Practice again, a new count; then the bulb on for a miss
    err=null;try{await click(b,'[data-ct="lesson-finish-again"]');await b.settle(700);n1=await miss(b,x.miss[0]);on=await bulb(b);off=await bulb(b);await bulb(b);h2=await miss(b,x.miss[1]);}catch(e){err=short(e);}
    say(!err&&!!n1&&n1.l.t===R.w1&&eq(n1.s,[]),T+'TC-LS15i in a new run the count starts from none: "'+(n1&&n1.l.t)+'", lit '+sq(n1&&n1.s),{err,want:R.w1});
    const g1='✗ '+x.miss[0][2]+" is not the move in this lesson. Try again. · 1 of "+R.M;
    say(!err&&!!on&&on.l.t===g1&&eq(on.s,x.book),T+'TC-LS15g with the bulb on the line does not offer it: "'+(on&&on.l.t)+'", and the move is lit ('+sq(on&&on.s)+')',{err,want:g1});
    say(!err&&!!off&&off.l.t===R.w1&&eq(off.s,[]),T+'TC-LS15g with the bulb off again the offer is back: "'+(off&&off.l.t)+'", lit '+sq(off&&off.s),{err,want:R.w1});
    say(!err&&!!h2&&h2.l.t===w3&&eq(h2.s,x.book),T+'TC-LS15i with the bulb on a miss reads and lights as it always did: "'+(h2&&h2.l.t)+'", lit '+sq(h2&&h2.s),{err,want:w3});}
  say(b.errs.length===0,A+'TC-LS15 zero app errors',b.errs.slice(0,3));await b.close();}

async function cell(A,opt,x){const b=await L.launch({...opt,store:{ct_pool:'3'}});await b.open();await three(b,A,x,{});
  say(b.errs.length===0,A+'TC-LS15 zero app errors',b.errs.slice(0,3));await b.close();}

// ── a lesson where the king answers for himself ──
async function free(){const A='375x761+51,31 ',T=A+'Two Bishops Mate: ';const b=await L.launch({geo:'kunal761',name:'g457-free',store:{ct_pool:'3'}});await b.open();let err=null,s0=null,g1=null;const m=[];
  try{await practice(b,{grp:'Endgames',re:/^Two Bishops Mate$/});g1=await bulb(b);await bulb(b);s0=await at(b);for(let i=0;i<3;i++)m.push(await miss(b,['d4','f6','Bf6']));}catch(e){err=short(e);}
  const why='✗ Bf6 leaves your bishop on f6 for the king to take, and the mate needs it.';const want=[[' Try again.',[]],[' Try again with the lit piece.',['d4']],[' Try again: the move is lit.',['d4','e5']]];
  say(!!s0&&!!g1&&/^Stage 1 of 2 \u00b7 Into the corner: /.test(s0.l.t)&&/^You can use a hint, but then this try does not count\.$/.test(s0.l.warn)&&/^Hints are on, so this try does not count\.$/.test(g1.l.warn)&&s0.l.whole&&m.length>0&&m[0].l.warn==='',T+'TC-LS15l before the first move the note has the first stage\'s words and what the bulb costs: "'+(s0&&s0.l.t.slice(0,40))+'..." and "'+(s0&&s0.l.warn)+'" (with the bulb on "'+(g1&&g1.l.warn)+'"), all of it can be read ('+(s0&&s0.l.box)+'), and after a try the line is gone',{err,s0:s0&&s0.l,on:g1&&g1.l});
  say(!err&&!!s0&&eq(s0.s,[])&&m.length===3&&m.every((q,i)=>q.l.t.startsWith(why+want[i][0]+' · ')&&eq(q.s,want[i][1])&&same(q.bd,s0.bd)),T+'TC-LS15j Bf6 three times: '+m.map((q,i)=>(i+1)+' "'+q.l.t.replace(why,'...')+'", lit '+sq(q.s)).join('; '),{err,lines:m.map(q=>q.l.t)});
  say(b.errs.length===0,T+'TC-LS15 zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{
  for(const c of CELLS){
    if(c==='phone')await phone();
    else if(c==='small')await cell('320x568 ',{geo:'se',name:'g457-small'},SICILIAN);
    else if(c==='side')await cell('812x375+0,21,47,47 ',{geo:'w812h375',realInsets:'0,21,47,47',name:'g457-side'},ITALIAN);
    else if(c==='laptop')await cell('1280x800 ',{geo:'w1280h800',name:'g457-laptop'},ITALIAN);
    else if(c==='free')await free();
    else throw new Error('CT_G457_CELLS: no cell called '+c);}
},'457-each-lesson-miss-helps-a-little-more');
