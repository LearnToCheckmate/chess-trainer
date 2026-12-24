'use strict';
// GEOMETRY [batch 18 B10, PL13]: the line above the board at his phone (kunal761, 375x761 with ct_safe 51,31, R19), the narrowest named phone (se, 320x568),
// his phone sideways with its real insets (w812h375, 0,21,47,47) and a computer window (w1280h800); Review and the Train page at his phone.
// INPUT SPACE: the audit's two games and two more, move by move; every opening lesson's own line (65); 20 common openings and five reached by another order of
// moves; every twelfth line of the opening list the app carries (3,865 lines); a game taken back, changed and replaced by another; games set up inside an
// opening, before one and far from any; in Review a game of four half-moves (what Analyze makes of a live game, PL12, or of a lesson, LS19) and one set up in
// the Italian Game. NEVER VISITS: games against the computer and online on the screen (they draw the same line from the same history).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; no assertion reads an engine number.
// gates/regress/486-an-opening-is-named-once-it-is-reached.js - AN OPENING IS NAMED ONLY ONCE THE GAME HAS REACHED IT. TC-PL13-a..o, US-R297.
//
// WHY [batch 18 PL13; jobs/an-opening-is-named-only-once-it-is-reached-2026-12-23, his question 267 answer B at about 11:24am ET Wed 23 Dec 2026, from the
// app audit's finding A2-04]: the name was that of the first lesson sharing the longest run of moves with the game, from four half-moves in. After 1.e4 e5
// 2.Nf3 Nf6 the line above the board read "Stafford Gambit: Mating Trap", and still after 3.Nc3 Nc6; 1.e4 e5 2.Nf3 Nc6 read "Italian Game", and still after
// 3.Be2. The name now comes from the position (the opening list, BOOK_POS) and, for the trap lessons, from a mark on the lesson's own line.
//  node (the app's own functions, and the list's five files read here):
//  TC-PL13-a the audit's games and two more: the name after every half-move, written here by hand;
//  TC-PL13-b every lesson's own line first gets its lesson's name at the move where the name starts, written here by hand for all 65, and never before;
//  TC-PL13-c from there to the end of the line it keeps it (or the name of a side line, or of a lesson whose name starts as late or later);
//  TC-PL13-d 20 common openings: the list's own row for each, word for word, and the app names the game so at its last move and not one earlier;
//  TC-PL13-e five of them reached by another order of moves;
//  TC-PL13-f the table of names stands beside the right positions: every twelfth line of the list is named as gates/opening-book/build.js names it, and every
//            name written there for a lesson is a lesson's, a side line's or a trap's opening;
//  TC-PL13-g the line above the board, which is worked out move by move, says the same as a game read whole - also after a move taken back, another move in its
//            place, and another game;
//  TC-PL13-o a game set up inside an opening has that position's name from its first move, one set up before an opening gets its name when it comes to it, and one
//            set up far from any has none, over the board and read whole;
//  TC-PL13-h one move's words name the opening only from the move that reached it ("An opening move." at 2.Nf3, "(Petroff (Russian) Defense)" at 2...Nf6);
//  TC-PL13-i the Train page's counts go by the lesson the game reached for his side (gameLesson; re-keyed at DR17, batch 18 B11: it went by the exact order of the moves): none for 3.Be2.
//  on the screen:
//  TC-PL13-j Pass and Play, the audit's two games: the line after every half-move, at four sizes; it is whole, at least 12 points, and the board never moves;
//  TC-PL13-k the longest name of all, reached on the board, is whole, and every name the line can show fits it at that size (upright on two lines at most);
//  TC-PL13-l the same two games pasted into Review, a game that stops after 2...Nc6 and one set up after 3.Bc4: the summary, the sheet and the words of each move;
//  TC-PL13-m the summary's "Train this opening" opens the lesson of that name, and is not offered where no lesson has it;
//  TC-PL13-n the Train page, "From your games", over three stored games; and zero app errors.
// KNOW ITS LIMIT: the names are the list's, by position; between two named positions a game keeps the last one, so an opening reached by an unusual order of
// moves can be named a move late (1.Nf3 d5 2.d4 Nf6 3.c4 e6 is a Queen's Pawn Game until 4.Nc3).
// CONTROL-RECORD: f7a6d156 2026-12-23 total=10 red=5 scope=env:CT_G486_ONLY=node how=PL13, break pl13-a-lesson-names-a-game-four-moves-in (the naming before it: the first lesson that shares four half-moves): a, b, d, h, o red - the Petrov reads "Stafford Gambit: Mating Trap" after 2...Nf6 and after 3...Nc6, 33 of 65 lessons named at their own move
// CONTROL-RECORD: f7a6d156 2026-12-23 total=10 red=8 scope=env:CT_G486_ONLY=node how=PL13, break pl13-the-names-stand-one-place-off (each position has the next one's name): a, b, c, d, e, f, h, o red
// CONTROL-RECORD: f7a6d156 2026-12-23 total=10 red=2 scope=env:CT_G486_ONLY=node how=PL13, a mutant for the lines the pairs leave green: the live line never reads another game or a changed move from its start: g, o red; and in two more, one line each: the Train page counts a lesson from four half-moves (i), a lesson loses its name on its own line after the move that made it (c)
const fs=require('fs'),path=require('path');
const L=require('../lib');const P=require('../drive/play');const R=require('../drive/review');const E=require('../engine-extract.js');const B=require('../opening-book/build.js');
const O=B.lessons();const base=(s)=>String(s||'').split(' \u00b7 ')[0];const PET='Petroff (Russian) Defense',KP="King's Pawn Game";
// [moves, the name after each half-move]
const LINES=[['1. e4 e5 2. Nf3 Nf6 3. Nc3 Nc6',['','','',PET,PET,'Four Knights Game']],['1. e4 e5 2. Nf3 Nc6 3. Be2 Nf6',['','','','',KP,KP]],
  ['1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5',['','','','','Italian Game','Italian Game']],['1. d4 Nf6 2. c4 g6 3. Nc3 Bg7',['','Indian Defense','Indian Defense','Indian Defense',"King's Indian Defense","King's Indian Defense"]]];
