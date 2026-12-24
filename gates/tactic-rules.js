'use strict';
// gates/tactic-rules.js - WHAT EACH OF THE 13 TACTICS IS, READ OFF THE BOARD (batch 18 #557 TS11, jobs/each-tactic-has-a-practice-set-of-ten-2026-12-23; story US-R357). Gate 543 walks the 130
// puzzles of the practice sets with it; the scripts that chose them (claude/agents/ts11) use it too.
//
// A puzzle belongs in a tactic's practice set when ITS KEY MOVE SHOWS THAT TACTIC ON THE BOARD, whatever label it came with. show(name, w) answers {k, why}: which of his moves shows it (0 the first)
// and a short sentence that says what the board shows, or null. w is walk(E, puzzle): the puzzle's own line played out, one entry for each move of his:
//   {san, m, c, b, from, to, b2, g2, r, rsan, rfrom, rto, b3}: his move, his colour, the board before it, the board after it, the reply and the board after that. w.mate: the line ends in mate.
// The move code is the app's own (gates/engine-extract.js, passed in as E); every reading of a board below is this file's own, a few lines each, and never the app's.
// THE RULES, in words. "takes" is his next move in the line, by the piece named, standing where it stood:
//   Fork             a knight attacks two pieces at once (the king is one, pawns are not), and takes one of them
//   Pawn fork        the same by a pawn
//   Double attack    the same by a queen, a rook or a bishop
//   Pin              the piece he wins cannot leave because its king stands behind it on the line: he takes it, or he pins or attacks it and then takes it, or it can only take the piece that pins it and is taken back
//   Skewer           a rook, bishop or queen attacks a piece (or the king) with one worth no more behind it on the line; the front one goes, he takes the one behind
//   Discovered check one piece moves and the piece behind it gives check, alone
//   Double check     two pieces give check at once
//   Discovered attack one piece moves and opens the line of a piece behind it on to a piece, which that piece then takes
//   Deflection       what he offers is taken by the piece that guarded the square of his next move, which then takes a piece or mates
//   Decoy            what he offers is taken, and on that square the taker is mated, forked, or shuts its own king in for a mate
//   Hanging piece    nothing guards a piece: he takes it for nothing
//   Back-rank mate   mate by a rook or a queen along the back rank, the king shut in by its own men in front of it   (read at the last move)
//   Smothered mate   mate by a knight, the king shut in on every side by its own men                                  (read at the last move)
const V={p:1,n:3,b:3,r:5,q:9,k:100},NAME={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const R4=[[1,0],[-1,0],[0,1],[0,-1]],B4=[[1,1],[1,-1],[-1,1],[-1,-1]],LINE={r:R4,b:B4,q:R4.concat(B4)};
const on=(r,c)=>r>=0&&r<8&&c>=0&&c<8,sq=(q)=>'abcdefgh'[q[1]]+(8-q[0]),opp=(c)=>c==='w'?'b':'w',at=(b,q)=>on(q[0],q[1])?b[q[0]][q[1]]:null,eq=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[1]===b[1];
const all=(b,f)=>{const o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c]&&f(b[r][c],r,c))o.push([r,c]);return o;};
const king=(b,c)=>all(b,p=>p.t==='k'&&p.c===c)[0];
const along=(b,q,d)=>{const o=[];let r=q[0]+d[0],c=q[1]+d[1];while(on(r,c)){if(b[r][c])o.push([r,c]);r+=d[0];c+=d[1];}return o;};   // the pieces met from a square in one direction, nearest first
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
// the piece that pins what stands on q to its king, or null: with q lifted off, a line that was shut is open on to the king
const pinner=(b,q)=>{const p=at(b,q);if(!p||p.t==='k')return null;const k=king(b,p.c);if(!k)return null;const before=guards(b,k,opp(p.c)),after=guards(without(b,q),k,opp(p.c));return after.find(x=>!before.some(y=>eq(x,y))&&!eq(x,q))||null;};
const say=(b,q)=>{const p=at(b,q);return p?(NAME[p.t]+' on '+sq(q)):'?';},list=(b,ts)=>ts.map(q=>say(b,q)).join(' and the ');
function walk(E,p){let g=E.fromFEN(p.fen);const o=[];for(let k=0;k<p.sol.length;k++){const m=E.findMoveBySAN(g,p.sol[k]);if(!m)return null;const g2=E.makeMove(g,m);
    const e={san:p.sol[k],m,c:g.turn,g,b:g.board,from:[m.fr,m.fc],to:[m.tr,m.tc],b2:g2.board,g2,r:null,rsan:null,rfrom:null,rto:null,b3:null};
    const rs=p.reply&&p.reply[k];if(rs){const r=E.findMoveBySAN(g2,rs);if(!r)return null;const g3=E.makeMove(g2,r);Object.assign(e,{r,rsan:rs,rfrom:[r.fr,r.fc],rto:[r.tr,r.tc],b3:g3.board});g=g3;}else g=g2;o.push(e);}
  if(!o.length)return null;o.mate=E.getStatus(o[o.length-1].g2)==='checkmate';o.E=E;return o;}
