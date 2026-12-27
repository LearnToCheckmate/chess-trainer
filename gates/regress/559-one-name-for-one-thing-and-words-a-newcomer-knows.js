'use strict';
// gates/regress/559-one-name-for-one-thing-and-words-a-newcomer-knows.js - ONE NAME FOR ONE THING, AND WORDS A NEWCOMER KNOWS. TC-HM21a..k.
//
// WHY [batch 18 #557 B8, HM21; jobs/one-name-for-one-thing-and-words-a-newcomer-knows-2026-12-23; the second app audit, the words on screen
// (docs/app-audit-2-words: findings B4-03, B4-04, B4-07, B4-08, B4-11, B4-13 and its table of 120 exact word changes); his answer A to question 291,
// 23 Dec 2026: "the app says clean run in place of bank a day and flawless"; US-R374]. What a player met:
//   - the 600 beside his rank on every puzzle read as his rating, and "Strength now ~450 Elo" after a loss read as his own number (both are the
//     puzzle's and the computer's);
//   - one thing went by two to five names (Practice your mistakes, Practice mistakes since question 309, opened a page titled Mistakes drill, Pass & Play said vs Human under the board,
//     games were added, fetched, imported, loaded);
//   - lessons, the coach and Train spoke a private language (bank a day, flawless, tier, GAP, repertoire, coverage);
//   - two messages were not true (set the position up by hand: there is no such screen) and others never said what to do next;
//   - a drawn game ended in rulebook words (Insufficient material, Dead position, Threefold repetition, Fifty-move rule).
//
// WHAT IS HELD, AND WHERE:
//   TC-HM21a (no browser) the BUNDLE under test, read whole with its string escapes undone: for every row of the table that is in the app, the old
//            words are gone AND the new words are there - so a bundle that merely lost a line cannot pass (gate 148's rule). One line a row group.
//   TC-HM21b (no browser) the three legal pages' three words.
//   TC-HM21c the DENOMINATOR of each screen walked: the screen is up, by its new words, read off the screen.
//   TC-HM21d none of the old words is painted on any screen walked (the whole page's words, read after each screen is up).
//   TC-HM21e each new word that stands on ONE line is on one line and whole (not cut by its box), at his phone, at 320x568 and sideways at 568x320; a word
//            in a paragraph is whole (its box hides none of it).
//   TC-HM21f the game's top row: the line after a loss names the opponent and the new number, whole, in the row's two lines where it is wider
//            than the slot (255 at 375, 200 at 320).
//   TC-HM21g the Review More sheet at 320x568 still ends on the screen with nothing to scroll: its rows did not grow by a line (the row that starts a
//            game there reads "Play vs Computer" in the sheet of two columns, "Play the computer from here" in the sheet of one).
//   TC-HM21h the Train page's rows add up to the count at its top (the gambits had no row: 0/145 over rows that came to 92).
//   TC-HM21i the coach's plan: a lesson with a long word in its name keeps clear of the button beside it, which reads Practice where it read Run (320x568), and no word of the name is
//            broken inside: at his phone, 320x568 and 360x672 (the look of 24 Dec 2026 read 'Scandinavi|an Defense').
//   TC-HM21l the count box of a puzzle: its number says what it is ('level 600') and stands whole beside the rank at his phone, where the rank's picture
//            gives way to it when both have no room; at 320x568 the rank stands with its picture and the number has gone, as before.
//   TC-HM21k zero app errors on every screen walked.
//
// WHAT THE TABLE'S ROWS LEFT OUT, AND WHY (the job's own words: "the three on Motif (it came with a layout he picked), and the names only a screen
// reader speaks" stay out): rows 47 to 49 (Motif); row 26 (the star button's spoken name "Bank it: play again with hints off"), row 50 on a phone
// (the eye button's spoken name "Show answer"; the worded button of the wide page says Show move), row 65 (the ? button's spoken name). Rows 110 and
// 117 were in the app already (the tournament's join line; WB12's sign-in sentence). Row 22 says "N/10 clean runs" and not "clean runs to Mastered":
// the longer words are 283 wide in the row's 272 on a 375 phone. Row 28's copy at the top of the Openings drops ", move by move" where it has no room.
// Row 83 reads the same during a game as after it (the lead, 24 Dec 2026, with PL17: Analyze is the name of the free board only). Row 84 has the
// shorter "Play vs Computer" in the short sheet of two columns (TC-HM21g). Rows 85 and 86 name the opponent ("Computer" for a new player) and take the
// row's two lines where one is too narrow. Row 96 says "No chess engine, so <name> plays weaker" where the slot is under 250 wide (the table's words
// would be cut at the third line).
//
// NOT HELD HERE, AND SAID SO: the screens this gate does not walk (the scan's messages, the video call's, friends', tournaments', the online lobby's,
// the review summary's sentences) are held by TC-HM21a alone - their words are read in the bundle, not on a screen. The lesson's finish words on a
// screen are gates 111, 156, 478, 479 and 531's; the wrong-move line's are gates 11 and 457's; the drawn game's card is gate 29's; the drill card
// finished after Show move, with the eye and no party popper, is gate 509's (TC-HM21j).
//
// THE CONTROL: the bundle before HM21 (any #557 bundle built from b18-int 902618aa or earlier): TC-HM21a reads every row red there, TC-HM21c the
// screens' new words missing, TC-HM21d the old words painted. Blocks: CT_G559_BLOCKS=bundle,pages,home,learn,puzzles,drill,review,play,coach,menu,side.
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3'. The words said where the engine does not start are held in the bundle, not on a screen; the review of the Opera Game and the lost game against the computer that it opens stand on the pooled path. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: 0f433bc9 2026-12-24 total=40 red=1 scope=env:CT_G559_BLOCKS=bundle,pages,trial:31636741a3ba how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/one-name-for-one-thing-and-words-a-newcomer-knows-2026-12-23.json, break a-hint-costs-the-day-again: the first line of a lesson's practice says again that using the bulb means this run won't bank a day - the words nobody had explained - red: TC-HM21a; the code as it stands 40 of 40 in the same scope
const L=require('../lib');const fs=require('fs');const path=require('path');
const H=require('../drive/home'),D=require('../drive/lesson'),Z=require('../drive/puzzles'),R=require('../drive/review'),P=require('../drive/play'),M=require('../drive/menu');
const BLOCKS=(process.env.CT_G559_BLOCKS||'bundle,pages,home,learn,puzzles,drill,review,play,coach,menu,side').split(',');const on=(k)=>BLOCKS.includes(k);
const ROOT=path.join(__dirname,'..','..');
const few=(l)=>l.length?': '+l.slice(0,4).join(' | '):'';

