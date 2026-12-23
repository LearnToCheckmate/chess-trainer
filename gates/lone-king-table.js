// gates/lone-king-table.js - THE EXACT ANSWER for a king and one or two pieces against a lone king: how many moves to mate, or no mate at all.
//
// WHY IT EXISTS [#557 batch 18, LS17, jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23]. The endgame lessons with a king that
// picks its own replies judge the learner's move with the app's engine. A gate that asked another engine whether that judgement is right would be
// asking the same kind of instrument twice (a mate distance read by a search is an upper bound, and a lesson note was once wrong for exactly that
// reason: LS11 assessment, finding 2). This file asks no engine and reads nothing from chess.jsx: it works every position out backwards from the
// checkmates (retrograde analysis), so its answer is the truth of the position under best play by both sides, without the 50-move rule.
//
// IT IS CHECKED against what is known about these endings - the longest mate with White to move is 10 moves for the queen, 16 for the rook, 7 for
// two rooks, 16 for rook and knight, 33 for bishop and knight, 19 for two bishops, and a lone knight or bishop never mates:
//   node gates/lone-king-table.js            prints each table's longest mate and exits 1 when one is not the known number
//
// USE:  const T=require('../lone-king-table');  const n=T.plies(g.board,g.turn);   // half-moves to mate, or null when it is a draw
//       T.moves(g.board,g.turn)            // whole moves of the side with the pieces: 'mate in n', counted from the side to move
//       T.keep(g.board,g.turn)             // half-moves to the mate THAT KEEPS EVERY PIECE, or null when the lone king can win one or draw: what a lesson about this mate needs. With a rook on
//       T.keepMoves(g.board,g.turn)        // the board it is not the same thing: the quickest mate can give the other piece away, and a win can remain when this mate does not (rook and knight)
//       T.quiet('rn')                      // {positions, lost}: the lone king to move, with a move to make and nothing it can take - and from how many of those it wins a piece or draws.
//                                          // lost 0 means: in that ending every move that leaves nothing to take and is not stalemate keeps this mate
//                                          // (two bishops: only positions with one on each color are counted; two on one color never mate)
//       T.toStalemate(g.board,g.turn)      // half-moves until White can force STALEMATE on the board (a draw), or null: a gate that must see
//                                          // a stalemating move refused in play steers there with this, whatever the lone king answers
// board is the app's (gates/engine-extract fromFEN): 8 rows of 8, row 0 = the 8th rank, each square null or {c:'w'|'b',t:'k'|'q'|'r'|'b'|'n'}.
// White has the pieces. A table is worked out on first use: 0.1 s for one piece, 1 to 3 s for two (this container).
//
// HOW: a position is (white king, piece, piece, black king) and whose move it is. The board has eight symmetries, so the white king is turned into
// the ten squares of one corner triangle (a8 b8 c8 d8 b7 c7 d7 c6 d6 d5) and the rest of the position with it: 10 x 64 x 64 x 64 positions.
'use strict';
const KST=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],NST=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
const LINES={r:KST.slice(0,4),b:KST.slice(4),q:KST};
const on=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const jumps=(st)=>Array.from({length:64},(_,s)=>st.map(([dr,dc])=>[(s>>3)+dr,(s&7)+dc]).filter(([r,c])=>on(r,c)).map(([r,c])=>r*8+c));
const KM=jumps(KST),NM=jumps(NST),RAYS={};
for(const t of Object.keys(LINES))RAYS[t]=Array.from({length:64},(_,s)=>LINES[t].map(([dr,dc])=>{const ray=[];let r=(s>>3)+dr,c=(s&7)+dc;while(on(r,c)){ray.push(r*8+c);r+=dr;c+=dc;}return ray;}).filter(x=>x.length));
const NEAR=new Uint8Array(4096);for(let s=0;s<64;s++)for(const x of KM[s])NEAR[s*64+x]=1;
// the eight symmetries, as square -> square; TURN[k] is the one that takes the white king's square k into the triangle, TRI[k] its number there
const SYM=[];for(let f=0;f<8;f++)SYM.push(Uint8Array.from({length:64},(_,s)=>{let r=s>>3,c=s&7;if(f&1)c=7-c;if(f&2)r=7-r;if(f&4){const t=r;r=c;c=t;}return r*8+c;}));
const TSQ=[];for(let r=0;r<4;r++)for(let c=r;c<4;c++)TSQ.push(r*8+c);
const TURN=new Uint8Array(64),TRI=new Uint8Array(64);for(let k=0;k<64;k++)for(let f=7;f>=0;f--){const i=TSQ.indexOf(SYM[f][k]);if(i>=0){TURN[k]=f;TRI[k]=i;}}
const DIAG=TSQ.map(s=>(s>>3)===(s&7));   // the white king on the long diagonal: the position and its mirror image are two entries for one position
// every square White covers, with the lone king lifted off the board (it is not a blocker: a line runs on through the square it stands on)
function cover(att,k,t1,p,t2,q){att.fill(0);for(const x of KM[k])att[x]=1;
  const one=(t,s,o)=>{if(t==='n'){for(const x of NM[s])att[x]=1;return;}for(const ray of RAYS[t][s])for(const x of ray){att[x]=1;if(x===k||x===o)break;}};
  one(t1,p,q);if(q>=0)one(t2,q,p);}
