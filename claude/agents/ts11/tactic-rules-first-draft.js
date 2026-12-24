'use strict';
// gates/tactic-rules.js - WHAT EACH OF THE 13 TACTICS IS, READ OFF THE BOARD (batch 18 TS11, jobs/each-tactic-has-a-practice-set-of-ten-2026-12-23, story US-R357).
//
// A puzzle belongs in a tactic's practice set when its key move shows that tactic ON THE BOARD, whatever label it came with. RULES[name](w) answers with a short sentence that says what the
// board shows, or null. w is walk(E, puzzle): his moves and Black's or White's replies played out, one entry a move of his: {b, m, san, b2, r, b3}: the board before his move, the move,
// the board after it, the reply and the board after that. The move code is the app's own (gates/engine-extract.js); every reading of the board below is this file's own, never the app's.
const V={p:1,n:3,b:3,r:5,q:9,k:100},NAME={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const R4=[[1,0],[-1,0],[0,1],[0,-1]],B4=[[1,1],[1,-1],[-1,1],[-1,-1]],LINE={r:R4,b:B4,q:R4.concat(B4)};
const on=(r,c)=>r>=0&&r<8&&c>=0&&c<8,sq=(r,c)=>'abcdefgh'[c]+(8-r),opp=(c)=>c==='w'?'b':'w',at=(b,q)=>on(q[0],q[1])?b[q[0]][q[1]]:null,eq=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[1]===b[1];
const all=(b,f)=>{const o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c]&&f(b[r][c],r,c))o.push([r,c]);return o;};
const king=(b,c)=>all(b,p=>p.t==='k'&&p.c===c)[0];
// the pieces met from a square in one direction, nearest first
const along=(b,q,d)=>{const o=[];let r=q[0]+d[0],c=q[1]+d[1];while(on(r,c)){if(b[r][c])o.push([r,c]);r+=d[0];c+=d[1];}return o;};
// the squares a piece bears on (its own side's pieces too, which it guards)
const bears=(b,q)=>{const p=at(b,q),o=[];if(!p)return o;const add=(r,c)=>{if(on(r,c))o.push([r,c]);};
  if(p.t==='p'){const d=p.c==='w'?-1:1;add(q[0]+d,q[1]-1);add(q[0]+d,q[1]+1);}
  else if(p.t==='n')for(const [x,y] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])add(q[0]+x,q[1]+y);
  else if(p.t==='k')for(const [x,y] of LINE.q)add(q[0]+x,q[1]+y);
  else for(const [x,y] of LINE[p.t]){let r=q[0]+x,c=q[1]+y;while(on(r,c)){o.push([r,c]);if(b[r][c])break;r+=x;c+=y;}}
  return o;};
const hits=(b,q,t)=>bears(b,q).some(x=>eq(x,t));
const guards=(b,t,c)=>all(b,(p,r,k)=>p.c===c&&!(r===t[0]&&k===t[1])&&hits(b,[r,k],t));   // the pieces of colour c that bear on a square
const without=(b,q)=>b.map((row,r)=>row.map((p,c)=>(r===q[0]&&c===q[1])?null:p));
// the piece that pins what stands on q to its king, or null
const pinner=(b,q)=>{const p=at(b,q);if(!p||p.t==='k')return null;const k=king(b,p.c);if(!k)return null;const before=guards(b,k,opp(p.c)),after=guards(without(b,q),k,opp(p.c));return after.find(x=>!before.some(y=>eq(x,y))&&!eq(x,q))||null;};
const say=(b,q)=>{const p=at(b,q);return p?(NAME[p.t]+' on '+sq(q[0],q[1])):'?';};
function walk(E,p){let g=E.fromFEN(p.fen);const o=[];for(let k=0;k<p.sol.length;k++){const m=E.findMoveBySAN(g,p.sol[k]);if(!m)return null;const g2=E.makeMove(g,m);const e={b:g.board,m,san:p.sol[k],c:g.turn,g,g2,b2:g2.board,r:null,b3:null,from:[m.fr,m.fc],to:[m.tr,m.tc]};
    const rs=p.reply&&p.reply[k];if(rs){const r=E.findMoveBySAN(g2,rs);if(!r)return null;const g3=E.makeMove(g2,r);e.r=r;e.rsan=rs;e.rfrom=[r.fr,r.fc];e.rto=[r.tr,r.tc];e.b3=g3.board;g=g3;}else g=g2;o.push(e);}
  o.mate=E.getStatus(o[o.length-1].g2)==='checkmate';o.E=E;return o;}
