'use strict';
// GEOMETRY [LS27, batch 18 B11]: what is read is which lesson is on, whose move it is and whether a move is taken, which the screen size does not change, so his phone (kunal761, 375x761 with
// insets, R19) is the one size; the plan's own reach at three sizes is gate 248's. THE ENGINE BRANCH, STATED: no launch names ct_pool; no line here reads an engine number.
// gates/regress/525-the-coachs-run-button-starts-the-lesson-it-names.js - RUN IN THE COACH'S MASTERY PLAN STARTS THE LESSON IT NAMES. TC-LS27-01..08, TC-LS33-02, TC-LS33-03.
//
// WHY [LS27, batch 18; jobs/the-coachs-run-button-starts-the-lesson-it-names-2026-12-23; found by the lessons reader of the final read, 23 Dec 2026, live until then]: Home, the coach line,
// Mastery plan, Run. On a Black opening (the Caro-Kann Defense; 79 of the 145 lessons the plan can hold) practice opened on the start position, White's first move never came and no move was
// taken; Try again cured it. On a lesson whose main line is learned and that has other lines (25 of them) it threw and played the main line's walkthrough. coachRun opens the lesson and
// starts it in one step, and startPractice and pickVariation read the lesson from a ref that followed only at the next drawing. Writing this gate found a third fault of the same button: it did
// not go to the lessons, so from a game in progress the lesson was not on the screen, and its start position took the place of the game's.
//
// THE LINES (each from a fresh start, by the buttons a player taps: Home's coach line, the Mastery plan row, Run)
//  TC-LS27-01  THE CARO-KANN DEFENSE: practice, 1.e4 on the board, Black's move asked for; the whole line is taken and answered to Complete!, and the day is kept.
//  TC-LS27-02  THE ITALIAN GAME WITH ITS MAIN LINE LEARNED: practice of its next line, the Giuoco Pianissimo, named in the title; played to Complete!, and that line's day is kept.
//  TC-LS27-03  THE ITALIAN GAME, nothing learned: practice of the main line, as it was.
//  TC-LS27-04  FROM A GAME IN PROGRESS (Pass and Play, three moves): the lesson is on the screen in practice; and Home still has the game, with its three moves.
//              ON TWO HOMES [#557, B11, 24 Dec 2026]. This line was red on the merged tree c3d44714 ("no button that reads (the cap) .* open"); until then it had only run in
//              the no-browser tool, which lays nothing out. With the game's row a NEW player's Home is full at 375x761 and since PL10 the coach line gives the row its place,
//              so his plan could not be opened at all while the game was kept. Kunal's pick A on question 306 (24 Dec 2026): there, and only there, a Coach button stands
//              in the bottom row beside Look and feel, and the new player's line takes that road. A RETURNING player's Home (ct_demodone, he has watched a lesson to its
//              end, as gate 450's) has room for both, and his line takes the coach line as every other line here does. Each Home is first read for the door it shows (a
//              DENOMINATOR line of its own), so a Home that changes its mind is a red line and not another road taken.
//  TC-LS27-05  KING & ROOK MATE, from its "What goes wrong" to Now I'll try it: the lesson's own line is practised, and its right moves read its own notes ("Rd6+?? checks, but ..." was read at 2.Rf6).
//  TC-LS27-06  THE ITALIAN GAME, left in its Two Knights line, then Run: the main line is practised, and each right move reads the main line's own note ("White lunges at f7" was read at 4.c3).
//              Both [#557, B11, from B9's reading of the merges, 23 Dec 2026]: startPractice took the line and its name, and the notes stayed those of the line shown last.
//  TC-LS27-07  THE TWO ROWS UNDER THE PLAN [#557, B42, 24 Dec 2026; the last read's lessons-1, live too]: "Continue where you left off" and "Coach's pick" open the lesson they name from wherever he was:
//              Puzzles, Review, a game against the computer, one from a set-up position that has not begun, an online game. They opened it and stayed where he was: he saw Puzzles or Review again,
//              and with a game in progress the lesson's pieces stood on the game's board. There his clock ran on, the computer moved on the lesson's board (and its move was kept as his set-up
//              game, whose own position was gone), and d2 to d4 tried on it went to his online opponent as his move. Each row by its words, the lesson's title read against the row's; and each
//              game afterwards as it was: its squares, moves, way round and clock, and what is kept of it.
//  TC-LS27-08  A MOVE MADE ON ANOTHER BOARD NEVER GOES TO HIS ONLINE OPPONENT, whatever brought that board up (a stand-in for the server: its record is changed under the same number of moves, so the
//              board in front of him is not the game's): the move is not sent, the game's own board comes back, and his move on that is sent; a move he set ahead on the other board is dropped too.
//  TC-LS33-02  A NOTE AFTER A COLON KEEPS THE CAPITAL OF A MOVE AND OF A NAME [LS33, #557, B11, from B9's reading]: the Scotch Gambit's Two-pawn punch in practice reads "Bc4, correct: Scotch Gambit, eyeing f7."
//              and "Bxf7+, correct: Bxf7+! Not the slow Nxc3" ("bxf7+" was a pawn's move), a plain word goes on small ("Bc5, correct: ..." is Black's; "Qxc5+"), and after three misses "The book move is Bxf7+: Bxf7+! ...".
//  TC-LS33-03  THE SAME OVER THE WHOLE LIBRARY, in Node, with the words practice itself builds (taken out of chess.jsx): every note of a learner's move. A move is one that a note's first word spells; a name is a word
//              of a lesson's or a side line's name that no text of the library writes small, and Black and White. No note gets a second closing mark.
//
// EVERY OTHER CALLER THAT OPENS A LESSON, read on 23 Dec 2026: the list's rows, Continue, Next and Previous, the lesson picker, the related chips, the review summary's chip and the finish
// card's Next lesson open it and start nothing; the kept place starts it inside selectOpening, from the lesson itself; the gallery's steps start practice 300 ms later. Only coachRun did both
// in one step. The ref is set where the lesson is opened, so a later caller cannot meet it again.
// THAT READING ASKED WHO STARTS A LESSON, NOT WHO GOES TO IT [R18, B42, 24 Dec 2026]: the coach's own Continue and Coach's pick did not. All callers read again for that: these two were the only ones,
// and going there stands in selectOpening itself now, so no caller can leave it out.
// CONTROL-RECORD: c33d8904 2026-12-24 total=4 red=1 scope=env:CT_G525_ONLY=library how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/a-lessons-finish-plays-in-the-clear-and-a-note-keeps-its-capital-2026-12-23--words.json, break a-note-loses-its-capital: the tree before: every first letter goes small, a move's and a name's too - red: TC-LS33-03; the code as it stands 4 of 4 in the same scope
const L=require('../lib');const D=require('../drive/lesson');const H=require('../drive/home');const K=require('../drive/kept');const {standIn}=require('../drive/stand-in-account');
const fs=require('fs'),path=require('path');const E=require('../engine-extract');
const ONLY=(process.env.CT_G525_ONLY||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const LIB=(()=>{const w={};new Function('window',fs.readFileSync(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'),'utf8'))(w);const C=w.CTLESSONS;return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);})();
const op=(n)=>LIB.find(o=>o.name===n);const N='375x761 ';
const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));
// a button by its words, brought on the screen as a finger would and tapped where it is
const tapWord=async(b,src,wait)=>{const at=await b.page.evaluate(async(src)=>{const re=new RegExp(src,'iu');const el=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(!el)return null;el.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,200));const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},src);if(!at)throw new Error('no button that reads '+src);await b.page.mouse.click(at.x,at.y);await b.settle(wait||900);};
// Home's two doors to the coach, by their words: the coach line, and the Coach button in the foot row, which stands where the line has given its place
const LINE='^\\u{1F393} .* open$',DOOR='^\\u{1F393}\\s*Coach$';
const run=async(b,door)=>{await tapWord(b,door||LINE,1300);await tapWord(b,'MASTERY PLAN',900);await tapWord(b,'^Practice$',900);if(await D.hasBtn(b,/^Watch the moves/))await D.tapBtn(b,/^Watch the moves/,500);await b.settle(500);};
const see=(b)=>b.page.evaluate(()=>{const q=(s)=>[...document.querySelectorAll(s)].find(e=>e.getBoundingClientRect().height>1);const t=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():'';const m=q('[data-ct="lesson-moves-line"]');return {name:t(q('[data-ct="lesson-name"]')),moves:m?(m.textContent||'').replace(/\s+/g,''):'',practice:!!q('[data-ct="lesson-try-again"]'),demo:!!q('[data-ct="lesson-try"]')};});
const days=(b,k)=>b.page.evaluate((k)=>{try{const p=JSON.parse(localStorage.getItem('ct_learnprog')||'{}')[k];return p&&p.days?p.days.length:0;}catch(e){return -1;}},k);
// his moves of a line, in order, each as two squares
const his=(o,line)=>{let g=o.fen?E.fromFEN(o.fen):E.initGame();const out=[],at=(f,r)=>'abcdefgh'[f]+(8-r);for(const s of line){const m=E.findMoveBySAN(g,s);if(g.turn===o.side)out.push([at(m.fc,m.fr),at(m.tc,m.tr)]);g=E.makeMove(g,m);}return out;};
const playOn=async(b,mv)=>{let n='';for(const [f,t] of mv){await b.move(f,t,1200);n=(await D.noteText(b))||'';if(/Complete!/.test(n))break;}return n;};
/* HM22 (batch 18, B8): the plan's button shows the moves first for a line that has never been open (Learn, gate 579's); every line here is about practice, so each lesson on his plan has been
   opened on this phone before, and its other lines have shown their first card */
const start=async(name,store)=>{const T=store.ct_coachtargets||[];if(T.length)store=Object.assign({ct_lessonplace:Object.fromEntries(T.map(n=>[n,{}])),ct_lineintro:Object.fromEntries([].concat(...T.map(n=>(op(n).vars||[]).map(v=>[n+'\u00A7'+v.name,1]))))},store);
  const b=await L.launch(L.geoOpts({geo:'kunal761',name:'ls27-'+name,store}));await b.open();await b.settle(900);await H.fresh(b,store.ct_learnprog?{ct_learnprog:JSON.stringify(store.ct_learnprog)}:null);return b;};   // fresh clears what decides Home's cards, the days learned among them, so they are handed to it again

async function black(){const o=op('Caro-Kann Defense'),T='TC-LS27-01 '+N+'the Caro-Kann Defense: ';const b=await start('black',{ct_coachtargets:[o.name]});
  try{
    await run(b);const s=await see(b),n=(await D.noteText(b))||'',k=await K.seen(b);
    L.say(s.name===o.name&&s.practice&&!s.demo,T+'Run opens it in practice',{name:s.name,practice:s.practice});
    L.say(/^1\.e4/.test(s.moves)&&/Your move \(Black\)/.test(n)&&!!k&&k.files==='hgfedcba',T+'White\'s first move is on the board, seen from Black\'s side, and Black is asked to move',{moves:s.moves,note:n.slice(0,60),files:k&&k.files});
    const end=await playOn(b,his(o,o.line));L.say(/Complete!/.test(end)&&await days(b,o.name)===1,T+'every move of his is taken and answered to Complete!, and the day is kept',{note:end.slice(0,90),days:await days(b,o.name)});
  }catch(e){arm(T,e);}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}
async function nextLine(learned){const o=op('Italian Game'),v=learned?o.vars[0]:null,T=(learned?'TC-LS27-02 '+N+'the Italian Game, its main line learned: ':'TC-LS27-03 '+N+'the Italian Game, nothing learned: ');
  const b=await start(learned?'next':'main',Object.assign({ct_coachtargets:[o.name]},learned?{ct_learnprog:{[o.name]:{learned:true,days:['2026-12-01'],bseq:1}}}:{}));
  try{
    if(learned)L.say(await days(b,o.name)===1,T+'DENOMINATOR the store has a day for its main line when Run is tapped');
    await run(b);const s=await see(b),n=(await D.noteText(b))||'';const line=learned?v.line:o.line,key=learned?o.name+'\u00A7'+v.name:o.name;
    L.say(s.name.indexOf(o.name)===0&&s.practice&&!s.demo&&/Your move \(White\)/.test(n)&&(!learned||s.name.includes(v.name)),T+(learned?'Run opens practice of its next line, and the title names it':'Run opens practice of the main line'),{name:s.name,practice:s.practice,note:n.slice(0,60)});
    const end=await playOn(b,his(o,line)),d=await days(b,key);L.say(/Complete!/.test(end)&&d===1,T+'played to Complete!, that line\'s day is kept',{note:end.slice(0,90),line:key,days:d});
  }catch(e){arm(T,e);}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}
async function fromAGame(back){const o=op('Italian Game'),T='TC-LS27-04 '+N+'from a game in progress'+(back?': ':', a new player: ');
  const b=await start(back?'game':'game-new',Object.assign({ct_coachtargets:[o.name]},back?{ct_demodone:'1'}:{}));   // back = a returning player: see the header
  try{
    await K.clockGame(b,{pp:1});for(const [f,t] of [['d2','d4'],['d7','d5'],['c2','c4']])await b.move(f,t,350);const g0=await K.seen(b);await K.goHome(b);await b.settle(400);
    const r0=await K.row(b),d=await H.coachDoor(b);
    L.say(!!r0&&(back?d.line&&!d.button:!d.line&&d.button),T+(back?'DENOMINATOR a returning player\'s Home has the game\'s row and the coach line as well, and so no Coach button':'DENOMINATOR a new player\'s Home has the game\'s row and no room for the coach line, and the Coach button stands in the bottom row'),{row:r0&&r0.say,line:d.line,button:d.button,says:d.t});
    await run(b,back?LINE:DOOR);const s=await see(b),n=(await D.noteText(b))||'';
    L.say(!!g0&&g0.n===32,T+'DENOMINATOR three moves of the game were played');L.say(s.name===o.name&&s.practice&&/Your move \(White\)/.test(n),T+'the lesson is on the screen, in practice',{name:s.name,practice:s.practice,note:n.slice(0,60)});
    if(await b.page.locator('button[aria-label="Close lesson"]').count())await b.page.locator('button[aria-label="Close lesson"]').first().click({timeout:6000});await b.settle(300);await b.home();await b.settle(400);const r=await K.row(b);if(r)await K.tapRow(b,700);const g1=await K.seen(b);
    L.say(!!r&&K.same(g0,g1),T+'Home still has the game, with its three moves',{row:r&&r.say,diff:K.diff(g0,g1)});
  }catch(e){arm(T,e);}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}

// the words that go with a line: his right moves read that line's own notes, whatever line was on the screen before
const lc=(t)=>{t=String(t||'').trim();return t?t.charAt(0).toLowerCase()+t.slice(1):'';},flat=(t)=>String(t||'').replace(/\s+/g,' ').trim();
async function words(what){const kr=what==='mate',o=op(kr?'King & Rook Mate':'Italian Game'),side=kr?o.fails[0]:(o.vars||[]).find(v=>/^Two Knights/.test(v.name)),T='TC-LS27-0'+(kr?5:6)+' '+N+(kr?'King & Rook Mate, practised after "What goes wrong": ':'the Italian Game, left in its Two Knights line, then Run: ');
  const b=await start('words-'+what,kr?{}:{ct_coachtargets:[o.name]});const got=[];
  try{
    await D.openLesson(b,kr?'Endgames':'Openings',new RegExp('^'+o.name+'$'));if(await D.hasBtn(b,/^Watch the moves/))await D.tapBtn(b,/^Watch the moves/,300);await D.pickLine(b,side.name.replace(/ \(.*/,''),{after:1500});await b.settle(1000);   /* LS37: a side line's first card is closed by its button, then its demo plays */
    const shown=flat(await D.noteText(b)),on=side.notes.some(s=>shown.includes(flat(s).slice(0,24))&&!o.notes.some(q=>flat(q).slice(0,24)===flat(s).slice(0,24)))||(await see(b)).name!==o.name;
    if(kr){await D.toEnd(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);await D.ready(b);}else{await b.page.locator('button[aria-label="Close lesson"]').first().click({timeout:6000});await b.settle(300);await b.home();await b.settle(300);await run(b);}
    const s=await see(b);L.say(on&&s.practice&&!s.demo&&s.name===o.name,T+'DENOMINATOR the other line was on the screen, and the lesson\'s own line is practised',{shown:shown.slice(0,70),title:s.name});
    const mv=his(o,o.line),mine=o.line.map((x,i)=>i).filter(i=>i%2===(o.side==='b'?1:0));
    for(let k=0;k<(kr?2:mv.length-1);k++){await b.move(mv[k][0],mv[k][1],1500);await b.settle(300);const n=flat(await D.noteText(b)),i=mine[k],own=[o.notes[i],o.notes[i+1]].some(q=>n.includes(flat(q).slice(0,40))||n.includes(lc(flat(q)).slice(0,40))),other=side.notes.filter(q=>!o.notes.includes(q)).find(q=>n.includes(flat(q).slice(0,40))||n.includes(lc(flat(q)).slice(0,40)));got.push({move:o.line[i],own,other:other||'',n:n.slice(0,110)});if(kr&&!n.includes('the king answers '+o.line[i+1]))break;}
    L.say(got.length>0&&got.every(x=>x.own&&!x.other),T+'each right move reads the words of its own line'+(got.some(x=>x.other)?' - NOT: '+got.filter(x=>x.other).map(x=>x.move+' "'+x.other.slice(0,60)+'"').join('; '):''),got);
  }catch(e){arm(T,e);}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}

// ── the two rows under the plan, from wherever he is; and a move made on another board (TC-LS27-07, TC-LS27-08) ──
// his online game, by a stand-in: __vc.push is what the server sends next, __vc.sent what the app sent (gate 547's)
const STUB=(o)=>{const me={uid:'u-me',name:'Me'},them={uid:'u-them',name:'Sam Rivers'};const doc={id:'g1',code:'ABCDE',status:'active',moves:[],chat:[],tc:{kind:'corr',days:3,label:'3 days'},moveAt:Date.now(),w:me,b:them};
  const watch=[];const V=window.__vc={doc,sent:[],push(d){Object.assign(doc,d);const s=JSON.parse(JSON.stringify(doc));for(const cb of watch)cb(s);}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){watch.push(cb);setTimeout(()=>V.push({}),30);return ()=>{};},gamePush:async(id,d)=>{V.sent.push(JSON.parse(JSON.stringify(d)));setTimeout(()=>V.push(d),20);return true;},gameLeave(){watch.length=0;}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const online=async(name)=>{const b=await L.launch(L.geoOpts({geo:'kunal761',name:'ls27-'+name,store:{ct_demodone:'1',ct_lastlesson:'0'}}));await standIn(b.page,STUB,{});await b.open('index.html?g=ABCDE');await b.settle(1500);return b;};
const come=async(b,moves)=>{await b.page.evaluate((m)=>window.__vc.push({moves:m,moveAt:Date.now()}),moves);await b.settle(500);},sent=(b)=>b.page.evaluate(()=>window.__vc.sent.filter(x=>x.moves).map(x=>x.moves.join(' ')));
const squares=(a,z)=>!!a&&!!z&&a.n>2&&a.sq===z.sq&&a.files===z.files&&a.moves===z.moves;
const rowsOf=(b)=>b.page.evaluate(()=>{const all=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>0).map(e=>(e.innerText||'').replace(/\s+/g,' ').trim());const f=(re)=>{const m=all.map(x=>re.exec(x)).find(Boolean);return m?m[1].replace(/ ?›$/,''):null;};return {cont:f(/Continue where you left off (.+)$/),pick:f(/Coach.s pick Try (.+)$/)};});
const shut=async(b)=>{const x=b.page.locator('button[aria-label="Close lesson"]');if(await x.count())await x.first().click({timeout:6000}).catch(()=>{});await b.settle(300);};
// his games against the computer, as the app keeps them: one with clocks, his move after 3...cxd4; one from a set-up position where he has Black, the computer is not asked and nobody has moved
const SET='r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1',HIS={game:K.from('rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 1',{start:null,mv:['e2e4','c7c5','g1f3','d7d6','d2d4','c5d4'],tc:{label:'3+0',init:180,inc:0},clk:{w:170000,b:170000,run:true},began:true}),setup:K.from(SET,{pc:'b'})};
async function rows(from){const T='TC-LS27-07 '+N+'the coach\'s page, opened from '+{puzzles:'Puzzles',review:'Review',game:'a game against the computer',setup:'a game from a set-up position, not begun',online:'an online game'}[from]+': ',local=!!HIS[from];
  const b=from==='online'?await online('rows-online'):await start('rows-'+from,Object.assign({ct_demodone:'1'},local?{[K.KEY]:HIS[from]}:{}));let g0=null,r0=null;const mvs=async()=>{const r=await K.rec(b);return r?[r.start,(r.mv||[]).join(' '),r.fen].join('|'):'none';};
  try{
    if(from!=='online')await H.fresh(b,{ct_lastlesson:'0'});
    if(from==='puzzles'||from==='review'){await b.tile(from==='puzzles'?'Puzzles':'Review');await b.settle(700);}
    if(local){await K.tapRow(b,900);g0=await K.seen(b);r0=await mvs();}
    if(from==='online'){await b.move('e2','e4',500);await come(b,['e4','e5','Nf3','Nc6']);g0=await K.seen(b);}
    if(g0)L.say(g0.n>=31&&(from==='setup'||g0.moves.length>12),T+'DENOMINATOR the game is on the board'+(local?', and kept':''),{moves:g0.moves,n:g0.n,kept:r0});
    for(const [k,re,what] of [['cont','Continue where you left off','Continue where you left off'],['pick','Coach.s pick','Coach\'s pick']]){
      await b.home();await b.settle(400);const c0=local?await K.row(b):null;await tapWord(b,LINE,1300);const R=await rowsOf(b);L.say(!!R[k]&&!!op(R[k]),T+'DENOMINATOR the row "'+what+'" names a lesson',R);if(!R[k])continue;
      await tapWord(b,re,900);if(await D.hasBtn(b,/^Watch the moves/))await D.tapBtn(b,/^Watch the moves/,500);await b.settle(local?2500:300);const s=await see(b);
      L.say(s.name===R[k],T+'"'+what+'" opens the lesson it names, '+R[k]+(s.name===R[k]?'':' - NOT: '+(s.name?'the title reads '+s.name:'no lesson is on the screen')),{title:s.name,demo:s.demo});
      if(from==='online'){const n0=(await sent(b)).length;await b.move('d2','d4',500);const n1=await sent(b);L.say(n0===1&&n1.length===1,T+'d2 to d4 on the board he has in front of him after "'+what+'" does not go to his opponent',n1);}
      if(!g0)continue;
      await shut(b);if(from==='online'){await b.tab('Play');await b.settle(500);await D.tapBtn(b,/^Continue \u2192$/,900);}else{await b.home();await b.settle(400);const c1=await K.row(b);
        L.say(!!c0&&!!c1&&c0.clock===c1.clock,T+'his clock did not run while he was in the lesson'+(from==='setup'?' (this game has none)':''),{before:c0&&c0.clock,after:c1&&c1.clock});if(c1)await K.tapRow(b,900);}
      const g1=await K.seen(b),r1=local?await mvs():null;L.say(squares(g0,g1)&&r1===r0,T+'after "'+what+'" the game is as it was, its squares, moves and way round'+(local?', and so is what is kept of it':''),{diff:K.diff(g0,g1),kept:r1});
    }
  }catch(e){arm(T,e);}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}
async function wrongBoard(){const T='TC-LS27-08 '+N+'his online game with another board in front of him: ',b=await online('wrong-board'),r={};
  try{
    await b.move('e2','e4',500);await come(b,['e4','e5']);const old=await K.seen(b);await come(b,['d4','d5']);const s1=await K.seen(b);   // the record says 1.d4 d5, the board in front of him 1.e4 e5
    L.say(!!old&&old.n===32&&squares(old,s1)&&(await sent(b)).join('|')==='e4',T+'DENOMINATOR the board shows 1.e4 e5 while the game stands after 1.d4 d5',{sent:await sent(b)});
    await b.move('g1','f3',500);const a=await sent(b),s2=await K.seen(b);
    L.say(a.join('|')==='e4'&&!!s2&&s2.sq!==s1.sq,T+'his knight move there is not sent, and the game\'s own board comes back',{sent:a});
    await b.move('g1','f3',500);const c=await sent(b);L.say(c.length===2&&c[1]==='d4 d5 Nf3',T+'played again on the game\'s own board, it is sent',{sent:c});
    await come(b,['c4','c5','Nf3']);await b.move('b1','c3',300);await come(b,['c4','c5','Nf3','Nc6']);const d=await sent(b);   // now their move: a move set ahead on 1.d4 d5 2.Nf3, in a game of 1.c4 c5 2.Nf3
    L.say(d.length===2,T+'a move he set ahead on another board is not sent when the reply comes',{sent:d});
    await b.move('b1','c3',500);await b.move('e2','e3',300);await come(b,['c4','c5','Nf3','Nc6','Nc3','Nf6']);const e=await sent(b);
    L.say(e.length===4&&e[2]==='c4 c5 Nf3 Nc6 Nc3'&&e[3]==='c4 c5 Nf3 Nc6 Nc3 Nf6 e3',T+'on the game\'s own board his move is sent, and so is the one he set ahead there',{sent:e});
  }catch(e){arm(T,e);}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}

// ── LS33 ──
async function capital(){const o=op('Scotch Gambit'),v=o.vars.find(x=>/^Two-pawn/.test(x.name)),T='TC-LS33-02 '+N+'the Scotch Gambit, Two-pawn punch: ',b=await start('capital',{}),got={};
  try{
    await D.openLesson(b,'Gambits',/^Scotch Gambit$/);if(await D.hasBtn(b,/^Watch the moves/))await D.tapBtn(b,/^Watch the moves/,300);await D.pickLine(b,'Two-pawn punch',{after:700});await D.toEnd(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);
    const mv=his(o,v.line),mine=v.line.filter((_,i)=>i%2===0);
    for(let k=0;k<mv.length-1;k++){if(mine[k]==='Bxf7+'){for(const [f,t] of [['a2','a3'],['h2','h3'],['b2','b3']])await b.move(f,t,700);got.book=flat(await D.noteText(b));}await b.move(mv[k][0],mv[k][1],1400);got[mine[k]]=flat(await D.noteText(b));}
    L.say((got['Bc4']||'').includes('✓ Bc4, correct: Scotch Gambit, eyeing f7.'),T+'a name keeps its capital',{note:got['Bc4']});
    L.say((got['Bxf7+']||'').includes('✓ Bxf7+, correct: Bxf7+! Not the slow Nxc3'),T+'a move keeps its capital',{note:(got['Bxf7+']||'').slice(0,90)});
    L.say(/The move here is Bxf7\+: Bxf7\+! Not the slow/.test(got.book||''),T+'and after "The move here is" too',{note:(got.book||'').slice(0,110)});
    L.say((got['d4']||'').includes('✓ d4, correct: d4! strike the center.')&&/✓ Qh5\+, correct: another check first/.test(got['Qh5+']||''),T+'a pawn\'s move and a plain word go on small',{d4:got['d4'],Qh5:got['Qh5+']});
  }catch(e){arm(T,e);}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}
function library(){const T='TC-LS33-03 node ',src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8');
  // the words after "correct: ", as practice writes them: the expression in its own line, with the helper it calls if it has one
  const x=/\(_n\?\(', correct: '\+(.+?)\):', correct!'\)/.exec(src),a=src.indexOf('const NOTE_NAME='),h=a<0?'':src.slice(a,src.indexOf('\nfunction lessonHintWords(',a));let join=null;try{join=new Function('_n',h+';return '+x[1]+';');join('Take it.');}catch(e){join=null;}
  L.say(!!join,T+'DENOMINATOR chess.jsx has the words practice joins to a right move',x&&x[1].slice(0,80));if(!join)return;
  const texts=[],walk=(v)=>{if(typeof v==='string')texts.push(v);else if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')Object.keys(v).forEach(k=>{if(k!=='fen'&&k!=='line')walk(v[k]);});};walk(LIB);const small=new Set();for(const t of texts)for(const m of t.matchAll(/(?<![A-Za-z\u00C0-\u017F'-])[a-z\u00DF-\u017F]+/g))small.add(m[0]);
  const names=new Set(['black','white']);for(const o of LIB)for(const n of [o.name].concat((o.vars||[]).map(v=>v.name)))for(const m of n.matchAll(/[A-Z\u00C0-\u00DE][a-z\u00DF-\u017F]+/g))if(!small.has(m[0].toLowerCase()))names.add(m[0].toLowerCase());
  const MV=/^(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|O-O)/,bad=[],twice=[];let n=0,moves=0,named=0;
  for(const o of LIB)for(const l of [o].concat(o.vars||[]))(l.line||[]).forEach((s,i)=>{const turn=o.fen&&l===o?(/ b /.test(o.fen)?1:0):0;if(((i+turn)%2===0)!==(o.side!=='b'))return;const t=String((l.notes||[])[i]||'').trim();if(!/^[A-Za-z\u00C0-\u017F]/.test(t))return;n++;
    const w=(/^[A-Za-z\u00C0-\u017F]+/.exec(t)||[''])[0].toLowerCase(),mv=MV.test(t),nm=names.has(w)||/^(?:King|Queen)'s[ -](?:Gambit|Indian)/.test(t);if(mv)moves++;else if(nm)named++;const out=join(t),want=(mv||nm)?t[0]:t[0].toLowerCase();
    if(out[0]!==want||out.slice(1,12)!==t.slice(1,12))bad.push(l.name+' '+s+': "'+out.slice(0,34)+'"');if(/[.!?\u2026]\)?[.!?]$/.test(out)&&!/[.!?\u2026]\)?[.!?]$/.test(t))twice.push(l.name+' '+s+': "'+out.slice(-24)+'"');});
  L.say(n>=1000&&moves>=15&&named>=40,T+'DENOMINATOR '+n+' notes of his moves begin with a letter: '+moves+' with a move of a piece, '+named+' with a name');
  L.say(!bad.length,T+'each keeps the capital of a move or a name and goes on small with any other word'+(bad.length?' - NOT '+bad.length+': '+bad.slice(0,6).join('; '):''),bad.slice(0,30));
  L.say(!twice.length,T+'and none ends in two closing marks'+(twice.length?' - '+twice.length+': '+twice.slice(0,4).join('; '):''),twice);}

L.run(async()=>{if(runs('library'))library();if(runs('black'))await black();if(runs('next'))await nextLine(true);if(runs('main'))await nextLine(false);if(runs('game'))await fromAGame(true);if(runs('game')||runs('game-new'))await fromAGame(false);if(runs('mate'))await words('mate');if(runs('words'))await words('run');if(runs('capital'))await capital();for(const f of ['puzzles','review','game','setup','online'])if(runs('rows-'+f))await rows(f);if(runs('wrong-board'))await wrongBoard();},'525-the-coachs-run-button-starts-the-lesson-it-names');
