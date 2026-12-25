// gates/drive/rival-games.js - THE GAMES OF A MADE-UP PLAYER, example_player, WITH THE PEOPLE HE MET, FOR THE PAGE YOU AND ONE OPPONENT (batch 18 RV88, gate 630). Nobody's games: written so that every figure a line of the
// gate expects can be counted by hand from ORDER.
//   LINES       the moves of each family, twenty half-moves and more, so that every game has a tenth move
//   ORDER       his 26 games with sam_rivers at Chess.com, the newest first: the family, his result. One every third day back from 15 December 2026, so the first is of 1 October
//               THE COUNT BY HAND: 26 games, 10 won, 2 drawn, 14 lost; with White 10 (5 1 4), with Black 16 (5 1 10); they open 1.d4 nine times (1 1 7) and 1.e4 six (4 0 2), 1.c4 once; he opens 1.e4 eight times and they
//               answer 1...c5 four times (3 0 1), 1...e5 three (0 1 2), 1...d5 once; he opens 1.d4 twice. The last ten, the oldest first: L W D W L L W W L L
//   the others  robin_b twice at Chess.com (no door); sam_rivers at Lichess three times, somebody else of the same name; Robin five times and Kim four times online in this app
//   STORE(o,w)  a phone's store that holds them; w: which readings it has (READS)
//   READS(w)    'none', or what the app has read of the 26: 'open' he stands a pawn and a half behind after 1.d4; 'let' and 'away' he stands level in every opening, and loses most by what he lets through, or by wins that got away
'use strict';
const LINES={
  d:['b','d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Ba5 e4 Nge7 Bd3 O-O O-O d6 exd6 cxd6'],
  e:['b','e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6 c3 O-O Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Be6 Nf1 Re8 Ng3 d5'],
  c:['b','c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 d3 O-O a3 a5 Be3 Be6 Rc1 f6'],
  s:['w','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Be3 Be6 Qd2 Nbd7 a4 Rc8'],
  o:['w','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 Nbd2 Be6 Nf1 h6 Ng3 Re8'],
  x:['w','e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4 O-O-O Nbd7 a3 Bxc3 Bxc3 Qc7'],
  q:['w','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1 Be6'],
  n:['w','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5 Bd2 Nf6']};
const ORDER=[['d','L'],['d','L'],['s','W'],['e','W'],['d','L'],['o','L'],['e','W'],['d','D'],['s','W'],['d','L'],['e','L'],['o','D'],['d','L'],['q','L'],['e','W'],['s','L'],['d','W'],['c','L'],['o','L'],['d','L'],['e','L'],['s','W'],['n','W'],['x','W'],['d','L'],['e','W']];
const ME='example_player',THEM='sam_rivers',NEW=Date.UTC(2026,11,15,12),DAY=864e5;
const pgn=(m,w,b,R,tags)=>'[Event "Live Chess"]\n'+(tags||'')+'[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+R+'"]\n\n'+m.split(' ').map((x,i)=>(i%2?'':(i/2+1)+'. ')+x).join(' ')+' '+R;
const end=(side,c)=>c==='D'?'1/2-1/2':(c==='W')===(side==='w')?'1-0':'0-1';
/* one game as the store holds it: src 'cc' or 'li', the family, his result, the other player as this game writes him, when */
const held=(src,f,c,opp,at,me)=>{const [side,m]=LINES[f],w=side==='w'?me||ME:opp,b=side==='w'?opp:me||ME,R=end(side,c);return {src,acct:me||ME,pgn:pgn(m,w,b,R),white:w,black:b,wr:c==='D'?'agreed':R==='1-0'?'win':'resigned',tc:'daily',date:at};};
const key=(g)=>g.src==='pg'?'pg:'+g.id:g.src+':'+(g.date||0)+':'+g.white+':'+g.black;
const WITH=ORDER.map(([f,c],i)=>held('cc',f,c,i%4===3?'Sam_Rivers':THEM,NEW-3*i*DAY));   // every fourth game writes the name with capitals: one player all the same
const OTHERS=[held('cc','e','W','robin_b',NEW-DAY),held('cc','s','L','robin_b',NEW-4*DAY)],LICHESS=[held('li','e','L',THEM,NEW-2*DAY),held('li','e','W',THEM,NEW-5*DAY),held('li','q','L',THEM,NEW-8*DAY)].map(g=>({...g,wr:g.wr==='agreed'?'draw':g.wr}));
/* games played online in this app: rows of ct_pasted (RV79). The one of family f with result c, the i-th back */
const HERE=(opp,list)=>list.map(([f,c],i)=>{const [side,m]=LINES[f],w=side==='w'?'Example':opp,b=side==='w'?opp:'Example',R=end(side,c),at=NEW-(i*2+1)*DAY,d=new Date(at),last=['a3','h3','g3','b3','a4','h4','b4','g4'][i]||'';return {src:'pg',id:'h'+opp+i,pgn:pgn(m,w,b,R),white:w,black:b,res:R,day:d.getUTCFullYear()+'.'+String(d.getUTCMonth()+1).padStart(2,'0')+'.'+String(d.getUTCDate()).padStart(2,'0'),at,mv:m+(last&&' '+last),here:'o',uc:side};});
const ROBIN=HERE('Robin',[['d','L'],['d','L'],['d','W'],['d','L'],['d','L']]),KIM=HERE('Kim',[['e','L'],['e','L'],['s','W'],['e','L']]);
/* what the app read: how he stood after move 10, by family; the middle one of the nine after 1.d4 is -160 */
/* what a move of his let through, with him to move, as letRead keeps it: [which, what it cost, his move, the answer, mate in, the position]: his queen for nothing, mate on the last row, a fork */
const LET={w:[['mate',60,'d1a4',['e8e1'],1,'4r1k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - -'],['free',60,'d1d4',['d8d4'],0,'3r2k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - -'],['fork',30,'h2h3',['b4c2'],0,'4k3/8/8/8/1n6/8/PP3PPP/R3K3 w - -']],
  b:[['mate',60,'d8a5',['e1e8'],1,'3q2k1/5ppp/8/8/8/8/5PPP/4R1K1 b - -'],['free',60,'d8d5',['d1d5'],0,'3q2k1/5ppp/8/8/8/8/5PPP/3R2K1 b - -'],['fork',30,'h7h6',['b5c7'],0,'r3k3/pp3ppp/8/1N6/8/8/8/4K3 b - -']]};