const LONG=['1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3','Albin Counter-Gambit: Lasker Trap'];   // the longest name the line can show
// every lesson and the move of its own line where its name starts, read off a board by hand
const MARK={"Italian Game":'3.Bc4',"Ruy L\u00f3pez (Spanish)":'3.Bb5',"Scotch Game":'3.d4',"Vienna Game":'2.Nc3',"Sicilian Defense":'1...c5',"French Defense":'1...e6',"Caro-Kann Defense":'1...c6',"Scandinavian Defense":'1...d5',"Queen's Gambit":'2.c4',"London System":'2.Bf4',
  "King's Indian Defense":'3.Nc3',"Nimzo-Indian Defense":'3...Bb4',"English Opening":'1.c4',"R\u00e9ti Opening":'2.c4',"Slav Defense":'2...c6',"Queen's Gambit Declined":'2...e6',"Queen's Gambit Accepted":'2...dxc4',"Trompowsky Attack":'2.Bg5',"Rousseau Gambit":'3...f5',"Englund Gambit":'1...e5',
  "Englund Gambit: Rosen Trap":'4...Ne7',"L\u00e9gal Trap":'5.Nxe5',"Scholar's Mate":'4.Qxf7',"Blackburne Shilling Gambit":'3...Nd4',"Stafford Gambit: Mating Trap":'6...Nxe4',"Budapest Gambit: Kieninger Trap":'7...Ngxe5',"Albin Counter-Gambit: Lasker Trap":'5...dxe3',"Halloween Gambit":'4.Nxe5',"Tennison Gambit":'2.Nf3',"Evans Gambit":'4.b4',
  "Scotch Gambit":'4.Bc4',"King's Gambit":'2.f4',"Danish Gambit":'3.c3',"Smith-Morra Gambit":'2.d4',"Fried Liver Attack":'6.Nxf7',"Petroff (Russian) Defense":'2...Nf6',"Philidor Defense":'2...d6',"Pirc Defense":'1...d6',"Modern Defense":'1...g6',"Alekhine Defense":'1...Nf6',
  "Four Knights Game":'3...Nf6',"Bishop's Opening":'2.Bc4',"Gr\u00fcnfeld Defense":'3...d5',"Dutch Defense":'1...f5',"Catalan Opening":'3.g3',"Latvian Gambit":'2...f5',"Elephant Gambit":'2...d5',"Fishing Pole Trap":'4...Ng4',"Traxler Counterattack":'4...Bc5',"From's Gambit":'1...e5',
  "Blackmar-Diemer Gambit":'2.e4',"Wing Gambit (Sicilian)":'2.b4',"Cochrane Gambit":'4.Nxf7',"French: Tarrasch (3.Nd2)":'3.Nd2',"Queen's Indian Defense":'3...b6',"Bogo-Indian Defense":'3...Bb4',"Colle System":'3.e3',"Stonewall Attack":'3.Bd3',"Torre Attack":'3.Bg5',"Benoni Defense":'2...c5',
  "Tarrasch Defense":'3...c5',"Sicilian: Alapin (2.c3)":'2.c3',"Closed Sicilian":'2.Nc3',"Ponziani Opening":'3.c3',"Center Game":'2.d4'};
