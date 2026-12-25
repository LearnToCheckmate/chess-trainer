// gates/drive/map-games.js - THE GAMES OF A MADE-UP PLAYER, sam_rivers, FOR THE PAGE YOUR OPENINGS (batch 18 DR22, gate 626). Nobody's games: 35 with White and 15 with Black, written so that every figure
// a line expects can be counted by hand from the row of results.
// FAM: [name, his color, the moves, his results: W won, D drawn, L lost]. What each family is there for stands beside it.
//   rows(E,O,[more])   the rows of the app's own reader (gamesRow), newest first in the order written here
//   GAMES, STORE(o)    the same games as Chess.com gives them, and a phone's store that holds them
//   many(n)            n games out of them for the clock, each with its own key and date
'use strict';
const FAM=[
  ['a1','w','d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 O-O Bd6 Nbd2 O-O dxc5 Bxc5 e4 Qc7 Qe2 h6','WWLWLW'],     // twenty half-moves together: the map goes on past move 8
  ['a2','w','d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 O-O Bd6 Nbd2 O-O Qe2 Qc7 dxc5 Bxc5 e4 h6','LW'],         // another eighth, ninth and tenth move, and the same board from move 10 on
  ['b','w','d4 d5 Nf3 Nf6 c3 e6 e3 Be7 Bd3 O-O O-O b6 Nbd2 Bb7 Re1 Nbd7','WLLW'],                       // c3 before e3
  ['c','w','Nf3 d5 d4 Nf6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 O-O c6 Nbd2 Be7 e4 O-O','WDL'],                       // begun with 1.Nf3
  ['d','w','d4 d5 Nf3 Nc6 e3 Bg4 Be2 e6 O-O Nf6 c3 Bd6 Nbd2 O-O h3 Bh5','LW'],
  ['e1','w','d4 Nf6 Nf3 g6 e3 Bg7 Bd3 O-O O-O d6 c3 Nbd7 Nbd2 e5 Re1 Re8','LLLLL'],                     // his trouble spot, the Colle against g6 ...
  ['e2','w','d4 g6 Nf3 Nf6 e3 Bg7 Bd3 d6 O-O O-O c3 Nbd7 Nbd2 e5 Re1 Re8','LLD'],                       // ... with g6 first ...
  ['e3','w','Nf3 Nf6 d4 g6 e3 Bg7 Bd3 O-O O-O d6 c3 Nbd7 Nbd2 e5 Re1 Re8','L'],                         // ... and with the knight first: one position after two moves
  ['f','w','d4 e6 Nf3 d5 e3 Nf6 Bd3 Be7 O-O O-O Nbd2 c5 c3 Nc6 Re1 b6','WWWL'],                         // on the same board as a1 after three moves
  ['g','w','d4 f5 Nf3 Nf6 e3 e6 Bd3 Be7 O-O O-O c4 d6 Nc3 Qe8 Qc2 Qh5','W'],
  ['h','w','d4 d5 Nf3','W'],                                                                            // a game that ended there: the other side left
  ['i','w','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7','WWD'],
  ['j1','b','e4 e5 Nf3 Nc6 Bc4 f5 d3 Nf6 O-O Bc5 Nc3 d6 Bg5 h6 Be3 f4','LLWL'],
  ['j2','b','e4 e5 Bc4 f5 Nf3 Nc6 d3 Nf6 O-O Bc5 Nc3 d6 Bg5 h6 Be3 f4','LW'],                           // the same board after three moves
  ['k','b','d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Ba5','WLWWL'],
  ['l','b','d4 e5 e4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 Bc4 d6','W'],
  ['m','b','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O','WLD']];
const ME='sam_rivers',T0=Date.UTC(2026,10,2);
const LIST=(()=>{const a=[];for(const [nm,side,m,res] of FAM)[...res].forEach((c,i)=>a.push({id:nm+'-'+(i+1),side,m,c,at:T0-(a.length+1)*5400000}));return a;})();
const res=(c)=>c==='W'?'win':c==='D'?'draw':'loss';
const text=(m,w,b,R)=>'[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+R+'"]\n\n'+m.split(' ').map((x,i)=>(i%2?'':(i/2+1)+'. ')+x).join(' ')+' '+R;
const stored=(g)=>{const op='Guest_'+g.id.replace('-','_'),w=g.side==='w'?ME:op,b=g.side==='w'?op:ME,R=g.c==='D'?'1/2-1/2':(g.c==='W')===(g.side==='w')?'1-0':'0-1';return {src:'cc',acct:ME,pgn:text(g.m,w,b,R),white:w,black:b,wr:g.c==='D'?'agreed':R==='1-0'?'win':'resigned',tc:'rapid',date:g.at};};
const GAMES=LIST.map(stored);
const rows=(E,O,list)=>(list||LIST).map(g=>E.gamesRow({pgn:g.m,date:g.at},g.id,g.side,res(g.c),O));
/* n games: these, again and again; every second round one move more is hung on, so not all of them stay together to the end */
const many=(n)=>Array.from({length:n},(_,i)=>{const g=LIST[i%LIST.length],k=Math.floor(i/LIST.length);return {...g,id:g.id+'x'+k,at:g.at-k*864e5};});
const STORE=(o)=>Object.assign({ct_acctask_swept:'1',ct_accts:['cc:'+ME],ct_ccuser:ME,ct_acctmine:{},ct_acctasked:{['cc:'+ME]:1},ct_acctgames:{['cc:'+ME]:GAMES},ct_pool:'3',ct_bril_reset_v1:'1'},o||{});
module.exports={FAM,LIST,GAMES,ME,T0,rows,many,stored,STORE,res};
