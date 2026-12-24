'use strict';
// GEOMETRY [batch 18 B10, RV55]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) and it sideways (w812h375), and the narrowest named phone (se,
// 320x568), where the move screen has no title row and the note ends the bottom player's line of captured pieces. A small phone sideways (w667h375),
// where the note takes the title's box on two lines, runs the half-read game only. The game list's route runs at kunal761 only.
// INPUT SPACE: the audit's own two pasted games - a 25-move game whose sixth Black move is typed b4 for b5, and the same game as it was played - at se
// a half-read game in which White has taken twelve pieces (the note shares their line), and (in node) a wrong White move, a set-up game, two games pasted at once, words after a mate, a move too long to quote. NEVER VISITS: a game in
// progress, the server review, a deeper pass while it runs (its own line takes the title's second line until it ends).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; no assertion reads an engine number.
// gates/regress/446-a-half-read-game-says-so.js - A GAME READ ONLY PART OF THE WAY SAYS SO. TC-RV55-a..j.
//
// WHY [batch 18 RV55; jobs/a-half-read-game-says-so-2026-12-23, his pick in chat between 9:58am and 10:14am ET Wed 23 Dec 2026, from the app audit's
// finding A3-03]: a pasted game with one mistyped move was reviewed up to that move and shown as if it were whole: accuracy, grades, "1-0", and a
// "White won" card on the last move read. The app had a sentence for it and set it under the paste box just as it left that screen. MEASURED on the tree
// before (7e437603, bundle 192a0a09813a): 11 of the game's 50 half-moves reviewed and no word of it anywhere.
//  TC-RV55-a the summary says "Couldn't read past move 6." with the move as it was typed, whole on the first screen, above both accuracies;
//  TC-RV55-b the result of a game cut short is not shown: no 1-0 beside the names;
//  TC-RV55-c the move screen keeps a small note, "Not read past move 6", at the start, in the middle and at the last move read: its words whole and cut by
//            no box around them, at least 12 points, clear of the buttons beside it - and (se) beside twelve captured pieces, none of them cut either;
//  TC-RV55-d at the last move read there is no "White won" card over the board;
//  TC-RV55-e PRECONDITION and the other half: the same game as played, in the same launch, has neither the line nor the note, shows 1-0, and its last
//            move does carry the "White won" card (so the readers above can see what they say is gone);
//  TC-RV55-f the board has the same size and place with the note and without it, at the same move;
//  TC-RV55-g zero app errors;
//  TC-RV55-h (kunal761) the same for a stored account game opened from Your games: the line, and nothing on the summary says he won it;
//  TC-RV55-i (node) where the reading stopped, and its words, over eight texts; (j) of them a whole game never has the line: as played, two games
//            pasted at once, words after a mate.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=36 red=4 scope=trial:97c5ff79abcd how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-half-read-game-says-so-2026-12-23.json, break no-line-on-the-summary: the summary of a half-read game says nothing: it reads as a whole game's review, which is the defect he picked - red: TC-RV55-a; the real code (bundle def1b27f34ab) 36 of 36 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=36 red=8 scope=trial:d1125c9886ef how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-half-read-game-says-so-2026-12-23.json, break note-gone-after-a-step: the move screen's note is there at the start and gone as soon as he steps to a move, in all three of its places - red: TC-RV55-c; the real code (bundle def1b27f34ab) 36 of 36 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=36 red=6 scope=trial:7f59f41b5110 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-half-read-game-says-so-2026-12-23.json, break the-result-is-back: the half-read game shows its result again: 1-0 beside the names, and the 'White won' card over the board at the last move read - red: TC-RV55-b, TC-RV55-d; the real code (bundle def1b27f34ab) 36 of 36 in the same run
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');
const HD='[Event "Typo"]\n[White "Anna"]\n[Black "Boris"]\n[Result "1-0"]\n\n';
const PLAYED=HD+'1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. Nbd2 Bb7 12. Bc2 Re8 13. Nf1 Bf8 14. Ng3 g6 15. a4 c5 16. d5 c4 17. Bg5 h6 18. Be3 Nc5 19. Qd2 h5 20. Bg5 Be7 21. Ra3 Rb8 22. axb5 axb5 23. Rea1 Bc8 24. R1a2 Nfd7 25. Bh6 Bf8 1-0';   // the audit's a3-03-as-played
const TYPO=PLAYED.replace('6. Re1 b5','6. Re1 b4');   // the audit's a3-03-typo
const LINE='Couldn\u2019t read past move 6. Black\u2019s \u201cb4\u201d can\u2019t be played there. Only the moves before it are reviewed.',NOTE='Not read past move 6';
// a legal game in which White has taken twelve pieces, then a move nobody can play
const LATE='[White "Anna Keller"]\n[Black "Ben Ortiz"]\n[Result "1-0"]\n[WhiteElo "1512"]\n[BlackElo "1498"]\n\n1. f3 Nh6 2. a4 Rg8 3. c4 Nf5 4. a5 Nh4 5. b3 Nxf3+ 6. Nxf3 c5 7. h3 b5 8. axb6 g6 9. bxa7 d6 10. axb8=Q Qa5 11. Rxa5 Ra7 12. Rxa7 g5 13. Rxe7+ Kxe7 14. Nxg5 d5 15. Nxh7 Bh6 16. cxd5 Rg6 17. Qxc8 Bf4 18. Qxc5+ Kd7 19. Qxh9 1-0';
const readText=(p)=>{const st=E.pgnStart(p),s=E.parsePGN(p),r=E.loadSANs(s,st.game);const c=E.pgnCut.length>2?E.pgnCut(r,s,st.plyBase||0):E.pgnCut(r,st.plyBase||0);return {n:r.plies.length,cut:c,txt:c?E.cutHead(c)+' '+E.cutWhy(c):null};};
const good=(m,t)=>!!m&&m.note===(t||NOTE)&&m.noteWhole&&m.noteCut.length===0&&m.noteFs>=12&&m.hit.length===0&&m.noteInk.l>=-.5&&m.noteInk.r<=m.vw+.5&&m.noteInk.t>=-.5&&m.noteInk.b<=m.vh+.5;
const see=(b)=>b.page.evaluate(()=>{
  const box=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};const q=(s)=>document.querySelector(s);
  const ink=(e)=>{if(!e)return null;const g=document.createRange();g.selectNodeContents(e);return box(g);};const shown=(e)=>{if(!e)return false;const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&c.opacity!=='0';};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const card=g?[...g.querySelectorAll('div')].find(d=>/^(White won|Black won|Draw)/.test((d.innerText||'').trim())&&d.children.length===2):null;
  const cut=q('[data-ct="rev-cut"]'),note=q('[data-ct="rev-cut-note"]'),ni=ink(note);const T=(e)=>(e?(e.innerText||''):'').replace(/\s+/g,' ').trim();
  // what the note must stay clear of: every button on the screen whose box meets the note's own ink
  const hit=ni?[...document.querySelectorAll('button')].filter(shown).filter(x=>{const r=x.getBoundingClientRect();return r.left<ni.r-.5&&r.right>ni.l+.5&&r.top<ni.b-.5&&r.bottom>ni.t+.5;}).map(x=>x.getAttribute('data-ct')||x.getAttribute('aria-label')):[];
  // and no box around it that hides what runs past its edge may cut it (a box's own scrollWidth cannot say so when a sibling takes the room)
  const cutBy=(e,i)=>{const o=[];for(let p=e&&e.parentElement;p&&i;p=p.parentElement){const c=getComputedStyle(p);if(c.overflowX==='visible'&&c.overflowY==='visible')continue;const r=p.getBoundingClientRect();if(i.l<r.left-.5||i.r>r.right+.5||i.t<r.top-1.5||i.b>r.bottom+1.5)o.push((p.getAttribute('data-ct')||p.tagName)+' '+[r.left,r.top,r.right,r.bottom].map(Math.round));}return o;};
  const pcs=[...document.querySelectorAll('[data-ct="pbar-takenpc-w"]>span')],row=q('[data-ct="pbar-takenpc-w"]');const rr=row&&row.getBoundingClientRect();
  const pieces=row?{n:pcs.length,cut:pcs.filter(x=>x.getBoundingClientRect().right>rr.right+.5).length}:null;
  const sum=q('[data-ct="rev-summary"]');const sc=sum?sum.querySelector('.scroll'):null;const acc=['w','b'].map(k=>box(q('[data-ct="rev-acc-'+k+'"]')));
  return {onSum:!!sum,cut:shown(cut)?T(cut):null,cutBox:box(cut),cutWhole:!!cut&&cut.scrollWidth<=cut.clientWidth+1&&cut.scrollHeight<=cut.clientHeight+1,view:sc?box(sc):null,acc,players:T(q('[data-ct="sum-players"]')),sumText:sum?T(sum):'',
    note:shown(note)?T(note):null,noteInk:ni,noteBox:box(note),noteFs:note?parseFloat(getComputedStyle(note).fontSize):0,noteWhole:!!note&&note.scrollWidth<=note.clientWidth+1,noteCut:cutBy(note,ni),pieces,hit,vw:innerWidth,vh:innerHeight,
    board:g?[g.getBoundingClientRect().left,g.getBoundingClientRect().top,g.getBoundingClientRect().width].map(x=>Math.round(x*100)/100):null,card:card?T(card):null,plies:window.__ctReview?window.__ctReview.plies.length:null};});
