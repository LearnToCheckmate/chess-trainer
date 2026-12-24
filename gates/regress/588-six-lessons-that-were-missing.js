'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: the node half starts the repository's own Stockfish (stockfish-18-lite-single.js, one thread, depth 18) the way gate 136 does and reads
// its numbers; the screen half passes ct_pool '3' on every launch and reads no engine number.
// gates/regress/588-six-lessons-that-were-missing.js - LS41. TC-LS41a..TC-LS41q. SIX EVERYDAY REPLIES HAVE A LESSON, AND EACH TEACHES WHAT THE BOARD AND THE ENGINE AGREE WITH.
//
// WHY [batch 18 #557, seat B22; jobs/six-lessons-that-are-missing-2026-12-23; his answer A on question 286, 23 Dec 2026; the second app audit's B2-12 with its recheck]. Of White's 45
// lessons after 1.e4, 35 met 1...e5 and 7 the Sicilian; none met the Caro-Kann or the Pirc, the Scandinavian had only the Tennison Gambit and the French two gambits. Black had no
// lesson against the London System, the second queen's pawn opening the app teaches White; and the four move mate was taught from White's side only, on a card that says "The real
// lesson is for BLACK". The six are in lessons.js now, at the end of MORE: Against the Caro-Kann, Against the Scandinavian, Against the French, Against the Pirc (White), Against the
// London and Stop the four move mate (Black), each with a first card, a plan, a note for every move and one or two side lines. The names and the first words of each row are the
// picture's on question 286.
//
// WHAT IS READ, AND WITH WHAT. lessons.js (CT_LESSONS names another copy, for a control) through the app's own rules (gates/engine-extract.js: loadSANs, bookKey, bookLabel, libGroups);
// the opening list the app's named positions are made from (gates/opening-book/*.tsv, the rows that start with these lessons' first moves, walked with the same rules); gate 526's
// readers (required as a module: its T, NOTES and CARDS) for what the notes and cards claim; the engine in node. The table SIX below is this gate's own expectation, written by hand: what
// each lesson is called, where it stands, how its row begins, what the list calls its line, and the band the engine's score at each line's end must lie in for the words of its card to
// be true. A lesson that is renamed, moved or re-lined without this table is red.
//
//   IN NODE
//   TC-LS41a DENOMINATOR the six are in the library once each, each with a first card, a plan, a note under every move and one or two side lines; how many lines, moves and notes.
//   TC-LS41b every move of every line is legal by the app's own rules and is written as the app writes it (the check and mate signs too).
//   TC-LS41c NAMES AND MOVE ORDERS AGREE WITH THE LIST OF NAMED POSITIONS: every position of a line that the list names is of the lesson's own opening; the last one it names is the
//            one this gate expects, at that move, under that name and code; the lesson's code is its main line's; the app's own name for that position is the expected one; and the
//            name the card gives its opening is one the list has on that line.
//   TC-LS41d THE NOTES SAY WHAT THE BOARD SHOWS: every claim gate 526's readers take from the six lessons' notes and cards holds (pins, forks and threatened mates, hits and guards, men
//            on squares, files, counts, named moves, forced moves), with how many claims of each kind were read; a note that begins with Take or Recapture sits on a capture.
//   TC-LS41e EVERY NOTE GIVES A REASON IN A FEW WORDS: none is empty or a bare word, and how many are longer than three lines of his phone's bubble (by the length the measured notes
//            of gate 558 had: about 45 characters a line).
//   TC-LS41f NO NEW REPEAT: no line of the six is the start of another lesson's line or the same as one, and no lesson that stood before has all its lines as the start of another's
//            because of the six.
//   TC-LS41g WHERE THEY STAND, by the app's own libGroups: the four for White in White's openings after 1.e4, in the picture's order, after the last lesson that had a rank and before
//            every lesson without one; Against the London in Black's defenses to 1.d4 and Stop the four move mate in Black's defenses to 1.e4, the same way; the Openings count is the
//            file's own count of opening lessons.
//   TC-LS41h EVERY TAUGHT MOVE IS THE ENGINE'S BEST OR WITHIN HALF A PAWN OF IT at depth 18 (the learner's own moves, every line; a position two lines share is searched once).
//   TC-LS41i THE SCORE AT EACH LINE'S END IS WHAT ITS CARD SAYS: inside the band the table gives for the words (a small edge, level, a won piece).
//   ON THE SCREEN (his phone 375x761 with insets 51,31, and 320x568)
//   TC-LS41j DENOMINATOR the Openings page is up with every section open and draws as many rows as its count says, and Discover's tile says the same number.
//   TC-LS41k each of the six has one row, under its section's own heading, in the place TC-LS41g found; its name is whole in the row and its second line begins with the picture's words.
//   TC-LS41m a new lesson's row opens its first card: the name, the first card's text and the plan, word for word; closed, the count box reads the number of its row.
//   TC-LS41n its side lines are offered by name in the More sheet, as many as the file has.
//   TC-LS41o the demo shows the file's own note under a move of the main line and under the last move of a side line; and a lesson for Black is seen from Black's side.
//   TC-LS41p practice takes the taught first move of the learner and refuses another.
//   TC-LS41q zero app errors.
// SWITCHES: CT_G588_PARTS=node,engine,screen picks halves (all by default; a part that is left out is said in a note, and a scoped run is never the whole gate).
//   CT_G588_GEOS=kunal761,se picks sizes. CT_LESSONS=<file> reads another lessons.js in the node and engine halves (the screen half reads the page's own).
// KNOW ITS LIMIT: depth 18 in node, one thread - a deeper search may still move a half-pawn margin; whether a note's reason is a good one for a learner is a reader's judgement, not
// this gate's (the job's close asks a second reader); the band of a line's end is as wide as the words are loose. The screen half reads two of the six lessons whole and the rows of
// all six; gate 558 walks every note of every lesson on the screen.
// CONTROL-RECORD: 988eef2f 2026-12-24 total=8 red=8 scope=env:CT_G588_PARTS=node how=#557 LS41 (batch 18, B11), THE TREE BEFORE (gates/pairs/breaks/588-the-tree-before.diff: the six taken out of the library): no lesson against the Caro-Kann, the Pirc or the London - all eight lines of the node half red; with them in, 8 of 8 in the same minute
// CONTROL-RECORD: 988eef2f 2026-12-24 total=8 red=1 scope=env:CT_G588_PARTS=node how=#557 LS41 (batch 18, B11), a note names the wrong man (11.h5 against the French hits "the bishop") - red: TC-LS41d
// CONTROL-RECORD: 988eef2f 2026-12-24 total=8 red=1 scope=env:CT_G588_PARTS=node how=#557 LS41 (batch 18, B11), the six without a rank stand at the foot of their sections - red: TC-LS41g
const L=require('../lib');const E=require('../engine-extract');const D=require('../drive/lesson');
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const ROOT=path.join(__dirname,'..','..');
const SRC=path.resolve(process.env.CT_LESSONS||path.join(ROOT,'lessons.js'));
const PARTS=(process.env.CT_G588_PARTS||'node,engine,screen').split(',').map(s=>s.trim()).filter(Boolean);
const GEOS=(process.env.CT_G588_GEOS||'kunal761,se').split(',').map(s=>s.trim()).filter(Boolean);
const DEPTH=18,NEAR=50,LINE_CH=45;
// THE EXPECTATION. sec: the page's heading and section. starts: the first words of the row's second line (the picture on question 286). fam: the list's opening families the line may
// pass through. named: the last position of the line the list names - [half-move, the list's name, its code]. app: the app's own name there. says: what the card calls the opening.
// end: the band (hundredths of a pawn, from the learner's side) the engine's score at the line's end must lie in, and the words of the card that the band stands for.
const SIX=[
  {name:'Against the Caro-Kann',side:'w',head:'White',sec:'After King\u2019s Pawn (1.e4)',starts:"White's simple plan after 1.e4 c6",eco:'B13',fam:['Caro-Kann Defense'],says:/Exchange Variation/,app:'Caro-Kann Defense \u00b7 Exchange (3.exd5)',
   lines:{'':{named:[11,'Caro-Kann Defense: Exchange Variation, Rubinstein Variation','B13'],end:[0,90,'a small, safe edge']},
          'Black shuts his bishop in (6...e6)':{named:[11,'Caro-Kann Defense: Exchange Variation, Rubinstein Variation','B13'],end:[0,110,'a small, safe edge']},
          'The bishop goes to g7 (6...g6)':{named:[11,'Caro-Kann Defense: Exchange Variation, Rubinstein Variation','B13'],end:[0,90,'a small, safe edge']}}},
  {name:'Against the Scandinavian',side:'w',head:'White',sec:'After King\u2019s Pawn (1.e4)',starts:'Win a move when the queen comes out',eco:'B01',fam:['Scandinavian Defense'],says:/Scandinavian/,app:'Scandinavian Defense',
   lines:{'':{named:[8,'Scandinavian Defense: Main Line, Mieses Variation','B01'],end:[20,130,'well ahead in development']},
          'The queen goes home (3...Qd8)':{named:[10,'Scandinavian Defense: Valencian Variation, Main Line','B01'],end:[20,130,'more room and the two bishops']},
          'Black takes back with the knight (2...Nf6)':{named:[8,'Scandinavian Defense: Modern Variation, Gipslis Variation','B01'],end:[10,120,'more room']}}},
  {name:'Against the French',side:'w',head:'White',sec:'After King\u2019s Pawn (1.e4)',starts:'Take space, then attack the king',eco:'C02',fam:['French Defense'],says:/Advance Variation/,app:'French Defense \u00b7 Advance (3.e5)',
   lines:{'':{named:[10,'French Defense: Advance Variation, Euwe Variation','C02'],end:[40,200,'more room and an attack']},
          'The queen hits d4 (5...Qb6)':{named:[12,'French Defense: Advance Variation, Lputian Variation','C02'],end:[300,1500,'the queen is won']}}},
  {name:'Against the Pirc',side:'w',head:'White',sec:'After King\u2019s Pawn (1.e4)',starts:'Three pawns and a quick castle',eco:'B09',fam:['Pirc Defense'],says:/Austrian Attack/,app:'Pirc Defense',
   lines:{'':{named:[11,'Pirc Defense: Austrian Attack, Weiss Variation','B09'],end:[0,130,'more room']},
          'Black hits with the c-pawn (5...c5)':{named:[10,'Pirc Defense: Austrian Attack, Dragon Formation','B09'],end:[0,130,'ahead in moves']},
          'Black starts with \u2026g6 (the Modern)':{fam:['Pirc Defense','Modern Defense'],named:[11,'Pirc Defense: Austrian Attack, Weiss Variation','B09'],end:[0,150,'more room']}}},
  {name:'Against the London',side:'b',head:'Black',sec:'Defenses to 1.d4 (Queen\u2019s Pawn)',starts:"Black's answer to the most common set-up",eco:'D02',fam:["Queen's Pawn Game"],says:/London System/,app:'London System',
   lines:{'':{named:[11,"Queen's Pawn Game: London System",'D02'],end:[-45,45,'level']},
          'White trades the bishops (7.Bxd6)':{named:[11,"Queen's Pawn Game: London System",'D02'],end:[-45,45,'level']},
          'The queen hits b2 (5...Qb6)':{named:[7,"Queen's Pawn Game: London System",'D02'],end:[-30,80,'level, with more room on the queenside']}}},
  {name:'Stop the four move mate',side:'b',head:'Black',sec:'Defenses to 1.e4 (King\u2019s Pawn)',starts:'What to do when the queen comes early',eco:'C20',fam:["King's Pawn Game","Bishop's Opening"],says:/four moves/,app:"King's Pawn Game",
   lines:{'':{named:[3,"King's Pawn Game: Wayward Queen Attack",'C20'],end:[0,150,'the attack is over and the trip cost White time']},
          'The bishop comes first (2.Bc4)':{named:[3,"Bishop's Opening",'C23'],end:[200,2000,'you win a piece']}}},
];
const md5=s=>crypto.createHash('md5').update(s).digest('hex').slice(0,12);
const F='abcdefgh',uci=m=>F[m.fc]+(8-m.fr)+F[m.tc]+(8-m.tr)+(m.promo?m.promo.toLowerCase():'');
const lsrc=fs.readFileSync(SRC,'utf8');
const C=(()=>{const w={};try{new Function('window',lsrc)(w);}catch(e){}return w.CTLESSONS||{};})();
const ALL=[];for(const k of ['OPENINGS','ENDGAMES','MORE'])for(const o of (C[k]||[]))ALL.push(o);
const linesOf=o=>[{key:'',name:o.name,x:o}].concat((o.vars||[]).map(v=>({key:v.name,name:o.name+' > '+v.name,x:v})));
const replay=x=>x.fen?E.loadSANs(x.line||[],E.fromFEN(x.fen)):E.loadSANs(x.line||[]);
const mine=at=>SIX.some(s=>at===s.name||at.startsWith(s.name+' > ')||at.startsWith(s.name+' ')||at.startsWith(s.name+','));
// the rows of the opening list on the way of these lessons, by position: a row that one of the starts below begins with, or that begins with one of them
const STARTS=['1. e4 c6 2. d4 d5 3. exd5','1. e4 d5 2. exd5','1. e4 e6 2. d4 d5 3. e5','1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4','1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. f4','1. d4 d5 2. Bf4','1. d4 d5 2. Nf3 Nf6 3. Bf4','1. e4 e5 2. Qh5','1. e4 e5 2. Bc4 Nc6 3. Qh5'];
const UNNAMED=/^(King's Pawn (Game|Opening)|Queen's Pawn Game|King's Knight Opening(: Normal Variation)?|Zukertort Opening|Formation(:.*)?)$/;   // too general to name: gates/opening-book/build.js's own rule (1.e4, 1.d4 d5 and the like)
function listed(){const at=new Map();let n=0;
  for(const f of 'abcde'){const txt=fs.readFileSync(path.join(ROOT,'gates','opening-book',f+'.tsv'),'utf8');
    for(const row of txt.split('\n').slice(1)){if(!row.trim())continue;const c=row.split('\t');if(!STARTS.some(p=>c[2]===p||c[2].startsWith(p+' ')||p.startsWith(c[2]+' ')))continue;const r=E.loadSANs(E.parsePGN(c[2]));if(!r.ok||!r.plies.length)continue;n++;
      const k=E.bookKey(r.positions[r.positions.length-1]);if(!at.has(k))at.set(k,[]);at.get(k).push({eco:c[0],name:c[1]});}}
  return {at,n};}
function engine(){const p=cp.spawn(process.execPath,[path.join(ROOT,'stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',w=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(w)w(l);}});
  const send=s=>p.stdin.write(s+'\n');const until=pr=>new Promise(r=>{w=l=>{if(pr(l)){w=null;r(l);}};});
  const go=(fen,extra)=>new Promise(res=>{let sc=null,mate=null;w=l=>{if(l.startsWith('info ')&&/ score /.test(l)){const m=/ score (cp|mate) (-?\d+)/.exec(l);if(m){if(m[1]==='mate'){mate=+m[2];sc=mate>0?100000-mate:-100000-mate;}else{mate=null;sc=+m[2];}}}else if(l.startsWith('bestmove')){w=null;res({sc,mate,bm:l.split(' ')[1]});}};send('ucinewgame');send('position fen '+fen);send('go depth '+DEPTH+(extra||''));});
  return {async init(){send('uci');await until(l=>l==='uciok');send('isready');await until(l=>l==='readyok');},go,quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
const fmt=r=>r?(r.mate!=null?'M'+r.mate:String(r.sc)):'none';
const mv=(i,white,san)=>(Math.floor(i/2)+1)+(white?'.':'\u2026')+san;

// ---------------------------------------------------------------- IN NODE
function nodeHalf(){
  L.note('lessons from '+path.relative(process.cwd(),SRC)+' md5 '+md5(lsrc)+'; the rules of the game from chess.jsx md5 '+E.SOURCE_MD5);
  const found=SIX.map(s=>({s,all:ALL.filter(o=>o.name===s.name)}));
  const lines=[];for(const f of found)if(f.all.length===1)for(const l of linesOf(f.all[0]))lines.push(Object.assign({s:f.s,o:f.all[0],r:replay(l.x)},l));
  const nMoves=lines.reduce((t,l)=>t+(l.x.line||[]).length,0),nNotes=lines.reduce((t,l)=>t+(l.x.notes||[]).filter(n=>String(n||'').trim()).length,0);
  const shape=found.filter(f=>{const o=f.all[0];return f.all.length!==1||!String(o.idea||'').trim()||!String(o.plans||'').trim()||!(o.vars&&o.vars.length>=1&&o.vars.length<=2)||linesOf(o).some(l=>!(l.x.line&&l.x.line.length>=8)||(l.x.notes||[]).length!==l.x.line.length||l.x.notes.some(n=>!String(n||'').trim())||(l.key&&(!String(l.x.idea||'').trim()||!String(l.x.plans||'').trim())))||o.side!==f.s.side||(C.MORE||[]).indexOf(o)<0;}).map(f=>f.s.name+(f.all.length!==1?' (in the library '+f.all.length+' times)':''));
  L.say(found.length===6&&!shape.length&&lines.length>=12&&nMoves>=150,'TC-LS41a node DENOMINATOR the six lessons are in the library once each, at the end of the later lessons, each with a first card, a plan, a note under every move and one or two side lines: '+lines.length+' lines, '+nMoves+' moves, '+nNotes+' notes'+(shape.length?' - NOT: '+shape.join('; '):''),shape);
  // legal, and written as the app writes it
  const bad=[];for(const l of lines){const line=l.x.line||[];if(!l.r.ok||l.r.plies.length!==line.length){bad.push(l.name+': not legal at move '+(l.r.plies.length+1)+' ('+line[l.r.plies.length]+')');continue;}line.forEach((s,i)=>{if(l.r.plies[i].san!==s)bad.push(l.name+' '+mv(i,l.r.positions[i].turn==='w',s)+' is written '+l.r.plies[i].san+' by the app');});}
  L.say(lines.length>0&&!bad.length,'TC-LS41b node every one of the '+nMoves+' moves is legal in its position by the app\'s own rules and is written as the app writes it'+(bad.length?' - NOT: '+bad.slice(0,6).join('; '):''),bad.slice(0,20));
  // names and move orders against the list
  const B=listed(),nb=[];let nNamed=0;
  for(const l of lines){if(!l.r.ok)continue;const want=l.s.lines[l.key];if(!want){nb.push(l.name+': this gate has no expectation for a line of that name');continue;}let last=null;
    for(let i=1;i<l.r.positions.length;i++){const rows=B.at.get(E.bookKey(l.r.positions[i]));if(!rows||rows.every(x=>UNNAMED.test(x.name)))continue;nNamed++;last={ply:i,rows};const fam=rows.map(x=>x.name.split(':')[0]);if(!fam.some(x=>(want.fam||l.s.fam).includes(x)))nb.push(l.name+' after move '+i+' the list says "'+rows[0].name+'", not an opening of this lesson');}
    if(!last||last.ply!==want.named[0]||!last.rows.some(x=>x.name===want.named[1]&&x.eco===want.named[2]))nb.push(l.name+': the last position the list names is '+(last?'after move '+last.ply+' "'+last.rows.map(x=>x.eco+' '+x.name).join(' / ')+'"':'none')+', expected after move '+want.named[0]+' "'+want.named[2]+' '+want.named[1]+'"');
    if(!l.key){if(l.o.eco!==want.named[2])nb.push(l.name+': its code is '+l.o.eco+', the list\'s for its line is '+want.named[2]);const lab=E.bookLabel(l.r.positions[want.named[0]]);if(lab!==l.s.app)nb.push(l.name+': the app calls that position "'+lab+'", expected "'+l.s.app+'"');
      if(!l.s.says.test([l.o.name,l.o.idea,l.o.plans].concat(l.o.notes||[]).join(' ')))nb.push(l.name+': its texts do not name its opening ('+l.s.says+')');}}
  for(const s of SIX)for(const k of Object.keys(s.lines))if(!lines.some(l=>l.s===s&&l.key===k))nb.push(s.name+(k?' > '+k:'')+': expected by this gate, not in the library');
  L.say(B.n>=100&&nNamed>=60&&!nb.length,'TC-LS41c node names and move orders agree with the list of named positions ('+B.n+' rows of it start as these lessons do; '+nNamed+' positions of the '+lines.length+' lines are on it): each is of the lesson\'s own opening, and the last one named on each line is the expected one, with its code and the app\'s own name'+(nb.length?' - NOT: '+nb.slice(0,5).join('; '):''),nb.slice(0,20));
  // the notes against their boards: gate 526's readers over the same file
  process.env.CT_LESSONS=SRC;const G=require('./526-lesson-notes-say-what-the-board-shows.js');
  const read={},wrong=[];for(const k of Object.keys(G.T))for(const x of G.T[k]){if(!mine(x.at))continue;read[k]=(read[k]||0)+1;if(!x.ok)wrong.push(x.at+' ("'+x.s.slice(0,80)+'": '+x.why+')');}
  const nRead=Object.values(read).reduce((a,b)=>a+b,0);const myNotes=G.NOTES.filter(n=>mine(n.l.name));
  const take=myNotes.filter(n=>/^(?:\u2026|\.\.\.)?\s*(Recaptur\w*|Take\w*)\b/i.test(n.s)),takeBad=take.filter(n=>!/x/.test(n.san)).map(n=>n.at);
  L.say(myNotes.length>=150&&nRead>=150&&(read.hit||0)>=80&&(read.move||0)>=15&&(read.man||0)>=15&&!wrong.length,'TC-LS41d node the notes say what the board shows: all '+nRead+' claims gate 526\'s readers take from the six lessons\' '+myNotes.length+' notes and their cards hold ('+Object.keys(read).map(k=>k+' '+read[k]).join(', ')+')'+(wrong.length?' - NOT '+wrong.length+': '+wrong.slice(0,6).join('; '):''),wrong.slice(0,30));
  L.say(take.length>=10&&!takeBad.length,'TC-LS41d node all '+take.length+' notes that begin with Take or Recapture sit on a move that takes something'+(takeBad.length?' - NOT: '+takeBad.join('; '):''),takeBad);
  // a reason in a few words
  const thin=myNotes.filter(n=>n.s.trim().split(/\s+/).length<2).map(n=>n.at+' ("'+n.s+'")'),long=myNotes.filter(n=>n.s.length>3*LINE_CH);
  L.say(myNotes.length>0&&!thin.length&&long.length<=myNotes.length/10,'TC-LS41e node every note says more than a bare word, and '+long.length+' of the '+myNotes.length+' are longer than about three lines of his phone\'s bubble ('+(3*LINE_CH)+' characters)'+(long.length?': '+[...new Set(long.map(n=>n.at+' ('+n.s.length+')'))].slice(0,8).join('; '):'')+(thin.length?' - NOT: '+thin.slice(0,5).join('; '):''),thin);
  // no new repeat
  const clean=a=>(a||[]).map(s=>E.cleanSAN(s)),starts=(a,b)=>a.length<=b.length&&a.every((s,i)=>s===b[i]);
  const every=ALL.filter(o=>o.line&&!o.fen).map(o=>({o,ls:linesOf(o).map(l=>clean(l.x.line))}));
  const repeats=(pool)=>pool.filter(a=>a.ls.every(la=>pool.some(b=>b!==a&&b.ls.some(lb=>starts(la,lb))))).map(a=>a.o.name);
  const newOnes=every.filter(a=>SIX.some(s=>s.name===a.o.name)),old=every.filter(a=>!newOnes.includes(a));
  const dup=[];for(const a of newOnes)for(const la of a.ls)for(const b of every)if(b!==a)for(const lb of b.ls)if(starts(la,lb))dup.push(a.o.name+' ['+la.length+' moves] is the start of a line of '+b.o.name);
  const was=repeats(old),now=repeats(every).filter(n=>!was.includes(n));
  L.say(newOnes.length===6&&old.length>=130 /* LS42 (batch 18, B9): fourteen lessons became a line of another, so 132 where there were 146 */&&!dup.length&&!now.length,'TC-LS41f node no new repeat: no line of the six is the start of another lesson\'s line, and none of the '+old.length+' other lessons with a line has all its lines as the start of another\'s because of them ('+was.length+' were so before, the same '+was.length+' now)'+(dup.length||now.length?' - NOT: '+dup.concat(now.map(n=>n+' is a repeat now')).slice(0,5).join('; '):''),dup.concat(now));
  // where they stand, by the app's own function
  E.LIB.length=0;E.LIB.push(...(C.OPENINGS||[]),...(C.ENDGAMES||[]),...(C.MORE||[]));
  const groups=E.libGroups('openings'),place=[];let total=0;const rowsOf={};
  for(const g of groups)for(const sub of g.subs){total+=sub.idxs.length;rowsOf[(g.head.w?'White':'Black')+'|'+sub.label]=sub.idxs.map(i=>E.LIB[i].name);}
  const bySec={};for(const s of SIX){const k=s.head+'|'+s.sec;(bySec[k]=bySec[k]||[]).push(s.name);}
  for(const k of Object.keys(bySec)){const rows=rowsOf[k],want=bySec[k];if(!rows){place.push('no section "'+k+'" on the page');continue;}const at=want.map(n=>rows.indexOf(n));
    if(at.some(i=>i<0)){place.push(want.filter((n,j)=>at[j]<0).join(', ')+' not under "'+k+'"');continue;}
    if(at.some((i,j)=>i!==at[0]+j))place.push('under "'+k+'" they stand at rows '+at.map(i=>i+1).join(', ')+', not together in the picture\'s order');
    const before=rows.slice(0,at[0]),after=rows.slice(at[at.length-1]+1);if(before.some(n=>!E.LIB_POP[n])||after.some(n=>E.LIB_POP[n]))place.push('under "'+k+'" they do not stand between the lessons that have a rank and those that have none (before: '+before.slice(-2).join(', ')+'; after: '+after.slice(0,2).join(', ')+')');}
  const nOpen=ALL.filter(o=>E.groupOf(o.cat)==='openings').length;
  L.say(groups.length===2&&total===nOpen&&!place.length,'TC-LS41g node where they stand, by the app\'s own libGroups: '+Object.keys(bySec).map(k=>k.replace('|',' > ')+': '+bySec[k].map(n=>n+' (row '+((rowsOf[k]||[]).indexOf(n)+1)+' of '+(rowsOf[k]||[]).length+')').join(', ')).join('; ')+'; the Openings count '+total+' is the file\'s own'+(place.length?' - NOT: '+place.join('; '):''),place);
  return {lines,groups,rowsOf,nOpen};
}

// ---------------------------------------------------------------- THE ENGINE
async function engineHalf(N){
  const en=engine();await en.init();const seen=new Map(),bad=[];let n=0,worst={d:-1e9};
  for(const l of N.lines){if(!l.r.ok)continue;for(let i=0;i<l.r.plies.length;i++){const g=l.r.positions[i];if(g.turn!==l.s.side)continue;const fen=E.toFEN(g),u=uci(l.r.plies[i].move),k=fen+'|'+u;if(seen.has(k))continue;
      const b=await en.go(fen,''),m=u===b.bm?b:await en.go(fen,' searchmoves '+u);const ok=b.sc!=null&&m.sc!=null&&(u===b.bm||m.sc>=b.sc-NEAR);seen.set(k,ok);n++;const d=b.sc-m.sc;if(d>worst.d)worst={d,at:l.name+' '+mv(i,g.turn==='w',l.r.plies[i].san)};
      if(!ok)bad.push(l.name+' '+mv(i,g.turn==='w',l.r.plies[i].san)+' '+fmt(m)+' against '+b.bm+' '+fmt(b));}}
  L.say(n>=60&&!bad.length,'TC-LS41h engine every one of the '+n+' taught moves (the learner\'s own, each position once) is the engine\'s best or within half a pawn of it at depth '+DEPTH+'; the widest gap is '+worst.d+' hundredths ('+worst.at+')'+(bad.length?' - NOT '+bad.length+': '+bad.slice(0,8).join('; '):''),bad);
  const out=[],off=[];for(const l of N.lines){if(!l.r.ok)continue;const want=l.s.lines[l.key];if(!want)continue;const g=l.r.positions[l.r.positions.length-1];const r=await en.go(E.toFEN(g),'');const forMe=r.sc==null?null:(g.turn===l.s.side?r.sc:-r.sc);
    out.push((l.key||'main line')+' '+forMe);if(forMe==null||forMe<want.end[0]||forMe>want.end[1])off.push(l.name+': '+forMe+' for the learner, where the card says "'+want.end[2]+'" ('+want.end[0]+' to '+want.end[1]+')');}
  en.quit();
  L.say(out.length>=12&&!off.length,'TC-LS41i engine the score at the end of each of the '+out.length+' lines, from the learner\'s side in hundredths of a pawn, is what its card says ('+out.join(', ')+')'+(off.length?' - NOT: '+off.join('; '):''),off);
}

// ---------------------------------------------------------------- ON THE SCREEN
const PAGE=()=>{const t=e=>(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim();const bg=document.querySelector('[data-ct="lib-group-n"]');
  const rows=[...document.querySelectorAll('button[data-lib-row]')].filter(b=>b.getBoundingClientRect().width>100).map(b=>{const r=b.getBoundingClientRect(),box=b.parentElement,sub=box&&box.parentElement,grp=sub&&sub.parentElement,sec=sub&&sub.querySelector('[data-ct="lib-sec"]'),n=sec&&sec.querySelector('[data-ct="lib-sec-n"]');
    const sp=[...b.querySelectorAll('span')].filter(s=>s.style.display==='block'),nm=sp[0],idea=sp[1],hd=grp&&grp.firstElementChild;
    return {i:+b.getAttribute('data-lib-row'),name:nm?t(nm).replace(/\s*[\u2605\u2713].*$/,''):'',idea:idea?t(idea):'',nameCut:!!nm&&nm.scrollWidth>nm.clientWidth+1,sec:sec?t(sec).replace(n?t(n):'','').replace(/[\u203a\u25b8\u25be>]\s*$/,'').trim():'',head:hd&&!hd.querySelector('[data-ct="lib-sec"]')?t(hd):'',y:Math.round(r.top+window.scrollY),h:Math.round(r.height)};});
  return {badge:bg?t(bg):null,rows,closed:document.querySelectorAll('[data-ct="lib-sec"][aria-expanded="false"]').length};};
const CARD=()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(!g)return null;let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;return (q.innerText||'').replace(/\s+/g,' ').trim();};
const COUNT=async(b)=>{const rd=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-count"]');const r=e&&e.getBoundingClientRect();return e&&r.width>0?(e.innerText||'').replace(/[\u25be\s]+/g,' ').trim():null;});let t=await rd();if(!t){await b.page.click('button[aria-label="More for this lesson"]',{timeout:4000}).catch(()=>{});await b.settle(500);t=await rd();await D.closeSheet(b);}return t;};
const BUBBLE=(b)=>b.page.evaluate(()=>{const t=k=>{const e=document.querySelector('[data-ct="'+k+'"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};return {move:t('lesson-bubble-move'),text:t('lesson-bubble-txt')||t('lesson-note')};});
const SHEET_LINES=(names)=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim().replace(/^\u2713\s*/,'');return names.map(n=>[...document.querySelectorAll('button')].filter(e=>vis(e)&&t(e)===n).length);};
async function screenHalf(N,geo){const T=geo+' ',six=SIX.map(s=>s.name);
  const b=await L.launch(L.geoOpts({geo,name:'g588-'+geo,store:{ct_pool:'3'}}));
  try{await b.open();await D.states.discover(b);
    const tile=await b.page.evaluate(()=>{const g=document.querySelector('[data-ct="discover-tiles"]');const x=g&&[...g.querySelectorAll('button')].find(e=>/^Openings/.test((e.innerText||'').replace(/^\S+\s+(?=Openings)/,'').trim()));return x?(x.innerText||'').replace(/\s+/g,' ').trim():null;});
    await D.group(b,'Openings');const p=await b.page.evaluate(PAGE);const names=p.rows.map(r=>r.name);
    L.say(p.closed===0&&N.nOpen>0/* the file's own number: 90 or more was asked for until LS42 folded lessons that repeated another (98 to 88, batch 18) */&&String(p.rows.length)===p.badge&&new Set(names).size===names.length&&new RegExp('\\b'+p.rows.length+' lessons$').test(tile||'')&&p.rows.length===N.nOpen,'TC-LS41j '+T+'DENOMINATOR the Openings page is up with every section open: '+p.rows.length+' rows, each name once, its count reads '+p.badge+', Discover\'s tile "'+tile+'", and the file has '+N.nOpen+' opening lessons',{badge:p.badge,tile,rows:p.rows.length});
    const off=[];for(const s of SIX){const r=p.rows.filter(x=>x.name===s.name);if(r.length!==1){off.push(s.name+': '+r.length+' rows');continue;}const x=r[0],sameSec=p.rows.filter(y=>y.sec===x.sec&&y.head===x.head).sort((a,c)=>a.y-c.y).map(y=>y.name),want=N.rowsOf[s.head+'|'+s.sec]||[];
      if(x.sec!==s.sec||!new RegExp(s.head).test(x.head))off.push(s.name+' stands under "'+x.head+' > '+x.sec+'"');else if(sameSec.indexOf(s.name)!==want.indexOf(s.name)||sameSec.length!==want.length)off.push(s.name+' is row '+(sameSec.indexOf(s.name)+1)+' of '+sameSec.length+' there, the app\'s order says '+(want.indexOf(s.name)+1)+' of '+want.length);
      if(x.nameCut)off.push(s.name+': its name is cut in the row');if(!x.idea.startsWith(s.starts))off.push(s.name+': its second line begins "'+x.idea.slice(0,50)+'"');}
    L.say(!off.length,'TC-LS41k '+T+'each of the six has one row under its own heading, at the row the app\'s order gives it, its name whole and its second line beginning with the picture\'s words'+(off.length?' - NOT: '+off.join('; '):''),off);
    for(const nm of ['Against the Caro-Kann','Stop the four move mate']){const s=SIX.find(x=>x.name===nm),o=ALL.find(x=>x.name===nm);if(!o){L.say(false,'TC-LS41m '+T+nm+' is in the library');continue;}
      let err=null;try{await D.group(b,'Openings');await D.openRow(b,new RegExp('^'+nm.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$'));}catch(e){err=String(e).slice(0,160);}
      const card=await b.page.evaluate(CARD);const norm=x=>String(x).replace(/\s+/g,' ').trim();
      const all=(await b.page.evaluate(PAGE)).rows,ord=N.groups.flatMap(g=>g.subs.flatMap(x=>x.idxs.map(i=>E.LIB[i].name))),num=ord.indexOf(nm)+1;
      if(await D.hasBtn(b,/^Watch the moves/))await D.startDemoPaused(b);const cnt=await COUNT(b);
      L.say(!err&&!!card&&card.includes(norm(o.name))&&card.includes(norm(o.idea))&&card.includes(norm(o.plans))&&new RegExp('^Lesson '+num+' of '+ord.length+' Openings$').test(cnt||''),'TC-LS41m '+T+nm+': its row opens the first card with its name, its first text and its plan word for word, and the count box reads "'+cnt+'" (row '+num+' of '+ord.length+' on the page)',{err,card:card&&card.slice(0,120),cnt});
      await b.page.click('button[aria-label="More for this lesson"]',{timeout:4000}).catch(()=>{});await b.settle(500);const vn=(o.vars||[]).map(v=>v.name),got=await b.page.evaluate(SHEET_LINES,vn);await D.closeSheet(b);
      L.say(vn.length>=1&&got.every(n=>n>=1),'TC-LS41n '+T+nm+': the More sheet offers its '+vn.length+' side line(s) by name ('+vn.join(' | ')+': '+got.join(', ')+' button(s) each)',{vn,got});
      const k=nm==='Against the Caro-Kann'?5:6;await D.fwd(b,k);await b.settle(500);const m=await BUBBLE(b);const want=norm(o.notes[k-1]),lead=norm(String(m.text||'')).replace(/\s*\bmore\b\s*\u25be?\s*$/,'');const bd=await b.board();
      L.say(new RegExp(o.line[k-1].replace(/[+#]/g,'')).test(m.move||'')&&lead.length>=20&&want.startsWith(lead.slice(0,Math.min(lead.length,want.length)))&&!!bd&&bd.flip===(s.side==='b'),'TC-LS41o '+T+nm+': '+k+' moves into the demo the bubble shows the file\'s own note under '+(m.move||'no move')+' ("'+lead.slice(0,70)+'"), and the board is seen from '+(bd&&bd.flip?'Black':'White')+'\'s side',{m,want,flip:bd&&bd.flip});
      const v=(o.vars||[])[0];if(v){await b.page.click('button[aria-label="More for this lesson"]',{timeout:4000}).catch(()=>{});await b.settle(500);
        const hit=await b.page.evaluate((n)=>{const e=[...document.querySelectorAll('button')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&(x.innerText||'').replace(/\s+/g,' ').trim().replace(/^\u2713\s*/,'')===n;});if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true;},v.name);await b.settle(700);
        if(await D.hasBtn(b,/^Watch the moves/))await D.tapBtn(b,/^Watch the moves/,300);if((await D.playBtnLabel(b))!=='\u21bb')await D.tapBtn(b,/^Play or pause$/,150).catch(()=>{});await D.toEnd(b);const e=await BUBBLE(b);const wv=norm(v.notes[v.notes.length-1]),le=norm(String(e.text||'')).replace(/\s*\bmore\b\s*\u25be?\s*$/,'');
        L.say(hit&&new RegExp(v.line[v.line.length-1].replace(/[+#]/g,'')).test(e.move||'')&&le.length>=20&&wv.startsWith(le.slice(0,Math.min(le.length,wv.length))),'TC-LS41o '+T+nm+': its side line "'+v.name+'", picked in the More sheet and stepped to its end, shows that line\'s own last note under '+(e.move||'no move')+' ("'+le.slice(0,60)+'")',{hit,e,wv});}
    }
    // practice on the first of them: the taught move is taken, another is refused
    {let err=null,ok1=null,bad1=null;try{await D.group(b,'Openings');await D.openRow(b,/^Against the Caro-Kann$/);await D.startDemoPaused(b);await D.toEnd(b);await D.tapBtn(b,/^(\u270b Now I'll try it|Now I'll try it)$/,500);
        await b.move('d2','d4',900);bad1=await D.noteText(b);await D.tapBtn(b,/^Try again$/,600);await b.move('e2','e4',1200);ok1=await D.noteText(b);}catch(e){err=String(e).slice(0,160);}
      L.say(!err&&/^\u2717 /.test(bad1||'')&&/\u2713 e4, correct: /.test(ok1||''),'TC-LS41p '+T+'Against the Caro-Kann in practice: 1.d4 is refused ("'+String(bad1||'').slice(0,60)+'") and the taught 1.e4 is taken ("'+String(ok1||'').slice(0,60)+'")',{err,bad1,ok1});}
    L.say(b.errs.length===0,'TC-LS41q '+T+'zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
  }finally{await b.close();}
}

L.run(async()=>{
  const N=nodeHalf();if(!PARTS.includes('node'))L.note('the node half always runs: the other halves read what it found');
  if(PARTS.includes('engine'))await engineHalf(N);else L.note('SCOPED: the engine half was left out (CT_G588_PARTS='+PARTS.join(',')+') - TC-LS41h and TC-LS41i did not run');
  if(PARTS.includes('screen'))for(const geo of GEOS)await screenHalf(N,geo);else L.note('SCOPED: the screen half was left out (CT_G588_PARTS='+PARTS.join(',')+') - TC-LS41j to TC-LS41q did not run');
},'588-six-lessons-that-were-missing');
