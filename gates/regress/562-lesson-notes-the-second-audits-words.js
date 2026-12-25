'use strict';
// THE ENGINE BRANCH: node only, no browser and no engine.
// gates/regress/562-lesson-notes-the-second-audits-words.js - LS35. TC-LS35-01..TC-LS35-08. THE WORDS THE SECOND AUDIT FOUND UNTRUE IN THE LESSON NOTES, READ AGAINST THEIR BOARDS.
//
// WHY [batch 18, jobs/what-lesson-notes-say-is-true-on-the-board-2026-12-23; the second app audit of 23 Dec 2026, findings B2-04, B2-05, B2-06, B2-07 and B2-17,
// each checked by a second agent; docs/app-audit-2-lessons]: the audit listed 86 texts of lessons.js that say what their board does not show - a pin through a
// pawn, a wrong count of pawns or pieces, a reason that is not true, "developed", "symmetrical" and "bishop pair" used wrongly, and small slips. It read the tree
// of 19:15Z; LS28 landed an hour later and had by then corrected 64 of the 86 (gate 526 reads pins, forks, hits, men, files, counts, moves and structures in
// every note). This job corrects the 16 that were left or still untrue, leaves 6 (5 by the job's own ruling; the Englund card's in-joke is his own words, the lead's ruling of 24 Dec), adds the Kieninger Trap's pinned pawn, and reads the
// kinds of claim gate 526 does not: what follows.
//
// IT STANDS ON GATE 526'S READING (the same lines, notes and cards, each note with its board before and after its move), so a lessons file that 526 cannot
// replay stops this gate too. CT_LESSONS names another lessons.js (a control), as there.
//
//   TC-LS35-01  DENOMINATOR what was read, and that each reader below had words to read.
//   TC-LS35-02  DEVELOPED: no note on a board where a side still has a knight or a bishop at home calls that side developed (gate 526 asks only for the
//               kingside pieces; the audit's recheck, and the app's own first lesson, want all four).
//   TC-LS35-03  A PRICE IN PAWNS on a card: "a knight for two pawns" is the material at the end of that card's line.
//   TC-LS35-04  A FILE A CARD NAMES: at the end of its line an "open" one has no pawn on it, a "half-open" one pawns of one side only (till LS43 it only had to be not shut).
//   TC-LS35-05  BACK: a move that "gives it back" leaves the giver's lead smaller two half-moves on; one that "wins the pawn back" takes a pawn, by a side that was behind.
//   TC-LS35-06  A RETREAT goes back: the man ends nearer his own first rank than he started.
//   TC-LS35-07  NO TEXT writes a piece's move with a hyphen (Rf-e1).
//   TC-LS35-09  A LINE OF SIGHT [the last read's lessons-8, 24 Dec 2026, B42]: a square a note says a bishop looks at is not hidden from him by a man of his own, unless the note says when the line opens.
//   TC-LS35-10  A VERDICT IN WORDS [the last read's lessons-6 and -7, 24 Dec 2026, B42]: five texts said equal, balanced or better for White where the app's own engine sees another game by more than half a pawn. Its
//               readings are gates/fixtures/562-verdicts-depth-18.json (one thread, depth 18): those five, and the end of every line whose last note says equal, level or balanced. No engine runs here.
//   TC-LS35-08  THE AUDIT'S OWN LIST (gates/fixtures/562-the-second-audits-lesson-notes.json, 86 places): none of the 81 it found untrue, and that were not ruled
//               to stand, carries the words the audit quoted. The 5 that stand are named in a note with the ruling (6 till LS43: its "open f-file" is half-open now).
// WHAT IT DOES NOT READ, said plainly: a judgement, an engine's number in words ("about level"), "long diagonal" (a rule that passes every true use passes the
// one slip too), "must capture", "provoke", a joke. Those were corrected by reading, and the list line keeps the old sentences from coming back.
// CONTROL-RECORD: c33d8904 2026-12-24 total=9 red=7 scope=full how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/what-lesson-notes-say-is-true-on-the-board-2026-12-23.json, break the-tree-before: the tree before: all 18 old texts stand again, among them Both sides developed with three pieces at home, a knight for two pawns where it is one, a half-open c-file with a pawn of each side on it, a pawn given back that is kept,... - red: TC-LS35-02, TC-LS35-03, TC-LS35-04, TC-LS35-05, TC-LS35-06, TC-LS35-07, TC-LS35-08; the code as it stands 9 of 9 in the same scope
// CONTROL-RECORD: c33d8904 2026-12-24 total=9 red=1 scope=full how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/what-lesson-notes-say-is-true-on-the-board-2026-12-23.json, break a-half-open-file-on-a-card-called-open: the tree before LS43: the plan of the Bishop's Gambit plays for an open f-file, with black pawns on f7 and f4 at the end of its line; the audit's list does not have this card - red: TC-LS35-04; the code as it stands 9 of 9 in the same scope
// CONTROL-RECORD: c33d8904 2026-12-24 total=9 red=1 scope=full how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/what-lesson-notes-say-is-true-on-the-board-2026-12-23.json, break a-shut-file-on-a-card-the-audit-did-not-list: the Colle System's plan names a half-open e-file, where both sides have their e-pawn at the end of the line; the audit's list does not have this card - red: TC-LS35-04; the code as it stands 9 of 9 in the same scope
// CONTROL-RECORD: c33d8904 2026-12-24 total=9 red=1 scope=full how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/what-lesson-notes-say-is-true-on-the-board-2026-12-23.json, break developed-in-a-note-the-audit-did-not-list: 2...Nc6 of the Halloween Gambit says Both sides developed, with White's b1-knight and both his bishops at home; the audit's list does not have this note - red: TC-LS35-02; the code as it stands 9 of 9 in the same scope
const L=require('../lib');const E=require('../engine-extract.js');const path=require('path'),fs=require('fs');
const G=require('./526-lesson-notes-say-what-the-board-shows.js');const {NOTES,CARDS,LINES,sentences,named}=G;
const FIX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','562-the-second-audits-lesson-notes.json'),'utf8'));
const W={p:1,n:3,b:3,r:5,q:9,k:0},NUM={a:1,one:1,two:2,three:3,four:4},PIECE={knight:3,bishop:3,piece:3,rook:5,queen:9,exchange:2};
const each=(b,f)=>{for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c])f(b[r][c],r,c);};const opp=c=>c==='w'?'b':'w';
const count=(b,c,f)=>{let n=0;each(b,(p,r,x)=>{if(p.c===c&&f(p,r,x))n++;});return n;};
const worth=(b,c)=>{let n=0;each(b,p=>{if(p.c===c)n+=W[p.t];});return n;},up=(g,c)=>worth(g.board,c)-worth(g.board,opp(c));
// the knights and bishops of a side that stand where they started
const atHome=(b,c)=>[[1,'n'],[2,'b'],[5,'b'],[6,'n']].filter(([x,t])=>{const p=b[c==='w'?7:0][x];return p&&p.t===t&&p.c===c;}).map(([x])=>'abcdefgh'[x]+(c==='w'?1:8));
const T={dev:[],price:[],file:[],back:[],retreat:[],hyphen:[],list:[],sight:[]};const say=(k,at,s,ok,why)=>T[k].push({at,s,ok,why});
const sideIn=(t,i,side)=>{const w=[...t.slice(0,i).matchAll(/\b(white|black|you|your)\b/gi)].pop();return !w?null:/^y/i.test(w[1])?side:w[1][0].toLowerCase();};

