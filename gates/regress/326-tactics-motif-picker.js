'use strict';
// gates/regress/326-tactics-motif-picker.js - TACTICS: THE MOTIF COUNTER OPENS A SHEET OF EVERY MOTIF, A TICK ON EACH SOLVED ONE.
// TC-LS-555a..e (AUD-L04).
//
// WHY [#555 B1; jobs/app-audit-findings-2026-11-11, AUD-L04, his answer 'sheet' on B10-MOTIF-PICKER]: "No way to pick a motif or a level,
// or jump to a number: 13 motifs and 18 ideas only cycle with Next." His pick: "Make the counter chip tappable: a sheet listing every
// motif with a tick when solved." Measured on 51099e9c (bundle 107180947671) at 375x761: the chip 'Easy · 1/13' was a span, no control.
// WHAT IT READS: the bundle under test at kunal761, se (320x568) and w844h390 (sideways, the two-column layout), Tactics tab.
//  TC-LS-555a the counter is a button (data-ct tactics-count) a finger reaches: its measured tap area is at least the floor for the layout and the
//             button is 44 tall of its own or carries the ct-hit44 hit area; and a tap on its centre opens the sheet
//  TC-LS-555b the sheet lists all the motifs (as many rows as the counter's total), each row 44 tall or more, the current one marked
//  TC-LS-555c choosing the fifth row closes the sheet and shows the fifth motif: the counter reads 5/N and the heading is that row's name
//  TC-LS-555d Show answer does NOT tick a motif; a solve does: the sheet's count goes 0 -> 1 and only that row carries the tick
//  TC-LS-555e the tick is kept on the device: after a reload the sheet still shows it (ct_tacsolved)
// KNOW ITS LIMIT: the counter's tap area is MEASURED (1px steps through its centre), not claimed. RE-MEASURED batch 18, 23 Dec 2026, trial
// e85e7579f56f: 45 at 375x761 and 320x568 (the three-box row's count box, a button 44 tall of its own, no ct-hit44, nothing clips it) and 44
// at 844x390 (23 up, 21 down, the card's chip, 44 tall, with ct-hit44). The floors TC-LS-555a holds are the older cut readings, 43 upright (the
// idea box's clip) and 39 sideways (the sticky top bar), left where they were and not lowered. The solve is played by reading the squares Show answer lights (from #d8b24a, to #52b788) and then re-opening the
// motif from the sheet, which resets it; Strategy's 18 ideas keep Previous / Next (his answer named the motifs).
// CONTROL-RECORD: 9c455fe9 2026-12-10 total=37 red=15 scope=trial:4d5d3fd5e936 how=#555 B2 job 3 (b), the counter read upright as the top row's 'Motif N of 13' over the name: the grading machine's break the-counter-opens-nothing re-cut onto the top-row tree (c1c9dd99; both the top row's count and the sideways chip open nothing) - TC-LS-555a/b/c red at 375x761, 320x568 and 844x390 (5 each); pairs aud-l04-555 CHECKED at c1c9dd99 (3 of 3 breaks), the real tree 37/0 (trial b2a84c1bb728)
// CONTROL-RECORD: bc118ac9 2026-12-08 total=22 red=15 scope=trial:93d86a8e172d how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/app-audit-findings-2026-11-11--aud-l04-555.json, run at base 77fac3c0; the real tree bundle 676747b4f6b7 passed every checked line): break the-counter-opens-nothing, the counter is a button again but a tap on it does nothing, so the motifs only cycle with Next (the audit's finding) - red: TC-LS-555a, TC-LS-555b, TC-LS-555d
// CONTROL-RECORD: bc118ac9 2026-12-08 total=37 red=3 scope=trial:7ef503052307 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/app-audit-findings-2026-11-11--aud-l04-555.json, run at base 77fac3c0; the real tree bundle 676747b4f6b7 passed every checked line): break show-answer-ticks, Show answer ticks the motif as if he had solved it, so the ticks no longer say what he solved - red: TC-LS-555d
// CONTROL-RECORD: bc118ac9 2026-12-08 total=37 red=9 scope=trial:cbc05e1af749 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/app-audit-findings-2026-11-11--aud-l04-555.json, run at base 77fac3c0; the real tree bundle 676747b4f6b7 passed every checked line): break the-sheet-goes-one-past, choosing a motif in the sheet shows the one after it - red: TC-LS-555c, TC-LS-555d, TC-LS-555e
// CONTROL-RECORD: 56ab7a93 2026-12-12 total=37 red=3 scope=trial:c8766586b794 how=#555 wrap-up, THE SUBJECT REMOVED: the bundle before gate 178's fix, where the count keeps its word ('Motif 1 of 13') at 320 - TC-LS-555a, 555b and 555c red at se, every kunal761 line green; on 0512391370cd 37/0
// CONTROL-RECORD: 2dbe2867 2026-12-23 total=37 red=2 scope=trial:58cc9a049764 how=batch 18 B4, TC-LS-555a re-keyed to the finger's reach (tap area at least the floor AND the button 44 tall of its own or with ct-hit44): the pairs break 326-tactics-counter-30-tall-no-hit-area (NavRow3's count button 30 tall, no hit area) - TC-LS-555a's tap line red at kunal761 and se (31 of 43), w844h390 green (the card's chip); the real tree (trial e85e7579f56f) 37/0, and 35/2 before the re-key (the class half, cls '')
// CONTROL-RECORD: 2dbe2867 2026-12-23 total=37 red=2 scope=trial:d5f2ddedc51f how=batch 18 B4, the second half alone: the count button 43 tall with no hit area - the measured tap area is 43, AT the floor, and TC-LS-555a is still red at kunal761 and se because the button is under 44 with no hit area
// SELECTOR-OPENED: tactics-count reading=presence B6 batch 17: TC-LS-555a needs the counter read through this hook to be a button with N of M; on absence c is null and the line is red
// SELECTOR-OPENED: tactics-pick reading=presence B6 batch 17: TC-LS-555a/b need the sheet read through this hook after the tap
// SELECTOR-OPENED: tactics-pick-row reading=presence B6 batch 17: TC-LS-555b needs the sheet's rows read through this hook to number the counter's total
const L=require('../lib');
const LS=require('../drive/lesson');
const GEOS=['kunal761','se','w844h390'];
const open=async(b)=>{await LS.states['tactics'](b);await b.settle(300);};
const count=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-count"]');if(!e)return null;const q=e.getBoundingClientRect();
  const cx=q.left+q.width/2,cy=q.top+q.height/2;const hit=(y)=>{const h=document.elementFromPoint(cx,y);return !!(h&&h.closest('[data-ct="tactics-count"]'));};
  let up=0,dn=0;while(up<40&&hit(cy-up-0.5))up++;while(dn<40&&hit(cy+dn+0.5))dn++;   // the hit-testable extent through the centre, 1px steps
  /* #555 wrap-up (gate 178's fix, 7858905c): at a width of 360 or less the count drops its word ('1 of 13'), wider it keeps
     'Motif N of 13' (his 375 phone). The counter is read in the form for the width, so the wrong form at either width reads n=0. */
  /* #555 B2 job 3 (b), his q4 (Desk 152 A): upright the counter is the top row's 'Motif N of 13' over the motif's name (tactics-name); sideways
     it is still the card's 'level · N/13' chip beside the name. Both read here as n of N and the name. */
  const txt=(e.innerText||'').replace(/\s+/g,' ').trim();const mU=(innerWidth<=360?/^(\d+) of (\d+)/:/Motif (\d+) of (\d+)/).exec(txt),mS=/(\d+)\/(\d+)$/.exec(txt);const nmE=document.querySelector('[data-ct="tactics-name"]');
  return {tag:e.tagName,txt,n:mU?+mU[1]:(mS?+mS[1]:0),N:mU?+mU[2]:(mS?+mS[2]:0),h:+q.height.toFixed(1),tapH:up+dn,up,dn,cls:e.className,cx,cy,
    head:nmE&&e.contains(nmE)?(nmE.innerText||'').trim():(/^(.+?) \u00b7 .+ \u00b7 \d+\/\d+$/.test(txt)?/^(.+?) \u00b7 /.exec(txt)[1]/* RE-KEYED batch 18 LY24 (his A2, 'the motif moves into the count box'; sideways the switch takes the card's first line): the name is the chip's first part */:(e.parentElement&&e.parentElement.firstElementChild?(e.parentElement.firstElementChild.innerText||'').trim():''))};});