L.run(async()=>{const ONLY=process.env.CT_G446_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G446_ONLY=node,kunal761,se,w812h375,w667h375,list runs some blocks (controls; never the graded run)
  // -- node: where the reading stopped, and its words --
  if(on('node')){
    const SET='[SetUp "1"]\n[FEN "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4"]\n\n4. Ng5 d5 5. exd5 Nxe5 6. d4 *';
    const C=[['a wrong Black move',TYPO,11,LINE],['a wrong White move',TYPO.replace('Re1 b4','Rxe5 b5'),10,'Couldn\u2019t read past move 6. White\u2019s \u201cRxe5\u201d can\u2019t be played there. Only the moves before it are reviewed.'],
      ['a set-up game, numbered from its own start',SET,3,'Couldn\u2019t read past move 5. Black\u2019s \u201cNxe5\u201d can\u2019t be played there. Only the moves before it are reviewed.'],
      ['a move too long to quote','1. e4 e5 2. Nf3xe5xd4xb5 Nc6',2,null]];
    for(const [nm,p,n,want] of C){const r=readText(p);const ok=r.n===n&&!!r.cut&&(want?r.txt===want:/^Couldn\u2019t read past move 2\. /.test(r.txt)&&!/Nf3xe5/.test(r.txt));L.say(ok,'node: TC-RV55-i '+nm+': '+n+' half-moves read, "'+r.txt+'"',r);}
    const TWO=PLAYED+'\n\n'+HD.replace('Anna','Zoe')+'1. d4 d5 2. c4 e6 0-1',MATE='1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# what a game, eh';
    for(const [nm,p,n] of [['the game as it was played',PLAYED,50],['two games pasted at once: the first, whole',TWO,50],['words after a mate',MATE,7],['a game with no result',PLAYED.replace(/ 1-0$/,''),50]]){const r=readText(p);L.say(r.n===n&&r.cut===null,'node: TC-RV55-j a whole game has no line: '+nm+' ('+r.n+' half-moves, '+(r.txt||'no line')+')',r);}
  }
  // -- the two games pasted, one after the other, at each size --
  for(const geo of ['kunal761','se','w812h375']){if(!on(geo))continue;const T=geo+': TC-RV55';R.shareAnalysis(true);
    const b=await L.launch({geo,name:'g446-'+geo,store:{ct_pool:'3'}});await b.open();let s=null,m0=null,m5=null,mz=null;
    try{await R.importPgn(b,TYPO);s=await see(b);await b.shot('446-'+geo+'-summary');await R.startReview(b);m0=await see(b);await R.goPly(b,5);m5=await see(b);await b.shot('446-'+geo+'-move');await R.goPly(b,999);await b.settle(700);mz=await see(b);await b.shot('446-'+geo+'-last');}
    catch(e){L.note(T+' half: '+String(e).slice(0,200));}
    const inView=(x,v)=>!!x&&!!v&&x.t>=v.t-.5&&x.b<=v.b+.5&&x.l>=-.5;
    L.say(!!s&&s.plies===11&&s.cut===LINE&&s.cutWhole&&inView(s.cutBox,s.view)&&s.acc.every(a=>a&&a.t>=s.cutBox.b-.5),T+'-a the summary says "'+(s&&s.cut)+'", whole on the first screen (its foot at '+(s&&s.cutBox&&Math.round(s.cutBox.b))+'), above both accuracies ('+(s&&s.acc.map(a=>a&&Math.round(a.t)))+'); '+(s&&s.plies)+' half-moves reviewed',s&&{cutBox:s.cutBox,acc:s.acc,view:s.view});
    L.say(!!s&&/Anna vs Boris/.test(s.players)&&!/1-0/.test(s.players)&&!/White won|1-0/.test(s.sumText),T+'-b the result is not shown for it ("'+(s&&s.players)+'")',s&&s.players);
    for(const [w,m] of [['the start',m0],['a middle move',m5],['the last move read',mz]])L.say(good(m),T+'-c at '+w+' the move screen keeps the note "'+(m&&m.note)+'": whole, '+(m&&m.noteFs)+' points, clear of the buttons',m&&{note:m.note,ink:m.noteInk,box:m.noteBox,cutBy:m.noteCut,hit:m.hit});
    L.say(!!mz&&mz.plies===11&&!mz.card,T+'-d at the last move read there is no result card over the board ('+(mz&&mz.card)+')',mz&&mz.card);
    let w=null,w5=null,wz=null;try{await R.importPgn(b,PLAYED,240000);w=await see(b);await R.startReview(b);await R.goPly(b,5);w5=await see(b);await R.goPly(b,999);for(let i=0;i<12;i++){wz=await see(b);if(wz.card)break;await b.settle(250);}}catch(e){L.note(T+' whole: '+String(e).slice(0,200));}
    L.say(!!w&&w.plies===50&&w.cut===null&&/1-0/.test(w.players)&&!!w5&&w5.note===null&&!!wz&&wz.note===null,T+'-e the same game as played has neither the line nor the note, and shows its result ("'+(w&&w.players)+'", '+(w&&w.plies)+' half-moves)',{cut:w&&w.cut,note5:w5&&w5.note,notez:wz&&wz.note,players:w&&w.players});
    L.say(!!wz&&/^White won/.test(wz.card||''),T+'-e PRECONDITION and its last move does carry the result card ("'+(wz&&wz.card)+'"), so the reader of it sees one',wz&&wz.card);
    L.say(!!m5&&!!w5&&!!m5.board&&!!w5.board&&m5.board.every((x,i)=>Math.abs(x-w5.board[i])<=.5),T+'-f the board is the same size and in the same place with the note and without it ('+(m5&&m5.board)+' and '+(w5&&w5.board)+')',{note:m5&&m5.board,whole:w5&&w5.board});
    if(geo==='se'){let l=null;try{await R.importPgn(b,LATE,240000);await R.startReview(b);await R.goPly(b,999);await b.settle(700);l=await see(b);await b.shot('446-se-pieces');}catch(e){L.note(T+' late: '+String(e).slice(0,200));}
      L.say(good(l,'Not read past move 19')&&!!l.pieces&&l.pieces.n===12&&l.pieces.cut===0,T+'-c beside twelve captured pieces the note is whole ("'+(l&&l.note)+'") and none of them is cut ('+(l&&l.pieces&&(l.pieces.n+' pieces, '+l.pieces.cut+' cut'))+')',l&&{note:l.note,ink:l.noteInk,box:l.noteBox,cutBy:l.noteCut,hit:l.hit,pieces:l.pieces});}
    L.say(b.errs.length===0,T+'-g zero app errors',b.errs.slice(0,3));await b.close();}
  // -- a small phone sideways: the title's box is 100 wide, so the note takes it, on two lines --
  if(on('w667h375')){const T='w667h375: TC-RV55';const b=await L.launch({geo:'w667h375',name:'g446-w667h375',store:{ct_pool:'3'}});await b.open();let s=null,m0=null,mz=null;
    try{await R.importPgn(b,TYPO);s=await see(b);await R.startReview(b);m0=await see(b);await b.shot('446-w667h375-move');await R.goPly(b,999);await b.settle(700);mz=await see(b);}catch(e){L.note(T+' half: '+String(e).slice(0,200));}
    L.say(!!s&&s.cut===LINE&&s.cutWhole,T+'-a the summary says "'+(s&&s.cut)+'", whole',s&&{cutBox:s.cutBox,view:s.view});
    for(const [w,m] of [['the start',m0],['the last move read',mz]])L.say(good(m),T+'-c at '+w+' the move screen keeps the note "'+(m&&m.note)+'": whole, '+(m&&m.noteFs)+' points, clear of the buttons',m&&{note:m.note,ink:m.noteInk,box:m.noteBox,cutBy:m.noteCut,hit:m.hit});
    L.say(b.errs.length===0,T+'-g zero app errors',b.errs.slice(0,3));await b.close();}
  // -- a stored account game, opened from Your games --
  if(on('list')){const T='kunal761 list: TC-RV55';const g={src:'cc',acct:'anna',pgn:TYPO,white:'Anna',black:'Boris',wr:'win',tc:'blitz',date:Date.UTC(2026,11,20,12)};
    const b=await L.launch({geo:'kunal761',name:'g446-list',store:{ct_pool:'3',ct_acctask_swept:'1',ct_acctasked:{'cc:anna':1},ct_accts:['cc:anna'],ct_acctgames:{'cc:anna':[g]}}});await b.open();let s=null;
    try{await b.tile('Review');await b.settle(900);await b.page.locator('[data-ct="game-row"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(900);s=await see(b);}catch(e){L.note(T+' '+String(e).slice(0,200));}
    L.say(!!s&&s.cut===LINE&&s.plies===11&&!/1-0/.test(s.players)&&!/[Yy]ou won|[Aa] deserved win|converted without slipping/.test(s.sumText),T+'-h a stored account game opened from the list says it too, and nothing there says he won it ("'+(s&&s.cut)+'", "'+(s&&s.players)+'")',s&&{cut:s.cut,players:s.players,text:s.sumText.slice(0,400)});
    L.say(b.errs.length===0,T+'-g zero app errors',b.errs.slice(0,3));await b.close();}
},'446');
