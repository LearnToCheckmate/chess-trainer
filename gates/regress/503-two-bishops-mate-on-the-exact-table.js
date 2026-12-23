'use strict';
// gates/regress/503-two-bishops-mate-on-the-exact-table.js - TWO BISHOPS MATE IS PRACTISED AGAINST A KING THAT ANSWERS FROM THE EXACT TABLE, AND ITS FIRST NOTE IS TRUE. US-R313 / TC-LS-503a..j.
//
// WHY [#557 batch 18, LS24; jobs/two-bishops-mate-plays-from-the-exact-table-and-its-first-note-is-true-2026-12-23]. It was the first lesson with a king that picks its own replies (#549, Kunal's
// "one-first") and the last one on the engine. The engine's rule refused every move that made the mate three moves longer than before; over 1,500 positions taken at random 18 of every 100 moves
// that still win do that. And the first note said that 1.Bc4+ mates faster than the demo's 1.Be5; by the exact table 1.Be5 is a quickest move and 1.Bc4+ takes one move more.
// WHAT IT READS: lessons.js and the app's own functions in node (CT_LESSONS, CT_SRC for a control), and the bundle under test (CT_APP) at kunal761 (375x761, his phone). The truth is
// gates/lone-king-table.js, the exact number of moves to the mate, in every position. No engine anywhere, so a run is the same on every machine.
// The lettered cases a to i are the ones all five lessons share, described and made in gates/drive/exact-mate.js: a the lesson and its demo (its two stages as they were, "corner" then mate; the
// demo's king has one weak answer, 2...Kc8, and the app's king plays 2...Kd8 there), b the failure line (stalemate with both bishops on the board), c the app's table, d every move of many
// positions judged, e practice opens, f a run off the book from 1.Bc4+, g the words after every kept move, h the refusals met in play (1.Bf6, where the king takes the bishop, and stalemate),
// i two runs by the hints alone. This lesson's own:
//   TC-LS-503j (node) the first note, in the demo and in the failure line, is true: the squares it names are covered by the pieces it names, the king can only step back, and no first move mates
//             faster. And the one way to throw this win away with nothing left to take and no stalemate, a bishop in a corner with your own king on its diagonal, is refused in true words.
// The three screen sizes are gate 84's; the 50-move road and the slow processor are gate 461's (one code for all five).
// CT_B503 picks blocks (n node, a off the book, b refusals, c hints); default all.
const {run}=require('../drive/exact-mate');
run({id:'503',file:'503-two-bishops-mate-on-the-exact-table',name:'Two Bishops Mate',start:'8/8/4k3/8/3BK3/8/4B3/8 w - - 0 1',key:'bb',longest:19,slack:2,weak:2,stages:['corner','mate'],lost:true,
  opens:/^Stage 1 of 2 · Into the corner: /,first:'Bc4+',firstCost:1,kinds:[{hang:'b'},{stale:1}],hang:'Bf6',needs:{b:'the mate needs it'},
  // a bishop in the corner a8 and White's king about to step onto its diagonal (or standing on it): the few positions where a move that leaves nothing to take throws the win away
  also:['B7/3K4/k7/4B3/8/8/8/8 w - - 0 1','B1k5/8/3K4/2B5/8/8/8/8 w - - 0 1','B7/8/k1K5/8/5B2/8/8/8 w - - 0 1'],
  fail:(f,last)=>({ok:f.status==='stalemate'&&f.turn==='b'&&f.left==='bk,wb,wb,wk',say:'its last white move ('+last.san+') is stalemate with both bishops still on the board, as its words say'}),
  node:({id,S,H,A,E,T})=>{const {L,M}=require('../drive/exact-mate');
    const notes=[(S.notes||[])[0]||''].concat((S.fails||[]).map(f=>(f.notes||[])[0]||'')),g=E.fromFEN(S.fen),ng=E.makeMove(g,M.bySan(g,S.line[0])),k=E.findKing(ng.board,'b'),w=E.findKing(ng.board,'w');
    // which piece of White's covers a square: the king by standing next to it, the bishop that moved by an open diagonal
    const at=(q)=>[8-(+q[1]),q.charCodeAt(0)-97],byKing=(q)=>{const [r,c]=at(q);return Math.max(Math.abs(r-w[0]),Math.abs(c-w[1]))===1;},byBishop=(q)=>{const h=E.fromFEN('8/8/8/8/8/8/8/8 w - - 0 1');const m=M.bySan(g,S.line[0]);h.board[w[0]][w[1]]={c:'w',t:'k'};h.board[m.tr][m.tc]={c:'w',t:'b'};const [r,c]=at(q);return E.isAttacked(h.board,r,c,'w')&&!byKing(q);};
    const said=notes.map(t=>/^The dark bishop takes (\w\d) and (\w\d), and your king holds (\w\d), (\w\d) and (\w\d): a wall\. The king can only step back\.$/.exec(t));
    const back=E.getLegal(ng).every(m=>m.tr<k[0]),first=M.whites(g),top=first.filter(x=>x.cost===0&&!x.take).map(x=>x.san);
    L.say(notes.length===2&&said.every(m=>!!m&&[m[1],m[2]].every(byBishop)&&[m[3],m[4],m[5]].every(byKing))&&back&&top.includes(S.line[0])&&first.every(x=>x.cost==null||x.cost>=0),
      id+'j the first note, in the demo and in the failure line, is true of the board ("'+notes[0]+'"), and by the exact table no first move is quicker than 1.'+S.line[0]+' (as quick: '+top.join(', ')+'; 1.Bc4+ takes '+(first.find(x=>x.san==='Bc4+')||{}).cost+' more)',{notes,back,top});
    const z=E.fromFEN('B7/3K4/k7/4B3/8/8/8/8 w - - 0 1'),n2=E.makeMove(z,M.bySan(z,'Kc6')),v=H.freeSyncVerdict(n2),a=H.mateAnswer(A,n2,null),say=H.mateGoneSay(n2.board,'w',M.sanOf(n2,a.mv),a.near),after=E.makeMove(n2,a.mv);
    L.say(M.mateIn(z)!=null&&v.ok&&!v.mate&&a.plies===255&&T.plies(after.board,'w')==null&&E.getLegal(after).every(m=>{const x=E.makeMove(after,m);return M.stale(x)||!!M.kingCanTake(x);})&&say===' throws the win away: the king answers Ka7, and it is a draw.',
      id+'j with a bishop in the corner on a8, Kc6 shuts it in: the king answers Ka7, every move after that leaves a bishop to it or is stalemate, and the refusal says so ("Kc6'+say+'")',{v,near:a.near,plies:a.plies});}});
