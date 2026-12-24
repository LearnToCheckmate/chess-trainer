'use strict';
// gates/regress/346-tactics-top-row.js - TACTICS AND STRATEGY, UPRIGHT: THE TOP ROW IS BACK, PREVIOUS, 'MOTIF N OF 13' OVER THE NAME, NEXT,
// MENU; THE TACTICS/STRATEGY SWITCH IS IN THE CARD'S HEADER; PREVIOUS MOTIF; NEXT WHILE A MOTIF WAITS; THE BOARD DOES NOT MOVE.
// US-R555j3b / TC-R555j3a..g. (Placeholder number: the run assigns the gate's number.)
//
// WHY [#555 B2; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18 part (b), his q4: Desk 152 A
// and 153 Yes, 9:34pm and 9:35pm EST Wed 9 Dec 2026]: "upright, the top row of Tactics and Strategy becomes Back, Previous, 'Motif N of 13'
// over the motif's name, Next, Menu, as the drills have it; the Tactics/Strategy switch moves into the card's header; Tactics gains a
// Previous motif; the board does not move for this" and "Next motif works while a motif still waits for his answer".
// At 375x761 (his phone), 390x844 and 320x568:
//  TC-R555j3a the top row holds, left to right, Back, Previous motif, the count, Next motif, Menu - each 44 tall, nothing else in it; the
//             count reads 'Motif 1 of 13' over the first motif's name, whole (no text cut).
//  TC-R555j3b the switch (Tactics, Strategy) is in the card box's header and not in the top row; Strategy's tap shows its card with
//             'Idea 1 of 18' over the idea's title in the top row, and its Previous / Next idea there.
//  TC-R555j3c Previous motif: from motif 3 it goes to motif 2; on motif 1 it is switched off and a tap leaves motif 1 up. RE-KEYED batch 18 PZ14 (his pick A on
//             question 259, 23 Dec 2026, "Previous switched off on number 1 and Next on the last"): it read 'from motif 1 to motif 13 (round, as Next goes round
//             from 13 to 1)'; the ends of both sets are gate 463's.
//  TC-R555j3d Next motif works while the motif waits for an answer (nothing tapped, no answer shown): motif 1 -> motif 2, no answer panel.
//  TC-R555j3e the board's top is the same on every card and both tabs (226 within 1 on the two tall phones) and the board is the full width.
//  TC-R555j3f every motif's name is whole in the count at this width (13 read) and every idea's title (18 read).
//  TC-R555j3g zero app errors.
//  TC-R555j3h (his phone) an idea's title stands on one line under the count wherever it fits beside the words Previous and Next, and those stay: 'Rooks love the 7th rank' does in this computer's own
//             letters, which are wider than an iPhone's, and 'Passed pawns must be pushed' in letters as wide as his phone's (Inter; a computer without it says so and is not asked). The three boxes
//             stand where they stand on every idea. [Batch 18 B14, the orchestrator's look of 24 Dec 2026: the box held three lines.]
// CONTROL: the tree before (CT_APP a bundle of the chess.jsx before this change) - the switch is in the top row and there is no Previous
// motif, so j3a, j3b, j3c and j3d go red.
// CONTROL-RECORD: 6c9e247f 2026-12-10 total=42 red=34 scope=trial:0f69562afb7e how=(run at 4fe66ea7) #555 B2 job 3 (b), THE TREE BEFORE (922deeab's chess.jsx f6991e59df14: the tabs in the top row, no Previous motif, the count in the card): j3a, j3b, j3c, j3d and j3f red at 375x761, 390x844 and 320x568 (the top row reads Back, Tactics, Strategy, Menu; no count or name there; every tap on Previous or Next in the top row finds nothing); j3e and j3g stay green; the head 46/0 (trial b59b50960da5)
// CONTROL-RECORD: d3d30350 2026-12-11 total=46 red=10 scope=trial:c8766586b794 how=#555 B2x, THE SUBJECT REMOVED: the #555 suite bundle, before the count dropped its word at 360 wide or less - every count line at se red (10: 'Motif N of 13' / 'Idea N of 18' where '1 of 13' / '1 of 18' is pinned), kunal761 and 390 green (the full form kept); the fixed tree (trial 5720f2465493) 46/0
// CONTROL-RECORD: 31c983eb 2026-12-22 total=46 red=3 scope=trial:49aa72c0c5fe how=batch 18 B3 LY21, its first trial (NavRow3's count box with whiteSpace nowrap, so the idea's name could not take its second line): TC-R555j3f red at kunal761 (6 of 18 cut), 390 (7 of 18) and 320x568 (4 of 18); the fix (trial 05e32227a583) green
const L=require('../lib');const D=require('../drive/lesson');const {foldLesson}=require('../drive/bubble');
const GEOS=(process.env.CT_G991_GEOS||'kunal761,390,se').split(',');
const TARGET=226;
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return null;return {x:r1(r.left),t:r1(r.top),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const q=k=>document.querySelector('[data-ct="'+k+'"]');const bar=q('tactics-bar');const crow=q('tactics-count-row');
  const ckids=crow?[...crow.children].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&getComputedStyle(e).visibility!=='hidden';}).map(e=>({ct:e.getAttribute('data-ct'),aria:e.getAttribute('aria-label'),r:R(e)})):[];
  const ttl=bar&&bar.querySelector('[data-ct="top-title"]');const below=q('tactics-row');
  const kids=bar?[...bar.children].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&getComputedStyle(e).visibility!=='hidden';}).map(e=>({ct:e.getAttribute('data-ct'),aria:e.getAttribute('aria-label'),r:R(e)})):[];
  const cut=e=>!!e&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1);   /* the name may take two lines (a clamp): cut is either overflow */const tx=e=>e?(e.textContent||'').replace(/\s*▾\s*$/,'').trim():null;
  const box=q('tactics-idea')||q('tactics-strat-text');const sw=['motifs','strategy'].map(k=>{const e=q('tactics-tab-'+k);return {k,in:!!(e&&box&&box.contains(e)),inBar:!!(e&&bar&&bar.contains(e)),txt:tx(e)};});
  const barTabs=bar?[...bar.querySelectorAll('button')].filter(e=>/^(Tactics|Strategy)$/.test((e.textContent||'').trim())).length:0;
  return {vw:innerWidth,bar:R(bar),kids,ckids,crow:R(crow),title:ttl?(ttl.textContent||'').trim():null,below:R(below),cnt:tx(q('tactics-count-txt')),name:tx(q('tactics-name')),nameCut:cut(q('tactics-name')),nameClamp:(e=>{if(!e)return false;const cs=getComputedStyle(e);return cs.webkitLineClamp==='2'&&cs.overflow==='hidden'&&Math.abs(e.clientHeight-2*parseFloat(cs.lineHeight))<=1;})(q('tactics-name')),cntCut:cut(q('tactics-count-txt')),nameLines:(e=>e?Math.round(e.clientHeight/parseFloat(getComputedStyle(e).lineHeight)):0)(q('tactics-name')),nameFs:(e=>e?parseFloat(getComputedStyle(e).fontSize):0)(q('tactics-name')),sw,barTabs,kind:box&&box.getAttribute('data-ct'),
    board:R(q('tactics-board')),ans:!!q('tactics-answer'),solvedOrShown:!!q('tactics-answer')};};
