'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19), 320x568 (se), the phone sideways (w667h375) and an iPad upright (w820h1180): the four where the tiles of Home have four different sizes. The words of the files, the
//   lists and the worker do not depend on the size (block node). The coach's page and the open Coach look are read in a computer's window (1440x900) too.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: every place of PLACES below, on its own screen, with the pictures there, refused, held back for four seconds, never answered, and with the line cut after a first start (the real worker); the three styles.
//   NEVER VISITS: Safari, a real phone, the pictures' colors on a real screen; the pages of other jobs that three of his pictures are made for and that draw no sign yet (3 minutes, Your week, You and one opponent, Your openings).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/632-his-carved-icons.js - HIS CARVED ICONS TAKE THE PLACE OF THE SIGNS THE APP DREW. HM28, TC-HM28a.., story US-R448.
//
// WHY [batch 18, jobs/his-carved-icons-in-the-app-2026-12-24; his answer to question 333, 6:51pm ET on Thu 24 Dec 2026: "so much better", yes, and the other sheets in the same style]: he made pictures for the signs of
// the app. They stand beside the app as files, the worker keeps them, and the place of each keeps its size and its room.
//  TC-HM28a (node) the program's table, the worker's list, the host's list and the folder name the same files; each is a square picture of his with clear corners, its name ends with its number, none is in the program.
//  TC-HM28b (node) the worker keeps each behind the app and before the engine, asks for none again under the same name, and one that is not there stops nothing and is asked for at the next opening.
//  TC-HM28c (node) every sign that a picture takes the place of is counted in the program: one more than the list of places has is a place nobody has put on it.
//  TC-HM28d each place shows his picture: in, whole, inside the screen, at the middle of the place it had, and no larger than 1.2 of its own pixels.
//  TC-HM28e nothing moves: every word, button, named part and painted box stands where it stands with the signs of before, and each tile has the size it had.
//  TC-HM28f no picture in a second frame: its tile has no color ramp, no rim and no gloss of before, and one shadow.
//  TC-HM28g (must not) no sign of before is painted at a place that has its picture, nor anywhere else on that screen for the same thing.
//  TC-HM28h the names of the buttons for a screen reader are what they were.
//  TC-HM28i a picture that does not come leaves the sign of before; one that nobody answers does so after 8 seconds, and takes its place when it comes after all.
//  TC-HM28j Home is drawn while the pictures are still on their way: each tile shows the ground of its picture, no sign of before flashes up, and nothing moves when they come.
//  TC-HM28k with the line cut after the first start the app opens and all of them show.
//  TC-HM28l in each of the three styles.
//  TC-HM28m the coach (his answer to question 344): the elephant for whoever has not chosen and for whoever had one of the four men drawn before, the owl for whoever had the owl; one chosen in the menu stands on the
//           coach's page, there twice, also after the app was closed.
//  TC-HM28q the menu, Coach look, open: five portraits of 50 points, each with its name on one line of 12 points or more, the one that is on marked.
//  TC-HM28r the coach's page is of one style: his portrait 72 points, the medal of the mastery plan 38, the pictures of the rows 50 in rows as tall as they were, those of Today's plan 30 with 10 points to the words.
//  TC-HM28s a player who has no photo of his own is the pawn: on the door to his account, in his account, in the menu and in the list of his friends; one who has a photo is not.
//  TC-HM28t (must not) the bullseye stands nowhere: not in the program, on no page, in no text the cloud sends, not in the store and not on the website.
//  TC-HM28u the second cut of 432 pixels is asked for where a tile draws more than 288, and only there.
//  TC-HM28n the screen where he chooses an opponent: the portraits are 88 points on his phone, three in the first row and two under them, name and Elo under each; Start game is in sight on a 320 by 568 phone,
//           whoever is chosen; beside a game the portrait has the size it had.
//  TC-HM28o the road of Puzzles: the medal stands where the disc stood, with no check mark on it; a rank not reached yet is the same medal in grey, and the one he is in has its ring.
//  TC-HM28p Achievements: each badge is 72 points, the ones not earned are the same badge in grey with no lock, and the page scrolls to its last one.
//  TC-HM28z zero app errors.
// CT_G632_ONLY=<blocks> runs some (node, on, off, asked, slow, line, styles, look, coach, photo), CT_G632_GEOS=<names> some sizes, CT_G632_SCREENS=<names> some screens (parts of a run); CT_SW=<path> reads another sw.js (the control).
// CONTROL-RECORD: f2ae057e 2026-12-24 total=10 red=1 scope=env:CT_G632_ONLY=on,off,CT_G632_GEOS=se,CT_G632_SCREENS=home,trial:00437b2cb8f7 how=the break a-picture-stands-in-a-second-frame (the tile keeps its color ramp and its rim: TC-HM28f)
// CONTROL-RECORD: f2ae057e 2026-12-24 total=10 red=2 scope=env:CT_G632_ONLY=on,off,CT_G632_GEOS=se,CT_G632_SCREENS=home,trial:92a90c2ab5f6 how=the break a-picture-pushes-its-row (in a row the picture stands beside the room of the sign: TC-HM28d and e)
// CONTROL-RECORD: f2ae057e 2026-12-24 total=10 red=1 scope=env:CT_G632_ONLY=on,off,CT_G632_GEOS=se,CT_G632_SCREENS=home,trial:a00060e3dc1d how=the break a-lost-picture-leaves-a-hole (a refused picture is not noticed: TC-HM28i)
// CONTROL-RECORD: f2ae057e 2026-12-24 total=10 red=1 scope=env:CT_G632_ONLY=on,off,CT_G632_GEOS=se,CT_G632_SCREENS=home,trial:023929076bd7 how=the break the-old-sign-shines-through (the sign of before is painted under the picture: TC-HM28g)
// CONTROL-RECORD: f2ae057e 2026-12-24 total=7 red=4 scope=env:CT_G632_ONLY=node,CT_SW=sw.js@632-the-worker-keeps-no-picture how=the break the-worker-keeps-no-picture (sw.js does not ask for the pictures: TC-HM28a and b three times)
// CONTROL-RECORD: f2ae057e 2026-12-24 total=11 red=4 scope=env:CT_G632_ONLY=on,off,CT_G632_GEOS=se,CT_G632_SCREENS=puzzles,trial:f0f93318a2c1 how=the break the-road-keeps-its-discs (the road goes on drawing the discs with their check marks: TC-HM28d, f, g and o)
// CONTROL-RECORD: f2ae057e 2026-12-24 total=9 red=1 scope=env:CT_G632_ONLY=on,CT_G632_GEOS=se,CT_G632_SCREENS=review,week,achv,trial:1f76d0d2ee8f how=the break a-badge-not-earned-is-in-color (a badge he has not earned is in its colors: TC-HM28p)
// CONTROL-RECORD: f2ae057e 2026-12-24 total=5 red=1 scope=env:CT_G632_ONLY=asked,CT_G632_GEOS=kunal761,trial:3541d0ab2ac9 how=the break the-portraits-are-small (the portraits are 40 points: TC-HM28n)
// CONTROL-RECORD: 0dbc641e 2026-12-24 total=4 red=1 scope=env:CT_G632_ONLY=coach,CT_G632_GEOS=kunal761,trial:1b0d6cec38a8 how=the break the-pictures-make-the-rows-taller (on the coach's page the pictures of 50 take 50 points of their rows, which are 8 points taller: TC-HM28r)
// CONTROL-RECORD: 0dbc641e 2026-12-24 total=6 red=1 scope=env:CT_G632_ONLY=on,CT_G632_GEOS=kunal761,CT_G632_SCREENS=discover,trial:bc26935f12f5 how=the break a-large-tile-keeps-the-small-cut (Discover's four cards show 288 pixels on 390 and never ask for the cut of 432: TC-HM28d, u)
// CONTROL-RECORD: 1ba7e123 2026-12-24 total=11 red=8 scope=env:CT_G632_ONLY=look,trial:3d2c3c4d3b91 how=the break a-coach-drawn-before-is-kept (the word an older app stored is kept as it is: TC-HM28m for side, recede, bald and comb, and the menu's list falls over; the owl and nobody's choice stay green)
// CONTROL-RECORD: 1ba7e123 2026-12-24 total=5 red=1 scope=env:CT_G632_ONLY=photo,trial:0e154e4ee93a how=the break the-door-keeps-the-bust (signed in with no photo the door shows the gray bust: TC-HM28s)
// CONTROL-RECORD: 1ba7e123 2026-12-24 total=8 red=2 scope=env:CT_G632_ONLY=node,trial:fcc73245a7c1 how=the break the-bullseye-is-back-in-a-goal (a strategy lesson's goal begins with the bullseye: TC-HM28t and c)
// CONTROL-RECORD: 05642fd2 2026-12-24 total=4 red=1 scope=env:CT_G632_ONLY=coach,CT_G632_GEOS=se,trial:5fc82307fcec how=the break five-coaches-in-one-row-on-a-small-phone (on a 320 wide phone the five portraits of 50 stand in fifths of 49: TC-HM28q)
const fs=require('fs'),path=require('path');
const L=require('../lib'),{standIn}=require('../drive/stand-in-account');const SWD=require('../drive/worker'),MD=require('../drive/menu'),PL=require('../drive/play'),PZ=require('../drive/puzzles'),RV=require('../drive/review');
const ONLY=process.env.CT_G632_ONLY||'',on=(k)=>!ONLY||ONLY.split(',').includes(k);
const GEOS=(process.env.CT_G632_GEOS||'kunal761,se,w667h375,w820h1180').split(',');
const ROOT=path.join(__dirname,'..','..'),APP=process.env.CT_APP||path.join(ROOT,'app.js'),SW=process.env.CT_SW||path.join(ROOT,'sw.js');
const read=(f)=>fs.readFileSync(path.join(ROOT,f),'utf8'),J=JSON.stringify,some=(l)=>l.length?l.slice(0,5).join(', '):'none';
const day=(n)=>{const d=new Date(Date.now()+n*86400000);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
// a player with something at every place: three days in a row, today among them (the coach's row warns of a streak at risk otherwise), five puzzles in a row, a lesson to go on with, 24 puzzles solved, so that he is
// past the first rank and In your head is open; for the screens of Review his own games too, with mistakes in them, and four badges
const STORE={ct_pool:'3',ct_libmig549:'1',ct_libmig550:'1',ct_daily:{date:day(0),count:1,streak:3},ct_lastlesson:'0',ct_lastlessonname:'Italian Game',
  'chesstrainer.progress.v1':{solved:Object.fromEntries(Array.from({length:24},(_,i)=>['g'+i,1])),streak:5,streakAt:Date.now(),best:9,xp:240,online:0,onlineIds:{}}};

// one line of one opening is learned: the row Train your openings stands over the list of openings from then on
const LEARNED={ct_learnprog:{'Italian Game':{learned:true,days:['2026-12-01'],bseq:1}},ct_train:{'Italian Game':{learned:true,reps:1,last:Date.UTC(2026,11,1,12),due:Date.UTC(2026,11,2,12)}}};

// two moves he missed, so that the drill of his mistakes can start
const MISSED={ct_mymistakes:[['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','b2b7'],['4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','c2c7']].map(([fen,uci],i)=>({fen,uci,label:'Blunder',played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Blunder',drop:25}}))};

/* THE LIST OF PLACES [the job's point 4: "read by a list of every place that draws one"]. id: the row of the list. k: the picture. on: the screen. at: how the place is found, in the page. tile: the picture fills a tile
   (its box is the tile's); without it the picture stands over the middle of the sign's own room in a row, dx and dy beside it where a word or the edge of the line is near. px: its side on his phone, as he saw or asked for it. ink: how clear it is at least, where what it stands for is not there yet (nothing to practice, a badge not earned). not: the size at which the place has no room for a picture, as before.
   sheet: the sheet it is of. own: an svg of its own stands in the tile (the ring of a rank). */
const BADGES=['pz1','pz25','pz100','streak10','day3','op1','op5','rv1','rv10','br1'],BOTS=['pip','rosa','milo','astrid','viktor'],COACHES=['Elephant','Professor','Teacher','Trainer','Owl'];
const FACE='[...q("[data-ct=pbar-top]").querySelectorAll("div")].find(e=>getComputedStyle(e).overflow==="hidden"&&Math.abs(e.getBoundingClientRect().width-e.getBoundingClientRect().height)<.1&&e.getBoundingClientRect().width>20)';   // the picture before the name in the bar over the board
const PLACES=[
  {id:'H1',sheet:'home',k:'discover',on:'home',tile:1,at:'q("[data-ct=tile-ic-learn]").parentElement'},
  {id:'H2',sheet:'home',k:'puzzles',on:'home',tile:1,at:'q("[data-ct=tile-ic-puzzle]").parentElement'},
  {id:'H3',sheet:'home',k:'review',on:'home',tile:1,at:'q("[data-ct=tile-ic-analyze]").parentElement'},
  {id:'H4',sheet:'home',k:'play',on:'home',tile:1,at:'q("[data-ct=tile-ic-play]").parentElement'},
  {id:'H5',sheet:'home',k:'coach',on:'home',px:35,at:'(b(/Your coach: today.s plan/)||q("[data-ct=home-coach-door]")).children[0]'},
  {id:'H10',sheet:'home',k:'streak',on:'home',px:24,at:'q("[data-ct=home-today]").querySelector("span")'},
  {id:'H7',sheet:'coach',k:'coach-elephant',on:'coach',tile:1,px:72,at:'t(/^I.ll guide your training/).parentElement.children[0]'},
  {id:'H9',sheet:'coach',k:'coach-elephant',on:'coach',tile:1,px:50,over:4,if:'b(/Coach.s pick/)',at:'b(/Coach.s pick/).children[0]'},
  {id:'H14a',sheet:'home',k:'puzzles',on:'coach',px:30,at:'t(/^(\\d of 3 today|Today \\d of 3): .* to go/).parentElement.children[0]'},
  {id:'H14b',sheet:'home',k:'review',on:'coach',px:30,at:'t(/^(Add|Review) one of your games/).parentElement.children[0]'},
  {id:'H15',sheet:'home',k:'coach',on:'account',dy:-1,at:'t(/^Your Coach and the full mastery plan$/).parentElement.children[0]'},
  {id:'H11',sheet:'home',k:'streak',on:'puzzles',dx:-1.5,at:'t(/Today( done!)? · 3-day streak$/)'},
  {id:'H12',sheet:'home',k:'streak',on:'puzzles',dx:-1.5,at:'q("[data-w=streak]").children[0]'},
  {id:'H13',sheet:'home',k:'streak',on:'solve',dy:1,if:'/\\u{1F525}/u.test(document.body.innerText)',at:'h(/\\u{1F525}/u)'},
  {id:'C1',sheet:'learn',k:'openings',on:'coach',tile:1,px:50,over:4,at:'b(/Continue where you left off/).children[0]'},
  {id:'C2',sheet:'ranks',k:'rank0',on:'coach',tile:1,px:38,at:'b(/Mastery plan/i).children[0]'},
  ...COACHES.map((x,i)=>({id:'H8'+i,sheet:'coach',k:'coach-'+x.toLowerCase(),on:'menu',tile:1,px:50,at:'b(/^'+x+'$/).children[0]'})),
  {id:'L1',sheet:'learn',k:'openings',on:'discover',tile:1,at:'q("[data-ct=disc-ic-openings]").parentElement'},
  {id:'L2',sheet:'learn',k:'gambits',on:'discover',tile:1,at:'q("[data-ct=disc-ic-gambits]").parentElement'},
  {id:'L3',sheet:'learn',k:'endgames',on:'discover',tile:1,at:'q("[data-ct=disc-ic-endgames]").parentElement'},
  {id:'L4',sheet:'learn',k:'tactics',on:'discover',tile:1,at:'q("[data-ct=disc-ic-tactics]").parentElement'},
  {id:'L5',sheet:'learn',k:'first',on:'discover',tile:1,at:'q("[data-ct=disc-ic-first]").parentElement'},
  {id:'L6',sheet:'learn',k:'notation',on:'discover',tile:1,at:'q("[data-ct=disc-ic-notation]").parentElement'},
  {id:'L7',sheet:'learn2',k:'great',on:'discover',tile:1,at:'q("[data-ct=disc-ic-great]").parentElement'},
  {id:'L8',sheet:'learn',k:'gambits',on:'gambits',if:'all("span").some(e=>own(e)==="Gambits & Traps"&&e.previousElementSibling)',at:'all("span").find(e=>own(e)==="Gambits & Traps"&&e.previousElementSibling).previousElementSibling'},
  {id:'L9',sheet:'learn',k:'gambits',on:'gambits',at:'all("span").filter(e=>/^\\u2694/.test(own(e))&&!e.closest("button")&&!(e.nextElementSibling&&own(e.nextElementSibling)==="Gambits & Traps"))[0]'},
  {id:'L10',sheet:'learn',k:'notation',on:'coach',tile:1,px:50,over:4,at:'b(/Read chess notation/).children[0]'},
  {id:'L11',sheet:'home',k:'discover',on:'coach',px:30,at:'t(/^Learn your first opening/).parentElement.children[0]'},
  {id:'L12a',sheet:'learn',k:'gambits',on:'slate',at:'b(/^\\S+ Gambits$/)'},
  {id:'L12b',sheet:'learn',k:'openings',on:'slate',at:'b(/^\\S+ Openings$/)'},
  {id:'L13a',sheet:'learn2',k:'yours',on:'coach',tile:1,px:50,over:4,at:'b(/Train your openings/).children[0]'},
  {id:'L13b',sheet:'learn2',k:'yours',on:'openings',tile:1,at:'q("[data-ct=lib-train]").children[0].children[0]'},
  {id:'L8b',sheet:'learn',k:'openings',on:'openings',if:'all("span").some(e=>own(e)==="Openings"&&e.previousElementSibling&&e.previousElementSibling.textContent==="\u{1F680}")',at:'all("span").find(e=>own(e)==="Openings"&&e.previousElementSibling).previousElementSibling'},
  {id:'T1',sheet:'train',k:'mistakes',on:'review',tile:1,not:'se',ink:.44,at:'q("[data-ct=mistakes-tile] [data-ct=prac-pic]").children[0]'},
  {id:'T2',sheet:'train',k:'brilliant',on:'review',tile:1,not:'se',at:'q("[data-ct=bril-tile] [data-ct=prac-pic]").children[0]'},
  {id:'T3',sheet:'train',k:'spots',on:'review',tile:1,not:'se',at:'q("[data-ct=spots-tile] [data-ct=prac-pic]").children[0]'},
  {id:'T4',sheet:'train',k:'twice',on:'puzzles',at:'q("[data-ct=twice-door]").children[0]'},
  {id:'T5',sheet:'train',k:'head',on:'puzzles',at:'q("[data-ct=pz-head]").children[0]'},
  {id:'T8',sheet:'train',k:'mistakes',on:'drill',dy:1,if:'/\\u{1F50E}/u.test(top.innerText)',at:'q("[data-ct=drill-count-kind]")'},
  {id:'R1',sheet:'ranks',k:'rank1',on:'puzzles',at:'q("[data-w=icon]")'},
  ...[0,1,2,3,4,5,6,7].map(i=>({id:'R2'+i,sheet:'ranks',k:'rank'+i,on:'puzzles',tile:1,own:1,px:96,at:'all("[data-ct=pz-road] button")['+i+']'})),
  {id:'R3',sheet:'ranks',k:'rank1',on:'solve',dy:1,if:'all("img[data-cv^=rank]").length||/\\u265f\\ufe0f? Apprentice/.test(document.body.innerText)',at:'h(/Apprentice \\d+\\/\\d+/)'},
  {id:'R4',sheet:'ranks',k:'rank0',on:'rankup',at:'q("[data-ct=pz-celebrate]").children[0].children[6]'},
  {id:'R5',sheet:'ranks',k:'rank1',on:'rankup',at:'q("[data-ct=pz-rank-next]")'},
  ...BADGES.map((x,i)=>({id:'B1'+i,sheet:'badges',k:'badge-'+x,on:'achv',px:72,ink:.61,at:'all("[data-ct=achv-badge]")['+i+']'})),
  {id:'B2',sheet:'badges',k:'badge-pz1',on:'week',at:'q("[data-ct=week-badges]").children[2].children[0]'},
  ...BOTS.map((x,i)=>({id:'O1'+i,sheet:'bots',k:'bot-'+x,on:'bots',tile:1,px:88,at:'all("[data-ct=bot-row] button")['+i+'].children[0]'})),
  {id:'O2',sheet:'bots',k:'bot-pip',on:'cpu',tile:1,px:38,not:'w667h375',at:FACE},
  {id:'O3',sheet:'bots',k:'bot-computer',on:'cpunone',tile:1,px:38,not:'w667h375',at:FACE},
  {id:'N1',sheet:'newgame',k:'game-online',on:'setup',tile:1,at:'b(/^Online$/).children[0]'},
  {id:'N2',sheet:'newgame',k:'game-computer',on:'setup',tile:1,at:'b(/^Computer$/).children[0]'},
  {id:'N3',sheet:'newgame',k:'game-human',on:'setup',tile:1,at:'b(/^Pass & Play$/).children[0]'},
  {id:'N4',sheet:'newgame',k:'game-friends',on:'setup',tile:1,at:'b(/Friends$/).children[0]'},
  {id:'N5',sheet:'newgame',k:'game-nearby',on:'setup',tile:1,at:'b(/Play nearby$/).children[0]'},
  {id:'N6',sheet:'newgame',k:'game-tourney',on:'setup',tile:1,at:'b(/Tournaments$/).children[0]'},
  {id:'N7a',sheet:'newgame',k:'game-human',on:'cpumenu',at:'q("[data-ct=setup-opp-human]")'},
  {id:'N7b',sheet:'newgame',k:'game-computer',on:'cpumenu',at:'q("[data-ct=setup-opp-computer]")'},
  {id:'N7c',sheet:'newgame',k:'game-online',on:'cpumenu',at:'q("[data-ct=setup-opp-online]")'},
  {id:'N8',sheet:'newgame',k:'game-online',on:'online',at:'t(/^\\S+ Play (a friend )?online$/)'},
  {id:'N9',sheet:'newgame',k:'game-human',on:'passplay',if:'/\\u{1F465}/u.test(top.innerText)',at:'h(/\\u{1F465}/u)'},
];
// NO LARGER THAN 1.2 OF ITS OWN PIXELS, on any of the four sizes: the four doors of Home and the four large cards of Discover have a second cut of 432 for it
// what stands for the same things as the pictures and is not to be painted beside them: the signs of the places above, on each screen; nothing where a screen draws none of them
const OLD={home:'\u{1F4D6}\u{1F9E9}\u{1F4C8}\u265F\u{1F52D}\u{1F50D}\u{1F4DC}\u{1F5DD}\u{1F6E1}\u2694\u{1F393}\u{1F525}',coach:'\u{1F989}\u{1F52D}\u{1F9E9}\u{1F4E5}\u{1F4CA}\u{1F9D7}\u{1F393}\u{1F4DA}\u{1F524}\u{1F3AF}\u{1F4CB}\u21A9',discover:'\u{1F680}\u2694\u{1F451}\u{1F4A1}\u{1F463}\u{1F524}',gambits:'\u2694',openings:'\u{1F680}\u{1F3AF}',slate:'\u{1F5E1}\u{1F4D6}',account:'\u{1F9E0}\u{1F393}',puzzles:'\u{1F3AF}\u{1F525}\u{1F440}\u{1F9E0}\u{1F331}\u265F\u265E\u265D\u265C\u265B\u{1F451}\u{1F3C6}\u2713',solve:'\u{1F3AF}\u{1F525}\u{1F331}\u265F',menu:'\u{1F393}',review:'\u{1F3AF}\u{1F50E}',week:'',achv:'\u{1F9E9}\u{1F3AF}\u{1F3C6}\u{1F525}\u{1F4C5}\u{1F4DA}\u{1F9E0}\u{1F50D}\u{1F4CA}\u{1F48E}\u{1F512}',setup:'\u{1F465}\u{1F4CD}\u{1F3C6}\u{1F310}\u{1F916}',bots:'\u{1F916}',cpu:'\u{1F916}',cpunone:'\u{1F916}',cpumenu:'\u{1F465}\u{1F310}\u{1F916}',online:'\u{1F310}',drill:'\u{1F50E}',passplay:'\u{1F465}',rankup:'\u{1F331}\u265F\u265E'};

// ── in the page: the screen on top, its places, its words, buttons, named parts and painted boxes ──
const READ=(o)=>{const r2=(n)=>Math.round(n*100)/100;
  const vis=(e)=>{for(let x=e;x&&x!==document;x=x.parentElement){const s=getComputedStyle(x);if(s.display==='none'||s.visibility==='hidden')return false;}return true;};
  const ink=(e)=>{let a=1;for(let x=e;x&&x!==document;x=x.parentElement)a*=parseFloat(getComputedStyle(x).opacity);return a;};
  const top=o.menu?document.querySelector('[data-ct="menu-sheet"]'):([...document.querySelectorAll('div')].filter(d=>d.style.position==='fixed'&&+d.style.zIndex>=300&&d.getBoundingClientRect().height>innerHeight*.8&&d.getBoundingClientRect().width>innerWidth*.8&&vis(d)).sort((a,c)=>(+c.style.zIndex)-(+a.style.zIndex))[0]||document.getElementById('root'));
  const all=(s)=>[...top.querySelectorAll(s)].filter(e=>vis(e)&&e.getBoundingClientRect().width>0),q=(s)=>all(s)[0]||null,own=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim();
  const b=(re)=>all('button').find(e=>re.test(own(e)))||null,t=(re)=>all('span,div').filter(e=>re.test(own(e))).pop()||null;
  const h=(re)=>{const w=document.createTreeWalker(top,NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode())if(re.test(n.data)&&vis(n.parentElement)&&n.parentElement.getBoundingClientRect().width>0){let e=n.parentElement;while(e.parentElement&&!e.querySelector('img[data-cv]')&&own(e.parentElement).length<60)e=e.parentElement;return e;}return null;};
  const R=(e)=>{const r=e.getBoundingClientRect();return [r2(r.left),r2(r.top),r2(r.width),r2(r.height)];};
  const holds=[];for(const spot of o.hold||[]){try{const e=eval(spot);if(e)holds.push(e);}catch(x){}}   // the tiles of a page that stands behind this one
  const places=o.places.map(p=>{let e=null;try{if(p.if&&!eval(p.if))return {id:p.id,none:1};e=eval(p.at);}catch(x){}if(!e)return {id:p.id,lost:1};if(p.tile)holds.push(e);
    const im=e.matches&&e.matches('img[data-cv]')?e:e.querySelector('img[data-cv="'+p.k+'"],img[data-cv="'+p.k+'-l"]')||e.querySelector('img[data-cv]'),s=getComputedStyle(e),out={id:p.id,box:R(e),bg:s.backgroundImage,rim:s.borderTopWidth,shade:s.boxShadow,ground:s.backgroundColor,svg:!!e.querySelector('svg'),ring:e.querySelectorAll('svg circle').length};
    if(im){const r=im.getBoundingClientRect(),c=im.parentElement,g=getComputedStyle(c);let cut=null,down=false;for(let x=c.parentElement;x&&x!==document.documentElement;x=x.parentElement){const y=getComputedStyle(x),z=x.getBoundingClientRect();if(/auto|scroll/.test(y.overflowY))down=true;   // from here on it can be brought on the screen
        if((y.overflowX!=='visible'||y.overflowY!=='visible')&&(r.left<z.left-.6||r.right>z.right+.6||(!down&&(r.top<z.top-.6||r.bottom>z.bottom+.6)))){cut=(x.getAttribute('data-ct')||x.tagName)+' '+R(x).join(' ');break;}
        if(y.position==='fixed')break;}   // what a layer stands in does not cut it
      const sg=c.previousElementSibling,sr=sg&&sg.getBoundingClientRect(),z=r.width/(parseFloat(getComputedStyle(c).width)||r.width);   // z: how much larger the page is drawn (an iPad)
     
      let grey=false;for(let x=im;x&&x!==top;x=x.parentElement){if(/grayscale\(1\)/.test(getComputedStyle(x).filter))grey=true;if(x===e)break;}
      Object.assign(out,{grey,k:im.getAttribute('data-cv').replace(/-l$/,''),large:/-l$/.test(im.getAttribute('data-cv')),src:im.getAttribute('src'),pic:R(im),nat:im.naturalWidth,in:im.complete&&im.naturalWidth>0,ink:r2(ink(im)),alt:im.getAttribute('alt'),cut,off:r.left<-.5||r.right>innerWidth+.5,z:r2(z),mid:sr&&sr.width?[r2(((r.left+r.right)/2-(sr.left+sr.right)/2)/z),r2(((r.top+r.bottom)/2-(sr.top+sr.bottom)/2)/z)]:null,under:g.backgroundColor,fit:getComputedStyle(im).objectFit});}
    return out;});
  const inTile=(e)=>!!e.closest('.ct-intro')/* the scene at the start is gate 637's */||holds.some(x=>x===e||x.contains(e)),old=[],words=[],w=document.createTreeWalker(top,NodeFilter.SHOW_TEXT);
  for(let n=w.nextNode();n;n=w.nextNode()){const p=n.parentElement;if(!vis(p))continue;for(const c of n.data)if(o.old.includes(c)&&c!=='\ufe0f'){const g=document.createRange();const i=n.data.indexOf(c);g.setStart(n,i);g.setEnd(n,i+c.length);if(g.getBoundingClientRect().width>0&&ink(p)>.02)old.push(c+' '+own(p.closest('button')||p).slice(0,50));}
    const at=inTile(p);for(const m of n.data.matchAll(/\S+/g)){if(at&&!/[A-Za-z0-9]/.test(m[0]))continue;   // the words in a tile count too, its sign does not
      const g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);const r=g.getBoundingClientRect();if(r.width>.01)words.push([m[0],r2(r.left),r2(r.top),r2(r.width),r2(r.height)].join(' '));}}
  const pic=(e)=>!!e.querySelector(':scope>img[data-cv]')||e.matches('img[data-cv]'),paints=(e)=>{const s=getComputedStyle(e);return s.backgroundColor!=='rgba(0, 0, 0, 0)'||s.backgroundImage!=='none'||s.boxShadow!=='none'||parseFloat(s.borderTopWidth)>0;};
  let earned=[];try{earned=JSON.parse(localStorage.getItem('ct_achv')||'[]');}catch(e){}
  // what a screen reader says of a button that has no name of its own: its words and what its pictures say (their alt), without what is hidden from it
  const said=(e)=>{let t='';const go=(n)=>{for(const c of n.childNodes){if(c.nodeType===3)t+=c.nodeValue;else if(c.nodeType===1&&c.getAttribute('aria-hidden')!=='true'){if(c.tagName==='IMG'){const q=c.hasAttribute('alt')?c.getAttribute('alt'):'a picture without an alt';if(q)t+=' '+q+' ';/* a picture that says nothing leaves nothing, no space either */}else go(c);}}};go(e);return t.replace(/\s+/g,' ').trim();};
  return {places,old,words,earned,buttons:all('button').map(e=>[(e.getAttribute('aria-label')||own(e)).slice(0,70),...R(e)].join(' ')),names:all('button').map(e=>e.getAttribute('aria-label')||said(e)),hooks:all('[data-ct]').filter(e=>!inTile(e)).map(e=>[e.getAttribute('data-ct'),...R(e)].join(' ')),
    boxes:all('div,span,button,svg').filter(e=>!inTile(e)&&!pic(e)&&paints(e)).map(e=>R(e).join(' ')),vw:innerWidth,vh:innerHeight};};
const launch=(geo,name,opt)=>L.launch(L.geoOpts(Object.assign({geo,name:'g632-'+name,dpr:dpr(geo) /* the screen's own pixels: which cut of a picture is asked for depends on them */},opt||{},{store:Object.assign({},STORE,(opt&&opt.store)||{})})));
const wide=(geo)=>(L.GEOS[geo]||{w:0}).w>=700,dpr=(geo)=>wide(geo)?2:3;
// the screens in the order one walk opens them, each from the one before
const GO={home:async(b)=>{await b.settle(500);},
  coach:async(b)=>{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-coach-door"]')||[...document.querySelectorAll('button')].find(x=>/Your coach: today.s plan/.test(x.innerText||''));if(e)e.click();});await b.settle(700);},
  slate:async(b)=>{await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/Mastery plan/i.test(x.innerText||''));if(e)e.click();});await b.settle(500);},
  discover:async(b)=>{await b.open();await b.page.evaluate(()=>document.querySelector('[data-ct="tile-ic-learn"]').closest('button').click());await b.page.waitForSelector('[data-ct="disc-ic-tactics"]',{timeout:8000});await b.settle(1100);},
  gambits:async(b)=>{await b.page.evaluate(()=>document.querySelector('[data-ct="disc-ic-gambits"]').closest('button').click());await b.settle(800);},
  openings:async(b)=>{await b.page.evaluate((o)=>{for(const k in o)localStorage.setItem(k,JSON.stringify(o[k]));},LEARNED);await GO.discover(b);await b.page.evaluate(()=>document.querySelector('[data-ct="disc-ic-openings"]').closest('button').click());await b.settle(800);},
  account:async(b)=>{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="coach-home"]');if(e)e.click();});await b.settle(350);await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.title==='Sign in'||x.title==='Account');if(e)e.click();});await b.settle(700);},
  puzzles:async(b)=>{await b.open();await b.page.evaluate(()=>document.querySelector('[data-ct="tile-ic-puzzle"]').closest('button').click());await b.settle(900);},
  solve:async(b)=>{await b.page.evaluate(()=>document.querySelector('[data-ct="pz-train"]').click());await b.settle(1100);},
  review:async(b)=>{await b.open();await b.tile('Review');await b.settle(1100);},
  drill:async(b)=>{await b.page.evaluate((o)=>{for(const k in o)localStorage.setItem(k,JSON.stringify(o[k]));},MISSED);await b.open();await b.tile('Review');await b.settle(800);await b.page.evaluate(()=>document.querySelector('[data-ct="mistakes-tile"]').click());await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);},
  week:async(b)=>{await b.tapCt('prog-toggle',800);},achv:async(b)=>{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="week-badges"]');if(e)e.click();});await b.settle(900);},
  setup:async(b)=>{await b.open();await PL.states['setup'](b);await b.settle(300);},bots:async(b)=>{await PL.states['setup-bots'](b);},
  cpu:async(b)=>{await PL.states['cpu-m0'](b);await b.settle(400);},cpumenu:async(b)=>{await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='Menu and settings'&&x.getBoundingClientRect().width>0);if(e)e.click();});await b.settle(600);await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="setup-opp-human"]');if(e)e.scrollIntoView({block:'center'});});await b.settle(300);},
  cpunone:async(b)=>{await b.open();await PL.states['setup'](b);await PL.tapStart(b,900);await b.settle(400);},passplay:async(b)=>{await b.open();await PL.states['setup-passplay'](b);await PL.tapStart(b,900);await b.settle(400);},
  online:async(b)=>{await b.open();await PL.states['setup-online'](b);await PL.tapBtn(b,/^Continue/,1200);},rankup:async(b)=>{await PZ.states['rankup'](b);await b.settle(700);},
  menu:async(b)=>{await b.open();await MD.states['menu-discover'](b);await MD.openCoach(b);await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="menu-sheet"] button')].find(x=>/^Elephant$/.test((x.innerText||'').trim()));if(e)e.scrollIntoView({block:'center'});});await b.settle(500);}};