const sheet=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="tactics-pick"]');if(!s)return null;
  const rows=[...s.querySelectorAll('[data-ct="tactics-pick-row"]')].map(r=>{const q=r.getBoundingClientRect();return {h:+q.height.toFixed(1),done:r.getAttribute('data-done')==='1',txt:(r.innerText||'').replace(/\s+/g,' ').trim(),cur:r.style.border.indexOf('var(--ac)')>=0};});
  return {rows,title:(s.innerText||'').split('\n')[0]};});
L.run(async()=>{
  for(const g of GEOS){
    const b=await L.launch(L.geoOpts({geo:g,name:'g326-motif-'+g}));await b.open();
    try{
      await open(b);
      const c=await count(b);
      L.say(!!c&&c.tag==='BUTTON'&&c.n===1&&c.N>0,g+' TC-LS-555a the motif counter is a button ('+(c?c.tag+' "'+c.txt+'"':'absent')+')',c);
      if(!c){await b.close();continue;}
      /* ct-hit44 draws a 44 tap area around the chip. What a finger can reach of it is MEASURED, not assumed: upright the idea box
         (overflow auto) clips the top 1px of it, so 43 of 44 hit-test; sideways the sticky top bar (zIndex 5) covers 5px, so 39.
         Pinned at those measured values (51099e9c + this build, trial 698700e33c79), so a regression shows; not 44, and said so. */
      const want=g==='w844h390'?39:43;
      /* RE-KEYED batch 18 (the lead's ruling, with QA13): since LY21's three-box row the upright counter is NavRow3's count box, a button 44 tall
         of its own (minHeight 44) that carries no ct-hit44, so 'the class is there' was red on a counter a finger reaches in full (measured 45 by
         these 1px steps at 375x761 and 320x568). What the line protects is the finger's reach: the MEASURED tap area is at least `want` (unchanged)
         AND the button is either 44 tall natively or carries the ct-hit44 hit area (sideways it is still the card's chip with the class). */
      const native44=c.h>=44,hit44=/ct-hit44/.test(c.cls);
      L.say(c.tapH>=want&&(native44||hit44),g+' TC-LS-555a its tap area is '+c.tapH+'px tall through the '+c.h+'px counter ('+c.up+' up, '+c.dn+' down; at least '+want+' here, and the button is '+(native44?'44 tall of its own':(hit44?'under 44 with the ct-hit44 hit area':'under 44 with NO hit area'))+')',c);
      const N=c.N;
      await b.page.mouse.click(c.cx,c.cy);await b.settle(400);
      let s=await sheet(b);
      L.say(!!s,g+' TC-LS-555a a tap on the counter opens the motif sheet');
      L.say(!!s&&N>=10&&s.rows.length===N,g+' TC-LS-555b DENOMINATOR the sheet lists '+(s?s.rows.length:0)+' motifs, the counter\'s total '+N+' (at least 10)',s&&s.rows.slice(0,3));
      L.say(!!s&&s.rows.length>0&&s.rows.every(r=>r.h>=44),g+' TC-LS-555b every row is 44 tall or more ('+(s?Math.min(...s.rows.map(r=>r.h)):0)+' the shortest)');
      L.say(!!s&&s.rows.length>0&&s.rows.filter(r=>r.cur).length===1&&s.rows[0].cur,g+' TC-LS-555b the current motif (the first) is the one row marked',s&&s.rows.map(r=>r.cur));
      L.say(!!s&&s.rows.length>0&&s.rows.every(r=>!r.done)&&/0 of \d+ solved/.test(s.title),g+' TC-LS-555d PRECONDITION nothing is ticked on a fresh device ("'+(s&&s.title)+'")');
      if(!s||s.rows.length<5){await b.close();continue;}
      const fifth=s.rows[4].txt;
      await b.page.evaluate(()=>document.querySelectorAll('[data-ct="tactics-pick-row"]')[4].click());await b.settle(400);
      const c5=await count(b);const gone=!(await sheet(b));
      L.say(gone&&!!c5&&c5.n===5&&c5.N===N&&fifth.indexOf(c5.head)>=0&&c5.head.length>2,g+' TC-LS-555c choosing the fifth row closes the sheet and shows it: "'+(c5&&c5.head)+'" '+(c5&&c5.txt)+' (row "'+fifth+'")',{gone,c5});
      // Show answer: read the lit squares, then check nothing was ticked
      const sq=async()=>b.page.evaluate(()=>{const cells=[...document.querySelectorAll('[data-ct="tactics-board"] > div')];const f=[],t=[];cells.forEach((e,i)=>{const bg=getComputedStyle(e).backgroundColor;if(bg==='rgb(216, 178, 74)')f.push(i);if(bg==='rgb(82, 183, 136)')t.push(i);});return {n:cells.length,f,t};});
      await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-show"]')||[...document.querySelectorAll('button')].find(x=>/^Show answer$/.test((x.innerText||'').trim()));if(e)e.click();});await b.settle(500);
      const lit=await sq(b);
      await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-count"]');if(e)e.click();});await b.settle(400);
      s=await sheet(b);
      L.say(!!s&&lit.f.length===1&&lit.t.length===1&&s.rows.every(r=>!r.done),g+' TC-LS-555d Show answer lit the move ('+lit.f+' -> '+lit.t+' of '+lit.n+') and ticked nothing ("'+(s&&s.title)+'")',{lit,title:s&&s.title});
      // re-open motif 5 from the sheet (resets it) and play the lit move
      await b.page.evaluate(()=>document.querySelectorAll('[data-ct="tactics-pick-row"]')[4].click());await b.settle(400);
      const tapCell=async(i)=>{const r=await b.page.evaluate((i)=>{const e=document.querySelectorAll('[data-ct="tactics-board"] > div')[i];const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},i);await b.page.mouse.click(r.x,r.y);await b.settle(300);};
      if(lit.f.length===1&&lit.t.length===1){await tapCell(lit.f[0]);await tapCell(lit.t[0]);}
      await b.settle(400);
      const solvedTxt=await b.page.evaluate(()=>/correct/i.test(document.body.innerText||''));
      await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-answer-close"]');if(e)e.click();});await b.settle(200);
      await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-count"]');if(e)e.click();});await b.settle(400);
      s=await sheet(b);
      const ticked=s?s.rows.map((r,i)=>r.done?i:-1).filter(i=>i>=0):[];
      L.say(solvedTxt&&!!s&&ticked.length===1&&ticked[0]===4&&/1 of \d+ solved/.test(s.title),g+' TC-LS-555d a solve ticks that motif and only it (solved: '+solvedTxt+'; ticked rows '+JSON.stringify(ticked)+'; "'+(s&&s.title)+'")');
      await b.page.reload();await b.settle(1500);await open(b);
      await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-count"]');if(e)e.click();});await b.settle(400);
      s=await sheet(b);
      const kept=s?s.rows.map((r,i)=>r.done?i:-1).filter(i=>i>=0):[];
      L.say(!!s&&kept.length===1&&kept[0]===4,g+' TC-LS-555e after a reload the tick is still on the fifth motif ('+JSON.stringify(kept)+')');
      L.say(b.errs.length===0,g+' TC-LS-555 zero app errors',b.errs.slice(0,3));
    }catch(e){L.say(false,g+' TC-LS-555 the walk reached its end ('+String(e.message||e).slice(0,160)+')');}
    await b.close();
  }
},'326-tactics-motif-picker');
