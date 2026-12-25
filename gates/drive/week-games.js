// gates/drive/week-games.js - A MADE-UP PLAYER WITH THE GAMES OF WHOLE WEEKS (batch 18, B38; HM25: gate 624).
//
// Nobody's games: the made-up games of gates/drive/whole-games.js (won, thrown away, drawn, with a level ending, a trouble spot), of gates/drive/fast-games.js (lost by a move made too fast), of gates/drive/let-games.js (a
// move that lets something through) and two of its own, put on the days and hours a test asks for. What the app keeps of a game is not made up: wholeRead, fastRead and letRead of the chess.jsx under test read it from
// the numbers those tables give.
//   weeks(E)          reads every kind once; answers {build, NAMES}
//   build(plan)       plan: [{kind, at: a moment, n: how many, an hour apart}] -> {games: as the store holds them, rows, W, X, V: what is kept of each (ct_spots, w, t and l), facts, store(o, unread): a store with all of it
//                     read, or with nothing read}
//   facts             of each game, by hand from the tables: {at, res, three: was he three pawns ahead, level: did it come to a level ending, fast: was the move that cost most made too fast, 1 or 0, or null where the game
//                     has no times or was not lost, let: did a move of his let the other side win something at once}
//   ADAY(y,m,d,h)     a moment on the calendar here, by the clock of this process (process.env.TZ)
'use strict';
const WG=require('./whole-games.js'),FG=require('./fast-games.js'),LG=require('./let-games.js');
const ME=WG.ME,HOUR=3600000;
// two of its own, in the form of let-games: 5.Ng5 gives the knight away, the other side does not see it, and he wins from three pawns ahead; and a Colle against an early ...g6, lost
const OWN={
 up:  ['e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 Ng5 Nf6 Nf3 Be7 O-O O-O','w','win',{9:-350,10:40,12:400},{9:'d8g5 d2d4 g5g2'}],
 g6:  ['d4 Nf6 Nf3 g6 e3 Bg7 Bd3 O-O Nbd2 d5 O-O Nbd7 c3 Re8 Re1 e5 dxe5 Nxe5','w','loss',{},{}]};