const SCREENS=(process.env.CT_G632_SCREENS||'home,coach,slate,account,puzzles,solve,discover,gambits,openings,review,week,achv,drill,setup,bots,cpunone,cpu,cpumenu,passplay,online,menu,rankup').split(',');
const inNow=(b)=>b.page.waitForFunction(()=>[...document.querySelectorAll('img[data-cv]')].every(i=>i.complete),null,{timeout:6000}).catch(()=>{});
const look=async(b,s,geo)=>{await inNow(b);return b.page.evaluate(READ,{places:PLACES.filter(p=>p.on===s&&p.not!==geo),hold:PLACES.filter(p=>p.tile&&p.on!==s).map(p=>p.at),old:OLD[s]||'',menu:/menu$/.test(s)});};
const walk=async(b,screens,geo)=>{const out={};for(const s of screens||SCREENS){try{await GO[s](b);out[s]=await look(b,s,geo);}catch(e){out[s]={err:String(e&&e.message||e).split('\n')[0].slice(0,160),places:[],old:[],words:[],buttons:[],names:[],hooks:[],boxes:[]};}}return out;};
const refuse=(b)=>b.ctx.route(/\/icons\//,(r)=>r.abort());
const errsOk=(b,T)=>{const e=b.errs.filter(x=>!/ERR_FAILED|ERR_INTERNET_DISCONNECTED|Failed to load resource|Failed to fetch/.test(x));L.say(e.length===0,T+'TC-HM28z zero app errors',e.slice(0,3));};
const TABLE=(()=>{const m=/\nconst CARVED=\{(.*)\};\n/.exec(read('chess.jsx'));return Object.fromEntries([...(m?m[1]:'').matchAll(/'?([\w-]+)'?:\['([\w-]+)','(#[0-9a-f]{6}|none)'(,1)?\]/g)].map(x=>[x[1],{file:x[2],ground:x[3],round:!!x[4]}]));})();
const rgb=(h)=>'rgb('+[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(', ')+')';

const SEEN=new Set();   // the places whose picture was read at one size or more
// a screen with the pictures: every place, the signs of before, the frames
function said(T,geo,s,r){const P=PLACES.filter(p=>p.on===s&&p.not!==geo&&TABLE[p.k]);if(!P.length){L.note('    '+T+'has no place for a picture at this size, as before');return;}const got=r.places.filter(x=>!x.none&&P.some(p=>p.id===x.id)),lost=got.filter(x=>x.lost).map(x=>x.id);
  if(!r.err&&!got.length&&r.places.length){L.note('    '+T+'draws none of its signs at this size, as before ('+P.map(p=>p.id).join(', ')+')');return;}
  for(const x of got)if(x.k)SEEN.add(x.id);
  L.say(!r.err&&got.length>0&&!lost.length,T+'TC-HM28d DENOMINATOR its places are found: '+got.map(x=>x.id).join(' ')+(lost.length?', not '+lost.join(' '):'')+(r.err?' ('+r.err+')':''),{lost,err:r.err});
  const bad=got.filter(x=>!x.lost).filter(x=>{const p=P.find(q=>q.id===x.id);return !(x.k===p.k&&x.in&&x.nat>=200&&x.ink>(p.ink||.98)&&!x.cut&&!x.off&&x.pic[2]===x.pic[3]&&!(p.px&&geo==='kunal761'&&x.pic[2]!==p.px)&&x.pic[2]*dpr(geo)<=x.nat*1.2&&x.large===(!!TABLE[x.k+'-l']&&x.pic[2]*dpr(geo)>288.5)&&(p.tile?[0,1,2,3].every(i=>Math.abs(x.pic[i]-x.box[i])<(p.own&&wide(geo)?1.1:.1)/* the medal reaches over its place's edge of 3, which an iPad draws 4 or 5 wide */):x.mid&&Math.abs(x.mid[0]-(p.dx||0))<.6&&Math.abs(x.mid[1]-(p.dy||0))<.6));});
  L.say(got.length>0&&!bad.length,T+'TC-HM28d each shows his picture, in, whole and in its middle: '+got.filter(x=>!x.lost).map(x=>x.id+' '+x.k+' '+(x.pic||[])[2]).join(', ')+(bad.length?'; NOT SO: '+J(bad.map(x=>({id:x.id,k:x.k,in:x.in,nat:x.nat,pic:x.pic,box:x.box,cut:x.cut,off:x.off,mid:x.mid}))).slice(0,500):''),bad);
  const tiles=got.filter(x=>P.find(q=>q.id===x.id).tile),fr=tiles.filter(x=>x.bg!=='none'||(parseFloat(x.rim)>0&&!P.find(q=>q.id===x.id).own)||/inset/.test(x.shade)||(x.shade.match(/rgba?\(/g)||[]).length>1||(x.svg&&!P.find(q=>q.id===x.id).own));
  if(tiles.length)L.say(!fr.length,T+'TC-HM28f no picture stands in a second frame ('+tiles.length+' tiles: no ramp, no rim, no gloss, one shadow, no drawing under it)',fr);
  L.say(!r.old.length,T+'TC-HM28g no sign of before is painted for what has its picture (painted: '+some(r.old)+')',r.old);
  if(s==='puzzles'){const R=got.filter(x=>/^R2/.test(x.id)),at=R.findIndex(x=>x.ring>0);L.say(R.length===8&&at===1&&R.every((x,i)=>x.grey===(i>at)&&(x.ring>0)===(i===at)),T+'TC-HM28o the road shows eight medals: the rank reached in its colors, the one he is in with its ring, and '+R.filter(x=>x.grey).length+' not reached yet in grey',R.map(x=>[x.id,x.grey,x.ring]));}
  if(s==='achv'){const A=got.filter(x=>/^B1/.test(x.id)),has=(i)=>r.earned.includes(BADGES[i]),n=A.filter((x,i)=>has(i)).length;L.say(A.length===10&&n>0&&n<10&&A.every((x,i)=>x.grey===!has(i)),T+'TC-HM28p of the ten badges the '+n+' he has are in color and the '+(A.length-n)+' he has not are the same in grey',{earned:r.earned,A:A.map(x=>[x.id,x.grey])});}}
// the same screen with the signs of before: nothing stands elsewhere
function still(T,a,b){const cutUp=(z)=>{const m=/^(.*?) ?(-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+)$/.exec(z);return m?[z,m[1],m.slice(2).map(Number)]:[z,z,[]];};
  const diff=(x,y)=>{const rest=y.map(cutUp),is=[];for(const q of x.map(cutUp)){const i=rest.findIndex(p=>p[1]===q[1]&&p[2].every((v,j)=>Math.abs(v-q[2][j])<.35));   // a page drawn larger to fit its screen reads a twentieth of a point beside itself from one opening to the next
      if(i<0)is.push(q[0]);else rest.splice(i,1);}return [is,rest.map(p=>p[0])];};const d={};for(const k of ['words','buttons','hooks','boxes']){const [is,was]=diff(a[k],b[k]);if(is.length||was.length)d[k]={is:is.slice(0,4),was:was.slice(0,4)};}
  const size=a.places.filter(x=>x.box).filter(x=>{const y=b.places.find(z=>z.id===x.id);if(!y||!y.box)return true;const p=PLACES.find(p=>p.id===x.id),o=(p.over||0)*(x.z||1);return !!p.tile&&!x.box.every((v,i)=>Math.abs(v-(y.box[i]+(i<2?-o:2*o)))<(o?.15:.001));/* over: a picture of 50 reaches so far over its tile of 42 on every side */}).map(x=>x.id);
  L.say(a.words.length>8&&a.buttons.length>1&&!Object.keys(d).length&&!size.length,T+'TC-HM28e nothing stands elsewhere than with the signs of before ('+a.words.length+' words, '+a.buttons.length+' buttons, '+a.hooks.length+' named parts, '+a.boxes.length+' painted boxes, '+a.places.filter(x=>x.box).length+' places)'+(Object.keys(d).length||size.length?': '+J({d,size}).slice(0,400):''),{d,size});
  L.say(a.names.length>1&&J(a.names)===J(b.names),T+'TC-HM28h its '+a.names.length+' buttons have the names for a screen reader they had',a.names.filter((x,i)=>x!==b.names[i]).slice(0,4));}

async function node(){const T='node: ',his=(f)=>!/^(icons\/)?small-/.test(f) /* his small signs (HM31) stand in the same folder and on the same lists: gate 639 */,files=fs.existsSync(path.join(ROOT,'icons'))?fs.readdirSync(path.join(ROOT,'icons')).filter(his).sort():[],named=Object.values(TABLE).map(x=>x.file+'.webp').sort();
  const lists=require('../../ios/build-web.js').lists(SW),kept=lists.later.filter(f=>/^icons\//.test(f)&&his(f)).map(f=>f.slice(6)).sort(),host=read('host/files.tsv').split('\n').filter(l=>/^icons\//.test(l)&&his(l)).map(l=>l.split('\t')),hosted=host.map(l=>l[0].slice(6)).sort();
  L.say(named.length>=6&&J(named)===J(files)&&J(named)===J(kept)&&J(named)===J(hosted)&&host.every(l=>l[2]==='year'),T+'TC-HM28a the program, the worker, the host\'s list and the folder name the same '+named.length+' files, kept for a year (folder '+files.length+', worker '+kept.length+', host '+hosted.length+')',{named,files,kept,hosted});
  const bad=files.filter(f=>{const b=fs.readFileSync(path.join(ROOT,'icons',f));const vp=b.indexOf('VP8X');const w=b.length>30?b.readUIntLE(24,3)+1:0;return !(b.slice(0,4).toString()==='RIFF'&&b.slice(8,12).toString()==='WEBP'&&vp===12&&(b[20]&16)&&(/^start-/.test(f)||w>=200&&w<=480&&b.readUIntLE(27,3)+1===w&&b.length<60000)/* the two of the scene at the start (HM30) are a sheet and a picture cut out: gate 637 holds their sizes */&&/^[a-z]+\d?(-[a-z0-9]+)+-\d+\.webp$/.test(f));});
  L.say(files.length>=6&&!bad.length,T+'TC-HM28a each is square, 200 to 480 pixels wide, with clear corners, under 60 KB, and its name ends with its number (not so: '+some(bad)+')',bad);
  const app=fs.readFileSync(APP,'utf8');L.say(app.length>1e6&&!/UklGR[A-Za-z0-9+/]{40}/.test(app)&&named.every(f=>app.includes(f.replace('.webp',''))),T+'TC-HM28a the program names each of them and holds none',null);
  // ── the worker ──
  const good=(a)=>SWD.file(a+' v1',{etag:'"'+a+'"'}),icons=named.map(f=>'./icons/'+f);
  {const w=SWD.worker(SW,good,{});await w.install();const early=w.asked.slice();w.asked.length=0;await w.activate();await w.keep();await w.rest();const asked=w.asked.slice(),first=asked.findIndex(a=>/stockfish/.test(a)),have=w.kept();
    L.say(icons.length>=6&&!early.some(a=>/icons\//.test(a))&&icons.every(a=>asked.indexOf(a)>=0&&asked.indexOf(a)<first)&&icons.every(a=>have.includes(a)),T+'TC-HM28b the worker asks for the '+icons.length+' behind the app and before the engine, and keeps them',{early,asked});
    w.asked.length=0;await w.keep();await w.rest();const again=w.asked.filter(a=>/icons\//.test(a));w.net(()=>{throw new TypeError('Failed to fetch');});const out=[];for(const a of icons)out.push((await w.ask(a,'no-cors')).t);
    L.say(!again.length&&out.every((t,i)=>t===icons[i]+' v1'),T+'TC-HM28b none is asked for again, and with no connection each comes from what is kept',{again,out});}
  {const gone=icons[0],w=SWD.worker(SW,(a)=>a===gone?SWD.file('no',{status:404}):good(a),{});await w.install();await w.activate();await w.keep();await w.rest();const h=w.kept(),miss=!h.includes(gone)&&icons.slice(1).every(a=>h.includes(a))&&h.some(a=>/wasm$/.test(a));w.net(good);w.asked.length=0;await w.keep();await w.rest();
    L.say(!!gone&&miss&&w.asked.length===1&&w.asked[0]===gone&&w.kept().includes(gone),T+'TC-HM28b one that is not there stops nothing, and is asked for at the next opening, alone (asked: '+w.asked.join(', ')+')',w.asked);}
  {const seen=[],walk2=(d)=>{for(const f of fs.readdirSync(path.join(ROOT,d),{withFileTypes:true})){const p=d+'/'+f.name;if(f.isDirectory()){if(!/node_modules|build|\.gradle/.test(f.name))walk2(p);}else if(/\.(html|js|jsx|json|ts|md|txt|css|webmanifest|rules|xml|swift|java|kt|strings|csv|yml)$/.test(f.name)&&fs.statSync(path.join(ROOT,p)).size<6e6)seen.push(p);}};
    for(const d of ['functions','store','site','host','ios','android'])if(fs.existsSync(path.join(ROOT,d)))walk2(d);for(const f of fs.readdirSync(ROOT))if(/\.(html|webmanifest)$|^(chess\.jsx|lessons\.js|great-games\.js|sw\.js)$/.test(f)&&!/^chess-tracker/.test(f))seen.push(f);
    const eye=/\u{1F3AF}|\\u\{1F3AF\}|\\uD83C\\uDFAF/iu,all=seen.filter(f=>eye.test(read(f))).concat(eye.test(fs.readFileSync(APP,'utf8'))?['the program under test']:[]),hit=all.filter(f=>!/^site\/pics\//.test(f));if(all.length>hit.length)L.note('    '+T+'the pictures of the website still show it ('+all.filter(f=>!hit.includes(f)).join(', ')+'): they are taken anew by site/pictures.js');L.say(seen.length>40&&!hit.length,T+'TC-HM28t the bullseye stands in none of the '+seen.length+' files of the program, its pages, the cloud\'s texts, the store and the website ('+some(hit)+')',hit);}
  // ── the count of the signs ──
  const un=app.replace(/\\u\{([0-9a-fA-F]+)\}/g,(m,h)=>String.fromCodePoint(parseInt(h,16))).replace(/\\u([0-9a-fA-F]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16))).replace(/\{"\u{1F3E0}":"house"[^}]*\}/u,'') /* without the table of his small signs (SIGNS, HM31), which names each once */,n=(c)=>un.split(c).length-1;
  const off=Object.entries(COUNT).filter(([c,x])=>n(c)!==x.n).map(([c,x])=>c+' '+n(c)+' times, the list has '+x.n+' ('+x.where+')');
  L.say(Object.keys(COUNT).length>=6&&!off.length,T+'TC-HM28c the program draws each sign that has a picture as often as the list of places says ('+Object.entries(COUNT).map(([c,x])=>c+x.n).join(' ')+')'+(off.length?': '+off.join('; ')+'. A new place takes the picture (Carved, CarvedTile), or is put on the list with the reason why it stays':''),off);}
/* HOW OFTEN THE PROGRAM HOLDS EACH SIGN, and where. A place that draws one more is red until it takes the picture, or stands here with the reason why it keeps the sign. "stays": it stands for something else.
   Not counted: the bulb, the target, the stars, the eyes and the medal, which are drawn for hints, goals and praise in many sentences; where they stand for one of his pictures the screens are read (TC-HM28g). */
const COUNT={
  '\u{1F525}':{n:4,where:'Home\'s streak card, the head of the Puzzles card, the count lines of a puzzle (one constant), the badge On a Roll'},
  '\u{1F393}':{n:2,where:'the coach\'s row on Home and his button in the foot row'},
  '\u{1F52D}':{n:4,where:'Playful\'s Discover, the tile\'s own, the coach\'s plan twice'},
  '\u{1F9E9}':{n:6,where:'Playful\'s and Classic\'s Puzzles, the tile\'s own, the coach\'s plan, the badge First Solve; stays: Start here next on Train your openings'},
  '\u{1F50D}':{n:7,where:'Playful\'s Review, the tile\'s own, the badge Self-Aware; stays: two Review buttons and two sentences that name one'},
  '\u{1F4D6}':{n:4,where:'Classic\'s Discover, the coach\'s chip Openings; stays: the opening\'s name in Review, twice'},
  '\u{1F4C8}':{n:1,where:'Classic\'s Review'},'\u{1F4DC}':{n:1,where:'Medieval\'s Discover'},'\u{1F5DD}':{n:1,where:'Medieval\'s Puzzles'},'\u{1F6E1}':{n:1,where:'Medieval\'s Review'},
  '\u2694':{n:4,where:'Medieval\'s Play, Discover\'s Gambits, the title of that page, the heads of its groups'},
  '\u265F\ufe0f':{n:5,where:'Playful\'s and Classic\'s Play, the tile\'s own, the row of the game in progress, the rank Apprentice'},
  '\u{1F989}':{n:0,where:'nowhere any more: it stood at the coach\'s pick'},'\u{1F3AF}':{n:0,where:'nowhere: he never liked it'},'\u{1F4E5}':{n:2,where:'the coach\'s plan twice'},'\u{1F4CA}':{n:2,where:'the coach\'s plan, the badge Analyst'},'\u{1F9D7}':{n:1,where:'the coach\'s plan'},
  '\u{1F9E0}':{n:3,where:'the Pro list\'s coach, the row In your head, the badge Theorist'},
  '\u{1F4C5}':{n:5,where:'the day on the Puzzles card, the badge Habit Forming; stays: Lichess\'s daily puzzle twice, Multi-day games'},
  '\u{1F680}':{n:2,where:'Discover\'s Openings, the title of that page'},'\u{1F451}':{n:3,where:'Discover\'s Endgames, the title of that page, the rank Master'},'\u{1F463}':{n:1,where:'Discover\'s First steps'},
  '\u{1F524}':{n:1,where:'Discover\'s Read chess notation'},'\u{1F3C6}':{n:10,where:'New game\'s Tournaments, who won a tournament and the way back to it (test 634 opens both), the rank Grandmaster, the end of the road, the badge Tactician, the card of Great games; stays: You won, and the small button Table at the end of a game (two), which waits for his pick with the signs beside it'},
  '\u{1F331}':{n:1,where:'the rank Novice'},'\u{1F4DA}':{n:4,where:'the badge Student, the coach\'s plan three times'},'\u{1F48E}':{n:1,where:'the badge Brilliant'},'\u{1F5E1}':{n:1,where:'the coach\'s chip Gambits'},
  '\u{1F916}':{n:3,where:'the computer in the player\'s bar (its room and its sign) and in the menu of a game'},'\u{1F465}':{n:3,where:'New game\'s Friends; the menu of a game; one constant for the top row and the line under a Pass and Play board'},
  '\u{1F4CD}':{n:2,where:'New game\'s Play nearby, the button Find players near me'},'\u{1F310}':{n:5,where:'the menu of a game twice, the two titles of online play, the sentence for a friend'},'\u{1F50E}':{n:4,where:'the coach\'s plan, the box Practice mistakes and the drill\'s line Your mistakes; stays: Finding an opponent'},
};

// a player with no photo of his own, and one with a photo
const WHO=(photo)=>{const me={uid:'gate-632',name:'Gate',email:'gate@example.test',photo};const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},load:async()=>null,save:async()=>{},signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},
    friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[{uid:'a1',name:'Ada'},{uid:'b2',name:'Bo'}]});}catch(e){}},60);return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const PHOTO='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%224%22 height=%224%22/%3E';
const CARDS=()=>{const q=(e)=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(v=>Math.round(v*10)/10);},row=document.querySelector('[data-ct="bot-row"]'),st=document.querySelector('[data-ct="setup-start"]'),s=q(st),hit=document.elementFromPoint((s[0]+s[2])/2,s[3]-3);
  return {cards:[...row.children].map(e=>({t:(e.innerText||'').split('\n').map(x=>x.trim()).filter(Boolean),box:q(e),pic:q(e.children[0]),name:q(e.children[1]),elo:q(e.children[2])})),start:s,hit:!!hit&&(hit===st||st.contains(hit)),vh:innerHeight};};