// goal 'mate' ends in the positions where the lone king is mated, and a piece it takes leaves the smaller ending; goal 'keep' ends there too, and a piece it takes has saved it; goal 'stale' ends
// in the positions where it is stalemated. Everything else is the same
function solve(t1,t2,goal){const two=!!t2,Q=two?64:1,N=10*64*Q*64,mate=goal!=='stale',smaller=two&&goal==='mate';
  const left1=smaller?table(t1):null,left2=smaller?table(t2):null;   // what is on the board after the lone king takes the other piece
  const W=new Uint8Array(N).fill(255),B=new Uint8Array(N).fill(255),cnt=new Uint8Array(N),wl=new Uint8Array(N),att=new Uint8Array(64);
  const cap=new Map();let fr=[];const calm=[],mono=(p,q)=>t1==='b'&&t2==='b'&&(((p>>3)+p+(q>>3)+q)&1)===0;   // calm: the lone king to move, with a move to make and nothing it can take; mono: two bishops on one color
  for(let ki=0;ki<10;ki++){const k=TSQ[ki];for(let p=0;p<64;p++){if(p===k)continue;for(let q0=0;q0<Q;q0++){const q=two?q0:-1;if(q===k||q===p)continue;const base=((ki*64+p)*Q+q0)*64;cover(att,k,t1,p,t2,q);
    for(let b=0;b<64;b++){if(b===k||b===p||b===q||NEAR[k*64+b])continue;const i=base+b;if(!att[b])wl[i]=1;   // White to move is a legal position only when the lone king is not in check
      let n=0,draw=false,takes=false;for(const x of KM[b]){if(att[x])continue;n++;
        if(x===p||x===q){takes=true;const v=!smaller?255:(x===p?left2.W[left2.at(k,q,-1,x)]:left1.W[left1.at(k,p,-1,x)]);if(v===255)draw=true;else{if(!cap.has(v))cap.set(v,[]);cap.get(v).push(i);}}}
      if(n===0){if(!!att[b]===mate){B[i]=0;fr.push(i);}}else{cnt[i]=draw?255:n;if(!takes&&!mono(p,q))calm.push(i);}}}}}
  const at=(k,p,q,b)=>{const m=SYM[TURN[k]];return ((TRI[k]*64+m[p])*Q+(two?m[q]:0))*64+m[b];};
  const maxCap=cap.size?Math.max(...cap.keys()):0;
  for(let d=0;fr.length||d+1<=maxCap;d+=2){const nw=[];const put=(j)=>{if(wl[j]&&W[j]===255){W[j]=d+1;nw.push(j);}};
    for(const i of fr){const b=i&63;let j=i>>>6;const q=two?(j&63):-1;if(two)j>>>=6;const p=j&63,ki=j>>>6,k=TSQ[ki],q0=two?q:0;
      for(const k0 of KM[k]){if(k0===p||k0===q||k0===b)continue;put(at(k0,p,q,b));
        if(DIAG[TRI[k0]]){const m=SYM[TURN[k0]],z=(s)=>{const y=m[s];return ((y&7)<<3)|(y>>3);};put(((TRI[k0]*64+z(p))*Q+(two?z(q):0))*64+z(b));}}
      const kp=(ki*64+p)*Q,kk=ki*64;
      if(t1==='n'){for(const p0 of NM[p])if(p0!==k&&p0!==b&&p0!==q)put(((kk+p0)*Q+q0)*64+b);}else for(const ray of RAYS[t1][p])for(const p0 of ray){if(p0===k||p0===b||p0===q)break;put(((kk+p0)*Q+q0)*64+b);}
      if(two){if(t2==='n'){for(const q1 of NM[q])if(q1!==k&&q1!==b&&q1!==p)put((kp+q1)*64+b);}else for(const ray of RAYS[t2][q])for(const q1 of ray){if(q1===k||q1===b||q1===p)break;put((kp+q1)*64+b);}}}
    const nx=[];const dec=(i)=>{const c=cnt[i];if(c===255||c===0)return;if((cnt[i]=c-1)===0){B[i]=d+2;nx.push(i);}};
    for(const j of nw){const b=j&63,base=j-b;for(const b0 of KM[b])dec(base+b0);}   // a square the lone king cannot stand on has no count and is passed over
    if(cap.has(d+1))for(const i of cap.get(d+1))dec(i);
    fr=nx;}
  let left=0;for(const i of calm)if(B[i]===255)left++;
  return {W,B,at,quiet:{positions:calm.length,lost:left}};}
