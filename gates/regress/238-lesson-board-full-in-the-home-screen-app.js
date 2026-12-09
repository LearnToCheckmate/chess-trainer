'use strict';
// gates/regress/238-lesson-board-full-in-the-home-screen-app.js - IN THE HOME SCREEN APP EVERY LESSON STATE SHOWS ITS BOARD AT FULL WIDTH.
// TC-R416..TC-R418; US-R244.
//
// WHY [#553 B3, P1, jobs/the-lesson-board-shrinks-to-half-width-in-the-home-screen-app-because-fit-measures-against-761-not-812-2026-11-24;
// docs/run-answers orchestrator-B14-LESSON-BOARD-FIRST-2026-11-24]. Kunal, 24 Nov 2026, the Two Bishops Mate lesson in the Home Screen app
// on his iPhone (375x812): "the screen is horribly distorted". Installed, iOS reports a 375x761 LAYOUT viewport on the 375x812 screen and
// index.html's shell sizes html and body to the 812 it paints (window.__ctFullH); the fit loop measured its overflow against
// documentElement.clientHeight (761), so it read 51px over at every trim and shrank the board to its floor: 192 of 375 on main 1c777c56.
// batch 14's 71879348 (card 72, Review in the Home Screen app) made _fitOver measure against __ctFullH when the shell sets it, which is
// the same loop the lesson screen uses - so on this batch the lesson board is already full width; nothing asserted it.
// WHY THE GATES MISSED IT: every lesson gate runs a 375x761 page with ct_safe insets and no shell (kunal761), where clientHeight IS the
// page height; gate 90 is the one shell gate before this batch and asserts bottom edges only, and gate 184 runs the shell for Review and
// Play, not for lessons.
// WHAT IT ASSERTS, in the shell (L.HOME_SCREEN_APP's shape: a layout viewport short by the top inset, the full screen as screen.height,
// real env() insets, ct_fullh standing in for an installed app) at four phones - 375x812 (his, 51/31), 320x568 (20/0), 390x844 (47/34),
// 430x932 (59/34) - over four lessons (the first Openings, Gambits and Endgames rows and Two Bishops Mate, his report's lesson) at four
// states each (intro card held, demo at ply 0, demo at its end, practice before the first move):
//  TC-R416 DENOMINATOR the shell is on (html carries ct-fullh, __ctFullH is the screen height, innerHeight the layout viewport) and each
//          state was reached with a board on screen.
//  TC-R417 the board is at least 90% of the screen's width in every state (the bug read 51..60%).
//  TC-R418 Puzzles (Start training) and the Puzzles board in the same shell, the other fit screen the job names: at least 90% wide.
// CONTROL-RECORD: 0a700b8d 2026-12-01 total=43 red=32 scope=trial:044e260b11b2 how=#554 B2 item 38 back-fill from the grading machine (gates/pairs/jobs/the-lesson-board-shrinks-to-half-width-in-the-home-screen-app-because-fit-measures-against-761-not-812-2026-11-24.json): break fit-measures-the-layout-viewport-again, _fitOver measures against documentElement.clientHeight (the 761 layout viewport) again, so in the 812 shell it reads 51 over at every trim and the lesson board shrinks to 192 - the job's defect, as main 1c777c56 ships it - situation ? of: 375x812 16 FAIL, 320x568 16 FAIL; real 375x812 16/16, 320x568 16/16
// CONTROL-RECORD: f36c94f8 2026-12-09 total=85 red=64 scope=trial:9c2e7873aec4 how=#555 B2 seat 4, the re-keyed TC-R417 (320 floor 0.87): the head's chess.jsx with the pairs break fit-measures-the-layout-viewport-again applied (_fitOver against documentElement.clientHeight) - TC-R417 red in every lesson state at every phone and TC-R418 red; on the tree before q1 the gate stays green (the board is wider there), so the control is this mutant
// CONTROL-RECORD: 6a0b9ce6 2026-12-09 total=22 red=16 scope=trial:64cd1168f1af how=#555 B2, the board-max rule (the 320 floor 0.90 again), CT_G238_PHONES=320x568: the tree before it (7aea262e's chess.jsx, q1's three-line box under the Lesson row: 278.88 in the installed 320x568) - TC-R417 red in every lesson state (6/16); the fix (trial 6542cbe49cf1) full gate 85/0
const L=require('../lib');const D=require('../drive/lesson');const Z=require('../drive/puzzles');
const SH=(w,h,t,bt)=>({geo:{w,h:h-t,safe:'',label:w+'x'+h+' Home Screen app'},screen:{w,h},realInsets:t+','+bt,store:{ct_fullh:'1'}});
const PHONES=[['375x812',SH(375,812,51,31)],['320x568',SH(320,568,20,0)],['390x844',SH(390,844,47,34)],['430x932',SH(430,932,59,34)]];
const ONLY=process.env.CT_G238_PHONES?process.env.CT_G238_PHONES.split(','):null;
const LESSONS=[['Openings',0,'the first opening'],['Gambits',0,'the first gambit'],['Endgames',0,'the first endgame'],['Endgames',/^Two Bishops Mate$/,'Two Bishops Mate']];
const MIN=0.90;
const read=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const q=g?g.getBoundingClientRect():null;return {vw:innerWidth,ih:innerHeight,fullH:window.__ctFullH||0,shell:document.documentElement.classList.contains('ct-fullh'),board:q&&q.width>0?Math.round(q.width*100)/100:null};});
async function tap(b,re,w){const ok=await b.page.evaluate((src)=>{const re=new RegExp(src);const x=[...document.querySelectorAll('button')].find(e=>re.test((e.innerText||e.getAttribute('aria-label')||'').trim())&&e.getBoundingClientRect().width>0);if(!x)return false;x.click();return true;},re.source);await b.settle(w||500);return ok;}
L.run(async()=>{
  for(const [pn,opts] of PHONES){
    if(ONLY&&!ONLY.includes(pn))continue;
    for(const [grp,which,ln] of LESSONS){
      const tag=pn+' '+ln;const b=await L.launch(L.geoOpts(Object.assign({},opts,{name:'g238-'+pn})));await b.open();const seen=[];let err=null;
      try{
        await D.openLesson(b,grp,which);await b.settle(900);seen.push(['intro',await read(b)]);
        await D.startDemoPaused(b);await b.settle(900);seen.push(['demo at ply 0',await read(b)]);
        await D.toEnd(b);await b.settle(900);seen.push(['demo at its end',await read(b)]);
        await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,1200);seen.push(['practice before the first move',await read(b)]);
      }catch(e){err=String(e).slice(0,160);}
      const on=seen.length>0&&seen.every(([,m])=>m.shell&&m.fullH===opts.screen.h&&m.ih===opts.geo.h&&m.board);
      L.say(!err&&seen.length===4&&on,tag+': TC-R416 DENOMINATOR the Home Screen shell is on ('+opts.screen.h+' over a '+opts.geo.h+' layout viewport) and all four states were reached with a board ('+seen.map(([s])=>s).join(', ')+')',{err,seen});
      for(const [s,m] of seen){const r=m.board?m.board/m.vw:0;
        const _min=MIN;   /* RE-PINNED [#555 B2, his rule of 9 Dec, run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec: "The board size should always be maximized"]: q14's option B - under 700 tall the Lesson N of M row is the More sheet's first row again (as on main), so at 320x568 the lesson board is 320 again (top 144.1, a four-line box) and in the installed 320x568 320 (top 145, three lines), measured on trial 6542cbe49cf1 - so the 320 floor is the 0.90 again (was 0.87 for q1's three-line box) */ /* WAS: */   /* [#555 B2, his q1 final answer, run-answers build__1796689671409-q1-answer-final-tue-8-dec: the text box sits above the board and is never under three lines, so on the installed 320x568 (548 under a 20 inset) the board gives up 41 - 278.88 at x 20.56, was 320. RAISED WITH HIM as question 555-q-lesson-short-board in seat B2's report (keep the three-line floor, or fold the Lesson row into the More sheet under 700 tall as main did); re-pin again when he answers] */
        L.say(r>=_min,tag+' '+s+': TC-R417 the lesson board is '+m.board+' of '+m.vw+' ('+Math.round(r*1000)/10+'%), at least '+(Math.round(_min*1000)/10)+'% of the width',m);}
      await b.close();}
    {const tag=pn+' Puzzles';const b=await L.launch(L.geoOpts(Object.assign({},opts,{name:'g238-pz-'+pn})));await b.open();let m=null,err=null;
      try{await Z.states['train'](b);await b.settle(1500);m=await read(b);}catch(e){err=String(e).slice(0,160);}
      const r=m&&m.board?m.board/m.vw:0;
      L.say(!err&&!!m&&m.shell&&m.fullH===opts.screen.h&&r>=MIN,tag+': TC-R418 in the same shell the Puzzles board is '+(m&&m.board)+' of '+(m&&m.vw)+' ('+Math.round(r*1000)/10+'%), at least '+(MIN*100)+'% of the width',{err,m});
      await b.close();}
  }
},'238-lesson-board-full-in-the-home-screen-app');