const tap=async(b,ct,w)=>{try{await b.tapCt(ct,w);return true;}catch(e){L.note('tap '+ct+' not done: '+String(e).slice(0,80));return false;}};   /* a missing control is its own red, never the end of the run */
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';const tall=geo!=='se',cr=true;   /* cr: the count row under the buttons - RE-KEYED batch 18 #557 B2, LY24's short-phone part (his Desk 227 and Desk 230 A answers): under 700 tall (se) too, so every geometry reads the one-line top row and the count row (was: tall only); tall still decides the 226 board line and the 320-wide title clamp */
    /* #555 B2x (gate 178: 'Motif 1 of 13' cut at 320x568@125 and 360x640@125): at a width of 360 or less the count drops its word ('1 of 13',
       '1 of 18'); wider, his phone included, it reads in full. Each count line below is pinned to the form for this width. */
    const cntW=(word,n,m)=>(L.GEOS[geo].w<=360?'':word+' ')+n+' of '+m;
    const b=await L.launch({geo,name:'g991-'+geo});await b.open();let ok=true;try{await D.states['tactics'](b);await b.settle(900);}catch(e){ok=false;}
    const m=ok?await b.page.evaluate(READ):null;
    if(!L.say(ok&&!!m&&m.kind==='tactics-idea'&&!!m.board,T+'TC-R555j3 PRECONDITION Tactics is on screen upright with its board',m&&{kind:m.kind,board:m.board})){await b.close();continue;}
    /* RE-KEYED [batch 18 #557 B2, LY24, jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his picture A2 'Tactics: one line; Fork moves to
       the row under the buttons']: on a phone 700 tall and over (kunal761, 390) the top row is Back, the title 'Tactics', Menu, and Previous motif,
       the count and Next motif are the count row under the button row (tactics-count-row); under 700 tall (se) the top row is as before. */
    const order=m.kids.map(k=>k.ct);const want=['tactics-back','tactics-prev','tactics-count','tactics-next','tactics-menu'];
    const corder=m.ckids.map(k=>k.ct);const cwant=['tactics-prev','tactics-count','tactics-next'];
    const lr=ks=>ks.every((k,i)=>i===0||k.r.x>=ks[i-1].r.x+ks[i-1].r.w-0.5);
    if(cr)L.say(JSON.stringify(order.filter(Boolean))===JSON.stringify(['tactics-back','top-title','tactics-menu'])&&m.title==='Tactics'&&JSON.stringify(corder)===JSON.stringify(cwant)&&m.ckids.every(k=>k.r&&k.r.h>=43.5)&&lr(m.ckids)&&!!m.below&&m.crow.t>=m.below.b-0.5&&m.crow.t>=m.board.b,T+'TC-R555j3a the top row is Back, "'+m.title+'", Menu ('+order.join(', ')+') and the count row under the buttons is Previous motif, the count, Next motif, left to right, each 44 tall: '+corder.join(', '),{kids:m.kids,ckids:m.ckids,crow:m.crow,below:m.below});
    else L.say(JSON.stringify(order)===JSON.stringify(want)&&m.kids.every(k=>k.r&&k.r.h>=43.5)&&m.kids.every((k,i)=>i===0||k.r.x>=m.kids[i-1].r.x+m.kids[i-1].r.w-0.5),T+'TC-R555j3a the top row is Back, Previous motif, the count, Next motif, Menu, left to right, each 44 tall: '+order.join(', '),m.kids);
    L.say(m.cnt===cntW('Motif',1,13)&&!!m.name&&!m.nameCut&&!m.cntCut,T+'TC-R555j3a the count reads "'+m.cnt+'" over the motif\'s name "'+m.name+'", whole',{cnt:m.cnt,name:m.name,nameCut:m.nameCut,cntCut:m.cntCut});
    L.say(m.sw.every(x=>x.in&&!x.inBar)&&m.barTabs===0&&m.sw[0].txt==='Tactics'&&m.sw[1].txt==='Strategy',T+'TC-R555j3b the Tactics/Strategy switch is in the card box\'s header, not the top row',m.sw);
    const tops=[m.board.t];const widths=[m.board.w];
    // j3d: Next while waiting
    await tap(b,'tactics-next',500);let n=await b.page.evaluate(READ);tops.push(n.board&&n.board.t);widths.push(n.board&&n.board.w);
    L.say(n.cnt===cntW('Motif',2,13)&&!n.ans,T+'TC-R555j3d Next motif works while motif 1 waits for an answer: "'+n.cnt+'" ('+n.name+'), no answer shown',{cnt:n.cnt,ans:n.ans});
    await tap(b,'tactics-next',500);n=await b.page.evaluate(READ);L.say(n.cnt===cntW('Motif',3,13),T+'TC-R555j3c PRECONDITION on motif 3: "'+n.cnt+'"');
    await tap(b,'tactics-prev',500);n=await b.page.evaluate(READ);tops.push(n.board&&n.board.t);
    L.say(n.cnt===cntW('Motif',2,13),T+'TC-R555j3c Previous motif from motif 3 goes to "'+n.cnt+'"');
    await tap(b,'tactics-prev',500);await tap(b,'tactics-prev',500);n=await b.page.evaluate(READ);const p1=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="tactics-prev"]');return !!e&&e.disabled===true;});
    L.say(n.cnt===cntW('Motif',1,13)&&p1,T+'TC-R555j3c on motif 1 Previous motif is switched off and a tap on it leaves "'+n.cnt+'" up (batch 18 PZ14)',{cnt:n.cnt,off:p1});
    // j3f: every motif's name whole
    const names=[];for(let i=0;i<13;i++){const r=await b.page.evaluate(READ);names.push({c:r.cnt,n:r.name,cut:r.nameCut||r.cntCut});tops.push(r.board&&r.board.t);widths.push(r.board&&r.board.w);await tap(b,'tactics-next',300);}
    L.say(names.length===13&&names.every((x,i)=>x.c===cntW('Motif',i+1,13)&&x.n&&!x.cut),T+'TC-R555j3f every motif\'s count and name is whole in the top row ('+names.filter(x=>!x.cut).length+' of 13)',names.filter(x=>x.cut));
    // Strategy
    await tap(b,'tactics-tab-strategy',600);let s=await b.page.evaluate(READ);tops.push(s.board&&s.board.t);widths.push(s.board&&s.board.w);
    const so=cr?s.ckids.map(k=>k.ct):s.kids.map(k=>k.ct);   /* batch 18 LY24: on a tall phone Strategy's Previous and Next idea are in the count row under the buttons, and the top row's title reads Strategy */
    L.say(s.kind==='tactics-strat-text'&&s.cnt===cntW('Idea',1,18)&&!!s.name&&JSON.stringify(so)===JSON.stringify(cr?['strat-prev','strat-count','strat-next']:['tactics-back','strat-prev','strat-count','strat-next','tactics-menu'])&&(!cr||s.title==='Strategy')&&s.sw.every(x=>x.in&&!x.inBar),T+'TC-R555j3b the switch\'s Strategy shows its card, "'+s.cnt+'" over "'+s.name+'", its Previous and Next idea in the '+(cr?'count row under the buttons, the title "'+s.title+'"':'top row')+' ('+so.join(', ')+')',{kind:s.kind,order:so,sw:s.sw});
    const ideas=[];for(let i=0;i<18;i++){const r=await b.page.evaluate(READ);ideas.push({c:r.cnt,n:r.name,cut:r.nameCut||r.cntCut,clamp:!r.cntCut&&r.nameClamp,ln:r.nameLines,fs:r.nameFs,bx:(r.ckids||[]).map(k=>k.r?k.r.x+' '+k.r.w:'-').join(', ')});tops.push(r.board&&r.board.t);await tap(b,'strat-next',250);}
    /* at 320 wide one title ('Rooks belong behind passed pawns') needs three lines between the triangles (measured 39 of 26 at 128 wide):
       there the name may be cut ONLY by its two-line clamp, which draws the ellipsis, never by a clip (CLAUDE.md, #387: say when you cut) */
    L.say(ideas.every((x,i)=>x.c===cntW('Idea',i+1,18)&&x.n&&(tall?!x.cut:(!x.cut||x.clamp))),T+'TC-R555j3f every idea\'s count and title is whole in the top row ('+ideas.filter(x=>!x.cut).length+' of 18'+(tall?'':'; at 320 a title longer than two lines is cut by its clamp, with the ellipsis')+')',ideas.filter(x=>x.cut));
    if(geo==='kunal761'){const one=(a)=>a.filter(x=>x.ln===1).map(x=>x.n),two=(a)=>a.filter(x=>x.ln!==1).map(x=>x.n);const words=()=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="tactics-count-row"] [data-navword="1"]')].filter(e=>e.getBoundingClientRect().width>1&&e.parentElement.scrollWidth<=e.parentElement.clientWidth+0.5).map(e=>e.textContent));
      const w1=await words();L.say(one(ideas).includes('Rooks love the 7th rank')&&ideas.every(x=>x.ln<=2&&x.fs>=12)&&w1.join()==='Previous,Next'&&new Set(ideas.map(x=>x.bx)).size===1,T+'TC-R555j3h '+one(ideas).length+' of 18 titles stand on one line under the count in this computer\'s letters, "Rooks love the 7th rank" '+(one(ideas).includes('Rooks love the 7th rank')?'too':'NOT')+'; Previous and Next keep their words ('+w1.join(', ')+'), and the three boxes stand at '+[...new Set(ideas.map(x=>x.bx))].join(' AND ')+' on every idea',{two:two(ideas)});
      const inter=await b.page.evaluate(()=>{const w=(f)=>{const e=document.createElement('span');e.style.cssText='position:absolute;visibility:hidden;font:700 40px '+f;e.textContent='Passed pawns';document.body.appendChild(e);const v=e.getBoundingClientRect().width;e.remove();return v;};if(Math.abs(w('Inter, monospace')-w('monospace'))<0.5)return false;const s=document.createElement('style');s.id='g346-inter';s.textContent='[data-ct="tactics-count-row"] *{font-family:Inter!important}';document.head.appendChild(s);return true;});
      if(!inter)L.note(T+'TC-R555j3h this computer has no Inter: the titles are not read in letters as wide as his phone\'s');
      else{const go=async(ct,n)=>{for(let i=0;i<n;i++)await tap(b,ct,120);};await go('strat-prev',17);const P=[];for(let i=0;i<18;i++){const r=await b.page.evaluate(READ);P.push({n:r.name,ln:r.nameLines});await tap(b,'strat-next',250);}const w2=await words();
        L.say(P.length===18&&one(P).includes('Passed pawns must be pushed')&&one(P).includes('Rooks love the 7th rank')&&w2.join()==='Previous,Next',T+'TC-R555j3h in letters as wide as his phone\'s '+one(P).length+' of 18 stand on one line, "Passed pawns must be pushed" '+(one(P).includes('Passed pawns must be pushed')?'too':'NOT')+'; on two: '+two(P).join(', ')+'; Previous and Next keep their words ('+w2.join(', ')+')',{two:two(P)});
        await b.page.evaluate(()=>{const e=document.getElementById('g346-inter');if(e)e.remove();});await b.settle(200);}}
    /* RE-KEYED batch 18 PZ14: Next idea stops on idea 18 (the loop's last tap leaves it up) and Previous idea goes one back from it; it read 'Previous idea from idea 1 comes round to 18' */
    s=await b.page.evaluate(READ);const s18=s.cnt;await tap(b,'strat-prev',400);s=await b.page.evaluate(READ);L.say(s18===cntW('Idea',18,18)&&s.cnt===cntW('Idea',17,18),T+'TC-R555j3b Next idea stops at the last ("'+s18+'") and Previous idea goes one back from it, to "'+s.cnt+'"');
    /* RE-KEYED batch 18 TS9 (his pick A on question 273): the lesson stands open over the card and its switch, as on his picture, so its x folds it first; the switch was tapped at once */
    await foldLesson(b);await tap(b,'tactics-tab-motifs',600);s=await b.page.evaluate(READ);L.say(s.kind==='tactics-idea'&&new RegExp('^'+cntW('Motif','\\d+',13)+'$').test(s.cnt||''),T+'TC-R555j3b the switch\'s Tactics goes back to the motifs: "'+s.cnt+'"');
    const tt=tops.filter(v=>v!=null);const spread=Math.max(...tt)-Math.min(...tt);
    L.say(tt.length===tops.length&&spread<=0.5&&(!tall||Math.abs(tt[0]-TARGET)<=1)&&widths.every(w=>w!=null&&Math.abs(w-m.vw)<=0.5),T+'TC-R555j3e the board does not move: its top is '+tt[0]+' on all '+tt.length+' cards of both tabs (spread '+Math.round(spread*10)/10+(tall?', 226 within 1':'')+') and it is the full width',{tops:[...new Set(tt)],widths:[...new Set(widths)]});
    L.say(b.errs.length===0,T+'TC-R555j3g zero app errors',b.errs.slice(0,3));
    await b.close();}
});