// A BISHOP'S LINE OF SIGHT: the squares a sentence says he looks at (eyes, aims at, rakes), each with the first man met on his way there
const SEES=/\b(?:look(?:s|ing)?|ey(?:e|es|eing)|aim(?:s|ed|ing)?|rak(?:e|es|ing)|point(?:s|ed|ing)?|bear(?:s|ing)?)\b/i,OPENS=/\b(?:when|once|until|if|after)\b|\bin (?:its|the) way\b|\bbehind\b/i;   // OPENS: it says itself that the line is not open yet
const rc=s=>[8-(+s[1]),s.charCodeAt(0)-97];
function sight(b,me,s){const [r1,c1]=rc(s),out=[];each(b,(p,r,c)=>{if(p.t!=='b'||p.c!==me||r===r1||Math.abs(r-r1)!==Math.abs(c-c1))return;const dr=Math.sign(r1-r),dc=Math.sign(c1-c);let y=r+dr,x=c+dc,q=null;while(y!==r1&&!q){q=b[y][x];y+=dr;x+=dc;}out.push({from:'abcdefgh'[c]+(8-r),own:!!q&&q.c===me,by:q?({p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'})[q.t]:null});});return out;}

// A VERDICT IN WORDS AND THE APP'S OWN ENGINE (TC-LS35-10). SAYS: five texts whose words were more than half a pawn away from it, each with the band its words stand for (hundredths of a pawn, White's side).
// LEVEL: a last note that calls the game equal, level or balanced speaks of the position at the end of its line, and is within half a pawn of nothing there.
const READ=JSON.parse(fs.readFileSync(process.env.CT_LS35_FX||path.join(__dirname,'..','fixtures','562-verdicts-depth-18.json'),'utf8')).positions;
const SAYS=[['Blackmar-Diemer Gambit','last',/Black is a little better/,-150,-20],['Caro-Kann: Fantasy Variation','last',/White is [^.]*a little better/,20,150],['Caro-Kann: Fantasy Variation','plans',/White has more pieces out and castles first/,20,150],['Frankenstein-Dracula Gambit','idea',/White is better/,40,250],['Frankenstein-Dracula Gambit','last',/White is better/,40,250],
  ['Milner-Barry Gambit','idea',/Black is a little better with accurate defense/,-150,-20],['Evans Gambit > Compromised Defense (Black grabs everything)','idea',/the engine calls it about level/,-50,50]];
const LEVEL=/\b(?:equal|equali[sz]e[sd]?|level|balanced)\b/i,NOT_IT=/\b(?:club|top|every|highest|world-championship)[ -]level\b|\b(?:pawns are|material is) level\b/ig;   // NOT_IT: how good a player is, and a count of men
function verdicts(){const C=(()=>{const w={};new Function('window',fs.readFileSync(path.resolve(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js')),'utf8'))(w);return w.CTLESSONS;})(),all=[];for(const o of [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]))for(const x of [o].concat(o.vars||[]))all.push({name:x===o?o.name:o.name+' > '+x.name,o,x});
  const end=(q)=>{let g=q.o.fen?E.fromFEN(q.o.fen):E.initGame();for(const s of q.x.line){const m=E.findMoveBySAN(g,s);if(!m)return null;g=E.makeMove(g,m);}return READ[E.toFEN(g)]||null;},bad=[];let n=0;
  for(const [name,f,re,lo,hi] of SAYS){const q=all.find(z=>z.name===name),t=q?(f==='last'?q.x.notes[q.x.notes.length-1]:q.x[f]||''):'',r=q&&end(q);n++;if(!re.test(t)||!r||r.white==null||r.white<lo||r.white>hi)bad.push(name+', '+f+': '+(re.test(t)?'':'the words are not there, ')+(r?r.white:'no reading')+' for White, "'+t.slice(-90)+'"');}
  let lv=0;for(const q of all){if(q.o.fen)continue;const t=(q.x.notes||[]).slice(-1)[0]||'';if(!LEVEL.test(t.replace(NOT_IT,'')))continue;lv++;const r=end(q);if(!r||r.white==null||Math.abs(r.white)>50)bad.push(q.name+', last note: '+(r?r.white:'no reading')+' for White, "'+t.slice(-90)+'"');}
  L.say(n===7&&lv>=20&&!bad.length,'TC-LS35-10 node A VERDICT IN WORDS is the engine\'s to half a pawn at depth 18: '+n+' that were not, and all '+lv+' last notes that call the game equal, level or balanced'+(bad.length?' - NOT: '+bad.slice(0,8).join('; '):''),bad);}

// ── the notes, each on its own boards (a before the move, z after it) ──
let boardsWithOneAtHome=0;
for(const n of NOTES){const {a,z,me}=n,he=opp(me),P=n.l.r.positions,next=P[n.i+2]||null;
  if(atHome(z.board,'w').length||atHome(z.board,'b').length)boardsWithOneAtHome++;
  for(const t of sentences(n.s)){let m;
    // A LINE OF SIGHT is not looked down through his own man (the last read's lessons-8, 24 Dec 2026, B42: "Black's bishop looks down the long diagonal at your d4-pawn", with his own knight on f6)
    if((m=SEES.exec(t))&&(/\bbishop\b/i.test(t)||/^B/.test(String(n.san)))&&!OPENS.test(t))for(const q of t.slice(m.index).matchAll(/\b([a-h][1-8])\b(?![+#])/g)){const L2=sight(z.board,me,q[1]);if(!L2.length)continue;say('sight',n.at,t,L2.some(x=>!x.own),'the bishop on '+L2.map(x=>x.from+' has his own '+x.by+' in the way').join(', ')+' to '+q[1]);}
    // DEVELOPED, said of a side as a state: "Both sides developed", "Black is fully developed". Not "before Black is developed", not a piece that is developed.
    for(m of t.matchAll(/\b(both sides|white|black|you)(?:'re| are| is| stand| stands)?(?: now| both)?(?: fully| well)? developed\b/gi)){if(/\b(before|once|until|when|if)\s+$/i.test(t.slice(0,m.index)))continue;
      const who=/^both/i.test(m[1])?['w','b']:[/^y/i.test(m[1])?n.l.side:m[1][0].toLowerCase()];const left=who.map(c=>atHome(z.board,c)).flat();say('dev',n.at,t,!left.length,'still at home: '+left.join(', '));}
    // BACK. (a) the mover gives a pawn back: two half-moves on (or one, at the end of a line) his lead is smaller than it was before the move
    if(/\bgives? (?:it|(?:a|the|that) pawn) back\b|\bgive (?:a|the|that) pawn back\b/i.test(t)&&!/\b(or|can|could|may|might|must|will|should|if)\b[^.]*\bgive/i.test(t)){const was=up(a,me);
      // at the end of a line nobody answers: then the pawn must be there to take
      const then=next?up(next,me):Math.min(...E.getLegal(z).filter(v=>{const x=z.board[v.tr][v.tc];return x&&x.t==='p';}).map(v=>up(E.makeMove(z,v),me)).concat([up(z,me)]));
      say('back',n.at,t,was>0&&then<was,'his lead was '+was+' and is '+then+(next?' after the reply':' after any capture of a pawn, at the end of the line'));}
    // (b) the mover wins, takes or snatches a pawn back: the move takes a pawn, and before it he was behind
    if(/\b(?:wins?|snatch(?:es)?|scoop|takes?|grabs?)\s+(?:the\s+|a\s+)?(?:[a-h][1-8]-)?pawn\s+back\b|\bwins?\s+back\s+the\s+(?:[a-h][1-8]-)?pawn\b/i.test(t)&&named(t,me).filter(v=>!v.sq&&v.san.replace(/[+#]/g,'')!==String(n.san).replace(/[+#!?]/g,'')).length===0){
      const took=count(a.board,he,p=>p.t==='p')-count(z.board,he,p=>p.t==='p');say('back',n.at,t,took===1&&up(a,me)<0,(took===1?'':'the move takes no pawn; ')+'before it his material stood at '+up(a,me));}
    // A RETREAT, said of the move itself: not "instead of retreating", not a square that is given to a man to retreat to, not another move in the same sentence
    if(/^(?:The quiet )?Retreat\b|\bretreats\b|\bhas to retreat\b|^The (?:quiet )?retreat\b/i.test(t)&&!/\binstead of\b|\bgive(?:s)? the \w+ a retreat\b/i.test(t)&&!named(t,me).some(v=>!v.sq&&v.san.replace(/[+#]/g,'')!==String(n.san).replace(/[+#!?]/g,''))){
      const v=n.mv,home=me==='w'?7:0,d0=Math.abs(v.fr-home),d1=Math.abs(v.tr-home);say('retreat',n.at,t,d1<d0,'the man went from rank '+(8-v.fr)+' to rank '+(8-v.tr)+', '+(d1===d0?'no nearer':'further from')+' his own first rank');}
  }}
// ── the cards (a line's first card and its plan), each on the boards of its own line ──
for(const k of CARDS){const P=k.l.r.positions,last=P[P.length-1],at=k.name+', its '+(k.f==='idea'?'first card':'plan');
  for(const t of sentences(k.s)){let m;
    // A PRICE IN PAWNS: the side of the lesson gave a man for so many pawns; at the end of the line he is down the difference
    for(m of t.matchAll(/\b(?:a|the)\s+(?:whole\s+)?(knight|bishop|piece|rook|queen)\b[^.;:]{0,30}?\bfor\s+(a|one|two|three|four)\s+(?:center\s+|central\s+)?pawns?\b/gi)){const giver=sideIn(t,m.index,k.side)||k.side,want=NUM[m[2].toLowerCase()]-PIECE[m[1].toLowerCase()];
      say('price',at,t,up(last,giver)===want,'at the end of the line his material stands at '+up(last,giver)+', and the words make it '+want);}
    // A FILE: "open" has no pawn on it, "half-open" pawns of one side only, as the word's own line says since LS43 (a tap on "open f-file" shows it)
    for(m of t.matchAll(/\b(half-open|open)\s+([a-h])-?(?:\s+and\s+([a-h])-?)?\s?files?\b/gi))for(const f of [m[2],m[3]].filter(Boolean)){const x=f.toLowerCase().charCodeAt(0)-97,w=count(last.board,'w',(p,r,y)=>p.t==='p'&&y===x),b=count(last.board,'b',(p,r,y)=>p.t==='p'&&y===x);
      say('file',at,t,/^half/i.test(m[1])?!!w!==!!b:!w&&!b,'at the end of the line the '+f+'-file has '+w+' pawn(s) of White\'s and '+b+' of Black\'s');}
    for(m of t.matchAll(/\b(both sides|white|black|you)(?:'re| are| is)?(?: now)?(?: fully| well)? developed\b/gi)){if(/\b(before|once|until|when|if)\s+$/i.test(t.slice(0,m.index)))continue;const who=/^both/i.test(m[1])?['w','b']:[/^y/i.test(m[1])?k.side:m[1][0].toLowerCase()];const left=who.map(c=>atHome(last.board,c)).flat();say('dev',at,t,!left.length,'still at home at the end of the line: '+left.join(', '));}
  }}
// ── every text of the file: a piece's move is written without a hyphen ──
const C=(()=>{const SRC=path.resolve(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'));const had=global.window;global.window={};delete require.cache[require.resolve(SRC)];require(SRC);const c=global.window.CTLESSONS;if(had===undefined)delete global.window;else global.window=had;return c;})();
const TEXTS=[];{const walk=(v,p)=>{if(typeof v==='string')TEXTS.push([p,v]);else if(Array.isArray(v))v.forEach((x,i)=>walk(x,p+'['+i+']'));else if(v&&typeof v==='object')for(const key of Object.keys(v))if(key!=='line'&&key!=='fen')walk(v[key],p+'.'+key);};for(const key of ['OPENINGS','ENDGAMES','MORE'])(C[key]||[]).forEach((o,i)=>walk(o,o.name));}
for(const [p,s] of TEXTS){const m=/\b[KQRBN][a-h1-8]?-[a-h][1-8]\b/.exec(s);say('hyphen',p,s,!m,'"'+(m&&m[0])+'"');}
// ── the audit's own list, each at its place ──
const place=(name)=>{const [a,...rest]=name.split(' > '),b=rest.join(' > ');for(const key of ['OPENINGS','ENDGAMES','MORE']){const o=(C[key]||[]).find(q=>q.name===a);if(!o)continue;return b?((o.vars||[]).concat(o.fails||[]).find(v=>v.name===b)||null):o;}return null;};
const STANDS=[];
for(const f of FIX){const x=place(f.lesson),m=/^note (\d+)$/.exec(f.where),now=!x?null:m?(x.notes||[])[+m[1]-1]:(f.where==='card'?x.idea:x.plans);const same=typeof now==='string'&&now.replace(/\s+/g,' ').trim()===f.words.replace(/\s+/g,' ').trim();
  if(f.did==='stands'){STANDS.push(f.lesson+' '+f.where+(same?'':' (worded anew since: "'+String(now).slice(0,60)+'")')+': '+f.why);continue;}
  const back=typeof now==='string'&&(same||(!!f.phrase&&now.includes(f.phrase)));
  say('list',f.lesson+' '+f.where,f.phrase||f.words,typeof now==='string'&&!back,typeof now!=='string'?'the place is gone: the list wants a new address':'the words the audit found untrue stand there ('+f.true+')');}

module.exports={T,atHome,FIX};
if(require.main===module)L.run(async()=>{
  const red=(k)=>T[k].filter(x=>!x.ok),show=(f)=>f.length?': NOT '+f.length+': '+f.slice(0,8).map(x=>x.at+' ("'+String(x.s).slice(0,80)+'": '+x.why+')').join('; ')+(f.length>8?'; and '+(f.length-8)+' more':''):'';
  L.note('lessons from '+path.relative(process.cwd(),path.resolve(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js')))+', read as gate 526 reads them; the list from gates/fixtures/562-the-second-audits-lesson-notes.json');
  const did=(d)=>FIX.filter(f=>f.did===d).length;
  L.say(LINES.length>=215&&NOTES.length>=2259&&CARDS.length>=400&&TEXTS.length>=4000&&FIX.length===86&&did('LS28')===64&&did('LS35')===16&&did('LS43')===1&&did('stands')===5,
    'TC-LS35-01 node DENOMINATOR '+LINES.length+' lines, '+NOTES.length+' notes with their boards, '+CARDS.length+' card texts and '+TEXTS.length+' texts in all were read; the audit\'s list has '+FIX.length+' places ('+did('LS28')+' corrected by LS28, '+did('LS35')+' by LS35, '+did('LS43')+' after LS43, '+did('stands')+' that stand)');
  L.say(boardsWithOneAtHome>=1500&&T.price.length>=2&&T.file.length>=15&&T.back.length>=8&&T.retreat.length>=15,
    'TC-LS35-01 node DENOMINATOR every reader had words to read: '+boardsWithOneAtHome+' notes stand on a board with a knight or bishop still at home, '+T.price.length+' cards name a price in pawns, '+T.file.length+' name an open or half-open file, '+T.back.length+' notes give or win a pawn back, '+T.retreat.length+' call their move a retreat',
    {atHome:boardsWithOneAtHome,price:T.price.length,file:T.file.length,back:T.back.length,retreat:T.retreat.length});
  L.say(!red('dev').length,'TC-LS35-02 node DEVELOPED: of '+boardsWithOneAtHome+' notes on a board with a knight or bishop at home, and '+CARDS.length+' card texts, none calls that side developed ('+T.dev.length+' say it of a side at all)'+show(red('dev')),red('dev').map(x=>x.at+' | '+x.why));
  L.say(!red('price').length,'TC-LS35-03 node A PRICE IN PAWNS: all '+T.price.length+' cards that name one have it right at the end of their line'+show(red('price')),red('price').map(x=>x.at+' | '+x.why));
  L.say(!red('file').length,'TC-LS35-04 node A FILE A CARD NAMES: all '+T.file.length+' are as open as the card says'+show(red('file')),red('file').map(x=>x.at+' | '+x.why));
  L.say(!red('back').length,'TC-LS35-05 node BACK: all '+T.back.length+' notes that give or win a pawn back do so on their boards'+show(red('back')),red('back').map(x=>x.at+' | '+x.why));
  L.say(!red('retreat').length,'TC-LS35-06 node A RETREAT: all '+T.retreat.length+' go back toward their own first rank'+show(red('retreat')),red('retreat').map(x=>x.at+' | '+x.why));
  L.say(!red('hyphen').length,'TC-LS35-07 node NOTATION: none of the '+TEXTS.length+' texts writes a piece\'s move with a hyphen'+show(red('hyphen')),red('hyphen').map(x=>x.at+' | '+x.why));
  L.say(T.sight.length>=60&&!red('sight').length,'TC-LS35-09 node A LINE OF SIGHT: none of the '+T.sight.length+' squares that notes say a bishop looks at is hidden from him by a man of his own'+show(red('sight')),red('sight').map(x=>x.at+' | '+x.why));
  verdicts();
  L.say(T.list.length===81&&!red('list').length,'TC-LS35-08 node THE AUDIT\'S LIST: none of the '+T.list.length+' places it found untrue carries the words it quoted'+show(red('list')),red('list').map(x=>x.at+' | '+x.why));
  L.note('the '+STANDS.length+' that stand, each with its ruling: '+STANDS.join(' || '));
},'562-lesson-notes-the-second-audits-words');