L.run(async()=>{
  if(on('node'))await node();
  if(on('on')||on('off'))for(const geo of GEOS){const T=geo+': ',go=async(name,no)=>{const b=await launch(geo,name+'-'+geo,{});if(no)await refuse(b);await b.open();return [b,await walk(b,null,geo)];};await L.serve();
    const [[b1,a],[b,b0]]=await Promise.all([go('on'),on('off')?go('off',1):[null,null]]);   // the two walks side by side
    for(const s of SCREENS)said(T+s+': ',geo,s,a[s]);errsOk(b1,T);await b1.close();
    if(b0){for(const s of SCREENS){const r=b0[s],P=PLACES.filter(p=>p.on===s&&p.not!==geo&&TABLE[p.k]),got=r.places.filter(x=>x.box);if(P.length&&!r.places.every(x=>x.none))L.say(got.length>0&&got.every(x=>!x.k&&x.box[2]>0),T+s+': TC-HM28i a picture that does not come leaves the sign of before, or a plain round one, at each of its '+got.length+' places'+(OLD[s]?' ('+some(r.old)+')':''),got.filter(x=>x.k));if(s!=='rankup')still(T+s+': ',a[s],r);}   // the falling signs of the pop-up never stand still
      errsOk(b,T+'refused: ');await b.close();}}
  if(on('on')&&!process.env.CT_G632_SCREENS&&GEOS.length>=4){const no=PLACES.filter(p=>TABLE[p.k]&&!SEEN.has(p.id)).map(p=>p.id);L.say(!no.length,'TC-HM28d every one of the '+PLACES.length+' places of the list was read with its picture at one size or more (not: '+some(no)+')',no);}
  if(on('asked'))for(const geo of GEOS)await asked(geo);
  if(on('slow'))await slow();if(on('line'))await line();if(on('styles'))await styles();if(on('look'))await looks();if(on('coach'))for(const geo of process.env.CT_G632_GEOS?GEOS:GEOS.concat('w1440h900'))await coach(geo);/* and a computer's window */if(on('photo'))await photo();
});
// what he asked for at 7:14pm ET on 24 Dec 2026: the opponents, and the page of the badges
async function asked(geo){const T=geo+' asked: ',b=await launch(geo,'asked-'+geo,{});await b.open();await PL.states['setup-bots'](b);await inNow(b);const read=()=>b.page.evaluate(CARDS),r=await read(),C=r.cards,W=C.map(c=>Math.round((c.pic[2]-c.pic[0])*10)/10),rows=[...new Set(C.map(c=>c.box[1]))].map(t=>C.filter(c=>c.box[1]===t).length),side=geo==='w667h375';
  L.say(C.length===5&&W.every(w=>w===W[0])&&(geo==='kunal761'?W[0]===88:geo==='se'?W[0]>=80&&W[0]<88:W[0]>=88)&&J(rows)===J(side?[5]:[3,2])&&C.every((c,i)=>c.t.length>=2&&c.t[0].toLowerCase()===BOTS[i]&&/^\u2248 \d+ Elo$/.test(c.t[1])&&c.pic[3]<=c.name[1]+.5&&c.name[3]<=c.elo[1]+.5&&c.pic[0]>=c.box[0]&&c.pic[2]<=c.box[2]),
    T+'TC-HM28n the portraits are '+W[0]+' points wide, '+rows.join(' and ')+' in a row, each with name and Elo under it ('+C.map(c=>c.t.slice(0,2).join(' ')).join(', ')+')',{W,rows,C});
  const at=[['nobody',r.start[3],r.hit&&r.start[3]<=r.vh]];for(const n of BOTS){await PL.tapBtn(b,new RegExp('^'+n+'\n','i'),350);const x=await read();at.push([n,x.start[3],x.hit&&x.start[3]<=x.vh&&x.cards.some(c=>c.t[0].toLowerCase()===n&&c.t.length>2)]);}
  L.say(at.length===6&&at.every(x=>x[2]),T+'TC-HM28n Start game is in sight whoever is chosen: it ends at '+at.map(x=>x[0]+' '+x[1]).join(', ')+' of '+r.vh,at);
  await b.open();await GO.review(b);await GO.week(b);await GO.achv(b);const z=await b.page.evaluate(()=>{const l=[...document.querySelectorAll('[data-ct="achv-badge"]')],e=l.length?l[l.length-1].parentElement:null;if(!e)return null;const a=e.getBoundingClientRect().bottom;let s=e;while(s&&!(/auto|scroll/.test(getComputedStyle(s).overflowY)&&s.scrollHeight>s.clientHeight+1))s=s.parentElement;if(s)s.scrollTop=s.scrollHeight;const r=e.getBoundingClientRect();return {n:l.length,before:Math.round(a),after:Math.round(r.bottom),vh:innerHeight,scrolls:!!s};});
  L.say(!!z&&z.n===10&&z.after<=z.vh&&(z.scrolls||z.before<=z.vh),T+'TC-HM28p the page of the badges scrolls to its last one (it ends at '+(z?z.before+' before, '+z.after+' after, of '+z.vh:'-')+')',z);errsOk(b,T);await b.close();}