const AFTER={d:[-190,-130,-160,-60,-170,-240,-20,-150,-180],e:[30,10,-20,60,-45,25]};
function READS(w){const o={v:1,o:1,g:{},c:{},p:{},w:{},t:{},l:{}};if(!w||w==='none')return null;const n={};WITH.forEach((g,i)=>{const [f,c]=ORDER[i],k=key(g),j=n[f]=(n[f]||0)+1;o.g[k]={a:w==='open'?(AFTER[f]||[])[j-1]||0:[12,-20,31][j%3]};if(w==='open')return;
    const lost=c==='L',nl=n.L=(n.L||0)+(lost?1:0),W=LINES[f][0]==='w',L=W?LET.w:LET.b;
    /* 'let': of the 14 lost ones the first six let a piece or a mate through and the seventh a fork; 'away': he was three pawns ahead in all ten he won and in five he did not */
    o.w[k]={n:24,h:w==='away'?(c==='W'?[18]:nl<=5&&lost?[18,'slip',22,900,20,W?'Qd7':'Qd2',W?'Kf1':'Kf8',W?'6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - -':'3q2k1/5ppp/8/8/8/8/5PPP/6K1 b - -']:0):0,o:0,e:0};o.l[k]=w==='let'&&lost&&nl<=7?[[20,...L[nl===7?2:nl%2]]]:0;});return o;}
const STORE=(o,w)=>{const s={ct_acctask_swept:'1',ct_accts:['cc:'+ME,'li:'+ME],ct_ccuser:ME,ct_liuser:ME,ct_acctmine:{},ct_acctasked:{['cc:'+ME]:1,['li:'+ME]:1},ct_acctgames:{['cc:'+ME]:[...WITH,...OTHERS].sort((a,b)=>b.date-a.date),['li:'+ME]:LICHESS},ct_pasted:[...ROBIN,...KIM].sort((a,b)=>b.at-a.at),ct_pool:'3',ct_bril_reset_v1:'1'},r=READS(w);if(r)s.ct_spots=r;return Object.assign(s,o||{});};
/* the practice of the trouble spot those nine make, ready to be opened: one position, after 1.d4 e5 2.dxe5. O: the lessons' openings, for the spot's name */
const PRACTICE=(E,O,K)=>{const rows=rowsOf(E,[...WITH,...OTHERS,...LICHESS],undefined,O).map(q=>q.r),s=E.spotFind(rows,{},O).spots.find(s=>s.side==='b'),f='rnbqkbnr/pppp1ppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR b KQkq -';if(!s)return null;
  K.c[f]={fen:f,uci:'b8c6',missed:3,at:s.rows.slice(0,3).map(r=>[r.k,3,r.at]),sol:['Nc6'],reply:[],from:[],also:[[]],only:[false],cps:[40]};K.p[s.id]={made:NEW,cards:[f],back:[]};return s.id;};
/* the same games as the app's own rows, for the pure half: E, the functions out of chess.jsx */
const rowsOf=(E,games,mine,O)=>games.map(g=>{const info=g.src==='pg'?null:{userColor:g.white===(g.acct||'')?'w':'b',code:/1\/2/.test(g.pgn.split('[Result "')[1])?'draw':((g.pgn.split('[Result "')[1].slice(0,3)==='1-0')===(g.white===g.acct)?'win':'loss')},x=E.rivalOf(g,info,mine||['cc:'+ME,'li:'+ME]);return x&&{x,r:E.gamesRow({pgn:g.pgn,date:x.at},key(g),x.side,x.res,O)};}).filter(Boolean);
module.exports={PRACTICE,LINES,ORDER,ME,THEM,NEW,DAY,WITH,OTHERS,LICHESS,HERE,ROBIN,KIM,AFTER,READS,STORE,held,pgn,key,rowsOf};