const mover=(e)=>at(e.b,e.from),took=(e)=>at(e.b,e.to)||(e.m.epCap?{t:'p',c:opp(e.c)}:null),mates=(w,e)=>w.E.getStatus(e.g2)==='checkmate';
const targets=(e)=>bears(e.b2,e.to).filter(q=>{const p=at(e.b2,q);return !!p&&p.c!==e.c&&p.t!=='p';});   // what the piece that has just moved attacks: the enemy king, and pieces, never pawns
const cashes=(w,k,ts)=>{const n=w[k+1];if(!n||!eq(n.from,w[k].to))return null;const t=ts.find(q=>eq(q,n.to));return t&&at(n.b,t)&&at(n.b,t).c!==n.c?t:null;};   // his next move takes one of these with that same piece
const forkBy=(kinds)=>(w,k)=>{const e=w[k],p=mover(e);if(!p||!kinds.includes(p.t)||e.m.promo)return null;const ts=targets(e);if(ts.length<2)return null;
  const t=cashes(w,k,ts);return t?(e.san+' attacks the '+list(e.b2,ts)+' at once, and '+w[k+1].san+' takes the '+say(e.b2,t)):null;};
// a line piece checks the king on X with a piece behind it, and takes that piece when it can
const behind=(w,k,X)=>{const e=w[k];for(const d of LINE[mover(e).t]){const [F,B]=along(e.b2,e.to,d);if(F&&B&&eq(F,X)&&at(e.b2,B).c!==e.c&&at(e.b2,B).t!=='p'&&w.slice(k+1).some(n=>eq(n.to,B)))return B;}return null;};
const RULE={
  'Fork':forkBy(['n']),'Pawn fork':forkBy(['p']),'Double attack':forkBy(['q','r','b']),
  'Pin':(w,k)=>{const e=w[k],n=w[k+1],x=took(e);
    if(x&&x.t!=='p'&&x.t!=='k'){const P=pinner(e.b,e.to);if(P)return 'the '+say(e.b,e.to)+' is pinned to its king by the '+say(e.b,P)+', and '+e.san+' takes it';}
    if(!n)return null;
    if(e.r&&eq(e.rto,e.to)&&eq(n.to,e.to)&&at(e.b2,e.rfrom).t!=='p'&&eq(pinner(e.b2,e.rfrom),e.to))return e.san+' pins the '+say(e.b2,e.rfrom)+' to its king, which can only take it ('+e.rsan+'), and '+n.san+' takes that';
    const y=took(n),q=at(e.b2,n.to),P=(y&&y.t!=='p'&&q&&q.c!==e.c&&hits(e.b2,n.from,n.to))?pinner(e.b2,n.to):null;
    if(P&&(eq(P,e.to)||hits(e.b2,e.to,n.to)))return (eq(P,e.to)?(e.san+' pins the '+say(e.b2,n.to)+' to its king'):('the '+say(e.b2,n.to)+' is pinned to its king by the '+say(e.b2,P)+', '+e.san+' attacks it'))+', and '+n.san+' takes it';
    return null;},
  'Skewer':(w,k)=>{const e=w[k],p=mover(e),n=w[k+1];if(!p||!LINE[p.t]||!n||!e.r||!eq(n.from,e.to))return null;
    for(const d of LINE[p.t]){const [F,B]=along(e.b2,e.to,d);if(!F||!B)continue;const f=at(e.b2,F),x=at(e.b2,B);if(f.c===e.c||x.c===e.c||f.t==='p'||x.t==='p'||x.t==='k'||V[f.t]<V[x.t])continue;
      if(eq(n.to,B)&&eq(e.rfrom,F))return e.san+' attacks the '+say(e.b2,F)+' with the '+say(e.b2,B)+' behind it, and when it moves '+n.san+' takes that';}
    return null;},
  'Discovered check':(w,k)=>{const e=w[k],ch=guards(e.b2,king(e.b2,opp(e.c)),e.c);if(ch.length!==1||eq(ch[0],e.to)||!LINE[at(e.b2,ch[0]).t])return null;return e.san+' uncovers a check from the '+say(e.b2,ch[0]);},
  'Double check':(w,k)=>{const e=w[k],ch=guards(e.b2,king(e.b2,opp(e.c)),e.c);return ch.length>=2?(e.san+' is check from the '+list(e.b2,ch)):null;},
  'Discovered attack':(w,k)=>{const e=w[k],n=w[k+1];if(!n||eq(n.from,e.to))return null;const l=at(e.b2,n.from),x=at(e.b2,n.to);if(!l||!LINE[l.t]||!x||x.c===e.c||x.t==='p'||x.t==='k'||!hits(e.b2,n.from,n.to))return null;
    const b0=e.b2.map(r=>r.slice());b0[e.from[0]][e.from[1]]=mover(e);if(hits(b0,n.from,n.to))return null;   /* the line was open already */
    return e.san+' opens the line of the '+say(e.b2,n.from)+' to the '+say(e.b2,n.to)+', and '+n.san+' takes it';},
  'Deflection':(w,k)=>{const e=w[k],n=w[k+1];if(!n||!e.r||!eq(e.rto,e.to)||eq(n.to,e.to))return null;if(!hits(e.b2,e.rfrom,n.to)||hits(e.b3,e.rto,n.to))return null;const nm=mates(w,n),x=took(n);if(!nm&&!(x&&x.t!=='p'))return null;
    return 'the '+say(e.b2,e.rfrom)+' guards '+sq(n.to)+'; '+e.san+' makes it leave ('+e.rsan+'), and '+n.san+(nm?' is mate':(' takes the '+NAME[x.t]));},
  'Decoy':(w,k)=>{const e=w[k],n=w[k+1];if(!n||!e.r||!eq(e.rto,e.to)||eq(n.to,e.to))return null;const X=e.rto,x=at(e.b3,X),nm=mates(w,n),from=e.san+' draws the '+NAME[x.t]+' to '+sq(X)+', where ';
    if(x.t==='k'){if(nm)return from+n.san+' is mate';if(!guards(n.b2,X,n.c).length)return null;const t=cashes(w,k+1,targets(n).filter(q=>!eq(q,X)))||(LINE[mover(n).t]?behind(w,k+1,X):null);return t?(from+n.san+' checks it and wins the '+say(n.b2,t)):null;}
    if(nm){const K=king(n.b2,x.c);if(Math.max(Math.abs(K[0]-X[0]),Math.abs(K[1]-X[1]))!==1||guards(without(n.b2,X),X,n.c).length)return null;return from+'it shuts its own king in, and '+n.san+' is mate';}   /* a square covered anyway: then it shuts nothing */
    const ts=targets(n);if(ts.length<2||!ts.some(q=>eq(q,X)))return null;const t=cashes(w,k+1,ts);return t?(from+n.san+' attacks the '+list(n.b2,ts)+', and '+w[k+2].san+' takes the '+say(n.b2,t)):null;},
  'Hanging piece':(w,k)=>{const e=w[k],x=took(e);if(!x||x.t==='p'||x.t==='k'||guards(e.b,e.to,x.c).length||guards(e.b2,e.to,x.c).length)return null;return 'nothing guards the '+say(e.b,e.to)+': '+e.san+' takes it for nothing';},
  'Back-rank mate':(w,k)=>{const e=w[k];if(!mates(w,e))return null;const K=king(e.b2,opp(e.c)),back=e.c==='w'?0:7,fr=e.c==='w'?1:6;if(K[0]!==back)return null;const ch=guards(e.b2,K,e.c);if(!ch.length||!ch.every(q=>q[0]===back&&'rq'.includes(at(e.b2,q).t)))return null;
    const front=[-1,0,1].map(d=>[fr,K[1]+d]).filter(q=>on(q[0],q[1])),own=front.filter(q=>at(e.b2,q)&&at(e.b2,q).c===opp(e.c));return own.length>=2?(e.san+' is mate along the back rank, the king shut in by its own men on '+own.map(sq).join(', ')):null;},
  'Smothered mate':(w,k)=>{const e=w[k];if(!mates(w,e)||mover(e).t!=='n')return null;const K=king(e.b2,opp(e.c)),ch=guards(e.b2,K,e.c);if(ch.length!==1||!eq(ch[0],e.to))return null;const near=LINE.q.map(d=>[K[0]+d[0],K[1]+d[1]]).filter(q=>on(q[0],q[1]));
    return near.every(q=>at(e.b2,q)&&at(e.b2,q).c===opp(e.c))?(e.san+' is mate by the knight, the king shut in on every side by its own men'):null;}
};
const ORDER=['Fork','Pin','Skewer','Discovered check','Back-rank mate','Smothered mate','Double attack','Pawn fork','Double check','Hanging piece','Deflection','Decoy','Discovered attack'];   // as the app lists them
const LAST=['Back-rank mate','Smothered mate'];
const show=(name,w)=>{if(!w)return null;for(let k=LAST.includes(name)?w.length-1:0;k<w.length;k++){const why=RULE[name](w,k);if(why)return {k,why};}return null;};
// what the whole line wins him, in pawns: the men on the board after it less those before it, less what the piece that took last loses if it is taken back; a mate is 'mate'
const men=(b,c)=>all(b,p=>p.t!=='k').reduce((n,q)=>n+(at(b,q).c===c?1:-1)*V[at(b,q).t],0);
const wins=(w)=>{if(w.mate)return 'mate';const c=w[0].c,L=w[w.length-1],back=guards(L.b2,L.to,opp(c)),mine=guards(L.b2,L.to,c),t=at(L.b2,L.to);const risk=(back.length&&took(L))?Math.max(0,V[t.t]-(mine.length?Math.min(...back.map(q=>V[at(L.b2,q).t])):0)):0;return men(L.b2,c)-men(w[0].b,c)-risk;};
module.exports={RULE,ORDER,LAST,walk,show,wins,V,NAME,sq,at,eq,king,guards,bears,pinner,mover,took,targets};
