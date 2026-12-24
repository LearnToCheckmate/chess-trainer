'use strict';
// gates/regress/415-puzzles-row-stays-at-larger-text.js - AT A LARGER TEXT ON HIS PHONE, PUZZLES KEEPS PREVIOUS, THE COUNT AND NEXT IN THE ROW UNDER
// THE BUTTONS UNTIL THE ROW NO LONGER FITS; ONCE THE WORDS DO NOT FIT THE ARROWS ARE ICONS. TC-PZ9a..g.
//
// WHY [batch 18 #557 B2; jobs/puzzles-folds-at-text-x1-5-where-it-has-room-not-to-2026-12-11, field desk237, his Desk 237 B, 2:15pm ET Mon 21 Dec
// 2026]: "At larger text keep Previous, the count and Next under the buttons until the row no longer fits; at x1.5 the words do not fit, so the
// arrows show as icons, as on the smallest phones (his 230)." MEASURED on the tree before (7377b251's chess.jsx, trial 3cc011b0e900) at kunal761 with
// gates/drive/textscale.js: x1.25 the row under the buttons (659..703, the fold's need -42.4); x1.5 (need 4.6) and x1.6 (need 17.8) NO row - Previous
// and Next in the top row (2.6..46.6) and the count '1 of 111' there - while the short-phone layout (the chips behind the Hint, no verdict slot) had
// the room for the row. The fix (chess.jsx pzFold, two steps): a column that cannot hold the board takes the short layout first with the row still
// under the buttons, and the row goes into the top row only if that column still overflows. Also measured on the tree before: at x1.25 the count
// 'Puzzle 1 of 111' cut, 189 wide in its 163 box, because the larger text re-sized it without a render, so the row's steps never ran (first fixed by a
// ResizeObserver on the row's text; since f57756ae a count that would still be cut at 14 goes straight to 'N of M', which made the observer redundant -
// the row-steps-blind break read BLIND at cbd0452a - so the observer is removed and the break replaced by count-keeps-its-word).
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine (the puzzle is solved against its stored line).
// THE INPUT: gates/drive/textscale.js (every text-owning element's font-size and px line-height x S, from the first paint) - not iOS Larger Text;
// the gate proves its input reached the text (TC-PZ9a) before reading under it.
// WHAT IT READS: the bundle under test (CT_APP), the training puzzle on a fresh store (drive/puzzles 'train', then 'train-solved'), at kunal761
// (375x761, insets 51/31: his phone) at text x1.25, x1.5 and x1.6. Every control by its NAME (aria-label), the count by its WORDS, the board as the
// widest 8-column grid - never by a hook this change added (#432).
//  TC-PZ9a PRECONDITION the puzzle is up and the text scaler reached the text.
//  TC-PZ9b the row is under the buttons: 'Previous puzzle' and 'Next puzzle' under the board and under the Hint button, level, at least 44 tall and
//          the same height (the row grows with the count's two lines at a larger text: 48.3 at x1.5, 51.5 at x1.6), with the count ('Puzzle N of M', 'N of M' or 'N/M') between them, and the row ends above the home bar (innerHeight less the 31 inset).
//  TC-PZ9c the top row is the one header: no puzzle arrow and no count in the top 50px, and 'Puzzles' is there.
//  TC-PZ9d at x1.5 and x1.6 the arrows are icons alone: neither button carries a word, and each triangle's polygon paints at least 15 tall (the
//          icon rows' 26.6 box paints 16.6; the 19 box drawn beside a word paints 11.9). At x1.25 a word, if shown, is whole inside its button.
//  TC-PZ9e the count is whole: its text is no wider than its box.
//  TC-PZ9f the board is the screen's width and #root holds its content (no screen scrolling).
//  TC-PZ9g a solve keeps it: on the solved puzzle the board's top and width are those of the fresh one (0.5) and the row is still under the buttons.
//  TC-PZ9h zero app errors.
// CT_G415_SCALES=1.25,1.5 runs only those scales (a subset is never the whole gate).
// CONTROL-RECORD: 32900669 2026-12-22 total=46 red=20 scope=trial:3cc011b0e900 how=batch 18 B2 PZ9, THE TREE BEFORE (7377b251's chess.jsx, the one-step fold and no ResizeObserver): TC-PZ9b, c, d, e red at x1.5 and x1.6 in both states and TC-PZ9g red there (the row in the top row), TC-PZ9b and e red at x1.25 train ('Puzzle 1 of 111' cut); the fix (trial d4e4e7487489) 46/0
// CONTROL-RECORD: 32900669 2026-12-22 total=45 red=18 scope=trial:444fb4476c75 how=batch 18 B2 pairs break fold-straight-to-the-top-row (557-415-fold-straight-to-the-top-row.diff): 9 red at x1.5 and 9 at x1.6; the real tree (baa520ba8bea) 15/15 in each of the three situations
// CONTROL-RECORD: 32900669 2026-12-22 total=45 red=6 scope=trial:1da0b7e87801 how=batch 18 B2 pairs break row-steps-blind-to-a-text-size (557-415-row-steps-blind-to-a-text-size.diff): 2 red in each of x1.25, x1.5 and x1.6 (the count cut)
// CONTROL-RECORD: 32900669 2026-12-22 total=45 red=4 scope=trial:b09f2b4f9d97 how=batch 18 B2 pairs break bare-arrows-stay-small (557-415-bare-arrows-stay-small.diff): TC-PZ9d red at x1.5 and x1.6 in both states (the Previous triangle 11.9 of polygon ink)
// CONTROL-RECORD: 19eb9dd2 2026-12-23 total=45 red=15 scope=trial:f8e14e31e399 how=batch 18 B2 pairs break count-keeps-its-word (557-415-count-keeps-its-word.diff), which replaced row-steps-blind-to-a-text-size (BLIND once the count jumps to 'N of M'): 5 red in each of x1.25, x1.5 and x1.6 (the count cut in its box); the real tree (7338e065addf) 15/15 in each
const L=require('../lib');const Z=require('../drive/puzzles');const TS=require('../drive/textscale');
const read=(b)=>b.page.evaluate(()=>{
  const R=e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
  const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  /* a button by its name, with its words (its own text, trimmed), whether each word is whole inside the button, and its svg's painted polygon box (the ink) */
  const by=n=>[...document.querySelectorAll('button,[role=button]')].filter(e=>vis(e)&&(e.getAttribute('aria-label')||'')===n).map(e=>{
    const words=[...e.querySelectorAll('span')].filter(s=>vis(s)&&[...s.childNodes].some(x=>x.nodeType===3&&x.nodeValue.trim())).map(s=>{const q=s.getBoundingClientRect(),p=e.getBoundingClientRect();return {txt:s.textContent.trim(),whole:q.left>=p.left-0.5&&q.right<=p.right+0.5&&s.scrollWidth<=s.clientWidth+0.5};});
    const pg=e.querySelector('svg polygon');const ink=pg?pg.getBoundingClientRect():null;
    return {...R(e),words,ink:ink?{w:Math.round(ink.width*10)/10,h:Math.round(ink.height*10)/10}:null};});
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  /* the count: the smallest painted element whose text reads 'Puzzle N of M', 'N of M' or 'N/M'; whole = its text no wider than its parent's box */
  const cnt=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3)&&/^(Puzzle )?\d+( of |\/)\d+/.test((e.textContent||'').trim())).map(e=>{const p=e.parentElement;return {...R(e),txt:e.textContent.trim().slice(0,40),whole:e.getBoundingClientRect().width<=(p?p.clientWidth:1e9)+0.5};}).sort((p,q)=>p.w*p.h-q.w*q.h);
  const title=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3&&/^Puzzles$/.test(x.textContent.trim()))).map(R).filter(q=>q.t<50);
  const hint=[...document.querySelectorAll('button')].filter(e=>vis(e)&&(e.getAttribute('aria-label')||'')==='Hint').map(R)[0]||null;
  const root=document.getElementById('root');
  return {vw:innerWidth,vh:innerHeight,root:[root.scrollHeight,root.clientHeight],board:g?R(g):null,prev:by('Previous puzzle'),next:by('Next puzzle'),hint,cnt,title};});
