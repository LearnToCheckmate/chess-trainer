'use strict';
// gates/regress/616-moves-made-too-fast-are-counted-and-practiced.js - THE CLOCK IN YOUR GAMES SHOWS WHICH SLIPS TOOK SECONDS. TC-DR20a..z, US-R433.
//
// WHY [#557 DR20, batch 18 B30; jobs/the-moves-made-too-fast-are-counted-and-practiced-2026-12-24; his yes of 1:18pm ET on 24 Dec 2026 to the picture on question 318]: Chess.com writes the clock after every
// move into a game's text, and the app never read it. Now Review says when the move that cost the game took seconds, Trouble spots counts such moves over the lost games, and they are practiced slowly.
//
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a]. VISITS: made-up games of a made-up player (gates/drive/fast-games.js: seven lost, one won, one over days, one without times, one with a gap), written
//   as both sites write them; made-up clocks for the times themselves; and the forty games of the test store with the engine's recorded numbers, read a second time by this file's own reader. A second reader's
//   figures over those forty games are compared and NEVER PRINTED: his games' numbers stay out of this repository, and a gate's log is kept in it. NEVER VISITS: a real answer of Lichess (its text is written
//   here from its documentation), a game of several time controls, larger text sizes.
// THE ENGINE BRANCH: the node lines ask no engine, every number is made up or recorded. The page lines pass ct_pool 3 and open reviews from stored numbers; only the line that plays a move the card does not know
//   (TC-DR20u) asks the app's own analysis engine, once.
//
// NODE LINES. They read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed), never a copy, and what a line expects was worked out by hand:
//   TC-DR20a DENOMINATOR the made-up games play out, seven of them lost with times; the job's own numbers.
//   TC-DR20b which time controls have times: minutes, minutes with added seconds; not a game over days, one without a clock, one in parts.
//   TC-DR20c the clock after each move out of the text: Chess.com's with tenths and without, Lichess's, one over an hour, with a score beside it, side lines and marks passed over.
//   TC-DR20d the time each move took: from the start, with added seconds on both sites, across the hour; Lichess's first move took none.
//   TC-DR20e a game over days, one without times, one with a single gap - at the start, in the middle or at the end - and one read only part of the way have none.
//   TC-DR20f a move whose time cannot be known has none: the other side gave time, or a side began with half of it.
//   TC-DR20g what counts as made too fast, at each of its three lines: 15 of 100, 10 seconds, a third of the time.
//   TC-DR20h in Review: the player's own Mistake, Miss or Blunder alone; not the other side's, not an Inaccuracy, not one that cost less, nothing where nobody knows his side; and the words.
//   TC-DR20i the line under Coach's take stands where the take names that move, and not where it leads with the best moment of a game he won.
//   TC-DR20j the move that cost a lost game most, as White and as Black: by winning chances and not by pawns, none that was forced, none that was the engine's own.
//   TC-DR20k what the engine is asked: every position before a move of his, the one after it only where that move can still be the dearest, and the one that is named once more, deeper; where that finds
//            another one dearer, that one. Nothing is kept where it does not answer.
//   TC-DR20l the count and the middle values over the seven, worked out by hand; not the won game, not the three without times; what is kept goes through the store, and one that is not whole is read again.
//   TC-DR20m when the card stands and what it says, for one time control and for several, and the words for a time taken and a time left.
//   TC-DR20n the list of the practice: the newest first, each position once, only the ones made too fast, each with the right move of its own board, for both colors.
//   TC-DR20o what a tap opens: the newest; the set he is in the middle of; the ones back today, alone (DR14's rule); a game of today first where he has not begun; the next twenty; all once more.
//   TC-DR20p both requests to Lichess ask for the clock.
//   TC-DR20q over the forty games a second reading of the moves' text agrees with the app: every time taken, every line in Review and under the take, the move that cost each lost game most, and the card's words.
// PAGE LINES, in a browser over the made-up player:
//   TC-DR20r the card on Trouble spots, after his spots and before the level endings: its words, nothing cut, nothing under 12 points, every tap 44 or more; its place is kept while games are being read.
//   TC-DR20s a tap opens the games behind the number, All and Too fast, each opens its review on that move; Back leads to its summary, and from there to the list again.
//   TC-DR20t the practice: the title, "Position 1 of 6", the question's three lines in the white bubble, the board that does not move, no clock and no lock; a position with White and one with Black.
//   TC-DR20u a wrong move goes back with its reason, the right one is said to be right, and what he did is kept: the door says how far he is, a missed one comes back on its day.
//   TC-DR20v without a connection the practice opens and judges.
//   TC-DR20w Review's summary: the line stands under the two lines of the take, which stay whole, and as many rows of the grades are whole on the first screen as in the same game without times.
//   TC-DR20x the bubble of the move ends with the same words, upright and sideways; the bubble of another move says nothing of the kind.
//   TC-DR20y a game over days and one without times show no such line anywhere.
//   TC-DR20z zero app errors.
// SIZES: his phone (375x761), 320x568, 375x667, sideways (812x375 with its real insets) and an iPad upright (820x1180); s, u, v and y at his phone.
// Alone: CT_G616_ONLY=node or page; CT_G616_PARTS=r,s,t,u,v,w,x,y; CT_G616_GEOS=kunal761,se,w375h667,w812h375,w820h1180. A whole page half is longer than 140 seconds: one part at a time in the short line.
// THE PAGE HALF HAS NOT RUN YET [24 Dec 2026]: no test runs in a browser before the last job of the day is built. Its screens were looked at once, with a script of the seat's own.
// CONTROL-RECORD: 3a2f5747 2026-12-24 total=51 red=5 scope=env:CT_G616_ONLY=node how=#557 DR20 (batch 18, B22), gates/pairs/breaks/616-card-the-dearest-move-is-the-one-that-lost-most-pawns.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR20j, k
// CONTROL-RECORD: 3a2f5747 2026-12-24 total=51 red=1 scope=env:CT_G616_ONLY=node how=#557 DR20 (batch 18, B22), gates/pairs/breaks/616-card-a-forced-move-is-blamed.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR20j; the real code 51 of 51
// CONTROL-RECORD: 3a2f5747 2026-12-24 total=51 red=3 scope=env:CT_G616_ONLY=node how=#557 DR20 (batch 18, B22), gates/pairs/breaks/616-card-the-move-is-named-on-a-light-number.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR20k
// CONTROL-RECORD: 3a2f5747 2026-12-24 total=51 red=1 scope=env:CT_G616_ONLY=node how=#557 DR20 (batch 18, B22), gates/pairs/breaks/616-card-half-a-minute-is-rounded-away.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR20m
const fs=require('fs'),path=require('path');
const L=require('../lib');const E=require('../engine-extract.js');const D=require('../drive/fast-games.js');const WG=require('../drive/whole-games.js');   // WG: the player of gate 606, whose games fill the rest of the page (r, s)
console.log('616-moves-made-too-fast-are-counted-and-practiced: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ONLY=process.env.CT_G616_ONLY||'',j=(x)=>JSON.stringify(x),NB=(n)=>D.GAMES[n];
// a game of made-up moves with the clocks given, and the times the app reads in it
const TXT=(tc,moves,clocks,form)=>'[Event "x"]\n[White "A"]\n[Black "B"]\n'+(tc===null?'':'[TimeControl "'+tc+'"]\n')+'\n'+moves.map((m,i)=>(i%2?(i-1)/2+1+'... ':i/2+1+'. ')+m+(clocks[i]===null?'':form==='li'?' { [%clk '+clocks[i]+'] }':' {[%clk '+clocks[i]+']}')).join(' ')+' *';
const M4=['e4','e5','Nf3','Nc6'],M6=M4.concat(['Bb5','a6']);
const took=(t)=>t?t.took.map(x=>x===null?'?':x).join(' '):String(t);

L.run(async()=>{
 const P=await D.player(E);
 if(ONLY!=='page'){
  L.say(D.LOST.length===7&&D.LOST.every(n=>Array.isArray(P.X[D.key(n)]))&&['days','bare','gap'].every(n=>P.X[D.key(n)]===0)&&P.rows.filter(r=>r.res==='win').length===1,'TC-DR20a DENOMINATOR '+P.rows.length+' made-up games play out: '+D.LOST.length+' lost with times, three lost without, one won',{});
  L.say(E.FAST_COST===15&&E.FAST_UNDER===10&&E.FAST_PART===3&&E.FAST_MIN===5,'TC-DR20a the job\'s own numbers: '+E.FAST_COST+' of 100, under '+E.FAST_UNDER+' seconds, a part of '+E.FAST_PART+', a card from '+E.FAST_MIN+' lost games',{});

  // ── b: the time control
  {const got=['300','180+2','5400+30','30','300+0','1/259200','-','40/7200:3600','','0','?',undefined].map(E.clkCtl).map(c=>c?c.init+'+'+c.inc:'none').join(' ');
   L.say(got==='300+0 180+2 5400+30 30+0 300+0 none none none none none none none','TC-DR20b five time controls of a live game are read, and seven others are not: '+got,{});}

  // ── c: the clock out of the text
  {const A=E.clkAll(TXT('300',M4,['0:04:59.9','0:04:53','0:00:09.8','0:01:00'])),B=E.clkAll(TXT('180+2',M4,['0:03:00','0:03:00','0:02:59','0:03:01'],'li')),C=E.clkAll(TXT('5400+30',M4,['1:30:00','1:29:58.5','1:30:12','0:59:59'])),
     X=E.clkAll('[Event "x"]\n[TimeControl "300"]\n\n{[%clk 0:09:09]} 1. e4 $1 { [%eval 0.3] [%clk 0:04:59] } (1. d4 {[%clk 0:01:00]} d5 (1... Nf6 {[%clk 0:02:00]})) 1... e5 {good; [%clk 0:04:58]} 2. Nf3 ; [%clk 0:00:01]\n Nc6 {[%clk 0:04:50]} 1-0');
   L.say(j(A)==='[299.9,293,9.8,60]'&&j(B)==='[180,180,179,181]'&&j(C)==='[5400,5398.5,5412,3599]','TC-DR20c the clocks are read with tenths and without, as both sites write them, and over an hour: '+[A,B,C].map(j).join(' '),{});
   L.say(j(X)==='[299,298,null,290]','TC-DR20c a score beside the clock is no matter, a side line\'s clock is nobody\'s, a comment before the first move and one to the end of its line give none: '+j(X),{});}

  // ── d: the time a move took
  {const cc=E.clkTimes(TXT('300',M4,['0:04:59.9','0:04:53','0:04:50.5','0:04:52.9']),4),add=E.clkTimes(TXT('180+2',M4,['0:03:01.9','0:02:55','0:02:53.9','0:02:56.4']),4),li=E.clkTimes(TXT('180+2',M4,['0:03:00','0:03:00','0:02:55','0:03:01'],'li'),4),
     hr=E.clkTimes(TXT('5400+30',M6,['1:30:28','1:29:00','1:00:05','1:29:20','0:59:50','1:29:49.5']),6);
   L.say(took(cc)==='0.1 7 9.4 0.1'&&j(cc.left)==='[300,300,299.9,293]','TC-DR20d of five minutes: '+took(cc)+' seconds, from a clock of '+cc.left.join(', '),{});
   L.say(took(add)==='0.1 7 10 0.6','TC-DR20d with two seconds added at Chess.com, from the first move on: '+took(add),{});
   L.say(took(li)==='0 0 7 1','TC-DR20d at Lichess the first move of each side runs no clock and adds nothing, the later ones do: '+took(li),{});
   L.say(took(hr)==='2 90 1853 10 45 0.5','TC-DR20d an hour and a half with half a minute added, across the hour: '+took(hr),{});}

  // ── e: no times
  {const C=['0:04:59.9','0:04:53','0:04:50.5','0:04:52.9'],gap=(i)=>C.map((x,k)=>k===i?null:x),no=[TXT('1/259200',M4,C),TXT('-',M4,C),TXT(null,M4,C),TXT('300',M4,[null,null,null,null]),TXT('300',M4,gap(0)),TXT('300',M4,gap(2)),TXT('300',M4,gap(3)),D.pgn('days'),D.pgn('bare'),D.pgn('gap')];
   const n=(p)=>E.parsePGN(p).length;L.say(no.every(p=>n(p)>3&&E.clkTimes(p,n(p))===null)&&!!E.clkTimes(TXT('300',M4,C),4),'TC-DR20e ten games have none: over days, without a clock, without a time control, without a single time, and with one move that has none - the first, the third, the last; the same game whole has them',no.map(p=>!!E.clkTimes(p,n(p))));
   L.say(E.clkTimes(TXT('300',M4,C),3)===null&&E.clkTimes(TXT('300',M4,C),5)===null&&E.clkTimes('',0)===null&&E.clkTimes(null,2)===null,'TC-DR20e nor has a game that was read only part of the way, and an empty text is no trouble',{});}

  // ── f: a move whose time cannot be known
  {const g=E.clkTimes(TXT('300+0',M6,['0:05:00','0:05:00','0:04:50','0:04:55','0:05:00','0:04:50'],'li'),6),h=E.clkTimes(TXT('180+2',M6,['0:01:30','0:03:00','0:01:20','0:02:50','0:01:10','0:02:40'],'li'),6),r=E.clkTimes(TXT('300+0',M4,['0:05:00','0:05:00','0:04:50','0:05:01'],'li'),4);
   L.say(took(g)==='0 0 10 5 ? 5','TC-DR20f the other side gave fifteen seconds, so the clock went up: that move has no time, the ones around it have ('+took(g)+')',{});
   L.say(took(h)==='? 0 ? 12 ? 12','TC-DR20f a side that began with half the time has none, the other side has ('+took(h)+')',{});L.say(took(r)==='0 0 10 0','TC-DR20f whole seconds may round to one more than there were: that is no time at all, and no unknown one ('+took(r)+')',{});}

  // ── g: the three lines of the rule
  {const T=(t,a)=>({init:300,inc:0,took:[t],left:[a+t],after:[a]}),A=[[15,9.9,100],[14.9,1,200],[80,10,200],[80,9.9,99.9],[80,0,300],[15,0,100]].map(([c,t,a])=>E.fastIs(T(t,a),0,c)?1:0);
   L.say(A.join('')==='100011'&&!E.fastIs(null,0,50)&&!E.fastIs({init:300,took:[null],after:[200]},0,50),'TC-DR20g 15 of 100 counts and 14.9 does not, 9.9 seconds and not 10, 100 of 300 seconds left and not 99.9; a game or a move without a time never',{A});}

  // ── h: in Review, on the made-up lost game (5...Bxd1 in 3.2 seconds at 4:12.6), graded by the app's own reader from the made-up numbers
  const rev=(n,o)=>{const {R}=D.answers(E,n),v=D.review(E,n).entry,X=E.revPairs(R,v,null),A=R.plies.map((_,i)=>E.revGradePly(R,X,i,true,null));return {pgn:D.pgn(n),plies:R.plies,positions:R.positions,analysis:A,headers:{Result:D.result(n)},summary:{userColor:NB(n).side,book:0},...(o||{})};};
  {const rv=rev('legal'),lab=(i)=>E.effLabel(rv.analysis[i].cls,i,0),f=rv.plies.map((_,i)=>E.fastOf(rv,i));
   L.say(/^(Mistake|Blunder|Miss)$/.test(lab(9))&&!!f[9]&&f.filter(Boolean).length===1&&E.fastTxt(f[9])===D.WANT.line.legal,'TC-DR20h one move of the thirteen is made too fast, his '+lab(9)+' 5...Bxd1: "'+E.fastTxt(f[9])+'"',{f});
   const other=E.fastOf({...rv,summary:{userColor:'w',book:0}},9),none=E.fastOf({...rv,summary:{userColor:null,book:0}},9),soft={...rv,analysis:rv.analysis.map((a,i)=>i===9?{...a,cls:{label:'Inaccuracy'},wdrop:16}:a)},less={...rv,analysis:rv.analysis.map((a,i)=>i===9?{...a,cls:{label:'Mistake'},wdrop:14.9}:a)};
   L.say(other===null&&none===null&&E.fastOf(soft,9)===null&&E.fastOf(less,9)===null&&E.fastOf({...rv,pgn:D.pgn('bare')},9)===null&&E.fastOf({...rv,pgn:D.pgn('days')},9)===null&&E.fastOf(rv,99)===null,'TC-DR20h not where it is the other side\'s, not where nobody knows his side, not an Inaccuracy, not one that cost 14.9, not in a game without times or over days',{});
   const W=[[0.4,300],[0.6,59.6],[1.4,3600],[4.4,131.7],[9.7,4325],[9.96,60],[12.5,5]].map(([t,l])=>E.fastTxt({took:t,left:l})).join('|');
   L.say(W==='You took under a second, with 5:00 left.|You took 1 second, with 1:00 left.|You took 1 second, with 1:00:00 left.|You took 4 seconds, with 2:12 left.|You took 9 seconds, with 1:12:05 left.|You took 9 seconds, with 1:00 left.|You took 13 seconds, with 0:05 left.'&&E.fastTxt(null)==='','TC-DR20h the words: '+W,{});}

  // ── i: under Coach's take
  {const lost=rev('legal'),won=rev('won'),pl=E.takeParts(lost,''),pw=E.takeParts(won,''),fw=won.plies.map((_,i)=>E.fastOf(won,i));
   L.say(/^5\.\.\.Bxd1 /.test(pl[0])&&E.fastTxt(E.takeFast(lost,pl))===D.WANT.line.legal,'TC-DR20i the take of the lost game names the move, and the line says how long it took: "'+pl[0]+'" "'+E.fastTxt(E.takeFast(lost,pl))+'"',{pl});
   L.say(!!fw[12]&&E.fastTxt(fw[12])===D.WANT.line.won&&!/7\.h3/.test(pw[0])&&E.takeFast(won,pw)===null,'TC-DR20i the game he won leads with "'+pw[0]+'", so no such line stands there, though 7.h3 was made too fast and its own bubble says so ("'+E.fastTxt(fw[12])+'")',{pw});
   L.say(E.fastTxt(E.takeFast(won,['You won, but 7.h3 gave part of your lead back.']))===D.WANT.line.won&&E.takeFast(lost,['No mistakes or blunders on your side.'])===null&&E.takeFast(lost,[])===null&&E.takeFast({...lost,summary:{userColor:null,book:0}},pl)===null,'TC-DR20i a take that names it all the same has the line; one that names no move, or whose player nobody knows, has not',{});}

  // ── j and k: the move that cost the game most
  const read=async(n,o)=>{o=o||{};const {R}=D.answers(E,n),cp=o.cp?(()=>{const a=[];let v=0;for(let i=0;i<=R.plies.length;i++){if(o.cp[i]!==undefined)v=o.cp[i];a.push(v);}return a;})():D.evals(n),asked=[],dug=[],T=o.T||E.clkTimes(D.pgn(n),R.plies.length),side=o.side||NB(n).side;
    const v=await E.fastRead(R,side,T,async(f,i,deep)=>{(deep?dug:asked).push(i);if(o.stop!==undefined&&asked.length+dug.length>o.stop)return null;const x=deep&&o.deep&&o.deep[i]!==undefined?o.deep[i]:cp[i];return {cp:x,best:o.best&&o.best[i]!==undefined?o.best[i]:i<R.plies.length&&o.own&&o.own.includes(i)?E._mvUci(R.plies[i].move):'a1a1'};});return {v,asked,dug,R};};
  {const w=await read('englund'),b=await read('legal'),near=(x,y)=>Math.abs(x-y)<0.06;
   L.say(!!w.v&&w.v[0]===10&&w.v[7]==='Bc3'&&near(w.v[1],56.4)&&w.v[2]===5.1&&w.v[3]===230&&w.v[4]===224.9&&!!b.v&&b.v[0]===9&&b.v[7]==='Bxd1'&&near(b.v[1],34.8)&&b.v[2]===3.2&&b.v[3]===252.6&&b.v[8].split(' ')[1]==='b','TC-DR20j with White 6.Bc3 (56.4 of 100, by hand) and with Black 5...Bxd1 (34.8), each with its time, the clock and its board',{w:w.v,b:b.v});
   // ten pawns ahead to five cost 11 of 100, one pawn ahead to one behind 18: the smaller number of pawns is the dearer move
   const c=await read('caro',{cp:{0:0,3:-1000,4:-500,6:-100,8:100,10:900}}),q=await read('caro',{cp:{0:0,3:-1000,4:-500,7:-100,8:100,9:100,10:120}});
   L.say(!!c.v&&c.v[0]===9&&!!q.v&&q.v[0]===7,'TC-DR20j by winning chances: from one pawn ahead to one behind (4...Nd7, 18.2) costs more than from ten ahead to five (2...d5, 11.3)',{c:c.v&&c.v.slice(0,2),q:q.v&&q.v.slice(0,2)});
   // the king in check with one legal answer, 6...Ke7: it moves the number and costs nothing
   const f=await read('legal',{cp:{0:0,10:120,12:99900}}),own=await read('legal',{cp:{0:170,10:99900},own:[9]}),nil=await read('legal',{cp:{0:0}});
   L.say(E.getLegal(f.R.positions[11]).length===1&&!!f.v&&f.v[0]===9&&own.v===0&&nil.v===0,'TC-DR20j a move that was forced costs nothing (6...Ke7, the only one there was), nor does the engine\'s own; and where nothing cost anything there is no such move',{f:f.v&&f.v[0],own:own.v,nil:nil.v});}
  {const w=await read('englund'),mine=[0,2,4,6,8,10,12,14],after=w.asked.filter(i=>i%2===1);
   L.say(mine.every(i=>w.asked.includes(i))&&new Set(w.asked).size===w.asked.length&&after.includes(11)&&after.every(i=>i<=11)&&w.dug.join()==='10,11','TC-DR20k the engine is asked for the '+mine.length+' positions before his moves, each once, for the one after a move only while it can be the dearest ('+after.join(', ')+': after 6.Bc3 he had less left than it cost), and for the two of the named move once more, deeper ('+w.dug.join(', ')+')',w);
   const d=await read('englund',{cp:{0:30,5:-60,9:150,11:-700,15:-99900},deep:{10:150,11:140}}),s=[0,3,7,9].map(()=>0);for(let k=0;k<4;k++)s[k]=(await read('englund',{stop:[0,3,7,9][k]})).v;
   L.say(!!d.v&&d.v[0]===4&&d.dug.includes(10)&&d.dug.includes(4),'TC-DR20k where the deeper look says it cost next to nothing, the next dearest is taken and looked at in its turn (half-move '+(d.v&&d.v[0])+')',{v:d.v,dug:d.dug});
   L.say(s.every(x=>x===null),'TC-DR20k where the engine does not answer, at once or half way, nothing is kept: '+j(s),{});
   const T=E.clkTimes(D.pgn('legal'),13),t0=await read('legal',{T:{...T,took:T.took.map((x,i)=>i===9?null:x)}});L.say(t0.v===0,'TC-DR20k a game whose dearest move has no time is read and counts for nothing',{v:t0.v});}

  // ── l: the count
  let ask0=0;const X=P.X,T=E.fastTally(P.rows,X,()=>{ask0++;return true;}),W=D.WANT,some=(ks)=>Object.fromEntries(ks.map(n=>[D.key(n),X[D.key(n)]]));
  {L.say(ask0===0&&T.of===W.of&&T.read===W.of&&T.took===W.took&&T.left===W.left&&T.fast===W.fast&&j(T.each)==='[300,0]','TC-DR20l seven lost games, '+T.took+' seconds and '+T.left+' seconds left in the middle, six of the seven made too fast, all of five minutes; of the games that are read, and of the one he won, nobody asks whether they have times ('+ask0+'): '+j(T),{want:W});
   const before=Object.fromEntries(D.LOST.map(n=>[n,X[D.key(n)][3]]));L.say(j(before)===j(W.before),'TC-DR20l the clock before each of the seven moves, by hand',{before});
   const half=E.fastTally(P.rows,some(['legal','englund','fool','petroff']),(r)=>r.k===D.key('caro')||r.k===D.key('won'));L.say(half.of===5&&half.read===4&&Math.abs(half.took-4.15)<0.01&&Math.abs(half.left-250.3)<0.01,'TC-DR20l with four read and one more that can have times, four of five; the middle of an even number is between the two ('+half.took+' and '+half.left+'); a won game is never asked about',half);
   const back=JSON.parse(j(X)),bad=[[1,2,3],X[D.key('legal')].slice(0,11),X[D.key('legal')].map((x,i)=>i===2?null:x),X[D.key('legal')].map((x,i)=>i===8?7:x),1,'x',null,{}];
   L.say(Object.values(back).every(x=>E.fastKeep(x)===x)&&bad.every(x=>E.fastKeep(x)===E.SK_BAD),'TC-DR20l what is kept of a game comes back out of the store as it was; eight that are not whole do not',{});}

  // ── m: the card
  {const c=(of,n)=>E.fastCard({of,read:n});L.say([c(4,4),c(5,4),c(5,5),c(7,0),c(40,6),E.fastCard(null)].join()===',reading,on,reading,on,','TC-DR20m no card under five lost games with times; from five on its place is kept, and it stands once five are read',{});
   const n=(read,each)=>E.fastCount({read,each}),S=[n(7,[300,0]),n(6,[60,0]),n(5,[900,0]),n(9,[180,2]),n(9,null),n(12,[90,0])].join('|');
   L.say(E.fastCount(T)===W.count&&E.fastSay(T)===W.say&&S==='7 lost games of five minutes|6 lost games of one minute|5 lost games of 15 minutes|9 lost games|9 lost games|12 lost games','TC-DR20m it says "'+E.fastCount(T)+'" and "'+E.fastSay(T)+'"; of several time controls, and with added seconds, only how many: '+S,{});
   const a=[0.3,1,2.4,3.4,3.5,4.4,5.5,7.4,7.5,12,13,44,58,130].map(E.fastAbout).join('|'),l=[3,14,65,89,90,105,150,244,285,599,640].map(E.fastLeft).join('|');
   L.say(a==='half a second|a second|2 seconds|3 seconds|5 seconds|5 seconds|5 seconds|5 seconds|10 seconds|10 seconds|15 seconds|45 seconds|a minute|2 minutes','TC-DR20m about so long, to the nearest five seconds: '+a,{});
   L.say(l==='3 seconds|10 seconds|70 seconds|90 seconds|a minute and a half|2 minutes|2 and a half minutes|4 minutes|5 minutes|10 minutes|11 minutes','TC-DR20m and so much left, to the nearest half minute: '+l,{});}

  // ── n: the positions of the practice
  {const A=E.fastList(P.rows,X),names=A.map(e=>D.LOST.find(n=>D.key(n)===e.gid)),cards=A.map(E.fastPut);
   L.say(names.join()==='legal,englund,scholar,fool,caro,shilling','TC-DR20n six positions, the newest game first, the slow one left out: '+names.join(', '),{});
   L.say(cards.every((c,i)=>{const n=names[i],g=E.fromFEN(E.spotFen(c.fen));return c.sol[0]===W.right[n]&&g.turn===NB(n).side&&E._mvUci(E.findMoveBySAN(g,c.sol[0]))===NB(n).best&&E.spotWalk(c)&&c.only[0]===false&&c.reply.length===0;})&&new Set(A.map(e=>e.side)).size===2,'TC-DR20n each has the right move of its own board, he to move, three with White and three with Black: '+cards.map(c=>c.sol[0]).join(', '),cards.map(c=>c.sol[0]));
   const twice=E.fastList(P.rows.concat([{k:'again',side:'b',res:'loss',at:D.date('legal')+1}]),{...X,again:X[D.key('legal')]});L.say(twice.length===6&&twice[0].gid==='again','TC-DR20n a position two games came to is there once, from the newer one',{});
   const q=E.fastAsk(3.2,false),lo=E.fastAsk(0.4,true);L.say(j(q.lines)==='["In your game you took 3 seconds here and lost.","Take your time. What is best?","Look at every check and capture first."]'&&q.text===q.lines.join(' ')&&lo.text===lo.lines.filter(Boolean).join(' ')&&/under a second/.test(lo.text)&&/Take your time\. What is best\?/.test(lo.text),'TC-DR20n the question: "'+q.text+'"; on a short phone "'+lo.text+'"',{});
   L.say(E.fastPicks(T).map(x=>x.slice(1).join(' ')).join()==='All 7,Too fast 6'&&E.fastGame(X[D.key('legal')]).say==='5...Bxd1 took 3 seconds, with 4:13 left.'&&E.fastGame(X[D.key('legal')]).at===10,'TC-DR20n the list behind the number has All and Too fast, and says of a game "'+E.fastGame(X[D.key('legal')]).say+'", which opens on half-move '+E.fastGame(X[D.key('legal')]).at,{});}

  // ── o: what a tap opens
  {const T0=new Date(2026,11,20,12).getTime(),DAY=864e5,mk=(n,from)=>Array.from({length:n},(_,i)=>({fen:'p'+((from||0)+i)})),d=(l,S,w,now)=>{const x=E.fastDeal(l,S,w,now||T0);return x.k+' '+x.cards.map(c=>c.fen).join('')+' '+x.at+' '+x.done.map(y=>y?1:0).join('');},ok=(t)=>({t,ok:1}),miss=(f,t)=>E.spotMark(undefined,f,t,true);
   const A=mk(3),S={made:T0-1000,cards:['p0','p1','p2']};
   L.say(d(A,null,null)==='new p0p1p2 0 000'&&d(A,S,{p0:ok(T0)})==='on p0p1p2 1 100'&&d(A,S,{p0:ok(T0),p2:ok(T0)})==='on p0p1p2 1 101'&&d(A,S,{p0:ok(T0),p1:ok(T0),p2:ok(T0)})==='again p0p1p2 0 000'&&d([],null,null)==='again  0 ','TC-DR20o the first time from the newest; under way at the first one he has not done; with all done all of them once more; and none where there is none',{});
   L.say(d(mk(1,9).concat(A),S,{})==='new p9p0p1p2 0 0000'&&d(mk(1,9).concat(A),S,{p0:ok(T0)})==='on p0p1p2 1 100','TC-DR20o a game of today stands first where he has not begun, and does not break into a practice he is in the middle of',{});
   const B=mk(45),b1=E.fastDeal(B,null,{},T0),w1=Object.fromEntries(b1.cards.map(c=>[c.fen,ok(T0+5)])),b2=E.fastDeal(B,{made:T0,cards:b1.cards.map(c=>c.fen)},w1,T0+9);
   L.say(b1.cards.length===E.FAST_SET&&b1.deal===true&&b2.k==='new'&&b2.cards.length===E.FAST_SET&&b2.cards[0].fen==='p'+E.FAST_SET,'TC-DR20o of 45 the newest '+E.FAST_SET+', and when those are done the next '+E.FAST_SET+', each once',{});
   const m=miss('p1',T0+5),due=m.again.due-m.again.day,w={p0:ok(T0+5),p1:m,p2:ok(T0+5)};
   L.say(due>=3&&due<=7&&d(A,{made:T0,cards:['p0','p1','p2']},w,T0+due*DAY)==='due p1 0 0'&&d(A,{made:T0,cards:['p0','p1','p2']},w,T0+(due-1)*DAY)==='again p0p2 0 00'&&d(mk(4),{made:T0,cards:['p0','p1','p2']},w,T0+DAY)==='new p3 0 0','TC-DR20o one he missed comes back alone on its day, '+due+' days later, and before it neither with the others nor with new ones',{});
   const say=(k,n,x)=>E.fastDoor({k,cards:mk(n),done:mk(n).map((_,i)=>i<x)});L.say([say('new',6,0),say('on',6,2),say('due',1,0),say('due',3,0),say('again',6,0),say('again',1,0)].join('|')==='|2 of 6 done|1 is back today|3 are back today|All done|It is done','TC-DR20o the small words of the button: none at first, "2 of 6 done", "1 is back today", "All done"',{});}

  // ── p: Lichess
  {const s=fs.readFileSync(E.SRC_PATH,'utf8'),U=s.match(/lichess\.org\/api\/games\/user\/[^`]*/g)||[];L.say(U.length===2&&U.every(u=>/[?&]pgnInJson=true\b/.test(u)&&/[?&]clocks=true\b/.test(u)&&!/clocks=false/.test(u)),'TC-DR20p both requests to Lichess for his games, the newest and the older ones, ask for the clocks',U);}

  // ── q: the second reading, over the forty games of the test store. Nothing of theirs is printed: what differs is counted, never shown
  {const HG=require('../drive/his-games.js'),sec=(s)=>s.split(':').reduce((a,x)=>a*60+ +x,0),chance=(cp)=>100/(1+Math.exp(-0.00368208*cp)),ids=HG.ids(),lost=[],each=new Set();let times=0,bad=0,lines=0,wrong=0,takes=0,missed=0;
   for(const id of ids){const p=HG.pgn(id),tc=+((/\[TimeControl "(\d+)"\]/.exec(p)||[])[1]||0),C=[...p.matchAll(/(?:^|\s)\d+\.+ (\S+) \{\[%clk ([\d:.]+)\]\}/g)].map(m=>sec(m[2])),rv=HG.review(E,id),t=E.clkTimes(p,rv.plies.length),side=HG.side(id),was=(i)=>i<2?tc:C[i-2],r1=(x)=>Math.round(x*10)/10;
     if(!tc){if(t!==null)bad++;continue;}if(!t||C.length!==rv.plies.length){bad++;continue;}times++;C.forEach((c,i)=>{if(Math.abs(t.took[i]-r1(was(i)-c))>1e-6||t.left[i]!==was(i))bad++;});
     // Review: his moves graded Mistake, Miss or Blunder, by their recorded numbers
     rv.plies.forEach((x,i)=>{const his=rv.positions[i].turn===side,d=his?chance((side==='w'?1:-1)*rv.rec.cp[i])-chance((side==='w'?1:-1)*rv.rec.cp[i+1]):0,g=HG.label(E,rv,i),want=his&&/^(Mistake|Miss|Blunder)$/.test(g||'')&&d>=15&&r1(was(i)-C[i])<10&&C[i]*3>=tc,f=E.fastOf(rv,i);if(want)lines++;if(want!==!!f)wrong++;else if(f){const s=Math.round(was(i)),n=Math.min(9,Math.round(r1(was(i)-C[i])));if(E.fastTxt(f)!=='You took '+(n<1?'under a second':n===1?'1 second':n+' seconds')+', with '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' left.')wrong++;}});
     const pa=E.takeParts(rv,''),tf=E.takeFast(rv,pa),named=rv.plies.findIndex((x,i)=>rv.positions[i].turn===side&&/^(Inaccuracy|Mistake|Miss|Blunder)$/.test(HG.label(E,rv,i)||'')&&(' '+pa[0]).includes(' '+HG.name(E,rv,i)+' '));if(tf)takes++;if(!!tf!==(named>=0&&!!E.fastOf(rv,named)))missed++;
     const res=HG.result(id);if(res!=='1/2-1/2'&&(res==='1-0')!==(side==='w')){let top=-1,m=0;rv.plies.forEach((x,i)=>{if(rv.positions[i].turn!==side||rv.analysis[i].cls.label==='Best'||rv.analysis[i].cls.label==='Great'||E.getLegal(rv.positions[i]).length<2)return;const z=(side==='w'?1:-1),d=chance(z*rv.rec.cp[i])-chance(z*rv.rec.cp[i+1]);if(d>m){m=d;top=i;}});
       const e=rv.rec.cp,y=await E.fastRead({plies:rv.plies,positions:rv.positions},side,t,async(f,i)=>({cp:e[i],best:rv.analysis[i]&&!rv.analysis[i].bestMove?E._mvUci(rv.plies[i].move):rv.analysis[i]?E._mvUci(rv.analysis[i].bestMove):null}));lost.push([r1(was(top)-C[top]),was(top),y]);each.add(tc);if(!y||y[0]!==top)missed++;}}
   L.say(times>30&&bad===0,'TC-DR20q every time taken and every clock before a move, in all the games that have them, is what this file reads out of the moves\' text ('+(bad?bad+' differ':'none differs')+')',{bad});
   L.say(lines>30&&wrong===0,'TC-DR20q every move of his that is a Mistake, Miss or Blunder made too fast by this file\'s own count says so in Review, in the same words, and no other does ('+(wrong?wrong+' differ':'none differs')+')',{wrong});
   L.say(takes>5&&missed===0,'TC-DR20q the line stands under the take in just the games whose take names such a move, and the move that cost each lost game most is the same one ('+(missed?missed+' differ':'none differs')+')',{missed});
   const mid=(a)=>{const s=a.slice().sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;},rows=lost.map((x,i)=>({k:'g'+i,res:'loss',side:'w',at:i})),t=E.fastTally(rows,Object.fromEntries(lost.map((x,i)=>['g'+i,x[2]])),()=>false);
   const a=mid(lost.map(x=>x[0])),l=mid(lost.map(x=>x[1])),m=[...each][0]/60,half=Math.round(l/30)/2,say='The move that cost the game took about '+Math.round(a/5)*5+' seconds, with '+(half%1?Math.floor(half)+' and a half':half)+' minutes left.';   // the words the job asks for, with this file's own two middle values in them
   L.say(lost.length>=E.FAST_MIN&&each.size===1&&t.took===a&&t.left===l&&E.fastCount(t)===lost.length+' lost games of '+['','one','two','three','four','five'][m]+' minutes'&&E.fastSay(t)===say,'TC-DR20q the card says of them how many they are and the two middle values, as this file counts them',{});}
 }
 // ═══ THE PAGE, in the app
 if(ONLY!=='node'){const PARTS=(process.env.CT_G616_PARTS||'r,s').split(','),PART=(x)=>PARTS.includes(x),SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w375h667:{geo:'w375h667'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w820h1180:{geo:'w820h1180'}},GEOS=(process.env.CT_G616_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]);let b;
  // ── r, s (B22): THE CARD, with the wins that got away over his spots and the level endings under them, so that its place is read on a full page. Both players are sam_rivers; WG's games have no times
  const Q=await WG.player(E),fits=(f)=>!f.small.length&&!f.cut.length&&!f.taps.length,both=(o)=>{const a=P.store(),c=Q.store(),A={...a.ct_acctgames};A['cc:'+D.ME]=A['cc:'+D.ME].concat(c.ct_acctgames['cc:'+D.ME]);
    return {...a,ct_acctgames:A,ct_spots:{v:1,o:1,g:{...c.ct_spots.g,...Object.fromEntries(P.rows.map(r=>[r.k,{a:0,b:0,m:[]}]))},w:{...c.ct_spots.w,...P.W},t:{...P.X},...(o||{})}};};
  const launch=async(store,nm,g,init)=>{b=await L.launch(L.geoOpts(Object.assign({},SIZES[g||'kunal761'],{name:'g616-'+nm+'-'+(g||'kunal761'),store})));await b.page.addInitScript(()=>{const W=window.Worker;window.__go=[];window.Worker=function(u,x){const w=new W(u,x),id=(window.__wn=(window.__wn||0)+1),post=w.postMessage.bind(w);w.postMessage=(m,t)=>{if(/^go\b/.test(String(m)))window.__go.push(id);return t?post(m,t):post(m);};return w;};window.Worker.prototype=W.prototype;});if(init)await b.page.addInitScript(init);await b.open();await b.tile('Review');await b.settle(500);
    await b.page.evaluate(()=>window.__ctSpots());await b.page.locator('[data-ct="spots-of"]').waitFor({state:'visible',timeout:30000});await b.settle(500);},done=async(nm)=>{L.say(b.errs.length===0,'TC-DR20z '+nm+': zero app errors',b.errs.slice(0,3));await b.close();b=null;};
  const toFast=()=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="spots"]'),c=document.querySelector('[data-ct="fast"]');if(!s||!c)return null;s.scrollTop+=c.getBoundingClientRect().top-Math.max(60,(innerHeight-c.getBoundingClientRect().height)/2-20);return true;});
  try{
   if(PART('r'))for(const g of GEOS){await launch(both(),'card',g);const o=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="away"],[data-ct="spot"],[data-ct="fast"],[data-ct="ends"]')].map(e=>e.getAttribute('data-ct')));await toFast();await b.settle(300);const m=await b.page.evaluate(WG.READ,['[data-ct="fast"]','fast']),z=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="tabbar"]'),q=t&&t.getBoundingClientRect(),p=document.querySelector('[data-ct="fast-practice"]');return {top:q&&!t.getAttribute('data-side')?q.top:innerHeight,door:p?p.textContent.replace(/\s+/g,' ').trim():null,go:window.__go.length};});await b.shot('557-dr20-card-'+g);
    L.say(o[0]==='away'&&o[o.length-1]==='ends'&&o[o.length-2]==='fast'&&o.includes('spot'),'TC-DR20r '+g+' the card stands after his spots and before the level endings: '+o.join(', '),{o});
    L.say(!!m&&m.state==='on'&&m.name==='Moves made too fast'&&m.n===D.WANT.count&&m.line===D.WANT.say&&z.door==='Practice them slowly','TC-DR20r '+g+' it says "'+(m&&[m.name,m.n,m.line,z.door].join('" "'))+'", worked out by hand from the seven games',{side:m&&m.side});
    const f=m?WG.fit(m):null;L.say(!!m&&m.words.length>=4&&fits(f)&&m.box.l>=-0.5&&m.box.r<=m.vw+0.5&&m.box.b<=z.top+0.5,'TC-DR20r '+g+' nothing in it is cut or under 12 points, its two taps are 44 or more, and it stands whole over the tab bar ('+(m?m.words.length+' pieces of text, '+m.taps.length+' buttons':'')+')',f);
    L.say(z.go===0,'TC-DR20r '+g+' every game was read before, so this visit asks no engine for anything ('+z.go+' searches)',{});await done('card '+g);}
   // its place is kept while games are read: four of the seven are kept, one has not been read at all, two only to their end (an earlier visit that was cut short)
   if(PART('r')){const X={...P.X},w={...Q.store().ct_spots.w,...P.W},cut=['caro','shilling','petroff'].map(D.key);for(const k of cut)delete X[k];delete w[cut[0]];
    await launch(both({t:X,w}),'place','kunal761',()=>{window.__at=[];const f=()=>{const a=document.querySelector('[data-ct="fast"]'),s=document.querySelector('[data-ct="ends"]');if(a&&s){const k=[a.getAttribute('data-state'),(a.querySelector('[data-ct="fast-side"]')||{}).textContent||'',Math.round(a.getBoundingClientRect().height),Math.round(s.getBoundingClientRect().top)].join('|'),L=window.__at;if(L[L.length-1]!==k)L.push(k);}requestAnimationFrame(f);};requestAnimationFrame(f);});
    await b.page.waitForFunction(()=>{const a=document.querySelector('[data-ct="fast"]');return !!a&&a.getAttribute('data-state')==='on'&&!a.querySelector('[data-ct="fast-side"]');},null,{timeout:60000}).catch(()=>{});await b.settle(400);
    const at=(await b.page.evaluate(()=>window.__at)).map(x=>x.split('|')),t=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_spots')).t),go=await b.page.evaluate(()=>window.__go.slice()),end=at[at.length-1]||[];
    L.say(at.length>=2&&at[0][0]==='reading'&&at[0][1]==='4 of 7 read'&&end[0]==='on'&&end[1]==='','TC-DR20r four of the seven are read: its place is there from the start and says "'+(at[0]&&at[0][1])+'"; when the others are read too the card stands',{at});
    L.say(at.length>=2&&new Set(at.map(x=>x[2]+' '+x[3])).size===1,'TC-DR20r it is as tall before as after ('+[...new Set(at.map(x=>x[2]))].join(', ')+'), and the level endings under it stand where they stood ('+[...new Set(at.map(x=>x[3]))].join(', ')+')',{});
    L.say(cut.every(k=>Array.isArray(t[k])&&t[k].length===12)&&Object.keys(X).every(k=>j(t[k])===j(X[k]))&&go.length>0&&new Set(go).size===1,'TC-DR20r the three that were not read are, by one engine, and what was read before is as it was ('+go.length+' searches)',{});
    await b.open();await b.tile('Review');await b.settle(500);await b.page.evaluate(()=>window.__ctSpots());await b.page.locator('[data-ct="fast"]').waitFor({state:'visible',timeout:30000});await b.settle(2500);const again=await b.page.evaluate(()=>(window.__go||[]).length);L.say(again===0,'TC-DR20r the next visit asks for none of it again ('+again+' searches)',{});await done('place');}
   if(PART('s')){await launch(both(),'list');await toFast();await b.settle(300);await b.tapCt('fast-open',500);const m=await b.page.evaluate(WG.READ,['[data-ct="whole-games"]','whole']),a=await b.page.evaluate(WG.LIST);await b.shot('557-dr20-list-kunal761');const by=(k)=>D.LOST.filter(n=>k==='all'||n!=='petroff').map(D.key).join('|');
    L.say(a.picks.map(x=>x[1]).join('|')==='All 7|Too fast 6'&&a.rows.map(r=>r.k).join('|')===by('all')&&a.say===E.FAST_RULE,'TC-DR20s a tap opens the seven games, the newest first, under the rule in words: '+a.picks.map(x=>x[1]).join(', ')+'; "'+a.say+'"',{rows:a.rows.length});
    const f=m?WG.fit(m):null;L.say(!!m&&m.words.length>15&&fits(f),'TC-DR20s nothing in the list is cut or under 12 points and every button is 44 or more',f);
    const r0=a.rows[0]||{};L.say(r0.at===10&&r0.t.includes('5...Bxd1 took 3 seconds, with 4:13 left.')&&/^LOST /.test(r0.t)&&r0.t.includes(D.white('legal')),'TC-DR20s each says who, when, which move and how long it took: "'+r0.t+'"',{});
    await b.page.locator('[data-ct="whole-pick"][data-k="fast"]').click();await b.settle(450);const q=await b.page.evaluate(WG.LIST);L.say(q.rows.map(r=>r.k).join('|')===by('fast'),'TC-DR20s under Too fast are the six; the one that took 14 seconds is not among them',{n:q.rows.length});
    await b.page.locator('[data-ct="whole-game"][data-k="'+D.key('englund')+'"]').click();await b.page.waitForFunction(()=>!!document.querySelector('[data-ct="rev-compact"]'),null,{timeout:60000}).catch(()=>{});await b.settle(700);const v=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-compact"]');return {ply:c&&+c.getAttribute('data-ply'),of:c&&+c.getAttribute('data-plies')};});
    L.say(v.ply===11&&v.of===16,'TC-DR20s a game opens on that move: half-move '+v.ply+' of '+v.of+', 6.Bc3 as it was just played',v);
    await b.tapCt('rev-back',700);const s1=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-summary"]'));await b.tapCt('rev-summary-back',900);const s2=await b.page.evaluate(()=>(document.querySelector('[data-ct="whole-pick"][aria-pressed="true"]')||{}).textContent||'');L.say(s1&&/^Too fast 6$/.test(s2.trim()),'TC-DR20s Back leads to its summary, and from there to the same list again ("'+s2+'")',{});await done('list');}
  }catch(e){L.say(false,'TC-DR20 the card: stopped before its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220),{});if(b)await b.close().catch(()=>{});b=null;}
 }
},'616-moves-made-too-fast-are-counted-and-practiced');
