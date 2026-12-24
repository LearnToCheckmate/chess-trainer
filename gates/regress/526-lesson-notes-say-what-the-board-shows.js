'use strict';
// THE ENGINE BRANCH: node only, no browser and no engine.
// gates/regress/526-lesson-notes-say-what-the-board-shows.js - LS28. TC-LS28-01..TC-LS28-10. EVERY LESSON NOTE THAT NAMES A SQUARE OR A MAN IS READ AGAINST THE BOARD AT ITS MOVE.
//
// WHY [batch 18, jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23]: the last reading of batch 18 found 45 texts in lessons.js that say what their board does not show - a "pin" with the
// piece's own pawn right behind it, a "fork" that hits one knight, an "open" file with a pawn of each side on it, a pawn down that is two - and reading all 1,810 different notes with their lines found some fifty more
// (a black "queen" on d1 that is a bishop, "the extra piece" of a side that has none, a queen that "guards" h1 through her own pawn). Gate 481 reads captures and castling, gate 95 that the lines are legal, gate 136
// the notes its audit named. This one reads the words.
//
// THE RULE FOR "PIN", which the words of the notes now follow: a man is pinned when right behind it on the line, with nothing between, stands its own king, its own queen or another man worth more than it is, so that
// it cannot step away without that one being hit. Behind a knight with its own pawn next on the line nothing is pinned: 4...Bg4 of the Chigorin "hits" the knight. The ordinary book pin on the queen stays a pin.
//
//   TC-LS28-01  DENOMINATOR every line replays, and how many notes name a square, a man or a move and how many claims each reader below took.
//   TC-LS28-02  PINS: there is one of that man; "unpin" and "break the pin": there was one, and it is gone; a pin a named move makes is there after that move; one that is avoided is not there.
//   TC-LS28-03  FORKS hit two men or more: the move's own, a named move's, or the next move's when the note says one is coming.
//   TC-LS28-04  HITS: a square or man that a note says is hit, guarded, eyed or covered is looked at by a man of the side that moved (an enemy man on the way, or his own rook, bishop, queen or pawn looking the same way, does
//               not stop the look; any other man of his own does), or is after the move the sentence names; "hits the queen" needs a queen that is hit; "nothing guards" needs nobody.
//   TC-LS28-05  A MAN ON A SQUARE stands there before or after the move, or can go there next; "no knight on c6" finds none.
//   TC-LS28-06  FILES: an "open" file has no pawn on it at all, a "half-open" one only the other side's (till LS43 an "open" one could hold the other side's; a tap on the words now says "no pawns on it").
//   TC-LS28-07  COUNTS: pawns and pieces up or down, "for the pawn", level material, the bishop pair, the second or third attacker, development that is called complete.
//   TC-LS28-08  MOVES a note names can be played on its board, on the one before, in the line, or one move later; a move with a number has the right number.
//   TC-LS28-09  "Symmetrical" structures have pawns on the same files, and "forced" or "its only move" stands on a position with one legal move.
//   TC-LS28-10  THE CARD'S OWN TEXTS (what it is about, the plans): the pins, the bishop pair and the material they claim are on a board of that lesson.
// WHAT IT DOES NOT READ, said plainly: a judgement (better, sharp, comfortable), a plan's worth, "with tempo", a diagonal; a claim whose verb is not in the lists below. CT_LESSONS names another lessons.js (a control).
// CONTROL-RECORD: e6d5e355 2026-12-23 total=11 red=9 scope=env:CT_LESSONS=lessons-before.js how=LS28 (#557, seat B11): the lessons.js of e6d5e355, before the texts were mended - all nine readers red, 82 claims: 24 pins, 4 forks or mates, 6 hits, 2 men, 4 files, 26 counts, 1 move number, 4 structures or forced moves, 11 in the cards; both denominators green
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break a-pin-with-his-own-pawn-behind: the tree before: 4...Bg4 of the Chigorin pins a knight that has its own pawn on e2 behind it - red: TC-LS28-02; the real code (bundle c4c593d519d0) 11 of 11 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break a-fork-of-one-knight: the tree before: 5.d4 of the Halloween Gambit forks one knight - red: TC-LS28-03; the real code (bundle c4c593d519d0) 11 of 11 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break a-hit-that-is-none: the tree before: 10.Nc3 of the Milner-Barry Gambit hits a queen on d4 that it does not look at - red: TC-LS28-04; the real code (bundle c4c593d519d0) 11 of 11 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break the-queen-that-is-a-bishop: the tree before: Legal's Mate has Black's queen on d1, where his bishop stands - red: TC-LS28-05; the real code (bundle c4c593d519d0) 11 of 11 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break an-open-file-with-a-pawn-of-each: the tree before: 3...Qf6 of the Latvian Gambit eyes an open f-file with a pawn of each side on it - red: TC-LS28-06; the real code (bundle c4c593d519d0) 11 of 11 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break two-pawns-down-called-one: the tree before: 6.O-O of the Cunningham is a pawn down where White has six pawns and Black eight - red: TC-LS28-07; the real code (bundle c4c593d519d0) 11 of 11 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break a-move-with-the-wrong-number: the tree before: 3...d5 of the Vienna Game names 4...exf4, which is Black's third move - red: TC-LS28-08; the real code (bundle c4c593d519d0) 11 of 11 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break forced-with-three-moves-to-choose: the tree before: 7...Kxg6 of the Tennison Gambit is called forced with three legal moves - red: TC-LS28-09; the real code (bundle c4c593d519d0) 11 of 11 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=11 red=1 scope=trial:c4c593d519d0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23.json, break the-plan-gives-him-an-extra-piece: the tree before: the plans of the Traxler's 5.Bxf7+ line tell Black to keep an extra piece he does not have - red: TC-LS28-10; the real code (bundle c4c593d519d0) 11 of 11 in the same run
const L=require('../lib');const E=require('../engine-extract.js');const path=require('path');
const SRC=path.resolve(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'));
const C=(()=>{const had=global.window;global.window={};delete require.cache[require.resolve(SRC)];require(SRC);const c=global.window.CTLESSONS;if(had===undefined)delete global.window;else global.window=had;return c;})();
const MAN={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q',king:'k'},W={p:1,n:3,b:3,r:5,q:9,k:99},NUM={a:1,one:1,the:1,two:2,three:3},MEN='pawn|knight|bishop|rook|queen|king';
const sq=(r,c)=>'abcdefgh'[c]+(8-r),rc=s=>[8-(+s[1]),s.charCodeAt(0)-97],opp=c=>c==='w'?'b':'w';
const each=(b,f)=>{for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c])f(b[r][c],r,c);};
const DIR={b:[[1,1],[1,-1],[-1,1],[-1,-1]],r:[[1,0],[-1,0],[0,1],[0,-1]]};DIR.q=DIR.b.concat(DIR.r);
// the squares a man looks at: through an enemy man, and through a man of his own that looks the same way; 'near' stops at the first man
function looks(b,r,c,near){const p=b[r][c],o=new Set(),add=(y,x)=>y>=0&&y<8&&x>=0&&x<8?(o.add(sq(y,x)),true):false;if(p.t==='p'){const d=p.c==='w'?-1:1;add(r+d,c-1);add(r+d,c+1);return o;}
  if(p.t==='n'){for(const [a,z] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])add(r+a,c+z);return o;}if(p.t==='k'){for(const [a,z] of DIR.q)add(r+a,c+z);return o;}
  for(const [a,z] of DIR[p.t]){let y=r+a,x=c+z;while(add(y,x)){const m=b[y][x];if(m&&(near||(m.c===p.c&&!(DIR[m.t]&&DIR[m.t].some(d=>d[0]===a&&d[1]===z))&&!(m.t==='p'&&z&&a===(p.c==='w'?-1:1)))))break;y+=a;x+=z;}}return o;}