L.run(async()=>{
  const SCALES=(process.env.CT_G415_SCALES||'1.25,1.5,1.6').split(',').map(Number).filter(x=>x>1);
  const INSET_B=31;   /* kunal761's bottom inset (ct_safe 51,31) */
  for(const S of SCALES){let base=null;
    for(const st of ['train','train-solved']){const tag='kunal761 text x'+S+' '+st;
      const b=await L.launch({geo:'kunal761',name:'g415-'+S+'-'+st,store:{ct_pool:'3'}});await TS.install(b,S);await b.open();let ok=true;
      try{await Z.states[st==='train'?'train-first':'first-solved'](b);await b.settle(2000);} /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */catch(e){ok=false;L.note(tag+' could not reach the state: '+String(e&&e.message||e).split('\n')[0]);}
      const m=await read(b);const sts=await TS.stats(b);
      L.say(ok&&!!m.board&&sts.scale===S&&sts.scaled>=10,'TC-PZ9a '+tag+' PRECONDITION the puzzle is up (board '+(m.board&&(m.board.t+' / '+m.board.w))+') and the text scaler reached '+sts.scaled+' elements at x'+sts.scale,{board:m.board,sts});
      const pv=m.prev.find(x=>m.board&&x.t>=m.board.b-0.5),nx=m.next.find(x=>m.board&&x.t>=m.board.b-0.5),h=m.hint;
      const c=m.cnt.find(x=>pv&&nx&&x.l>=pv.r-0.5&&x.r<=nx.l+0.5&&x.t>=pv.t-1&&x.b<=pv.b+1);
      const rowOk=!!pv&&!!nx&&!!h&&pv.t>=h.b-0.5&&Math.abs(pv.t-nx.t)<=1&&pv.h>=43.5&&Math.abs(pv.h-nx.h)<=0.5&&pv.b<=m.vh-INSET_B+0.5&&!!c;
      L.say(rowOk,'TC-PZ9b '+tag+' Previous and Next puzzle are under the board ('+(m.board&&m.board.b)+') and the Hint button ('+(h&&h.b)+'), level, at least 44 tall and one height (prev '+(pv&&(pv.t+'..'+pv.b+' '+pv.w+'x'+pv.h))+', next '+(nx&&nx.t)+'), the count "'+(c&&c.txt)+'" between them, above the home bar ('+(m.vh-INSET_B)+')',{prev:m.prev,next:m.next,hint:h,cnt:m.cnt.slice(0,4)});
      const topNav=m.prev.concat(m.next).filter(x=>x.b<=50),topCnt=m.cnt.filter(x=>x.b<=50);
      L.say(topNav.length===0&&topCnt.length===0&&m.title.length===1,'TC-PZ9c '+tag+' the top row is the one header: '+topNav.length+' puzzle arrows and '+topCnt.length+' counts in it, and the title "Puzzles" '+(m.title.length===1?'there':'missing'),{topNav,topCnt,title:m.title});
      if(pv&&nx){const both=[pv,nx];
        if(S>=1.5){const wordy=both.filter(x=>x.words.length>0),small=both.filter(x=>!x.ink||x.ink.h<15);
          L.say(wordy.length===0&&small.length===0,'TC-PZ9d '+tag+' the arrows are icons alone: '+wordy.length+' carry a word ('+wordy.map(x=>x.words.map(w=>w.txt).join('/')).join(', ')+'), triangles '+both.map(x=>x.ink&&(x.ink.w+'x'+x.ink.h)).join(' and ')+' of polygon ink (at least 15 tall)',both);}
        else{const cut=both.filter(x=>x.words.some(w=>!w.whole));
          L.say(cut.length===0,'TC-PZ9d '+tag+' a word shown in Previous or Next is whole: '+both.map(x=>x.words.length?x.words.map(w=>w.txt+(w.whole?'':' (cut)')).join('/'):'(icon)').join(', '),both);}}
      else L.say(false,'TC-PZ9d '+tag+' the arrows are icons alone (or their words whole): the row under the buttons was not found, so nothing could be read',{prev:m.prev,next:m.next});
      L.say(!!c&&c.whole,'TC-PZ9e '+tag+' the count "'+(c&&c.txt)+'" is whole in its box ('+(c&&c.w)+' wide)',c);
      L.say(!!m.board&&Math.abs(m.board.w-m.vw)<=0.6&&m.root[0]<=m.root[1],'TC-PZ9f '+tag+' the board is '+(m.board&&m.board.w)+' of '+m.vw+' wide and #root holds its content ('+m.root[0]+' of '+m.root[1]+')',{board:m.board,root:m.root});
      if(st==='train')base=m.board;
      else L.say(!!m.board&&!!base&&Math.abs(m.board.t-base.t)<=0.5&&Math.abs(m.board.w-base.w)<=0.5&&rowOk,'TC-PZ9g '+tag+' the solve keeps the board ('+(m.board&&(m.board.t+' / '+m.board.w))+', fresh '+(base&&(base.t+' / '+base.w))+') and the row under the buttons',{board:m.board,base});
      L.say(b.errs.length===0,'TC-PZ9h '+tag+' zero app errors',b.errs.slice(0,3));
      await b.close();}}
});