/* ---- TC-HM21a: the word table, as the bundle holds it. [rows, what, old words that must be gone, new words that must be there] ---- */
const TABLE=[
  ['1','Home, the new player card',['to bank your first day'],['Then play it yourself from memory.']],
  ['2,3','Home, the Today card and the coach line',['any one keeps your streak','Streak at risk',/* RE-KEYED batch 18 HM24 (question 323): the drills count too, so both lines name them */'Any one of these counts for your streak','do a lesson or puzzle today'],['A lesson, puzzle or drill counts for your streak','Keep your streak: a lesson, puzzle or drill today']],
  ['4,5','Home, the Puzzles and Review tiles',['tactical puzzles','Free game reviews','Free unlimited game reviews'],['890 puzzles, easy to hard','Learn from your own games','Review your games']],
  ['6','Discover, the Tactics & strategy tile',['isNew?"New"'],['.length+" tactics, "+','.length+" ideas"']],
  ['7,8','Lesson, the first card and the first line',['Got it, play','Press Play to watch'],['Watch the moves','Tap the round play button to watch']],
  ['9,10','Lesson practice, the first note',['bank a day'],['You can use a hint, but then this try does not count.','Hints are on, so this try does not count.']],
  ['11,12','Lesson practice, a wrong move',["isn't the line",'The book move is '],[' is not the move in this lesson','The move here is ']],
  ['13-16','Lesson finished, a run that does not count',['Hints were on during this run','A wrong try slipped in','Flawless again','already banked'],['You had hints on, so this one does not count.','One wrong move, so this one does not count. Play it once more.','Nearly there. Play it once with no hints and no wrong moves','This lesson has already counted.']],
  ['17-25','Lesson finished, a clean run',['Flawless','flawless',' banked',' days toward Mastered','Day 1 of ',' days to master'],['No mistakes. You have learned this line \u2713.',' clean runs toward Mastered.','No mistakes. Learned \u2713, clean run 1 of ','No mistakes \u00b7 clean run ',' clean runs','Line learned, no mistakes','Clean run 1 of ','Clean run ']],
  ['27','Lesson, the More sheet',['What goes wrong - watch it'],['What goes wrong: watch it, then avoid it']],
  ['28,29,34','Coach page, the rows and the plan of the day',['Drill the lines you know','that are due today','Import one of your games'],['Practice the openings you know, move by move',' you learned before.','Add one of your games so I can show you where it turned.']],
  ['30-33','Coach page, the Mastery plan',['Your report card','to clear the tier','Mastery plan \u00b7 Tier','this tier','Start Tier','report card','"Run"'],['Open it and pick ','(every line of each played once with no mistakes) to reach the next level','Mastery plan \u00b7 Level ',' learned at this level','Start Level ','They stay on your list; keep adding clean runs']],
  ['35-37','Coach page, the questions',['1.e4 games','1.d4 games','Fill my empty slots'],['King\u2019s pawn first (1.e4)','Queen\u2019s pawn first (1.d4)','Choose lessons for me']],
  ['38-46','Train your openings',['drill it with move choices','Recommended repertoire','Your coverage','what you have drilled','Fill your biggest gap','Review due','Due for review','due for review','Tap to drill','loaded games','"GAP"'],['Train your openings','then practice it.','Good openings to start with','What you have learned so far','This is what you have practiced here.','Start here next','Time to repeat','Move by move' /* DR22: a row of From your games opens his games of it on the board; it was 'Tap to practice' */,'Not started']],
  ['50,51','Tactics',['Not legal. '],['That piece cannot move there. ','Show move']],
  ['52,53','Puzzles page, the top card',['" XP"','["XP",','Its XP and'],[' ranks reached',' points','Its points and streak']],
  ['54,55','Puzzles',['Train next puzzle','squares highlighted'],['Solve the next puzzle','. The two squares are lit.']],
  ['56','Puzzles, finished with the answer shown',['Finished with the answer shown','earns no rank'],['You saw the answer, so this one does not count toward your rank. It does keep your streak.']],
  ['B4-03','Puzzles, the count box: a tick, or the puzzle\'s number and what it is',['?"\u2713 solved":"rating "+'],['?"\u2713":"level "+','?"\u2713 solved":"level "+']],
  ['57-59','The mistakes drill',['Mistakes drill','quiet:"Quiet"'],['Practice mistakes','Your mistakes','Calm move']],
  ['60-64,66','Review list, whose account and the Add games box',['your mistakes drill','Fetch, paste a PGN','"Paste a PGN"','Chess.com username"','Lichess username"','Getting your game from Chess.com'],['Only your own games go into Practice mistakes and Brilliant moves','Not your account: this game stays out of Practice mistakes','From Chess.com or Lichess','Paste a game','"Username"','Copying a game from Chess.com or Lichess:']],
  ['-','Your trouble spots and the @name, the site\'s name as Review writes it',['your chess.com name','Add your chess.com or Lichess name'],['your Chess.com name','Add your Chess.com or Lichess name']],
  ['67-71','Review list, messages and the count',['No moves found: paste a PGN','"Could not read any moves."','paste a PGN below','Paste a PGN below','check just now','" loaded"'],['No moves found. Paste the moves as text, like 1. e4 e5 2. Nf3','Could not read any moves there. Copy the whole game and paste it again.','or paste a game below.','Could not look for new games','" games"']],
  ['72-76','Review, the engine and the ratings note',['Stockfish engine','with Stockfish','Stockfish is not loaded','recorded in the game'],['Starting the chess engine','You are offline, so the chess engine could not start.','The chess engine took too long to start.','Review it again in full','The ratings come from the game itself.']],
  ['77-79','Review, the summary and the key moments',['outright blunders','labelled a mistake','was book or a good move'],['is called a mistake or a blunder','every move was a known opening move or a good one.']],   /* RE-KEYED RV85 (batch 18): row 77's new words, 'There were a few big mistakes. A few puzzles a day ...', left with the old take, which says no puzzle habit any more */
  ['80-84','Review and Play, the More sheets',['Analyze with the engine','Engine line: on','Copy PGN','"Play from here"','ct:"moves-analyze",icon:"analyze",label:"Analyze"'],['Show the engine\u2019s line','Hide the engine\u2019s line','Copy this game','ct:"moves-analyze",icon:"analyze",label:"Review this game"','Play the computer from here','Play vs Computer']],
  ['85,86','Play, after a game against the computer',['Strength now','strength stays'],[' is now ',', a little easier',', a little harder',' stays at ']],
  ['87-90','Play, a drawn game',['Insufficient material','Dead position','dead position','Threefold repetition','Fifty-move rule','fifty-move rule','threefold repetition','insufficient material'],['Too few pieces left to checkmate','Nobody can checkmate any more','Same position three times','50 moves with no capture or pawn move']],
  ['91-95','Play, Pass & Play and the More sheet',['vs Human','"Takeback"','gree a draw'],['Pass & Play','Take back a move','Agree to a draw','Tap again to agree to a draw']],
  ['96-98','Play, the engine and the level',['Engine not loaded','Auto-adjusts'],['The chess engine did not start, so ','The chess engine did not start. Close the app, open it and try again.','Goes up 50 when you win, down 50 when you lose']],
  ['99-104','New game and Online',['Set the position up by hand','Could not open that image','Matchmaking is unavailable','a game code','Your flag fell',' flagged)',/* RE-KEYED batch 18 SC5: HM21's own sentence went with the outside reader, and may not come back; the phone's reader has another one */'Board scanning is not available'],['The board reader did not load. Check your connection and try again.','Could not open that picture. Try another one.','Quick match is not available right now. You can still play a friend with an invite code.','That does not look like an invite code: ','You ran out of time. Waiting for ',' ran out of time)']],
  ['105-109,111','Online, calls, friends, tournaments',['under \u201cYour games\u201d','Could not start the call: ','permission was denied','Could not accept right now','"Could not start."'],['Your online games','in Play, Online, under \u201cYour online games\u201d','Could not start the call. Check your camera and microphone, then try again.','The camera or microphone is blocked. Allow both in your browser settings, then call again.','Could not accept just now. Check your connection and try again.','Could not start it. Try again.','No answer yet. Check your connection and try again.' /* RE-KEYED batch 18 PL19: a tournament that does not start says to check the connection only where that is the cause, and else to try again; it said both at once */]],
  ['112-116','Menu, the account and the looks',['Sync your Elo','sync your progress','Receding','Balding','Cell depth'],['Sign in to keep your progress on all your devices','Professor','Trainer' /* RE-KEYED batch 18 HM28: his five portraits, no drawn faces any more */,'Raised squares & texture']],
];
const unesc=(s)=>s.replace(/\\x([0-9a-fA-F]{2})/g,(m,h)=>String.fromCharCode(parseInt(h,16))).replace(/\\u\{([0-9a-fA-F]+)\}/g,(m,h)=>String.fromCodePoint(parseInt(h,16))).replace(/\\u([0-9a-fA-F]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16))).replace(/&amp;/g,'&');
async function bundle(){
  const APP=process.env.CT_APP?path.resolve(process.env.CT_APP):path.join(ROOT,'app.js');let src='';try{src=unesc(fs.readFileSync(APP,'utf8'));}catch(e){}
  L.say(src.length>1000000,'TC-HM21a DENOMINATOR the bundle under test was read ('+src.length+' characters, '+path.basename(APP)+'), and the table has '+TABLE.length+' row groups',{len:src.length});
  for(const [rows,what,gone,there] of TABLE){const left=gone.filter(w=>src.indexOf(w)>=0),miss=there.filter(w=>src.indexOf(w)<0);
    L.say(left.length===0&&miss.length===0,'TC-HM21a rows '+rows+', '+what+': '+gone.length+' old wordings gone and '+there.length+' new ones there'+(left.length?' - STILL THERE'+few(left):'')+(miss.length?' - MISSING'+few(miss):''),{left,miss});}
}
async function pages(){
  const rd=(f)=>{try{return fs.readFileSync(path.join(ROOT,f),'utf8');}catch(e){return '';}};const pv=rd('privacy.html'),tm=rd('terms.html'),rf=rd('refund.html'),sp=rd('support.html'),da=rd('delete-account.html');
  L.say([pv,tm,rf,sp,da].every(x=>x.length>1000),'TC-HM21b DENOMINATOR the five pages beside the app were read',{pv:pv.length,tm:tm.length,rf:rf.length,sp:sp.length,da:da.length});
  L.say(/the @name friends add you by/.test(pv)&&![pv,tm,rf,sp,da].some(h=>/kunal/i.test(h.replace(/<!--[\s\S]*?-->/g,''))),'TC-HM21b row 118: the privacy page speaks of the @name friends add you by, and his own first name is on none of the five pages');   /* WB3 (batch 18, B15) wrote the page again without the example, which had become @anna */
  L.say(/your level, and how many free looks/.test(pv)&&!/your tier/.test(pv),'TC-HM21b rows 31 and 32: the privacy page says the coach\'s level, as the coach does, not a tier');
  L.say(/then <strong>Copy this game<\/strong>/.test(sp)&&!/Copy PGN/.test(sp),'TC-HM21b row 82: the support page names the row of the review\'s sheet as the sheet does, Copy this game');
  L.say(/you authorize us/.test(tm)&&!/authoris/.test(tm),'TC-HM21b row 119: the terms page says authorize');
  L.say(/Canceling stops/.test(rf)&&!/Cancelling/.test(rf),'TC-HM21b row 120: the refunds page says Canceling');
}

