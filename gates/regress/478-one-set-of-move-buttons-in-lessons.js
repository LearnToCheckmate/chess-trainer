'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no line here reads an engine number.
// gates/regress/478-one-set-of-move-buttons-in-lessons.js - A LESSON HAS ONE SET OF MOVE BUTTONS, THE SOLID TRIANGLES OF ITS OWN ROW: NO SECOND ROW
// MARKED LIVE BEFORE, DURING OR AFTER PRACTICE, AND ONCE PRACTICE IS OVER THE TRIANGLES STEP THE WHOLE RUN BACK AND FORWARD. TC-LS22a..i.
//
// WHY [#557 batch 18 B5; jobs/one-set-of-move-buttons-in-lessons-2026-12-23, his B on question 267, Wed 23 Dec 2026; the app audit's A5-11]. On a wide
// screen practice drew a second row in the column: first, back, the word LIVE with a green dot, forward, last - 36 tall, thin arrows, switched off
// before the first move, and under the fold on a phone held sideways. The record says to take it out, "the solid triangles already step through the
// moves", and closes when "the triangles step the whole line after practice". They did not yet: the row's triangles were the demo's alone, so with the
// second row gone nothing would step back after practice. Now, when the run is over, Back a move stands at the row's left end and Forward a move at
// its right end on every screen (his q6's order), and they step the run's own positions.
// THE BULB'S LINE, mended in the same code: playing White a run opened with 'Using the bulb means this run won't bank a day'; playing Black it never
// did, because White's first move has been made and the check asked for move 0.
//
// HOW: practice is played by taps on the board. A position is read from the PICTURES on the 64 squares, decoded by the start position's own (which holds
// all twelve pieces), and compared with the position the app's move code makes of the same moves here (gates/engine-extract.js). The buttons are found
// by their names in the lesson's icon row; the second row by what it said and drew (LIVE; a button that is only a first, back, forward or last arrow).
//  TC-LS22a PRECONDITION the lesson's demo, its practice before and after the first move, and its end were each reached
//  TC-LS22b in all four there is no LIVE and no button of the second row
//  TC-LS22c when practice is over the icon row is Back a move, the practice's own buttons, Forward a move; both triangles are the solid ones; Forward is
//           off (the board is at the end) and Back is on; every button 44 tall and at least 44 wide; Analyze this line is in the row from 360 of width
//           and else in the More sheet, Flip board from 310 sideways
//  TC-LS22d Back a move steps the whole run: from the last position to the first, one move at a time, each the right position, then it is off
//  TC-LS22e Forward a move steps it all the way back to the end, then it is off
//  TC-LS22f the board is the same box at every step, and the one the demo had
//  TC-LS22g upright, the moves line keeps the whole run while stepping: the move on the board marked, the ones after it greyed
//  TC-LS22h a run that did not end the book's way steps through what was played: the Fishing Pole Trap mated with 9... Qh1, not the book's 9... Qh2 (LS36: until 24 Dec 2026 it was 8... Qh2, not 8... gxf3);
//           and the Traxler Counterattack, which plays on to the mate by itself after its last move
//  TC-LS22i playing Black, the bulb's line is there before the first move and gone after it; the bulb tapped on and off before that move leaves the run
//           clean, so a run without a miss banks its day
// GEOMETRY: 375x761+51,31 (his phone), 320x568, 812x375+0,21,47,47 (his phone on its side), 667x375 (the narrowest row, five buttons) and 1280x800.
// NOT COVERED: stepping back in the middle of a run (his record takes the row out there too); the finish card upright (gate 342), closed here by its X.
// CELLS: CT_G478_CELLS=phone,small,side,narrow,laptop,black,mate picks cells (all by default).
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=46 red=3 scope=trial:30f8e03ee708 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/one-set-of-move-buttons-in-lessons-2026-12-23.json, break second-row-back: the row of thin arrows with LIVE between them stands in the column again before, during and after practice on every wide screen - red: TC-LS22b; the real code (bundle 23c9700cc5b1) 46 of 46 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=46 red=2 scope=trial:033f652c48ea how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/one-set-of-move-buttons-in-lessons-2026-12-23.json, break steps-the-lesson-line-not-the-run: the triangles step the lesson's own line again, so where the run played on to a mate the first step back jumps over the moves after the line - red: TC-LS22h; the real code (bundle 23c9700cc5b1) 46 of 46 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=46 red=2 scope=trial:f4e00d8f61b9 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/one-set-of-move-buttons-in-lessons-2026-12-23.json, break bulb-line-lost-for-black: before the first move is move 0 again, which playing Black it never is: the bulb's line is not drawn and the bulb switched on and off marks the run - red: TC-LS22i; the real code (bundle 23c9700cc5b1) 46 of 46 in the same run
const L=require('../lib');const D=require('../drive/lesson');const E=require('../engine-extract');
const CELLS=(process.env.CT_G478_CELLS||'phone,small,side,narrow,laptop,black,mate').split(',').map(s=>s.trim()).filter(Boolean);
// THIS GATE'S CHECKS GO THROUGH `say`, ITS OWN NAME FOR L.say [batch 18, QA49]: gates/control-audit.js counts `L.say(` lines, and with none in the file no control record of this gate could be read.
// CONTROL-ASSERT-CALL: say
const say=L.say;const short=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,200);
const san=(g,m)=>E.cleanSAN(E.toSAN(g,m,E.applyMove(g.board,m)));const sqOf=(f,r)=>'abcdefgh'[f]+(8-r);
// the positions of a run from the standard start, by the app's own move code: [{board string, from, to, san}], the first with no move
function run(moves){let g=E.initGame();const out=[{p:str(g),san:''}];for(const s of moves){const m=E.getLegal(g).find(m=>san(g,m)===E.cleanSAN(s));if(!m)throw new Error('no move '+s);const from=sqOf(m.fc,m.fr),to=sqOf(m.tc,m.tr);g=E.makeMove(g,m);out.push({p:str(g),from,to,san:E.cleanSAN(s)});}return out;}
const str=(g)=>g.board.map(r=>r.map(p=>p?(p.c==='w'?p.t.toUpperCase():p.t):'.').join('')).join('/');
// ── readers ──
// the 64 pictures as drawn, with the board's box and whether it is turned
const RAW=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;const kids=[...g.children].slice(0,64);const r=g.getBoundingClientRect();
  const bl=kids[56]?(kids[56].innerText||''):'',br=kids[63]?(kids[63].innerText||''):'';const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);const h=(s)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36);};
  const a=kids.map(k=>{const im=k.querySelector('img');return im?h(im.getAttribute('src')||''):'.';});return {a:flip?a.reverse():a,flip,box:[r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10)};});