// 20 common openings: the list's name, its moves as the list writes them, and what the app calls it
const COMMON=[['Ruy Lopez','1. e4 e5 2. Nf3 Nc6 3. Bb5','Ruy L\u00f3pez (Spanish)'],['Italian Game','1. e4 e5 2. Nf3 Nc6 3. Bc4','Italian Game'],['Scotch Game','1. e4 e5 2. Nf3 Nc6 3. d4','Scotch Game'],["Petrov's Defense",'1. e4 e5 2. Nf3 Nf6',PET],
  ['Four Knights Game','1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6','Four Knights Game'],['Vienna Game','1. e4 e5 2. Nc3','Vienna Game'],["King's Gambit",'1. e4 e5 2. f4',"King's Gambit"],['Philidor Defense','1. e4 e5 2. Nf3 d6','Philidor Defense'],['Sicilian Defense','1. e4 c5','Sicilian Defense'],
  ['French Defense','1. e4 e6','French Defense'],['Caro-Kann Defense','1. e4 c6','Caro-Kann Defense'],['Scandinavian Defense','1. e4 d5','Scandinavian Defense'],["Queen's Gambit",'1. d4 d5 2. c4',"Queen's Gambit"],["Queen's Gambit Declined",'1. d4 d5 2. c4 e6',"Queen's Gambit Declined"],
  ["Queen's Gambit Accepted",'1. d4 d5 2. c4 dxc4',"Queen's Gambit Accepted"],['Slav Defense','1. d4 d5 2. c4 c6','Slav Defense'],["King's Indian Defense",'1. d4 Nf6 2. c4 g6 3. Nc3',"King's Indian Defense"],['Nimzo-Indian Defense','1. d4 Nf6 2. c4 e6 3. Nc3 Bb4','Nimzo-Indian Defense'],
  ['English Opening','1. c4','English Opening'],['Catalan Opening','1. d4 Nf6 2. c4 e6 3. g3','Catalan Opening']];
