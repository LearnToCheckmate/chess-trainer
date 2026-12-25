'use strict';
// gates/regress/587-strategy-ends-with-your-turn-the-last-six.js - THE LAST SIX IDEAS OF STRATEGY END WITH HIS TURN: the center (1), the bishop pair (5), doubled pawns (11), a knight on the rim (12), good and bad
// bishops (14) and space (15). US-R402 / TC-TS14a..z.
//
// WHY [batch 18 #557 B10; jobs/strategy-your-turn-the-last-six-ideas-2026-12-23 (TS14); his answer A on question 278, 3:49pm ET Wed 23 Dec 2026: 'yes, all 18 ideas end with your turn']: TS12 made the turn itself
// and the first five ideas (gate 585, where every line below is explained), TS13 seven more (gate 586); this job adds the last six starts, their words and their tables, and changes nothing of the page.
// ITS CLOSE is TS12's: (1) each turn is played to its goal twice, along the engine's best line and along another good one, and one slip gets its sentence and is not played; (2) each start is checked on the job's
// record (claude/agents/ts14/tables/: every move of every position with the engine's score, and which turns are one good decision); (3) a reply within a second, the board's box the same reading and playing, at his
// size, 375 by 667, 320 by 568 and sideways; (4) leaving and coming back keeps the place; (5) his look in the gallery set (the gallery job's, not read here).
// THE LINES ARE gates/drive/strategy-turn.js's, the ones gate 585 asks of the first five:
//  in node (block rows): TC-TS14a the six turns are there; b each is played to its goal twice; c one slip is refused with a sentence whose reply is legal; d the whole of each turn, every position he can reach;
//  e what a refusal says of the board is true of it, and the goal is on the board at every end; f every claim of a turn's own words holds.
//  with the engine (block engine, one thread, depth 18): TC-TS14g the moves that keep the goal are its best, the next is worse by a pawn or more, after a slip the goal is gone, Black's answers give nothing away.
//  on the screen (block screen), at 375x761 with his insets, 375x667, 320x568, 320x520, 812x375 with the real insets, 820x1180, the two shorter upright iPads (810x1080, 768x1024), and those two in Safari (810x1010, 768x954): TC-TS14h..t, w, x and z as TC-TS12h..t, w, x and z.
// THE ENGINE BRANCH: as gate 585 - the page runs no engine in a turn, every launch passes ct_pool '3', and the block 'engine' asks the repository's own Stockfish in node.
// KNOW ITS LIMIT: as gate 585. Whether a start is the BEST lesson of its idea is his look. These ideas win slowly in a real game: the goal here is the first thing they win (1, 5, 12: a piece), or one good
// decision (11: which piece takes back; 14: which square threatens mate; 15: which pawn shuts the bishop in), and the record says so for each.
// CONTROLS: the breaks of its two proof files (gates/pairs/jobs/strategy-your-turn-the-last-six-ideas-2026-12-23*.json); those of the judge have run in Node (the lines under this), the browser's have not (24 Dec 2026).
// CONTROL-ASSERTIONS-IN: gates/drive/strategy-turn.js
// CT_G587_BLOCKS=rows,engine,screen, CT_G587_GEOS=<kunal761,w375h667,se,w320h520,side-ins,tablet,ipad810,ipad768,ipad810s,ipad768s> and CT_G587_IDEAS=<1,5,...> narrow a run (a subset is never the whole gate); CT_G587_SHOTS=<dir> writes pictures.
// CONTROL-RECORD: bcf0156f 2026-12-24 total=31 red=2 scope=env:CT_G587_BLOCKS=rows,trial:c14ac9be57ab how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/strategy-your-turn-the-last-six-ideas-2026-12-23--the-judge.json, break one-order-of-the-bishops-alone-is-taken: the second good order (the other bishop first) is refused, though the engine holds it as good as the first - red: TC-TS14d, TC-TS14f; the code as it stands 31 of 31 in the same scope
const L=require('../lib');
const men=(g,c,t)=>g.board.flat().filter(p=>p&&p.c===c&&p.t===t).length;
/* white to move in g would give mate on the square s */
const mateOn=(E,g,s)=>{const h={...g,turn:'w',ep:null};return E.getLegal(h).some(m=>'abcdefgh'[m.tc]+(8-m.tr)===s&&E.getStatus(E.makeMove(h,m))==='checkmate');};
/* wherever the black bishop goes from here, White takes it there at once (by: with which of his men; any where it is not said) */
const nowhere=(E,g,by)=>{const b={...g,turn:'b',ep:null};const m=E.getLegal(b).filter(x=>g.board[x.fr][x.fc].t==='b');return m.length>0&&m.every(x=>{const h=E.makeMove(b,x);return E.getLegal(h).some(y=>y.tr===x.tr&&y.tc===x.tc&&(!by||by.includes(h.board[y.fr][y.fc].t)));});};
const TURN=require('../drive/strategy-turn')({gate:'587',code:'TS14',words:'last six ideas',ideas:[1,5,11,12,14,15],keep:5,
 goals:({E})=>({
  1:(g)=>men(g,'b','n')+men(g,'b','b')===3,                                          /* he had four: one of them is gone */
  5:(g)=>men(g,'b','n')===0,12:(g)=>men(g,'b','n')===0,                              /* the knight is gone */
  11:(g)=>!!g.board[5][5]&&g.board[5][5].c==='w'&&'qr'.includes(g.board[5][5].t)&&men(g,'w','p')===6&&[0,1,2,3,4,5,6,7].every(c=>g.board.filter(r=>r[c]&&r[c].c==='w'&&r[c].t==='p').length<2),   /* a piece took back on f3, and no file holds two of White's pawns */
  14:(g)=>mateOn(E,g,'g7'),15:(g)=>nowhere(E,g,'pn')&&E.getLegal({...g,turn:'w',ep:null}).some(m=>g.board[m.fr][m.fc].t==='p'&&(g.board[m.tr][m.tc]||{}).t==='b')}),
 says:({E,sq,find,cheb,asBlack,bearsL,at,is})=>{
  const canHit=(g,q)=>E.getLegal(asBlack(g)).some(m=>m.tr===q.r&&m.tc===q.c);
  const canTake=(g,q)=>E.getLegal(g).some(m=>m.tr===q.r&&m.tc===q.c);const goes=(g,u)=>E.getLegal(asBlack(g)).some(m=>E.turnUci(m)===u);
  const hits=(g,p)=>[-1,1].map(d=>(g.board[p.r-1]||[])[p.c+d]).filter(x=>x&&x.c==='b'&&(x.t==='n'||x.t==='b')).map(x=>x.t);   /* the black minor pieces a white pawn on p attacks */
  const pushes=(g)=>E.getLegal(g).filter(m=>g.board[m.fr][m.fc].t==='p'&&m.fc===m.tc).map(m=>hits(E.makeMove(g,m),{r:m.tr,c:m.tc}));
  const fewer=(g1,g2,t)=>men(g1,'w',t)-men(g2,'w',t);
  const to=(g1,g2)=>{if(!g1||!g2)return null;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=g2.board[r][c],o=g1.board[r][c];if(p&&p.c==='b'&&!(o&&o.c==='b'&&o.t===p.t))return {r,c,t:p.t};}return null;};   /* the piece Black has just moved, where it stands now */
  return [
   ['steps',/the bishop has stepped away, and a push hits only the knight now/,'a push that hits the knight alone',(g2)=>{const p=g2?pushes(g2):[];return p.some(h=>h.join()==='n')&&!p.some(h=>h.length>1)?'':'a push still hits two pieces, or none hits the knight';}],
   ['pawnup',/the bishop has got away, a pawn ahead/,'the bishop safe, a pawn ahead',(g2,g1)=>{const q=to(g1,g2);return q&&q.t==='b'&&!canTake(g2,q)&&men(g2,'b','p')-men(g2,'w','p')===1?'':'the bishop can be taken, or Black is not a pawn ahead';}],
   ['second',/and has won a second pawn/,'two pawns ahead',(g2)=>g2&&men(g2,'b','p')-men(g2,'w','p')===2?'':'Black is not two pawns ahead'],
   ['away',/the (bishop|knight) has got away/,'the piece that got away is safe',(g2,g1,x)=>{const q=to(g1,g2);return q&&q.t===(/the knight has/.test(x.body)?'n':'b')&&!canTake(g2,q)?'':'it can be taken where it went';}],
   ['hits',/and hits your bishop/,'the bishop hit by a pawn',(g2,g1)=>{const q=to(g1,g2);return q&&q.t==='p'&&[-1,1].some(d=>{const p=(g2.board[q.r+1]||[])[q.c+d];return !!p&&p.c==='w'&&p.t==='b';})?'':'no black pawn hits a white bishop';}],
   ['center',/now Black has a pawn in the center too/,'a black pawn on e5',(g2)=>g2&&is(g2,'e5','b','p')?'':'no black pawn on e5'],
   ['g6',/from g6 it can guard the knight/,'the bishop that can guard from g6',(g2)=>g2&&goes(g2,'f5g6')&&find(g2,'b','n').length===1&&bearsL(g2,at('g6'),find(g2,'b','n')[0],true)?'':'it cannot go to g6, or does not guard the knight from there'],
   ['f7',/from f7 it can guard the knight/,'the bishop that can guard from f7',(g2)=>g2&&goes(g2,'e6f7')&&find(g2,'b','n').length===1&&bearsL(g2,at('f7'),find(g2,'b','n')[0],true)?'':'it cannot go to f7, or does not guard the knight from there'],
   ['guard',/his bishop guards the knight now/,'the knight guarded by the bishop',(g2)=>g2&&find(g2,'b','n').length===1&&find(g2,'b','b').some(b=>bearsL(g2,b,find(g2,'b','n')[0],true))?'':'no black bishop guards the knight'],
   ['bishop',/and takes a bishop/,'a bishop taken',(g2,g1)=>fewer(g1,g2,'b')===1?'':'no white bishop was taken'],
   ['rook',/and takes the rook/,'the rook taken',(g2,g1)=>fewer(g1,g2,'r')===1?'':'no white rook was taken'],
   ['nothing',/the bishop gets away, and your knight is gone for nothing/,'the bishop gone and no knight',(g2,g1)=>{const q=to(g1,g2);return q&&q.t==='b'&&men(g2,'w','n')===0&&men(g2,'b','b')===2&&men(g2,'w','b')===1?'':'the count of the pieces says otherwise';}],
   ['front',/the pawn in front of your king is gone/,'no pawn before the king',(g2)=>{const k=g2&&find(g2,'w','k')[0];return k&&!is(g2,sq(k.r-1,k.c),'w','p')?'':'a pawn stands in front of the king';}],
   ['mate',/and threatens mate on g2/,'mate threatened on g2',(g2)=>{const h=g2&&asBlack(g2);return h&&E.getLegal(h).some(m=>sq(m.tr,m.tc)==='g2'&&E.getStatus(E.makeMove(h,m))==='checkmate')?'':'no black move mates on g2';}],
   ['c6',/now c6 is free, and the knight can go back/,'the knight that can go to c6',(g2)=>g2&&goes(g2,'a5c6')?'':'it cannot go to c6'],
   ['back',/now the bishop can go back to (h7|f7)/,'the bishop that can go back',(g2,g1,x)=>g2&&goes(g2,'g6'+/back to (h7|f7)/.exec(x.body)[1])?'':'it cannot go there'],
   ['g7f8',/his queen guards (g7|f8) from there/,'the queen that guards the square',(g2,g1,x)=>{const q=g2&&find(g2,'b','q')[0],t=at(/guards (g7|f8)/.exec(x.body)[1]);return q&&(bearsL(g2,q,t,true)||bearsL(g2,q,t,false))?'':'the queen does not reach it';}],
   ['e1',/now your rook on e1 is hit/,'the rook on e1 hit',(g2)=>g2&&is(g2,'e1','w','r')&&canHit(g2,at('e1'))?'':'no black piece can take on e1'],
   ['apawn',/and takes a pawn/,'a pawn taken',(g2,g1)=>fewer(g1,g2,'p')===1?'':'no white pawn was taken'],
  ];},
 claims:({E,rc,sq,find,cheb,inSquare,facing,material,asBlack,judgeAll,playLine,whole,mainEnd,pushes,ends,bearsN,bearsL,at,is,never})=>{
  const after=(T,u)=>E.turnAt(T,[u]);const first=(T)=>judgeAll(T,[]).acc.map(x=>x.u).sort().join(' ');
  const side=(g,c)=>[0,1,2,3,4,5,6,7].filter(f=>g.board.filter(r=>r[f]&&r[f].c===c&&r[f].t==='p').length>1);   /* the files on which a side has two pawns */
  const jumps=(s)=>{const a=at(s),o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(bearsN(a,{r,c}))o.push(sq(r,c));return o.sort();};   /* the squares a knight on s can go to on an empty board */
  const mates=(g,s)=>mateOn(E,g,s);   /* White would give mate on s, were it his move */
  const light=(s)=>{const q=at(s);return (q.r+q.c)%2===0;};   /* a light square: a8 is one */
  const pawnHits=(g,s)=>{const p=at(s);return [-1,1].map(d=>(g.board[p.r-1]||[])[p.c+d]?sq(p.r-1,p.c+d):null).filter(Boolean);};   /* what a white pawn on s attacks, where something stands there */
  return {
  1:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Your pawns on d4 and e4 rule the center/,(g)=>is(g,'d4','w','p')&&is(g,'e4','w','p')&&!['d5','e5','d4','e4'].some(s=>is(g,s,'b','p')||is(g,s,'b','n')||is(g,s,'b','b'))],
     ['say',/a black bishop and a black knight stand within their reach/,(g)=>is(g,'d6','b','b')&&is(g,'f6','b','n')],['say',/One push hits them both/,(g,T)=>{const a=judgeAll(T,[]).acc;return a.length===1&&is(g,a[0].u.slice(0,2),'w','p')&&a[0].u[0]===a[0].u[2]&&pawnHits(after(T,a[0].u),a[0].u.slice(2,4)).join()==='d6,f6';}],
     ['hint',/it attacks the bishop on d6 and the knight on f6 at the same time/,(g)=>is(g,'d6','b','b')&&is(g,'f6','b','n')],['won',/Black could save only one of the two/,(g,T)=>ends(T).every(e=>men(e,'b','n')+men(e,'b','b')===3)],
     ['won',/so a piece is yours/,(g,T)=>ends(T).every(e=>material(e)-material(g)>=2)]],
  5:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/A black knight has gone to the edge of the board/,(g)=>is(g,'h5','b','n')],
     ['say',/One bishop can attack it there while the other covers the squares it would run to/,(g)=>bearsL(g,at('e2'),at('h5'),true)&&jumps('h5').every(s=>bearsL(g,at('e5'),at(s),true))],
     ['hint',/Put one bishop on e5 and the other on e2, in either order/,(g,T)=>first(T)==='c3e5 f1e2'],['hint',/From e5 it covers every square the knight can reach/,(g)=>jumps('h5').join()==='f4,f6,g3,g7'&&jumps('h5').every(s=>bearsL(g,at('e5'),at(s),true))],
     ['won',/The knight is yours/,(g,T)=>ends(T).every(e=>men(e,'b','n')===0)],['won',/Two bishops cover squares of both colors/,(g,T)=>find(g,'w','b').length===2&&new Set(find(g,'w','b').map(b=>(b.r+b.c)%2)).size===2&&ends(T).every(e=>men(e,'w','b')===2)]],
  11:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Black has just taken your knight on f3/,(g)=>is(g,'f3','b','b')&&men(g,'w','n')===0&&material(g)<0],
     ['say',/The queen, the rook or the g-pawn can take back/,(g)=>E.getLegal(g).filter(m=>sq(m.tr,m.tc)==='f3').map(m=>g.board[m.fr][m.fc].t+sq(m.fr,m.fc)).sort().join()==='pg2,qd1,re3'],
     ['say',/the pawn would leave you with two pawns on one file/,(g,T)=>side(g,'w').length===0&&side(after(T,'g2f3'),'w').join()==='5'],['hint',/the g-pawn is needed in front of your king/,(g)=>is(g,'g1','w','k')&&is(g,'g2','w','p')],
     ['hint',/Take back with a piece/,(g,T)=>first(T)==='d1f3 e3f3'],['won',/Your pawns on f2, g2 and h2 still stand side by side in front of your king/,(g,T)=>ends(T).every(e=>is(e,'g1','w','k')&&['f2','g2','h2'].every(s=>is(e,s,'w','p')))]],
  12:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/A knight on the edge has four squares at most/,()=>['a','b','c','d','e','f','g','h'].every(f=>[1,8].every(r=>jumps(f+r).length<=4))&&[1,2,3,4,5,6,7,8].every(r=>['a','h'].every(f=>jumps(f+r).length<=4))],
     ['say',/your rook holds b3 and b7/,(g)=>is(g,'b1','w','r')&&['b3','b7'].every(s=>bearsL(g,at('b1'),at(s),false))],['say',/your bishop c4/,(g)=>is(g,'d3','w','b')&&bearsL(g,at('d3'),at('c4'),true)],['say',/his own pawn stands on c6/,(g)=>is(g,'c6','b','p')],
     ['say',/This one has none/,(g)=>is(g,'a5','b','n')&&jumps('a5').join()==='b3,b7,c4,c6'],['hint',/The bishop can do it, and so can the queen/,(g,T)=>[...new Set(judgeAll(T,[]).acc.map(x=>g.board[rc(x.u)[0]][rc(x.u)[1]].t))].sort().join()==='b,q'],
     ['hint',/a push to c5 would free the square c6/,(g)=>E.getLegal(asBlack(g)).some(m=>E.turnUci(m)==='c6c5')],['won',/On the edge it had four squares to go to/,(g,T)=>jumps('a5').length===4&&ends(T).every(e=>men(e,'b','n')===0)],['won',/In the middle of the board a knight has eight/,()=>['d4','d5','e4','e5'].every(s=>jumps(s).length===8)]],
  14:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Your bishop on h6 holds g7 and f8/,(g)=>is(g,'h6','w','b')&&['g7','f8'].every(s=>bearsL(g,at('h6'),at(s),true))],['say',/His bishop on d7 stands behind its own pawns/,(g)=>is(g,'d7','b','b')&&is(g,'e6','b','p')&&is(g,'d5','b','p')],
     ['say',/can never guard a dark square/,(g)=>find(g,'b','b').length===1&&light('d7')],
     ['say',/From where does your queen threaten mate/,(g,T)=>{const a=judgeAll(T,[]).acc;return a.length>1&&a.every(x=>g.board[rc(x.u)[0]][rc(x.u)[1]].t==='q'&&!light(x.u.slice(2,4))&&mates(after(T,x.u),'g7'))&&!mates(g,'g7');}],
     ['hint',/on the long diagonal from a1 to h8. She can get there in one move/,(g,T)=>judgeAll(T,[]).acc.every(x=>{const q=at(x.u.slice(2,4));return q.r+q.c===7;})],
     ['hint',/not to c3: the rook on c8 looks at it/,(g,T)=>is(g,'c8','b','r')&&bearsL(g,at('c8'),at('c3'),false)&&E.getLegal(g).some(m=>g.board[m.fr][m.fc].t==='q'&&sq(m.tr,m.tc)==='c3')&&!judgeAll(T,[]).acc.some(x=>x.u.slice(2,4)==='c3')],
     ['won',/Mate on g7 is threatened/,(g,T)=>ends(T).every(e=>mates(e,'g7'))],['won',/the pawns on d5, e6 and f5 stand on its color/,(g)=>light('d7')&&['d5','e6','f5'].every(s=>is(g,s,'b','p')&&light(s))]],
  15:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Your pawns have taken so much room/,(g)=>['c4','d4','e4','f4','g4','h4'].every(s=>is(g,s,'w','p'))&&material(g)===0],
     ['say',/the black bishop on g6 has no safe square left/,(g)=>is(g,'g6','b','b')&&nowhere(E,g)],
     ['say',/before Black opens a door for it with a pawn move/,(g)=>[['h7h6','g6h7'],['h7h5','g6h7'],['f7f6','g6f7']].every(([u,v])=>{const b=asBlack(g),h=E.makeMove(b,E.uciToMove(b,u)),c=asBlack(h),m=E.getLegal(c).find(x=>E.turnUci(x)===v);return !!m&&!E.getLegal(E.makeMove(c,m)).some(y=>sq(y.tr,y.tc)===v.slice(2));})],
     ['hint',/The h-pawn can do it from h5 and the f-pawn from f5/,(g,T)=>first(T)==='f4f5 h4h5'&&['h4h5','f4f5'].every(u=>pawnHits(after(T,u),u.slice(2,4)).includes('g6'))],
     ['won',/The bishop is trapped: a pawn or your knight takes it wherever it goes/,(g,T)=>ends(T).every(e=>nowhere(E,e,'pn'))]]
  };}
});
L.run(()=>TURN.run(),'587-strategy-ends-with-your-turn-the-last-six');