let KEY=null;   // picture -> piece, from the start position
const learnKey=(raw)=>{const s=str(E.initGame()).replace(/\//g,'');KEY={};raw.a.forEach((h,i)=>{if(s[i]!=='.')KEY[h]=s[i];});return Object.keys(KEY).length;};
const pos=async(b)=>{const r=await RAW(b);if(!r||!KEY)return {p:'?',box:null};const s=r.a.map(h=>h==='.'?'.':(KEY[h]||'?')).join('');return {p:s.match(/.{8}/g).join('/'),box:r.box};};
// a move glides over the board for about half a second and its square is empty meanwhile: read until two readings agree
async function settled(b){let a=await pos(b);for(let i=0;i<12;i++){await b.settle(180);const c=await pos(b);if(c.p===a.p&&!/\?/.test(c.p))return c;a=c;}return a;}
const ROW=(b)=>b.page.evaluate(()=>{const r1=v=>Math.round(v*10)/10;const row=[...document.querySelectorAll('[data-ct="lesson-icon-row"]')].find(e=>e.getBoundingClientRect().width>0);if(!row)return null;
  return [...row.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>0).map(e=>{const q=e.getBoundingClientRect();const ic=e.querySelector('[data-icon]');const poly=e.querySelector('polygon');return {a:e.getAttribute('aria-label')||'',off:e.disabled,ic:ic?ic.getAttribute('data-icon'):null,solid:!!poly&&/^#f/i.test(poly.getAttribute('fill')||''),l:r1(q.left),w:r1(q.width),h:r1(q.height)};});});
// the second row, by what it said and drew
const SECOND=(b)=>b.page.evaluate(()=>{const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';};const live=[...document.querySelectorAll('span,div,button')].filter(e=>vis(e)&&!e.children.length&&/\bLIVE\b/.test(e.textContent||'')).map(e=>e.textContent.trim());
  const bs=[...document.querySelectorAll('button')].filter(vis);const arrows=bs.filter(e=>/^[\u23ee\u23ed\u2039\u203a]$/.test((e.innerText||'').trim())&&!e.getAttribute('aria-label')).map(e=>e.innerText.trim());return {live,arrows,n:bs.length};});
const LINE=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="lesson-moves-line"]')].find(x=>x.getBoundingClientRect().height>0);if(!e)return null;return [...e.querySelectorAll('[data-lm-ply]')].map(x=>({k:+x.getAttribute('data-lm-ply'),st:x.getAttribute('data-lm-state'),t:(x.innerText||'').trim()}));});
const SHEET=(b)=>b.page.evaluate(()=>{const v=s=>[...document.querySelectorAll('[data-ct="'+s+'"]')].some(e=>e.getBoundingClientRect().height>0);return {analyze:v('lesson-sheet-analyze'),flip:v('lesson-more-flip')};});
const width=(b)=>b.page.evaluate(()=>{const f=[...document.querySelectorAll('[data-ct="lesson-footer"]')].find(e=>e.getBoundingClientRect().width>0);return {foot:f?Math.round(f.getBoundingClientRect().width):0,side:!!f&&f.getAttribute('data-side')==='1',vw:innerWidth};});
const press=async(b,name)=>{await b.page.locator('[data-ct="lesson-icon-row"] button[aria-label="'+name+'"]').first().click({timeout:5000});};
const sameBox=(a,c)=>!!a&&!!c&&a.every((v,i)=>Math.abs(v-c[i])<=0.6);
const toPractice=(b)=>D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);
async function openAt(b,re,grp){await D.openLesson(b,grp||'Openings',re);await D.startDemoPaused(b);await b.settle(300);}
const note=async(b)=>(await D.noteText(b))||'';
const closeCard=async(b)=>{const x=b.page.locator('[data-ct="lesson-finish-close"]');if(await x.count())await x.first().click({timeout:4000});await b.settle(350);};
// play the learner's moves of a run by taps; the app answers the others
async function play(b,R,side,from,to){for(let i=from;i<=to;i++){if((i%2===1)!==(side==='w'))continue;await b.move(R[i].from,R[i].to,900);await b.settle(350);}}

// step back from the end to the start and forward again, reading every position
async function steps(b,T,R,box,up){const N=R.length-1,back=[],fwd=[],lines=[];let err=null,offB=null,offF=null;
  try{for(let k=N-1;k>=0;k--){await press(b,'Back a move');const p=await settled(b);back.push(p);if(up)lines.push([k,await LINE(b)]);}offB=(await ROW(b)).find(x=>x.a==='Back a move').off;
    for(let k=1;k<=N;k++){await press(b,'Forward a move');fwd.push(await settled(b));}offF=(await ROW(b)).find(x=>x.a==='Forward a move').off;}catch(e){err=short(e);}
  const wb=back.map((p,i)=>p.p===R[N-1-i].p?null:'step '+(i+1)+' is not the position after '+(R[N-1-i].san||'the start')).filter(Boolean),wf=fwd.map((p,i)=>p.p===R[i+1].p?null:'step '+(i+1)+' is not the position after '+R[i+1].san).filter(Boolean);
  say(!err&&back.length===N&&!wb.length&&offB===true,T+'TC-LS22d Back a move steps the whole run, '+N+' moves from '+R[N].san+' to the start, one position at a time ('+(back.length-wb.length)+' of '+N+' right), and is off there ('+offB+')'+(wb.length?' - '+wb.slice(0,3).join('; '):''),{err,first:wb.slice(0,3),got:back.slice(0,2)});
  say(!err&&fwd.length===N&&!wf.length&&offF===true,T+'TC-LS22e Forward a move steps it back to the end ('+(fwd.length-wf.length)+' of '+N+' right) and is off there ('+offF+')'+(wf.length?' - '+wf.slice(0,3).join('; '):''),{err,first:wf.slice(0,3)});
  if(box){const all=[...back,...fwd];say(all.length===2*N&&all.every(p=>sameBox(p.box,box)),T+'TC-LS22f the board is the same box at all '+all.length+' steps, and the demo\'s ('+box.join(', ')+')',{other:all.filter(p=>!sameBox(p.box,box)).slice(0,3).map(p=>p.box)});}
  if(up){const bad=lines.filter(([k,l])=>!(l&&l.length===N&&l.every((x,i)=>x.k===i+1&&E.cleanSAN(x.t)===R[i+1].san&&x.st===(i+1===k?'cur':i+1>k?'ahead':'past'))));
    say(!err&&lines.length===N&&!bad.length,T+'TC-LS22g the moves line keeps all '+N+' moves while stepping back, the one on the board marked and the later ones greyed ('+(lines.length-bad.length)+' of '+N+' steps)',{err,first:bad.slice(0,2)});}}

// ── one screen, the Italian Game as White ──
async function screen(at,opt,up){const T=at+' Italian Game: ';const b=await L.launch({...opt,store:{ct_pool:'3'}});await b.open();const R=run(['e4','e5','Nf3','Nc6','Bc4','Bc5','c3','Nf6','d3','d6']);const S=[];let err=null,box=null,row=null,w=null,sh=null,n1='';
  try{await openAt(b,/^Italian Game$/);const raw=await RAW(b);if(learnKey(raw)!==12)throw new Error('the start position does not show twelve kinds of piece');box=raw.box;S.push(['the demo',await SECOND(b)]);await toPractice(b);S.push(['practice before the first move',await SECOND(b)]);
    await play(b,R,'w',1,2);S.push(['practice after the first move',await SECOND(b)]);await play(b,R,'w',3,R.length-1);await b.settle(900);n1=await note(b);if(up)await closeCard(b);S.push(['after practice',await SECOND(b)]);row=await ROW(b);w=await width(b);
    await D.tapBtn(b,/^More for this lesson$/,600);sh=await SHEET(b);await D.closeSheet(b);await b.settle(300);}catch(e){err=short(e);}
  say(!err&&S.length===4&&/Complete!/.test(n1),T+'TC-LS22a the demo, practice before and after its first move, and the end were reached: "'+n1.slice(0,60)+'"',{err});
  const bad=S.filter(([,x])=>x.live.length||x.arrows.length);say(S.length===4&&S.every(([,x])=>x.n>=5)&&!bad.length,T+'TC-LS22b no LIVE and no second row of move buttons ('+S.map(([n,x])=>n+': '+(x.live.length||x.arrows.length?[...x.live,...x.arrows].join(' '):'none')).join('; ')+')',S);
  const W=w?(w.side?w.foot:w.vw):0,ana=W>=360,flip=!w||!w.side||W>=310;const want=['Back a move','Hints','Next lesson',...(ana?['Analyze this line']:[]),'More for this lesson',...(flip?['Flip board']:[]),'Forward a move'],got=(row||[]).map(x=>x.a.replace(/^Next lesson: .*/,'Next lesson'));
  const L0=row&&row[0],Z=row&&row[row.length-1];
  say(!err&&JSON.stringify(got)===JSON.stringify(want)&&L0.ic==='step-left'&&Z.ic==='step-right'&&L0.solid&&Z.solid&&!L0.off&&Z.off&&row.every(x=>Math.abs(x.h-(at==='1280x800'?50 /* RE-KEYED batch 18 LY39 (B20; his A on question 284, 'yes, one right column on every screen with a board'; gate 593): in a window 600 or more tall, an iPad's or a computer's, the rows are 50 tall */:44))<=0.6&&x.w>=43.5)&&!!sh&&sh.flip&&sh.analyze===!ana,
    T+'TC-LS22c after practice the row, '+W+' wide, is ['+got.join(', ')+'], '+(row||[]).map(x=>x.w).join(', ')+' wide, the triangles solid at its ends, Forward off and Back on; the More sheet '+(sh&&sh.analyze?'carries':'does not carry')+' Analyze this line',{err,want,row,sh});
  await steps(b,T,R,box,up);say(b.errs.length===0,at+' TC-LS22 zero app errors',b.errs.slice(0,3));await b.close();}

// ── the bulb's line, playing Black, and a clean run after the bulb was switched on and off ──
async function black(){const at='320x568',T=at+' Sicilian Defense: ';const b=await L.launch({geo:'se',name:'g478-black',store:{ct_pool:'3'}});await b.open();const R=run(['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','a6']);let err=null,w0='',w1='',won='',fin='',days=-1;
  const warn=()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="lesson-bubble"] [data-ct="lesson-hint-warn"]')][0];return e?(e.innerText||'').trim():'';});
  try{await openAt(b,/^Sicilian Defense$/);await toPractice(b);w0=await warn();await D.tapBtn(b,/^Hints$/,400);won=await warn();await D.tapBtn(b,/^Hints$/,400);await play(b,R,'b',1,2);w1=await warn();await play(b,R,'b',3,R.length-1);await b.settle(900);fin=await note(b);
    days=await b.page.evaluate(()=>{try{const p=JSON.parse(localStorage.getItem('ct_learnprog')||'{}')['Sicilian Defense'];return p&&p.days?p.days.length:0;}catch(e){return -1;}});}catch(e){err=short(e);}
  say(!err&&/^You can use a hint, but then this try does not count\.$/.test(w0)&&/^Hints are on, so this try does not count\.$/.test(won)&&w1==='',T+'TC-LS22i playing Black the bulb\'s line is there before the first move ("'+w0+'"; with the bulb on "'+won+'") and gone after it',{err,w1});
  say(!err&&/Complete!/.test(fin)&&/No mistakes/.test(fin)&&days===1,T+'TC-LS22i the bulb switched on and off before the first move leaves the run clean: "'+fin.slice(0,90)+'", days kept '+days,{err});
  say(b.errs.length===0,at+' TC-LS22 zero app errors',b.errs.slice(0,3));await b.close();}

// ── runs that did not end the book's way ──
async function mate(){const at='375x761+51,31';const b=await L.launch({geo:'kunal761',name:'g478-mate',store:{ct_pool:'3'}});await b.open();
  for(const [name,re,grp,line,n,tail] of [['Fishing Pole Trap',/^Fishing Pole Trap$/,'Gambits',null,17,['Qh1']],['Traxler Counterattack',/^Traxler Counterattack$/,'Gambits',null,null,null]]){const T=at+' '+name+': ';let err=null,R=null,fin='',box=null,ply=0;
    try{await openAt(b,re,grp);const raw=await RAW(b);if(!KEY)learnKey(raw);box=raw.box;const bk=await b.page.evaluate((nm)=>{const C=window.CTLESSONS||{};for(const k of Object.keys(C))for(const o of (C[k]||[]))if(o.name===nm)return {line:o.line,side:o.side};return null;},name);
      const moves=(n?bk.line.slice(0,n):bk.line).concat(tail||[]);R=run(moves);await toPractice(b);await play(b,R,bk.side,1,R.length-1);
      if(!tail){// the app plays on to the mate by itself, a move about every 0.8 s: wait it out, then read what was played off the moves line
        for(let i=0;i<20;i++){await b.settle(500);const l=await LINE(b);if(l&&l.length>bk.line.length&&l.length===ply)break;ply=l?l.length:0;}}
      await b.settle(900);fin=await note(b);await closeCard(b);if(!tail){const l=await LINE(b);R=run(l.map(x=>x.t.replace(/[+#]/g,'')));}}catch(e){err=short(e);}
    say(!err&&!!R&&(tail?/is checkmate! That works too!/.test(fin):R.length-1>14),T+'TC-LS22h PRECONDITION '+(tail?'mated with '+tail[0]+' where the book has another move':'the line was played and went on by itself, '+(R?R.length-1:'?')+' moves in all')+': "'+fin.slice(0,80)+'"',{err});if(!R||err)continue;
    const N=R.length-1,back=[];let e2=null;try{for(let k=N-1;k>=Math.max(0,N-4);k--){await press(b,'Back a move');back.push(await settled(b));}}catch(e){e2=short(e);}
    const wrong=back.map((p,i)=>p.p===R[N-1-i].p?null:'step '+(i+1)).filter(Boolean);say(!e2&&back.length===4&&!wrong.length,T+'TC-LS22h stepping back shows the moves that were played: the last four steps are the positions before '+R.slice(N-3).map(x=>x.san).reverse().join(', ')+(wrong.length?' - WRONG at '+wrong.join(', '):''),{e2,got:back.slice(0,2),want:R.slice(N-2,N).map(x=>x.p)});}
  say(b.errs.length===0,at+' TC-LS22 zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{for(const c of CELLS){
    if(c==='phone')await screen('375x761+51,31',{geo:'kunal761',name:'g478-phone'},true);
    else if(c==='small')await screen('320x568',{geo:'se',name:'g478-small'},true);
    else if(c==='side')await screen('812x375+0,21,47,47',{geo:'w812h375',realInsets:'0,21,47,47',name:'g478-side'},false);
    else if(c==='narrow')await screen('667x375',{geo:'w667h375',name:'g478-narrow'},false);
    else if(c==='laptop')await screen('1280x800',{geo:'w1280h800',name:'g478-laptop'},false);
    else if(c==='black')await black();else if(c==='mate')await mate();else throw new Error('CT_G478_CELLS: no cell called '+c);}
},'478-one-set-of-move-buttons-in-lessons');
