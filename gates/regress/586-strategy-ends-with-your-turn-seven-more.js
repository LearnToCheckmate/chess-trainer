'use strict';
// gates/regress/586-strategy-ends-with-your-turn-seven-more.js - SEVEN MORE IDEAS OF STRATEGY END WITH HIS TURN: develop and castle (2), king safety (6), rooks on the seventh (7), the queen stays home early (10),
// rooks behind passed pawns (13), connected passed pawns (17) and the active king (18). US-R401 / TC-TS13a..z.
//
// WHY [batch 18 #557 B14; jobs/strategy-your-turn-seven-more-ideas-2026-12-23 (TS13); his answer A on question 278, 3:49pm ET Wed 23 Dec 2026: 'yes, all 18 ideas end with your turn']: TS12 made the turn itself
// and the first five ideas (gate 585, where every line below is explained); this job adds seven starts, their words and their tables, and changes nothing of the page.
// ITS CLOSE is TS12's: (1) each turn is played to its goal twice, along the engine's best line and along another good one, and one slip gets its sentence; (2) each start is checked on the job's record
// (claude/agents/ts13/tables/: every move of every position with the engine's score); (3) a reply within a second, the board's box the same reading and playing, at his size, 375 by 667, 320 by 568 and sideways;
// (4) leaving and coming back keeps the place; (5) his look in the gallery set (the gallery job's, not read here).
// THE LINES ARE gates/drive/strategy-turn.js's, the ones gate 585 asks of the first five:
//  in node (block rows): TC-TS13a the seven turns are there; b each is played to its goal twice; c one slip is refused with a sentence whose reply is legal; d the whole of each turn, every position he can reach;
//  e what a refusal says of the board is true of it, and the goal is on the board at every end; f every claim of a turn's own words holds.
//  with the engine (block engine, one thread, depth 18): TC-TS13g the moves that keep the goal are its best, the next is worse by a pawn or more, after a slip the goal is gone, Black's answers give nothing away.
//  on the screen (block screen), at 375x761 with his insets, 375x667, 320x568, 320x520, 812x375 with the real insets, 820x1180, and the two shorter upright iPads (810x1080, 768x1024): TC-TS13h..t, w and z as TC-TS12h..t, w and z.
// THE ENGINE BRANCH: as gate 585 - the page runs no engine in a turn, every launch passes ct_pool '3', and the block 'engine' asks the repository's own Stockfish in node.
// CONTROLS: gates/pairs/jobs/strategy-your-turn-seven-more-ideas-2026-12-23--the-judge.json (one castling alone is taken; the black king stands nearer; taking the knight is called right) and the
// file of the same name without --the-judge (a slip is refused without a word). Those of the judge have run in Node (the lines under this); the browser's has not (24 Dec 2026).
// KNOW ITS LIMIT: as gate 585. Whether a start is the BEST lesson of its idea is his look.
// CONTROL-ASSERTIONS-IN: gates/drive/strategy-turn.js
// CT_G586_BLOCKS=rows,engine,screen, CT_G586_GEOS=<kunal761,w375h667,se,w320h520,side-ins,tablet,ipad810,ipad768> and CT_G586_IDEAS=<2,6,...> narrow a run (a subset is never the whole gate); CT_G586_SHOTS=<dir> writes pictures.
// CONTROL-RECORD: bcf0156f 2026-12-24 total=36 red=3 scope=env:CT_G586_BLOCKS=rows,trial:23002e7f8fd6 how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/strategy-your-turn-seven-more-ideas-2026-12-23--the-judge.json, break one-castling-alone-is-taken: castling long is refused, though it saves the king and the bishop as well as castling short - red: TC-TS13b, TC-TS13e, TC-TS13f; the code as it stands 36 of 36 in the same scope
const L=require('../lib');
const rook7=(g)=>g.board[1].filter(p=>p&&p.c==='w'&&p.t==='r').length;
/* a white rook behind the black passed pawn: on its file, on the side it comes from, nothing between them */
const behind=(g)=>{for(let r=1;r<7;r++)for(let c=0;c<8;c++){const p=g.board[r][c];if(!p||p.c!=='b'||p.t!=='p')continue;for(let q=r-1;q>=0;q--){const x=g.board[q][c];if(!x)continue;if(x.c==='w'&&x.t==='r')return true;break;}}return false;};
const TURN=require('../drive/strategy-turn')({gate:'586',code:'TS13',words:'seven more ideas',ideas:[2,6,7,10,13,17,18],keep:18,
 goals:({find,E,material})=>{const queened=(g)=>find(g,'w','q').length===1&&!(g.turn==='b'&&E.getLegal(g).some(m=>g.board[m.tr][m.tc]&&g.board[m.tr][m.tc].t==='q'));
  /* castled: the king stands on g1 or c1 with a rook beside it on the side it came from */
  const castled=(g)=>{const k=find(g,'w','k')[0],R=(c)=>!!g.board[7][c]&&g.board[7][c].c==='w'&&g.board[7][c].t==='r';return !!k&&k.r===7&&((k.c===6&&R(5))||(k.c===2&&R(3)));};
  return {2:castled,6:castled,7:(g)=>rook7(g)===2,10:(g)=>material(g)>=2,13:behind,17:queened,18:(g)=>find(g,'b','p').length===0};},
 says:({E,sq,find,cheb,material,asBlack,at,is,bearsL,bearsN})=>[
  ['out',/his rook on h8 has a way out now/,'the rook on h8 let out',(g2)=>g2&&is(g2,'h8','b','r')&&E.getLegal(asBlack(g2)).filter(m=>m.fr===0&&m.fc===7).length>=2?'':'the rook on h8 is still shut in'],
  ['g7',/his king gets room on g7, and the rook is coming out/,'room for the king on g7',(g2)=>g2&&is(g2,'h8','b','r')&&E.getLegal(asBlack(g2)).some(m=>g2.board[m.fr][m.fc].t==='k'&&sq(m.tr,m.tc)==='g7')?'':'the king cannot go to g7'],
  ['trade',/he trades the bishop for your knight/,'the bishop traded for the knight',(g2,g1)=>g2&&is(g1,'f3','w','n')&&is(g2,'f3','b','b')&&E.getLegal(g2).some(m=>sq(m.tr,m.tc)==='f3')?'':'no trade on f3'],
  ['guardB',/his knight guards the bishop now/,'the bishop guarded by a knight',(g2,g1)=>g2&&is(g2,'g4','b','b')&&find(g2,'b','n').some(p=>bearsN(p,at('g4')))&&!find(g1,'b','n').some(p=>bearsN(p,at('g4')))?'':'no knight has come to guard g4'],
  ['e5',/his knight guards e5 now/,'e5 guarded by a knight',(g2,g1)=>g2&&find(g2,'b','n').some(p=>bearsN(p,at('e5')))&&!find(g1,'b','n').some(p=>bearsN(p,at('e5')))?'':'no knight has come to guard e5'],
  ['apawn',/ and takes a pawn/,'a pawn taken',(g2,g1)=>g2&&material(g2)===material(g1)-1?'':'no pawn was taken'],
  ['away',/his bishop gets away/,'the bishop away from g4',(g2,g1)=>{if(!g2||!is(g1,'g4','b','b')||is(g2,'g4','b','b'))return 'the bishop has not left g4';return E.getLegal(g2).filter(m=>g2.board[m.tr][m.tc]&&g2.board[m.tr][m.tc].t==='b'&&(m.tr+m.tc)%2===0).every(m=>E.getLegal(E.makeMove(g2,m)).some(z=>z.tr===m.tr&&z.tc===m.tc))?'':'the bishop can be taken for nothing';}],
  ['reach',/his queen is out of your knight\u2019s reach/,'the queen out of the knights\' reach',(g2)=>{const q=g2&&find(g2,'b','q')[0];return q&&find(g2,'w','n').every(k=>E.getLegal(g2).filter(m=>m.fr===k.r&&m.fc===k.c).every(m=>!bearsN({r:m.tr,c:m.tc},q)))?'':'a knight move hits her';}],
  ['hit2',/ and hits your knight and your bishop/,'the knight and the bishop hit at once',(g2)=>g2&&E.getLegal(asBlack(g2)).some(a=>g2.board[a.tr][a.tc]&&g2.board[a.tr][a.tc].t==='n'&&g2.board[a.fr][a.fc].t==='p'&&E.getLegal(asBlack(g2)).some(z=>z.fr===a.fr&&z.fc===a.fc&&g2.board[z.tr][z.tc]&&g2.board[z.tr][z.tc].t==='b'))?'':'no pawn hits both'],
  ['hitB',/ and hits your bishop/,'the bishop hit',(g2)=>g2&&E.getLegal(asBlack(g2)).some(m=>g2.board[m.tr][m.tc]&&g2.board[m.tr][m.tc].t==='b'&&g2.board[m.fr][m.fc].t==='p')?'':'no pawn hits a bishop'],
  ['hitN',/ and hits your knight/,'the knight hit',(g2)=>g2&&E.getLegal(asBlack(g2)).some(m=>g2.board[m.tr][m.tc]&&g2.board[m.tr][m.tc].t==='n')?'':'nothing hits a knight'],
  ['pinned',/your (?:bishop|knight) is pinned to your king and cannot get away/,'the pinned piece hit by a pawn',(g2)=>{const b=g2&&[...find(g2,'w','b'),...find(g2,'w','n')].find(p=>p.c===4&&p.r<7);return b&&!E.getLegal(g2).some(m=>m.fr===b.r&&m.fc===b.c)&&E.getLegal(asBlack(g2)).some(m=>m.tr===b.r&&m.tc===b.c&&g2.board[m.fr][m.fc].t==='p')?'':'the piece is not both hit by a pawn and pinned';}],
  ['never',/your king has moved, so it can never castle now/,'the king off its square',(g2)=>g2&&!is(g2,'e1','w','k')?'':'the king still stands on e1'],
  ['next',/his rook takes your queen next/,'the queen to be taken by a rook',(g2)=>g2&&E.getLegal(asBlack(g2)).some(m=>g2.board[m.fr][m.fc].t==='r'&&g2.board[m.tr][m.tc]&&g2.board[m.tr][m.tc].t==='q')&&!E.getLegal(g2).some(m=>g2.board[m.fr][m.fc].t==='q')?'':'the queen gets away, or no rook attacks her'],
  ['press',/both his rooks press on your bishop now/,'two rooks on the bishop\'s file',(g2)=>{const b=g2&&find(g2,'w','b')[0],R=g2?find(g2,'b','r'):[];return b&&R.length===2&&R.every(r=>r.c===b.c)&&R.some(r=>bearsL(g2,r,b,false))&&bearsL(g2,R[0],R[1],false)?'':'the rooks do not both stand behind each other on the bishop';}],
  ['rook',/ and hits your rook/,'the rook hit',(g2)=>g2&&E.getLegal(asBlack(g2)).some(m=>{const p=g2.board[m.tr][m.tc];return p&&p.c==='w'&&p.t==='r';})?'':'nothing of Black attacks a rook'],
  ['queen2',/ and hits your queen, the only guard your bishop has/,'the queen hit',(g2)=>{if(!g2)return 'no position';const q=find(g2,'w','q')[0],b=find(g2,'w','b')[0];const h=g2.board[b.r][b.c];const g3={...asBlack(g2),board:g2.board.map(r=>r.slice())};g3.board[b.r][b.c]={c:'b',t:'n'};
    return E.getLegal(asBlack(g2)).some(m=>m.tr===q.r&&m.tc===q.c)&&E.getLegal({...g3,turn:'w'}).filter(m=>m.tr===b.r&&m.tc===b.c).every(m=>g3.board[m.fr][m.fc].t==='q')?'':'the queen is not hit, or not the bishop\'s only guard';}],
  ['queen3',/the pawn is a queen/,'the pawn a queen',(g2)=>g2&&find(g2,'b','q').length===1&&find(g2,'b','p').every(p=>p.c!==0)?'':'no black queen'],
  ['near',/his king attacks a pawn now/,'the king beside a pawn',(g2)=>g2&&find(g2,'w','p').some(p=>cheb(p,find(g2,'b','k')[0])===1)?'':'the king is beside no pawn'],
  ['nearer',/his king comes nearer to the pawns/,'the king nearer to the pawns',(g2,g1)=>{const d=(g)=>Math.min(...find(g,'w','p').map(p=>cheb(p,find(g,'b','k')[0])));return g2&&d(g2)<d(g1)?'':'the king is no nearer';}],
  ['behind',/his rook attacks the pawn from behind/,'the rook behind a pawn',(g2)=>g2&&find(g2,'b','r').some(r=>find(g2,'w','p').some(p=>p.c===r.c&&r.r>p.r&&bearsL(g2,r,p,false)))?'':'no black rook behind a pawn'],
  ['guard',/his rook guards both squares where they become queens/,'the rook on the last rank',(g2)=>g2&&find(g2,'w','p').every(p=>find(g2,'b','r').some(r=>r.r===0&&bearsL(g2,r,{r:0,c:p.c},false)))?'':'the rook does not guard both squares']],
 claims:({E,rc,sq,find,cheb,inSquare,facing,material,asBlack,judgeAll,playLine,whole,mainEnd,pushes,ends,bearsN,bearsL,at,is,never})=>{
  const files=(g)=>[0,1,2,3,4,5,6,7].filter(c=>!g.board.some(r=>r[c]&&r[c].t==='p'));   /* the files with no pawn on them */
  const after=(T,u)=>E.turnAt(T,[u]);const play=(g,us)=>us.reduce((h,u)=>{const m=h&&E.uciToMove(h,u);return m?E.makeMove(h,m):null;},g);
  const home=(g)=>is(g,'a8','b','r')&&is(g,'b8','b','n')&&is(g,'e8','b','k')&&is(g,'f8','b','b')&&is(g,'g8','b','n')&&is(g,'h8','b','r');
  const keptMoves=(T)=>{const o=[];const q=[[]],seen=new Set();while(q.length){const mv=q.shift();const J=judgeAll(T,mv);const k=E.toFEN(J.g);if(seen.has(k))continue;seen.add(k);for(const j of J.acc){o.push({g:J.g,u:j.u,mv});if(!j.done)q.push([...mv,j.u,j.reply]);}}return o;};   /* every move a turn takes, with the position it is played in */
  return {
  7:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Two files are open/,(g)=>files(g).length===2&&files(g).join()==='2,3'],['say',/Black’s rook on h8 is still shut in/,(g)=>is(g,'h8','b','r')&&E.getLegal(asBlack(g)).filter(m=>m.fr===0&&m.fc===7).length<=1],
     ['say',/Send both your rooks to the seventh rank before it gets out/,(g,T)=>ends(T).every(e=>rook7(e)===2&&is(e,'h8','b','r'))],
     ['hint',/Either rook can go in first/,(g,T)=>{const a=judgeAll(T,[]).acc.map(x=>x.u);return a.length===2&&a.every(u=>/^[cd]1/.test(u)&&/[cd]7$/.test(u))&&new Set(a.map(u=>u.slice(0,2))).size===2;}],
     ['hint',/From c7 or d7 it looks along the whole rank at a7 and f7/,(g,T)=>judgeAll(T,[]).acc.every(x=>{const h=after(T,x.u),s=at(x.u.slice(2,4));return bearsL(h,s,at('a7'),false)&&bearsL(h,s,at('f7'),false)&&is(h,'a7','b','p')&&is(h,'f7','b','p');})],
     ['won',/Both rooks stand on the seventh rank/,(g,T)=>ends(T).every(e=>rook7(e)===2)],['won',/They attack a7 and f7 from the side/,(g,T)=>ends(T).every(e=>is(e,'a7','b','p')&&is(e,'f7','b','p')&&['a7','f7'].every(q=>find(e,'w','r').some(r=>r.r===1&&bearsL(e,r,at(q),false))))],
     ['won',/only the black king guards f7/,(g,T)=>ends(T).every(e=>{const b=find(e,'b','k')[0];if(cheb(b,at('f7'))!==1)return false;const h={...e,board:e.board.map(r=>r.slice()),turn:'b',ep:null};h.board[1][5]={c:'w',t:'n'};return !E.getLegal(h).some(m=>m.tr===1&&m.tc===5&&h.board[m.fr][m.fc].t!=='k');})]],
  10:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Black’s queen came out early and took a pawn on c4/,(g)=>is(g,'c4','b','q')&&home(g)&&material(g)===-1],
     ['say',/Hit her with a move that attacks something else too/,(g,T)=>judgeAll(T,[]).acc.every(x=>{const h=after(T,x.u),t=at(x.u.slice(2,4));const hit=E.getLegal({...h,turn:'w',ep:null}).filter(m=>m.fr===t.r&&m.fc===t.c&&h.board[m.tr][m.tc]&&h.board[m.tr][m.tc].t!=='p').map(m=>h.board[m.tr][m.tc].t);return hit.includes('q')&&hit.length>=2;})],
     ['say',/she has to run, and you win a piece/,(g,T)=>ends(T).every(e=>material(e)>=2)],
     ['hint',/One knight move attacks the queen and the bishop on g4 at once/,(g,T)=>judgeAll(T,[]).acc.every(x=>{const h={...after(T,x.u),turn:'w',ep:null},t=at(x.u.slice(2,4));return h.board[t.r][t.c].t==='n'&&['c4','g4'].every(q=>E.getLegal(h).some(m=>m.fr===t.r&&m.fc===t.c&&sq(m.tr,m.tc)===q));})&&is(g,'g4','b','b')],
     ['hint',/She can save only herself/,(g,T)=>judgeAll(T,[]).acc.every(x=>{const h=after(T,x.u);const Q=E.getLegal(h).filter(m=>h.board[m.fr][m.fc].t==='q');   /* wherever she goes, she is taken there or the bishop is, and nobody takes back */
       return Q.length>5&&Q.every(m=>{const k=E.makeMove(h,m),W=E.getLegal(k);if(W.some(z=>k.board[z.tr][z.tc]&&k.board[z.tr][z.tc].t==='q'))return true;const z=W.find(v=>sq(v.tr,v.tc)==='g4');return !!z&&!E.getLegal(E.makeMove(k,z)).some(v=>sq(v.tr,v.tc)==='g4');});})],
     ['won',/You won the bishop/,(g,T)=>find(g,'b','b').length===2&&ends(T).every(e=>find(e,'b','b').length===1&&material(e)>=2)]],
  13:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Black’s pawn is one step from becoming a queen/,(g)=>is(g,'a2','b','p')&&!g.board[7][0]],['say',/his knight stands there to be taken/,(g)=>E.getLegal(g).some(m=>E.turnUci(m)==='b4b5')&&is(g,'b5','b','n')],
     ['say',/Stop the pawn first: put your rook behind it/,(g,T)=>judgeAll(T,[]).no.some(x=>x.u==='b4b5'&&/a1=Q/.test(x.head+x.body))&&ends(T).every(behind)],
     ['hint',/From a4 your rook looks down the a-file at the pawn/,(g)=>{const h=play(g,['b4a4']);return !!h&&bearsL(h,at('a4'),at('a2'),false);}],['hint',/If the pawn goes to a1, the rook takes the new queen/,(g)=>{const h=play(g,['b4a4','a2a1q']);return !!h&&E.getLegal(h).some(m=>E.turnUci(m)==='a4a1');}],
     ['won',/Your rook stands behind the pawn and attacks it/,(g,T)=>ends(T).every(e=>behind(e)&&is(e,'a2','b','p')&&find(e,'w','r').some(r=>bearsL(e,r,at('a2'),false)))],['won',/If it steps to a1 you take the new queen/,(g,T)=>ends(T).every(e=>{const h=play({...e,turn:'b',ep:null},['a2a1q']);return !!h&&E.getLegal(h).some(m=>sq(m.tr,m.tc)==='a1');})]],
  17:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Your pawns on b6 and c5/,(g)=>is(g,'b6','w','p')&&is(g,'c5','w','p')&&find(g,'w','p').length===2],['say',/have no black pawn in their way/,(g)=>find(g,'b','p').length===0],['say',/one rook cannot stop both/,(g,T)=>find(g,'b','r').length===1&&ends(T).every(e=>find(e,'w','q').length===1)],
     ['say',/Push them and waste no move/,(g,T)=>keptMoves(T).every(x=>x.g.board[rc(x.u)[0]][rc(x.u)[1]].t==='p')&&judgeAll(T,[]).no.length>0],['hint',/Push a pawn every time/,(g,T)=>keptMoves(T).length>4&&keptMoves(T).every(x=>x.g.board[rc(x.u)[0]][rc(x.u)[1]].t==='p')],
     ['won',/You have a queen against a rook/,(g,T)=>ends(T).every(e=>find(e,'w','q').length===1&&find(e,'b','r').length===1&&find(e,'b','q').length===0)]],
  18:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/The queens are gone/,(g)=>find(g,'w','q').length+find(g,'b','q').length===0],['say',/take it before the black king gets there/,(g,T)=>ends(T).every(e=>find(e,'b','p').length===0)],
     ['hint',/Go up the board toward c5, one step each move/,(g,T)=>whole(T).goals.every(mv=>{const K=mv.filter((u,i)=>i%2===0);return K[K.length-2].slice(2,4)==='c5'&&K.every((u,i)=>i===0||+u[3]>+u[1]||u===K[K.length-1]);})],
     ['hint',/A single slow step lets the black king arrive in time/,(g,T)=>{let n=0;for(const x of keptMoves(T))for(const y of judgeAll(T,x.mv).no){n++;if(!/with best play it is a draw/.test(y.body))return false;}return n>10;}],
     ['won',/Your king won the pawn/,(g,T)=>whole(T).goals.every(mv=>/^c5b5$/.test(mv[mv.length-1]))],['won',/now your own pawn has a clear road/,(g,T)=>ends(T).every(e=>find(e,'w','p').length===1&&find(e,'b','p').length===0)]],
  2:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Your king is still in the middle/,(g)=>is(g,'e1','w','k')],
     ['say',/a black rook gives check along the open e-file/,(g)=>E.isInCheck(g.board,'w')&&files(g).includes(4)&&find(g,'b','r').some(r=>r.c===4&&bearsL(g,r,at('e1'),false))],
     ['say',/Block with a piece that comes out, then castle/,(g,T)=>judgeAll(T,[]).acc.every(x=>x.u[1]==='1'&&x.u[2]==='e'&&!'kq'.includes(g.board[rc(x.u)[0]][rc(x.u)[1]].t))&&whole(T).goals.every(mv=>mv.length>=3&&/^e1[gc]1$/.test(mv[mv.length-1]))],
     ['hint',/Your bishop can step between the rook and the king/,(g,T)=>judgeAll(T,[]).acc.every(x=>is(g,x.u.slice(0,2),'w','b')&&x.u.slice(2)==='e2')],
     ['hint',/That stops the check and clears the way to castle/,(g,T)=>judgeAll(T,[]).acc.every(x=>{const h={...after(T,x.u),turn:'w',ep:null};const M=E.getLegal(h).map(m=>E.turnUci(m));return !E.isInCheck(h.board,'w')&&M.includes('e1g1')&&M.includes('e1c1');})&&!E.getLegal(g).some(m=>/^e1[gc]1$/.test(E.turnUci(m)))],
     ['won',/Your king has castled and left the open file/,(g,T)=>ends(T).length>=2&&ends(T).every(e=>{const k=find(e,'w','k')[0];return k.r===7&&k.c!==4&&files(e).includes(4);})]],
  6:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/You are a bishop ahead/,(g)=>material(g)===3&&find(g,'w','b').length===1&&find(g,'b','b').length+find(g,'b','n').length===0],
     ['say',/it is pinned to your king on the open e-file/,(g)=>{const b=find(g,'w','b')[0];return b.c===4&&find(g,'w','k')[0].c===4&&!E.getLegal(g).some(m=>m.fr===b.r&&m.fc===b.c)&&!g.board.some(r=>r[4]&&r[4].t==='p');}],
     ['say',/a black pawn on f6 would win it/,(g)=>{const h=play(asBlack(g),['f7f6']);const b=find(g,'w','b')[0];return !!h&&E.getLegal(asBlack(h)).some(m=>h.board[m.fr][m.fc].t==='p'&&m.tr===b.r&&m.tc===b.c)&&!E.getLegal(h).some(m=>m.fr===b.r&&m.fc===b.c);}],
     ['hint',/Castle, to either side/,(g,T)=>{const a=judgeAll(T,[]).acc.map(x=>x.u).sort().join();return a==='e1c1,e1g1';}],['hint',/Once the king is off the e-file, the bishop can move again/,(g,T)=>judgeAll(T,[]).acc.every(x=>{const h={...after(T,x.u),turn:'w',ep:null};const b=find(h,'w','b')[0];return find(h,'w','k')[0].c!==4&&E.getLegal(h).some(m=>m.fr===b.r&&m.fc===b.c);})],
     ['won',/your bishop is free to move, so you keep the extra piece/,(g,T)=>ends(T).every(e=>{const h={...e,turn:'w',ep:null};const b=find(h,'w','b')[0];return !!b&&material(e)===3&&E.getLegal(h).some(m=>m.fr===b.r&&m.fc===b.c);})]],