// the pictures on their way, and never coming: his phone
async function slow(){const T='kunal761 slow: ',H=PLACES.filter(p=>p.on==='home'&&TABLE[p.k]);const hold=async(b)=>{const w=[];b.held=w;await b.ctx.route(/\/icons\//,(r)=>{w.push(r);});};const go=async(b)=>{const w=b.held.splice(0);await b.ctx.unroute(/\/icons\//);for(const r of w)await r.continue().catch(()=>{});return w.length;};
  {const b=await launch('kunal761','held',{});await b.ctx.addInitScript(()=>{window.__home=null;new MutationObserver(()=>{if(window.__home==null&&document.querySelector('[data-ct="tile-ic-play"]'))window.__home=performance.now();}).observe(document,{subtree:true,childList:true});});await hold(b);await b.open();await b.settle(1500);
    const r=await b.page.evaluate(READ,{places:H,old:OLD.home}),at=await b.page.evaluate(()=>Math.round(window.__home)),got=r.places.filter(x=>x.box);
    L.say(got.length===H.length&&got.every(x=>x.k&&!x.in)&&at>0,T+'TC-HM28j DENOMINATOR Home is drawn ('+at+' ms) and none of the pictures of its '+got.length+' places is there yet ('+b.held.length+' asked for)',got);
    const asked=b.held.map(r=>new URL(r.request().url()).pathname.split('/').pop()).sort();L.say(asked.length>=6&&asked.every(f=>/^(home|start)-|^small-wave-/.test(f))/* the small wave of Home's greeting is his too (HM31) */&&new Set(asked).size===asked.length,T+'TC-HM28j as it opens the page asks for the pictures of Home and for no other, each once ('+asked.join(', ')+')',asked);
    L.say(got.length>0&&got.every(x=>TABLE[x.k]&&(PLACES.find(p=>p.id===x.id).tile?x.ground:x.under)===rgb(TABLE[x.k].ground))&&!r.old.length,T+'TC-HM28j each place shows the ground of its picture, and no sign of before flashes up (painted: '+some(r.old)+')',{old:r.old,g:got.map(x=>[x.id,x.ground,x.under])});
    const n=await go(b);await inNow(b);await b.settle(400);const z=await b.page.evaluate(READ,{places:H,old:OLD.home});
    L.say(n>=6&&z.places.every(x=>x.in)&&J(z.words)===J(r.words)&&J(z.buttons)===J(r.buttons)&&J(z.boxes)===J(r.boxes),T+'TC-HM28j the pictures come ('+n+' answered) and nothing moves for them',z.places.filter(x=>!x.in));errsOk(b,T);await b.close();}
  {const b=await launch('kunal761','never',{});await hold(b);await b.open();await b.settle(9200);const r=await b.page.evaluate(READ,{places:H,old:OLD.home}),got=r.places.filter(x=>x.box);
    L.say(got.length===H.length&&got.every(x=>!x.k)&&r.old.length>=H.length,T+'TC-HM28i after 8 seconds without an answer the signs of before stand at all '+got.length+' places ('+some(r.old)+')',{got,old:r.old});
    const n=await go(b);await b.settle(1200);await inNow(b);const z=await b.page.evaluate(READ,{places:H,old:OLD.home});L.say(n>=6&&z.places.every(x=>x.in)&&!z.old.length,T+'TC-HM28i one that comes after all takes its place ('+n+' answered, still a sign: '+some(z.old)+')',z.places.filter(x=>!x.in));await b.close();}
  {const b=await launch('kunal761','back',{});await refuse(b);await b.open();await b.settle(500);const r=await b.page.evaluate(READ,{places:H,old:OLD.home});await b.ctx.unroute(/\/icons\//);await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));await b.settle(1200);await inNow(b);const z=await b.page.evaluate(READ,{places:H,old:OLD.home});
    L.say(r.places.every(x=>!x.k)&&z.places.every(x=>x.in)&&!z.old.length,T+'TC-HM28i refused at the start, they come by themselves when the connection is back',z.places.filter(x=>!x.in));await b.close();}}
// the line is cut after the first start: the real worker
async function line(){const T='kunal761 line: ',b=await launch('kunal761','line',{}),want=Object.values(TABLE).map(x=>x.file+'.webp');await b.open();
  const kept=()=>b.page.evaluate(async()=>{const n=[];for(const k of await caches.keys())for(const r of await (await caches.open(k)).keys())n.push(new URL(r.url).pathname.split('/').pop());return {n,ctl:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)};}).catch(()=>({n:[],ctl:false}));
  let k=await kept();for(let i=0;i<160&&!(k.ctl&&want.concat('app.js','index.html').every(f=>k.n.includes(f)));i++){await b.settle(250);k=await kept();}
  await b.ctx.setOffline(true);await b.settle(200);const net=await b.page.evaluate(()=>fetch('./gate-632-not-kept.txt?'+Date.now()).then(()=>'answered',()=>'no answer'));
  L.say(k.ctl&&want.length>=6&&want.every(f=>k.n.includes(f))&&net==='no answer',T+'TC-HM28k PRECONDITION the first start kept all '+want.length+' pictures, and the line is cut ('+net+'; missing: '+some(want.filter(f=>!k.n.includes(f)))+')',k);
  const L3=['home','coach','discover'],r=await walk(b,L3,'kunal761');for(const s of L3){const P=PLACES.filter(p=>p.on===s&&TABLE[p.k]),got=r[s].places.filter(x=>P.some(p=>p.id===x.id)&&!x.none);L.say(got.length>=P.filter(p=>!p.if).length&&got.every(x=>x.in)&&!r[s].old.length,T+'TC-HM28k with no connection '+s+' shows its '+got.length+' pictures (a sign instead: '+some(r[s].old)+')',{err:r[s].err,got:got.filter(x=>!x.in)});}
  errsOk(b,T);await b.close();}
async function styles(){for(const [i,n] of [[0,'Playful'],[1,'Classic'],[2,'Medieval']]){const T='kunal761 '+n+': ',b=await launch('kunal761','style-'+i,{pro:true,store:{ct_skin:String(i)}});await b.open();const is=await b.page.evaluate(()=>((document.querySelector('[data-ct="home-look"]')||{}).getAttribute&&document.querySelector('[data-ct="home-look"]').getAttribute('aria-label'))||'');
    L.say(is.endsWith(n),T+'TC-HM28l PRECONDITION the app is in this style ('+is+')',is);const r=await walk(b,['home','discover'],'kunal761');for(const s of ['home','discover']){said(T+s+': ','kunal761',s,r[s]);}errsOk(b,T);await b.close();}}
// the coach: which of the five he is
async function looks(){const T='kunal761 look: ',page=async(b)=>{await b.page.evaluate(()=>localStorage.removeItem('ct_coachfree')/* three free looks at his page, and this is the fourth */).catch(()=>{});await b.open();await GO.coach(b);await inNow(b);return b.page.evaluate(()=>{const f=(e)=>{const i=e&&e.querySelector('img[data-cv]');return i?i.getAttribute('data-cv'):null;},t=[...document.querySelectorAll('div')].filter(d=>/^I.ll guide your training/.test(d.innerText||'')).pop(),p=[...document.querySelectorAll('button')].find(x=>/Coach.s pick/.test(x.innerText||''));return {top:f(t&&t.parentElement.children[0]),pick:f(p),kept:localStorage.getItem('ct_coachstyle')};});};
  for(const [had,is] of [['side','elephant'],['recede','elephant'],['bald','elephant'],['comb','elephant'],['owl','owl'],['','elephant']]){const b=await launch('kunal761','look-'+(had||'none'),{store:had?{ct_coachstyle:had}:{}});const a=await page(b);L.say(a.top==='coach-'+is&&a.pick===a.top&&a.kept===is,T+'TC-HM28m whoever had '+(had||'chosen nothing')+' sees the '+is+', on top of the page and at Coach\'s pick ('+J(a)+')',a);if(had!=='side'){await b.close();continue;}
    const pick=async(w)=>{await b.open();await MD.states['menu-bottom'](b);await b.settle(400);const e=b.page.locator('button',{hasText:new RegExp('^'+w+'$')}).first();if(!(await e.count()))return '';await e.scrollIntoViewIfNeeded();await e.click();await b.settle(400);return b.page.evaluate(()=>((document.querySelector('[data-ct="menu-coach"]')||{}).innerText||'').replace(/\s+/g,' '));};
    for(const w of ['Professor','Owl','Elephant']){const t=await pick(w),k=w.toLowerCase(),c=await page(b);L.say(t.includes(w)&&c.top==='coach-'+k&&c.pick===c.top&&c.kept===k,T+'TC-HM28m '+w+' chosen in the menu stands on the coach\'s page twice, also after the app was opened anew ("'+t+'", '+J(c)+')',c);}
    errsOk(b,T);await b.close();}}
// the open Coach look and the coach's page, at each size
async function coach(geo){const T=geo+' coach: ',b=await launch(geo,'coach-'+geo,{});await b.open();await MD.states['menu-discover'](b);await MD.openCoach(b);await b.settle(400);await inNow(b);
  const m=await b.page.evaluate((N)=>{const s=document.querySelector('[data-ct="menu-coach-pick"]'),q=(e)=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10);};if(!s)return null;s.scrollIntoView({block:'center'});const z=(e)=>{const i=e.querySelector('img');return i.getBoundingClientRect().width/50;};
    return N.map(n=>{const e=[...s.querySelectorAll('button')].find(x=>(x.innerText||'').trim()===n);if(!e)return null;const t=e.children[e.children.length-1],c=getComputedStyle(t),g=document.createRange();g.selectNodeContents(t);const w=g.getBoundingClientRect(),r=e.getBoundingClientRect(),i=e.querySelector('img[data-cv]').getBoundingClientRect();return {n,chip:q(e),pic:Math.round(i.width*10)/10,fs:parseFloat(c.fontSize)*z(e),lines:g.getClientRects().length,in:w.left>=r.left+.5&&w.right<=r.right-.5&&w.bottom<=r.bottom,on:getComputedStyle(e).borderTopColor!==getComputedStyle([...s.querySelectorAll('button')].pop()).borderTopColor};});},COACHES);
  const up=!!m&&m.every(Boolean),rows=up?[...new Set(m.map(x=>x.chip[1]))].map(t=>m.filter(x=>x.chip[1]===t).length):[];
  L.say(up&&m.every(x=>x.pic>=50&&x.pic===m[0].pic&&x.fs>=12&&x.lines===1&&x.in&&x.chip[3]>=44)&&(!wide(geo)?m[0].pic===50:true)&&J(rows)===J(geo==='se'?[3,2]:[5])&&m.filter(x=>x.on).length===1&&m[0].on,T+'TC-HM28q Coach look: '+(up?m.map(x=>x.n).join(', ')+', portraits of '+m[0].pic+', '+rows.join(' and ')+' in a row, each name whole on one line of '+Math.round(m[0].fs*10)/10+', '+m.filter(x=>x.on).map(x=>x.n).join()+' marked':'NOT UP'),m);
  await b.open();await GO.coach(b);await inNow(b);const c=await b.page.evaluate(()=>{const top=[...document.querySelectorAll('div')].filter(d=>d.style.zIndex==='540'&&d.style.position==='fixed').pop();if(!top)return null;const r1=(v)=>Math.round(v*10)/10,q=(e)=>{const r=e.getBoundingClientRect();return [r1(r.left),r1(r.top),r1(r.width),r1(r.height)];};
    const z=top.querySelector('img[data-cv^=coach-]').getBoundingClientRect().width/72;/* the page is drawn larger on an iPad */
    const line=[...top.querySelectorAll('span')].filter(e=>/^(Learn your first|Today \d of 3|\d of 3 today|Add one of|Review one of)/.test((e.innerText||'').trim())&&!e.querySelector('span')),L2=line.map(e=>{const row=e.parentElement,i=row.querySelector('img[data-cv]').getBoundingClientRect(),g=document.createRange();g.selectNodeContents(e);const w=g.getBoundingClientRect(),h=parseFloat(getComputedStyle(e).lineHeight)*z,bt=row.querySelector('button');return {t:e.innerText.trim().slice(0,30),row:q(row),pic:r1(i.width),gap:r1(w.left-i.right),lines:Math.round(w.height/h),btn:bt?q(bt):null,words:r1(e.getBoundingClientRect().width),had:r1(row.getBoundingClientRect().width-32*z-(bt?bt.getBoundingClientRect().width+10*z:0))/* the sign of 22 with its gap of 10, and the gap before the button */};});
    const rows=[...top.querySelectorAll('button')].filter(e=>/^(Train your openings|Continue where|Coach.s pick|Read chess notation)/.test((e.innerText||'').trim())).map(e=>{const i=e.querySelector('img[data-cv]').getBoundingClientRect(),t=e.children[1].getBoundingClientRect(),r=e.getBoundingClientRect();const c=getComputedStyle(e),k=r.height/(e.offsetHeight||1),pad=(parseFloat(c.paddingTop)+parseFloat(c.paddingBottom)+parseFloat(c.borderTopWidth)+parseFloat(c.borderBottomWidth))*k;/* the row of before: a tile of 42, or its words where they are taller */return {t:e.innerText.trim().split('\n')[0],h:r1(r.height),was:r1(Math.max(42*k,t.height)+pad),pic:r1(i.width),gap:r1(t.left-i.right),in:i.left>=r.left&&i.top>=r.top&&i.bottom<=r.bottom};});
    return {z,lines:L2,rows};});
  const z=c?c.z:1,near=(a,v)=>Math.abs(a/z-v)<.6;L.say(!!c&&(wide(geo)||z===1)&&c.lines.length===3&&c.lines.every(x=>near(x.pic,30)&&near(x.gap,10)&&Math.abs(x.words-x.had)<=.6&&x.btn&&near(x.btn[3],44)&&near(x.row[3],Math.max(44,x.lines*1.4*13.5)))&&c.rows.length===4&&c.rows.every(x=>near(x.pic,50)&&x.in&&x.gap/z>=8&&Math.abs(x.h-x.was)<=1),T+'TC-HM28r the coach\'s page: his portrait 72, the lines of the plan with pictures of 30, 10 points to the words, and the words as wide as they were ('+(c?c.lines.map(x=>x.lines+' lines '+x.row[3]+', '+x.words+' for '+x.had).join('; '):'-')+'), the rows with pictures of 50 inside them, as tall as with the tile of 42 they had ('+(c?c.rows.map(x=>x.t+' '+x.h+' for '+x.was).join(', '):'-')+')',c);
  errsOk(b,T);await b.close();}
