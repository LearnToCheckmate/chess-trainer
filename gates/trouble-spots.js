// gates/trouble-spots.js - #557 DR12 (batch 18, B13; jobs/your-trouble-spots-are-found-in-your-own-games-2026-12-23): THE TROUBLE SPOTS OF ANY PGN FILE, BY THE APP'S OWN CODE AND
// WITHOUT A BROWSER. Report only: no gate, it asserts nothing, and it writes nothing into the repository.
//
// WHY: the test of the job is his own games (question 293: his Colle against ...g6; as Black against 3.Bb5 when White takes on c6 and then on e5; 1.d4 e5 2.dxe5), and
// his games and their figures are not in this repository and stay out of it. So whoever holds them runs this over them; the functions are read out of chess.jsx (gates/engine-extract.js), so
// what is measured is what the app runs. The note claude/agents/DR12-trouble-spots-557.md says which function gives which figure, and gives the same calls as single node lines.
//
// USAGE: node gates/trouble-spots.js <games.pgn> [--me <name>[,<name>]] [--openings] [--engine] [--practice [--only <n>] [--cards <file>]] [--reviews <file>] [--top <n>] [--games] | --wins [--reviews <file>] [--games]
//   --me      his names in the file; left out, the name that stands in most games
//   --openings  (batch 18 DR17, jobs/from-your-games-names-an-opening-however-its-moves-came-2026-12-24) the Train page's list From your games over every game of his in the file, each row beside
//             what the two other places count for it - the box on the lesson's first card (LS40) and Your trouble spots -, the weak spot the page names, and how many games have no name, now and
//             by the exact order of the moves, as the list went before. Nothing else is printed; seconds, no engine
//   --engine  reads the games as the app does (spotRead: the app's own engine, stockfish-18-lite-single, depth SPOT_DEPTH, at most SPOT_NODES), about 1 to 2 seconds a game that is
//             read whole; without it only the figures that need no engine are printed
//   --practice  (batch 18 DR13, jobs/a-trouble-spot-is-practiced-from-your-own-positions-2026-12-23) with --engine: the positions each spot is practiced from, made as the app makes them
//             (spotDeal, spotProve, spotRun: the app's own engine to depth SPOT_DEEP, two lines). For each: the games it is from and what he played there with what it cost, the right move and
//             what is as good, the moves the other side answers with the games they were played in (or that the engine chose them), the question, and the sentence at the end - what the second
//             reader reads; under them the ones that were left out, and why. About 4 seconds a position; --only <n> takes the n-th spot alone; --cards <file> writes the positions as the app keeps them,
//             {cards, none, poor} (none: no slip at that depth; poor: left for last, spotPoor)
//   --reviews <file>  the games are read from stored reviews (the shape of gates/fixtures/kunal/kunal-40-evals.json) and not by a light search. gates/fixtures/567-spot-cards.json is made with it:
//             node gates/trouble-spots.js gates/fixtures/kunal/kunal-40.pgn --engine --practice --reviews gates/fixtures/kunal/kunal-40-evals.json --cards gates/fixtures/567-spot-cards.json
//   --top     how many of the groups to print beside the spots (default 15), so that a near miss can be seen
//   --games   prints the games behind each spot, with what was read of them
//   --wins    (batch 18 DR15 and DR19, jobs/wins-that-got-away-are-counted-from-your-own-games-2026-12-24 and level-endings-are-played-again-2026-12-24) nothing of the above, but the two cards over it: the
//             games he was winning and what became of them, the same for the players he met, the ones that got away each at its slip, and his level endings with their two slips. Every game is read to
//             its end as the app reads it (wholeRead, the light search), 1 to 3 seconds a game; --reviews takes the numbers from stored reviews and asks the engine nothing; --games prints every game
//   --fast    (batch 18 DR20, jobs/the-moves-made-too-fast-are-counted-and-practiced-2026-12-24) nothing of the above, but the card Moves made too fast over it: the clock times in the moves, the move that
//             cost each lost game most and how long it took, the card's words, the positions of the practice, and with --reviews what Review says of every such move (gates/too-fast.js; 2 to 6 seconds a lost game)
//   --let     (batch 18 DR21, jobs/what-you-let-through-opens-look-twice-2026-12-24) nothing of the above, but the card What you let through over it: in how many of his games a move of his let the other side win something
//             at once, how those games ended, by what, and every such move with the answer (gates/let-through.js); from stored reviews with --reviews, else by the light search, 1 to 2 seconds a game
//   --week    (batch 18 HM25, jobs/your-week-on-one-page-2026-12-24) nothing of the above, but the page Your week over it, in its own words, for the week that begins on the Monday named (or the last one of the
//             file) and with --weeks <n> the ones before it, each with the counts it stands on (gates/week.js); TZ is the phone's clock; from stored reviews with --reviews, else 3 to 6 seconds a game
//   --map     (batch 18 DR22, jobs/your-openings-move-by-move-2026-12-24) nothing of the above, but the page Your openings, over every game of his in the file: alone, the positions most of his games came to,
//             twenty for each color (--top <n> for more), each with its games and how they ended, and a second count of the same by the app's full reader beside it; with a position, --map "1.d4 Nf6 2.Nf3 g6",
//             all the page shows there: the count box, the rows, the games that ended there, his trouble spots on the way, the lesson; for the color that has games there, or --as white|black. Seconds, no engine;
//             with --engine also how he stood after move 10 in those games (the light search, a second a game)
//   --rival   (batch 18 RV88, jobs/you-and-one-opponent-2026-12-24) nothing of the above, but the page You and one opponent, in its own words, for the person he has met most in the file; --rival <n> for the n-th. No name is
//             printed, neither his nor anybody's, unless --names asks for them; with --engine or --reviews also where those games turn (gates/one-opponent.js)
//   --again   (batch 18 DR16) after --wins: what the practice says of the first ten wins and the first ten endings, looked at deeper, for the second reader (gates/wins-again.js; a minute more)
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const E=require('./engine-extract');
const ROOT=path.join(__dirname,'..');
const src=fs.readFileSync(E.SRC_PATH,'utf8'),num=(n)=>+new RegExp('^const '+n+'=(\\d+);','m').exec(src)[1],DEPTH=num('SPOT_DEPTH'),NODES=num('SPOT_NODES'),KEEP=num('SPOT_GAMES');
const CT=(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8'),c);return c.window.CTLESSONS;})(),OPENINGS=CT.OPENINGS;   // the lessons' own names

// a PGN file as the rows of the app (myGameRows): his colour, the result from his side, the date, the moves. A game that starts from a set-up position is left out, as there
const tag=(p,k)=>{const m=new RegExp('^\\s*\\[\\s*'+k+'\\s+"([^"]*)"','mi').exec(p);return m?m[1]:'';};
function rowsOf(file,names){
  const games=fs.readFileSync(file,'utf8').replace(/\r/g,'').split(/\n(?=\s*\[Event )/).filter(s=>/\[White /.test(s));const n={};
  for(const p of games)for(const k of ['White','Black']){const w=tag(p,k).toLowerCase();if(w)n[w]=(n[w]||0)+1;}
  const me=names&&names.length?names.map(x=>x.toLowerCase()):[Object.keys(n).sort((a,b)=>n[b]-n[a])[0]];let out=0;
  const rows=[],whole={};games.forEach((p,i)=>{const w=tag(p,'White').toLowerCase(),b=tag(p,'Black').toLowerCase(),side=me.includes(w)?'w':me.includes(b)?'b':null,R=tag(p,'Result');
    if(!side||!/^(1-0|0-1|1\/2-1\/2)$/.test(R)||/\[\s*FEN\s+"/.test(p)){out++;return;}
    const day=tag(p,'UTCDate')||tag(p,'EndDate')||tag(p,'Date'),at=Date.parse(day.replace(/\./g,'-')+'T'+(tag(p,'UTCTime')||tag(p,'EndTime')||'00:00:00').slice(0,8)+'Z')||i;
    const k='k'+String(i).padStart(3,'0');whole[k]={sans:E.parsePGN(p),timed:E.awayTimed(p),pgn:p/* DR20 */};rows.push(E.gamesRow({pgn:p,date:at},k,side,R==='1/2-1/2'?'draw':((R==='1-0')===(side==='w')?'win':'loss'),OPENINGS));});
  return {rows,me,out,all:games.length,whole};}

// the app's engine in node, asked as the app asks it for a light search
function engine(){const p=cp.spawn(process.execPath,[path.join(ROOT,'stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',on=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(on)on(l);}});
  const send=(s)=>p.stdin.write(s+'\n'),until=(f)=>new Promise(r=>{on=(l)=>{if(f(l)){on=null;r();}};}),seen=new Map();
  return {n:0,async start(){send('uci');await until(l=>l==='uciok');send('setoption name Hash value 64');send('setoption name MultiPV value 1');send('isready');await until(l=>l==='readyok');},fresh(){send('ucinewgame');},
    ask(fen,deep){const k=fen.split(' ').slice(0,4).join(' ')+(deep?'|near':'')/* DR15: a number near a line, asked for again as deep as a review */;if(seen.has(k))return Promise.resolve(seen.get(k));this.n++;if(deep)this.d=(this.d||0)+1;const w=fen.split(' ')[1]==='w'?1:-1;
      return new Promise(r=>{let v=null,mt=null,pv=null/* DR21: the mate's distance and the line, as the page's asker has them */;on=(l)=>{const m=l.startsWith('info ')?/ score (cp|mate) (-?\d+)/.exec(l):null;if(m){v=w*(m[1]==='mate'?(+m[2]>0?99900:-99900):+m[2]);mt=m[1]==='mate'?w*+m[2]:null;const p=/ pv (.+)$/.exec(l);if(p)pv=p[1].split(' ').slice(0,3);}
          else if(l.startsWith('bestmove')){on=null;const b=l.split(' ')[1],o={cp:v,best:b==='(none)'?null:b,mate:mt,line:pv};seen.set(k,o);r(o);}};
        send('position fen '+fen);send('go depth '+(deep?E.SPOT_DEEP:DEPTH)+' nodes '+(deep?NODES*10:NODES));});},
    // DR13: as the app looks at a position he is asked about (sfEval1 to depth SPOT_DEEP, two lines, an empty table): {cp, best, cp2, alt}
    deep(fen){const k=fen.split(' ').slice(0,4).join(' ')+'|deep';if(seen.has(k))return Promise.resolve(seen.get(k));this.n++;const w=fen.split(' ')[1]==='w'?1:-1;send('setoption name MultiPV value 2');send('ucinewgame');
      return new Promise(r=>{const v={cp:null,cp2:null,alt:null};on=(l)=>{const m=l.startsWith('info ')?/ multipv (\d) .*?score (cp|mate) (-?\d+).* pv (\S+)/.exec(l):null;if(m){const x=w*(m[2]==='mate'?(+m[3]>0?99900:-99900):+m[3]);if(m[1]==='1')v.cp=x;else{v.cp2=x;v.alt=m[4];}}
          else if(l.startsWith('bestmove')){on=null;const b=l.split(' ')[1],o={...v,best:b==='(none)'?null:b};send('setoption name MultiPV value 1');seen.set(k,o);r(o);}};
        send('position fen '+fen);send('go depth '+E.SPOT_DEEP);});},
    raw(cmds,f){on=(l)=>{if(f(l))on=null;};cmds.forEach(send);},   // wins-again.js
    stop(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}

// DR15 and DR19: the two cards of the whole games
async function wins(T,rows,reviews,every){const W={},t=Date.now(),en=reviews?null:engine(),D=reviews?JSON.parse(fs.readFileSync(reviews,'utf8')).games:{},by=new Map(Object.values(D).map(x=>['k'+String(x.gi).padStart(3,'0'),x.entry]));if(en)await en.start();
  let half=0,of=0,most=0;for(const r of rows){const g=T.whole[r.k],e=by.get(r.k);if(reviews&&!e)continue;const t0=Date.now(),n0=en?en.n:0;if(en)en.fresh();
    const v=await E.wholeRead(g.sans,r.side,r.res,g.timed,e?async(f,i)=>({cp:e.evW[i],best:e.bU[i]||null}):(f,i,deep)=>en.ask(f,deep));if(!v){console.log('   '+r.k+': the engine gave no answer');continue;}W[r.k]=v;half+=v.n+1;of+=en?en.n-n0:0;most=Math.max(most,Date.now()-t0);}
  const c=E.awayTally(rows,W),e=E.endTally(rows,W),A=E.awayList(rows,W),N=E.endList(rows,W),day=(d)=>new Date(d).toISOString().slice(0,10),no=(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.'),p1=(x)=>(x>=0?'+':'')+x.toFixed(1),per=(o)=>o.n?(100*o.w/o.n).toFixed(1):'-';
  console.log('\nREAD: '+c.read+' of '+c.of+' games to the end'+(en?', '+of+' positions of '+half+' asked for (depth '+DEPTH+', '+NODES+' nodes at the most'+(en.d?'; '+en.d+' of them again at depth '+E.SPOT_DEEP+', near a line':'')+'), '+((Date.now()-t)/1000).toFixed(0)+' s, '+((Date.now()-t)/Math.max(1,of)).toFixed(0)+' ms a position, the longest game '+(most/1000).toFixed(1)+' s':', from stored reviews'));
  console.log('\nWINS THAT GOT AWAY (3.0 ahead for three half-moves in a row)');
  console.log('he:   '+c.n+' games: '+c.w+' won, '+c.d+' drawn, '+c.l+' lost; '+per(c)+' in 100 won; '+c.clock+' of them got away on the clock, still 2.0 or more ahead');
  console.log('they: '+c.them.n+' games: '+c.them.w+' won; '+per(c.them)+' in 100 won');
  const late=rows.filter(r=>r.res==='loss'&&W[r.k]&&W[r.k].h&&T.whole[r.k].timed);console.log('lost on time after he had been winning, whatever the end was worth: '+late.length+' ('+late.map(r=>r.k+(W[r.k].h[1]==='clock'?' clock':' '+no(W[r.k].h[2])+W[r.k].h[6]+' first')).join(', ')+')');
  console.log('THE ONES THAT GOT AWAY, newest first:');for(const x of A)console.log('   '+x.gid+' '+day(x.date)+' '+(x.side==='w'?'White':'Black')+' '+x.res+', winning by half-move '+x.from+'; '+(x.how==='slip'?'the slip '+no(x.ply)+x.played+' from '+p1(x.lead)+' to '+p1(x.after)+(x.best?' (best '+x.best+')':''):x.how==='clock'?'the clock, at '+p1(x.lead)+' on move '+no(x.ply):'it ended at '+p1(x.lead)+(x.played?', his last move '+no(x.ply)+x.played:', on his move '+no(x.ply)))+' | '+x.fen);
  console.log('\nLEVEL ENDINGS ('+E.END_SIDE+' and '+E.END_BOTH+' in pieces, under '+(E.END_LEVEL/100).toFixed(1)+' for either side)');
  console.log(e.all+' of '+e.read+' games came to an ending, '+e.n+' of them level: '+e.w+' won, '+e.d+' drawn, '+e.l+' lost');
  for(const x of N)console.log('   '+x.gid+' '+day(x.date)+' '+(x.side==='w'?'White':'Black')+' '+x.res+', it began at half-move '+x.ply+' at '+p1(x.lead)+x.slips.map(s=>'; '+no(s.ply)+s.san+' '+p1(s.lead)+' to '+p1(s.after)+(s.best?' (best '+s.best+')':'')).join('')+' | '+x.fen);
  if(every){console.log('\nEVERY GAME: key, side, result, half-moves, his wins, theirs, the ending');for(const r of rows)if(W[r.k])console.log('   '+r.k+' '+r.side+' '+r.res+' '+W[r.k].n+' | '+JSON.stringify(W[r.k].h&&W[r.k].h.slice(0,5))+' | '+JSON.stringify(W[r.k].o&&W[r.k].o.slice(0,5))+' | '+JSON.stringify(W[r.k].e&&W[r.k].e.slice(0,2)));}
  if(process.argv.includes('--again')){const z=en||engine();if(!en)await z.start();await require('./wins-again').again(E,z,A,N);if(!en)z.stop();}   // DR16 and DR19: what the practice says of them
  if(en)en.stop();}
// DR17: the list, and whether the three places agree on it
function openingsList(rows){
  const P=E.gamesPlayed(rows,OPENINGS),all=[...CT.OPENINGS,...(CT.ENDGAMES||[]),...(CT.MORE||[])],t3=(a)=>({n:a.length,w:a.filter(r=>r.res==='win').length,d:a.filter(r=>r.res==='draw').length,l:a.filter(r=>r.res==='loss').length}),same=(a,b)=>['n','w','d','l'].every(k=>a[k]===b[k]);
  // the rule before this job: the lesson whose own first moves the game made, in that very order, the one whose name starts latest
  const before=(s)=>{const q=s.slice(0,24).map(E.cleanSAN);let best=null,x=0;for(const o of OPENINGS){const at=E.OPEN_AT[o.name]||0;if(at<=x||q.length<at)continue;let m=0;while(m<at&&q[m]===E.cleanSAN(o.line[m]))m++;if(m===at){best=o.name;x=at;}}return best;};
  console.log('\nFROM YOUR GAMES, the Train page\'s list, over '+P.n+' games (the page shows the first seven rows)');let off=0;const told=new Set();
  for(const x of P.openings){const me={n:x.games,w:x.win,d:x.draw,l:x.loss},o=OPENINGS.find(q=>q.name===x.name),l=E.spotLessons(OPENINGS).find(q=>q.name===x.name),his=(o.side==='b'?'b':'w')===x.side,g=his?E.lessonGames(o,rows,OPENINGS):null,s=t3(rows.filter(r=>r.side===x.side&&E.spotOpening(r,OPENINGS)===l.fam)),bad=!same(me,s)||(his&&(me.n>=E.LESSON_FEW?!g||!same(me,g):!!g));if(bad)off++;if(g)told.add(o.name);
    console.log('  '+(x.name+' ('+(x.side==='w'?'White':'Black')+')').padEnd(42)+tell(me)+', '+Math.round(x.score*100)+'%; the lesson\'s box: '+(!his?'none, the lesson is for the other side':g?tell(g):'none under '+E.LESSON_FEW+' games')+'; Your trouble spots: '+tell(s)+(bad?'   <-- NOT THE SAME':''));}
  console.log(off?off+' ROWS DO NOT AGREE':'the three places agree on all '+P.openings.length+' rows');
  for(const o of all){const g=told.has(o.name)?null:E.lessonGames(o,rows,OPENINGS);if(g)console.log('  a box of its own, for a place inside an opening: '+o.name+': '+tell(g));}
  const F=E.spotFind(rows.slice().sort((x,y)=>y.at-x.at).slice(0,KEEP),{},OPENINGS).spots,w=E.weakSpot(P,F);console.log('the weak spot the page names: '+(w?w.name+', '+Math.round(w.score*100)+'% over '+w.games+' games ('+(F.length?'the first of '+F.length+' trouble spots, by the results alone':'no trouble spot: the lowest score over '+E.WEAK_FEW+' games or more')+')':'none: no trouble spot, and no opening with '+E.WEAK_FEW+' games'));
  console.log('games with no name: '+rows.filter(r=>!E.gameLesson(r,OPENINGS)).length+' of '+rows.length+'; by the exact order of the moves, as before DR17: '+rows.filter(r=>!before(r.sans)).length);}

// DR22: the page Your openings. One position as the page shows it, or the positions most of his games came to
async function map(rows,way,as,top,engine){const LIB=[...CT.OPENINGS,...(CT.ENDGAMES||[]),...(CT.MORE||[])],F=E.spotFind(rows.slice().sort((x,y)=>y.at-x.at).slice(0,KEEP),{},OPENINGS).spots.map(s=>E.gmapSpot(s,rows,OPENINGS)).filter(Boolean),wide=(t)=>t.length<=200;
  // the second count: every game read with the app's full reader, every position it stood in, a game once
  const full=new Map(rows.map(r=>[r.k,E.loadSANs(r.sans).positions.map(g=>E.gamesPos(g))])),again=(side,pos)=>{const R=rows.filter(r=>r.side===side&&full.get(r.k).includes(pos));return {n:R.length,w:R.filter(r=>r.res==='win').length,d:R.filter(r=>r.res==='draw').length,l:R.filter(r=>r.res==='loss').length};};
  const agree=(a,b)=>['n','w','d','l'].every(k=>a[k]===b[k]);
  if(!way.length){for(const side of ['w','b']){const M=new Map();for(const r of rows)if(r.side===side)for(const p of new Set(full.get(r.k)))M.set(p,(M.get(p)||0)+1);
      const P=[...M].filter(x=>x[1]>=E.GMAP_FEW).sort((x,y)=>y[1]-x[1]).slice(0,top);let off=0;console.log('\nAS '+E.gmapName(side).toUpperCase()+': the '+P.length+' positions most of his games came to, '+M.size+' in all');
      for(const [p] of P){const S=E.gmapSee(rows,side,p),q=again(side,p),w=E.gmapCame(E.gmapHits(rows,side,p));if(!agree(S,q))off++;console.log('  '+tell(S).padEnd(44)+(E.gmapWay(w)||'(the start)').padEnd(44)+' '+p+(agree(S,q)?'':'   <-- BY THE FULL READER '+tell(q)));}
      console.log(off?off+' COUNTS ARE NOT THE FULL READER\'S':'the full reader counts the same at all '+P.length);}return;}
  const P=E.gmapPlay(way);if(!P){console.error('--map: one of these moves is no move: '+way.join(' '));process.exit(2);}const pos=E.gamesPos(P.g),side=as||(E.gmapHits(rows,'w',pos).length>=E.gmapHits(rows,'b',pos).length?'w':'b'),S=E.gmapSee(rows,side,pos),q=again(side,pos),h=E.gmapHead(P.sans,S,side,wide),L=E.gmapLesson(S,side,pos,LIB,OPENINGS);
  console.log('\nAS '+E.gmapName(side).toUpperCase()+' '+pos+'\n'+h[0]+'\n'+h[1]+(agree(S,q)?'   (the full reader counts the same)':'   <-- BY THE FULL READER '+tell(q)));
  console.log(S.n<E.GMAP_FEW?E.gmapOnly(S.n,side)+' The page shows the games: '+S.rows.map(r=>r.k).join(', '):E.gmapAsk(side,P.g.turn,!way.length));
  for(const m of S.moves){const t=F.filter(f=>f.side===side&&f.way.has(m.pos)).map(f=>f.name);console.log('  '+E.gmapNo(way.length,m.san).padEnd(12)+E.gmapCount(m)+(t.length?'   [Trouble spot: '+t.join(', ')+']':''));}
  if(S.ended)console.log('  '+E.gmapOver(S.ended));if(S.on)console.log('  '+S.on+' of them go on past move '+E.GMAP_END/2+', where a row ends');
  const sum=S.moves.reduce((x,m)=>x+m.n,0)+(S.ended?S.ended.n:0)+S.on;console.log(sum===S.n?'  the rows add up to '+S.n:'  THE ROWS ADD UP TO '+sum+' AND NOT '+S.n);if(L)console.log('  '+E.gmapLessonTxt(L));
  if(engine&&S.n){const en=engine();await en.start();const v=[];for(const r of S.rows.slice(0,E.SPOT_READ)){en.fresh();const x=await E.spotRead(r,false,(fen)=>en.ask(fen));v.push([r.k,x&&x.a]);}const A=new Map(v),b=await en.deep(E.toFEN(P.g));console.log('  after move 10, from his side: '+v.map(x=>f2(x[1])).join(', ')+'; over 0 in '+v.filter(x=>x[1]>0).length+', half a pawn or more ahead in '+v.filter(x=>x[1]>=E.SPOT_LEVEL).length+', half a pawn or more behind in '+v.filter(x=>x[1]<=-E.SPOT_LEVEL).length+' of '+v.length);
    console.log('  "'+E.gmapStand(S,way.length,k=>A.get(k))+(b.best?' '+E.gmapLikes(way.length,E.spotSan(P.g,E.uciToMove(P.g,b.best))):'')+'"');en.stop();}}

const cleanMove=(r,i)=>E.cleanSAN(r.sans[i]||'');
const f2=(cp)=>cp===null?'-':(cp>=0?'+':'')+(cp/100).toFixed(2);
const tell=(o)=>o.n+' games, '+o.w+' won, '+o.d+' drawn, '+o.l+' lost';
(async()=>{
  const a=process.argv.slice(2),val=(k)=>{const i=a.indexOf(k);return i>=0?a[i+1]:null;},file=a.find((x,i)=>!x.startsWith('--')&&!['--me','--top','--only','--cards','--reviews','--weeks','--map','--as'].includes(a[i-1])&&!(a[i-1]==='--rival'&&/^\d+$/.test(x))&&!(a[i-1]==='--week'&&/^\d{4}-\d\d-\d\d$/.test(x)));
  if(!file){console.error('usage: node gates/trouble-spots.js <games.pgn> [--me <name>[,<name>]] [--openings] [--engine] [--practice [--only <n>] [--cards <file>]] [--reviews <file>] [--top <n>] [--games]\n   or: node gates/trouble-spots.js <games.pgn> --wins [--again] [--me <name>[,<name>]] [--reviews <file>] [--games]\n   or: node gates/trouble-spots.js <games.pgn> --fast [--me <name>[,<name>]] [--reviews <file>]\n   or: node gates/trouble-spots.js <games.pgn> --let [--me <name>[,<name>]] [--reviews <file>]\n   or: TZ=<his clock> node gates/trouble-spots.js <games.pgn> --week [<Monday, 2026-10-26>] [--weeks <n>] [--me <name>[,<name>]] [--reviews <file>]\n   or: node gates/trouble-spots.js <games.pgn> --map ["1.d4 Nf6 2.Nf3 g6"] [--as white|black] [--top <n>] [--engine] [--me <name>[,<name>]]\n   or: node gates/trouble-spots.js <games.pgn> --rival [<n>] [--names] [--engine | --reviews <file>] [--me <name>[,<name>]]');process.exit(2);}
  const T=rowsOf(file,(val('--me')||'').split(',').filter(Boolean)),rows=T.rows.slice().sort((x,y)=>y.at-x.at).slice(0,KEEP);
  console.log('trouble-spots: chess.jsx md5 '+E.SOURCE_MD5+'; '+T.all+' games in the file, '+rows.length+' of '+(a.includes('--rival')&&!a.includes('--names')?'his':T.me.join(', '))+' read'+(T.out?', '+T.out+' left out (not his, no result, or a set-up game)':''));
  if(a.includes('--openings')){openingsList(T.rows);return;}
  if(a.includes('--map')){const w=val('--map'),as=/^b/i.test(val('--as')||'')?'b':/^w/i.test(val('--as')||'')?'w':null;return map(T.rows,w&&!w.startsWith('--')?E.pgnSans(w).map(E.cleanSAN):[],as,+(val('--top')||20),a.includes('--engine')?engine:null);}

  if(a.includes('--rival'))return require('./one-opponent')(T,T.rows.slice().sort((x,y)=>y.at-x.at),val('--reviews'),engine,{n:+val('--rival')||1,names:a.includes('--names'),engine:a.includes('--engine'),openings:OPENINGS});   // RV88: every game of his in the file
  if(a.includes('--fast'))return require('./too-fast')(T,rows,val('--reviews'),engine);
  if(a.includes('--let'))return require('./let-through')(T,rows,val('--reviews'),engine);
  if(a.includes('--week'))return require('./week')(T,rows,val('--reviews'),engine,{monday:val('--week'),n:+val('--weeks')||1,openings:OPENINGS,keep:KEEP});
  if(a.includes('--wins'))return wins(T,rows,val('--reviews'),a.includes('--games'));
  console.log('\nTHE THREE FIGURES OF QUESTION 293, asked straight (no finder, no engine)');
  const ask=(q)=>E.gamesAsk(rows,q),byId=new Map(E.spotGroups(rows,OPENINGS).G.map(g=>[g.id,g])),grp=(id)=>{const g=byId.get(id);return g?tell(E.spotTally(g.rows)):'fewer than '+E.SPOT_MIN+' games';};
  const ES='b|takes|Ruy L\u00f3pez (Spanish)|c6,e5',col={side:'w',has:['Pd4','Pe3','Nf3'],reply:'g6'},eng=(op)=>({side:'b',op,reply:'dxe5'});
  console.log('1 the Colle against an early g6         gamesAsk '+JSON.stringify(col)+': '+tell(ask(col)));
  console.log('                                        the finder\'s group w|reply|Colle System|g6: '+grp('w|reply|Colle System|g6'));
  console.log('2 Black, 3.Bb5, takes c6 and then e5    the finder\'s group '+ES+': '+grp(ES));
  {const sp=rows.filter(r=>r.side==='b'&&/Spanish/.test(E.spotOpening(r,OPENINGS)||''));for(const w of [6,8,10,12,15])console.log('                                        the same two captures by White\'s move '+String(w).padStart(2)+': '+tell(E.spotTally(sp.filter(r=>{const t=[];for(let i=0;i<w*2&&i<r.sans.length;i+=2){const x=/x([a-h][1-8])/.exec(r.sans[i]);if(x)t.push(x[1]);}const c=t.indexOf('c6');return c>=0&&t.indexOf('e5',c+1)>c;}))));}
  {console.log('3 1.d4 e5 2.dxe5                        gamesAsk '+JSON.stringify(eng('Englund Gambit'))+': '+tell(ask(eng('Englund Gambit'))));
    console.log('                                        the finder\'s group b|reply|Englund Gambit|dxe5: '+grp('b|reply|Englund Gambit|dxe5'));
    console.log('                                        by the moves alone, d4 e5 dxe5: '+tell(E.spotTally(rows.filter(r=>r.side==='b'&&r.sans.slice(0,3).join(' ')==='d4 e5 dxe5'))));}

  const reads={},row=new Map(rows.map(r=>[r.k,r])),print=(F,title)=>{
    console.log('\n'+title);for(const s of ['w','b'])console.log('usual with '+(s==='w'?'White':'Black')+': '+tell(F.usual[s])+', '+F.usual[s].score.toFixed(1)+' in 100');
    F.spots.forEach((s,i)=>{const k=E.spotSlip(s.rows,reads,OPENINGS,s);console.log('SPOT '+(i+1)+': '+s.name+' ('+(s.side==='w'?'White':'Black')+'): '+tell(s)+'; '+s.under.toFixed(1)+' under his usual'+(k.read?'; after move 10 '+f2(k.a)+' and after move 20 '+f2(k.b)+' (the middle game, from his side), level or better after move 10 in '+k.ok+' of '+k.of+(k.miss?'; '+k.miss.san+' missed '+k.miss.times+' times by 0.7 or more in '+k.miss.games.length+' games, '+(k.miss.loss/100).toFixed(1)+' pawns together'+(k.miss.on?', '+k.miss.ons[k.miss.on]+' of them with '+k.miss.on:''):''):''));
      const l=E.spotLine(k);if(l)console.log('        "'+l+'"');
      if(a.includes('--games'))for(const r of s.rows){const x=reads[r.k];console.log('        '+r.k+' '+new Date(r.at).toISOString().slice(0,10)+' '+r.res+(x?' after 10 '+f2(x.a)+(x.m?', after 20 '+f2(x.b)+'; missed '+x.m.map(q=>(Math.floor(q[0]/2)+1)+'.'+q[3]+(q[4]?' ('+q[4]+')':'')+' '+(q[2]/100).toFixed(1)).join(', '):''):'')+' | '+r.sans.slice(0,16).join(' '));}});
    const top=+(val('--top')||15);console.log('the '+Math.min(top,F.groups.length)+' strongest of '+F.groups.length+' groups (* meets the rule for a spot; cost: what the order goes by):');
    for(const g of F.groups.slice(0,top))console.log('  '+(g.is?'* ':'  ')+g.cost.toFixed(0).padStart(4)+'  '+(g.side==='w'?'White':'Black')+'  '+E.spotName(g).padEnd(40)+' '+tell(g)+'; '+g.under.toFixed(1)+' under'+(g.read?'; after move 10 '+f2(g.mid)+', a pawn behind in '+g.behind+' of '+g.read:'')+'  ['+g.kind+']');};
  let F=E.spotFind(rows,reads,OPENINGS);print(F,'THE FINDER, before any game is read by the engine');
  if(a.includes('--engine')){const en=engine();await en.start();const t=Date.now();let n=0;const cards=[],none=[],poor={};
    if(val('--reviews')){const D=JSON.parse(fs.readFileSync(val('--reviews'),'utf8')).games;for(const u of Object.keys(D)){const r=row.get('k'+String(D[u].gi).padStart(3,'0')),e=D[u].entry;if(r){reads[r.k]=await E.spotRead(r,true,async(fen,j)=>({cp:e.evW[j],best:e.bU[j]||null}));n++;}}F=E.spotFind(rows,reads,OPENINGS);}
    while(F.need.length){for(const [k,whole] of F.need){en.fresh();reads[k]=await E.spotRead(row.get(k),whole,(fen)=>en.ask(fen),reads[k]);n++;}F=E.spotFind(rows,reads,OPENINGS);}
    print(F,'THE FINDER, with '+n+' readings of '+Object.keys(reads).length+' games ('+en.n+' searches to depth '+DEPTH+', '+((Date.now()-t)/1000).toFixed(0)+' s)');
    if(a.includes('--practice'))for(const [i,s] of F.spots.entries()){if(val('--only')&&+val('--only')!==i+1)continue;const D=E.spotDeal(s.rows,reads,OPENINGS,null,s),day=(k)=>new Date(row.get(k).at).toISOString().slice(0,10),no=(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.'),deep=(f)=>en.deep(f),kept={},was=new Map();
      const why=['','no rule finds a reason for its move','lost anyway: even the best move leaves him '+E.SPOT_LOST/100+' or more behind','lost anyway, and no reason for its move'];
      console.log('\nTHE PRACTICE OF SPOT '+(i+1)+', '+s.name+': '+D.length+' positions where his games slipped by 0.7 or more. The first '+E.SPOT_DEAL+' that hold at depth '+E.SPOT_DEEP+', with a reason for the move and the game not lost; the others only where there are fewer');
      const C=await E.spotEight(D,kept,async(p)=>{const v=await E.spotProve(p,s.rows,deep);if(v)was.set(p.fen,v);return v;},(v)=>E.spotRun(v,rows,deep));let n=0;
      for(const r of C){cards.push(r);const g0=E.fromFEN(E.spotFen(r.fen)),I=E.spotIdea(g0,E.uciToMove(g0,r.uci),r.last),x=E.spotPoor(r);n++;
        console.log(n+'. '+r.fen+(x?'   (used because there are fewer than '+E.SPOT_DEAL+' others: '+why[x]+')':''));for(const [k,i] of r.at){const m=E.findMoveBySAN(g0,E.cleanSAN(row.get(k).sans[i]));const z=m&&E.getStatus(E.makeMove(g0,m))!=='checkmate'?await en.deep(E.toFEN(E.makeMove(g0,m))):null;console.log('   game '+k+' of '+day(k)+': he played '+no(i)+cleanMove(row.get(k),i)+(z?', '+(Math.abs(E.spotHis(r.cps[0],s.side)-E.spotHis(z.cp,s.side))/100).toFixed(1)+' under the best':''));}
        console.log('   asked: '+E.spotAskTxt(r,I.fact)+' ['+E.spotFrom(r)+']');
        r.sol.forEach((m,k)=>console.log('   his move '+(k+1)+': '+m+' '+f2(r.cps[k])+(r.also[k].length?', '+r.also[k].join(', ')+' is as good':r.only[k]?', nothing else is as good':'')+(r.reply[k]?'; then '+r.reply[k]+(r.from[k]?', played in '+r.from[k]+' of his games: '+(()=>{let g=g0;for(let j=0;j<=k;j++){g=E.makeMove(g,E.findMoveBySAN(g,r.sol[j]));if(j<k)g=E.makeMove(g,E.findMoveBySAN(g,r.reply[j]));}return E.spotReply(rows.filter(x=>x.side===s.side),g).keys.join(', ');})():', the engine\'s'):'')));
        console.log('   the sentence ('+I.k+'): '+I.say);}
      if(!n)console.log('   none');
      for(const p of D){const k=kept[p.fen];if(k===0){none.push(p.fen);console.log('   left out: '+p.at.map(x=>x[0]+' '+no(x[1])+cleanMove(row.get(x[0]),x[1])).join(', ')+' ('+p.san+' at the light search), no slip at depth '+E.SPOT_DEEP);}
        else if(typeof k==='number'){poor[p.fen]=k;const v=was.get(p.fen);console.log('   left out: '+p.fen+', '+(v?v.san+' '+f2(v.v.cp):p.san)+': '+why[k]);}}}
    if(val('--cards'))fs.writeFileSync(val('--cards'),JSON.stringify({cards,none,poor})+'\n');en.stop();}
})();