const mover=(e)=>at(e.b,e.from),took=(e)=>at(e.b,e.to)||(e.m.epCap?{t:'p',c:opp(e.c)}:null);
// what the piece that has just moved attacks: the enemy king, and pieces (never pawns)
const targets=(e)=>bears(e.b2,e.to).filter(q=>{const p=at(e.b2,q);return !!p&&p.c!==e.c&&p.t!=='p';});
// his next move takes one of these with the piece that attacked it, standing where it stood
const cashes=(w,k,ts)=>{const n=w[k+1];if(!n||!eq(n.from,w[k].to))return null;const t=ts.find(q=>eq(q,n.to));return t&&at(n.b,t)&&at(n.b,t).c!==n.c?t:null;};
const list=(b,ts)=>ts.map(q=>say(b,q)).join(' and the ');
const forkBy=(kinds)=>(w,k)=>{const e=w[k],p=mover(e);if(!p||!kinds.includes(p.t)||e.m.promo)return null;const ts=targets(e);if(ts.length<2)return null;
  const t=cashes(w,k,ts);if(!t)return null;return e.san+' attacks the '+list(e.b2,ts)+' at once, and '+w[k+1].san+' takes the '+say(e.b2,t);};
const KIND={
  'Fork':(w,k)=>forkBy(['n'])(w,k),
  'Pawn fork':(w,k)=>forkBy(['p'])(w,k),
  'Double attack':(w,k)=>forkBy(['q','r','b'])(w,k),
  // a line piece attacks a piece with a smaller one, or one as big, behind it on the same line; the front one moves, he takes the one behind
  'Skewer':(w,k)=>{const e=w[k],p=mover(e),n=w[k+1];if(!p||!LINE[p.t]||!n||!eq(n.from,e.to))return null;for(const d of LINE[p.t]){const L=along(e.b2,e.to,d);if(L.length<2)continue;const [F,B]=L,f=at(e.b2,F),x=at(e.b2,B);if(f.c===e.c||x.c===e.c||x.t==='p'||x.t==='k'||f.t==='p')continue;if(!(V[f.t]>=V[x.t]))continue;
      if(eq(n.to,B)&&e.r&&eq(e.rfrom,F))return e.san+' attacks the '+say(e.b2,F)+' with the '+say(e.b2,B)+' behind it, and when it moves '+n.san+' takes that';}return null;},
  // one piece moves, the piece behind it gives check
  'Discovered check':(w,k)=>{const e=w[k],K=king(e.b2,opp(e.c)),ch=guards(e.b2,K,e.c);if(ch.length!==1||eq(ch[0],e.to))return null;const q=at(e.b2,ch[0]);return LINE[q.t]?(e.san+' uncovers a check from the '+say(e.b2,ch[0])):null;},
  'Double check':(w,k)=>{const e=w[k],K=king(e.b2,opp(e.c)),ch=guards(e.b2,K,e.c);return ch.length>=2?(e.san+' is check from the '+list(e.b2,ch)):null;},
  // one piece moves and opens the line of the piece behind it on to a piece, which that piece then takes
  'Discovered attack':(w,k)=>{const e=w[k],n=w[k+1];if(!n)return null;for(const L of all(e.b2,(p,r,c)=>p.c===e.c&&!!LINE[p.t]&&!eq([r,c],e.to))){for(const q of bears(e.b2,L)){const x=at(e.b2,q);if(!x||x.c===e.c||x.t==='p'||x.t==='k'||hits(e.b,L,q)&&at(e.b,q))continue;
        const b0=e.b2.map(r=>r.slice());b0[e.from[0]][e.from[1]]=mover(e);if(hits(b0,L,q))continue;   /* the line was open already */if(eq(n.from,L)&&eq(n.to,q))return e.san+' opens the line of the '+say(e.b2,L)+' to the '+say(e.b2,q)+', and '+n.san+' takes it';}}return null;},
  // the piece he wins cannot leave because it would open its king to a line: he takes it, or attacks it and then takes it
  'Pin':(w,k)=>{const e=w[k],n=w[k+1];const x=took(e);
    if(x&&x.t!=='p'&&x.t!=='k'){const P=pinner(e.b,e.to);if(P)return 'the '+say(e.b,e.to)+' is pinned to its king by the '+say(e.b,P)+', and '+e.san+' takes it';}
    if(n&&e.r&&eq(e.rto,e.to)&&eq(n.to,e.to)){const P=pinner(e.b2,e.rfrom);if(P&&eq(P,e.to)&&at(e.b2,e.rfrom).t!=='p')return e.san+' pins the '+say(e.b2,e.rfrom)+' to its king, which can only take it ('+e.rsan+'), and '+n.san+' takes that';}
    if(n){const y=took(n);if(y&&y.t!=='p'){const P=pinner(e.b2,n.to);if(P&&at(e.b2,n.to)&&at(e.b2,n.to).c!==e.c&&hits(e.b2,n.from,n.to)&&(eq(P,e.to)||hits(e.b2,e.to,n.to)))return (eq(P,e.to)?(e.san+' pins the '+say(e.b2,n.to)+' to its king'):('the '+say(e.b2,n.to)+' is pinned to its king by the '+say(e.b2,P)+', '+e.san+' attacks it'))+', and '+n.san+' takes it';}}
    return null;},
  // the piece that guards the square of his next move is made to leave its post
  'Deflection':(w,k)=>{const e=w[k],n=w[k+1];if(!n||!e.r)return null;const D=e.rfrom,d=at(e.b2,D);if(!d)return null;if(!eq(e.rto,e.to))return null;/* it takes what he offers */if(eq(n.to,e.to))return null;/* he only takes back */
    if(!hits(e.b2,D,n.to))return null;if(hits(e.b3,e.rto,n.to))return null;const nm=w.E.getStatus(n.g2)==='checkmate',x=took(n);if(!nm&&!(x&&x.t!=='p'))return null;
    return 'the '+say(e.b2,D)+' guards '+sq(n.to[0],n.to[1])+'; '+e.san+' makes it leave ('+e.rsan+'), and '+n.san+(nm?' is mate':(' takes the '+NAME[x.t]));},
  // a piece is drawn on to a square where it is then hit, or where it shuts its own king in
  'Decoy':(w,k)=>{const e=w[k],n=w[k+1];if(!n||!e.r||!eq(e.rto,e.to))return null;const X=e.rto,x=at(e.b3,X);if(!x)return null;const nm=w.E.getStatus(n.g2)==='checkmate';if(eq(n.to,X))return null;
    if(x.t==='k'){const ch=guards(n.b2,X,n.c);if(!ch.length)return null;const ts=targets(n).filter(q=>!eq(q,X));if(nm)return e.san+' draws the king to '+sq(X[0],X[1])+', where '+n.san+' is mate';const t=cashes(w,k+1,ts);return t?(e.san+' draws the king to '+sq(X[0],X[1])+', where '+n.san+' checks it and attacks the '+say(n.b2,t)+', which '+w[k+2].san+' takes'):null;}
    if(nm){const K=king(n.b2,x.c);const near=Math.max(Math.abs(K[0]-X[0]),Math.abs(K[1]-X[1]))===1;if(!near)return null;const b=without(n.b2,X);if(guards(b,X,n.c).length)return null;/* the square would be covered anyway */return e.san+' draws the '+NAME[x.t]+' to '+sq(X[0],X[1])+', where it shuts its own king in, and '+n.san+' is mate';}
    const ts=targets(n);if(!ts.some(q=>eq(q,X))||ts.length<2)return null;const t=cashes(w,k+1,ts);return t?(e.san+' draws the '+NAME[x.t]+' to '+sq(X[0],X[1])+', where '+n.san+' attacks the '+list(n.b2,ts)+', and '+w[k+2].san+' takes the '+say(n.b2,t)):null;},
  // a piece nothing guards, taken for nothing
  'Hanging piece':(w,k)=>{const e=w[k],x=took(e);if(!x||x.t==='p'||x.t==='k')return null;if(guards(e.b,e.to,x.c).length)return null;if(guards(e.b2,e.to,x.c).length)return null;return 'nothing guards the '+say(e.b,e.to)+': '+e.san+' takes it for nothing';},
  // mate along the back rank, the king shut in by its own men in front of it
  'Back-rank mate':(w,k)=>{const e=w[k];if(k!==w.length-1||!w.mate)return null;const K=king(e.b2,opp(e.c)),back=e.c==='w'?0:7,fr=e.c==='w'?1:6;if(K[0]!==back)return null;const ch=guards(e.b2,K,e.c);if(!ch.length||!ch.every(q=>q[0]===back&&'rq'.includes(at(e.b2,q).t)))return null;
    const front=[-1,0,1].map(d=>[fr,K[1]+d]).filter(q=>on(q[0],q[1])),own=front.filter(q=>at(e.b2,q)&&at(e.b2,q).c===opp(e.c));return own.length>=2||own.length===front.length?(e.san+' is mate along the back rank, the king shut in by its own men on '+own.map(q=>sq(q[0],q[1])).join(', ')):null;},
  'Smothered mate':(w,k)=>{const e=w[k];if(k!==w.length-1||!w.mate||mover(e).t!=='n')return null;const K=king(e.b2,opp(e.c)),ch=guards(e.b2,K,e.c);if(ch.length!==1||!eq(ch[0],e.to))return null;const near=LINE.q.map(d=>[K[0]+d[0],K[1]+d[1]]).filter(q=>on(q[0],q[1]));
    return near.every(q=>at(e.b2,q)&&at(e.b2,q).c===opp(e.c))?(e.san+' is mate by the knight, the king shut in on every side by its own men'):null;}
};
const ORDER=['Fork','Pin','Skewer','Discovered check','Back-rank mate','Smothered mate','Double attack','Pawn fork','Double check','Hanging piece','Deflection','Decoy','Discovered attack'];
// {k, why} for the first of his moves that shows the tactic, or null. The two mates are read at the last move, every other tactic at the key move
const show=(name,w)=>{if(!w)return null;for(let k=0;k<w.length;k++){const y=KIND[name](w,k);if(y)return {k,why:y};}return null;};
module.exports={KIND,ORDER,walk,show,V,NAME,sq,at,guards,bears,king,targets,took,mover,pinner};
