'use strict';
// gates/regress/399-puzzles-row-under-the-buttons.js - PUZZLES: PREVIOUS, THE COUNT AND NEXT IN A ROW OF THREE BOXES UNDER THE SIX BUTTONS, AS HIS
// PICTURE DRAWS IT; EVERY TEXT IN THE HEADER AND THE ROW AT 4.5 TO 1; THE BOARD DOES NOT MOVE. TC-PZ10a..g.
//
// WHY [batch 18 #557 B2; jobs/puzzles-navigation-row-under-the-buttons-2026-12-19, his Desk 215 pick A (11:58am EST Sat 19 Dec 2026), his
// screenshot of 11:53am reading the old count at 1.5 to 1; the row as his A2 'Headers, take 2' draws it ('Yes, take 2', that evening)]. LY24 had
// already moved Previous, the count and Next under the buttons on phones 700 tall or more, as two 44 triangles either side of the count over four
// of six columns. His picture is three boxes: '|< Previous', the count 'Puzzle N of M' with a down mark over its second line, 'Next >|'. The second
// line is the tier (A2, the later picture; Desk 215 drew 'tap to go to a puzzle' there). Short phones (under 700 tall) keep the count in the top
// row: that is Desk 227's part (LY24's whatIsLeft), not this gate's.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine (a puzzle is solved against its stored line).
// WHAT IT READS: the bundle under test (CT_APP), Classic skin, at kunal761 (his phone), 390 (390x844) and w414 (414x896), upright phones 700 tall
// and over, in three states: 'train' (the tier's first puzzle: Previous switched off), 'train-solved' (the count turns green) and 'free-play-next'
// (puzzle 2 of the whole pack: Previous on). Controls are found by their NAMES ('Previous puzzle', 'Next puzzle', 'Hint') and the count by its WORDS
// ('Puzzle N of M'), never by a hook this build adds (#432).
//  a  the row is under the board and under the six-button row (Hint), its three boxes level and each 44 tall; Previous and Next are the same width
//     (within 1) and the count's box is wider than either; the row spans the button row (its left and right edges within 1);
//  b  Previous holds its word 'Previous' and an icon, Next holds 'Next' and an icon, and neither word is cut (its box holds it whole) - at these
//     three phones the words fit (a narrower phone 700 tall drops a word that does not fit, keeping the icon; not read here);
//  c  the count box reads 'Puzzle N of M' with the down mark, and the tier line under it, neither cut;
//  d  Previous is switched off at the tier's first puzzle and on at the second puzzle of free play; a tap on the count opens Go to a puzzle;
//  e  EVERY text in the top row (the top 50) and in the count row reads at 4.5 to 1 or more against what it is drawn on (gates/contrast.js's
//     compositor, the 3 to 1 line for large text), the switched-off Previous INCLUDED - his words are 'every text';
//  f  the board's top and width are as before the change (pinned on c44be768, trial 49c69cf67fef: 226 and the phone's width at all three);
//  g  zero app errors.
// KNOW ITS LIMIT: Larger Text (gate 320) folds Puzzles into the short layout on his phone at x1.5 and over, where the count is in the top row; that
// fold is PZ9's question, measured and reported by this build, not asserted here.
// CONTROL-RECORD: a5134640 2026-12-21 total=76 red=18 scope=trial:49c69cf67fef how=batch 18 B2 PZ10, THE TREE BEFORE (c44be768's chess.jsx, LY24's six-column row): TC-PZ10b (no 'Previous'/'Next' words) and TC-PZ10e (the row's text denominator: 2-3 texts) red in all 9 geometry-state runs; TC-PZ10a/c/d/f/g green (the row, the count and the board were already there); the fixed tree 76/0 (trial 79d7983467ea)
// CONTROL-RECORD: 47cfd288 2026-12-21 total=76 red=6 scope=trial:9b00cfac34b0 how=pairs break disabled-previous-faint (switched-off Previous at opacity .42): TC-PZ10e red at train and train-solved at kunal761, 390, w414; run-pairs CHECKED, real 747ba00b7053 75/0 over the three situations
// CONTROL-RECORD: 47cfd288 2026-12-21 total=76 red=18 scope=trial:194df51cbf1d how=pairs break count-row-six-columns (LY24's six columns, bare triangles): TC-PZ10b and TC-PZ10e red in every geometry and state
// CONTROL-RECORD: 47cfd288 2026-12-21 total=76 red=9 scope=trial:d5dfcf3cc868 how=pairs break count-text-not-fitted (the count at 20px, no step): TC-PZ10c red in every geometry and state
const L=require('../lib');const Z=require('../drive/puzzles');const {COMP}=require('../contrast');
const GEOS=(process.env.CT_G399_GEOS||'kunal761,390,w414').split(',');
const STATES=(process.env.CT_G399_STATES||'train,train-solved,free-play-next').split(',');
const GO={train:'train-first','train-solved':'first-solved','train-hint':'first-hint','train-fail':'first-fail'}; /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */ /* these states on the rank's first puzzle: the count reads number 1 */
const BOARD={kunal761:[226,375],'390':[226,390],w414:[226,414]};
L.run(async()=>{
 for(const geo of GEOS)for(const st of STATES){const tag=geo+' '+st;
  const b=await L.launch({geo,name:'g399-'+geo+'-'+st,store:{ct_pool:'3'}});await b.open();let ok=true;
  try{await Z.states[GO[st]||st](b);await b.settle(1000);await b.page.evaluate(COMP);}catch(e){ok=false;L.note(tag+' could not reach the state: '+String(e&&e.message||e).split('\n')[0]);}
  const m=ok?await b.page.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:+r.left.toFixed(1),t:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),r:+r.right.toFixed(1),b:+r.bottom.toFixed(1)};};
    const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none';};
    const byName=n=>[...document.querySelectorAll('button[aria-label="'+n+'"]')].filter(vis).sort((p,q)=>q.getBoundingClientRect().top-p.getBoundingClientRect().top)[0]||null;
    const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
    const prev=byName('Previous puzzle'),next=byName('Next puzzle'),hint=byName('Hint');
    const cntTxt=[...document.querySelectorAll('span,div')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3&&/^Puzzle/.test(x.textContent.trim()))&&/^Puzzle \d+ of \d+/.test(e.textContent.trim())).sort((p,q)=>q.getBoundingClientRect().top-p.getBoundingClientRect().top)[0]||null;
    const box=cntTxt?cntTxt.closest('[role="button"]'):null;const sub=box?[...box.children].find(c=>c!==cntTxt&&vis(c)):null;
    const word=(btn,w)=>{if(!btn)return null;const s=[...btn.querySelectorAll('span')].find(x=>x.textContent.trim()===w&&vis(x));return s?{...R(s),inBtn:btn.scrollWidth<=btn.clientWidth+0.5&&s.getBoundingClientRect().right<=btn.getBoundingClientRect().right+0.5&&s.getBoundingClientRect().left>=btn.getBoundingClientRect().left-0.5}:null;};
    const cr=e=>{try{const x=window.__ctCR(e);return x?{ratio:x.ratio,ink:x.ink,bg:x.bg}:null;}catch(err){return null;}};
    const large=e=>{const cs=getComputedStyle(e);const f=parseFloat(cs.fontSize),w=parseInt(cs.fontWeight,10)||400;return f>=24||(f>=18.66&&w>=700);};
    const rowEl=(prev&&next)?(()=>{let n=prev.parentElement;while(n&&!n.contains(next))n=n.parentElement;return n;})():null;
    const texts=[];for(const el of document.querySelectorAll('body *')){if(el.closest('svg'))continue;const own=[...el.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim();if(!own||!/[\p{L}\p{N}]/u.test(own)||!vis(el))continue;
      const r=el.getBoundingClientRect();const inTop=r.bottom<=50&&r.top>=0;const inRow=!!rowEl&&rowEl.contains(el);if(!inTop&&!inRow)continue;
      const h=document.elementFromPoint(Math.min(innerWidth-1,r.left+r.width/2),Math.min(innerHeight-1,r.top+r.height/2));if(h&&!(h===el||el.contains(h)||h.contains(el)))continue;
      const c=cr(el);texts.push({t:own.slice(0,30),where:inTop?'top':'row',ratio:c&&c.ratio,line:large(el)?3:4.5,ink:c&&c.ink,bg:c&&c.bg});}
    return {board:R(g),prev:R(prev),next:R(next),hint:R(hint),hintRow:hint?R(hint.parentElement):null,box:R(box),boxW:box?{sw:box.scrollWidth,cw:box.clientWidth}:null,txt:cntTxt?{...R(cntTxt),s:cntTxt.textContent.trim()}:null,sub:sub?{...R(sub),s:sub.textContent.trim(),sw:sub.scrollWidth,cw:sub.clientWidth}:null,
      prevDis:prev?prev.disabled:null,prevSvg:!!(prev&&prev.querySelector('svg')),nextSvg:!!(next&&next.querySelector('svg')),pw:word(prev,'Previous'),nw:word(next,'Next'),texts};}):null;
  L.say(ok&&!!m&&!!m.prev&&!!m.next&&!!m.box&&!!m.board,tag+': TC-PZ10 PRECONDITION the state is reached and Previous, the count and Next are on screen',m&&{prev:m.prev,next:m.next,box:m.box});
  if(!m||!m.prev||!m.next||!m.box){await b.close();continue;}
  const P=m.prev,N=m.next,B=m.box,H=m.hint,HR=m.hintRow;
  L.say(!!H&&P.t>=m.board.b-0.5&&P.t>=H.b-0.5&&Math.abs(P.t-N.t)<=1&&Math.abs(P.t-B.t)<=1&&[P,N,B].every(x=>Math.abs(x.h-44)<=1)&&Math.abs(P.w-N.w)<=1&&B.w>P.w+1&&!!HR&&Math.abs(P.l-HR.l)<=1&&Math.abs(N.r-HR.r)<=1,
    tag+': TC-PZ10a the row is under the board ('+m.board.b+') and the buttons (Hint '+(H&&H.b)+'): Previous '+P.l+'+'+P.w+'x'+P.h+', the count '+B.l+'+'+B.w+'x'+B.h+', Next '+N.l+'+'+N.w+'x'+N.h+' (top '+P.t+'/'+B.t+'/'+N.t+'), the button row '+(HR&&(HR.l+'..'+HR.r)),{P,B,N,H,HR});
  L.say(!!m.pw&&m.pw.inBtn&&!!m.nw&&m.nw.inBtn&&m.prevSvg&&m.nextSvg,tag+': TC-PZ10b Previous holds "Previous" and its icon, Next holds "Next" and its icon, neither word cut (Previous '+JSON.stringify(m.pw)+', Next '+JSON.stringify(m.nw)+')',{pw:m.pw,nw:m.nw});
  L.say(!!m.txt&&/^Puzzle \d+ of \d+ \u25be$/.test(m.txt.s)&&m.txt.w<=B.w+0.5&&m.boxW.sw<=m.boxW.cw+0.5&&!!m.sub&&m.sub.s.length>0&&m.sub.sw<=m.sub.cw+0.5&&m.sub.t>=m.txt.b-1&&m.sub.b<=B.b+0.5,
    tag+': TC-PZ10c the count box reads "'+(m.txt&&m.txt.s)+'" ('+(m.txt&&m.txt.w)+' in '+B.w+') over "'+(m.sub&&m.sub.s)+'" ('+(m.sub&&(m.sub.sw+' in '+m.sub.cw))+'), neither cut',{txt:m.txt,sub:m.sub,boxW:m.boxW});
  const wantDis=st!=='free-play-next';
  L.say(m.prevDis===wantDis,tag+': TC-PZ10d Previous is '+(wantDis?'switched off at the tier\'s first puzzle':'on at the second puzzle of free play')+' (disabled '+m.prevDis+')');
  if(st==='train'){let opened=false;try{await b.page.mouse.click(B.l+B.w/2,B.t+B.h/2);await b.page.waitForTimeout(500);opened=await b.page.evaluate(()=>!!document.querySelector('[data-ct="pz-go"]')&&/Go to a puzzle/.test(document.body.innerText));}catch(e){}
    L.say(opened,tag+': TC-PZ10d a tap on the count opens Go to a puzzle');}
  const low=m.texts.filter(x=>!(x.ratio>=x.line));const rowN=m.texts.filter(x=>x.where==='row').length,topN=m.texts.filter(x=>x.where==='top').length;
  L.say(rowN>=4&&topN>=1&&low.length===0,tag+': TC-PZ10e every text in the top row ('+topN+') and the count row ('+rowN+') reads at its line or more: '+m.texts.map(x=>'"'+x.t+'" '+x.ratio).join(', '),{low});
  const w=BOARD[geo];
  L.say(!!w&&Math.abs(m.board.t-w[0])<=0.6&&Math.abs(m.board.w-w[1])<=0.6,tag+': TC-PZ10f the board top and width are as before ('+m.board.t+' / '+m.board.w+', want '+(w&&w.join(' / '))+')',m.board);
  L.say(b.errs.length===0,tag+': TC-PZ10g zero app errors',b.errs.slice(0,3));
  await b.close();}
},'399-puzzles-row-under-the-buttons');