/* ---- the screens ---- */
// the old words, as a player would see them painted. Spoken names and hover lines are not in a page's words, so the rows left out do not trip it.
const OLD=[/\bbank(ed|ing)?\b[^.]{0,20}\bday/i,/\bbanked\b/i,/flawless/i,/Mistakes drill/,/tactical puzzles/,/Free (unlimited )?game reviews/,/Stockfish/,/vs Human/,/\bTakeback\b/,/\d XP\b|\bXP and\b/,/Train next puzzle/,/squares highlighted/,/Got it, play/,/Press Play to watch/,/Strength now|strength stays/,/Insufficient material|Threefold repetition|Fifty-move rule|Dead position/,/Cell depth|Receding|Balding/,/Paste a PGN|Copy PGN|Fetch, paste/,/Play from here/,/Analyze with the engine|Engine line: on/,/report card/i,/\bTier \d|this tier|clear the tier/i,/\bGAP\b/,/Recommended repertoire|Your coverage/i,/\bdrilled\b|Tap to drill|Drill the lines/,/Fill my empty slots|1\.[ed]4 games/,/Due for review|due for review/,/\b\d+ loaded\b/,/Engine not loaded/,/isn.t the line|The book move is/,/Not legal\./,/Streak at risk|any one keeps your streak/,/Agree a draw/i,/Auto-adjusts/,/\bRank \d+ \/ \d+/];
const WORDS=()=>(document.body.innerText||'').replace(/\s+/g,' ');
// the smallest painted element that holds the words, its lines and whether a box cuts it
const FIND=(want)=>{const norm=(s)=>String(s||'').replace(/\s+/g,' ').trim();let best=null;
  for(const e of document.querySelectorAll('button,span,div,b,a,p,li,label')){const t=norm(e.innerText);if(!t||t.toLowerCase().indexOf(want.toLowerCase())<0)continue;/* a heading is drawn in capitals */const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;
    const st=getComputedStyle(e);if(st.visibility==='hidden'||st.display==='none')continue;let op=1;for(let a=e;a&&a.nodeType===1;a=a.parentElement)op*=+getComputedStyle(a).opacity;if(op<0.05)continue;
    if(!best||t.length<best.t.length)best={e,t};}
  /* HM29 (batch 18, B57): words under the fold of a page that a finger scrolls are brought up, as he would, and read there. At 568x320 the choices of Look and feel scroll beside their board (gate 480, TC-LY32h), and with
     the row of carved sets the last row starts under it: it was read as cut by the window. A box that only a program can scroll (overflow hidden) is left as it is, so words it cuts are still cut */
  if(!best)return null;const e=best.e;for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement)if(/auto|scroll/.test(getComputedStyle(a).overflowY)&&a.scrollHeight>a.clientHeight+1){const q=a.getBoundingClientRect(),k=e.getBoundingClientRect();if(k.bottom>q.bottom)a.scrollTop+=k.bottom-q.bottom+8;else if(k.top<q.top)a.scrollTop-=q.top-k.top+8;break;}
  const r=e.getBoundingClientRect();const rg=document.createRange();rg.selectNodeContents(e);
  const qs=[...rg.getClientRects()].filter(q=>q.width>0.5&&q.height>0.5).sort((p,q)=>p.top-q.top);let lines=0,bot=-1e9;for(const q of qs){if(q.top>=bot-2){lines++;bot=q.bottom;}else bot=Math.max(bot,q.bottom);}
  /* cut: its own box is narrower than its words, or a box round it ends before they do. That a box round it holds something else too wide does not cut these words: Look and feel's sheet counts 2 points for the corner of its close button (24 Dec 2026, "cut by 2") */
  let cut='';if(qs.length){const L0=Math.min(...qs.map(q=>q.left)),R0=Math.max(...qs.map(q=>q.right)),B0=Math.max(...qs.map(q=>q.bottom));for(let a=e,i=0;a&&a.nodeType===1&&i<8;a=a.parentElement,i++){const s=getComputedStyle(a),q=a.getBoundingClientRect(),X=s.overflowX!=='visible',Y=/hidden|clip/.test(s.overflowY);
    if(X&&a===e&&a.scrollWidth>a.clientWidth+1){cut='sideways by '+(a.scrollWidth-a.clientWidth)+' in its own box';break;}
    if(X&&(R0>q.right+0.5||L0<q.left-0.5)){cut='sideways by '+Math.max(R0-q.right,q.left-L0).toFixed(1)+' in '+a.tagName;break;}
    if(Y&&B0>q.bottom+0.5){cut='downwards by '+(B0-q.bottom).toFixed(1)+' in '+a.tagName;break;}}}
  return {t:best.t.slice(0,80),lines,cut,l:+r.left.toFixed(1),r:+r.right.toFixed(1),t0:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),vw:innerWidth};};
