'use strict';
// gates/regress/606-wins-that-got-away-are-counted-from-your-own-games.js - WINS THAT GOT AWAY ARE COUNTED FROM YOUR OWN GAMES. TC-DR15a..z, US-R423.
//
// WHY [#557 DR15, batch 18 B22; jobs/wins-that-got-away-are-counted-from-your-own-games-2026-12-24; his yes of 11:37am ET on 24 Dec 2026 to the picture on question 308]: a card on the page
// Trouble spots counts the games he was winning and what became of them, sets it beside what the players he met made of theirs, and every number on it opens to the games behind it.
//
// WHAT IT READS. The node lines (a to r) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed), never a copy of the functions. EVERY GAME AND EVERY NUMBER OF THE ENGINE'S
// IS MADE UP HERE, and what a line expects was worked out by hand from them: his own games are not in this repository and no figure over them is.
//   TC-DR15a DENOMINATOR the made-up games read to their end with the app's own reader.
//   TC-DR15b winning is three pawns ahead for three half-moves in a row: two are not enough, nor is 2.99; wherever the three stand; a mate counts; at the very end of the game too.
//   TC-DR15c the slip: his own move, after that, from two pawns ahead or more to less, the one that cost most of the winning chances. Not the bigger drop that still left him winning, not the bigger drop
//            from a position that was no longer winning, not the other side's move. One that took less than a pawn gives way to the later move that took the lead under one, if that cost more; an
//            exact pawn does not, nor does it where the lead melts by tenths or a pawn of it is still there at the end.
//   TC-DR15d the same with Black.
//   TC-DR15e his time ran out while he was still ahead: the clock, with the position he had to move in. Ahead no more, it is the move.
//   TC-DR15f the win was still there and the game stopped another way: given up, a draw agreed, the same position three times - 'end', never a move that did nothing wrong.
//   TC-DR15g a stalemate is the slip that made it.
//   TC-DR15h a game won in the end never counts as got away, and a win on the clock is a win.
//   TC-DR15i the other side is counted the same way in the same games.
//   TC-DR15j the counts and the hundredths, over twelve made-up games of every kind.
//   TC-DR15k the list the practice plays: the shape, newest first, the lead and what was left in pawns from his side, the words lost and drawn.
//   TC-DR15l what the engine is asked: a third of the positions of a game where nothing happens, no position twice, and nothing is kept of a game where it did not answer. Within a pawn of a line it is asked
//            once more, deeper, and that number decides; further off it is not.
//   TC-DR15m what is kept goes through the store and comes back; one that is not whole is read again.
//   TC-DR15n which words of a game's text say that the clock ended it.
//   TC-DR15o when the card stands: from ten such games with three that got away; under that not; while so many games are still to be read that it can come about, its place is kept.
//   TC-DR15p its words, and what they say where nothing went on the clock, all of it did, or the players he met had fewer than ten such games.
//   TC-DR15q every number of the card opens its list, and the list holds just the games the number counts.
//   TC-DR15r what the list says of a game of each kind, every number from White's side, and the half-move its review opens on; the later move that is blamed is the one
//            the question of the practice names too (DR16).
// The page lines (s to y) drive the app in a browser over the made-up player of gates/drive/whole-games.js, whose counts are worked out by hand there:
//   TC-DR15s the card stands on top of Trouble spots, over the first spot, with its name, both colors, the bar divided as the results are, the count, the clock's share and the line that compares; nothing in
//            it cut, nothing under 12 points, every button 44 or more, nothing past the edge of the screen.
//   TC-DR15t a tap opens the games behind it: a number for each that the card names, and under each number just its games; every button 44 or more, nothing cut.
//   TC-DR15u a game in the list opens on its slip: the review stands on that move, on the move screen; Back leads to its summary, and from there to the list again.
//   TC-DR15v while his games are still being read the card's place is kept, and nothing under it moves when it comes; the corner says how many have been read.
//   TC-DR15w each game is read to its end once: with all read no engine is asked for anything; one that is not is read by one engine, and not again on the next visit.
//   TC-DR15x a review he opens stops the reading, and it goes on when he is back; so does an online game of his with a running clock, looked away from between two moves, until it is over (a stand-in cloud, part o);
//            a player with nine games has no card.
//   TC-DR15z the phone's Back closes the list behind the numbers and leaves the page; one more leads to Review's list. (Until 24 Dec 2026 the first Back closed the page under the list.)
//   TC-DR15y zero app errors.
// SIZES: his phone (375x761), 320x568, 375x667, a phone held sideways (812x375 with its real insets) and an iPad upright (820x1180); t to x at his phone.
// Alone: CT_G606_ONLY=node or page; CT_G606_PARTS=s,t,b,v,x,o (b: Back; o: an online game); CT_G606_GEOS=kunal761,se,w375h667,w812h375,w820h1180. A whole page half is longer than 140 seconds: one part at a time in the short line.
// THE CONTROLS: the seven breaks of the job's proof file, each seen red on 24 Dec 2026; the page's lines and the two breaks of --page.json have not run in a browser.
// CONTROL-RECORD: 31d4b4c3 2026-12-24 total=47 red=22 scope=env:CT_G606_ONLY=node how=#557 DR15 (batch 18, B22), gates/pairs/breaks/606-two-half-moves-are-enough.diff over a copy of chess.jsx (CT_SRC) - red: most of TC-DR15b to r
// CONTROL-RECORD: 31d4b4c3 2026-12-24 total=47 red=3 scope=env:CT_G606_ONLY=node how=#557 DR15 (batch 18, B22), gates/pairs/breaks/606-the-slip-is-the-biggest-number-of-pawns.diff over a copy of chess.jsx (CT_SRC) - red: three lines of TC-DR15c
// CONTROL-RECORD: 31d4b4c3 2026-12-24 total=47 red=1 scope=env:CT_G606_ONLY=node how=#557 DR15 (batch 18, B22), gates/pairs/breaks/606-a-win-on-the-clock-got-away.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR15h; the real code 47 of 47
// CONTROL-RECORD: 31d4b4c3 2026-12-24 total=45 red=8 scope=env:CT_G606_ONLY=node how=#557 DR15 (batch 18, B22), gates/pairs/breaks/606-the-players-he-met-are-counted-by-his-own-numbers.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR15i, j, l, q and r
// CONTROL-RECORD: 31d4b4c3 2026-12-24 total=47 red=3 scope=env:CT_G606_ONLY=node how=#557 DR15 (batch 18, B22), gates/pairs/breaks/606-a-light-number-near-the-line-decides.diff over a copy of chess.jsx (CT_SRC) - red: three lines of TC-DR15l
// CONTROL-RECORD: 83fdf7b1 2026-12-24 total=51 red=3 scope=env:CT_G606_ONLY=node how=#557 DR15 (batch 18, B22), gates/pairs/breaks/606-a-small-first-loss-keeps-the-blame.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR15c, i and r
// CONTROL-RECORD: 83fdf7b1 2026-12-24 total=51 red=1 scope=env:CT_G606_ONLY=node how=#557 DR15 (batch 18, B22), gates/pairs/breaks/606-the-last-tenth-of-a-melting-lead-is-blamed.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR15c; the real code 51 of 51
const L=require('../lib');const E=require('../engine-extract.js');const D=require('../drive/whole-games.js');
console.log('606-wins-that-got-away-are-counted-from-your-own-games: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ONLY=process.env.CT_G606_ONLY||'';
// ── three made-up games. colle: 30 half-moves, nothing traded off; stale: White takes everything and leaves Black no move (a well-known joke game); short: 12 half-moves
const G={
 colle:'1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. O-O O-O 8. dxc5 Bxc5 9. e4 Qc7 10. Qe2 Bd6 11. Re1 Ng4 12. h3 Nge5 13. Nxe5 Bxe5 14. exd5 exd5 15. Nf3 f6',
 stale:'1. e3 a5 2. Qh5 Ra6 3. Qxa5 h5 4. h4 Rah6 5. Qxc7 f6 6. Qxd7+ Kf7 7. Qxb7 Qd3 8. Qxb8 Qh7 9. Qxc8 Kg6 10. Qe6',
 short:'1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 4. Nxe5 Qg5 5. Nxf7 Qxg2 6. Rf1 Qxe4+',
};
const S={},R={};for(const k of Object.keys(G)){S[k]=E.pgnSans(G[k]);R[k]=E.loadSANs(S[k]);}
const fen4=(k,i)=>E.toFEN(R[k].positions[i]).split(' ').slice(0,4).join(' ');
// numbers from White's side: the ones named, and between them the last one named
const line=(k,at)=>{const a=[];let v=0;for(let i=0;i<=R[k].plies.length;i++){if(at[i]!==undefined)v=at[i];a.push(v);}return a;};
// o.deep: what a second, deeper look says, by half-move (left out, the same as the first); asked and dug: the half-moves the two looks were asked for
const read=async(k,side,res,timed,at,o)=>{o=o||{};const cp=line(k,at),asked=[],dug=[];const v=await E.wholeRead(S[k],side,res,timed,async(f,i,deep)=>{(deep?dug:asked).push(i);if(o.stop!==undefined&&asked.length+dug.length>o.stop)return null;return {cp:deep&&o.deep&&o.deep[i]!==undefined?o.deep[i]:cp[i],best:i<R[k].plies.length?'a'+(i%8+1)+'b'+(i%8+1):null};});return {v,asked,dug};};
const j=(x)=>JSON.stringify(x);

L.run(async()=>{
 if(ONLY!=='page'){
  L.say(Object.keys(G).every(k=>R[k].ok&&R[k].plies.length===S[k].length)&&S.colle.length===30&&S.stale.length===19&&S.short.length===12,'TC-DR15a DENOMINATOR the three made-up games read to their end: '+Object.keys(G).map(k=>k+' '+R[k].plies.length+' half-moves of '+S[k].length).join(', '),{});
  L.say(E.AWAY_LEAD===300&&E.AWAY_RUN===3&&E.AWAY_HOLD===200&&E.AWAY_MIN===10&&E.AWAY_GONE===3,'TC-DR15a the job\'s own numbers: '+E.AWAY_LEAD+' ahead for '+E.AWAY_RUN+' half-moves in a row, a slip from '+E.AWAY_HOLD+' or more, a card from '+E.AWAY_MIN+' games with '+E.AWAY_GONE+' that got away',{});

  // ── b: three in a row
  {const two=await read('colle','w','loss',false,{12:310,14:290,15:330,17:299,18:500,20:0}),a=[];
   for(const k of [12,13,14,15])a.push((await read('colle','w','win',false,{[k]:300,[k+3]:299})).v.h);
   L.say(!!two.v&&two.v.h===0&&two.v.o===0,'TC-DR15b two half-moves at 3.0 or more are not enough, three times over in one game: '+(two.v?j(two.v.h):'nothing read')+' (0 by hand)',{});
   L.say(j(a)==='[[14],[15],[16],[17]]','TC-DR15b exactly 3.0 for exactly three half-moves counts wherever the three begin, from half-move 12, 13, 14 and 15: it had stood for three at '+a.map(x=>x&&x[0]).join(', ')+' (14, 15, 16, 17)',{a});
   const m=await read('colle','w','win',false,{28:99900}),last=await read('colle','w','win',false,{29:900}),first=await read('colle','w','win',false,{3:290,9:310,12:0,20:400});
   L.say(j(m.v.h)==='[30]'&&last.v.h===0&&j(first.v.h)==='[11]','TC-DR15b a mate that is on counts as ahead (the last three half-moves: '+j(m.v.h)+'), the last two do not ('+j(last.v.h)+'), and of two such stretches the first one counts ('+j(first.v.h)+', by hand 11)',{});}

  // ── c: the slip, with White: 3.1 to 3.4 at 12 to 15, a mate at 16 that he misses (still 5.0), 3.8 at 18 thrown away to 0.4, 2.5 at 22 to 1.0, and at 26 the last ten pawns from 1.5
  {const at={12:310,13:320,14:330,15:340,16:99900,17:500,18:380,19:40,22:250,23:100,26:150,27:-900,30:-900},x=await read('colle','w','loss',false,at),h=x.v&&x.v.h;
   L.say(!!h&&h[0]===14&&h[1]==='slip'&&h[2]===18&&h[3]===380&&h[4]===40,'TC-DR15c the slip is his tenth move, half-move 18, from 3.8 ahead to 0.4: read '+j(h&&h.slice(0,5))+'. It is not the mate missed before it (ten pawns to five, still winning), nor the ten pawns lost at half-move 26 (from 1.5, no longer winning)',{h});
   L.say(!!h&&h[6]==='Qe2'&&h[7]===fen4('colle',18)&&/ w /.test(h[7]+' ')&&h[5]==='a3b3','TC-DR15c with it are kept the move he played ('+(h&&h[6])+'), the engine\'s ('+(h&&h[5])+') and the position he had to move in ("'+(h&&h[7])+'")',{});
   const y=await read('colle','w','loss',false,{12:310,18:320,19:310,20:300,21:170,30:-600}),z=await read('colle','w','loss',false,{12:310,16:150,30:-600}),z1=await read('colle','w','loss',false,{13:310,16:0,30:-600});
   L.say(j(y.v.h.slice(0,5))==='[14,"slip",20,300,170]','TC-DR15c a lead that goes slowly slipped where it went under two pawns: '+j(y.v.h.slice(0,5))+' (by hand half-move 20, 3.0 to 1.7)',{});
   L.say(j(z.v.h.slice(0,5))==='[14,"slip",14,310,150]'&&j(z1.v.h.slice(0,5))==='[15,"slip",14,310,0]','TC-DR15c where the engine sees it only after the other side\'s answer, the move that did it is his own before that: '+j(z.v.h.slice(0,5))+' and, right at the third half-move, '+j(z1.v.h.slice(0,5))+' (by hand 3.1 to 1.5 and 3.1 to nothing, both half-move 14)',{});}

  {const at={12:310,18:380,19:40,22:250,23:100,30:-600},x=await read('colle','w','loss',false,at,{deep:{18:150}}),y=await read('colle','w','loss',false,at);
   L.say(j(y.v.h.slice(0,5))==='[14,"slip",18,380,40]'&&[18,19,20].every(i=>y.dug.includes(i))&&j(x.v.h.slice(0,3))==='[14,"slip",22]','TC-DR15c no slip is named on a light number: the position before it and the two after are looked at deeper ('+j(y.v.h.slice(0,5))+'), and where that says 1.5 and not 3.8 the next one is taken: '+j(x.v.h.slice(0,5)),{dug:x.dug});}

  // the slip that took less than a pawn: 2.2 to 1.5 at half-move 18, and at 22 the 1.5 goes to 0.3
  {const f=async(at,res)=>j((await read('colle','w',res||'loss',false,at)).v.h.slice(0,5)),x=(await read('colle','w','loss',false,{12:310,18:220,19:150,23:30,30:-600})).v.h;
   L.say(j(x.slice(0,5))==='[14,"slip",22,150,30]'&&x[6]==='h3'&&x[7]===fen4('colle',22)&&x[5]==='a7b7','TC-DR15c the first loss was less than a pawn, 2.2 to 1.5 at half-move 18: the blame goes to the later move that took the lead under a pawn, 1.5 to 0.3 at 22: '+j(x.slice(0,7)),{x});
   const pawn=await f({12:310,18:260,19:160,23:30,30:-600}),melt=await f({12:310,18:220,19:150,21:110,23:95,25:-600}),kept=await f({12:310,18:220,19:140},'draw');
   L.say(pawn==='[14,"slip",18,260,160]'&&melt==='[14,"slip",18,220,150]'&&kept==='[14,"slip",18,220,140]','TC-DR15c the first one keeps the blame where it took a whole pawn ('+pawn+'), where the later one took only 1.1 to 0.95 ('+melt+'), and where more than a pawn was still there when a draw was agreed ('+kept+')',{});}

  // ── d: with Black, the same numbers turned round, one half-move later
  {const at={13:-310,16:-330,17:-380,18:-380,19:-380,20:-40,30:900},x=await read('colle','b','loss',false,at),h=x.v.h;
   L.say(j(h.slice(0,5))==='[15,"slip",19,380,40]'&&h[6]===E.cleanSAN(S.colle[19])&&/ b /.test(h[7]+' '),'TC-DR15d with Black the lead is written from his side: '+j(h.slice(0,5))+', he played '+h[6],{h});}

  // ── e: the clock
  {const c=await read('colle','w','loss',true,{12:400,29:520}),d=await read('colle','w','loss',true,{12:400,20:350,21:150}),n=await read('colle','w','loss',false,{12:400,29:520}),q=await read('colle','w','draw',true,{12:400});
   L.say(j(c.v.h.slice(0,5))==='[14,"clock",30,520,520]'&&c.v.h[6]===''&&c.v.h[7]===fen4('colle',30),'TC-DR15e his time ran out at 5.2 ahead: the clock, in the last position of the game, where it was his move ('+j(c.v.h.slice(0,5))+'), and no move is named',{h:c.v.h});
   L.say(j(d.v.h.slice(0,5))==='[14,"slip",20,350,150]','TC-DR15e his time ran out at 1.5 ahead: the win had gone before, by a move ('+j(d.v.h.slice(0,5))+')',{});
   L.say(n.v.h[1]==='end'&&q.v.h[1]==='clock','TC-DR15e the same end with no word of the clock in the game\'s text is no clock ("'+n.v.h[1]+'"), and a draw because his time ran out is one ("'+q.v.h[1]+'")',{});}

  // ── f: the game stopped another way, with the win still there
  {const a=await read('colle','b','draw',false,{13:-400,30:-380}),b=await read('colle','w','loss',false,{12:400,30:450});
   L.say(j(a.v.h.slice(0,5))==='[15,"end",29,400,380]'&&a.v.h[6]===E.cleanSAN(S.colle[29]),'TC-DR15f a draw while he was 3.8 ahead (agreed, or the same position three times): "end", at his last move, '+j(a.v.h.slice(0,7)),{});
   L.say(j(b.v.h.slice(0,5))==='[14,"end",30,450,450]'&&b.v.h[6]==='','TC-DR15f given up at 4.5 ahead on his own move: "end", in the last position, no move named: '+j(b.v.h.slice(0,5)),{});}

  // ── g: stalemate
  {const a=await read('stale','w','draw',false,{4:200,6:700,8:900,12:99900,19:99900}),h=a.v.h;
   L.say(j(h.slice(0,5))==='[8,"slip",18,1000,0]'&&h[6]==='Qe6'&&!a.asked.includes(19),'TC-DR15g White is mating and leaves Black no move: the slip is Qe6, ten pawns to nothing ('+j(h.slice(0,5))+'); the engine is not asked about the last position ('+(a.asked.includes(19)?'it was':'it was not')+')',{h});}

  // ── h: won in the end
  {const w=await read('colle','w','win',false,{12:400,16:-500,24:700}),t=await read('colle','w','win',true,{12:400,20:-600});
   L.say(j(w.v.h)==='[14]'&&j(t.v.h)==='[14]','TC-DR15h thrown away and won all the same, and won on the clock from a lost position: a win each time, with no slip ('+j(w.v.h)+', '+j(t.v.h)+')',{});}

  // ── i: the other side
  {const a=await read('colle','w','win',false,{12:-400,17:-420,18:200,22:600}),b=await read('colle','w','loss',false,{12:-400}),c=await read('colle','w','loss',false,{6:400,12:-100,15:-500});
   L.say(a.v.h&&j(a.v.h)==='[24]'&&a.v.o&&j(a.v.o.slice(0,5))==='[14,"slip",17,420,-200]','TC-DR15i he was lost, the other side let it go at half-move 17 and he won: his side '+j(a.v.h)+', theirs '+j(a.v.o.slice(0,5)),{});
   L.say(b.v.h===0&&j(b.v.o)==='[14]','TC-DR15i the other side was winning and won: his side '+j(b.v.h)+', theirs '+j(b.v.o),{});
   L.say(j(c.v.h&&c.v.h.slice(0,2))==='[8,"slip"]'&&j(c.v.o)==='[17]','TC-DR15i both were winning in one game: his side '+j(c.v.h.slice(0,2))+', theirs '+j(c.v.o),{});
   const s=await read('colle','w','win',false,{12:-310,17:-220,18:-150,22:-30,24:600});L.say(j(s.v.h)==='[26]'&&j(s.v.o&&s.v.o.slice(0,5))==='[14,"slip",21,150,30]','TC-DR15i a slip of theirs that took less than a pawn gives way in the same way, to half-move 21: '+j(s.v.o&&s.v.o.slice(0,5)),{});}

  // ── j, k: the counts and the list, over twelve made-up games
  {const up={12:400},down={12:400,18:380,19:-300},they={12:-400},K=[['g01','w','win',up,0],['g02','b','win',{13:-400},0],['g03','w','loss',down,0],['g04','w','loss',{12:400,29:520},1],['g05','b','loss',{13:-400,19:-350,20:200},0],['g06','w','draw',down,0],['g07','w','loss',they,0],['g08','b','win',{12:400,20:-600},0],['g09','w','draw',{},0],['g10','w','win',{},0],['g11','w','win',up,1],['g12','w','loss',{},0]];
   const rows=K.map((x,i)=>({k:x[0],side:x[1],res:x[2],at:1000*(i+1),sans:[],op:null})),W={};for(const [k,s,r,at,t] of K)W[k]=(await read('colle',s,r,!!t,at)).v;
   const t=E.awayTally(rows,W),A=E.awayList(rows.slice().reverse(),W);
   L.say(t.n===8&&t.w===4&&t.d===1&&t.l===3&&t.clock===1&&t.of===12&&t.read===12,'TC-DR15j twelve made-up games, eight of them winning for him: '+t.n+' games, '+t.w+' won, '+t.d+' drawn, '+t.l+' lost, '+t.clock+' on the clock (by hand 8, 4, 1, 3 and 1: g01 g02 g08 g11 won, g06 drawn, g03 g04 g05 lost, g04 on the clock)',{t});
   L.say(t.them.n===4&&t.them.w===2,'TC-DR15j the players he met were winning in '+t.them.n+' of the twelve and won '+t.them.w+' (by hand 4 and 2: after his slip in g03, which he lost, and in g06, drawn; in g07 from the start; in g08, which he turned round)',{t});
   const cut=E.awayTally(rows,{g03:W.g03,g01:W.g01});L.say(cut.n===2&&cut.read===2&&cut.of===12,'TC-DR15j games not read yet are counted as asked for and not as read: '+cut.n+' games, '+cut.read+' of '+cut.of+' read',{});
   L.say(A.map(x=>x.gid).join()==='g06,g05,g04,g03','TC-DR15k the wins that got away, the newest first whatever the order of the rows: '+A.map(x=>x.gid).join(', '),{A});
   const x=A.find(y=>y.gid==='g03'),c=A.find(y=>y.gid==='g04'),b=A.find(y=>y.gid==='g05'),d=A.find(y=>y.gid==='g06');
   L.say(!!x&&x.date===3000&&x.side==='w'&&x.ply===18&&x.fen===fen4('colle',18)+' 0 1'&&x.played==='Qe2'&&x.how==='slip'&&x.lead===3.8&&x.after===-3&&x.best==='a3b3'&&x.res==='lost'&&E.getLegal(E.fromFEN(x.fen)).length>0,'TC-DR15k one of them, whole: '+j(x),{x});
   L.say(!!c&&c.how==='clock'&&c.played===''&&c.after===null&&c.best===null&&c.res==='lost'&&c.lead===5.2&&!!d&&d.res==='drawn'&&!!b&&b.side==='b'&&b.lead===3.5&&b.after===-2,'TC-DR15k on the clock no move is named and nothing was left after it; a draw says drawn; with Black the lead is his ('+j({c:[c.how,c.played,c.after,c.lead],d:d.res,b:[b.side,b.lead,b.after]})+')',{});}

  // ── l: what the engine is asked
  {const q=await read('colle','w','draw',false,{}),w=await read('colle','w','win',false,{12:400}),l=await read('colle','w','loss',false,{12:400,18:380,19:-300}),no=await read('colle','w','loss',false,{12:400,18:380,19:-300},{stop:6});
   const once=(a)=>new Set(a).size===a.length;
   L.say(q.asked.length===11&&once(q.asked)&&once(w.asked)&&once(l.asked)&&w.asked.length<=14&&l.asked.length<31,'TC-DR15l of the 31 positions of a quiet game the engine is asked for '+q.asked.length+' (by hand 11, every third), of a won one for '+w.asked.length+', of one that got away for '+l.asked.length+', and for none of them twice',{q:q.asked,w:w.asked});
   L.say(no.v===null,'TC-DR15l the engine stops after six answers: nothing is kept of the game ('+j(no.v)+')',{});
   const z=await E.wholeRead([],'w','win',false,async()=>({cp:0})),half=await E.wholeRead(['e4','e5','Ke5'],'w','win',false,async()=>({cp:900}));L.say(!!z&&z.n===0&&z.h===0&&z.e===0&&!!half&&half.h===0,'TC-DR15l a game with no moves, and one whose moves stop fitting the board, have nothing to count and are not asked for again: '+j(z)+', '+j(half),{});}

  {const n=await read('colle','w','win',false,{12:280},{deep:Object.fromEntries([12,13,14,15].map(i=>[i,310]))}),o=await read('colle','w','win',false,{12:320},{deep:Object.fromEntries(Array.from({length:19},(_,i)=>[12+i,290]))}),far=await read('colle','w','win',false,{12:405}),low=await read('colle','w','draw',false,{12:195}),end=await read('colle','w','loss',true,{12:450,20:160},{deep:{30:220}});
   L.say(j(n.v.h)==='[14]'&&n.dug.join()==='12,13,14','TC-DR15l a light 2.8 is looked at again, deeper, and where that says 3.1 for three half-moves he was winning: '+j(n.v.h)+', looked at again '+n.dug.join(', ')+', and nothing after that',{dug:n.dug});
   L.say(o.v.h===0&&o.dug.length>0&&j(far.v.h)==='[14]'&&far.dug.length===0&&low.v.h===0&&low.dug.length===0,'TC-DR15l a light 3.2 that is 2.9 when it is looked at again is none; 4.05 and 1.95 are not looked at again at all ('+o.dug.length+', '+far.dug.length+' and '+low.dug.length+' second looks)',{});
   L.say(end.v.h[1]==='clock'&&end.v.h[4]===220&&end.dug.includes(30),'TC-DR15l and so at the end: a light 1.6 when his time ran out, 2.2 deeper, is the clock ('+j(end.v.h.slice(0,5))+')',{});}

  // ── m: through the store and back
  {const v=(await read('colle','w','loss',false,{12:400,18:380,19:-300})).v,back=JSON.parse(JSON.stringify(v));
   const ok=(x)=>E.wholeKeep(x)===x,bad=[{...back,h:back.h.slice(0,5)},{...back,h:[14,'slept',...back.h.slice(2)]},{...back,o:'0'},{h:0,o:0,e:0},null,{...back,e:[26,10,'x']}];
   L.say(ok(back)&&j(back)===j(v)&&ok({n:0,h:0,o:0,e:0})&&bad.every(x=>!ok(x)),'TC-DR15m a reading comes back out of the store as it went in, and one that is cut short, has a word of its own or no length is not taken ('+bad.filter(x=>!ok(x)).length+' of '+bad.length+' refused)',{});
   L.say(j(v).length<200,'TC-DR15m what is kept of a game that got away is '+j(v).length+' letters long (under 200), and of a quiet one '+j((await read('colle','w','draw',false,{})).v).length,{});}

  // ── o, p: the card
  {const T=(n,d,l,of,read,o)=>Object.assign({n,w:n-d-l,d,l,clock:0,them:{n:0,w:0},of,read:read===undefined?of:read},o||{}),c=E.awayCard;
   L.say(c(T(10,0,3,20))==='on'&&c(T(10,1,2,20))==='on'&&c(T(9,0,9,20))===''&&c(T(10,0,2,20))===''&&c(T(40,1,1,99))===''&&c(null)==='','TC-DR15o ten such games with three lost, or two lost and one drawn, make a card; nine, or two that got away, do not, however many were won',{});
   L.say(c(T(4,0,1,30,12))==='reading'&&c(T(10,0,2,30,29))==='reading'&&c(T(4,0,1,30,25))===''&&c(T(0,0,0,9,0))===''&&c(T(12,2,2,30,14))==='on','TC-DR15o while it can still come about the place is kept (4 of the first 12 games, 18 to go); once it cannot (4 of 25, 5 to go) it is not; a player with nine games never sees it; what is there already is shown while the rest is read',{});
   const t=T(40,2,10,90,90,{clock:3,them:{n:30,w:26}});
   L.say(E.spotCount(t)==='40 games: 28 won, 2 drawn, 10 lost'&&E.awayClock(t)==='3 of them on the clock'&&E.awaySay(t)==='Games where you were three pawns ahead. You win 70 in 100 of them, the players you meet 87.','TC-DR15p the words: "'+E.spotCount(t)+', '+E.awayClock(t)+'. '+E.awaySay(t)+'" (by hand 28 of 40 is 70, 26 of 30 is 86.7)',{});
   L.say(E.awayClock(T(40,0,10,90))===''&&E.awayClock(T(40,0,2,90,90,{clock:2}))==='all of them on the clock'&&E.awayClock(T(40,2,1,90,90,{clock:1}))==='on the clock'&&E.awaySay(T(40,2,10,90,90,{them:{n:9,w:9}}))==='Games where you were three pawns ahead. You win 70 in 100 of them.','TC-DR15p nothing on the clock is not mentioned, all of it says so, and nine such games of the players he met are too few to name ("'+E.awaySay(T(40,2,10,90,90,{them:{n:9,w:9}}))+'")',{});}

  // ── q, r: the lists behind the numbers
  {const at={slip:{12:400,18:380,19:-300},clock:{12:400,29:520},end:{12:400,30:450},won:{12:400},they:{12:-400},gave:{12:-420,17:-420,18:200},mate:{12:400,18:99900,19:-1200}},K=[['r1','w','loss','slip',0],['r2','w','loss','clock',1],['r3','w','draw','end',0],['r4','w','win','won',0],['r5','w','loss','they',0],['r6','w','win','gave',0],['r7','b','loss','slip',0],['r8','w','loss','mate',0],['r9','w','win','quiet',0]];at.quiet={};
   const rows=K.map((x,i)=>({k:x[0],side:x[1],res:x[2],at:i+1})),W={};for(const [k,s,r,e,t] of K)W[k]=(await read('colle',s,r,!!t,at[e])).v;const t=E.awayTally(rows,W),P=E.wholePicks(t),L1=(p)=>rows.filter(r=>E.wholeIs('wins',p,r,W[r.k])).map(r=>r.k);
   L.say(P.map(x=>x[1]+' '+x[2]).join(', ')==='All 6, Won 1, Drawn 1, Lost 4, On the clock 1, Theirs 5','TC-DR15q nine made-up games, the numbers that open a list: '+P.map(x=>x[1]+' '+x[2]).join(', ')+' (by hand: his r1 to r4, r7, where the other side threw it away first and he was winning when he gave up, and r8; theirs r1, r5, r6, r7 and r8)',{t});
   L.say(P.every(([k,,n])=>L1(k).length===n)&&L1('lost').join()==='r1,r2,r7,r8'&&L1('clock').join()==='r2'&&L1('drawn').join()==='r3'&&L1('won').join()==='r4'&&L1('them').join()==='r1,r5,r6,r7,r8','TC-DR15q each list holds the games its number counts: '+P.map(x=>x[1]+' '+L1(x[0]).join(' ')).join('; '),{});
   L.say(E.wholePicks({n:3,w:3,d:0,l:0,clock:0,them:{n:0,w:0}}).map(x=>x[0]).join()==='all,won'&&!E.wholeIs('wins','all',rows[0],undefined),'TC-DR15q a number that is nothing has no list, and a game not read yet is in none',{});
   const S=(k,p)=>E.wholeRow('wins',p||'all',rows.find(r=>r.k===k),W[k]);
   L.say(S('r1').say==='You let it go: 10.Qe2, +3.8 to -3.0.'&&S('r1').at===19&&S('r2').say==='Your time ran out at +5.2.'&&S('r2').at===30&&S('r3').say==='The game ended at +4.5, with the win still there.'&&S('r3').at===30&&S('r4').say==='Three pawns ahead by move 7.'&&S('r4').at===14,'TC-DR15r one line a game: '+['r1','r2','r3','r4'].map(k=>'"'+S(k).say+'" opens at half-move '+S(k).at).join('; '),{});
   L.say(S('r8').say==='You let it go: 10.Qe2, over +10 to under -10.','TC-DR15r a mate, and ten pawns or more, are no number: "'+S('r8').say+'"',{});
   L.say(S('r6','them').say==='They let it go: 9...Qc7, -4.2 to +2.0.'&&S('r6','them').at===18&&S('r5','them').say==='They were three pawns ahead by move 7.'&&S('r7').say==='The game ended at -3.0, with the win still there.','TC-DR15r the players he met: "'+S('r6','them').say+'"; "'+S('r5','them').say+'"; and with Black, given up while winning: "'+S('r7').say+'"',{});
   // the later move that is blamed, in the list and in the question of the practice: 1.5 to 0.3, and 1.3 to 1.0 behind
   const V=[];for(const at of [{12:310,18:220,19:150,23:30,30:-600},{12:310,18:220,19:130,23:-100,30:-600}]){const w=(await read('colle','w','loss',false,at)).v,r={k:'late',side:'w',res:'loss',at:1};V.push({row:E.wholeRow('wins','all',r,w),ask:E.tryAsk(E.awayList([r],{late:w})[0],'wins').a});}
   L.say(V[0].row.say==='You let it go: 12.h3, +1.5 to +0.3.'&&V[0].row.at===23&&V[1].row.say==='You let it go: 12.h3, +1.3 to -1.0.'&&V[0].ask==='You are well ahead here. In your game you played pawn to h3 and the win was gone.'&&V[1].ask==='You are a little ahead here. In your game you played pawn to h3 and the win was gone.','TC-DR15r where the first loss was less than a pawn, the list, the half-move its review opens on and the question of the practice name the later move: "'+V.map(v=>v.row.say+'" "'+v.ask).join('"; "')+'"',{});
   const say=E.wholeSay('wins',t);L.say(say==='Three pawns ahead or more for three moves in a row, yours and theirs counted. You won 1 of 6 such games, the players you met 4 of their 5.','TC-DR15r over the list stands what counts and both counts whole: "'+say+'"',{});}

  // ── n: the clock's words
  {const T=(s)=>E.awayTimed('[White "a"]\n[Termination "'+s+'"]\n\n1. e4 e5'),yes=['sam_rivers won on time','Time forfeit','Game drawn by timeout vs insufficient material'],no=['sam_rivers won by resignation','Normal','timeoutking won by checkmate','sam_rivers won - game abandoned','Game drawn by repetition'];
   L.say(yes.every(T)&&!no.some(T)&&E.awayTimed('[CTEnded "You ran out of time"]')&&!E.awayTimed('')&&!E.awayTimed('1. e4 {I had no time, lost on time} e5'),'TC-DR15n the clock ended it: "'+yes.join('", "')+'", "You ran out of time"; and not: "'+no.join('", "')+'", nor what a note between the moves says',{});}
 }
 // ═══ THE PAGE, in the app
 if(ONLY!=='node'){const PARTS=(process.env.CT_G606_PARTS||'s,t,b,v,x,o').split(','),PART=(x)=>PARTS.includes(x),SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w375h667:{geo:'w375h667'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w820h1180:{geo:'w820h1180'}},GEOS=(process.env.CT_G606_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]);
  const P=await D.player(E),C=D.COUNT.wins;let b;
  const launch=async(o,nm,g,init)=>{b=await L.launch(L.geoOpts(Object.assign({},SIZES[g||'kunal761'],{name:'g606-'+nm+'-'+(g||'kunal761'),store:P.store(o)})));await b.page.addInitScript(()=>{const W=window.Worker;window.__go=[];window.Worker=function(u,x){const w=new W(u,x),id=(window.__wn=(window.__wn||0)+1),post=w.postMessage.bind(w);w.postMessage=(m,t)=>{if(/^go\b/.test(String(m)))window.__go.push(id);return t?post(m,t):post(m);};return w;};window.Worker.prototype=W.prototype;});if(init)await b.page.addInitScript(init);await b.open();await b.tile('Review');await b.settle(500);};
  const openPage=async()=>{await b.page.evaluate(()=>window.__ctSpots());await b.page.locator('[data-ct="spots-of"]').waitFor({state:'visible',timeout:30000});await b.settle(500);},done=async(nm)=>{L.say(b.errs.length===0,'TC-DR15y '+nm+': zero app errors',b.errs.slice(0,3));await b.close();b=null;};
  const fit=D.fit,fits=(f)=>!f.small.length&&!f.cut.length&&!f.taps.length,kept=(o)=>({...P.store().ct_spots,...o});
  try{
   // ── s: the card, at every size, with all his games read
   if(PART('s'))for(const g of GEOS){await launch({},'card',g);await openPage();const m=await b.page.evaluate(D.READ,['[data-ct="away"]','away']),o=await b.page.evaluate(()=>({first:[...document.querySelectorAll('[data-ct="away"],[data-ct="spot"],[data-ct="ends"]')].map(e=>e.getAttribute('data-ct')),go:(window.__go||[]).length}));await b.shot('557-dr15-card-'+g);
    L.say(!!m&&m.state==='on'&&o.first[0]==='away'&&o.first.includes('spot')&&m.name==='Wins that got away'&&m.side==='Both colors'&&m.n==='18 games: 10 won, 2 drawn, 6 lost, 2 of them on the clock'&&m.line==='Games where you were three pawns ahead. You win 56 in 100 of them, the players you meet 77.','TC-DR15s '+g+' the card stands over the first spot: "'+(m&&[m.name,m.side,m.n,m.line].join('" "'))+'" (by hand '+C.w+' of '+C.n+' is 55.6, '+C.them.w+' of '+C.them.n+' is 76.9)',{m:m&&{...m,words:undefined},o});
    const bw=m?m.bar.reduce((a,x)=>a+x[1],0):0;L.say(!!m&&m.bar.map(x=>x[0]).join('')==='wdl'&&[C.w,C.d,C.l].every((v,i)=>Math.abs(m.bar[i][1]-bw*v/C.n)<=2),'TC-DR15s '+g+' the bar is divided as the results are, 10 to 2 to 6',{bar:m&&m.bar});
    const f=m?fit(m):null;L.say(!!m&&m.words.length>=4&&fits(f)&&m.box.l>=-0.5&&m.box.r<=m.vw+0.5,'TC-DR15s '+g+' nothing in it is cut or under 12 points, its buttons are 44 or more and it stands whole on the screen ('+(m?m.words.length+' pieces of text, '+m.taps.length+' button'+(m.taps.length===1?'':'s'):'')+')',f);
    L.say(o.go===0,'TC-DR15w '+g+' every game was read before, so this visit asks no engine for anything ('+o.go+' searches)',{});await done('card '+g);}
   // ── t, u: the lists behind the numbers, and a game that opens on its slip (its review is in the store)
   if(PART('t')){const rv=D.review(E,'slip');await launch({ct_evalcache:{[rv.key]:rv.entry}},'list');await openPage();await b.tapCt('away-open',500);const m=await b.page.evaluate(D.READ,['[data-ct="whole-games"]','whole']);await b.shot('557-dr15-list-kunal761');
    const a=await b.page.evaluate(D.LIST),want=[['all','All 18'],['won','Won 10'],['drawn','Drawn 2'],['lost','Lost 6'],['clock','On the clock 2'],['them','Theirs 13']];
    L.say(JSON.stringify(a.picks.map(x=>x.slice(0,2)))===JSON.stringify(want)&&a.picks[0][2]==='true','TC-DR15t a tap opens the games behind the card, with a button for every number on it: '+a.picks.map(x=>x[1]).join(', '),{picks:a.picks});
    L.say(/You won 10 of 18 such games, the players you met 10 of their 13\.$/.test(a.say||''),'TC-DR15t over them what counts, and both counts whole: "'+a.say+'"',{});
    const f=m?fit(m):null;L.say(!!m&&m.words.length>40&&fits(f),'TC-DR15t nothing in the list is cut or under 12 points and every button is 44 or more',f);
    const got={};for(const [k,,] of a.picks){await b.page.locator('[data-ct="whole-pick"][data-k="'+k+'"]').click();await b.settle(450);got[k]=(await b.page.evaluate(D.LIST)).rows;}
    const by={all:['won','wonB','gave','slip','slipB','clock','half','agreed'],won:['won','wonB','gave'],drawn:['half','agreed'],lost:['slip','slipB','clock'],clock:['clock'],them:['they','gave','slip','half']};
    L.say(a.picks.length===6&&Object.keys(by).every(k=>got[k]&&got[k].length>0&&got[k].map(r=>r.k).join('|')===P.keys(by[k]).join('|')),'TC-DR15t each button shows just the games its number counts, the newest first: '+Object.keys(got).map(k=>k+' '+got[k].length).join(', '),{});
    const s=P.find('slip').slice(-1)[0],row=(got.lost||[]).find(r=>r.k===P.key(s)),cl=(got.clock||[])[0];L.say(!!row&&row.at===19&&/^LOST /.test(row.t)&&row.t.includes(s.black)&&/You let it go: 10\.Qe2, \+3\.8 to -3\.0\./.test(row.t)&&!!cl&&/Your time ran out at \+5\.2\./.test(cl.t),'TC-DR15t a game in it says who, when and what happened: "'+(row&&row.t)+'"; "'+(cl&&cl.t)+'"',{});
    await b.page.locator('[data-ct="whole-pick"][data-k="lost"]').click();await b.settle(450);await b.page.locator('[data-ct="whole-game"][data-k="'+P.key(s)+'"]').click();await b.page.waitForFunction(()=>!!document.querySelector('[data-ct="rev-compact"]'),null,{timeout:60000}).catch(()=>{});await b.settle(700);
    const r=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-compact"]');return {ply:c&&+c.getAttribute('data-ply'),of:c&&+c.getAttribute('data-plies'),sum:!!document.querySelector('[data-ct="rev-summary"]'),spots:!!document.querySelector('[data-ct="spots"]')};});
    L.say(r.ply===19&&r.of===30&&!r.sum&&!r.spots,'TC-DR15u it opens on its slip: the review stands on half-move '+r.ply+' of '+r.of+', 10.Qe2 as it was just played, on the move screen',r);
    await b.tapCt('rev-back',700);const q1=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-summary"]'));await b.tapCt('rev-summary-back',900);const q2=await b.page.evaluate(()=>({page:!!document.querySelector('[data-ct="spots"]'),list:!!document.querySelector('[data-ct="whole-games"]'),on:(document.querySelector('[data-ct="whole-pick"][aria-pressed="true"]')||{}).textContent}));
    L.say(q1&&q2.page&&q2.list&&/^Lost 6$/.test((q2.on||'').trim()),'TC-DR15u Back leads to its summary, and from there to the same list again ("'+q2.on+'")',q2);await done('list');}
   // ── x, the second half: his online game runs, five minutes a side, and he looks at Review between two moves
    if(PART('o')){const {standIn}=require('../drive/stand-in-account'),STUB=()=>{const me={uid:'u-me',name:'Me'},seat=(u,n)=>({uid:u,name:n,rating:800}),doc={id:'g1',code:'ABCDE',status:'active',moves:['e4'],chat:[],tc:{kind:'blitz',init:300,inc:0,label:'5 min'},clk:{w:300000,b:300000},moveAt:Date.now(),w:seat('u-me','Me'),b:seat('u-them','Them')},on=[],tell=()=>{const x=JSON.parse(JSON.stringify(doc));on.forEach(f=>{try{f(x);}catch(e){}});};
      const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){on.push(cb);setTimeout(tell,30);return ()=>{};},gamePush:async(id,d)=>{Object.assign(doc,d);setTimeout(tell,20);return true;}};window.__game={over(){Object.assign(doc,{result:'1-0',status:'over',endBy:'resign',resignedBy:'b'});tell();}};
      const C=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return C;},set(){}});};
     b=await L.launch(L.geoOpts(Object.assign({},SIZES.kunal761,{name:'g606-online-kunal761',store:P.store({ct_spots:kept({w:{}})})})));await standIn(b.ctx,STUB);await b.open('index.html?g=ABCDE');const live=await b.page.waitForSelector('[data-ct="online-talk-open"]',{state:'attached',timeout:20000}).then(()=>true,()=>false);await b.settle(400);
     const N=()=>b.page.evaluate(()=>{try{return Object.keys(JSON.parse(localStorage.getItem('ct_spots')).w).length;}catch(e){return -1;}});await b.home();await b.tile('Review');await b.settle(500);await openPage();await b.settle(6000);const n0=await N(),card=await b.page.evaluate(()=>(document.querySelector('[data-ct="away-side"]')||{}).textContent);
     await b.page.evaluate(()=>window.__game.over());await b.page.waitForFunction(()=>{try{return Object.keys(JSON.parse(localStorage.getItem('ct_spots')).w).length>=3;}catch(e){return false;}},null,{timeout:40000}).catch(()=>{});const n1=await N();
     L.say(live&&n0===0&&/^0 of 44 read$/.test(card||'')&&n1>=3,'TC-DR15x while his online game runs the page is there and nothing is read: '+n0+' games in six seconds ("'+card+'"); the game over, it goes on ('+n1+')',{live,n0,card,n1});await done('online');}
   // ── z: Back, over the list
    if(PART('b')){await launch({},'back');const has=()=>b.page.evaluate(()=>({page:!!document.querySelector('[data-ct="spots"]'),list:!!document.querySelector('[data-ct="whole-games"]'),rows:!!document.querySelector('[data-ct="game-row"]')})),back=async()=>{await b.page.goBack({waitUntil:'commit',timeout:4000}).catch(()=>{});await b.settle(600);return has();};
     await b.tapCt('spots-tile',900);await b.page.locator('[data-ct="away-open"]').waitFor({state:'visible',timeout:30000});await b.settle(400);await b.tapCt('away-open',600);const a=await has(),x=await back(),y=await back();
     L.say(a.page&&a.list&&x.page&&!x.list&&!y.page&&!y.list&&y.rows,'TC-DR15z Back closes the list behind the card and he is on Trouble spots, and one more Back leads to Review\'s list',{open:a,once:x,twice:y});await done('back');}
   // ── v, w: nine such games are read and one is not: the place is kept, and nothing under it moves when the tenth comes. White mates at move 7 in it, so the app's own engine sees the win
   if(PART('v')){const w={...P.W};let n=0;for(const x of P.games){const k=P.key(x);if(w[k].h&&++n>9)w[k]={...w[k],h:0};}const lost=P.rows.filter(r=>w[r.k].h&&r.res!=='win').length;
    const mate='e4 e5 Nf3 d6 Bc4 Bg4 Nc3 h6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#'.split(' '),G={src:'cc',acct:D.ME,pgn:'[White "'+D.ME+'"]\n[Black "Opponent_mated"]\n[Result "1-0"]\n[Termination "'+D.ME+' won by checkmate"]\n\n'+mate.map((m,i)=>(i%2?'':(i/2+1)+'. ')+m).join(' ')+' 1-0',white:D.ME,black:'Opponent_mated',wr:'win',tc:'rapid',date:Date.UTC(2026,8,1)},base=P.store(),K=P.key(G);
    base.ct_acctgames['cc:'+D.ME].push(G);L.say(lost>=3&&P.rows.filter(r=>w[r.k].h).length===9,'TC-DR15v DENOMINATOR nine such games are read, '+lost+' of them got away, and the tenth is not',{});
    await launch({ct_acctgames:base.ct_acctgames,ct_spots:kept({g:{...base.ct_spots.g,[K]:{a:0,b:0,m:[]}},w})},'place','kunal761',()=>{window.__at=[];const f=()=>{const a=document.querySelector('[data-ct="away"]'),s=document.querySelector('[data-ct="spot"]');if(a&&s){const k=[a.getAttribute('data-state'),(a.querySelector('[data-ct="away-side"]')||{}).textContent,Math.round(a.getBoundingClientRect().height),Math.round(s.getBoundingClientRect().top)].join('|'),L=window.__at;if(L[L.length-1]!==k)L.push(k);}requestAnimationFrame(f);};requestAnimationFrame(f);});
    await openPage();await b.page.waitForFunction(()=>{const a=document.querySelector('[data-ct="away"]');return !!a&&a.getAttribute('data-state')==='on'&&/Both colors/.test(a.textContent);},null,{timeout:60000}).catch(()=>{});await b.settle(500);
    const at=(await b.page.evaluate(()=>window.__at)).map(x=>x.split('|')),m=await b.page.evaluate(D.READ,['[data-ct="away"]','away']),st=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_spots')).w),go=await b.page.evaluate(()=>window.__go.slice());
    L.say(at.length>=2&&at[0][0]==='reading'&&/^44 of 45 read$/.test(at[0][1])&&at[at.length-1][0]==='on'&&/^10 games: /.test((m&&m.n)||''),'TC-DR15v the card\'s place is there from the start and says "'+(at[0]&&at[0][1])+'", and the tenth makes the card: "'+(m&&m.n)+'"',{at});
    L.say(at.length>=2&&new Set(at.map(x=>x[2]+' '+x[3])).size===1,'TC-DR15v the card is as tall before as after ('+at.map(x=>x[2]).join(', ')+') and the spot under it stands where it stood ('+at.map(x=>x[3]).join(', ')+')',{});
    L.say(!!st[K]&&st[K].n===13&&Array.isArray(st[K].h)&&st[K].h.length===1&&go.length>=3&&new Set(go).size===1,'TC-DR15w the one that was not read is read by one engine, in '+go.length+' searches, and kept as a win: '+JSON.stringify(st[K]),{});
    await b.open();await b.tile('Review');await b.settle(500);await openPage();await b.settle(2500);const again=await b.page.evaluate(()=>({go:(window.__go||[]).length,st:document.querySelector('[data-ct="away"]')&&document.querySelector('[data-ct="away"]').getAttribute('data-state')}));L.say(again.go===0&&again.st==='on','TC-DR15w the next visit asks for none of it again ('+again.go+' searches)',again);await done('place');}
   // ── x: a review stops the reading; nine games make no card
   if(PART('x')){const rv=D.review(E,'quiet'),q=P.find('quiet').slice(-1)[0],N=()=>b.page.evaluate(()=>{try{return Object.keys(JSON.parse(localStorage.getItem('ct_spots')).w).length;}catch(e){return -1;}});
    await launch({ct_spots:kept({w:{}}),ct_evalcache:{[rv.key]:rv.entry}},'stop');await openPage();await b.page.waitForFunction(()=>{try{return Object.keys(JSON.parse(localStorage.getItem('ct_spots')).w).length>=4;}catch(e){return false;}},null,{timeout:60000}).catch(()=>{});
    await b.tapCt('spots-back',400);await b.page.locator('[data-ct="game-row"]').filter({hasText:q.white}).first().click();await b.settle(400);const sum=await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:60000}).then(()=>true,()=>false);
    const n0=await N();await b.settle(4000);const n1=await N();L.say(sum&&n0>=4&&n0<P.games.length&&n1===n0,'TC-DR15x a review he opens stops the reading: '+n0+' of '+P.games.length+' games were read when it came up, and '+n1+' four seconds later',{});
    await b.tapCt('rev-summary-back',700);await openPage();await b.page.waitForFunction((n)=>{try{return Object.keys(JSON.parse(localStorage.getItem('ct_spots')).w).length>n;}catch(e){return false;}},n1,{timeout:60000}).catch(()=>{});const n2=await N();L.say(n2>n1,'TC-DR15x back on the page it goes on ('+n2+')',{});await done('stop');
    const few=['won','slip','slipB'].flatMap(k=>P.find(k)),w9=Object.fromEntries(few.map(x=>[P.key(x),P.W[P.key(x)]]));L.say(few.length===9&&few.every(x=>w9[P.key(x)].h),'TC-DR15x DENOMINATOR nine games, he was three pawns ahead in all of them, four got away',{});
    await launch({ct_acctgames:{['cc:'+D.ME]:few.map(({kind,...x})=>x)},ct_spots:kept({g:{},w:w9})},'nine');await b.page.evaluate(()=>window.__ctSpots());await b.page.waitForFunction(()=>/From your 9 games|Not enough games/.test((document.querySelector('[data-ct="spots"]')||{}).textContent||''),null,{timeout:30000}).catch(()=>{});await b.settle(1500);
    const z=await b.page.evaluate(()=>({away:!!document.querySelector('[data-ct="away"]'),t:(document.querySelector('[data-ct="spots"]')||{}).innerText}));L.say(!z.away&&/9 games|Not enough games/.test(z.t||''),'TC-DR15x a player with nine games has no such card',{t:(z.t||'').slice(0,160)});await done('nine');}
  }catch(e){L.say(false,'TC-DR15 the page: stopped before its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220),{});if(b)await b.close().catch(()=>{});b=null;}
 }
},'606-wins-that-got-away-are-counted-from-your-own-games');