const CACHE={},NAME='qrbn';
// the two letters always in the order q r b n, so 'nr' and 'rn' are one table. Without a queen or a rook the smaller ending is a draw, so 'keep' is 'mate' there, as it is with one piece
function table(t1,t2,goal){const g=goal==='stale'?goal:goal==='keep'&&t2&&(t1==='q'||t1==='r')?goal:'mate',key=t1+(t2||'')+(g==='mate'?'':'/'+g);return CACHE[key]||(CACHE[key]=solve(t1,t2,g));}
function plies(board,turn,goal){let k=-1,b=-1;const ps=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const x=board[r][c];if(!x)continue;const s=r*8+c;if(x.t==='k'){if(x.c==='w')k=s;else b=s;}else if(x.c==='w'&&NAME.includes(x.t))ps.push([x.t,s]);else throw new Error('lone-king-table: not a lone king ending ('+x.c+x.t+')');}
  if(k<0||b<0)throw new Error('lone-king-table: a king is missing');if(!ps.length)return null;if(ps.length>2)throw new Error('lone-king-table: more than two pieces');
  ps.sort((x,y)=>NAME.indexOf(x[0])-NAME.indexOf(y[0]));const T=table(ps[0][0],ps[1]&&ps[1][0],goal);const v=(turn==='w'?T.W:T.B)[T.at(k,ps[0][1],ps[1]?ps[1][1]:-1,b)];return v===255?null:v;}
const toStalemate=(board,turn)=>plies(board,turn,'stale'),keep=(board,turn)=>plies(board,turn,'keep');
const moves=(board,turn,goal)=>{const n=plies(board,turn,goal);return n==null?null:Math.ceil(n/2);};const keepMoves=(board,turn)=>moves(board,turn,'keep');
const KNOWN={q:10,r:16,b:0,n:0,rr:7,rn:16,bn:33,bb:19};
const longest=(key)=>{const T=table(key[0],key[1]);let m=0,won=0;for(const v of T.W)if(v!==255){won++;if(v>m)m=v;}return {moves:won?(m+1)/2:0,won};};
const quiet=(key)=>table(key[0],key[1],'keep').quiet;
module.exports={plies,moves,keep,keepMoves,toStalemate,quiet,longest,KNOWN,_table:table};
if(require.main===module){let bad=0;for(const key of (process.argv.slice(2).length?process.argv.slice(2):Object.keys(KNOWN))){const t0=Date.now(),x=longest(key),ok=x.moves===KNOWN[key];if(!ok)bad++;console.log((ok?'ok    ':'WRONG ')+'K'+key+'K: longest mate '+x.moves+' moves (known '+KNOWN[key]+'), '+x.won+' entries won with White to move, '+(Date.now()-t0)+' ms');}process.exit(bad?1:0);}
