'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where move text with piece icons runs out of room first.
// gates/regress/295-moves-print-piece-icons-and-copy-keeps-letters.js - MOVES SHOWN ON SCREEN PRINT A PIECE ICON IN PLACE OF THE LETTER; TEXT
// MEANT TO BE COPIED OUT KEEPS THE LETTERS AND STILL READS AS A GAME. TC-R536a..f.
//
// WHY [#554 item 84; jobs/moves-print-with-piece-icons-in-place-of-the-letters-2026-12-01; his q2, card 101, pick A (docs/run-answers
// orchestrator-B15-DESK-ANSWERS-Q2-TO-Q10-2026-12-01): "icons wherever a move is shown on screen, but any text meant to be copied out (a PGN
// copied and pasted into chess.com, exports, the clipboard) keeps the letters"]. Mock-up: claude/agents/shots/554-q84-piece-icons-*.png.
// THE ENGINE BRANCH: every launch passes ct_pool; the pooled Stockfish path runs. Nothing asserted here depends on the engine's numbers.
// HOW A MOVE IS READ - BY WHAT IS PAINTED, NOT BY A HOOK THIS BUILD ADDS: for each sampled place, every move with a piece letter in the place's
// text (innerText, e.g. 'Nf3') is a SAN token; for each such token the gate asks the page whether that LETTER is painted (a Range over the
// letter's own character: a painted letter is wider than 2px) and whether a piece picture is painted just before the square (an element whose
// computed background-image or src is a data: image, inside the token's box, at least 8px wide). A letter painted = the old look; an icon
// painted and the letter at zero width = the new one.
// WHAT IT ASSERTS, at kunal761 and se, Classic and Playful (Pro):
//  a  Game review of the Opera Game at ply 10: the move strip's piece moves - DENOMINATOR at least 5 found by their text, its own line; each
//     paints its icon and not its letter;
//  b  the move line over the explanation ('5... dxe5' at ply 10 has no piece; at ply 12 '6... Nf6') paints the icon;
//  c  the puzzle message after Re8+ ('✓ Re8+: good! Now finish it.') paints the rook icon, not the R;
//  d  the Play move list of a four-ply game vs the computer paints the knight icons;
//  e  the lesson's move line (the Italian demo at move 4) paints the icons;
//  f  COPY KEEPS THE LETTERS: Play's More > Copy moves writes text with the letters (Nf3) and no picture, and that text pasted into Review's
//     box is read as a game (the review of it runs to its summary) - kunal761, Classic only (the copy is skin-free);
//  and zero app errors.
// CONTROL-RECORD: 8048dc15 2026-12-01 total=47 red=20 scope=trial:03a8d1ec6464 how=#554 item 84: THE TREE BEFORE THE CHANGE (8048dc15, every move printed with its letter), CT_SRC its chess.jsx - every 'paints its icon and not its letter' line red (a to e, both phones, both skins: the letters painted, no picture); green: the denominators, TC-R536f's two copy lines (the copy was letters before and stays letters - the pairs' break where the copy takes the icons is its control) and zero errors. The fix 47/0 (trial 58615759b9f1)
// CONTROL-RECORD: d76455f2 2026-12-03 total=43 red=4 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - TC-R536b DENOMINATOR red at kunal761 and se, both skins (0 piece moves in the move line); the re-key 47/0 on 47c224e35e5c
// SELECTOR-OPENED: lesson-moves-line reading=presence B6 batch 17: TC-R536e's denominator needs piece moves found by their text inside this hook
const L=require('../lib');const fs=require('fs'),path=require('path');
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */
const R=require('../drive/review'),Z=require('../drive/puzzles'),P=require('../drive/play'),D=require('../drive/lesson');
const SRC=fs.readFileSync(process.env.CT_SRC||path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=SRC.indexOf('const SKINS=[');const keys=[...SRC.slice(a,SRC.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);return keys.indexOf(key);};
const SKINS={classic:{store:{ct_pool:'1',ct_skin:String(skinIdx('classic'))},pro:false},playful:{store:{ct_pool:'1',ct_skin:String(skinIdx('playful'))},pro:true}};
// the tokens of a place: every SAN piece move in its text; per token, is the letter painted, is a picture painted
const probe=(b,sel)=>b.page.evaluate((sel)=>{const root=document.querySelector(sel);if(!root||!(root.getBoundingClientRect().width>0))return null;
  const RE=/(^|[^A-Za-z0-9])([KQRBN])([a-h]?[1-8]?x?[a-h][1-8])/g;
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];let n;while((n=walk.nextNode()))nodes.push(n);
  // the page text as a sequence of characters with the text node and offset of each
  const chars=[];for(const t of nodes)for(let i=0;i<t.data.length;i++)chars.push([t,i]);const txt=chars.map(([t,i])=>t.data[i]).join('');
  const pics=[...root.querySelectorAll('*')].filter(e=>{const cs=getComputedStyle(e);const bg=cs.backgroundImage||'';const r=e.getBoundingClientRect();return r.width>=8&&r.height>=8&&(/url\("?data:image/.test(bg)||(e.tagName==='IMG'&&/^data:image/.test(e.getAttribute('src')||'')));}).map(e=>e.getBoundingClientRect());
  const out=[];let m;while((m=RE.exec(txt))){const at=m.index+m[1].length;const [t,i]=chars[at];const rg=document.createRange();rg.setStart(t,i);rg.setEnd(t,i+1);const lr=rg.getBoundingClientRect();
    const [t2,i2]=chars[at+1];const r2=document.createRange();r2.setStart(t2,i2);r2.setEnd(t2,i2+1);const sq=r2.getBoundingClientRect();
    if(!(sq.width>0))continue;   // a token off screen or not painted at all is not sampled
    const pic=pics.find(p=>p.right<=sq.left+1.5&&p.right>=sq.left-6&&p.bottom>sq.top&&p.top<sq.bottom);
    out.push({san:m[2]+m[3],letterW:Math.round(lr.width*10)/10,pic:!!pic});}
  return out;},sel);
const verdict=(xs)=>({n:xs?xs.length:0,icons:xs?xs.filter(x=>x.pic&&x.letterW<=2).length:0,letters:xs?xs.filter(x=>x.letterW>2).map(x=>x.san):[]});
L.run(async()=>{
  for(const geo of ['kunal761','se'])for(const skin of ['classic','playful']){const T=geo+' '+skin+': ';const K=SKINS[skin];
    const b=await L.launch(L.geoOpts({geo,name:'295-'+geo+'-'+skin,store:K.store,pro:K.pro}));await b.open();
    const place=async(id,enter,sel,min,what)=>{let xs=null;try{await enter();await b.settle(1200);xs=await probe(b,sel);}catch(e){L.note(T+id+': '+String(e).slice(0,140));}
      const v=verdict(xs);
      L.say(v.n>=min,T+id+' DENOMINATOR '+what+': '+v.n+' piece move(s) found by their text (at least '+min+')',xs);
      if(v.n>=min)L.say(v.icons===v.n&&v.letters.length===0,T+id+' '+what+': every piece move paints its icon and not its letter ('+v.icons+' of '+v.n+' icons; letters painted: '+(v.letters.join(' ')||'none')+')',xs);};
    await place('TC-R536a',()=>R.states['moves-ply10'](b),'[data-mstrip]',5,'the Review move strip');
    /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19); the sheet is opened at 6... Nf6, and its DENOMINATOR line is red if the move line is not found */
    await place('TC-R536b',async()=>{await R.states['moves-ply10'](b);await R.goPly(b,12);await gsOpen(R,b);},'[data-ct="rev-move-line"]',1,'the Review move line at 6... Nf6');
    await place('TC-R536c',()=>Z.states['train-step1'](b),'[data-ct="pz-msg"]',1,'the puzzle message after Re8+, in the white bubble');   /* RE-KEYED batch 18 LY26 (his picture H): the message left pz-top for the bubble over the card */
    await place('TC-R536d',()=>P.states['cpu-4ply'](b),'[data-ct="moves-panel"]',1,'the Play move list');
    await place('TC-R536e',()=>D.states['demo-m4'](b),'[data-ct="lesson-moves-line"]',1,'the lesson move line');
    if(geo==='kunal761'&&skin==='classic'){
      // f: the copy keeps the letters - the clipboard is recorded, then the text is pasted into Review
      let copied=null,parsed=null;
      try{await b.page.evaluate(()=>{window.__g295clip=[];const c=navigator.clipboard;if(c){const w=c.writeText.bind(c);c.writeText=(t)=>{window.__g295clip.push(String(t));return w(t).catch(()=>{});};}});
        await P.states['cpu-4ply'](b);await b.page.evaluate(()=>{window.__g295clip=window.__g295clip||[];const c=navigator.clipboard;if(c&&!c.__g295){const w=c.writeText.bind(c);c.writeText=(t)=>{window.__g295clip.push(String(t));return w(t).catch(()=>{});};c.__g295=1;}});
        await b.tapText(/^More$/,{wait:600});await b.page.locator('[data-ct="moves-copy"]').click();await b.settle(500);
        copied=await b.page.evaluate(()=>(window.__g295clip||[]).slice(-1)[0]||null);}catch(e){L.note(T+'copy: '+String(e).slice(0,140));}
      L.say(!!copied&&/\bNf3\b/.test(copied)&&/\b1\.\s*e4\b/.test(copied)&&!/data:image|<img|<span/.test(copied),T+'TC-R536f Copy moves writes the moves with their letters and no picture: '+JSON.stringify((copied||'').slice(-80)),copied);
      if(copied){try{await b.page.mouse.click(4,4);await b.settle(300);await b.home();await b.tile('Review');await b.settle(600);if(!(await b.page.locator('textarea').first().isVisible().catch(()=>false)))await b.tapText(/^Paste a game$/i,{wait:500});await b.page.locator('textarea').first().fill(copied);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:1200});
        await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});parsed=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.plies?r.plies.map(p=>p.san).join(' '):null;});}catch(e){L.note(T+'paste: '+String(e).slice(0,140));}}
      L.say(!!parsed&&/^e4 \S+ Nf3 \S+$/.test(parsed),T+'TC-R536f the copied text pasted into Review is read as the same four moves ('+parsed+')',parsed);
    }
    L.say(b.errs.length===0,T+'TC-R536 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
},'295-moves-print-piece-icons-and-copy-keeps-letters');