/*MORE*/  };}
});
/* CASTLING BY THE KING ON HIS OWN ROOK (block rook; the final read of batch 18, puzzles-tactics-8): the main board castles when the king is tapped on his own rook, and in these two turns, whose goal is to castle, the
   same two taps only picked the rook up, without a word. TC-TS13x: "Get your king to safety", the king and then the rook on h1; TC-TS13y: "Castle your king", the block first, then the king and the rook on a1. A
   tap from the king to a rook he cannot castle with (the king is in check) still picks that rook up. */
const D=require('../drive/lesson'),E=require('../engine-extract');
async function rook(G){const P=G.k+': ',b=await L.launch(L.geoOpts(Object.assign({geo:G.geo,name:'g586-rook-'+G.k,store:{ct_pool:'3',ct_demodone:'1',ct_tacplace:{t:'strategy',m:0,s:5}}},G.realInsets?{realInsets:G.realInsets}:null)));
  // the men of White on his first rank, by the board as it is painted against the turn's own positions
  const pics=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('[data-ct="tactics-board"]')].find(e=>e.getBoundingClientRect().width>100);return g?[...g.children].slice(0,64).map(c=>{const m=c.querySelector('img');return m?(m.currentSrc||m.src).slice(-60):'';}):null;});
  const start=async(s)=>{await b.page.evaluate((n)=>{try{localStorage.setItem('ct_tacplace',JSON.stringify({t:'strategy',m:0,s:n}));}catch(e){}},s);await b.open();await D.states['tactics'](b);await b.settle(700);await b.tapCt('strat-turn-go',500);};
  const row1=(a)=>a.slice(56),said=()=>b.page.evaluate(()=>{const t=(k)=>{const e=[...document.querySelectorAll('[data-ct="'+k+'"]')].find(x=>x.getBoundingClientRect().height>0);return e?(e.innerText||'').replace(/\s+/g,' ').trim():'';};return {done:t('strat-done'),slip:t('strat-slip'),goal:t('strat-goal')};});
  let err='';const r={};
  try{await b.open();await start(5);const a0=await pics();await b.tapSq('e1');await b.settle(300);await b.tapSq('h1');await b.settle(900);const a1=await pics();r.x={a0,a1,w:await said()};
    await start(1);const c0=await pics();await b.tapSq('e1');await b.settle(300);await b.tapSq('h1');await b.settle(600);const c1=await pics();await b.tapSq('h1');await b.settle(300);await b.tapSq('f1');await b.settle(300);await b.tapSq('e2');await b.settle(1300);const c2=await pics();await b.tapSq('e1');await b.settle(300);await b.tapSq('a1');await b.settle(900);const c3=await pics();r.y={c0,c1,c2,c3,w:await said()};
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const X=r.x,Y=r.y,K=X&&X.a0&&X.a0[60],R=X&&X.a0&&X.a0[63];
  L.say(!err&&!!K&&!!R&&K!==R&&X.a1[62]===K&&X.a1[61]===R&&!X.a1[60]&&!X.a1[63]&&/^\u2713 Goal reached!/.test(X.w.done),P+'TC-TS13x "Get your king to safety": the king tapped on his own rook on h1 castles, and the goal is reached ("'+(X&&X.w.done.slice(0,60))+'")'+(err?' ('+err+')':''),X&&X.w);
  L.say(!err&&!!Y&&Y.c1.join()===Y.c0.join()&&Y.c2[52]===Y.c0[61]&&Y.c3[58]===K&&Y.c3[59]===R&&!Y.c3[60]&&!Y.c3[56]&&/^\u2713 Goal reached!/.test(Y.w.done),P+'TC-TS13y "Castle your king": in check the same two taps play nothing; with the bishop on e2 the king tapped on the rook on a1 castles that way, and the goal is reached ("'+(Y&&Y.w.done.slice(0,60))+'")'+(err?' ('+err+')':''),Y&&Y.w);
  L.say(b.errs.length===0,P+'TC-TS13x zero app errors',b.errs.slice(0,3));await b.close();}
L.run(()=>TURN.run({rook:async(a)=>{for(const G of a.geos.filter(x=>x.k==='kunal761'||x.k==='se'))await rook(G);}}),'586-strategy-ends-with-your-turn-seven-more');
