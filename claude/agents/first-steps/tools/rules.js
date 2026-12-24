'use strict';
// what is right and what is wrong in a step of First steps, from the app's own move rules (E: gates/engine-extract.js). The trial of what goes into chess.jsx.
module.exports=(E)=>{
  const FL='abcdefgh',sq=(r,c)=>FL[c]+(8-r),rc=(s)=>[8-(+s[1]),FL.indexOf(s[0])],PN={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'},WORTH={p:1,n:3,b:3,r:5,q:9,k:0};
  const game=(fen)=>E.fromFEN(/ [wb] /.test(fen)?fen:fen+' w - - 0 1');
  const white=(g)=>({...g,turn:'w'});
  const moves=(g,s)=>{const [r,c]=rc(s);return E.getMovesFrom(white(g),r,c);};
  const at=(g,s)=>{const [r,c]=rc(s);return g.board[r][c];};
  const light=(s)=>{const [r,c]=rc(s);return (r+c)%2===0;};
  const all=()=>{const a=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)a.push(sq(r,c));return a;};
  // the squares of a line: 'd' a file, '3' a rank, 'a1h8' a diagonal
  const line=(l)=>l.length===4?(()=>{const [r0,c0]=rc(l.slice(0,2)),[r1,c1]=rc(l.slice(2)),n=Math.abs(r1-r0),o=[];for(let i=0;i<=n;i++)o.push(sq(r0+Math.sign(r1-r0)*i,c0+Math.sign(c1-c0)*i));return o;})():all().filter(s=>l>='a'?s[0]===l:s[1]===l);
  const men=(g,c,t)=>all().filter(s=>{const p=at(g,s);return p&&p.c===c&&(!t||p.t===t);});
  // the black pieces that could take the white king next
  const checkers=(g)=>{const k=E.findKing(g.board,'w');return k?men(g,'b').filter(s=>{const b=E.cloneB(g.board);men(g,'b').forEach(x=>{if(x!==s){const [r,c]=rc(x);b[r][c]=b[r][c]&&b[r][c].t==='k'?b[r][c]:{t:'p',c:'x'};}});return E.isInCheck(b,'w');}):[];};
  const giving=(g)=>{const k=E.findKing(g.board,'b');return k?men(g,'w').filter(s=>{const [r,c]=rc(s),b=E.cloneB(g.board);men(g,'w').forEach(x=>{if(x!==s){const [a,d]=rc(x);b[a][d]={...b[a][d],t:b[a][d].t==='k'?'k':'x'};}});return b[r][c].t!=='k'&&E.isInCheck(b,'b');}):[];};
  const after=(g,m)=>E.makeMove(white(g),m);
  const takers=(h,s)=>{const [r,c]=rc(s);return E.getLegal(h).filter(m=>m.tr===r&&m.tc===c).map(m=>sq(m.fr,m.fc));};   // what of Black's can take on s, Black to move
  // the squares to tap in a step where he taps
  const right=(st,g)=>st.k==='sq'?st.ask:st.k==='line'?line(st.line):st.k==='men'?[].concat(...st.ask.map(a=>men(g,'w',a[0]))):st.k==='reach'?[...new Set(moves(g,st.at).map(m=>sq(m.tr,m.tc)))]
    :st.k==='can'?(st.test==='move'?men(g,'w','p').filter(s=>moves(g,s).length):st.test==='take'?men(g,'b').filter(s=>moves(g,st.at).some(m=>sq(m.tr,m.tc)===s)):checkers(g)):[];
  // whether a move does what the step asks
  const does=(st,g,m)=>{const h=after(g,m),cap=at(g,sq(m.tr,m.tc)),s=E.getStatus(h);
    if(st.test==='take')return !!cap;if(st.test==='most'){const w=E.getLegal(white(g)).map(x=>at(g,sq(x.tr,x.tc))).filter(Boolean).map(p=>WORTH[p.t]);return !!cap&&WORTH[cap.t]===Math.max(...w);}
    if(st.test==='free')return !!cap&&takers(h,sq(m.tr,m.tc)).length===0;if(st.test==='out')return true;if(st.test==='check')return s==='check'||s==='checkmate';if(st.test==='mate')return s==='checkmate';
    if(st.test==='castle')return !!m.castle;if(st.test==='passing')return !!m.epCap;return false;};
  // the fewest moves of one piece to a square while Black stands still
  const fewest=(g0,a,b)=>{let q=[[g0,a]];const seen=new Set([a]);for(let d=1;d<9;d++){const n=[];for(const [g,s] of q)for(const m of moves(g,s)){const t=sq(m.tr,m.tc);if(t===b)return d;if(seen.has(t))continue;seen.add(t);n.push([white(E.makeMove(white(g),m)),t]);}q=n;}return null;};
  const between=(g,a,b)=>{const [r0,c0]=rc(a),[r1,c1]=rc(b),dr=Math.sign(r1-r0),dc=Math.sign(c1-c0);if(!(r0===r1||c0===c1||Math.abs(r1-r0)===Math.abs(c1-c0)))return null;let r=r0+dr,c=c0+dc;while(r!==r1||c!==c1){if(g.board[r][c])return sq(r,c);r+=dr;c+=dc;}return '';};
  const col=(p)=>p.c==='w'?'Your own ':'The black ',nm=(g,s)=>PN[at(g,s).t];
  // why the piece on a cannot go to b, in one line
  const why=(g,a,b,early)=>{const p=at(g,a),q=at(g,b),n=PN[p.t],[r0,c0]=rc(a),[r1,c1]=rc(b),dr=r1-r0,dc=c1-c0,far=Math.max(Math.abs(dr),Math.abs(dc)),str=!dr||!dc,dia=Math.abs(dr)===Math.abs(dc);
    if(a===b)return 'That is the '+n+' itself. Tap a square it can go to.';
    if(p.t!=='k'){const k=E.findKing(g.board,'w');if(k){const b0=E.cloneB(g.board);b0[k[0]][k[1]]=null;if(E.getMovesFrom({...white(g),board:b0},r0,c0).some(m=>m.tr===r1&&m.tc===c1))return E.isInCheck(g.board,'w')?'Your king is still in check then.':'Then your king would be in check.';}}
    const x=between(g,a,b),stop=(s)=>{const o=at(g,s);return (o.c==='w'?'Your own ':'The black ')+PN[o.t]+' on '+s+(o.c==='w'?' is in the way.':' stops it there.');};
    if(p.t==='p'){if(dr>0)return 'A pawn never goes back.';if(dc===0){if(q)return 'The '+(q.c==='b'?'black ':'')+PN[q.t]+' stands right in front of it.';if(x)return 'The '+(at(g,x).c==='b'?'black ':'')+PN[at(g,x).t]+' on '+x+' stops it.';return r0===6?'That is too far. Two squares are the most.':'It may go two squares only from where it starts.';}
      if(dr===-1&&Math.abs(dc)===1)return (early?'A pawn goes straight ahead. Only when it takes a black piece does it go diagonally: that is lesson 6.':'There is nothing to take there. A pawn goes diagonally only when it takes.');return 'A pawn goes straight ahead, not to the side.';}
    if(q&&q.c==='w'&&(p.t==='n'?Math.abs(dr*dc)===2:p.t==='k'?far===1:(x===''&&((p.t!=='b'&&str)||(p.t!=='r'&&dia)))))return 'Your own '+PN[q.t]+' stands there.';
    if(p.t==='r'){if(str&&x)return stop(x);return dia?'That is a diagonal. The rook goes only in a straight line.':'Not in one move. The rook goes only in a straight line.';}
    if(p.t==='b'){if(dia&&x)return stop(x);if(light(a)!==light(b))return 'That is a '+(light(b)?'light':'dark')+' square. This bishop stays on the '+(light(a)?'light':'dark')+' ones.';return 'The color is right, but it is not on one of its diagonals.';}
    if(p.t==='q'){if((str||dia)&&x)return stop(x);return 'Not in one move. The queen goes in a straight line or on a diagonal.';}
    if(p.t==='n')return 'That is not an L. Count two squares in a line, then one to the side.';
    if(c0===4&&r0===7&&r1===7&&Math.abs(dc)===2&&g.castling&&(dc>0?g.castling.wK:g.castling.wQ)){const st=Math.sign(dc);if(E.isInCheck(g.board,'w'))return 'You may not castle out of check.';for(let c=c0+st;c>0&&c<7;c+=st)if(g.board[r0][c])return 'A piece stands between the king and the rook.';
      for(const c of [c0+st,c1]){const o=men(g,'b').find(s=>{const [a1,b1]=rc(s),b2=E.cloneB(g.board);b2[r0][c0]=null;b2[r0][c]=p;return E.getLegal({...g,board:b2,turn:'b',castling:{}}).some(m=>m.fr===a1&&m.fc===b1&&m.tr===r0&&m.tc===c);});if(o)return 'The black '+PN[at(g,o).t]+' can reach '+sq(r0,c)+'. The king may not '+(c===c1?'go':'pass')+' there.';}}
    if(far>1)return 'Too far. The king goes only to a square next to it.';
    const bd=E.cloneB(g.board);bd[r1][c1]=p;bd[r0][c0]=null;const h={...g,board:bd,turn:'b'},by=E.getLegal({...h,castling:{}}).filter(m=>m.tr===r1&&m.tc===c1)[0];
    if(by){const o=g.board[by.fr][by.fc];return 'The black '+PN[o.t]+' can reach '+b+'. Your king may not go there.';}
    return 'The black king stands next to '+b+'. Your king may not go there.';};
  // the line for a wrong tap in a step where he taps; ask: which of a step's asks is open
  const tapWrong=(st,g,s,ask)=>{const p=at(g,s);const ord={1:'1st',2:'2nd',3:'3rd'},rk=(d)=>ord[d]||d+'th';
    if(st.k==='sq'){const t=st.ask[ask||0];return 'That is '+s+'. '+(s[0]===t[0]?'The letter is right. Now look for the '+t[1]+'.':s[1]===t[1]?'The number is right. Now look for the '+t[0]+'.':'First find the '+t[0]+' at the bottom, then go up to the '+t[1]+'.');}
    if(st.k==='line')return st.line.length===4?'That is '+s+'. Begin in the corner on a1 and go from corner to corner.':st.line>='a'?'That is '+s+', on the '+s[0]+'-file. Look for the letter '+st.line+'.':'That is '+s+', on the '+rk(s[1])+' rank. Look for the number '+st.line+'.';
    if(st.k==='men')return !p?'There is no piece on '+s+'.':p.c==='b'?'That one is Black\'s. Yours are the white ones.':'That is a '+PN[p.t]+', on '+s+'.';
    if(st.k==='reach')return why(g,st.at,s,st.at==='e2'||st.at==='b6');
    if(st.k==='can'&&st.test==='move'){if(!p)return 'There is no pawn on '+s+'.';if(p.c==='b')return 'That one is Black\'s. Yours are the white ones.';const [r,c]=rc(s);return 'The black '+PN[g.board[r-1][c].t]+' stands right in front of it.';}
    if(st.k==='can'&&st.test==='take'){const me=PN[at(g,st.at).t];if(!p)return 'There is nothing to take on '+s+'.';if(p.c==='w')return 'That is your own '+PN[p.t]+'.';if(at(g,st.at).t==='p'){const [r0,c0]=rc(st.at),[r1,c1]=rc(s);return c0===c1&&r1===r0-1?'Straight ahead it cannot take. That piece only stops it.':'Too far. It takes only one square ahead, diagonally.';}
      const x=between(g,st.at,s);return x?(at(g,x).c==='w'?'Your own ':'The black ')+PN[at(g,x).t]+' on '+x+' stands in front of it.':'The '+me+' cannot reach '+s+' in one move.';}
    if(st.k==='tell'){const gv=giving(g),bk=sq(...E.findKing(g.board,'b'));if(!p)return 'There is no piece on '+s+'.';if(p.c==='b'&&p.t!=='k')return 'Tap a white piece, or the black king.';if(p.c==='b')return 'Look again: one of your pieces could take it.';return p.t==='k'?'A king never gives check.':'The '+PN[p.t]+' cannot reach '+bk+' from there.';}
    if(st.k==='can'){if(!p)return 'There is no piece on '+s+'.';if(p.c==='w')return 'That one is yours. Look for the black piece that can reach your king.';return 'The black '+PN[p.t]+' cannot reach '+sq(...E.findKing(g.board,'w'))+' from there.';}
    return '';};
  // the line after a legal move that does not do what the step asks (the move is shown and taken back)
  const moveWrong=(st,g,m)=>{const h=after(g,m),s=E.getStatus(h),t=sq(m.tr,m.tc),p=g.board[m.fr][m.fc],cap=at(g,t);
    if(st.test==='take'){const b=men(g,'b')[0];return 'The '+PN[at(g,b).t]+' is still there. Go onto its square, '+b+'.';}
    if(st.test==='most'||st.test==='free'){if(!cap)return 'That takes nothing. Go onto the square of a black piece.';if(st.test==='most')return 'A '+PN[cap.t]+' is worth '+WORTH[cap.t]+'. There is more to win.';const b=takers(h,t)[0];return 'The black '+PN[at(h,b).t]+' on '+b+' takes back. You lose '+WORTH[p.t]+' and win '+WORTH[cap.t]+'.';}
    if(st.test==='check')return 'No check yet. From there none of your pieces could take the black king.';
    if(st.test==='mate'){if(s==='stalemate')return 'Stalemate: Black has no move left, and it is not check. That is only a draw.';if(s!=='check')return 'That is no check. The black king must be in check and have no way out.';
      const L=E.getLegal(h),k=L.find(x=>h.board[x.fr][x.fc].t==='k');return 'Check, but '+(k?(at(h,sq(k.tr,k.tc))?'the king takes your '+PN[at(h,sq(k.tr,k.tc)).t]+'.':'the king gets away to '+sq(k.tr,k.tc)+'.'):'Black can still help the king.');}
    if(st.test==='castle')return p.t==='k'?'That is one step. To castle, the king goes two squares toward the rook.':'Here you castle. Tap the king first; the rook goes by itself.';
    if(st.test==='passing')return p.t==='p'?'The black pawn is still there. Go to d6, and it is taken on the way.':'Here your pawn moves.';
    return '';};
  return {sq,rc,game,moves,at,line,men,right,does,fewest,why,tapWrong,moveWrong,after,PN,WORTH,light,checkers,giving,all};
};
