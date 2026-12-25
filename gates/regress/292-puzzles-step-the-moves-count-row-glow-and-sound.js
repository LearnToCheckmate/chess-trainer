'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path; the
// single-worker and built-in fallbacks are NOT exercised here. Its assertions do NOT depend on that branch: the local puzzle pack is graded by
// string match, and the gate reads the button rows, the board and the sound calls.
// gates/regress/292-puzzles-step-the-moves-count-row-glow-and-sound.js - PUZZLES (Q27): THE ROW STEPS THE PUZZLE'S MOVES, "PUZZLE N OF M" UNDER IT
// BETWEEN THE PREVIOUS AND NEXT PUZZLE TRIANGLES (PREVIOUS OFF ON THE FIRST PUZZLE), AND A SOLVE GLOWS THE WINNING MOVE AND PLAYS ONE SHORT SOUND.
// TC-R533a..h.
//
// WHY [#554 item 117; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18, his pick on
// questions/Q27 'Accept as shown' (11:19pm EST Tue 17 Nov 2026), built from FB-09 to FB-13]. Picture: claude/agents/desk/Q27-r3.png. Where the
// later decisions differ from the picture they win (the orchestrator's q8 ruling, docs/run-answers orchestrator-B15-Q8-RULING-2026-12-01): card
// 70's symbols - the solid StepArrow steps moves, the hollow NavTri with a bar goes to another puzzle, nothing here is blue - and the row is the
// same five every time (jobs/puzzles-the-button-row-is-the-same-every-time-2026-12-01, gate 267), so solved keeps Back, Reset and Forward live
// with Hint and Show switched off, and Next puzzle sits under the row at the row's own size.
// WHAT IT ASSERTS, at kunal761 and se, Classic and Playful (the skins of gate 291), on the first training puzzle (gates/drive/puzzles.js 'train',
// PZ[0]: Re8+ Rf8 Rxf8#):
//  a  DENOMINATOR the puzzle screen is up with its board measured and the row found by its buttons' names (its own L.say);
//  b  the row is Previous move, Hint, Show move, Reset, Next move in that order, all one size (within 1px) and at least 44x44; the two ends
//     draw the SOLID white step triangle and nothing on either row is blue;
//  c  "Puzzle N of M" is painted (found by its words) with Previous puzzle on its left and Next puzzle on its right, each drawing the HOLLOW
//     triangle with a bar: at kunal761 UNDER the row, each triangle the row's own size; on a short phone (se, under 700 tall) in the TOP row,
//     above the board, each triangle at least 44x44 - the lead's ruling of 1 Dec, the board rule and not the picture there, because the count
//     row under the buttons cost the board 31px at 320x568 (320 to 289) - and there the board is asserted at its full 320; on the first
//     puzzle it reads "Puzzle 1 of" and Previous puzzle is switched off, and a tap on it leaves the board and the count as they were;
//  d  Next puzzle goes to puzzle 2 (the count reads 2, the board changed) and Previous puzzle is live there and comes back to puzzle 1;
//  e  STEPPING: after Re8+ and the reply, Previous move shows the position before the reply, then the start (the board equals the start's),
//     where Previous move is off; Next move twice returns to the live position (the board equals it) and is then off; the puzzle is not
//     reset by stepping (the message still says the first move was good);
//  f  SOLVED: the 'Solved' message sits above the board, in the white bubble, on both phones (RE-KEYED batch 18 LY26, his picture H: it was the
//     overlay over the board's foot on the short phone, #554 gap (2)); the winning move's square (f8, Rxf8#) glows - a painted element on
//     that square with a green box shadow - and the solved row is the same five in the same boxes with Previous move, Reset and Next move
//     live, Hint and Show off; Next puzzle under it is live and the row's size;
//  g  SOUND: the solve makes ONE short sound (the oscillators started within 2.5s of the solving move all start inside 0.6s, and at least
//     one starts), and with sound off in the menu (ct_sound 0) none;
//  h  zero app errors.
// CONTROL-RECORD: 11295617 2026-12-01 total=87 red=70 scope=trial:d5e480f1a6de how=#554 item 117: THE TREE BEFORE THE CHANGE (the lead head 11295617, the row Previous puzzle, Hint, Show move, Reset, Next puzzle; no count, no stepping, no glow, no sound), CT_SRC its chess.jsx - TC-R533a (the five step-row names not found), b, c (no 'Puzzle N of M'), d, e, f (no glow, the row not the five), g (no sound on the solve) red at both phones and both skins; green: the banner placement (above the board at kunal761, the foot overlay at 320x568, both as before), the board's 320 at 320x568, the 44x44 triangles at 320x568, the silent solve with sound off, zero errors. The fix 87/0 (trial 1e832df44ad6)
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=87 red=12 scope=trial:59ccfb8ace74 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18.json, CHECKED at base 52c47fe5; the real tree bundle 5aa869472c8a): break previous-wraps-to-the-last, Previous puzzle is never switched off and from the tier's first puzzle it wraps to the tier's last - the gate's one run over every situation
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=87 red=4 scope=trial:5ce6c2fab5ed how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18.json, CHECKED at base 52c47fe5; the real tree bundle 5aa869472c8a): break the-glow-on-the-wrong-square, the glow paints only the square the winning move came from, not the winning square - the gate's one run over every situation
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=87 red=8 scope=trial:ce77ab41e5c0 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18.json, CHECKED at base 52c47fe5; the real tree bundle 5aa869472c8a): break reset-gone-after-the-solve, a solved puzzle drops Reset from the row - the gate's one run over every situation
// CONTROL-RECORD: bdbeaa72 2026-12-09 total=87 red=2 scope=trial:7f94a964327a how=#555 B2 seat 4, the part (c) re-key, THE TREE BEFORE (a4f2898a's chess.jsx, the count row under the step row at kunal761): TC-R533c 'painted once, in the top row' red at kunal761 in both skins (the count at 618.8, under the row); se green (it already had the top row)
// CONTROL-RECORD: 0b7517de 2026-12-16 total=87 red=20 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B4) TC-R533a DENOMINATOR, TC-R533b order and size, TC-R533c and TC-R533f red at kunal761 and se in both skins (base's row has no Flip, so the forward arrow is not index 5). Trial 87/0
const L=require('../lib');const Z=require('../drive/puzzles');const fs=require('fs'),path=require('path');
const src=fs.readFileSync(process.env.CT_SRC||path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=src.indexOf('const SKINS=[');const keys=[...src.slice(a,src.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);return keys.indexOf(key);};
const SKINS={classic:String(skinIdx('classic')),playful:String(skinIdx('playful'))};
const ROW=['Previous move','Hint','Show move','Reset','Flip','Next move'];   /* the forward arrow is index 5 now (LY20) */ // RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): back arrows left, the screen's own buttons, Flip, forward arrows right
// every oscillator the page creates, with the page clock when it was created (the app's sound is WebAudio oscillators: playSfx)
const SPY=()=>{try{window.__g292osc=[];const B=window.BaseAudioContext||window.AudioContext;if(!B||!B.prototype.createOscillator)return;const o=B.prototype.createOscillator;
  B.prototype.createOscillator=function(){window.__g292osc.push(performance.now());return o.apply(this,arguments);};}catch(e){}};
const read0=(b)=>b.page.evaluate((ROW)=>{
  const nm=e=>(e.getAttribute('aria-label')||'').trim();
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';};
  const btns=[...document.querySelectorAll('button')].filter(vis);
  const box=e=>{const r=e.getBoundingClientRect();return {x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,b:Math.round(r.bottom*10)/10,r:Math.round(r.right*10)/10};};
  // the row: the five named buttons, found by name and required to share one parent
  const row=ROW.map(n=>btns.find(e=>nm(e)===n)||null);
  const oneRow=row.every(Boolean)&&row.every(e=>e.parentElement===row[0].parentElement);
  const shape=e=>{if(!e)return null;const p=e.querySelector('svg polygon');if(!p)return {poly:false};const cs=getComputedStyle(p);
    return {poly:true,fill:cs.fill,stroke:cs.stroke,bar:!!e.querySelector('svg rect')};};
  const blue=[...document.querySelectorAll('[data-ct="pz-bottom"] svg *')].some(g=>{const cs=getComputedStyle(g);return [cs.fill,cs.stroke].some(c=>{const m=String(c).match(/\d+/g);if(!m)return false;const [r,gg,bb]=m.map(Number);return bb>150&&bb>r+60;});});
  // the count line, by its words
  const cnt=[...document.querySelectorAll('span,div')].filter(e=>(typeof __ctLeaf==='function'?__ctLeaf(e):e.children.length===0)&&/^(Puzzle )?\d+ of \d+( \u25be)?$/.test((e.innerText||'').trim())&&vis(e));   /* at 320 wide the word gives way from the tenth puzzle on: '15 of 115' */ /* batch 18 LY24: the count row's count ends in the chooser's ▾ */
  const c=cnt[0]||null;
  const prev=btns.find(e=>nm(e)==='Previous puzzle')||null,next=btns.find(e=>nm(e)==='Next puzzle')||null;
  const g=[...document.querySelectorAll('div')].find(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
  const top=document.querySelector('[data-ct="pz-top"]');
  const leaf=top?[...top.querySelectorAll('div,span')].filter(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^(✗|✓|👁|💡|🎉)/.test((d.innerText||'').trim())):[];const m=leaf[leaf.length-1]||null;
  const sig=g?[...g.children].slice(0,64).map(x=>{const im=x.querySelector('img');return im?(im.getAttribute('src')||'').slice(-12):'';}).join('|'):'';
  // a glow: any painted element inside a board square whose box shadow is green
  const glows=g?[...g.querySelectorAll('div')].filter(d=>{const s=getComputedStyle(d).boxShadow||'';return /rgb\(\s*(\d+),\s*(\d+),\s*(\d+)/.test(s)&&[...s.matchAll(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)/g)].some(x=>+x[2]>180&&+x[2]>+x[1]+60&&+x[2]>+x[3]+40);}).map(d=>box(d)):[];
  return {oneRow,row:row.map(e=>e?{n:nm(e),dis:e.disabled,...box(e),shape:shape(e)}:null),blue,
    count:c?{t:(c.innerText||'').trim(),...box(c)}:null,ncount:cnt.length,
    prev:prev?{dis:prev.disabled,...box(prev),shape:shape(prev)}:null,next:next?{dis:next.disabled,...box(next),shape:shape(next)}:null,
    board:g?box(g):null,sig,msg:m?{t:(m.innerText||'').trim(),...box(m)}:null,glows};},ROW);
/* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026]: what the app says after a move is in the white bubble over the card (drive/puzzles said()), not a
   line of the card, so the message is the bubble's words and the bubble's box when it is open */
const read=async(b)=>{const r=await read0(b);const w=await Z.said(b);if(w)r.msg={t:w.t,x:w.l,y:w.top,w:w.w,h:w.h,b:w.bot,r:w.r,over:w.over,fs:w.fs,bubble:true};return r;};
const sameBox=(a,b)=>!!a&&!!b&&Math.abs(a.w-b.w)<=1&&Math.abs(a.h-b.h)<=1;
const SOLID=s=>!!s&&s.poly&&/255,\s*255,\s*255/.test(s.fill)&&!s.bar;
const HOLLOW=s=>!!s&&s.poly&&(s.fill==='none'||/rgba\(0,\s*0,\s*0,\s*0\)/.test(s.fill))&&s.bar;
L.run(async()=>{
  for(const geo of ['kunal761','se'])for(const skin of ['classic','playful']){const T=geo+' '+skin+': ';
    const b=await L.launch(L.geoOpts({geo,name:'292-'+geo+'-'+skin,store:{ct_pool:'1',ct_skin:SKINS[skin]}}));await b.ctx.addInitScript(SPY);
    let ok=true;try{await b.open();await Z.states['train-first'](b);await b.settle(900);}catch(e){ok=false;L.note(T+'train: '+String(e).slice(0,160));}
    const s0=ok?await read(b):null;
    L.say(!!s0&&!!s0.board&&s0.board.w>200&&s0.oneRow,T+'TC-R533a DENOMINATOR the puzzle screen is up, the board measured ('+(s0&&s0.board?s0.board.w:'none')+'px) and the five named buttons found on one row',s0&&{board:s0.board,row:s0.row.map(x=>x&&x.n)});
    // b
    const r0=s0?s0.row:[];
    L.say(!!s0&&s0.oneRow&&r0.every((x,i)=>x&&i>0?x.x>r0[i-1].x:true),T+'TC-R533b the row is '+ROW.join(', ')+' in that order: '+r0.map(x=>x?x.n:'missing').join(', '),r0);
    L.say(!!s0&&s0.oneRow&&r0.every(x=>x.w>=44&&x.h>=44&&sameBox(x,r0[0])),T+'TC-R533b all five one size, at least 44x44: '+r0.map(x=>x?(x.w+'x'+x.h):'-').join(' '),r0);
    L.say(!!s0&&SOLID(r0[0]&&r0[0].shape)&&SOLID(r0[5]&&r0[5].shape)&&!s0.blue,T+'TC-R533b the ends draw the solid white step triangle and nothing on the rows is blue',{a:r0[0]&&r0[0].shape,z:r0[5]&&r0[5].shape,blue:s0&&s0.blue});
    // c
    const c0=s0&&s0.count,rowB=s0&&s0.oneRow?Math.max(...r0.map(x=>x.b)):null;
    const SHORT=geo==='se';
    /* RE-KEYED [#555 B2 seat 4, part (c) of jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, his q17 with q13 A]: Previous puzzle,
       the count and Next puzzle are the TOP row on EVERY upright phone now, so the count and triangle lines read the top-row form at kunal761 too
       (was: under the step row there). SHORT still decides the verdict overlay and the 320 board-width line, which did not change. */
    const TOP=false;   /* RE-KEYED AGAIN batch 18 #557 B2, LY24's short-phone part (his Desk 227 answer): under 700 tall too the count is the count row under the buttons, so se reads it there as kunal761 does; and the two ends are PZ10's outer boxes (a5134640: Previous and Next with their words, 44 tall, at least 44 wide, one size), no longer the step row's own 44 box. Was TOP=SHORT */ /* was:    /* RE-KEYED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2 'A puzzle: one line; Novice 10/10 moves to the row under the buttons'): 700 tall and over (kunal761) the count is the count row UNDER the button row again, the top row one line; under 700 (se) it stays in the top row. Was TOP=true (#555 B2 seat 4) */
    L.say(!!c0&&s0.ncount===1&&rowB!=null&&(TOP?(c0.b<=s0.board.y+0.5):(c0.y>=rowB-0.5))&&/^Puzzle 1 of \d+( \u25be)?$/.test(c0.t),T+'TC-R533c "Puzzle 1 of M" is painted once, '+(TOP?'in the top row, above the board':'under the row')+': '+(c0?c0.t+' at '+c0.y+'..'+c0.b+' (row ends '+rowB+', board starts '+(s0.board&&s0.board.y)+')':'none'),{c0,rowB});
    if(SHORT)L.say(!!s0&&!!s0.board&&s0.board.w>=319.5,T+'TC-R533c on the short phone the board keeps its full width ('+(s0&&s0.board?s0.board.w:'none')+' of 320)',s0&&s0.board);
    const p0=s0&&s0.prev,n0=s0&&s0.next;
    L.say(!!c0&&!!p0&&!!n0&&p0.r<=c0.x+1&&n0.x>=c0.r-1&&Math.abs((p0.y+p0.h/2)-(c0.y+c0.h/2))<=12&&Math.abs((n0.y+n0.h/2)-(c0.y+c0.h/2))<=12,T+'TC-R533c Previous puzzle on its left and Next puzzle on its right, on its line',{p0,n0,c0});
    L.say(!!p0&&!!n0&&(TOP?(p0.w>=44&&p0.h>=44&&sameBox(p0,n0)):(p0.w>=43.5&&Math.abs(p0.h-44)<=1&&sameBox(p0,n0)))&&HOLLOW(p0.shape)&&HOLLOW(n0.shape),T+'TC-R533c each is '+(TOP?'at least 44x44':'44 tall, at least 44 wide, one size')+' ('+(p0?p0.w+'x'+p0.h:'-')+', '+(n0?n0.w+'x'+n0.h:'-')+' against '+(r0[0]?r0[0].w+'x'+r0[0].h:'-')+') and draws the hollow triangle with a bar',{p:p0&&p0.shape,n:n0&&n0.shape});
    let tapPrev=null;try{const bx=p0;await b.page.mouse.click(bx.x+bx.w/2,bx.y+bx.h/2);await b.settle(700);const s=await read(b);tapPrev={dis:p0.dis,same:s.sig===s0.sig,count:s.count&&s.count.t};}catch(e){L.note(T+'prev tap: '+String(e).slice(0,140));}
    L.say(!!tapPrev&&tapPrev.dis===true&&tapPrev.same&&/^Puzzle 1 of/.test(tapPrev.count||''),T+'TC-R533c on the first puzzle Previous puzzle is switched off and a tap on it changes nothing (no wrap): '+JSON.stringify(tapPrev),tapPrev);
    // d
    let nx=null;try{await b.page.mouse.click(n0.x+n0.w/2,n0.y+n0.h/2);await b.settle(900);const s=await read(b);nx={count:s.count&&s.count.t,moved:s.sig!==s0.sig,prevLive:!!s.prev&&s.prev.dis===false};
      await b.page.mouse.click(s.prev.x+s.prev.w/2,s.prev.y+s.prev.h/2);await b.settle(900);const s2=await read(b);nx.back=s2.count&&s2.count.t;nx.backSame=s2.sig===s0.sig;}catch(e){L.note(T+'next/prev: '+String(e).slice(0,140));}
    L.say(!!nx&&/^Puzzle 2 of/.test(nx.count||'')&&nx.moved&&nx.prevLive,T+'TC-R533d Next puzzle goes to puzzle 2 (the board changed) and Previous puzzle is live there: '+JSON.stringify(nx),nx);
    L.say(!!nx&&/^Puzzle 1 of/.test(nx.back||'')&&nx.backSame,T+'TC-R533d Previous puzzle from puzzle 2 comes back to puzzle 1',nx);
    // e - stepping
    /* the puzzle of two moves is not the first one of a new player any more (his first has one move since batch 18), so its own start is read first */
    let st=null;try{await Z.states['train'](b);await b.settle(600);const g0=await read(b);await Z.states['train-step1'](b);await b.settle(600);const live=await read(b);const nm=n=>live.row.find(x=>x&&x.n===n);
      st={backLive:nm('Previous move')&&nm('Previous move').dis===false,fwdOff:nm('Next move')&&nm('Next move').dis===true};
      const tap=async(n)=>{const s=await read(b);const x=s.row.find(y=>y&&y.n===n);await b.page.mouse.click(x.x+x.w/2,x.y+x.h/2);await b.settle(450);return read(b);};
      const a1=await tap('Previous move');const a2=await tap('Previous move');
      st.b1=a1.sig!==live.sig&&a1.sig!==g0.sig;st.b2start=a2.sig===g0.sig;st.backOffAtStart=a2.row[0].dis===true;st.fwdLiveBack=a2.row[5].dis===false;
      const f1=await tap('Next move');const f2=await tap('Next move');st.f1=f1.sig===a1.sig;st.fLive=f2.sig===live.sig;st.fwdOffLive=f2.row[5].dis===true;st.msgKept=!!f2.msg&&/^✓/.test(f2.msg.t);}
    catch(e){L.note(T+'stepping: '+String(e).slice(0,160));}
    L.say(!!st&&st.backLive&&st.fwdOff,T+'TC-R533e after Re8+ and the reply Previous move is live and Next move off',st);
    L.say(!!st&&st.b1&&st.b2start&&st.backOffAtStart&&st.fwdLiveBack,T+'TC-R533e Previous move shows the position before the reply, then the start, where it is off',st);
    L.say(!!st&&st.f1&&st.fLive&&st.fwdOffLive&&st.msgKept,T+'TC-R533e Next move steps forward again to the live position, then is off, and the puzzle kept its state',st);
    // f - solve (the board is live again), with the oscillator count around the solving move
    let sv=null;try{const t0=await b.page.evaluate(()=>{const a=window.__g292osc||[];return {n:a.length,at:performance.now()};});
      await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(2500);
      const osc=await b.page.evaluate((t)=>(window.__g292osc||[]).filter(x=>x>=t.at),t0);sv={s:await read(b),osc,spread:osc.length?Math.round(Math.max(...osc)-Math.min(...osc)):null,before:t0.n};}catch(e){L.note(T+'solve: '+String(e).slice(0,160));}
    const s1=sv&&sv.s;
    /* RE-KEYED [batch 18 LY26, picture H: 'never the board']: the Solved words are the white bubble above the board on EVERY phone, short ones too, over no square of it. Was, on a
       short phone, the overlay over the board's foot, clear of rank 8 only (pz-overlay, #554 gap (2)) */
    L.say(!!s1&&!!s1.msg&&/Solved/.test(s1.msg.t)&&!!s1.board&&s1.msg.bubble===true&&s1.msg.b<=s1.board.y+0.5&&!s1.msg.over,T+'TC-R533f the Solved words are in the white bubble, above the board and over none of it',s1&&{msg:s1.msg,board:s1.board});
    const sq=s1&&s1.board?s1.board.w/8:0;const f8=s1&&s1.board?{x:s1.board.x+5*sq+sq/2,y:s1.board.y+sq/2}:null;
    const onF8=!!f8&&s1.glows.some(g=>Math.abs(g.x+g.w/2-f8.x)<sq/2&&Math.abs(g.y+g.h/2-f8.y)<sq/2);
    L.say(onF8,T+'TC-R533f the winning move\'s square (f8, Rxf8#) glows green: '+(s1?s1.glows.length:0)+' glow(s)',{f8,glows:s1&&s1.glows});
    const rs=s1?s1.row:[];const ds=Object.fromEntries(rs.filter(Boolean).map(x=>[x.n,x.dis]));
    L.say(!!s1&&s1.oneRow&&rs.every((x,i)=>sameBox(x,r0[i])&&Math.abs(x.x-r0[i].x)<=1),T+'TC-R533f solved, the row is the same five in the same boxes: '+rs.map(x=>x?x.n:'-').join(', '),rs);
    L.say(ds['Previous move']===false&&ds['Reset']===false&&ds['Next move']===true&&ds['Hint']===true&&ds['Show move']===true,T+'TC-R533f solved, Previous move and Reset live (Next move off on the live position), Hint and Show off: '+JSON.stringify(ds),ds);
    L.say(!!s1&&!!s1.next&&s1.next.dis===false&&(TOP?(s1.next.w>=44&&s1.next.h>=44):(s1.next.w>=43.5&&Math.abs(s1.next.h-44)<=1&&!!p0&&sameBox(s1.next,p0)))&&!!s1.count,T+'TC-R533f solved, Next puzzle is live and '+(TOP?'at least 44x44 (top row)':'44 tall and the size of Previous (under the row)'),s1&&{next:s1.next,count:s1.count});
    // g - sound
    L.say(!!sv&&sv.osc.length>=1&&sv.spread!=null&&sv.spread<=600,T+'TC-R533g the solve makes one short sound ('+(sv?sv.osc.length:0)+' oscillator(s) within '+(sv?sv.spread:'-')+'ms)',sv&&{osc:sv.osc,before:sv.before});
    L.say(b.errs.length===0,T+'TC-R533h zero app errors',b.errs.slice(0,3));
    await b.browser.close();
    if(skin==='classic'){// sound off in the menu: the same solve, silent
      const q=await L.launch(L.geoOpts({geo,name:'292-'+geo+'-mute',store:{ct_pool:'1',ct_sound:'0'}}));await q.ctx.addInitScript(SPY);let mute=null;
      try{await q.open();await Z.states['train-step1'](q);const t0=await q.page.evaluate(()=>performance.now());await q.move('e8','f8',0);await Z.waitMsg(q,/^🎉/,3000);await q.settle(2500);
        mute=await q.page.evaluate((t)=>({n:(window.__g292osc||[]).filter(x=>x>=t).length,solved:/Solved/.test(document.body.innerText||'')}),t0);}catch(e){L.note(T+'mute: '+String(e).slice(0,140));}
      L.say(!!mute&&mute.solved&&mute.n===0,T+'TC-R533g with sound off (ct_sound 0) the solve is silent: '+JSON.stringify(mute),mute);
      L.say(q.errs.length===0,T+'TC-R533h zero app errors (sound off)',q.errs.slice(0,3));
      await q.browser.close();}
  }
});
