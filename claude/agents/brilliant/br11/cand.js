'use strict';
// BR11: THE CANDIDATE TESTS, each added to the rule he picked on Desk 250 (rule E with the 220-centipawn cap waived when the mover is still
// 5 pawns or more ahead after the move), measured on one set of engine numbers at a time.
// cell: chess.com Brilliants kept of 33, extras (our Brilliants chess.com graded otherwise), in the 42 saved reviews, per level.
// usage: node cand.js [H|B4|APP] [names]      (names: also list every move a candidate drops or adds against the picked rule)
const L=require('./lib11');const SN=process.argv[2]||'H';const S=L.loadSet(SN);const NAMES=process.argv[3]==='names';
const P=L.PICKED;
const nx=(t)=>(x)=>x.evN==null||x.evN<t;
const C=[
 ['A      today\'s rule (3.68% line on the level\'s own numbers)',L.RULES.A],
 ['P      the picked rule (E, cap waived at +5)',P()],
 ['D      the 8.21 line on the level\'s own numbers (the rule before BR7)',L.RULES.D],
 ['D+w    D with the cap waived at +5',L.mk({line:L.LINE_D,cap:L.capK15})],
 ['D+w+T  D with the waiver and both tests (S1q+R1)',L.mk({line:L.LINE_D,cap:L.capK15,sacKey:'S1qR1'})],
 ['N3     P and: without the move the mover would be under +3',P({extra:nx(3)})],
 ['N5     P and: ... under +5',P({extra:nx(5)})],
 ['N7     P and: ... under +7',P({extra:nx(7)})],
 ['N10    P and: ... under +10',P({extra:nx(10)})],
 ['Nmate  P and: ... the other best move is not a forced mate',P({extra:nx(90)})],
 ['F-0.7  P and: the mover is no worse than -0.7 after the move (today -1.0)',P({extra:x=>x.evA>=-0.7})],
 ['F-0.5  P and: ... no worse than -0.5',P({extra:x=>x.evA>=-0.5})],
 ['F0     P and: ... not worse at all (0.0)',P({extra:x=>x.evA>=0})],
 ['M5     P and: the mover was not already 5 or more points of material ahead',P({extra:x=>x.matDiff<5})],
 ['C      P and: a piece that could already be won where it stood never counts (BR1\'s rule C)',P({sacKey:'C'})],
 ['S1     P and: a piece put where it can be taken counts only if that exchange, played out, loses the mover material',P({sacKey:'S1'})],
 ['S2     P and: ... loses the mover 2 points or more',P({sacKey:'S2'})],
 ['R1     P and: a piece left where it can be taken does not count when taking it costs the taker as much or more, by a threat the move made',P({sacKey:'R1'})],
 ['R3     P and: ... does not count when taking it allows mate in one',P({sacKey:'R3'})],
 ['S1q    P and: a QUEEN put where it can be taken counts only if that exchange, played out, loses the mover material',P({sacKey:'S1q'})],
 ['R1s    P and: as R1, but only when taking it costs the taker MORE than it wins',P({sacKey:'R1s'})],
 ['S1+R1  both',P({sacKey:'S1R1'})],
 ['S1q+R1 both (the queen form of S1)',P({sacKey:'S1qR1'})],
 ['S1q+R1s',P({sacKey:'S1qR1s'})],
 ['S1+R1+R3  all three',P({sacKey:'S1R1R3'})],
 ['S1q+R1+F-0.7',P({sacKey:'S1qR1',extra:x=>x.evA>=-0.7})],
 ['S1q+R1+M5',P({sacKey:'S1qR1',extra:x=>x.matDiff<5})],
];
console.log('# BR11 candidates | numbers: '+({H:'HARNESS (one position at a time, table cleared before each, Hash 16; repo depth-16 numbers and BR10 depth 18/20/22 caches)',B4:'APP CADENCE, seat B4\'s 51 moves only (Hash 64, table cleared every 4 positions), Quick and Deep - a move outside the 51 cannot show here',APP:'APP CADENCE, every position of the 42 saved-review games (Hash 64, table cleared every 4 positions), Quick only'})[SN]+' | chess.jsx '+S.R.chessJsxMd5+' | '+S.depths.map(D=>L.LEVEL[D]+' '+S.R.caches[D].md5).join(', '));
console.log('# cell: chess.com Brilliants kept of 33, extras | levels: '+S.depths.map(D=>L.LEVEL[D]).join(' / ')+(S.R.C&&S.R.C.length?' | famous-game Brilliants at Quick, named famous moves kept of '+L.NAMED.size:'')+' | 33.Reg6+ and 26...Qxa2 per level');
const base=C[1][1];const k0={};for(const D of S.depths)k0[D]=new Set(L.fires(S,base,D).map(L.key));
const fam0=S.R.C&&S.R.C.length?new Set(L.famous(S,base).map(c=>c.id+' '+c.name)):null;
for(const [label,rule] of C){console.log(L.row(S,label,rule)+(S.R.Q&&S.R.Q['24...Qc1+']?' | 24...Qc1+ '+S.depths.map(D=>L.yn(L.qfire(S,rule,'24...Qc1+',D))).join(''):''));
  if(!NAMES||label[0]==='P')continue;
  for(const D of S.depths){const f=L.fires(S,rule,D);const fs=new Set(f.map(L.key));const drop=L.fires(S,base,D).filter(x=>!fs.has(L.key(x))&&L.saved(x)),add=f.filter(x=>!k0[D].has(L.key(x))&&L.saved(x));
    const un=L.fires(S,base,D).filter(x=>!fs.has(L.key(x))&&!L.saved(x)).length,ua=f.filter(x=>!k0[D].has(L.key(x))&&!L.saved(x)).length;
    if(drop.length||add.length||un||ua)console.log('     '+L.LEVEL[D]+': '+drop.map(x=>'-'+L.nm(x)+' ('+L.opp(x)+', cc '+L.LET[L.cc(x)]+')').concat(add.map(x=>'+'+L.nm(x)+' ('+L.opp(x)+', cc '+L.LET[L.cc(x)]+')')).join('; ')+((un||ua)?' | games with no saved review: -'+un+' +'+ua:''));}
  if(fam0){const f=new Set(L.famous(S,rule).map(c=>c.id+' '+c.name));const d=[...fam0].filter(k=>!f.has(k)),a=[...f].filter(k=>!fam0.has(k));if(d.length||a.length)console.log('     famous games: '+d.map(k=>'-'+k+(L.NAMED.has(k)?' [named]':'')).concat(a.map(k=>'+'+k)).join('; '));}}