async function photo(){for(const [w,ph] of [['none',''],['his own',PHOTO]]){const T='kunal761 photo '+w+': ',b=await launch('kunal761','photo-'+w.slice(0,4),{});await standIn(b.ctx,WHO,ph);await b.open();await b.settle(1200);await inNow(b);
    const at=()=>b.page.evaluate(()=>[...document.querySelectorAll('img[data-cv="nophoto"]')].filter(e=>{const r=e.getBoundingClientRect();if(!r.width)return false;const h=document.elementsFromPoint(r.left+r.width/2,r.top+r.height/2);return true;}).map(e=>Math.round(e.getBoundingClientRect().width*10)/10)),old=()=>b.page.evaluate(()=>/\u{1F464}/u.test(document.body.innerText));
    const door=await at(),o1=await old();await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.title==='Account');if(e)e.click();});await b.settle(700);const acct=await at(),o2=await old();await b.open();await b.settle(900);await MD.states['menu-discover'](b);await b.settle(400);const menu=await at(),o3=await old();
    let fr=[];if(!ph){await b.open();await b.settle(600);await PL.states['setup'](b);await PL.tapBtn(b,/Friends$/,1200);await inNow(b);fr=(await at()).filter(x=>x===34);}
    if(!ph)L.say(door.includes(46)&&acct.includes(52)&&menu.includes(32)&&fr.length===2&&![o1,o2,o3].some(Boolean),T+'TC-HM28s he is the pawn on the door ('+door.join(' ')+'), in his account ('+acct.join(' ')+'), in the menu ('+menu.join(' ')+') and his two friends are ('+fr.join(' ')+')',{door,acct,menu,fr,o1,o2,o3});
    else L.say(!door.length&&!acct.length&&!menu.length,T+'TC-HM28s (must not) with a photo of his own the pawn stands nowhere',{door,acct,menu});errsOk(b,T);await b.close();}}
