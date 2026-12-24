'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: the engine half starts the repository's own Stockfish in node (stockfish-18-lite-single.js, one thread, depth 18) as gate 588 does; the screen half
// passes ct_pool '3' on every launch and reads no engine number.
// gates/regress/590-seven-lessons-go-deeper-and-fourteen-are-a-line-of-their-parent.js - LS42 (US-R405). TC-LS42a..TC-LS42r. NO LESSON ONLY REPEATS ANOTHER, AND NOTHING LEARNED IS LOST.
//
// WHY [batch 18 #557, seat B9; jobs/six-known-lessons-go-deeper-and-the-rest-fold-in-2026-12-23; his answer A on question 286, 23 Dec 2026, part 3 of its picture; the second app audit's B2-14 with its
// recheck]. 21 lessons played only moves that one other lesson plays, and their progress was kept apart: who had learned the Winawer as a line of the French Defense saw the lesson French: Winawer as
// not started. The best known go on past the point where the other lesson stops; the rest are a line of it now, with their days, and their old name still finds them. Two of the 21 were not as the job's
// text has them, by the lead's word of 24 Dec 2026: the Falkbeer is Black's only answer to the King's Gambit and the line that repeats it is played from White's side, so it stays and goes deeper as a
// seventh; and Ruy Lopez: Closed is White's while the line that repeats it is Black's (the Marshall Attack), so it went into the Ruy L\u00f3pez itself, whose own line goes on to move 9.
//
// WHAT IS READ, AND WITH WHAT. lessons.js (CT_LESSONS names another copy) and the app's own functions (gates/engine-extract.js: the re-keyings, the place, the last lesson's number, the filter, the
// pull's merge). The tables DEEP and FOLD below are this gate's own, written by hand from the library as it was at b18-int 152023fb: a fold that goes elsewhere, or a lesson that stops short, is red.
//
//   IN NODE
//   TC-LS42a DENOMINATOR 159 lessons: 88 openings, 49 gambits, 22 endgames, each name once; none of the fourteen old names among them, each of the seven there once.
//   TC-LS42b THE SEVEN GO DEEPER: each begins with the whole line of the lesson that repeated it and goes four to six moves past its end; every move legal and written as the app writes it; a note under
//            each, a first card and a plan; and the Ruy L\u00f3pez's own line holds the old Closed lesson and goes on.
//   TC-LS42c NO LESSON'S MOVES ARE ALL ANOTHER LESSON'S: of every pair of lessons, in none does the second play every line of the first (21 before). And the one lesson whose lines are all played elsewhere,
//            by three different lessons, is the Queen's Gambit, the front door to them; a second one is red.
//   TC-LS42d THE FOURTEEN ARE LINES: the app's table (LIB_FOLDED) says of each what this gate says, the line is there, it begins with every move the old lesson had, and the learner has the same side.
//   TC-LS42e THE NOTES SAY WHAT THE BOARD SHOWS: every claim gate 526's readers take from the new notes and cards holds, with how many of each kind; a note that begins with Take or Recapture is on a capture.
//   TC-LS42f every note has a reason in a few words, and none is longer than about three lines of his phone's bubble.
//   TC-LS42g THE LIST OF NAMED POSITIONS AGREES: every position of the seven lines that the list names is of the lesson's own opening, and the last one is the one expected.
//   TC-LS42h THE ACCOUNT THAT LEARNED EACH OF THE 21, with other days on the lines that repeated them: taken in by a new phone (the pull's own steps), every day is there, under the lesson's name or its line's;
//            nothing stands under an old name; a second pass changes nothing; and a phone still on the old app adds its day without taking one away.
//   TC-LS42i THE TRAINER'S MARKS (ct_train) are the lesson's, the larger count of the two; the coach's plan keeps the names it asked for and drops none.
//   TC-LS42j THE LAST LESSON: each of the old library's 173 numbers leads to the same lesson, or to the one it is in; a number from the account is moved once, whichever build wrote it, and never twice.
//   TC-LS42k THE PLACE a folded lesson was left at is its line's in the other lesson: the same board, the same side, for the demo and for practice; a lesson with a place of its own keeps it.
//   TC-LS42l THE FILTER, by the app's own functions: each old name typed on the page where the lesson stood leaves the lesson it is in; an empty box shows no lesson of another page.
//   TC-LS42m NO GAME'S BOOK COUNT MOVES by the longer Ruy L\u00f3pez: a game that follows the whole line has the ten Book moves it had.
//   WITH THE ENGINE
//   TC-LS42n EVERY TAUGHT MOVE of the seven and of the Ruy L\u00f3pez's line is the engine's best or within half a pawn of it at depth 18 (the learner's own moves, each position once), and the score at each line's end
//            is what its card says.
//   ON THE SCREEN
//   TC-LS42o (list; his phone and 320x568) the three pages draw as many rows as their counts say and as the file has, and Discover's tiles say the same.
//   TC-LS42p (filter; his phone) each old name typed on its page leaves its lesson's row, whose second line says which line it is; the row opens the lesson on that line, on its first card; and with the box
//            emptied the page is as it was.
//   TC-LS42q (deeper; his phone and 320x568) each of the seven, stepped to its end: the last move and its own note are on the screen and the board stands where it stood at the start.
//   TC-LS42r (account; his phone) signed in to the account that learned each of the 21: its plan of five folded lessons still reads 5/5, the French Defense has its two folded lines ticked, Home's Continue names
//            the lesson, and what goes back to the account carries the new names and the number's stamp. And zero app errors on every screen.
// SWITCHES: CT_G590_PARTS=node,engine,screen (all by default; the node half always runs) and CT_G590_BLOCKS=list,filter,deeper,account. CT_LESSONS=<file> reads another lessons.js in node.
// KNOW ITS LIMIT: depth 18 in node, one thread; whether a note's reason is a good one for a learner is a reader's judgement. The old lessons' moves in FOLD are typed by hand from the tree before.
const L=require('../lib');const E=require('../engine-extract');const D=require('../drive/lesson');const H=require('../drive/home');
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const ROOT=path.join(__dirname,'..','..');const SRC=path.resolve(process.env.CT_LESSONS||path.join(ROOT,'lessons.js'));
const PARTS=(process.env.CT_G590_PARTS||'node,engine,screen').split(',').map(s=>s.trim()).filter(Boolean),BLOCKS=(process.env.CT_G590_BLOCKS||'list,filter,deeper,account').split(',').map(s=>s.trim());
const DEPTH=18,NEAR=50,LINE_CH=45,S='\u00a7';
// stop: how many half-moves the line that repeated it has (the lesson and the line are named in parent). named: the last position of the line the list names. end: the band the engine's score at the line's
// end must lie in, hundredths of a pawn from the learner's side, and the words of the card or plan it stands for.
const DEEP=[
  {name:'Najdorf Sicilian',side:'b',parent:['Sicilian Defense',''],stop:10,fam:'Sicilian Defense',named:[15,'Sicilian Defense: Najdorf Variation, English Attack'],end:[-120,60,'a race']},
  {name:'Sicilian Dragon',side:'b',parent:['Sicilian Defense','Dragon Variation'],stop:10,fam:'Sicilian Defense',named:[20,'Sicilian Defense: Dragon Variation, Yugoslav Attack, Old Line'],end:[-150,40,'a race']},
  {name:'Berlin Defense',side:'w',parent:['Ruy L\u00f3pez (Spanish)','Berlin Defense'],stop:14,fam:'Ruy Lopez',named:[16,"Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense"],end:[-10,80,'a small edge']},
  {name:'Exchange Ruy L\u00f3pez',side:'w',parent:['Ruy L\u00f3pez (Spanish)','Exchange Variation'],stop:10,fam:'Ruy Lopez',named:[10,'Ruy Lopez: Exchange Variation, Gligoric Variation'],end:[-20,80,'an even ending with a plan']},
  {name:'French: Advance',side:'b',parent:['French Defense','Advance (3.e5)'],stop:10,fam:'French Defense',named:[9,'French Defense: Advance Variation, Paulsen Attack'],end:[-90,60,'a target on d4']},
  {name:'Two Knights Defense',side:'b',parent:['Italian Game','Two Knights Defense'],stop:12,fam:'Italian Game',named:[16,'Italian Game: Two Knights Defense, Polerio Defense, Suhle Defense'],end:[-100,40,'a pawn down, ahead in development']},
  {name:'Falkbeer Counter-Gambit',side:'b',parent:["King's Gambit",'Falkbeer Counter-Gambit (2...d5)'],stop:8,fam:"King's Gambit Declined",named:[14,"King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit, Main Line"],end:[-120,30,'about level']},
];
// the fourteen: the old name, the lesson and the line it is, the page it stood on, its number in the old library, the learner's side and the moves it had
const FOLD=[
  ['Accelerated Dragon','Sicilian Defense','Accelerated Dragon','openings',84,'b','e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6'],
  ["King's Indian Attack",'R\u00e9ti Opening',"King's Indian Attack",'openings',88,'w','Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O'],
  ['Vienna Gambit','Vienna Game','Vienna Gambit','gambits',93,'w','e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3'],
  ['Caro-Kann: Advance','Caro-Kann Defense','Advance (3.e5 Bf5)','openings',112,'b','e4 c6 d4 d5 e5 Bf5'],
  ['French: Winawer','French Defense','Winawer (3.Nc3 Bb4)','openings',114,'b','e4 e6 d4 d5 Nc3 Bb4'],
  ['Budapest Gambit','Budapest Gambit: Kieninger Trap','','gambits',119,'b','d4 Nf6 c4 e5 dxe5 Ng4'],
  ['Modern Benoni','Benoni Defense','','openings',121,'b','d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6'],
  ['Muzio Gambit',"King's Gambit",'','gambits',127,'w','e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3'],
  ['Sicilian: Classical','Sicilian Defense','Classical Variation','openings',131,'b','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6'],
  ['French: Exchange','French Defense','Exchange (3.exd5)','openings',134,'b','e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6'],
  ['Scandinavian: Portuguese','Portuguese Gambit','','gambits',136,'b','e4 d5 exd5 Nf6 d4 Bg4'],
  ['English: Reversed Sicilian','English Opening','Reversed Sicilian','openings',139,'w','c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5'],
  ['Ruy Lopez: Closed','Ruy L\u00f3pez (Spanish)','','openings',145,'w','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5'],
  ["King's Indian: Classical","King's Indian Defense",'Classical Main Line','openings',157,'b','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5'],
].map(([old,to,line,page,at,side,moves])=>({old,to,line,page,at,side,moves:moves.split(' '),key:to+(line?S+line:'')}));
// lessons the old library had at these numbers (it had 173): what the numbers of the others are held against
const OLD_AT={0:'Italian Game',62:'Closed Sicilian',80:'Rook vs Pawn',82:'Sicilian Dragon',94:'Falkbeer Counter-Gambit',148:"Swallow's Tail Mate",159:'Portuguese Gambit',164:'Wing Gambit (French)',166:"Dovetail Mate (Cozio's Mate)",172:'Stop the four move mate'},OLD_N=173;
const md5=s=>crypto.createHash('md5').update(s).digest('hex').slice(0,12),few=(a,n)=>a.length?' - NOT '+a.length+': '+a.slice(0,n||5).join('; '):'';
const lsrc=fs.readFileSync(SRC,'utf8');const C=(()=>{const w={};try{new Function('window',lsrc)(w);}catch(e){}return w.CTLESSONS||{};})();
const ALL=[];for(const k of ['OPENINGS','ENDGAMES','MORE'])for(const o of (C[k]||[]))ALL.push(o);
const les=n=>ALL.find(o=>o.name===n)||null,lineOf=(o,v)=>!o?null:v?(o.vars||[]).find(x=>x.name===v)||null:o,cl=s=>String(s).replace(/[+#!?]/g,'');
const starts=(a,b)=>a.length<=b.length&&a.every((s,i)=>cl(s)===cl(b[i]));
const linesOf=o=>[{v:'',line:o.line||[]}].concat((o.vars||[]).map(v=>({v:v.name,line:v.line||[]})));
const F='abcdefgh',uci=m=>F[m.fc]+(8-m.fr)+F[m.tc]+(8-m.tr)+(m.promo?m.promo.toLowerCase():''),mv=(i,san)=>(Math.floor(i/2)+1)+(i%2?'\u2026':'.')+san;
const RUY='Ruy L\u00f3pez (Spanish)',RUY_LINE='e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3'.split(' ');
const mineAt=at=>DEEP.some(d=>at===d.name||at.startsWith(d.name+' ')||at.startsWith(d.name+','));

// ---------------------------------------------------------------- IN NODE
function nodeHalf(){
  L.note('lessons from '+path.relative(process.cwd(),SRC)+' md5 '+md5(lsrc)+'; the app\'s functions from chess.jsx md5 '+E.SOURCE_MD5);
  const grp=o=>E.groupOf(o.cat),n=g=>ALL.filter(o=>grp(o)===g).length,names=ALL.map(o=>o.name),left=FOLD.filter(f=>les(f.old)).map(f=>f.old),gone=DEEP.filter(d=>names.filter(x=>x===d.name).length!==1).map(d=>d.name);
  L.say(ALL.length===OLD_N-14&&n('openings')===88&&n('gambits')===49&&n('endgames')===22&&new Set(names).size===names.length&&!left.length&&!gone.length&&FOLD.length===14&&DEEP.length===7,'TC-LS42a node DENOMINATOR the library has '+ALL.length+' lessons, each name once: '+n('openings')+' openings, '+n('gambits')+' gambits and '+n('endgames')+' endgames; none of the fourteen old names is a lesson and each of the seven is, once'+few(left.concat(gone)),{left,gone});
  // b: deeper
  const bad=[],runs=[];for(const d of DEEP){const o=les(d.name),p=lineOf(les(d.parent[0]),d.parent[1]);if(!o||!p){bad.push(d.name+(o?': the line that repeated it is gone ('+d.parent.join(' > ')+')':' is not in the library'));continue;}
    const r=E.loadSANs(o.line),past=o.line.length-p.line.length;runs.push({d,o,r});if(!r.ok||r.plies.length!==o.line.length)bad.push(d.name+': not legal at move '+(r.plies.length+1));else o.line.forEach((s,i)=>{if(r.plies[i].san!==s)bad.push(d.name+' '+mv(i,s)+' is written '+r.plies[i].san+' by the app');});
    if(p.line.length!==d.stop||!starts(p.line,o.line)||past<8||past>12)bad.push(d.name+': '+past+' half-moves past the '+p.line.length+' of '+d.parent.filter(Boolean).join(' > ')+(starts(p.line,o.line)?'':', and it does not begin with them'));
    if(o.side!==d.side||(o.notes||[]).length!==o.line.length||(o.notes||[]).some(x=>!String(x||'').trim())||!String(o.idea||'').trim()||!String(o.plans||'').trim())bad.push(d.name+': its side, a note, its first card or its plan is missing');}
  const ruy=les(RUY),rr=ruy?E.loadSANs(ruy.line):{ok:false,plies:[],positions:[]};if(!ruy||ruy.line.join(' ')!==RUY_LINE.join(' ')||!rr.ok||(ruy.notes||[]).length!==ruy.line.length)bad.push(RUY+': its own line is not the one to 9.h3 with a note under each move');
  L.say(runs.length===7&&!bad.length,'TC-LS42b node each of the seven begins with the line that repeated it and goes four to six moves past its end ('+runs.map(x=>x.d.name+' '+x.d.stop+' to '+x.o.line.length).join(', ')+' half-moves), legal, with a note under every move, a first card and a plan; and the Ruy L\u00f3pez\'s own line goes on to 9.h3'+few(bad),bad);
  // c: no repeat
  const LS=ALL.filter(o=>o.line&&!o.fen).map(o=>({o,ls:linesOf(o)})),rep=[],else3=[];for(const a of LS){for(const b of LS)if(a!==b&&a.ls.every(x=>b.ls.some(y=>starts(x.line,y.line))))rep.push(a.o.name+' in '+b.o.name);const by=a.ls.map(x=>(LS.find(b=>b!==a&&b.ls.some(y=>starts(x.line,y.line)))||{o:{}}).o.name);if(by.every(Boolean)&&!rep.some(r=>r.startsWith(a.o.name+' in ')))else3.push(a.o.name);}
  L.say(LS.length>=130&&!rep.length&&else3.join()==="Queen's Gambit",'TC-LS42c node of '+LS.length+' lessons that start from the first move none has every line inside one other lesson; the only one whose lines are all played by others is the Queen\'s Gambit, the front door to three ('+(else3.join(', ')||'none')+')'+few(rep,8),{rep,else3});
  // d: the table
  const T=E.LIB_FOLDED||{},off=[];for(const f of FOLD){const t=T[f.old],x=lineOf(les(f.to),f.line);if(!t||t[0]!==f.to||(t[1]||'')!==f.line||(t[2]||E.groupOf((les(f.to)||{}).cat||''))!==f.page)off.push(f.old+': the app says '+JSON.stringify(t));if(!x)off.push(f.key+' is not there');else if(!starts(f.moves,x.line))off.push(f.key+' does not begin with the moves of '+f.old);if((les(f.to)||{}).side!==f.side)off.push(f.to+' is played from the other side than '+f.old);}
  Object.keys(T).filter(k=>!FOLD.some(f=>f.old===k)).forEach(k=>off.push(k+' is in the app\'s table and not here'));const named=[].concat(...Object.values(E.RELATED||{}),Object.keys(E.RELATED||{}),Object.keys(E.LIB_POP||{}),...(E.COACH_PICKS||[]).map(x=>x.l),E.COACH_SOUND||[]).filter(x=>T[x]);
  L.say(!off.length&&!named.length&&new Set(FOLD.map(f=>f.key)).size===14,'TC-LS42d node each of the fourteen is a line of another lesson, on the learner\'s own side, that begins with every move it had, and the app\'s table says so; no list of the app (the order, the related lessons, the coach\'s) still names one'+few(off.concat(named.map(x=>x+' is still named by a list')),6),{off,named});
  // e, f: the notes
  process.env.CT_LESSONS=SRC;const G=require('./526-lesson-notes-say-what-the-board-shows.js');const read={},wrong=[],late=at=>at.startsWith(RUY)&&!/ > /.test(at);
  for(const k of Object.keys(G.T))for(const x of G.T[k]){if(!mineAt(x.at)&&!late(x.at))continue;read[k]=(read[k]||0)+1;if(!x.ok)wrong.push(x.at+' ("'+x.s.slice(0,80)+'": '+x.why+')');}
  const nRead=Object.values(read).reduce((a,b)=>a+b,0),NT=[];for(const x of runs.concat(ruy?[{d:{name:RUY},o:ruy}]:[]))(x.o.notes||[]).forEach((s,i)=>NT.push({at:x.d.name+' '+mv(i,x.o.line[i]),s:String(s),san:x.o.line[i]}));
  const take=NT.filter(x=>/^(?:\u2026|\.\.\.)?\s*(Recaptur\w*|Take\w*)\b(?! (?:your|his) share| [a-h][1-8] away| space)/i.test(x.s)),takeBad=take.filter(x=>!/x/.test(x.san)).map(x=>x.at+' ("'+x.s.slice(0,50)+'")');
  L.say(NT.length>=170&&nRead>=60&&!wrong.length&&take.length>=6&&!takeBad.length,'TC-LS42e node the '+NT.length+' notes of the seven and of the Ruy L\u00f3pez say what the board shows: all '+nRead+' claims gate 526\'s readers take from them and their cards hold ('+Object.keys(read).map(k=>k+' '+read[k]).join(', ')+'), and the '+take.length+' that begin with Take or Recapture are on a capture'+few(wrong.concat(takeBad),6),{wrong:wrong.slice(0,30),takeBad});
  const thin=NT.filter(x=>x.s.trim().split(/\s+/).length<2).map(x=>x.at+' ("'+x.s+'")'),long=NT.filter(x=>x.s.length>3*LINE_CH).map(x=>x.at+' ('+x.s.length+')');
  L.say(NT.length>0&&!long.length&&!thin.length,'TC-LS42f node none of the '+NT.length+' notes is a bare word and none is longer than about three lines of his phone\'s bubble ('+(3*LINE_CH)+' characters; the longest has '+Math.max(0,...NT.map(x=>x.s.length))+')'+few(thin.concat(long)),{thin,long});
  // g: the list of named positions
  const at=new Map();let nl=0;for(const f of 'abcde')for(const row of fs.readFileSync(path.join(ROOT,'gates','opening-book',f+'.tsv'),'utf8').split('\n').slice(1)){if(!/\t1\. e4 (c5|e5|e6)\b/.test(row)&&!/\t1\. e4$/.test(row))continue;const c=row.split('\t');if(!DEEP.some(d=>c[1].startsWith(d.fam)))continue;const r=E.loadSANs(E.parsePGN(c[2]));if(!r.ok||!r.plies.length)continue;nl++;const k=E.bookKey(r.positions[r.positions.length-1]);if(!at.has(k))at.set(k,[]);at.get(k).push(c[1]);}
  const nb=[];let nn=0;for(const {d,r} of runs){let last=null;r.positions.forEach((g,i)=>{const x=i&&at.get(E.bookKey(g));if(x){nn++;last=[i,x];if(!x.some(y=>y.startsWith(d.fam))&&i>=d.stop)nb.push(d.name+' after move '+i+': "'+x[0]+'"');}});if(!last||last[0]!==d.named[0]||!last[1].includes(d.named[1]))nb.push(d.name+': the last named position is '+(last?last[0]+' "'+last[1].join(' / ')+'"':'none')+', expected '+d.named[0]+' "'+d.named[1]+'"');}
  L.say(nl>=300&&nn>=30&&!nb.length,'TC-LS42g node the move orders agree with the list of named positions ('+nl+' rows, '+nn+' positions of the seven lines on it): each is of the lesson\'s opening and the last is the expected one'+few(nb),nb);
  // h, i: the account that learned each of the 21
  const day=i=>'2026-11-'+String(i+1).padStart(2,'0'),who=DEEP.map(d=>({old:d.name,key:d.name,par:d.parent[0]+(d.parent[1]?S+d.parent[1]:'')})).concat(FOLD.map(f=>({old:f.old,key:f.key,par:f.key})));
  const LP={},want={};who.forEach((w,i)=>{LP[w.old]={learned:true,days:[day(i)],bseq:1000+i};(want[w.key]=want[w.key]||new Set()).add(day(i));});   // each on a day of its own
  who.forEach((w,i)=>{if(i%2){const d2='2026-12-'+String(i+1).padStart(2,'0');LP[w.par]={learned:true,days:((LP[w.par]||{}).days||[]).concat(d2),bseq:2000+i};(want[w.par]=want[w.par]||new Set()).add(d2);}});   // every second line learned as the other lesson's too, on another day
  LP['Italian Game']={learned:true,days:['2026-10-01','2026-10-02']};want['Italian Game']=new Set(['2026-10-01','2026-10-02']);
  const meta={t:{ct_learnprog:1e12},s:{}},pull=(k,here,there)=>{const c=E.storeFit(k,there);return E.syncOne(k,here,c,E.syncMetaRead('{}'),E.syncMetaRead(JSON.stringify(meta)),E.syncMetaMerge(E.syncMetaRead('{}'),E.syncMetaRead(JSON.stringify(meta))),{plan:0});};
  const got=JSON.parse(pull('ct_learnprog',null,JSON.stringify(LP))||'{}'),lost=[];for(const k of Object.keys(want)){const d=((got[k]||{}).days||[]);if(d.join()!==[...want[k]].sort().join()||!(got[k]||{}).learned)lost.push(k+' has '+(d.join(',')||'nothing')+', it was learned on '+[...want[k]].sort().join(','));}
  const ghosts=Object.keys(got).filter(k=>T[k.split(S)[0]]),again=JSON.stringify(E.migLearnProg(got))===JSON.stringify(got),strange=Object.keys(got).filter(k=>{const [a,b]=k.split(S);return !lineOf(les(a),b||'');});
  const phone2=JSON.stringify(Object.assign({},got,{'Italian Game':{learned:true,days:['2026-12-24']}})),mix=JSON.parse(pull('ct_learnprog',phone2,JSON.stringify({'French: Winawer':{learned:true,days:['2026-12-30'],bseq:5}}))||'{}'),wk='French Defense'+S+'Winawer (3.Nc3 Bb4)';
  L.say(who.length===21&&Object.keys(want).length>=22&&!lost.length&&!ghosts.length&&!strange.length&&again&&((mix[wk]||{}).days||[]).join()===[...want[wk]].concat('2026-12-30').sort().join()&&(mix['Italian Game']||{}).days.join()==='2026-12-24','TC-LS42h node the account that learned each of the 21, taken in by a new phone: all '+Object.values(want).reduce((a,b)=>a+b.size,0)+' days are there under '+Object.keys(got).length+' lines the library has, none under an old name, a second pass changes nothing, and a day an old phone adds to French: Winawer joins the others'+few(lost.concat(ghosts.map(g=>g+' is still a name of its own'),strange.map(x=>x+' is no line of the library')),4)+(again?'':' - NOT: a second pass changes it'),{lost,ghosts,strange,mix:mix[wk]});
  const TR={};who.forEach((w,i)=>{TR[w.old]={learned:true,reps:3+i,last:1,due:2};});TR['French Defense']={learned:true,reps:50,last:9,due:9};const tr=JSON.parse(pull('ct_train',null,JSON.stringify(TR))||'{}'),trBad=who.filter(w=>{const n0=w.key.split(S)[0],m=Math.max(...who.filter(q=>q.key.split(S)[0]===n0).map(q=>TR[q.old].reps),n0==='French Defense'?50:0);return !tr[n0]||!tr[n0].learned||tr[n0].reps!==m;}).map(w=>w.old+' -> '+JSON.stringify(tr[w.key.split(S)[0]]));
  const plan=['French: Winawer','Vienna Gambit','Italian Game','No Such Lesson','French Defense','French: Winawer'],pl=E.migSlate(plan);E.LIB.push(...ALL);const pl2=E.migSlate(plan);E.LIB.length=0;
  L.say(!trBad.length&&!Object.keys(tr).some(k=>T[k])&&pl2.join('|')==='French: Winawer|Vienna Gambit|Italian Game|French Defense'&&pl.length===5,'TC-LS42i node the trainer\'s marks are the lesson\'s, with the larger count of the two, and the coach\'s plan keeps the names it asked for, each once ('+pl2.join(', ')+'), and drops one the library never had'+few(trBad),{trBad,pl,pl2});
  // j: the last lesson
  const old=[];{const rest=ALL.map((o,i)=>i);for(let i=0;i<OLD_N;i++){const f=FOLD.find(x=>x.at===i);old.push(f?{name:f.old,now:ALL.indexOf(les(f.to))}:(()=>{const j=rest.shift();return {name:(ALL[j]||{}).name,now:j};})());}}
  const nb2=old.map((x,i)=>[i,x,E.shiftLastLesson557(i)]).filter(([i,x,s])=>s!==x.now).map(([i,x,s])=>i+' '+x.name+' leads to '+(ALL[s]||{}).name),pin=Object.keys(OLD_AT).filter(i=>old[i].name!==OLD_AT[i]).map(i=>i+' was '+OLD_AT[i]+', read as '+old[i].name);
  const P=(v,s)=>E.migPulledLastLesson(String(v),s),nm=v=>(ALL[+v]||{}).name,cases=[[P(114,{ct_lastlesson549:'114',ct_lastlesson550:'114'}),'French Defense','written by the build before this one'],[P(5,{ct_lastlesson549:'5',ct_lastlesson550:'5',ct_lastlesson557:'5'}),'French Defense','written by this one'],
    [P(145,{ct_lastlesson549:'145',ct_lastlesson550:'145',ct_lastlesson557:'145'}),'Portuguese Gambit','written by this one, a number that moved'],[P(159,{ct_lastlesson549:'159',ct_lastlesson550:'159',ct_lastlesson557:'145'}),'Portuguese Gambit','written over it by a phone on the old app'],[P(114,null),'French Defense','written before the numbers were stamped'],[P(150,null),'Closed Sicilian','the same, one that moved twice'],[P(158,{ct_lastlesson549:'158'}),'Sveshnikov Sicilian','by a #549 build']].map(([v,w,s])=>({v,w,s,ok:nm(v)===w}));
  const mem={ct_lastlesson:'145'},gls=global.localStorage;global.localStorage={getItem:k=>k in mem?mem[k]:null,setItem:(k,v)=>{mem[k]=String(v);}};mem.ct_libmig549='1';mem.ct_libmig550='1';const once=E.migLastLesson(145),twice=E.migLastLesson(once);global.localStorage=gls;
  L.say(old.length===OLD_N&&!nb2.length&&!pin.length&&cases.every(c=>c.ok)&&once===1&&twice===1&&mem.ct_lastlesson==='1'&&mem.ct_libmig557==='1','TC-LS42j node each of the '+OLD_N+' numbers of the old library leads to the same lesson or to the one it is in now, a number from the account is moved once ('+cases.map(c=>c.s+': '+nm(c.v)).join('; ')+'), and on the phone one start moves it and the next leaves it'+few(pin.concat(nb2,cases.filter(c=>!c.ok).map(c=>c.s+' opens '+nm(c.v)+', not '+c.w))),{pin,nb2,cases,once,twice});
  // k: the place
  const kb=[];let kn=0;for(const f of FOLD){const o=les(f.to);if(!o)continue;for(const p of ['d','p'])for(const k of [f.side==='w'?2:3,f.moves.length-(f.side==='w'?2:1)].filter(x=>x>0&&x<f.moves.length)){kn++;const R=E.lplNow({[f.old]:{p,v:'',k,msg:'x'}}),r=R[f.to],a=r&&E.lessonPlaceAt(o,r);let g=E.initGame();f.moves.slice(0,p==='p'?a?a.k:k:k).forEach(s=>{g=E.makeMove(g,E.findMoveBySAN(g,s));});
      if(R[f.old]||!a||a.src!==lineOf(o,f.line)||a.k<k||a.k>k+1||(p==='p'&&(E.toFEN(a.g)!==E.toFEN(g)||a.g.turn!==f.side||a.key!==f.key)))kb.push(f.old+' at '+p+k+': '+(a?a.label+' '+a.k:'no place'));}}
  const own=E.lplNow({'French: Winawer':{p:'d',v:'',k:3},'French Defense':{p:'d',v:'',k:2}}),fin=E.lplNow({'French: Winawer':{}});
  L.say(kn>=48&&!kb.length&&own['French Defense'].v===''&&own['French Defense'].k===2&&!own['French: Winawer']&&!Object.keys(fin).length,'TC-LS42k node '+kn+' places of the fourteen, in the demo and in practice, come back on the line each one is, with the same board and the learner to move; a lesson with a place of its own keeps it, and one that was finished leaves none'+few(kb),kb);
  // l: the filter
  const rowsOf=(page,q)=>{E.LIB.push(...ALL);const g=E.libGroups(page,op=>E.libHit(op,q)||!!E.libOld(op,q),op=>E.libGuest(op,q,page));const r=[].concat(...g.map(x=>[].concat(...x.subs.map(s=>s.idxs)))).map(i=>E.LIB[i].name);E.LIB.length=0;return r;};
  const fb=[];for(const f of FOLD){const r=rowsOf(f.page,f.old);if(!r.includes(f.to)||r.length>3||new Set(r).size!==r.length)fb.push('"'+f.old+'" on '+f.page+' leaves '+(r.join(', ')||'nothing'));}
  const whole=['openings','gambits','endgames'].map(p=>rowsOf(p,'').length),guest=rowsOf('gambits','vienna'),accent=rowsOf('openings','ruy lopez: closed');
  L.say(!fb.length&&whole.join()==='88,49,22'&&guest.includes('Vienna Game')&&accent.join()===RUY,'TC-LS42l node each of the fourteen old names, typed on the page where its lesson stood, leaves the lesson it is in; with an empty box the pages have '+whole.join(', ')+' rows, none of another page; "vienna" on Gambits finds the '+guest.join(', ')+few(fb),{fb,whole,guest,accent});
  // m: Book
  const bk=E.lessonBookPlies(RUY_LINE,C.OPENINGS||[]),bk8=E.lessonBookPlies(RUY_LINE.slice(0,8),C.OPENINGS||[]);
  L.say(bk===10&&bk8===8&&ruy&&ruy.bookPlies===10,'TC-LS42m node a game that follows the Ruy L\u00f3pez\'s whole line has '+bk+' Book moves, as before the line went on, and one that leaves it after eight has '+bk8,{bk,bk8});
  return {runs,ruy,rr};
}

// ---------------------------------------------------------------- THE ENGINE
function engine(){const p=cp.spawn(process.execPath,[path.join(ROOT,'stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',w=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(w)w(l);}});const send=s=>p.stdin.write(s+'\n');const until=pr=>new Promise(r=>{w=l=>{if(pr(l)){w=null;r(l);}};});
  const go=(fen,extra)=>new Promise(res=>{let sc=null;w=l=>{if(l.startsWith('info ')&&/ score /.test(l)){const m=/ score (cp|mate) (-?\d+)/.exec(l);if(m)sc=m[1]==='mate'?(+m[2]>0?100000-(+m[2]):-100000-(+m[2])):+m[2];}else if(l.startsWith('bestmove')){w=null;res({sc,bm:l.split(' ')[1]});}};send('ucinewgame');send('position fen '+fen);send('go depth '+DEPTH+(extra||''));});
  return {async init(){send('uci');await until(l=>l==='uciok');send('isready');await until(l=>l==='readyok');},go,quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
async function engineHalf(N){const en=engine();await en.init();const seen=new Set(),bad=[],ends=[],off=[];let n=0,worst={d:-1e9};
  for(const {d,r} of N.runs.concat([{d:{name:RUY,side:'w'},r:N.rr}])){for(let i=0;i<r.plies.length;i++){const g=r.positions[i];if(g.turn!==d.side)continue;const fen=E.toFEN(g),u=uci(r.plies[i].move);if(seen.has(fen+u))continue;seen.add(fen+u);const b=await en.go(fen,''),m=u===b.bm?b:await en.go(fen,' searchmoves '+u);n++;const gap=b.sc-m.sc;if(gap>worst.d)worst={d:gap,at:d.name+' '+mv(i,r.plies[i].san)};if(b.sc==null||m.sc==null||(u!==b.bm&&gap>NEAR))bad.push(d.name+' '+mv(i,r.plies[i].san)+' '+m.sc+' against '+b.bm+' '+b.sc);}
    if(d.end){const g=r.positions[r.positions.length-1],x=await en.go(E.toFEN(g),''),me=g.turn===d.side?x.sc:-x.sc;ends.push(d.name+' '+me);if(!(me>=d.end[0]&&me<=d.end[1]))off.push(d.name+': '+me+' where the card says "'+d.end[2]+'" ('+d.end[0]+' to '+d.end[1]+')');}}
  en.quit();L.say(n>=60&&!bad.length&&ends.length===7&&!off.length,'TC-LS42n engine each of the '+n+' taught moves (the learner\'s own, each position once) is the engine\'s best or within half a pawn of it at depth '+DEPTH+' (the widest gap is '+worst.d+' hundredths, '+worst.at+'), and each line ends at the score its card speaks of ('+ends.join(', ')+')'+few(bad.concat(off),8),{bad,off});}

// ---------------------------------------------------------------- ON THE SCREEN
const PAGE=()=>{const t=e=>(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim(),bg=document.querySelector('[data-ct="lib-group-n"]');return {badge:bg?t(bg):null,rows:[...document.querySelectorAll('button[data-lib-row]')].filter(b=>b.getBoundingClientRect().width>100).map(b=>{const sp=[...b.querySelectorAll('span')].filter(s=>s.style.display==='block');return {name:sp[0]?t(sp[0]).replace(/\s*[\u2605\u2713].*$/,''):'',sub:sp[1]?t(sp[1]):''};})};};
const SEE=()=>{const q=s=>[...document.querySelectorAll(s)].find(e=>e.getBoundingClientRect().height>1),t=e=>e?(e.innerText||'').replace(/\s+/g,' ').trim():'',g=[...document.querySelectorAll('div')].find(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100),r=g&&g.getBoundingClientRect();return {name:t(q('[data-ct="lesson-name"]')),card:t(q('[data-ct="lesson-intro"]')),move:t(q('[data-ct="lesson-bubble-move"]')),text:t(q('[data-ct="lesson-bubble-txt"]'))||t(q('[data-ct="lesson-note"]')),board:r?[r.left,r.top,r.width].map(x=>Math.round(x*10)/10):null};};
const norm=x=>String(x||'').replace(/\s+/g,' ').trim(),PAGES={openings:'Openings',gambits:'Gambits'};
const boot=async(geo,name,store)=>{const b=await L.launch(L.geoOpts({geo,name:'g590-'+name+'-'+geo,store:Object.assign({ct_pool:'3'},store||{})}));await b.open();await b.settle(500);return b;};
const done=(b,T)=>L.say(b.errs.length===0,'TC-LS42r '+T+'zero app errors',b.errs.slice(0,3));
async function list(geo){const T=geo+' list: ',b=await boot(geo,'list');try{await D.states.discover(b);const tiles=await b.page.evaluate(()=>{const g=document.querySelector('[data-ct="discover-tiles"]');return g?(g.innerText||'').replace(/\s+/g,' '):'';});const off=[];
    for(const [g,n] of [['Openings',88],['Gambits',49],['Endgames',22]]){await D.group(b,g);const p=await b.page.evaluate(PAGE);if(p.rows.length!==n||p.badge!==String(n)||new Set(p.rows.map(r=>r.name)).size!==n||p.rows.some(r=>FOLD.some(f=>f.old===r.name)))off.push(g+': '+p.rows.length+' rows, the count reads '+p.badge);if(!new RegExp('\\b'+n+' lessons\\b').test(tiles))off.push('Discover does not say '+n+' lessons for '+g);}
    L.say(!off.length,'TC-LS42o '+T+'the three pages draw 88, 49 and 22 rows, each name once and no old one, as their counts and Discover\'s tiles say'+few(off),{off,tiles:tiles.slice(0,300)});}catch(e){L.say(false,'TC-LS42o '+T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}done(b,T);await b.close();}
async function filter(geo){const T=geo+' filter: ',b=await boot(geo,'filter');const type=async t=>{await b.page.fill('[data-ct="lib-filter"]',t);await b.settle(350);};
  try{const off=[],said=[];for(const page of ['openings','gambits']){await D.group(b,PAGES[page]);const n0=(await b.page.evaluate(PAGE)).rows.length;for(const f of FOLD.filter(x=>x.page===page)){await type(f.old);const p=await b.page.evaluate(PAGE),r=p.rows.find(x=>x.name===f.to);if(r)said.push(r.sub);
        if(!r||p.rows.length>3||p.badge!==p.rows.length+' of '+n0||(f.line&&r.sub!=='Side line: '+f.line))off.push('"'+f.old+'" leaves '+p.rows.map(x=>x.name+' ("'+x.sub.slice(0,40)+'")').join(', ')+' and the count '+p.badge);}
      await type('');await D.openSections(b);const n1=(await b.page.evaluate(PAGE)).rows.length;if(n1!==n0)off.push(PAGES[page]+' has '+n1+' rows with the box emptied, '+n0+' before');}
    L.say(said.length===14&&!off.length,'TC-LS42p '+T+'each of the fourteen old names, typed on its page, leaves its lesson\'s row, which says the line ("'+said.slice(0,3).join('", "')+'"...), and the box emptied gives the page back'+few(off),off);
    for(const [page,q,name] of [['openings','winawer','French Defense'],['gambits','vienna gambit','Vienna Game']]){const f=FOLD.find(x=>x.to===name&&x.old.toLowerCase().includes(q.split(' ')[0])),v=lineOf(les(name),f.line);await D.group(b,PAGES[page]);await type(q);await D.openRow(b,new RegExp('^'+name+'$'));await b.settle(500);const s=await b.page.evaluate(SEE);
      L.say(s.name===name+': '+f.line&&s.card.includes(norm(v.idea))&&s.card.includes(norm(v.plans)),'TC-LS42p '+T+'the row found by "'+q+'" opens "'+s.name+'" on that line\'s first card',{name:s.name,card:s.card.slice(0,120)});}
  }catch(e){L.say(false,'TC-LS42p '+T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}done(b,T);await b.close();}
async function deeper(geo){const T=geo+' deeper: ',b=await boot(geo,'deeper');for(const d of DEEP){const o=les(d.name);if(!o)continue;try{await D.openLesson(b,E.groupOf(o.cat)==='gambits'?'Gambits':'Openings',new RegExp('^'+d.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$'));const c=await b.page.evaluate(SEE);await D.startDemoPaused(b);await b.settle(300);const s0=await b.page.evaluate(SEE);await D.toEnd(b);await b.settle(500);const s=await b.page.evaluate(SEE),want=norm(o.notes[o.notes.length-1]),lead=norm(s.text).replace(/\s*\bmore\b\s*\u25be?\s*$/,'');
      L.say(c.card.includes(norm(o.idea))&&c.card.includes(norm(o.plans))&&cl(s.move).includes(cl(o.line[o.line.length-1]))&&lead.length>=15&&want.startsWith(lead.slice(0,Math.min(lead.length,want.length)))&&!!s.board&&JSON.stringify(s.board)===JSON.stringify(s0.board),'TC-LS42q '+T+d.name+': its first card is the file\'s, its last move ('+s.move+') has its own note ("'+lead.slice(0,60)+'"), and the board stands where it stood at the start ('+(s.board||[]).join(', ')+')',{card:c.card.slice(0,120),move:s.move,text:s.text.slice(0,160),want,b0:s0.board,b1:s.board});
    }catch(e){L.say(false,'TC-LS42q '+T+d.name+': the arm stopped: '+String(e&&e.message||e).slice(0,200));}}done(b,T);await b.close();}
// the account as the app of #556 left it: every one of the 21 learned, a plan of five that are lines now, all learned, and French: Winawer the last lesson
async function account(geo){const T=geo+' account: ',LP={},TR={};DEEP.map(d=>d.name).concat(FOLD.map(f=>f.old)).forEach((n,i)=>{LP[n]={learned:true,days:['2026-11-'+String(i+1).padStart(2,'0')],bseq:i+1};TR[n]={learned:true,reps:1,last:1,due:Date.now()+9e8};});const five=['French: Winawer','French: Exchange','Vienna Gambit','Modern Benoni','Caro-Kann: Advance'],t=Date.now()-9e6;
  const prog={ct_learnprog:JSON.stringify(LP),ct_train:JSON.stringify(TR),ct_coachtargets:JSON.stringify(five),ct_coachtier:JSON.stringify({cleared:0,swapsLeft:2,swapAt:t}),ct_lastlesson:'114',ct_lastlesson549:'114',ct_lastlesson550:'114',ct_syncmeta:JSON.stringify({t:{ct_learnprog:t,ct_train:t,ct_coachtargets:t,ct_coachtier:t,ct_lastlesson:t},s:{}})};
  const b=await boot(geo,'account',{ct_welcome:'skip'});try{await b.page.evaluate((prog)=>{const C=window.CTCloud;window.__saved=[];C._load=()=>Promise.resolve({ctProgress:JSON.parse(JSON.stringify(prog))});C._save=d=>{window.__saved.push(JSON.parse(JSON.stringify(d)));return Promise.resolve();};C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});},prog);
    for(let i=0;i<30;i++){await b.settle(500);if(await b.page.evaluate(()=>!!window.__ctSyncPulled&&(window.__saved||[]).some(s=>s&&s.ctProgress)))break;}await b.settle(3000);
    const r=await b.page.evaluate(()=>{const g=k=>localStorage.getItem(k),s=(window.__saved||[]).map(d=>d&&d.ctProgress).filter(Boolean);return {lp:g('ct_learnprog'),ll:g('ct_lastlesson'),plan:g('ct_coachtargets'),sent:s[s.length-1]||null};});const lp=JSON.parse(r.lp||'{}'),miss=DEEP.map(d=>d.name).concat(FOLD.map(f=>f.key)).filter(k=>!((lp[k]||{}).days||[]).length),sl=JSON.parse((r.sent||{}).ct_learnprog||'{}');
    L.say(!miss.length&&!Object.keys(lp).some(k=>FOLD.some(f=>f.old===k))&&r.ll==='5'&&!!r.sent&&r.sent.ct_lastlesson==='5'&&r.sent.ct_lastlesson557==='5'&&FOLD.every(f=>!!sl[f.key]&&!sl[f.old]),'TC-LS42r '+T+'all 21 are learned after the pull, under their own names or their lines\', the last lesson is number '+r.ll+' (French Defense), and the backup carries the new names and the number\'s stamp'+few(miss),{miss,ll:r.ll,sent:r.sent&&[r.sent.ct_lastlesson,r.sent.ct_lastlesson557]});
    await b.open();await b.settle(900);const home=await b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));L.say(/Continue: French Defense/.test(home),'TC-LS42r '+T+'Home offers "Continue: French Defense"',home.slice(0,200));
    await b.home();await b.settle(200);await H.tapBtn(b,/^\u{1F393} .* open$/u,1100);await H.tapBtn(b,/MASTERY PLAN/i,700);const pl=await b.page.evaluate(()=>{const mp=[...document.querySelectorAll('button')].find(x=>/MASTERY PLAN/i.test(x.innerText||'')&&x.getBoundingClientRect().width>1);return mp?(mp.parentElement.innerText||'').replace(/\s+/g,' '):'';});
    L.say(/5\/5 learned at this level \u00b7 5 of 5 lines/.test(pl)&&/Level 1 complete!/.test(pl)&&five.every(n=>{const f=FOLD.find(x=>x.old===n);return pl.includes(f.to+(f.line?': '+f.line:''));}),'TC-LS42r '+T+'the plan that held five of the fourteen, all learned, still reads 5/5, each as the line it is',pl.slice(0,500));
    await D.openLesson(b,'Openings',/^French Defense$/);await D.startDemoPaused(b);await D.tapBtn(b,/^More for this lesson$/,600);const sh=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-sheet-lines"]');return e?[...e.querySelectorAll('button')].map(x=>(x.innerText||'').replace(/\s+/g,' ').trim()):[];});
    L.say(sh.some(x=>/^\u2713 ?Winawer/.test(x))&&sh.some(x=>/^\u2713 ?Exchange/.test(x))&&sh.some(x=>/^Advance/.test(x)),'TC-LS42r '+T+'in the French Defense the two lines learned as lessons have their tick, and the Advance has none ('+sh.join(' | ')+')',sh);
  }catch(e){L.say(false,'TC-LS42r '+T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}done(b,T);await b.close();}

L.run(async()=>{const N=nodeHalf();
  if(PARTS.includes('engine'))await engineHalf(N);else L.note('SCOPED: the engine half was left out (CT_G590_PARTS='+PARTS.join(',')+') - TC-LS42n did not run');
  if(PARTS.includes('screen')){if(BLOCKS.includes('list'))for(const g of ['kunal761','se'])await list(g);if(BLOCKS.includes('filter'))await filter('kunal761');if(BLOCKS.includes('deeper'))for(const g of ['kunal761','se'])await deeper(g);if(BLOCKS.includes('account'))await account('kunal761');if(BLOCKS.length<4)L.note('SCOPED: only '+BLOCKS.join(',')+' of the screen half ran');}
  else L.note('SCOPED: the screen half was left out (CT_G590_PARTS='+PARTS.join(',')+') - TC-LS42o to TC-LS42r did not run');
},'590-seven-lessons-go-deeper-and-fourteen-are-a-line-of-their-parent');