const GEO={kunal761:'his phone',se:'320x568',w568h320:'568x320 sideways'};
// one screen: [name, driver, words that must be up ('long||short': the shorter form where the longer has no room), the ones of them that stand on one line, extra store]
async function walk(geo,name,go,must,one,store){
  const tag=GEO[geo]+', '+name+': ';let b=null,err='';const got={};let words='';
  try{b=await L.launch(L.geoOpts({geo,dev:false,name:'g559-'+name.replace(/[^a-z0-9]+/gi,'-')+'-'+geo,store:Object.assign({ct_pool:'3'},store||{})}));
    await b.open();/* the drivers of Puzzles and Review write their cards into the page's store, which a page that is not open yet refuses */await go(b);await b.settle(500);words=await b.page.evaluate(WORDS);for(const w of must)for(const x of w.split('||')){got[w]=await b.page.evaluate(FIND,x);if(got[w])break;}}
  catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  const miss=must.filter(w=>!got[w]);
  const up=!err&&must.length>0&&miss.length===0;
  L.say(up,tag+'TC-HM21c DENOMINATOR the screen is up and reads '+must.map(w=>'"'+w+'"').join(', ')+(err?' - '+err:'')+(miss.length?' - NOT ON IT'+few(miss):''),{err,miss});
  if(!err){const old=OLD.map(r=>(r.exec(words)||[''])[0]).filter(Boolean);
    L.say(words.length>20&&old.length===0,tag+'TC-HM21d none of the old words is painted ('+words.length+' characters read)'+(old.length?' - PAINTED'+few(old):''),old);}
  if(up){const bad=[];for(const w of must){const g=got[w],single=one.includes(w);if(g.cut)bad.push('"'+w+'" is cut '+g.cut);else if(single&&g.lines!==1&&!(g.lines===2&&geo==='w568h320'&&/^A lesson, puzzle or drill counts/.test(w))/* held sideways the Today card has half the screen beside New here (HM23): on the shortest phone the sentence is whole on two lines there */)bad.push('"'+w+'" takes '+g.lines+' lines');else if(g.r>g.vw+0.5||g.l<-0.5)bad.push('"'+w+'" runs off the screen ('+g.l+' to '+g.r+' of '+g.vw+')');}
    L.say(bad.length===0,tag+'TC-HM21e '+one.length+' of its new wordings stand on one line and all '+must.length+' are whole'+(bad.length?' - '+bad.join('; '):''),{got});}
  if(b){L.say(b.errs.length===0,tag+'TC-HM21k zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}
  return up;
}
const DAY=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const home=async()=>{for(const geo of ['kunal761','se']){
  const T2=geo==='se'?['890 puzzles','Review your games']:['890 puzzles, easy to hard','Learn from your own games'];   /* WB6: at 320x568 Home is not scaled any more, so a tile's line is 136 wide there and the shorter words of rows 4 and 5 stand (the long ones are 142.4 and 155.6) */
  await walk(geo,'Home for a new player who knows how the pieces move',async(b)=>{await b.open();await H.fresh(b,{ct_firststeps:{l:0,s:0,d:[],k:1}});},['Then play it yourself from memory.','A lesson, puzzle or drill counts for your streak',...T2],['A lesson, puzzle or drill counts for your streak',...T2]);
  await walk(geo,'Home, a streak that ends today',async(b)=>{await b.open();await H.fresh(b,{ct_daily:{date:DAY(-1),streak:3,count:1}});},['Keep your streak: a lesson, puzzle or drill today'],[],{ct_demodone:'1'});   /* the streak is set by fresh, which clears it with the rest of Home's cards */}
  await walk('kunal761','Discover',async(b)=>{await b.open();await H.states['discover'](b);},['13 tactics, 18 ideas'],['13 tactics, 18 ideas']);};
// one lesson of one line, learned on 1 December and due again since the 2nd
const KNOWN={ct_learnprog:{"Queen's Gambit Declined":{learned:true,days:['2026-12-01'],bseq:1}},ct_train:{"Queen's Gambit Declined":{learned:true,reps:1,last:Date.UTC(2026,11,1,12),due:Date.UTC(2026,11,2,12)}}};   /* put there by fresh, which clears both keys otherwise */
const learn=async()=>{for(const geo of ['kunal761','se']){
  await walk(geo,'a lesson\'s first card',async(b)=>{await D.states['intro'](b);},['Watch the moves'],['Watch the moves']);
  await walk(geo,'a lesson before its first move is shown',async(b)=>{await D.states['demo-m0'](b);},['Tap the round play button to watch'],[]);
  await walk(geo,'practice, before the first move',async(b)=>{await D.states['practice-m0'](b);},['You can use a hint, but then this try does not count.'],[]);
  await walk(geo,'practice, a wrong move',async(b)=>{await D.states['practice-wrong-hintoff'](b);},['is not the move in this lesson'],[]);}
  for(const geo of ['kunal761','se'])await walk(geo,'the Openings once a line is learned',async(b)=>{await b.open();await H.fresh(b,KNOWN);await b.tile('Discover');await b.settle(500);await H.tapBtn(b,/^(?:\u{1F680} )?Openings \d/u,700);},['Practice the openings you know, move by move||Practice the openings you know'],['Practice the openings you know, move by move||Practice the openings you know']);
  await walk('kunal761','practice, a clean run to its end',async(b)=>{await D.states['practice-complete'](b);},['No mistakes'],[]);};
const puzzles=async()=>{for(const geo of ['kunal761','se']){
  await walk(geo,'the Puzzles page',async(b)=>{await Z.states['roadmap'](b);},['0 of 8 ranks reached','0 points'],[]);
  await walk(geo,'a puzzle after Show move',async(b)=>{await Z.states['train-show'](b);},['The two squares are lit.'],[]);}
  await walk('kunal761','the Puzzles page with one rank reached',async(b)=>{await Z.states['roadmap-rank1'](b);},['Solve the next puzzle','1 of 8 ranks reached'],['Solve the next puzzle']);
  for(const geo of ['kunal761','se']){const tag=GEO[geo]+', the first puzzle\'s count box: ';let b=null,err='',m=null;   // TC-HM21l
    try{b=await L.launch(L.geoOpts({geo,dev:false,name:'g559-count-'+geo,store:{ct_pool:'3'}}));await b.open();await Z.states['train-first'](b);await b.settle(500);
      m=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('span,div')].filter(x=>/Novice 0\/10/.test(x.innerText||'')&&x.getBoundingClientRect().height>1).sort((p,q)=>(p.innerText||'').length-(q.innerText||'').length||p.getBoundingClientRect().width-q.getBoundingClientRect().width)[0];if(!e)return null;
        const box=e.parentElement,q=e.getBoundingClientRect(),o=box.getBoundingClientRect();return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),sw:e.scrollWidth,cw:e.clientWidth,h:+q.height.toFixed(1),l:+(q.left-o.left).toFixed(1),r:+(o.right-q.right).toFixed(1),bw:+o.width.toFixed(1),all:(box.innerText||'').replace(/\s+/g,' ').trim()};});}
    catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
    L.say(!!m,tag+'TC-HM21l DENOMINATOR the rank stands in the count box under the count'+(err?' - '+err:'')+(m?': "'+m.all+'"':''),{err});
    if(m){const num=/ \u00b7 level (\d+)$/.exec(m.t),pic=/^\u{1F331} /u.test(m.t);
      L.say(geo==='se'?(!num&&pic):(!!num&&num[1]==='600'),tag+'TC-HM21l '+(geo==='se'?'there is no room for the puzzle\'s number, and the rank stands with its picture':'the puzzle\'s number says what it is, "level 600"'+(pic?', with the rank\'s picture before it':'; the rank\'s picture has given way to it'))+': "'+m.t+'"',m);
      L.say(m.sw<=m.cw+1&&m.l>=-0.5&&m.r>=-0.5&&!/\u00b7 \d{3,4}$/.test(m.t),tag+'TC-HM21l the line is whole in its box ('+m.sw+' in '+m.cw+', the box '+m.bw+'), and no number stands there without its word',m);}
    if(b){L.say(b.errs.length===0,tag+'TC-HM21k zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}}};
const CARD=(o)=>Object.assign({fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',label:'Blunder',played:'Kd1',ts:1791000000000,last:null,why:'the queen gets behind the king',hint:'Cut the king off.',wc:{g:'Blunder',drop:30,v:1},type:'quiet',tyv:6},o||{});
const toDrill=async(b)=>{await b.open();await b.tile('Review');await b.settle(800);await b.tapText(/^Practice mistakes/,{wait:1000}); /* RE-KEYED batch 18 DR12 (his answer to question 309, 24 Dec 2026): the box says 'Practice mistakes' */await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(700);};
const TWO={ct_mymistakes:JSON.stringify([CARD(),CARD({fen:'4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1',uci:'c2c7',ts:1791000000001})]),ct_acctask_swept:'1',ct_bril_reset_v1:'1'};
const drill=async()=>{for(const geo of ['kunal761','se']){
  await walk(geo,'the mistakes drill',toDrill,['Practice mistakes','Your mistakes'].concat(geo==='se'?[]:['Calm move']),['Practice mistakes'],TWO);}};
/* both accounts were asked a moment ago, so no round of its own is on its way (SP3, RV70): with one the row says 'Checking for new games', and here, without a network, that it could not look */
const asked=()=>({ct_acctfresh:JSON.stringify(Object.fromEntries(['cc:jfiddler1112','li:kunalchess'].map(k=>[k,{ok:Date.now(),at:Date.now()}])))});   // his two accounts, asked just now: written at the step, not at the start of the test - whole, it takes more than the five minutes after which Review asks them again and says so in that place [#557, the lead, 27 Dec 2026]
const review=async()=>{for(const geo of ['kunal761','se']){
  await walk(geo,'the Review list, Add games open',async(b)=>{await R.states['list-stored'](b);await R.openAdd(b);await b.settle(400);},['From Chess.com or Lichess','Copying a game from Chess.com or Lichess:'].slice(0,1),['From Chess.com or Lichess'],asked());}
  for(const geo of ['kunal761','se']){   // TC-HM21g: the sheet of a review, its rows and where it ends
    const tag=GEO[geo]+', the Review More sheet: ';let b=null,err='',m=null;
    try{b=await L.launch(L.geoOpts({geo,dev:false,name:'g559-revsheet-'+geo,store:{ct_pool:'3'},shareAnalysis:true}));await R.states['more-sheet'](b);await b.settle(500);
      m=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-sheet"]');if(!s)return null;const it=[...s.querySelectorAll('[data-ct="rev-sheet-items"] button')].map(x=>{const q=x.getBoundingClientRect();return {t:(x.innerText||'').replace(/\s+/g,' ').trim(),top:+q.top.toFixed(1),bot:+q.bottom.toFixed(1),h:+q.height.toFixed(1),cut:x.scrollWidth>x.clientWidth+1};});
        const q=s.getBoundingClientRect();return {it,top:+q.top.toFixed(1),bot:+q.bottom.toFixed(1),sh:s.scrollHeight,ch:s.clientHeight,vh:innerHeight,two:getComputedStyle(s.querySelector('[data-ct="rev-sheet-items"]')).display==='grid',words:(document.body.innerText||'').replace(/\s+/g,' ')};});}
    catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
    const names=m?m.it.map(x=>x.t):[];const play=m&&m.two?'Play vs Computer':'Play the computer from here';
    L.say(!!m&&names.length>=7,tag+'TC-HM21c DENOMINATOR the sheet is up with its rows'+(err?' - '+err:'')+few(names),{err,names});
    if(m){L.say(names.includes('Show the engine\u2019s line')&&names.includes('Copy this game')&&names.includes(play)&&!names.some(n=>/PGN|Play from here|Analyze with the engine/.test(n)),tag+'TC-HM21e its rows read "Show the engine\u2019s line", "'+play+'" (the sheet has '+(m.two?'two columns':'one column')+') and "Copy this game"',names);
      const old=OLD.map(r=>(r.exec(m.words)||[''])[0]).filter(Boolean);L.say(old.length===0,tag+'TC-HM21d none of the old words is painted'+few(old),old);
      const last=m.it[m.it.length-1];L.say(m.sh<=m.ch+1&&!!last&&last.bot<=m.vh+0.5&&m.it.every(x=>!x.cut),tag+'TC-HM21g the sheet ends on the screen with nothing to scroll and no row cut (its last row '+(last&&last.t)+' ends at '+(last&&last.bot)+' of '+m.vh+'; the sheet is '+m.sh+' in '+m.ch+')',{sh:m.sh,ch:m.ch,rows:m.it.map(x=>x.t+' '+x.h)});}
    if(b){L.say(b.errs.length===0,tag+'TC-HM21k zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}}};
const play=async()=>{for(const geo of ['kunal761','se']){
  await walk(geo,'Play, the More sheet in a game against the computer',async(b)=>{await P.states['cpu-more'](b);},['Take back a move','Review this game'],['Take back a move','Review this game']);
  await walk(geo,'Play, the More sheet after the game',async(b)=>{await P.states['cpu-resigned-more'](b);},['Review this game'],['Review this game']);
  await walk(geo,'Pass & Play',async(b)=>{await P.states['pp-1'](b);},['Pass & Play'],[]);
  {const tag=GEO[geo]+', Play, right after a loss to the computer: ';let b=null,err='',m=null;   // TC-HM21f
    try{b=await L.launch(L.geoOpts({geo,dev:false,name:'g559-strength-'+geo,store:{ct_pool:'3'}}));await P.states['cpu-resigned'](b);
      for(let i=0;i<20&&!m;i++){m=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-opening"]');if(!e)return null;const t=(e.innerText||'').trim();if(!/ is now \d+, a little (easier|harder)$/.test(t))return null;const q=e.getBoundingClientRect();return {t,w:+q.width.toFixed(1),h:+q.height.toFixed(1),sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight,ws:getComputedStyle(e).whiteSpace,words:(document.body.innerText||'').replace(/\s+/g,' ')};});if(!m)await b.settle(150);}}
    catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
    L.say(!!m,tag+'TC-HM21c DENOMINATOR the top row carries the line about the opponent\'s new number'+(err?' - '+err:'')+(m?': "'+m.t+'"':''),{err});
    if(m){L.say(/^\u25bc \S+ is now \d{3,4}, a little easier$/.test(m.t)&&!/Elo|[Ss]trength/.test(m.t),tag+'TC-HM21f it names the opponent and the new number, and says the next game is a little easier: "'+m.t+'"',m.t);
      L.say(m.sw<=m.cw+1&&m.sh<=m.ch+1,tag+'TC-HM21f the line is whole in its slot ('+m.sw+' in '+m.cw+' wide, '+m.sh+' in '+m.ch+' tall, white-space '+m.ws+')',m);}
    if(b){L.say(b.errs.length===0,tag+'TC-HM21k zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}}}};
const COACH=new RegExp(H.COACH_LINE+'|'+H.COACH_DOOR,'u'),toCoach=async(b,x)=>{await b.open();await b.settle(1000);await H.fresh(b,x);await H.tapBtn(b,COACH,1500);};   /* by the coach line, or by the door in the foot row where Home has no room for the line (a new player's at 320x568, WB6); x: what fresh leaves in the store */
const planName=async()=>{
  for(const geo of ['kunal761','se','w360h672']){const tag=(GEO[geo]||'360x672')+', the plan with the Scandinavian Defense on it: ';let b=null,err='',m=null;   // TC-HM21i
    try{b=await L.launch(L.geoOpts({geo,dev:false,name:'g559-plan-'+geo,store:{ct_pool:'3',ct_coachtargets:JSON.stringify(['Scandinavian Defense']),ct_lessonplace:JSON.stringify({'Scandinavian Defense':{}}) /* HM22: as above */}}));await toCoach(b);await H.tapBtn(b,/MASTERY PLAN/i,900);
      m=await b.page.evaluate(()=>{const B=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>1),run=B.find(x=>/^Practice$/.test((x.innerText||'').trim()));if(!run)return null;run.scrollIntoView({block:'center'});const row=run.parentElement;
        const nm=[...row.querySelectorAll('span')].filter(x=>/^Scandinavian Defense$/.test((x.innerText||'').replace(/\s+/g,' ').trim())||/^Scandinavian Defense$/.test((x.textContent||'').trim())).pop();if(!nm)return null;const g=document.createRange();g.selectNodeContents(nm);const q=[...g.getClientRects()].filter(z=>z.width>0.5),r=run.getBoundingClientRect(),w=row.getBoundingClientRect();
        const t=[...nm.childNodes].find(c=>c.nodeType===3),broken=[];for(const w of (t?t.data:'').matchAll(/\S+/g)){g.setStart(t,w.index);g.setEnd(t,w.index+w[0].length);if(new Set([...g.getClientRects()].filter(z=>z.width>0.5).map(z=>Math.round(z.top))).size!==1)broken.push(w[0]);}
        return {broken,words:(t?t.data:'').split(/\s+/).length,right:+Math.max(...q.map(z=>z.right)).toFixed(1),lines:new Set(q.map(z=>Math.round(z.top))).size,run:[+r.left.toFixed(1),+r.right.toFixed(1),+r.height.toFixed(1)],row:[+w.left.toFixed(1),+w.right.toFixed(1),+w.height.toFixed(1)]};});}
    catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
    L.say(!!m,tag+'TC-HM21i DENOMINATOR the lesson stands on the plan with its button'+(err?' - '+err:''),{err});
    if(m)L.say(m.right<=m.run[0]+0.5&&m.run[1]<=m.row[1]+0.5&&m.run[2]>=43.5,tag+'TC-HM21i its name ends at '+m.right+', before its button at '+m.run[0]+' ('+m.lines+' lines, the row '+m.row[2]+' tall)',m);
    if(m)L.say(m.words===2&&!m.broken.length,tag+'TC-HM21i and each of its '+m.words+' words stands whole on one line'+(m.broken.length?', NOT: '+m.broken.join(', '):''),m);
    if(b){L.say(b.errs.length===0,tag+'TC-HM21k zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}}};
const coach=async()=>{for(const geo of ['kunal761','se']){
  await walk(geo,'the coach\'s page',async(b)=>{await toCoach(b);},['Practice the openings you know, move by move','Open it and pick 5 lessons you want to learn.'],[]);
  await walk(geo,'the coach\'s Mastery plan, open',async(b)=>{await toCoach(b);await H.tapBtn(b,/MASTERY PLAN/i,900);},['(every line of each played once with no mistakes) to reach the next level','King\u2019s pawn first (1.e4)','Queen\u2019s pawn first (1.d4)','Choose lessons for me (5)'],['Choose lessons for me (5)']);
  await walk(geo,'the coach\'s Mastery plan with a lesson on it',async(b)=>{await toCoach(b);await H.tapBtn(b,/MASTERY PLAN/i,900);},['Practice','learned at this level'],['Practice'],{ct_coachtargets:JSON.stringify(['Italian Game']),ct_lessonplace:JSON.stringify({'Italian Game':{}})});   // HM22: opened on this phone before, so its button reads Practice; Learn, on a lesson never opened, is gate 579's
  await walk(geo,'Train your openings with a lesson due again',async(b)=>{await toCoach(b,KNOWN);await H.tapBtn(b,/Train your openings/,1200);await b.settle(500);},['1 learned \u00b7 1 to repeat','Time to repeat','1/10 clean runs','Good openings to start with'],['1 learned \u00b7 1 to repeat','Time to repeat','1/10 clean runs','Good openings to start with']);
  {const tag=GEO[geo]+', Train your openings: ';let b=null,err='',m=null;   // TC-HM21h
    try{b=await L.launch(L.geoOpts({geo,dev:false,name:'g559-train-'+geo,store:{ct_pool:'3'}}));await toCoach(b);await H.tapBtn(b,/Train your openings/,1200);await b.settle(600);
      m=await b.page.evaluate(()=>{const t=(document.body.innerText||'').replace(/\s+/g,' ');const top=[...document.querySelectorAll('span')].map(x=>(x.innerText||'').trim()).find(x=>/^\d+\/\d{2,}$/.test(x))||'';
        const rows=[...document.querySelectorAll('span')].map(x=>(x.innerText||'').trim()).filter(x=>/^\d+\/\d+$/.test(x)&&x!==top);return {t,top,rows,title:[...document.querySelectorAll('[data-ct="top-title"],span,div')].some(x=>(x.innerText||'').trim()==='Train your openings'&&x.getBoundingClientRect().width>1)};});}
    catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
    const up=!!m&&/What you have learned so far/i.test(m.t)&&/Good openings to start with/i.test(m.t)&&/then practice it\./.test(m.t)&&/Not started/.test(m.t)&&m.title;
    L.say(up,tag+'TC-HM21c DENOMINATOR the page is up, titled Train your openings, and reads "What you have learned so far", "Good openings to start with", "then practice it." and "Not started"'+(err?' - '+err:''),{err,top:m&&m.top});
    if(m){const old=OLD.map(r=>(r.exec(m.t)||[''])[0]).filter(Boolean);L.say(old.length===0,tag+'TC-HM21d none of the old words is painted'+few(old),old);
      const sum=m.rows.reduce((a,x)=>a+(+x.split('/')[1]),0),tot=+(m.top.split('/')[1]||0);
      L.say(tot>100&&m.rows.length>=6&&sum===tot&&/Gambits & Traps/.test(m.t),tag+'TC-HM21h the rows add up to the count at the top: '+m.rows.join(' + ')+' is '+sum+' of '+m.top+', with a row for Gambits & Traps',{top:m.top,rows:m.rows});}
    if(b){L.say(b.errs.length===0,tag+'TC-HM21k zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}}}};
const toMenu=async(b)=>{await b.open();await b.settle(600);await b.tapCt('home-menu',800);};
const menu=async()=>{for(const geo of ['kunal761','se']){
  await walk(geo,'the menu',toMenu,['Sign in to keep your progress on all your devices.'],[]);
  await walk(geo,'Look and feel',async(b)=>{await M.states['menu-look'](b);},['Raised squares & texture||Raised squares'],['Raised squares & texture||Raised squares']);
  await walk(geo,'the menu, Coach look open',async(b)=>{await toMenu(b);await M.openCoach(b);await b.settle(400);},['Professor','Trainer'],[]);}};

// a phone held sideways, 568x320: the smallest of them, so the one where a longer word has the least room
const side=async()=>{const g='w568h320';
  await walk(g,'Home for a new player who knows how the pieces move',async(b)=>{await b.open();await H.fresh(b,{ct_firststeps:{l:0,s:0,d:[],k:1}});},['A lesson, puzzle or drill counts for your streak','890 puzzles, easy to hard||890 puzzles','Learn from your own games||Review your games'],[...(g==='w568h320'?[]:['A lesson, puzzle or drill counts for your streak'])/* the day's card is 187 wide there, beside the new player's (WB6): whole, on two lines */,'890 puzzles, easy to hard||890 puzzles','Learn from your own games||Review your games']);
  await walk(g,'a lesson before its first move is shown',async(b)=>{await D.states['demo-m0'](b);},['Tap the round play button to watch'],[]);
  await walk(g,'practice, before the first move',async(b)=>{await D.states['practice-m0'](b);},['You can use a hint, but then this try does not count.'],[]);
  await walk(g,'the Puzzles page',async(b)=>{await Z.states['roadmap'](b);},['0 of 8 ranks reached','0 points'],['0 of 8 ranks reached','0 points']);
  await walk(g,'a puzzle after Show move',async(b)=>{await Z.states['train-show'](b);},['The two squares are lit.'],[]);
  await walk(g,'the mistakes drill',toDrill,['Practice mistakes'],['Practice mistakes'],TWO);
  await walk(g,'the Review list, Add games open',async(b)=>{await R.states['list-stored'](b);await R.openAdd(b);await b.settle(400);},['From Chess.com or Lichess'],['From Chess.com or Lichess'],asked());
  await walk(g,'Play, the More sheet in a game against the computer',async(b)=>{await P.states['cpu-more'](b);},['Take back a move','Review this game'],['Take back a move','Review this game']);
  await walk(g,'the coach\'s page',async(b)=>{await toCoach(b);},['Practice the openings you know, move by move'],[]);
  await walk(g,'Look and feel',async(b)=>{await M.states['menu-look'](b);},['Raised squares & texture||Raised squares'],['Raised squares & texture||Raised squares']);};

L.run(async()=>{const B={bundle,pages,home,learn,puzzles,drill,review,play,coach:async()=>{await coach();await planName();},menu,side};for(const k of Object.keys(B))if(on(k))await B[k]();},'559-one-name-for-one-thing-and-words-a-newcomer-knows');
