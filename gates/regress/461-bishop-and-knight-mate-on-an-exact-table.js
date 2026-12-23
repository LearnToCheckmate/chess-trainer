'use strict';
// gates/regress/461-bishop-and-knight-mate-on-an-exact-table.js - BISHOP AND KNIGHT MATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES, FROM AN EXACT TABLE. US-R278 / TC-LS-461a..l.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks its own replies and any
// move that keeps the win is accepted, as in Two Bishops Mate"]. The engine's look does not carry this mate (a run by its hints: no
// mate seen in nine moves, 17 moves lost, no hint at move 10), so the app works out every position of the ending when practice opens and reads the king's answer, the distance to mate and the
// hint from that (chess.jsx mateTable; the lead's ruling: never at the app's start, never a frozen screen, one fixed line if it cannot be made).
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761 (375x761, his phone). The truth is
// gates/lone-king-table.js, the exact number of moves to the mate that keeps every piece, in every position. No engine anywhere, so a run is the same on every machine.
// The lettered cases a to i are the ones all four lessons share, described and made in gates/drive/exact-mate.js: a the lesson and its demo (22 moves, every one a quickest), b the failure line
// (the knight left, and king and bishop cannot mate), c the app's table, d every move of many positions judged, e practice opens, f a run off the book from 1.Kd4, which makes the mate three
// moves longer, g the words after every kept move, h the refusals met in play (the knight left, the bishop left, a move after which the king attacks two pieces and it is a draw, stalemate),
// i two runs by the hints alone. This lesson's own, for all four, because the code is one:
//   TC-LS-461j the 50-move road: (node) the sentence, with both numbers; in play safe moves that get nowhere are kept until the first after which the mate cannot come within 50 moves; that
//             one is refused with both numbers, and a quickest move from there is kept.
//   TC-LS-461k with the page's processor slowed four times, no task holds the screen for 50 ms while the table is worked out; how long it takes is printed.
//             MEASURED, 23 Dec 2026, bundle 7757522a028d at kunal761 with the processor slowed four times: the table takes 6.3 s, 375 frames drawn meanwhile and no task of 50 ms or more
//             in it; one move is judged and answered in 0.7 s, the 0.35 s pause before the answer included, with one task of 83 ms. At full speed here the table takes 1.2 to 1.7 s.
//   TC-LS-461l where the table cannot be made (the browser refuses its memory) the lesson plays its one fixed line, as before.
// CT_B461 picks blocks (n node, a off the book, b refusals, c hints, d the 50-move road, e slow and without a table); default all.
const {run,L,M}=require('../drive/exact-mate');const D=M.D;
run({id:'461',file:'461-bishop-and-knight-mate-on-an-exact-table',name:'Bishop & Knight Mate',start:'8/8/4k3/8/4K3/5N2/5B2/8 w - - 0 1',key:'bn',longest:33,opens:/^Your move.*· move 1\b/,lost:true,blocks:'nabcde',
  first:'Kd4',firstCost:4,far:false,slow:3,kinds:[{hang:'n'},{hang:'b'},{gone:1},{stale:1}],needs:{n:'the mate needs it',b:'the mate needs it'},
  fail:(f,last)=>({ok:!!last.take&&last.take.t==='n'&&last.cost==null&&f.left==='bk,wb,wk'&&f.mate==null,say:'its last white move ('+last.san+') leaves the knight on '+(last.take&&last.take.sq)+' for the king to take, and king and bishop are left: a draw, as its words say'}),
  node:({id,H})=>{const f=H.freeFiftySay;L.say(f(12,11)===' throws the win away: the mate is 12 moves away now, and only 11 are left before 50 moves without a mate make it a draw.'&&f(3,1)===' throws the win away: the mate is 3 moves away now, and only 1 is left before 50 moves without a mate make it a draw.'&&f(1,0)===' throws the win away: this is the last of 50 moves, and 50 moves without a mate is a draw.',id+'j the 50-move refusal in plain words, with both numbers ("'+f(12,11).trim()+'")',[f(12,11),f(3,1),f(1,0)]);},
  more:async({ON,S,go,practice,line,secs})=>{
  if(ON.includes('d'))await go('j','g461-fifty',async(b)=>{const P=await practice(b,{demo:false});P.onRow=async(r)=>{if(r.refused)await b.shot('g461-refused-fifty');};const R=await P.fifty({cap:28});L.note('TC-LS-461j the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const o=R.over,before=R.rows.filter(r=>r.kept).length-(R.next&&R.next.kept?1:0);
    L.say(!!o&&before===o.n-1&&before>=18&&R.rows.filter(r=>r.refused).length===1,'TC-LS-461j '+before+' safe moves that get nowhere are all kept before the first refusal'+(o?' (move '+o.n+')':''),{refused:R.rows.filter(r=>r.refused).map(r=>r.n+'.'+r.san+' '+r.note)});
    const said=o&&(/ throws the win away: the mate is (\d+) moves away now, and only (\d+) (?:is|are) left before 50 moves without a mate make it a draw\. Try again/.exec(o.r.note)||[]);
    L.say(!!o&&!o.r.kept&&o.r.boardOk&&+said[2]===o.left&&+said[1]===o.M&&o.M>o.left,'TC-LS-461j '+(o?'move '+o.n+', '+o.san+': by the exact table the mate is '+o.M+' moves away with '+o.left+' left, so it is refused with that reason and the board does not move ("'+o.r.note+'")':'the line was never crossed'),o&&{note:o.r.note,M:o.M,left:o.left});
    L.say(!!R.next&&R.next.kept===true,'TC-LS-461j and a quickest move from the same position ('+(R.next&&R.next.san)+') is kept',R.next&&R.next.note);});
  if(ON.includes('e')){
    await go('k','g461-slow',async(b)=>{const c=await b.ctx.newCDPSession(b.page);await D.openLesson(b,'Endgames',/^Bishop & Knight Mate$/);await D.startDemoPaused(b);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
      await b.page.evaluate(()=>{window.__lt=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push([Math.round(e.startTime),Math.round(e.duration)]);}).observe({entryTypes:['longtask']});});
      // the stretch looked at: from the first frame after the note says the king is getting ready to the moment it stops saying so
      const R=await b.page.evaluate(()=>new Promise(done=>{const says=()=>/getting ready/.test((document.querySelector('[data-ct="lesson-note"]')||{}).innerText||'')||[...document.querySelectorAll('[data-ct="lesson-bubble-txt"]')].some(e=>/getting ready/.test(e.innerText||''));
        const btn=[...document.querySelectorAll('button')].find(x=>/Now I'll try it/.test((x.innerText||'')+(x.getAttribute('aria-label')||'')));const t0=performance.now();btn.click();let from=null,frames=0;
        const f=()=>{const now=performance.now();if(says()){if(from==null)from=now;else frames++;}else if(from!=null||now-t0>60000){done({from,to:now,frames,since:Math.round(now-t0)});return;}requestAnimationFrame(f);};requestAnimationFrame(f);}));
      await b.page.waitForTimeout(400);const lt=await b.page.evaluate(()=>window.__lt.slice());
      // one move judged on the same slow processor, for the record: from the tap to the king's answer in the note
      {const [f,t]=M.sqs(M.bySan(M.E.fromFEN(S.fen),S.line[0]));const t0=Date.now();await b.move(f,t,60);let n='';for(let i=0;i<200;i++){n=await M.note(b);if(/the king answers/.test(n))break;await b.page.waitForTimeout(25);}const ms=Date.now()-t0;await b.page.waitForTimeout(300);
        const after=await b.page.evaluate((k)=>window.__lt.slice(k).map(x=>x[1]),lt.length);L.note('TC-LS-461k with the processor slowed four times one move is judged and answered in '+(ms/1000).toFixed(1)+' s, the 0.35 s pause before the answer included; its long tasks: '+(after.map(x=>x+' ms').join(', ')||'none')+' ("'+n.slice(0,60)+'")');}
      await c.send('Emulation.setCPUThrottlingRate',{rate:1});const inside=R.from==null?[]:lt.filter(([s,d])=>s>=R.from+30&&s+d<=R.to-5);
      L.say(R.from!=null&&R.to-R.from>300,'TC-LS-461k PRECONDITION with the processor slowed four times the table takes '+((R.to-(R.from||0))/1000).toFixed(1)+' s to work out, the note saying so all the while ('+R.frames+' frames drawn)',R);
      L.say(R.from!=null&&R.frames>20&&inside.length===0,'TC-LS-461k no task of 50 ms or more holds the screen while it is worked out ('+inside.length+' of '+lt.length+' long tasks fall inside)',{inside,lt:lt.slice(-6),R});});
    await go('l','g461-no-table',async(b)=>{const P=await M.practice(b,S,{demo:false});const n0=P.opening;const book=await P.play(S.line[0]);await b.page.waitForTimeout(700);const n1=await M.note(b);
      L.say(P.started&&/· 1 of 22\b/.test(n0),'TC-LS-461l where the browser refuses the table its memory the lesson opens on its one fixed line ("'+n0+'")',{opening:n0,wait:P.wait});
      L.say(/^2 of 22 · ✓ Bg3/.test(n1),'TC-LS-461l and plays it: the demo\'s Bg3 is taken and counted ("'+n1.slice(0,60)+'")',{n1});},()=>{const U=window.Uint8Array;const W=new Proxy(U,{construct(t,a,n){if(a[0]===2621440)throw new RangeError('Array buffer allocation failed');return Reflect.construct(t,a,n===W?t:n);}});window.Uint8Array=W;});}
}});
