'use strict';
// gates/regress/461-bishop-and-knight-mate-on-an-exact-table.js - BISHOP AND KNIGHT MATE IS PRACTISED AGAINST A KING THAT PICKS ITS OWN REPLIES, FROM AN EXACT TABLE. US-R107 / TC-LS-461a..l.
//
// WHY [#557 batch 18, LS17; jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264, 23 Dec 2026: "the king picks its own replies and any
// move that keeps the win is accepted, as in Two Bishops Mate"]. The engine's look, which judges the other free lessons, does not carry this mate (a run by its hints: no mate seen in nine
// moves, 17 moves lost, no hint at move 10), so the app works out every position of the ending when practice opens and reads the king's answer, the distance to mate and the hint from that
// (chess.jsx bnTable; the lead's ruling: never at the app's start, never a frozen screen, one fixed line if it cannot be made).
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761 (375x761, his phone). The truth is
// gates/lone-king-table.js, written apart from the app's table and checked against the known longest mates; no engine anywhere.
//   TC-LS-461a (node) the lesson is the one lesson on the exact table; its demo is a quickest mate of 22 moves, every answer in it the one the app's king gives, one note a move.
//   TC-LS-461b (node) the failure line is legal and ends with king and bishop against king: a draw, as its words say.
//   TC-LS-461c (node) the app's table is the gates' table: the same number in every one of its 2,621,440 places, the longest mate 33 moves.
//   TC-LS-461d (node) in the positions met in 24 games every legal white move is asked: what the app's check and table keep still wins by the gates' table, what they refuse does not; and
//             the app's hint is a quickest move in every one of those positions.
//   TC-LS-461e practice opens, says that the king is getting ready while the table is worked out, and then stands on the lesson's position, with no strip, where the demo's board stood.
//   TC-LS-461f a run that leaves the book with 1.Kd4, which makes the mate three moves longer, and goes on with moves that are not the quickest: every one is kept, because the win is
//             still there, the king's answers all hold out as long as any could, and it ends in a flawless mate that banks the day.
//   TC-LS-461g the words fit the board: after every kept move the note names the king's own answer and how many moves away the mate is, and both are true; the demo's note shows only
//             while move and answer are the demo's.
//   TC-LS-461h the refusals, met in play: the knight left to the king, the bishop left, stalemate, and a move that leaves nothing to take but after which the king attacks two pieces.
//             Each says why, truly, and the board does not move; the run still mates, and banks nothing.
//   TC-LS-461i two runs by the hints alone, from the first move and after 1.Kd4: a hint at every move, none refused, and each mates in exactly the number of moves the table says; the
//             first follows the demo to its end, so the king's answers in practice are the demo's.
//   TC-LS-461j the 50-move road in play: safe moves that get nowhere are kept until the first after which the mate cannot come within 50 moves; that one is refused with both numbers.
//   TC-LS-461k with the page's processor slowed four times, no task holds the screen for 50 ms while the table is worked out; how long it takes is printed.
//   TC-LS-461l where the table cannot be made (the browser refuses its memory) the lesson plays its one fixed line, as before.
// CT_B461 picks blocks (n node, a off the book, b refusals, c hints, d the 50-move road, e slow and without a table); default all.
const L=require('../lib');
const M=require('../drive/free-mate');const D=M.D;
const NAME='Bishop & Knight Mate',START='8/8/4k3/8/4K3/5N2/5B2/8 w - - 0 1',FIRST='Kd4';
const ON=(process.env.CT_B461||'nabcde');
const S=M.lesson(NAME);
const secs=(a)=>{const x=(a||[]).filter(v=>v>0).slice().sort((p,q)=>p-q);return x.length?(x[x.length>>1]/1000).toFixed(1)+' s in the middle, '+(x[x.length-1]/1000).toFixed(1)+' s at most':'none';};
const line=(rows)=>rows.map(r=>r.n+'.'+r.san+(r.refused?' REFUSED':'')+(r.reply?' '+r.reply:'')).join(' ');
L.run(async()=>{
  const H=M.app(['applyMove','freeFiftySay','bnTable','bnPlies','bnAnswer','bnHint'].filter(n=>n!=='applyMove'));
  // the app's own table, worked out here in node by the app's own function
  const table=()=>{if(H.missing)return null;const it=H.bnTable();let r,steps=0;do{r=it.next();steps++;}while(!r.done);return Object.assign({steps},r.value);};
  if(ON.includes('n')){
    L.say(!S.missing&&!H.missing,'TC-LS-461 PRECONDITION lessons.js has "'+NAME+'" and chess.jsx declares the app\'s own check, sentence and stage functions',{missing:H.missing||null});
    const only=M.library().filter(o=>o&&o.defender==='exact').map(o=>o.name);
    L.say(S.defender==='exact'&&S.fen===START&&only.length===1,'TC-LS-461a '+NAME+' is the one lesson whose king answers from the exact table, from '+START,{defender:S.defender||null,only});
    if(!H.missing){const E=M.E,A=table(),G=M.T._table('b','n');
      const B=M.book(S,H);let mine=0,n=0;{let g=E.fromFEN(S.fen);for(let i=0;i<S.line.length;i++){if(i%2){n++;const a=H.bnAnswer(A,g);if(a&&E.cleanSAN(M.sanOf(g,a.mv))===E.cleanSAN(S.line[i]))mine++;}const m=M.bySan(g,S.line[i]);if(!m)break;g=E.makeMove(g,m);}}
      L.say(B.ok&&B.end==='checkmate'&&B.rows.length===B.start&&B.rows.every(r=>r.cost===0&&!r.take&&r.longest!==false)&&n>=20&&mine===n&&(S.notes||[]).length===S.line.length,'TC-LS-461a the demo is a quickest mate ('+B.start+' moves), and all '+n+' answers in it are the ones the app\'s king gives ('+mine+'), each holding out as long as any could, with a note for every move: '+B.rows.map(r=>r.san+(r.reply?' '+r.reply:'')).join(' '),B.rows.filter(r=>r.cost!==0||r.longest===false));
      const F=M.fails(S),f=F[0]||{};const last=(f.marks||[])[f.marks?f.marks.length-1:0]||{};
      L.say(F.length>=1&&F.every(x=>x.ok)&&!!last.take&&last.take.t==='n'&&last.cost==null&&f.left==='bk,wb,wk'&&f.mate==null,'TC-LS-461b the failure line "'+f.name+'" is legal with a note for every move, its last white move ('+last.san+') leaves the knight on '+(last.take&&last.take.sq)+' for the king to take, and king and bishop are left: a draw, as its words say',F);
      let differ=0,longest=0,won=0;for(let i=0;i<A.W.length;i++){const v=A.W[i]>253?255:A.W[i];if(v<255){won++;if(v>longest)longest=v;}if(v!==G.W[i])differ++;}
      L.say(A.W.length===2621440&&G.W.length===A.W.length&&won>1600000&&differ===0&&(longest+1)/2===M.T.KNOWN.bn,'TC-LS-461c the app\'s table is the gates\' table in every one of its '+A.W.length+' places ('+differ+' differ): '+won+' won, the longest mate '+(longest+1)/2+' moves (known: '+M.T.KNOWN.bn+'); it is worked out in '+A.steps+' steps and takes one byte a place',{differ,won,longest,steps:A.steps});
      // every legal white move of the positions met: the app's two checks against the gates' table
      M.reseed(461);let pos=0,asked=0,gone=0,kept=0,bad=[],slowHint=[];const seen=new Set();for(let k=0;k<24;k++){let g=E.fromFEN(S.fen);for(let m=0;m<14;m++){const w=M.whites(g);const next=[];if(!seen.has(M.place(g))){seen.add(M.place(g));pos++;const h=H.bnHint(A,g);if(!h||M.costOf(g,E.makeMove(g,h))!==0)slowHint.push(M.place(g)+' '+(h?M.sanOf(g,h):'none'));
              for(const x of w){asked++;const v=H.freeSyncVerdict(x.ng);const a=v.ok&&!v.mate?H.bnAnswer(A,x.ng):null;const keep=v.ok&&(v.mate||a.plies<255);if(keep)kept++;else if(v.ok)gone++;if(keep!==(x.cost!=null&&!x.take))bad.push(M.place(g)+' '+x.san+(keep?' kept':' refused'));}}
            for(const x of w)if(x.cost!=null&&!x.take&&x.st!=='checkmate')next.push(x);if(!next.length)break;const x=k%3===2?(M.towardStalemate(g)||next[0]):next[Math.floor(M.rnd()*next.length)];const rs=E.getLegal(x.ng);g=E.makeMove(x.ng,rs[Math.floor(M.rnd()*rs.length)]);if(M.mateIn(g)==null)break;}}
      L.say(pos>=100&&gone>=3,'TC-LS-461d DENOMINATOR the app was asked about '+asked+' moves in '+pos+' positions: '+kept+' kept, and '+gone+' that leave nothing to take and still throw the win away refused');
      L.say(kept>0&&bad.length===0,'TC-LS-461d what the app keeps still wins by the gates\' table and what it refuses does not, for every one of the '+asked+' moves',bad.slice(0,6));
      L.say(slowHint.length===0,'TC-LS-461d the app\'s hint is a quickest move in every one of the '+pos+' positions',slowHint.slice(0,6));}
  }
  const go=async(tag,name,fn,init)=>{let b=null;try{b=await L.launch(L.geoOpts({geo:'kunal761',name}));if(init)await b.ctx.addInitScript(init);await b.open();L.note(tag+': bundle stamp '+(await b.stamp()));await fn(b);}catch(e){L.say(false,tag+' could not run to its end: '+String(e&&e.message||e).slice(0,200));}finally{if(b)try{await b.close();}catch(e){}}};
  // what is true of every kept move with a reply, whichever run it is in: the board and the words
  const words=(tag,R)=>{const k=R.rows.filter(r=>r.kept&&!r.mate);
    L.say(k.length>0&&k.every(r=>r.replyLegal&&r.boardOk&&r.longest),'TC-LS-461g '+tag+': after each of the '+k.length+' kept moves the note names a legal king move that holds out as long as any could, and the pieces on the board are the position after it',k.filter(r=>!r.replyLegal||!r.boardOk||!r.longest).map(r=>r.n+'.'+r.san+' '+r.reply));
    const said=(r)=>{const m=/Mate in (\d+) now(?:, it was (\d+))?\.$/.exec(r.rest);return m?{now:+m[1],was:m[2]?+m[2]:null}:null;};const off=k.filter(r=>{const x=said(r),before=r.mateNow+1-(r.cost||0);return !x||x.now!==r.mateNow||(r.cost>0?x.was!==before:x.was!=null);});
    L.say(k.length>0&&off.length===0,'TC-LS-461g '+tag+': every one of those notes says how many moves away the mate is now, and what it was when the move brought it no nearer, and the gates\' table agrees each time',off.map(r=>({san:r.san,rest:r.rest,exact:r.mateNow,cost:r.cost})));
    const more=(r)=>r.rest.replace(/\s*Mate in \d+ now(?:, it was \d+)?\.$/,'').trim();
    L.say(k.length>0&&k.every(r=>r.onBook?more(r)===r.bookNote.trim():more(r)===''),'TC-LS-461g '+tag+': the demo\'s note is shown for the '+k.filter(r=>r.onBook).length+' move(s) where move and answer are both the demo\'s, and for no other ('+k.filter(r=>!r.onBook).length+')',k.filter(r=>r.onBook?more(r)!==r.bookNote.trim():more(r)!=='').map(r=>({san:r.san,rest:r.rest})));};
  if(ON.includes('a'))await go('TC-LS-461f','g461-off',async(b)=>{const P=await M.practice(b,S);
    L.say(!!P.wait&&/^The king is getting ready/.test(P.wait.said)&&P.wait.ms<60000,'TC-LS-461e practice says that the king is getting ready while the table is worked out ("'+(P.wait&&P.wait.said)+'"), for '+(P.wait?(P.wait.ms/1000).toFixed(1)+' s here':'no time at all'),P.wait);
    L.say(P.started&&!P.strip&&/^Your move/.test(P.opening)&&/· move 1\b/.test(P.opening),'TC-LS-461e and then it stands on the lesson\'s position, counting my moves, with no line-length strip: "'+P.opening+'"',{started:P.started,strip:P.strip});
    L.say(!!P.rect&&!!P.demoRect&&Math.abs(P.rect.y-P.demoRect.y)<0.6&&Math.abs(P.rect.w-P.demoRect.w)<0.6&&P.rect.w>374,'TC-LS-461e the practice board stands where the demo\'s did, at full width',{demo:P.demoRect,practice:P.rect});
    P.onRow=async(r)=>{if(r.n===1||r.mate)await b.shot('g461-'+(r.mate?'mate':'kept'));};
    const R=await P.offTheBook({first:FIRST,slow:3,max:45});L.note('TC-LS-461f the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const r1=R.rows[0]||{};const k=R.rows.filter(r=>r.kept),late=R.rows.filter(r=>r.cost>0);
    L.say(r1.kept===true&&r1.cost>=4&&r1.replyLegal===true,'TC-LS-461f 1.'+FIRST+' makes the mate '+(r1.cost-1)+' moves longer and still wins: it is KEPT, the king answers '+r1.reply+', and the note says it ("'+r1.note+'")',{note:r1.note});
    L.say(R.rows.length>=20&&late.length>=4&&k.length===R.rows.length&&R.rows.every(r=>r.cost!=null),'TC-LS-461f every one of the '+R.rows.length+' moves is kept: each still wins by the exact table, and '+late.length+' of them are not the quickest',R.rows.filter(r=>!r.kept).map(r=>({n:r.n,san:r.san,cost:r.cost,note:r.note})));
    L.say(R.mated&&/Flawless/.test(R.last)&&R.days===1,'TC-LS-461f the run ends in checkmate at move '+R.rows.length+', is flawless and banks the day ("'+R.last.slice(0,90)+'")',{days:R.days,last:R.last});
    words('off the book',R);});
  if(ON.includes('b'))await go('TC-LS-461h','g461-refuse',async(b)=>{const P=await M.practice(b,S,{demo:false});P.onRow=async(r)=>{if(r.refused)await b.shot('g461-refused-'+(/stalemate/.test(r.note)?'stalemate':/throws the win/.test(r.note)?'gone':/your knight/.test(r.note)?'knight':'bishop'));};
    const R=await P.refusals({kinds:[{hang:'n'},{hang:'b'},{gone:1},{stale:1}],max:45});L.note('TC-LS-461h the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const [h,k]=R.hangs,s=R.stale,o=R.gone;const left=(x,w)=>!!x&&!x.r.kept&&x.r.boardOk&&x.r.note.indexOf('✗ '+x.san+' leaves your '+w+' on '+x.take.sq+' for the king to take, and the mate needs it. Try again.')===0;
    L.say(left(h,'knight'),'TC-LS-461h '+(h?h.san+' leaves the knight on '+h.take.sq+' to the king: refused, the reason names it, and the board does not move ("'+h.r.note+'")':'a knight the king could take was never met'),h&&{note:h.r.note,boardOk:h.r.boardOk});
    L.say(left(k,'bishop'),'TC-LS-461h '+(k?k.san+' leaves the bishop on '+k.take.sq+' to the king: refused, the reason names it, and the board does not move ("'+k.r.note+'")':'a bishop the king could take was never met'),k&&{note:k.r.note,boardOk:k.r.boardOk});
    L.say(!!s&&!s.r.kept&&s.r.boardOk&&s.r.note.indexOf('✗ '+s.san+' is stalemate: the king has no move but is not in check, so it is a draw.')===0,'TC-LS-461h '+(s?s.san+' is stalemate: refused, the reason says so, and the board does not move ("'+s.r.note+'")':'a stalemating move was never met'),s&&{note:s.r.note,boardOk:s.r.boardOk,fen:s.r.fen});
    // the move that leaves nothing to take and is still a draw: the king's answer in the reason is a legal one, a draw by the exact table, and "attacking both your pieces" is said when it does
    let true1=false,det=null;if(o){const E=M.E,g=E.fromFEN(o.r.fen+' w - - 0 1');const ng=E.makeMove(g,M.bySan(g,o.san));const m=/^✗ (\S+) throws the win away: the king answers (\S+?)(, attacking both your pieces)?, and it is a draw\. Try again\./.exec(o.r.note);const rm=m&&M.bySan(ng,m[2]);const g2=rm&&E.makeMove(ng,rm);
      const near=rm?ng.board.flatMap((row,i)=>row.map((p,j)=>p&&p.c==='w'&&p.t!=='k'&&Math.max(Math.abs(i-rm.tr),Math.abs(j-rm.tc))===1?1:0)).reduce((a,z)=>a+z,0):0;true1=!!rm&&M.T.plies(g2.board,'w')==null&&(near===2)===!!m[3];det={note:o.r.note,near,legal:!!rm};}
    L.say(!!o&&!o.r.kept&&o.r.boardOk&&o.cost==null&&true1,'TC-LS-461h '+(o?o.san+' leaves nothing to take and is not stalemate, and the win is gone all the same: refused, the reason names an answer after which it is a draw by the exact table, and the board does not move ("'+o.r.note+'")':'such a move was never met'),det);
    L.say(R.mated&&R.rows.filter(r=>r.refused).length===4&&R.days===0&&/wrong try|wrong tries/i.test(R.last),'TC-LS-461h with those four refused and nothing else, the run still mates, says what went wrong and banks nothing ("'+R.last.slice(0,110)+'")',{refused:R.rows.filter(r=>r.refused).map(r=>r.san),days:R.days,last:R.last});});
  if(ON.includes('c'))await go('TC-LS-461i','g461-hints',async(b)=>{for(const first of [null,FIRST]){const tag=first?'after 1.'+first:'from the first move';
    const P=await M.practice(b,S,{demo:false});const R=await P.byHints({first});L.note('TC-LS-461i '+tag+', the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));const best=M.mateIn(M.E.fromFEN(START)),want=best+(first?(R.rows[0]||{}).cost||0:0);
    L.say(R.hints.length>0&&R.hints.every(x=>x.pair.length===2&&!!x.san),'TC-LS-461i '+tag+': a hint is painted at every one of the '+R.hints.length+' moves, on the two squares of a legal move',R.hints.filter(x=>!x.san));
    L.say(R.mated&&R.rows.every(r=>r.kept)&&R.rows.length===want,'TC-LS-461i '+tag+': the hints alone mate, none refused, in '+R.rows.length+' moves - exactly what the table says ('+want+')',{moves:R.rows.length,want,refused:R.rows.filter(r=>r.refused).map(r=>r.san)});
    if(!first)L.say(R.rows.length>1&&R.rows.every(r=>r.onBook),'TC-LS-461i '+tag+': that run is the demo to its last move, so the king answers in practice as it does in the demo',R.rows.filter(r=>!r.onBook).map(r=>r.n+'.'+r.san+' '+r.reply));
    L.say(R.days===0,'TC-LS-461i '+tag+': a run with hints on banks no day',R.days);
    words('by the hints '+tag,R);}});
  if(ON.includes('d'))await go('TC-LS-461j','g461-fifty',async(b)=>{const P=await M.practice(b,S,{demo:false});P.onRow=async(r)=>{if(r.refused)await b.shot('g461-refused-fifty');};const R=await P.fifty({cap:28});L.note('TC-LS-461j the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const o=R.over,before=R.rows.filter(r=>r.kept).length-(R.next&&R.next.kept?1:0);
    L.say(!!o&&before===o.n-1&&before>=18&&R.rows.filter(r=>r.refused).length===1,'TC-LS-461j '+before+' safe moves that get nowhere are all kept before the first refusal'+(o?' (move '+o.n+')':''),{refused:R.rows.filter(r=>r.refused).map(r=>r.n+'.'+r.san+' '+r.note)});
    const said=o&&(/ throws the win away: the mate is (\d+) moves away now, and only (\d+) (?:is|are) left before 50 moves without a mate make it a draw\. Try again\./.exec(o.r.note)||[]);
    L.say(!!o&&!o.r.kept&&o.r.boardOk&&+said[2]===o.left&&+said[1]===o.M&&o.M>o.left,'TC-LS-461j '+(o?'move '+o.n+', '+o.san+': by the exact table the mate is '+o.M+' moves away with '+o.left+' left, so it is refused with that reason and the board does not move ("'+o.r.note+'")':'the line was never crossed'),o&&{note:o.r.note,M:o.M,left:o.left});
    L.say(!!R.next&&R.next.kept===true,'TC-LS-461j and a quickest move from the same position ('+(R.next&&R.next.san)+') is kept',R.next&&R.next.note);});
  if(ON.includes('e')){
    await go('TC-LS-461k','g461-slow',async(b)=>{const c=await b.ctx.newCDPSession(b.page);await D.openLesson(b,'Endgames',/^Bishop & Knight Mate$/);await D.startDemoPaused(b);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
      await b.page.evaluate(()=>{window.__lt=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push([Math.round(e.startTime),Math.round(e.duration)]);}).observe({entryTypes:['longtask']});});
      // the stretch looked at: from the first frame after the note says the king is getting ready to the moment it stops saying so
      const R=await b.page.evaluate(()=>new Promise(done=>{const says=()=>/getting ready/.test((document.querySelector('[data-ct="lesson-note"]')||{}).innerText||'')||[...document.querySelectorAll('[data-ct="lesson-bubble-txt"]')].some(e=>/getting ready/.test(e.innerText||''));
        const btn=[...document.querySelectorAll('button')].find(x=>/Now I'll try it/.test((x.innerText||'')+(x.getAttribute('aria-label')||'')));const t0=performance.now();btn.click();let from=null,frames=0;
        const f=()=>{const now=performance.now();if(says()){if(from==null)from=now;else frames++;}else if(from!=null||now-t0>60000){done({from,to:now,frames,since:Math.round(now-t0)});return;}requestAnimationFrame(f);};requestAnimationFrame(f);}));
      await b.page.waitForTimeout(400);const lt=await b.page.evaluate(()=>window.__lt);await c.send('Emulation.setCPUThrottlingRate',{rate:1});const inside=R.from==null?[]:lt.filter(([s,d])=>s>=R.from+30&&s+d<=R.to-5);
      L.say(R.from!=null&&R.to-R.from>300,'TC-LS-461k PRECONDITION with the processor slowed four times the table takes '+((R.to-(R.from||0))/1000).toFixed(1)+' s to work out, the note saying so all the while ('+R.frames+' frames drawn)',R);
      L.say(R.from!=null&&R.frames>20&&inside.length===0,'TC-LS-461k no task of 50 ms or more holds the screen while it is worked out ('+inside.length+' of '+lt.length+' long tasks fall inside)',{inside,lt:lt.slice(-6),R});});
    await go('TC-LS-461l','g461-no-table',async(b)=>{const P=await M.practice(b,S,{demo:false});const n0=P.opening;const book=await P.play(S.line[0]);await b.page.waitForTimeout(700);const n1=await M.note(b);
      L.say(P.started&&/· 1 of 22\b/.test(n0),'TC-LS-461l where the browser refuses the table its memory the lesson opens on its one fixed line ("'+n0+'")',{opening:n0,wait:P.wait});
      L.say(/^2 of 22 · ✓ Bg3/.test(n1),'TC-LS-461l and plays it: the demo\'s Bg3 is taken and counted ("'+n1.slice(0,60)+'")',{n1});},()=>{const U=window.Uint8Array;const W=new Proxy(U,{construct(t,a,n){if(a[0]===2621440)throw new RangeError('Array buffer allocation failed');return Reflect.construct(t,a,n===W?t:n);}});window.Uint8Array=W;});}
},'461-bishop-and-knight-mate-on-an-exact-table');