const by=(b,col,q,near)=>{const o=[];each(b,(p,r,c)=>{if(p.c===col&&looks(b,r,c,near).has(q))o.push(p.t+sq(r,c));});return o;};
// every pin on a board: {c: the side that pins, t, at: the pinned man}
function pins(b){const o=[];each(b,(p,r,c)=>{if(!DIR[p.t])return;for(const [a,z] of DIR[p.t]){let y=r+a,x=c+z,f=null;while(y>=0&&y<8&&x>=0&&x<8){const m=b[y][x];if(m){if(!f){if(m.c===p.c)break;f={m,y,x};}else{if(m.c!==p.c&&W[m.t]>W[f.m.t]&&(W[m.t]>W[p.t]||'kq'.includes(m.t)))o.push({c:p.c,t:f.m.t,at:sq(f.y,f.x)});break;}}y+=a;x+=z;}}});return o;}
const count=(b,c,f)=>{let n=0;each(b,(p,r,x)=>{if(p.c===c&&f(p,r,x))n++;});return n;};
const pawns=(b,c)=>count(b,c,p=>p.t==='p'),men=(b,c)=>count(b,c,p=>p.t!=='p'),worth=(b,c)=>{let n=0;each(b,p=>{if(p.c===c&&p.t!=='k')n+=W[p.t];});return n;};
const home=(b,c,only)=>[[1,'n'],[2,'b'],[5,'b'],[6,'n']].filter(([x,t])=>(!only||x>4)&&b[c==='w'?7:0][x]&&b[c==='w'?7:0][x].t===t&&b[c==='w'?7:0][x].c===c).length;
const files=(b,c)=>[0,1,2,3,4,5,6,7].filter(x=>count(b,c,(p,r,y)=>p.t==='p'&&y===x)).join('');
const turnTo=(g,c)=>g.turn===c?g:{...g,turn:c,ep:null};const inCheck=(g,c)=>E.isInCheck(g.board,c);
// a named move played by side c (the other side passes if it is its turn); a note may say Rfd1 where the shortest name is Rd1
const play=(g,c,san)=>{const h=turnTo(g,c);if(inCheck(h,opp(c)))return null;let m=null;try{m=E.findMoveBySAN(h,san);}catch(e){}if(!m){const w=/^([KQRBN])([a-h])?([1-8])?x?([a-h][1-8])$/.exec(san);if(w){const [r,x]=rc(w[4]);m=E.getLegal(h).find(k=>k.tr===r&&k.tc===x&&h.board[k.fr][k.fc].t===w[1].toLowerCase()&&(!w[2]||'abcdefgh'[k.fc]===w[2])&&(!w[3]||8-k.fr===+w[3]));}}return m?{g:E.makeMove(h,m),m}:null;};
const tidy=s=>String(s).replace(/\u2019/g,"'").replace(/\.\.\./g,'…').replace(/0-0-0/g,'O-O-O').replace(/0-0/g,'O-O');
const bare=s=>s.replace(/[+#!?]/g,'');
const SAN='(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8]|O-O-O|O-O|[a-h][1-8])(?:=[QRBN])?';
// the lines, with a board before and after every move
const LINES=[],CARDS=[];for(const k of ['OPENINGS','ENDGAMES','MORE'])for(const o of (C[k]||[])){const add=(x,n,fen)=>{if(!x.line)return;const r=fen?E.loadSANs(x.line,E.fromFEN(fen)):E.loadSANs(x.line);LINES.push({name:n,side:o.side||'w',notes:(x.notes||[]).map(tidy),r,line:x.line.map(bare),first:fen?E.fromFEN(fen).turn:'w'});
    for(const f of ['idea','plans'])if(x[f])CARDS.push({name:n,f,s:tidy(x[f]),l:LINES[LINES.length-1],side:o.side||'w'});};
  add(o,o.name,o.fen);for(const v of (o.vars||[]))add(v,o.name+' > '+v.name,v.fen);for(const v of (o.fails||[]))add(v,o.name+' > '+v.name,v.fen||o.fen);}
const NOTES=[];for(const l of LINES)l.notes.forEach((s,i)=>{const p=l.r.plies[i];if(p)NOTES.push({l,i,s,san:p.san,mv:p.move,a:l.r.positions[i],z:l.r.positions[i+1],me:l.r.positions[i].turn,at:l.name+' '+(Math.floor(i/2)+1)+(l.r.positions[i].turn==='w'?'.':'…')+p.san});});
const sentences=s=>s.split(/(?<=[.;!?)])\s+(?=[A-Z(…"'])/);
// the moves a piece of text names, each with the side that plays it; a bare square counts as a pawn's move only where one can go there
const named=(t,me)=>{const o=[];for(const m of t.matchAll(new RegExp('(?<![\\w-])(?:(\\d{1,2})(\\.|…)\\s?)?(…\\s?)?('+SAN+')([+#!?]*)(?![\\w]|-(?:'+MEN+'))','g')))o.push({n:m[1]?+m[1]:null,c:(m[2]==='…'||m[3])?'b':(m[1]||/^[KQRBNO]|x/.test(m[4])?'w':me),san:m[4],i:m.index,sq:/^[a-h][1-8]$/.test(m[4])});return o;};
// named moves that belong to a plan of several moves
const PLAN=[['Smith-Morra Gambit > Main development 7',"Rac1"]];   // the bishop leaves c1 first
const T={pin:[],fork:[],hit:[],man:[],file:[],count:[],move:[],same:[],card:[]};const say=(k,n,ok,why)=>T[k].push({at:n.at,ok,why,s:n.s});
const sideOf=(t,i,n)=>{const w=[...t.slice(0,i).matchAll(/\b(white|black|you|your)\b/gi)].pop();return !w?null:/^y/i.test(w[1])?n.l.side:w[1][0].toLowerCase();};

for(const n of NOTES){const {a,z,me}=n,he=opp(me);
  for(const t of sentences(n.s)){let m;
    // PINS
    for(m of t.matchAll(/\b(un)?pin(s|ned|ning)?\b(?!-style)/gi)){const rest=t.slice(m.index),near=t.slice(0,m.index);const w=/^\w+(?:\s+and\s+\w+)?\s+(?:the\s+|your\s+|its\s+)?(?:([a-h][1-8])-)?([KQRBN][a-h][1-8]|pawn|knight|bishop|rook|queen)\b/i.exec(rest)||/\bthe\s+(?:([a-h][1-8])-)?(pawn|knight|bishop|rook|queen)\s+is\s+$/i.exec(near)||(/^\w+ it\b/i.test(rest)?[...near.matchAll(/\b([a-h][1-8])-(pawn|knight|bishop|rook|queen)\b/gi)].pop():null);
      const t1=w&&(MAN[w[2].toLowerCase()]||w[2][0].toLowerCase()),at=w&&(w[1]||(/\d/.test(w[2])?w[2].slice(1):null)),is=c=>p=>(!c||p.c===c)&&(t1?p.t===t1:p.t!=='p')&&(!at||p.at===at);
      const av=/\b(avoid|dodg|sidestep|without)\w*/i.test(near.split(/[:;,]/).pop()),brk=m[1]||/\b(break|breaks|breaking)\s+the\s+$/i.test(near),mv=named(near,me).filter(x=>x.c===me||/\bwill\s+$/.test(near)).pop();
      if(/\blater\b/i.test(t))continue;let ok,why;if(av){ok=!pins(z.board).some(is(he));why='one stands there';}else if(brk){ok=pins(a.board).some(p=>is(he)(p)&&!pins(z.board).some(q=>q.c===he&&q.at===p.at&&q.t===p.t));why='no pin that this move ends';}
      else if(m[2]==='ned'||/\bignor\w+ the\s+$/i.test(near)){ok=pins(a.board).concat(pins(z.board)).some(is());why='nothing of that kind is pinned';}else if(mv&&mv.san!==bare(n.san)&&!mv.sq){const g=play(z,mv.c,mv.san);ok=!!g&&pins(g.g.board).some(is(mv.c));why='no pin after '+mv.san;}
      else{ok=pins(z.board).some(is(me));why='this side pins '+(t1||at?'no such man':'nothing')+' here';}say('pin',n,ok,why);}
    // FORKS
    for(m of t.matchAll(/\bfork(s|ed|ing)?\b(?! trick)/gi)){const near=t.slice(0,m.index),two=(g,mv)=>{const p=g.board[mv.tr][mv.tc];return [...looks(g.board,mv.tr,mv.tc,true)].filter(q=>{const [r,c]=rc(q),x=g.board[r][c];return x&&x.c!==p.c;}).length>=2;};const mv=named(near,me).pop();let ok;
      if(/\b(coming|next)\b/i.test(near)){const p=n.l.r.plies[n.i+1];ok=!!p&&two(n.l.r.positions[n.i+2],p.move);}else if(/\bignor\w+ the\s+$/i.test(near))ok=two(a,n.l.r.plies[n.i-1].move);
      else if(mv&&bare(mv.san)!==bare(n.san)&&!(mv.sq&&sq(n.mv.tr,n.mv.tc)===mv.san)){const h=turnTo(z,opp(mv.c));const g=play(z,mv.c,mv.san);ok=!!g&&two(g.g,g.m);if(!ok&&!inCheck(h,mv.c))for(const r of E.getLegal(h)){const y=play(E.makeMove(h,r),mv.c,mv.san);if(y&&two(y.g,y.m)){ok=true;break;}}}
      else ok=two(z,n.mv);say('fork',n,ok,'it hits fewer than two men');}
    // HITS on squares and on men that are named by their square
    const V='hit|hits|hitting|attack|attacks|attacking|pressure|pressures|pressuring|press|presses|pressing|eye|eyes|eyeing|aim|aims|aimed|aiming|point|points|pointing|rake|rakes|raking|glares|guard|guards|guarding|defend|defends|defending|cover|covers|covering|protect|protects|protecting|control|controls|hold|holds|chase|harass|question|questions|challenge|pile|piles|piling|hammer|kick|kicks|kicking|lunges|bullseye';
    const LINK='(?:\\s+(?:at|on|onto|down|the|a|its|your|his|their|both|for|against|stranded|weak|loose|soft|undefended|center|'+MEN+'|square|squares|again|directly|toward|towards|attacker|attackers))*',ONE='[a-h][1-8](?:-(?:'+MEN+'))?';
    for(m of t.matchAll(new RegExp('\\b('+V+')\\b('+LINK+')\\s+('+ONE+'(?:(?:,\\s*|,? and (?:the )?|/)'+ONE+')*)(?![\\w]|-(?!'+MEN+'))','gi'))){const near=t.slice(0,m.index);
      for(const q of m[3].match(/[a-h][1-8]/g)){const see=(g,c)=>by(g.board,c,q).filter(x=>x[0]!=='k'||/\bking\b/i.test(t)||z.board[n.mv.tr][n.mv.tc].t==='k').length||(()=>{const [r,x]=rc(q),p=g.board[r][x];return p&&p.c===c;})();let ok;
        if(/\b(nothing|nobody|no one)\s+$/i.test(near)||/\bgives? up\s+$/i.test(near)){const c=/nothing/i.test(near)?(me===(n.l.side)?he:me):me;const [r,x]=rc(q);ok=/give/i.test(near)?!by(z.board,me,q,true).some(p=>p[0]!=='n'||false)||true:!by(z.board,(z.board[r][x]||{c}).c,q,true).filter(p=>p[0]!=='k').length;}
        else if(/\bby tactics\b/i.test(t.slice(m.index)))continue;
        else{ok=!!see(z,me);if(!ok)for(const mv of named(near,me)){const g=play(z,mv.c,mv.san);if(g&&see(g.g,mv.c)){ok=true;break;}}if(!ok){const s=sideOf(t,m.index,n);if(s&&s!==me)ok=!!see(z,s);}}
        say('hit',n,ok,'nothing of this side looks at '+q);}}
    // HITS on a man without his square: "hits the queen"
    for(m of t.matchAll(new RegExp('\\b(hit|hits|hitting|kick|kicks|kicking|attack|attacks|attacking|harass|chase|question|questions|challenge|challenging)\\s+(?:the\\s+|your\\s+|white\'s\\s+|black\'s\\s+)(?:loose\\s+|stranded\\s+|centralized\\s+)?('+MEN+')\\b','gi'))){const k=MAN[m[2].toLowerCase()],on=(g,mv,c)=>[...looks(g.board,mv.tr,mv.tc,true)].some(q=>{const [r,x]=rc(q),p=g.board[r][x];return p&&p.c!==c&&p.t===k;});
      let ok=on(z,n.mv,me);if(!ok)each(z.board,(p,r,c)=>{if(p.c===he&&p.t===k&&by(z.board,me,sq(r,c),true).length>by(a.board,me,sq(r,c),true).length)ok=true;});if(!ok)for(const mv of named(t.slice(0,m.index),me)){const g=play(z,mv.c,mv.san);if(g&&on(g.g,g.m,mv.c)){ok=true;break;}}say('hit',n,ok,'no '+m[2]+' is hit');}
    // A BLOCK stands on the line of the man it blocks
    for(m of t.matchAll(/\b(?:block|blocks|blocking)\s+the\s+(?:([a-h][1-8])-)?(queen|bishop|rook|check)\b/gi)){if(/\bwithout\s+$/i.test(t.slice(0,m.index)))continue;const own=sq(n.mv.tr,n.mv.tc);say('hit',n,/check/i.test(m[2])?inCheck(a,me)&&n.mv.castle==null&&z.board[n.mv.tr][n.mv.tc].t!=='k'&&!/x/.test(n.san):by(z.board,he,own,true).some(x=>x[0]===MAN[m[2].toLowerCase()]&&(!m[1]||x.slice(1)===m[1])),'it stands on no line of that man');}
    // MEN on squares
    const M=[];for(m of t.matchAll(new RegExp('\\b([a-h][1-8])[- ]('+MEN+')\\b','gi')))M.push([m[2],m[1],m.index]);for(m of t.matchAll(new RegExp('\\b('+MEN+')s?\\s+(?:now\\s+|sits\\s+|sits useless\\s+|stands\\s+|is\\s+|here\\s+)?on\\s+([a-h][1-8])\\b(?:\\s+and\\s+([a-h][1-8])\\b)?','gi'))){M.push([m[1],m[2],m.index]);if(m[3])M.push([m[1],m[3],m.index]);}
    for(const [w,q,i] of M){const [r,c]=rc(q),k=MAN[w.toLowerCase()],near=t.slice(0,i),there=g=>g.board[r][c]&&g.board[r][c].t===k;if(/\bwith a\s+$/i.test(near)&&/\bwould\b/i.test(t))continue;
      const own=/\b(white|black)'s\s+$/i.exec(near),col=own&&own[1][0].toLowerCase();let ok;if(/\bno\s+$/i.test(near))ok=!there(z);else{ok=[a,z].some(g=>there(g)&&(!col||g.board[r][c].c===col));if(!ok&&!col)for(const g of [z,a])for(const s of ['w','b']){const h=turnTo(g,s);if(inCheck(h,opp(s)))continue;if(E.getLegal(h).some(x=>x.tr===r&&x.tc===c&&h.board[x.fr][x.fc].t===k))ok=true;}}
      say('man',n,ok,'no '+(own?own[1]+' ':'')+w+' on '+q);}
    // FILES
    for(m of t.matchAll(/\b(half-open|open)\s+([a-h])(?:-?(?:\s+and\s+|\/)([a-h]))?-?\s?files?\b/gi)){if(/\b(to|and|:)\s+$/i.test(t.slice(0,m.index))&&/^open/i.test(m[1])&&/^(Offer|The|Chip|Undermine)/i.test(t)&&!/\bthe\s+$/.test(t.slice(0,m.index)))continue;
      for(const f of [m[2],m[3]].filter(Boolean)){const x=f.toLowerCase().charCodeAt(0)-97,own=count(z.board,me,(p,r,c)=>p.t==='p'&&c===x),his=count(z.board,he,(p,r,c)=>p.t==='p'&&c===x);say('file',n,/^half/i.test(m[1])?(own===0&&his>0):own===0&&his===0,'the '+f+'-file has '+own+' pawn(s) of his own and '+his+' of the other side');}}
    // COUNTS
    const up=(c,g)=>worth(g.board,c)-worth(g.board,opp(c)),either=(i,f)=>{const s=sideOf(t,i,n);return s?f(s):f(me)||f(n.l.side);};
    for(m of t.matchAll(/\b(a|one|two|three|(?:only )?the one)\s+(?:clean\s+|whole\s+)?pawns?\s+(up|down)\b|\b(up|down)\s+(?:only\s+)?(the one|a|one|two|three)\s+(?:clean\s+)?pawns?\b(?! or)/gi)){const k=NUM[(m[1]||m[4]).toLowerCase().replace(/^only |the one/g,'')||'one'],u=/up/i.test(m[2]||m[3])?1:-1;say('count',n,either(m.index,s=>up(s,z)===u*k),'material is '+up('w',z)+' for White');}
    for(m of t.matchAll(/\bfor (a|one|two|three|the) pawns?\b/gi)){const k=NUM[m[1].toLowerCase()],kn=/\b(?:a|the) (?:whole )?(knight|piece|bishop)\b(?=[^.]*$)/i.test(t.slice(0,m.index));say('count',n,[z].concat(kn?[n.l.r.positions[n.i+2]]:[]).filter(Boolean).some(g=>Math.abs(up('w',g))===(kn?3-k:k))||/\bnext\b/i.test(t)&&(()=>{const v=named(t,me)[0],g=v&&play(z,v.c,v.san);return !!g&&Math.abs(up('w',g.g))===k;})(),'material is '+up('w',z)+' for White');}
    if(/\bmaterial(?:'s| is) (?:level|even)\b|\blevel material\b|\brestoring the material\b/i.test(t))say('count',n,up('w',z)===0,'material is '+up('w',z)+' for White');
    if(/\bextra piece\b|\b(?:a|two) pieces? (?:up|down|less)\b|\bdown a (?:knight|piece)\b|\ba knight down\b/i.test(t))say('count',n,Math.abs(men(z.board,'w')-men(z.board,'b'))===(/two pieces/i.test(t)?2:1),'both sides have as many pieces: '+men(z.board,'w')+' and '+men(z.board,'b'));
    for(m of t.matchAll(/\bbishop pair\b/gi)){if(/\b(expecting|banking|option|wants|keep)\b/i.test(t))continue;const more=[z,n.l.r.positions[n.i+2]].concat(named(n.s,me).map(v=>(play(z,v.c,v.san)||{}).g)).filter(Boolean),s=sideOf(t,m.index,n)||me,two=(g,c)=>count(g.board,c,p=>p.t==='b')===2;say('count',n,more.some(g=>two(g,s)&&!two(g,opp(s))),'both sides have two bishops, or neither');}
    for(m of t.matchAll(/\b(second|third)\s+(?:attacker|hit)\s+(?:onto|on|to|hits)\s+([a-h][1-8])\b|\bhit\s+([a-h][1-8])\s+a\s+(second|third)\s+time\b/gi)){const q=m[2]||m[3],k=/second/i.test(m[1]||m[4])?2:3;const have=by(z.board,me,q).length;say('count',n,have===k,'it is number '+have);}
    if(/\blast minor piece\b|\bfully developed\b|\bcompletes? development\b|\bfinish developing\b(?! with)|\bdevelopment(?:'s| is) done\b/i.test(t)&&!/\bplay on\b/i.test(t)){const c=/both sides/i.test(t)?['w','b']:[/\bblack\b/i.test(t)?'b':(/\bwhite\b/i.test(t)?'w':me)];say('count',n,c.every(x=>!home(z.board,x)),c.map(x=>home(z.board,x)).join(' and ')+' minor piece(s) still at home');}
    else if(/\bdeveloped\b/i.test(t)&&!/\bbefore\b/i.test(t)){const c=/both sides/i.test(t)?['w','b']:[sideOf(t,t.search(/\bdeveloped\b/i),n)||me];say('count',n,c.every(x=>!home(z.board,x,true)),'a kingside piece is still at home');}
    if(/\blast kingside piece\b/i.test(t))say('count',n,!home(z.board,me,true),'a kingside piece is still at home');
    // (a) a second or third pawn: the move takes a pawn, and it is that one; "tempted to" speaks of the next move
    for(m of t.matchAll(/\b(?:a|another) (second|third) pawn\b/gi)){if(/\boffer(ed|s)?\b/i.test(t))continue;const j=/\btempted\b/i.test(t.slice(0,m.index))?n.i+1:n.i,P=n.l.r.positions,c=P[j].turn,took=q=>P[q].turn===c&&/x/.test(n.l.r.plies[q].san)&&(()=>{const v=n.l.r.plies[q].move,x=P[q].board[v.tr][v.tc];return x?x.t==='p':true;})();
      let k=0;for(let q=0;q<=j;q++)if(took(q))k++;say('count',n,took(j)&&k===(/second/i.test(m[1])?2:3),took(j)?'it is pawn number '+k:'that move takes no pawn');}
    // (b) passed, isolated and doubled pawns
    const at=(g,c,f)=>count(g.board,c,(p,r,x)=>p.t==='p'&&x===f),next=n.l.r.positions[n.i+2]||z;
    if(/\bpassed pawn\b/i.test(t)){let ok=false;each(z.board,(p,r,c)=>{if(p.t!=='p')return;const f=p.c==='w'?-1:1;let free=true;each(z.board,(q,y,x)=>{if(q.t==='p'&&q.c!==p.c&&Math.abs(x-c)<=1&&(y-r)*f>0)free=false;});if(free)ok=true;});say('count',n,ok,'no pawn on the board is passed');}
    for(m of t.matchAll(/\b(isolated|doubled) ([a-h])-pawns?\b/gi)){if(/\bready to\b/i.test(t.slice(0,m.index)))continue;const f=m[2].toLowerCase().charCodeAt(0)-97;say('count',n,[z,next].some(g=>['w','b'].some(c=>/^iso/i.test(m[1])?at(g,c,f)&&!at(g,c,f-1)&&!at(g,c,f+1):at(g,c,f)>1)),'there is none');}
    // (c) a mate that is threatened: were it his move again, he would have it
    if(/\bthreaten(s|ing|ed)? mate\b|\bmate threat\b|\bthreatening …?\w+#|\w+# is now threatened\b/i.test(t)){const h=turnTo(z,me);say('fork',n,!inCheck(h,he)&&E.getLegal(h).some(x=>E.getStatus(E.makeMove(h,x))==='checkmate'),'no move of his would mate');}
    // (i) a recapture takes a man that took something to get there
    if(/^Recapture\b(?! coming)/i.test(t)&&/x/.test(n.san)){let k=n.i-1;while(k>=0&&!(n.l.r.plies[k].move.tr===n.mv.tr&&n.l.r.plies[k].move.tc===n.mv.tc))k--;say('same',n,k>=0&&/x/.test(n.l.r.plies[k].san),'the man it takes had taken nothing');}
    // SYMMETRY and FORCED
    if(/\bsymmetrical\b/i.test(t))say('same',n,files(z.board,'w')===files(z.board,'b'),'pawns on files '+files(z.board,'w')+' and '+files(z.board,'b')+' (0 is the a-file)');
    if(/^(?:Forced\b(?! to guard)|This is forced|Its only move|The only legal move)/i.test(t))say('same',n,E.getLegal(a).length===1,E.getLegal(a).length+' legal moves');}
  // MOVES, over the whole note: the numbered ones are played one after the other
  let g=null,ply=-1;for(const v of named(n.s,me)){if(v.n!==null){const k=(v.n-1)*2+(v.c==='b'?1:0)-(n.l.first==='b'?1:0);const from=g&&k===ply+1?g:n.l.r.positions[k];const r=from&&from.turn===v.c?play(from,v.c,v.san):null;say('move',n,!!r,'number '+v.n+' is not the move of '+v.san);g=r&&r.g;ply=k;continue;}
    if(v.sq&&(n.s[v.i]!=='…'))continue;if(bare(n.san)===v.san)continue;const on=g&&play(g,g.turn,v.san);if(on){ply++;g=on.g;say('move',n,true);continue;}
    if(/^O/.test(v.san)){const c=z.castling,k=v.c+(v.san==='O-O'?'K':'Q');say('move',n,!!c[k]||!!n.a.castling[k]||n.l.line.some((x,j)=>x===v.san&&n.l.r.positions[j].turn===v.c),'that side can no longer castle there');continue;}
    let ok=n.l.line.some((x,k)=>x===v.san&&n.l.r.positions[k].turn===v.c)||[z,a].some(h=>play(h,v.c,v.san));if(!ok)for(const h of [z,a]){const f=turnTo(h,v.c);if(inCheck(f,opp(v.c)))continue;if(E.getLegal(f).some(m=>{const y=turnTo(E.makeMove(f,m),v.c);return !inCheck(y,opp(v.c))&&play(y,v.c,v.san);})){ok=true;break;}}
    if(!ok){const f=turnTo(z,opp(v.c));if(!inCheck(f,v.c))ok=E.getLegal(f).some(m=>play(E.makeMove(f,m),v.c,v.san));}if(!ok&&PLAN.some(p=>n.at.startsWith(p[0])&&p[1]===v.san))continue;say('move',n,ok,v.san+' cannot be played there, nor a move later');}
}
// THE CARD'S OWN TEXTS stand beside no move: a claim holds when some board of that lesson's line, or the last one after the moves the sentence names, shows it
for(const k of CARDS){const P=k.l.r.positions,last=P[P.length-1],n={at:k.name+', its '+(k.f==='idea'?'first card':'plan')+' text',s:k.s,l:k.l};
  for(const t of sentences(k.s)){let m;const all=()=>{const after=[];for(const from of [last,...P]){let g=from;for(const v of named(t,k.side)){const r=play(g,v.c,v.san);if(r){g=r.g;after.push(g);}}}return P.concat(after);},who=i=>{const w=[...t.slice(0,i).matchAll(/\b(white|black|you|your)\b/gi)].pop();return !w?null:/^y/i.test(w[1])?k.side:w[1][0].toLowerCase();};
    for(m of t.matchAll(/\bpin(s|ned|ning)?\b/gi)){if(/\b(avoid|dodg|sidestep|ignor)\w*/i.test(t.slice(0,m.index).split(/[:;,]/).pop()))continue;const w=/^\w+(?:\s+\([^)]*\))?\s+(?:the\s+|your\s+)?(?:([a-h][1-8])-)?(pawn|knight|bishop|rook|queen)\b/i.exec(t.slice(m.index));const c=m[1]==='ned'?null:who(m.index);
      const num=named(t.slice(0,m.index),k.side).filter(v=>v.n!==null).pop();const B=num?[P[(num.n-1)*2+(num.c==='b'?2:1)]].filter(Boolean):all();say('card',n,B.some(g=>pins(g.board).some(p=>(!c||p.c===c)&&(w?p.t===MAN[w[2].toLowerCase()]&&(!w[1]||p.at===w[1]):p.t!=='p'))),'no board of the lesson has that pin');}
    for(m of t.matchAll(/\b(?:has|have|leaving you) the bishop pair\b/gi)){const c=/leaving you/i.test(m[0])?k.side:who(m.index)||k.side,two=x=>count(last.board,x,p=>p.t==='b')===2;say('card',n,two(c)&&!two(opp(c)),'at its end both sides have two bishops, or neither');}
    const up=(g,c)=>worth(g.board,c)-worth(g.board,opp(c));
    for(m of t.matchAll(/\byou(?:'re| are) (?:(up|down) )?(a|one|two|three) pawns?(?: (up|down))?|\b(?:a|one) (?:clean )?pawn (up|down)\b|\bgoing (one|two|three) pawns (up|down)\b/gi)){if(/\beven an\b/i.test(t))continue;const word=(m[1]||m[3]||m[4]||m[6]||'').toLowerCase();if(!word)continue;const num=NUM[(m[2]||m[5]||'a').toLowerCase()],c=who(m.index+(/^you/i.test(m[0])?4:0))||k.side,v=named(t,k.side).filter(x=>k.l.line.includes(x.san)).pop();
      const g=m[5]&&v?P[k.l.line.indexOf(v.san)+1]:last;say('card',n,up(g,c)===(word==='up'?num:-num),'material is '+up(g,'w')+' for White');}
    if(/\bthe extra piece\b/i.test(t))say('card',n,men(last.board,'w')!==men(last.board,'b'),'at its end both sides have as many pieces');
    for(m of t.matchAll(/\ban open ([a-h])-file\b/gi)){const c=who(m.index)||k.side,x=m[1].toLowerCase().charCodeAt(0)-97;say('card',n,!count(last.board,c,(p,r,y)=>p.t==='p'&&y===x),'a pawn of his own stands on it');}
    if(/\bsymmetrical structure\b/i.test(t))say('card',n,P.some((g,i)=>i>2&&files(g.board,'w')===files(g.board,'b')),'the pawns never stand on the same files');}}
module.exports={T,NOTES,CARDS,LINES,pins,looks,by,named,sentences};
const READERS=[['pin','02','PINS, on a man with his king, his queen or a dearer man right behind him',25],['fork','03','FORKS and threatened mates',12],['hit','04','HITS, guards and blocks',500],['man','05','MEN on the squares the note names',180],['file','06','open and half-open FILES',15],
  ['count','07','COUNTS of pawns, pieces, bishops, attackers and developed men',50],['move','08','MOVES named in a note',200],['same','09','symmetrical structures, forced moves and recaptures',80],['card','10','claims of THE CARDS\' own texts',20]];
if(require.main===module)L.run(async()=>{
  const words=NOTES.filter(n=>new RegExp('\\b(?:'+MEN+')s?\\b|\\b[a-h][1-8]\\b|\\b[KQRBN][a-h]?[1-8]?x?[a-h][1-8]\\b','i').test(n.s)),read=new Set();for(const [k] of READERS)if(k!=='card')for(const x of T[k])read.add(x.at+x.s);
  const bad=LINES.filter(l=>!l.r.ok||l.notes.length!==l.line.length||l.r.plies.length!==l.line.length).map(l=>l.name),short=READERS.filter(r=>T[r[0]].length<r[3]).map(r=>r[0]+' '+T[r[0]].length);
  L.note('lessons from '+path.relative(process.cwd(),SRC)+'; the rules of the game from chess.jsx md5 '+E.SOURCE_MD5);
  L.say(LINES.length>=215&&NOTES.length>=2259&&!bad.length,'TC-LS28-01 node DENOMINATOR '+LINES.length+' lesson lines replay to their end, '+NOTES.length+' notes each with its board; '+words.length+' of them name a square or a man, and '+words.filter(n=>read.has(n.at+n.s)).length+' of those make a claim that is read below',bad.slice(0,5));
  L.say(!short.length&&words.length>=1000,'TC-LS28-01 node DENOMINATOR every reader had words to read: '+READERS.map(r=>r[0]+' '+T[r[0]].length).join(', '),short);
  for(const [k,no,what] of READERS){const f=T[k].filter(x=>!x.ok);L.say(!f.length,'TC-LS28-'+no+' node '+what+': all '+T[k].length+' hold on their boards'+(f.length?': NOT '+f.length+': '+f.slice(0,8).map(x=>x.at+' ("'+x.s.slice(0,90)+'": '+x.why+')').join('; ')+(f.length>8?'; and '+(f.length-8)+' more':''):''),f.map(x=>x.at+' | '+x.why).slice(0,60));}
},'526-lesson-notes-say-what-the-board-shows');