const OTHER=[['1. c4 Nf6 2. d4 e6 3. Nc3 Bb4','Nimzo-Indian Defense'],['1. Nf3 Nf6 2. c4 g6 3. Nc3 Bg7 4. d4 d6 5. e4',"King's Indian Defense"],['1. e4 Nc6 2. Nf3 e5 3. Bb5','Ruy L\u00f3pez (Spanish)'],['1. Nf3 d5 2. d4 Nf6 3. c4 e6 4. Nc3',"Queen's Gambit Declined"],['1. Nc3 e5 2. e4','Vienna Game']];
const read=(pgn)=>{const r=E.loadSANs(E.parsePGN(pgn));if(!r.ok)throw new Error('unplayable: '+pgn);return {sans:r.plies.map(p=>p.san),pos:r.positions,mv:r.plies.map(p=>p.move)};};
const nameOf=(g,n)=>E.nameOpening(g.sans.slice(0,n),g.pos.slice(0,Math.min(n,24)+1).map(E.bookLabel),O);
const lineOf=(o)=>read(o.line.slice(0,24).map((s,i)=>(i%2?'':(i/2+1)+'. ')+s).join(' '));
const nth=(sans,k)=>Math.ceil(k/2)+(k%2?'.':'...')+E.cleanSAN(sans[k-1]);
const played=(g,n)=>{let x=E.initGame();for(const m of g.mv.slice(0,n))x=E.makeMove(x,m);return x;};
const SIZES=[['kunal761',{}],['se',{}],['w812h375',{realInsets:'0,21,47,47'}],['w1280h800',{}]];
// the line above the board as it is drawn, and the board's box
const row=(b)=>b.page.evaluate(()=>{const o=[...document.querySelectorAll('[data-ct="play-opening"]')].pop();if(!o)return null;const c=getComputedStyle(o);const t=(o.innerText||'').replace(/\u00a0/g,' ').trim();
  let bd=null;for(const d of document.querySelectorAll('div'))if(/repeat\(8,/.test(d.style.gridTemplateColumns||'')){const r=d.getBoundingClientRect();if(!bd||r.width>bd[2])bd=[r.left,r.top,r.width].map(x=>Math.round(x*10)/10);}
  return {t:c.opacity!=='0'?t:'',fs:parseFloat(c.fontSize),cut:o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1,lines:Math.round(o.getBoundingClientRect().height/18),bd};});
L.run(async()=>{const ONLY=process.env.CT_G486_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G486_ONLY=node,play,review,train runs some blocks; play-se and the like one size (never the graded run)
  if(on('node')){const T='node: TC-PL13';
    // a: the audit's games
    const got=LINES.map(([m,w])=>{const nm=nameOf(read(m),6);return {m,w,g:[1,2,3,4,5,6].map(k=>base(nm&&nm.by[k]))};}),off=got.filter(x=>x.g.join('|')!==x.w.join('|'));
    L.say(off.length===0,T+'-a the audit\'s two games and two more, half-move by half-move: '+got.map(x=>x.m+' = '+x.g.map(s=>s||'-').join(', ')).join('; '),off);
    // b, c: every lesson
    const bad=[],lost=[];let seen=0;for(const o of O){const g=lineOf(o),n=g.sans.length,nm=nameOf(g,n);let at=0;for(let k=1;k<=n&&!at;k++)if(base(nm&&nm.by[k])===o.name)at=k;if(at&&MARK[o.name]===nth(g.sans,at)&&at===E.OPEN_AT[o.name])seen++;else bad.push(o.name+': named at '+(at?nth(g.sans,at):'no move')+', want '+MARK[o.name]);
      for(let k=at||1;k<=n;k++){const s=base(nm&&nm.by[k]);if(s!==o.name&&!((E.OPEN_AT[s]||0)>=E.OPEN_AT[o.name])){lost.push(o.name+' at '+nth(g.sans,k)+': '+(s||'-'));break;}}}
    L.say(O.length>=65&&seen===O.length&&Object.keys(MARK).length===O.length,T+'-b every lesson\'s own line first gets its name at the move that makes it: '+seen+' of '+O.length+' lessons, as marked by hand',bad.slice(0,8));
    L.say(O.length>=65&&lost.length===0,T+'-c and keeps it to the end of the line, or has the name of a lesson that starts as late or later',lost.slice(0,8));
    // d, e: the common openings against the list's own files
    const rows=[];for(const f of 'abcde')for(const x of fs.readFileSync(path.join(L.ROOT,'gates','opening-book',f+'.tsv'),'utf8').split('\n').slice(1))if(x.trim())rows.push(x.split('\t'));
    const tab=COMMON.map(([ln,m,app])=>{const g=read(m),n=g.sans.length,nm=nameOf(g,n);return {ln,m,app,inList:rows.some(r=>r[1]===ln&&r[2]===m),now:base(nm&&nm.name),before:base(nm&&nm.by[n-1])};});const wrong=tab.filter(x=>!x.inList||x.now!==x.app||x.before===x.app);
    L.say(rows.length===3865&&tab.length===20&&wrong.length===0,T+'-d 20 common openings, each word for word a row of the list ('+rows.length+' rows) and named at its last move, not one earlier: '+tab.map(x=>x.m.split(' ').slice(-1)[0]+' '+x.now).join(', '),wrong);
    const tr=OTHER.map(([m,w])=>{const g=read(m),nm=nameOf(g,g.sans.length);return {m,w,now:base(nm&&nm.name)};}),tw=tr.filter(x=>x.now!==x.w);
    L.say(tw.length===0,T+'-e and five reached by another order of moves: '+tr.map(x=>x.m+' = '+x.now).join('; '),tw);
    // f: the names stand beside the right positions
    let n=0;const shift=[];for(let i=0;i<rows.length;i+=12){const r=E.loadSANs(E.parsePGN(rows[i][2]));if(!r.ok)continue;n++;const l=E.bookLabel(r.positions[r.positions.length-1]);if(l!==B.label(rows[i][1]))shift.push(rows[i][1]+' -> '+l);}
    const titles=new Set();for(const o of O){titles.add(o.name);if(/: /.test(o.name))titles.add(o.name.split(': ')[0]);for(const v of o.vars||[])titles.add(o.name+' \u00b7 '+v.name);}const stray=B.NAME_RULES.map(r=>r[0]).filter(l=>!titles.has(l));
    L.say(n>=320&&shift.length===0&&stray.length===0,T+'-f every twelfth line of the list ('+n+' positions) carries the name the list gives it, and all '+B.NAME_RULES.length+' names written for lessons are a lesson\'s, a side line\'s or a trap\'s opening',{shift:shift.slice(0,5),stray});
    // g: the line above the board against the same game read whole
    const same=[];let steps=0;const live=(x,st)=>{try{return E.openingLive(x,st,O);}catch(e){return {name:'THREW '+String(e&&e.message||e).slice(0,60)};}};const cmp=(g,k)=>{steps++;const a=live(played(g,k),null),w=nameOf(g,k);if(JSON.stringify(a)!==JSON.stringify(w))same.push(g.sans.slice(0,k).join(' ')+': '+(a&&a.name)+' / '+(w&&w.name));};
    const gs=[...LINES.map(x=>x[0]),...OTHER.map(x=>x[0])].map(read).concat(O.slice(0,16).map(lineOf));
    for(const g of gs)for(let k=0;k<=g.sans.length;k++)cmp(g,k);                                             // each game from its first move
    const [pe,be]=[gs[0],gs[1]];for(const [g,k] of [[pe,6],[pe,4],[pe,3],[be,4],[be,6],[be,2],[pe,6],[gs[9],8],[gs[9],3],[gs[9],12]])cmp(g,k);   // back, another move there, forward, another game
    L.say(steps>=200&&same.length===0,T+'-g the line above the board, added to move by move, says what the game read whole says ('+steps+' readings, among them moves taken back, changed, and another game)',same.slice(0,5));
    // o: games that start from a position. fen: the moves that lead to it; then the moves played on, and the names from the start on
    const SET=[['1. e4 e5 2. Nf3 Nc6 3. Bc4','Nf6 d3',['Italian Game','Italian Game \u00b7 Two Knights Defense','Italian Game \u00b7 Two Knights Defense']],['1. e4 e5 2. Nf3 Nc6','Bc4 Bc5',['','Italian Game','Italian Game']],['8/5k2/8/8/8/3QK3/8/8 w - - 0 1','Qd7 Kf6',['','','']]];
    const so=SET.map(([f,m,want])=>{const fen=/^\d\./.test(f)?E.toFEN(played(read(f),99)):f;let x=E.fromFEN(fen);const r=E.loadSANs(m.split(' '),E.fromFEN(fen));const lv=[],whole=[];const nm=E.nameOpening(r.plies.map(p=>p.san),r.positions.map(E.bookLabel),[]);
      for(let k=0;k<=r.plies.length;k++){if(k)x=E.makeMove(x,r.plies[k-1].move);const a=live(x,fen);lv.push(a?a.name:'');whole.push(nm&&nm.by[k]||'');}return {f,m,want,live:lv,whole,ok:r.ok};});
    const again=(live(played(gs[0],4),null)||{}).name;   // and a game from the first move after them is not read as one of them
    L.say(so.every(x=>x.ok&&x.live.join('|')===x.want.join('|')&&x.whole.join('|')===x.want.join('|'))&&again===PET,T+'-o a game set up inside an opening has its name from the start, one set up before it when it gets there, a queen ending none: '+so.map(x=>x.f+' | '+x.live.map(s=>s||'-').join(', ')).join('; '),{so,again});
    // h: one move's words
    const g=read(LINES[0][0]),nm=nameOf(g,6);const say=(i)=>{const a={cls:{label:'Book'},gist:E.moveGist(g.pos[i],g.mv[i]),motifs:[]};return (E.reviewText(a,{label:'Book',userColor:null,opening:E.openingAt(nm,i+1),pos:g.pos[i],ply:{move:g.mv[i],san:g.sans[i]},nextPos:g.pos[i+1],moveNo:Math.floor(i/2)+1,maxw:150})||{}).line||'';};
    const w=[0,1,2,3,4,5].map(say);L.say(w.slice(0,3).every(s=>/^An opening move\./.test(s))&&/^An opening move \(Petroff \(Russian\) Defense\)\./.test(w[3])&&/^An opening move \(Four Knights Game\)\./.test(w[5]),T+'-h a move\'s words name the opening from the move that reached it: '+w.map((s,i)=>nth(g.sans,i+1)+' "'+s.split('. ')[0].replace(/\.$/,'')+'"').join(', '),w);
    // i: the Train page's counts
    const under=(m,side)=>{const l=E.gameLesson(E.gamesRow({pgn:m,date:1},'i:'+side+m,side,'win',O),O);return l?l.name:null;},by=LINES.map(x=>under(x[0],'w')),pet=under(LINES[0][0],'b');
    L.say(by.join('|')===['Four Knights Game',null,'Italian Game',"King's Indian Defense"].join('|')&&pet===PET,T+'-i the Train page counts a game under the lesson it reached for his side: with White '+LINES.map((x,i)=>x[0]+' = '+by[i]).join('; ')+'; the first of them with Black = '+pet,{by,pet});
  }
  // -- the line above the board --
  const NAMES=[...new Set(E.BOOK_NAMES.concat(O.map(o=>o.name)).map(base).filter(Boolean))];
  for(const [geo,opt] of SIZES){if(!on('play')&&!on('play-'+geo))continue;const T=geo+': TC-PL13';const b=await L.launch({geo,name:'g486-'+geo,store:{ct_pool:'3'},...opt});await b.open();let bd0=null;const moved=[],cut=[];let small=99,fit=null;
    for(const [m,want] of LINES.slice(0,2)){const g=read(m),seen=[];try{await P.states['pp-m0'](b);await b.settle(500);const r0=await row(b);bd0=r0&&r0.bd;
        for(let i=0;i<g.mv.length;i++){const v=g.mv[i];await b.move(E.rc2sq(v.fr,v.fc),E.rc2sq(v.tr,v.tc),450);await b.settle(350);const r=await row(b);seen.push(r?r.t:null);if(!r)continue;if(r.cut)cut.push(r.t);if(r.t)small=Math.min(small,r.fs);if(bd0&&r.bd&&r.bd.join()!==bd0.join())moved.push(nth(g.sans,i+1)+' '+bd0.join('/')+' -> '+r.bd.join('/'));
          if(i===3)await b.shot('486-'+geo+'-'+(m===LINES[0][0]?'petrov':'be2'));}
        if(!fit)fit=await b.page.evaluate((N)=>{const o=[...document.querySelectorAll('[data-ct="play-opening"]')].pop();if(!o)return null;const w=o.parentElement.clientWidth,up=innerHeight>innerWidth,c=getComputedStyle(o),x=document.createElement('div');x.style.cssText='position:absolute;visibility:hidden;width:max-content;font:'+c.font+';letter-spacing:'+c.letterSpacing+';line-height:18px';document.body.appendChild(x);
          const a=N.map(n=>{x.style.width='max-content';x.textContent=n;const one=Math.ceil(x.getBoundingClientRect().width);x.style.width=w+'px';return [n,one,Math.round(x.getBoundingClientRect().height/18)];}).sort((p,q)=>q[1]-p[1]);x.remove();return {w:Math.floor(w),wide:a[0],two:a.filter(p=>p[1]>w).length,over:a.filter(p=>p[1]>w&&(!up||p[2]>2))};},NAMES);
      }catch(e){L.note(T+' '+m+': '+String(e&&e.message||e).slice(0,200));}
      L.say(seen.length===6&&seen.join('|')===want.join('|'),T+'-j '+m+': the line above the board reads '+seen.map((s,i)=>nth(g.sans,i+1)+' '+(s?'"'+s+'"':'nothing')).join(', '),{seen,want});}
    L.say(cut.length===0&&small>=12&&small<99&&!!bd0&&moved.length===0,T+'-j the line is whole and '+small+' points, and the board stood still through both games ('+(bd0&&bd0[2])+' wide)',{cut,small,moved:moved.slice(0,3)});
    let big=null;try{const g=read(LONG[0]);await P.states['pp-m0'](b);await b.settle(300);for(const v of g.mv)await b.move(E.rc2sq(v.fr,v.fc),E.rc2sq(v.tr,v.tc),450);await b.settle(500);big=await row(b);await b.shot('486-'+geo+'-long');}catch(e){L.note(T+' long: '+String(e&&e.message||e).slice(0,200));}
    L.say(!!big&&big.t===LONG[1]&&!big.cut&&big.fs>=12&&!!bd0&&!!big.bd&&big.bd.join()===bd0.join(),T+'-k the longest name, reached at 5...dxe3, is whole ("'+(big&&big.t)+'", '+(big&&big.lines)+' line'+(big&&big.lines===1?'':'s')+') and the board is where it was',big);
    L.say(!!fit&&NAMES.length>=130&&NAMES.every(n=>n.length<=LONG[1].length)&&fit.over.length===0,T+'-k all '+NAMES.length+' names the line can show fit its '+(fit&&fit.w)+' points ('+(fit&&fit.two)+' of them on two lines; the widest, "'+(fit&&fit.wide[0])+'", is '+(fit&&fit.wide[1])+')',fit&&fit.over);
    L.say(b.errs.length===0,T+'-n zero app errors',b.errs.slice(0,3));await b.close();}
  // -- Review --
  if(on('review')){const T='kunal761: TC-PL13';R.shareAnalysis(true);R.keepGradeOpen(true);const b=await L.launch({geo:'kunal761',name:'g486-review',store:{ct_pool:'3'}});await b.open();
    const chip=()=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="rev-summary"] button')].filter(x=>/^Train this opening$/.test((x.innerText||'').trim())&&x.getBoundingClientRect().height>0).length);
    const FEN3=E.toFEN(played(read('1. e4 e5 2. Nf3 Nc6 3. Bc4'),5));
    const CASES=[[LINES[0],' 4. d4 exd4 5. Nxd4 Bb4 *','',1],[LINES[1],' 4. d3 d5 5. exd5 Nxd5 *','',0],[['1. e4 e5 2. Nf3 Nc6',['','','','']],' *','',0],[['3... Nf6 4. d3 Be7',['Italian Game','Italian Game','Italian Game']],' 5. O-O O-O *','[SetUp "1"]\n[FEN "'+FEN3+'"]\n',1]];
    for(const [i,[[m,want],tail,tags,has]] of CASES.entries()){const n=want.length,mv=i===3?['3...Nf6','4.d3','4...Be7']:read(m).sans.map((s,k)=>nth(read(m).sans,k+1)),pgn='[White "Anna"]\n[Black "Boris"]\n[Result "*"]\n'+tags+'\n'+m+tail;let sum=null,ap=null,sh=null,c=null;const words=[];
      try{await R.importPgn(b,pgn);ap=await b.page.evaluate(()=>{const o=window.__ctReview&&window.__ctReview.openingName;return o?o.name:null;});sum=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-summary"]');const e=s&&[...s.querySelectorAll('div')].filter(d=>/^\u{1F4D6}/u.test((d.innerText||'').trim())).pop();return e?(e.innerText||'').replace(/^\u{1F4D6}\s*/u,'').trim():null;});c=await chip();
        await b.shot('486-review-'+i+'-summary');await R.startReview(b);for(let k=1;k<=n;k++){await R.goPly(b,k);words.push(await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-why-txt"]')].filter(x=>x.getBoundingClientRect().height>0).pop();return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;}));}
        await R.gradeSheet(b,false);await b.tapCt('rev-more',500);sh=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-opening"] b');return e?(e.innerText||'').trim():null;});await R.closeSheet(b);}catch(e){L.note(T+' review '+m+': '+String(e&&e.message||e).slice(0,200));}
      const end=want[n-1];L.say(words.length===n&&base(ap)===end&&(end?sum===ap&&sh===ap:sum===null&&sh===null),T+'-l '+(i===3?'a game set up after 3.Bc4, ':'')+m+' pasted into Review: the summary and the sheet '+(end?'call it "'+sum+'"':'name no opening'),{ap,sum,sh});
      const nm=words.map(w=>{const x=/^An opening move(?: \((.*?)\))?\. /.exec((w||'')+' ');return x?base(x[1]||''):null;});
      if(i<3)L.say(words.length===n&&nm.every((x,k)=>x===null||x===want[k])&&nm.filter(x=>x!==null).length>=(i===2?3:4)&&!/Italian|Stafford/.test(words.join(' ')),T+'-l and the words of its first '+n+' half-moves name it only once it is reached: '+nm.map((x,k)=>mv[k]+' '+(x===null?'(not a book move)':x||'no name')).join(', '),words);
      L.say(c===has,T+'-m '+(has?'"Train this opening" is offered':'no lesson is offered where '+(i===2?'no opening is reached':'no lesson teaches the opening'))+' ('+c+')');
      if(i===0){let at=null;try{await R.importPgn(b,pgn);await b.tapText(/^Train this opening$/);await b.settle(1200);at=await b.page.evaluate((N)=>{const t=document.body.innerText||'';return N.filter(n=>t.includes(n));},['Four Knights Game','Italian Game','Stafford Gambit','Halloween Gambit']);await b.shot('486-lesson');}catch(e){L.note(T+' lesson: '+String(e&&e.message||e).slice(0,200));}
        L.say(!!at&&at.includes('Four Knights Game')&&!at.includes('Italian Game')&&!at.includes('Stafford Gambit'),T+'-m and it opens the lesson of that name ('+(at&&at.join(', '))+')',at);await b.home();}}
    L.say(b.errs.length===0,T+'-n zero app errors in Review',b.errs.slice(0,3));await b.close();}
  // -- the Train page --
  if(on('train')){const T='kunal761: TC-PL13';const D=Date.now(),G=[0,1,2].map(i=>({src:'cc',acct:'anna',white:'Anna',black:'B'+i,wr:'win',tc:'blitz',date:D-(i+1)*86400000,pgn:'[White "Anna"]\n[Black "B'+i+'"]\n[Result "1-0"]\n\n'+LINES[i][0]+' 1-0'}));
    const b=await L.launch({geo:'kunal761',name:'g486-train',store:{ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_acctasked:{'cc:anna':1},ct_accts:['cc:anna'],ct_acctgames:{'cc:anna':G}}});await b.open();let r=null;
    try{await b.home();await b.settle(400);await b.page.locator('button',{hasText:/^\u{1F393}/u}).first().click({timeout:4000});await b.settle(800);await b.tapText(/^Train your openings$/);await b.settle(1500);
      r=await b.page.evaluate(()=>{const t=(document.body.innerText||'').replace(/\s+/g,' ');const a=t.search(/From your games/i),z=t.search(/Good openings to start with/i);return {n:(/Based on (\d+) of your games/.exec(t)||[])[1]||null,mine:a>=0?t.slice(a,z>a?z:a+300):null};});}catch(e){L.note(T+' train: '+String(e&&e.message||e).slice(0,200));}
    L.say(!!r&&r.n==='3'&&!!r.mine&&/Four Knights Game/.test(r.mine)&&/Italian Game/.test(r.mine)&&!r.mine.includes(PET)&&!/Stafford|Halloween/.test(r.mine),T+'-n the Train page, over a Petrov that became a Four Knights, a 3.Be2 game and an Italian, all with White, lists the Four Knights and the Italian: "'+(r&&r.mine&&r.mine.slice(0,160))+'"',r);
    L.say(b.errs.length===0,T+'-n zero app errors on the Train page',b.errs.slice(0,3));await b.close();}
},'486');