const FAST=[...FG.LOST,'days','bare','gap'];
const THREE=/^(won|wonB|gave|slip|slipB|clock|half|agreed|theirs|up)$/,LEVEL=/^(endL|endD|endW)$/,QUICK=/^(legal|englund|scholar|fool|caro|shilling)$/;
const ADAY=(y,m,d,h,min)=>new Date(y,m-1,d,h||0,min||0).getTime();
const spread=(at,n)=>{const a=[];let v=0;for(let i=0;i<=n;i++){if(at[i]!==undefined)v=at[i];a.push(v);}return a;};
async function weeks(E){const read={},first=(g)=>{const m=E.getLegal(g)[0];return m?[E._mvUci(m)]:[];};
  // one kind: its moves, his side and result, the engine's numbers and the best answers with what follows; then what the app reads in it
  const one=async(kind)=>{if(read[kind])return read[kind];let sans,side,res,cp,line,pgn=null,end=null,src='cc';
    if(FAST.includes(kind)){const g=FG.GAMES[kind];sans=g.moves;side=g.side;res='loss';cp=FG.evals(kind);src=g.site||'cc';pgn=(w,b)=>FG.pgn(kind).replace(/\[White "[^"]*"\]/,'[White "'+w+'"]').replace(/\[Black "[^"]*"\]/,'[Black "'+b+'"]');line=(R,i)=>i===g.at?[g.best]:R.plies.slice(i,i+3).map(p=>E._mvUci(p.move));}
    else if(WG.KIND[kind]){const k=WG.KIND[kind];sans=WG.LINES[k[0]].split(' ');[,side,res]=k;cp=WG.evals(kind);end=k[5]||null;line=(R,i)=>first(R.positions[i]);}
    else{const k=OWN[kind]||LG.KIND[kind];if(!k)throw new Error('week-games: no kind '+kind);sans=k[0].split(' ');[,side,res]=k;cp=spread(k[3],sans.length);if(!OWN[kind])cp=LG.cps(kind);line=(R,i)=>k[4][i]?k[4][i].split(' '):first(R.positions[i]);}
    const R=E.loadSANs(sans);if(!R.ok||R.plies.length!==sans.length)throw new Error('week-games: '+kind+' does not play out');const ask=async(f,i)=>{const l=i===null||i===undefined?[]:line(R,i);return {cp:i===null||i===undefined?0:cp[i],best:l[0]||null,line:l};};
    const text=pgn||((w,b)=>{const Rs=res==='draw'?'1/2-1/2':(res==='win')===(side==='w')?'1-0':'0-1',me=side==='w'?w:b,op=side==='w'?b:w;return '[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+Rs+'"]\n[Termination "'+(end?end.replace('Opponent',op):res==='draw'?'Game drawn by repetition':(res==='win'?me:op)+' won by resignation')+'"]\n\n'
      +sans.map((m,i)=>(i%2?'':(i/2+1)+'. ')+m).join(' ')+' '+Rs;}),p=text('a','b'),T=res==='loss'&&E.clkMay(p)?E.clkTimes(p,R.plies.length):null;
    const w=await E.wholeRead(R,side,res,E.awayTimed(p),ask),t=res!=='loss'?undefined:T?await E.fastRead(R,side,T,ask):0,l=await E.letRead(R,side,ask);if(!w||t===null||l===null)throw new Error('week-games: '+kind+' was not read');
    return read[kind]={sans,side,res,src,text,w,t,l,tc:kind==='days'?'daily':FAST.includes(kind)?'blitz':'rapid'};};
  const build=async(plan)=>{const games=[],rows=[],W={},X={},V={},G={},facts=[];let no=0;for(const {kind,at,n} of plan)for(let i=0;i<(n===undefined?1:n);i++){const o=await one(kind),date=at>0?at+i*HOUR:0,op='Opponent_'+(++no),w=o.side==='w'?ME:op,b=o.side==='w'?op:ME,k=o.src+':'+date+':'+w+':'+b;
      games.push({src:o.src,acct:ME,pgn:o.text(w,b),white:w,black:b,wr:o.res==='draw'?'agreed':(o.res==='win')===(o.side==='w')?'win':'resigned',tc:o.tc,date});rows.push({k,side:o.side,res:o.res,at:date,sans:o.sans.slice(0,40),op:null});
      W[k]=o.w;if(o.t!==undefined)X[k]=o.t;V[k]=o.l;G[k]=kind==='g6'||/^spot/.test(kind)?{a:-150,b:-200,m:[]}:{a:0,b:0,m:[]};
      facts.push({k,kind,at:date,res:o.res,side:o.side,three:THREE.test(kind),level:LEVEL.test(kind),fast:QUICK.test(kind)?1:kind==='petroff'?0:null,let:(QUICK.test(kind)&&kind!=='shilling')/* there the answer only takes a pawn */||kind==='up'||!!(LG.SLIPS[kind]&&LG.SLIPS[kind].length&&!WG.KIND[kind])||/^(days|bare|gap)$/.test(kind)});}
    const of=(s)=>games.filter(g=>g.src===s).sort((a,b)=>b.date-a.date);
    return {me:ME,games,rows,W,X,V,facts,store:(o,unread)=>{const s=Object.assign({ct_demodone:'1',ct_acctask_swept:'1',ct_accts:['cc:'+ME,'li:'+ME],ct_ccuser:ME,ct_acctgames:{['cc:'+ME]:of('cc'),['li:'+ME]:of('li')},ct_acctcap:{['cc:'+ME]:'all',['li:'+ME]:'all'},ct_pool:'3',ct_bril_reset_v1:'1',
      ct_spots:unread?{v:1,o:1,g:{}}:{v:1,o:1,g:G,w:W,t:X,l:V}},o||{});for(const k of Object.keys(s))if(s[k]===null)delete s[k];return s;}};};
  return {build,one};}
module.exports={weeks,ADAY,ME,OWN,FAST};
