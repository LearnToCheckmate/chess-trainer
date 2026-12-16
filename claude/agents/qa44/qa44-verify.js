// ═══════════════════════════════════════════════════════════════
//  CHESS ENGINE
// ═══════════════════════════════════════════════════════════════
const FILES='abcdefgh';
const rc2sq=(r,c)=>FILES[c]+(8-r);
const inB=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const opp=c=>c==='w'?'b':'w';
function initBoard(){const b=Array(8).fill(null).map(()=>Array(8).fill(null));const bk=['r','n','b','q','k','b','n','r'];for(let c=0;c<8;c++){b[0][c]={t:bk[c],c:'b'};b[7][c]={t:bk[c],c:'w'};b[1][c]={t:'p',c:'b'};b[6][c]={t:'p',c:'w'};}return b;}
const cloneB=b=>b.map(r=>r.map(s=>s?{...s}:null));
function initGame(){return{board:initBoard(),turn:'w',castling:{wK:true,wQ:true,bK:true,bQ:true},ep:null,history:[]};}
function fromFEN(fen){const parts=String(fen||'').trim().split(/\s+/);const rows=(parts[0]||'').split('/');const board=Array(8).fill(null).map(()=>Array(8).fill(null));for(let r=0;r<8;r++){let c=0;for(const ch of (rows[r]||'')){if(/[1-8]/.test(ch)){c+=+ch;}else if(c<8){board[r][c]={t:ch.toLowerCase(),c:(ch===ch.toUpperCase())?'w':'b'};c++;}}}const turn=parts[1]==='b'?'b':'w';const cs=parts[2]||'-';return{board,turn,castling:{wK:cs.includes('K'),wQ:cs.includes('Q'),bK:cs.includes('k'),bQ:cs.includes('q')},ep:(parts[3]&&parts[3]!=='-'&&parts[3].length>=2)?[8-(+parts[3][1]),FILES.indexOf(parts[3][0])]:null,history:[]};}
function toFEN(game){const rows=[];for(let r=0;r<8;r++){let row='',empty=0;for(let c=0;c<8;c++){const p=game.board[r][c];if(p){if(empty){row+=empty;empty=0;}row+=p.c==='w'?p.t.toUpperCase():p.t;}else empty++;}if(empty)row+=empty;rows.push(row);}const cs=[game.castling.wK?'K':'',game.castling.wQ?'Q':'',game.castling.bK?'k':'',game.castling.bQ?'q':''].join('')||'-';const ep=game.ep?FILES[game.ep[1]]+(8-game.ep[0]):'-';return rows.join('/')+' '+game.turn+' '+cs+' '+ep+' 0 1';}
// Net material from White's point of view, in standard points (pawn 1, N/B 3, R 5, Q 9). Positive = White ahead.
function materialDiff(board){const v={p:1,n:3,b:3,r:5,q:9,k:0};let s=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=board[r][c];if(p)s+=(p.c==='w'?1:-1)*v[p.t];}return s;}
// #547 item (106): a position neither side can mate in is a draw by INSUFFICIENT MATERIAL - K v K, K + one minor v K, and any
// number of bishops (either side) all standing on squares of one colour. Kept to one line so a gate can read it from this file.
function insufficientMaterial(board){const minors=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=board[r][c];if(!p||p.t==='k')continue;if(p.t==='p'||p.t==='r'||p.t==='q')return false;minors.push({t:p.t,sq:(r+c)%2});}if(minors.length<=1)return true;if(minors.every(m=>m.t==='b')){const s0=minors[0].sq;return minors.every(m=>m.sq===s0);}return false;}
// #549 item (92): a DEAD POSITION - kings and pawns only, every pawn blocked head-on by a pawn, no pawn able to capture now, no
// en-passant square, and neither king able ever to reach an enemy pawn no enemy pawn defends. Then no pawn can ever move, no king can
// ever leave the squares it can walk to, no check can ever be given, so no mate is possible. SOUND, NOT COMPLETE: it only says 'dead'
// when that argument holds (the walk ignores the other king, which can only shrink what a king reaches); a position it misses plays on.
// Kept to one line so gate 29 can read it out and run it, as it does insufficientMaterial.
function deadPosition(game){const b=game&&game.board;if(!b||game.ep)return false;const pw=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(!p||p.t==='k')continue;if(p.t!=='p')return false;pw.push([r,c,p.c]);}if(!pw.length)return false;const att={w:new Set(),b:new Set()};for(const [r,c,col] of pw){const d=col==='w'?-1:1,tr=r+d;if(tr<0||tr>7)return false;const f=b[tr][c];if(!f||f.t!=='p')return false;for(const dc of[-1,1]){const tc=c+dc;if(tc<0||tc>7)continue;const q=b[tr][tc];if(q&&q.c!==col)return false;att[col].add(tr*8+tc);}}for(const col of['w','b']){const en=col==='w'?'b':'w';let k=-1;for(let i=0;i<64;i++){const p=b[i>>3][i&7];if(p&&p.t==='k'&&p.c===col)k=i;}if(k<0)return false;const seen=new Set([k]),q=[k];while(q.length){const s=q.pop(),r=s>>3,c=s&7;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const nr=r+dr,nc=c+dc;if(nr<0||nr>7||nc<0||nc>7)continue;const n=nr*8+nc,p=b[nr][nc];if(p&&p.t==='p'){if(p.c===en&&!att[en].has(n))return false;continue;}if(att[en].has(n)||seen.has(n))continue;seen.add(n);q.push(n);}}}return true;}
function capturedList(board){const full={p:8,n:2,b:2,r:2,q:1};const cnt={w:{p:0,n:0,b:0,r:0,q:0},b:{p:0,n:0,b:0,r:0,q:0}};for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=board[r][c];if(p&&p.t!=='k'&&cnt[p.c])cnt[p.c][p.t]++;}const mk=(side)=>{const o=side==='w'?'b':'w';const a=[];['q','r','b','n','p'].forEach(t=>{const miss=full[t]-cnt[o][t];for(let i=0;i<miss;i++)a.push(t);});return a;};return {w:mk('w'),b:mk('b')};}
// Player-facing material readout. tone: good/bad (vs computer), lead (vs human), neutral (even).
function materialLabel(board,opponent,pColor){const md=materialDiff(board);if(opponent==='computer'){const pl=pColor==='w'?md:-md;return{text:pl>0?`You're up ${pl}`:pl<0?`You're down ${-pl}`:'Material even',tone:pl>0?'good':pl<0?'bad':'neutral',diff:md};}return{text:md>0?`White +${md}`:md<0?`Black +${-md}`:'Material even',tone:md!==0?'lead':'neutral',diff:md};}
function isAttacked(board,r,c,by){
  for(const[dr,dc]of[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){const nr=r+dr,nc=c+dc;if(inB(nr,nc)&&board[nr][nc]?.t==='n'&&board[nr][nc]?.c===by)return true;}
  for(const[dr,dc]of[[-1,0],[1,0],[0,-1],[0,1]]){let nr=r+dr,nc=c+dc;while(inB(nr,nc)){const p=board[nr][nc];if(p){if(p.c===by&&(p.t==='r'||p.t==='q'))return true;break;}nr+=dr;nc+=dc;}}
  for(const[dr,dc]of[[-1,-1],[-1,1],[1,-1],[1,1]]){let nr=r+dr,nc=c+dc;while(inB(nr,nc)){const p=board[nr][nc];if(p){if(p.c===by&&(p.t==='b'||p.t==='q'))return true;break;}nr+=dr;nc+=dc;}}
  for(const[dr,dc]of[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){const nr=r+dr,nc=c+dc;if(inB(nr,nc)&&board[nr][nc]?.t==='k'&&board[nr][nc]?.c===by)return true;}
  const pd=by==='w'?1:-1;for(const dc of[-1,1]){const nr=r+pd,nc=c+dc;if(inB(nr,nc)&&board[nr][nc]?.t==='p'&&board[nr][nc]?.c===by)return true;}
  return false;
}
function findKing(board,color){for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(board[r][c]?.t==='k'&&board[r][c]?.c===color)return[r,c];return null;}
const isInCheck=(board,color)=>{const k=findKing(board,color);return k?isAttacked(board,k[0],k[1],opp(color)):false;};
function pseudoMoves(game,r,c){
  const{board,ep}=game;const p=board[r][c];if(!p)return[];const{t,c:color}=p;const enemy=opp(color);const moves=[];
  const push=(tr,tc,x={})=>{if(!inB(tr,tc)||board[tr][tc]?.c===color)return;moves.push({fr:r,fc:c,tr,tc,...x});};
  const slide=(dr,dc)=>{let tr=r+dr,tc=c+dc;while(inB(tr,tc)){const s=board[tr][tc];if(s){if(s.c!==color)moves.push({fr:r,fc:c,tr,tc});break;}moves.push({fr:r,fc:c,tr,tc});tr+=dr;tc+=dc;}};
  if(t==='p'){const dir=color==='w'?-1:1,start=color==='w'?6:1,prow=color==='w'?0:7;
    if(inB(r+dir,c)&&!board[r+dir][c]){if(r+dir===prow){for(const pt of['q','r','b','n'])moves.push({fr:r,fc:c,tr:r+dir,tc:c,promo:pt});}else{moves.push({fr:r,fc:c,tr:r+dir,tc:c});if(r===start&&!board[r+2*dir][c])moves.push({fr:r,fc:c,tr:r+2*dir,tc:c,dp:true});}}
    for(const dc of[-1,1]){const tr=r+dir,tc=c+dc;if(!inB(tr,tc))continue;if(board[tr][tc]?.c===enemy){if(tr===prow){for(const pt of['q','r','b','n'])moves.push({fr:r,fc:c,tr,tc,promo:pt});}else moves.push({fr:r,fc:c,tr,tc});}if(ep&&tr===ep[0]&&tc===ep[1])moves.push({fr:r,fc:c,tr,tc,epCap:true});}}
  if(t==='n'){for(const[dr,dc]of[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]])push(r+dr,c+dc);}
  if(t==='b'||t==='q'){for(const[dr,dc]of[[-1,-1],[-1,1],[1,-1],[1,1]])slide(dr,dc);}
  if(t==='r'||t==='q'){for(const[dr,dc]of[[-1,0],[1,0],[0,-1],[0,1]])slide(dr,dc);}
  if(t==='k'){for(const[dr,dc]of[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]])push(r+dr,c+dc);}
  return moves;
}
function applyMove(board,move){const nb=cloneB(board);const piece=nb[move.fr][move.fc];nb[move.tr][move.tc]=move.promo?{t:move.promo,c:piece.c}:{...piece};nb[move.fr][move.fc]=null;if(move.epCap)nb[move.fr][move.tc]=null;if(move.castle==='K'){nb[move.tr][5]=nb[move.tr][7];nb[move.tr][7]=null;}if(move.castle==='Q'){nb[move.tr][3]=nb[move.tr][0];nb[move.tr][0]=null;}return nb;}
function getLegal(game){
  const{board,turn,castling}=game;const legal=[];
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    if(board[r][c]?.c!==turn)continue;
    for(const mv of pseudoMoves(game,r,c)){const nb=applyMove(board,mv);if(!isInCheck(nb,turn))legal.push(mv);}
    if(board[r][c].t==='k'&&!isInCheck(board,turn)){
      if(turn==='w'&&r===7&&c===4){if(castling.wK&&board[7][7]?.t==='r'&&board[7][7]?.c==='w'&&!board[7][5]&&!board[7][6]&&!isAttacked(board,7,5,'b')&&!isAttacked(board,7,6,'b'))legal.push({fr:7,fc:4,tr:7,tc:6,castle:'K'});if(castling.wQ&&board[7][0]?.t==='r'&&board[7][0]?.c==='w'&&!board[7][1]&&!board[7][2]&&!board[7][3]&&!isAttacked(board,7,3,'b')&&!isAttacked(board,7,2,'b'))legal.push({fr:7,fc:4,tr:7,tc:2,castle:'Q'});}
      if(turn==='b'&&r===0&&c===4){if(castling.bK&&board[0][7]?.t==='r'&&board[0][7]?.c==='b'&&!board[0][5]&&!board[0][6]&&!isAttacked(board,0,5,'w')&&!isAttacked(board,0,6,'w'))legal.push({fr:0,fc:4,tr:0,tc:6,castle:'K'});if(castling.bQ&&board[0][0]?.t==='r'&&board[0][0]?.c==='b'&&!board[0][1]&&!board[0][2]&&!board[0][3]&&!isAttacked(board,0,3,'w')&&!isAttacked(board,0,2,'w'))legal.push({fr:0,fc:4,tr:0,tc:2,castle:'Q'});}
    }
  }
  return legal;
}
function getMovesFrom(game,r,c){return getLegal(game).filter(m=>m.fr===r&&m.fc===c);}
function disambig(game,move){
  const piece=game.board[move.fr][move.fc];if(piece.t==='p'||piece.t==='k')return'';
  const others=getLegal(game).filter(m=>m.tr===move.tr&&m.tc===move.tc&&!(m.fr===move.fr&&m.fc===move.fc)&&game.board[m.fr][m.fc]?.t===piece.t);
  if(others.length===0)return'';
  const sameFile=others.some(m=>m.fc===move.fc),sameRank=others.some(m=>m.fr===move.fr);
  if(!sameFile)return FILES[move.fc];if(!sameRank)return String(8-move.fr);return FILES[move.fc]+(8-move.fr);
}
function toSAN(game,move,nb){const piece=game.board[move.fr][move.fc];if(move.castle==='K')return'O-O';if(move.castle==='Q')return'O-O-O';const tgt=rc2sq(move.tr,move.tc);const isCap=!!game.board[move.tr][move.tc]||move.epCap;const chk=isInCheck(nb,opp(piece.c));
  // #358 SAN has always rendered checkmate as '+'. It is wrong notation, and it quietly broke #357:
  // a mate reached through the engine's own best move (bestSan, which comes from here) read as an
  // ordinary check, so "Nxb8 Rd8# is mate" degraded to "Nxb8 Rd8+ follows" on exactly the lines
  // that most needed the word. Stale castling or ep rights on the probe can only ADD an escape,
  // so this can under-report mate but never invent one.
  let _mate=false; if(chk){try{_mate=getLegal({...game,board:nb,turn:opp(piece.c)}).length===0;}catch(e){}}
  let san='';if(piece.t==='p'){if(isCap)san=FILES[move.fc]+'x';san+=tgt;if(move.promo)san+='='+move.promo.toUpperCase();}else{san=piece.t.toUpperCase()+disambig(game,move);if(isCap)san+='x';san+=tgt;}san+=chk?(_mate?'#':'+'):'';return san;}
function makeMove(game,move){
  const piece=game.board[move.fr][move.fc];const nb=applyMove(game.board,move);const dir=piece?.c==='w'?-1:1;
  const ca={...game.castling};
  if(piece?.t==='k'){if(piece.c==='w'){ca.wK=ca.wQ=false;}else{ca.bK=ca.bQ=false;}}
  if(piece?.t==='r'){if(move.fr===7&&move.fc===7)ca.wK=false;if(move.fr===7&&move.fc===0)ca.wQ=false;if(move.fr===0&&move.fc===7)ca.bK=false;if(move.fr===0&&move.fc===0)ca.bQ=false;}
  if(move.tr===7&&move.tc===7)ca.wK=false;if(move.tr===7&&move.tc===0)ca.wQ=false;if(move.tr===0&&move.tc===7)ca.bK=false;if(move.tr===0&&move.tc===0)ca.bQ=false;
  const nextTurn=opp(game.turn);const newEP=move.dp?[move.fr+dir,move.fc]:null;
  const next={board:nb,turn:nextTurn,castling:ca,ep:newEP,history:game.history};
  let san=toSAN(game,move,nb);
  const nL=getLegal(next);if(isInCheck(nb,nextTurn)&&nL.length===0)san=san.replace(/\+$/,'#');
  return{...next,history:[...game.history,{san,move}]};
}
function getStatus(game){const l=getLegal(game);const chk=isInCheck(game.board,game.turn);if(l.length===0)return chk?'checkmate':'stalemate';return chk?'check':'playing';}

// ═══════════════════════════════════════════════════════════════
function cleanSAN(s){return s.replace(/[+#!?]/g,'').replace(/0-0-0/gi,'O-O-O').replace(/0-0/gi,'O-O').replace(/e\.p\.?/gi,'').trim();}
function findMoveBySAN(game,san){const want=cleanSAN(san);for(const mv of getLegal(game)){const nb=applyMove(game.board,mv);if(cleanSAN(toSAN(game,mv,nb))===want)return mv;}return null;}
const MV="d4 d5 e3 Nf6 Bd3 Nc6 c3 Bg4 Nf3 e6 O-O a6 Re1 e5 Nbd2 Bd6 h3 Bh5 dxe5 Nxe5 Nxe5 Bxe5 Nf3 Bd6 e4 dxe4 Bxe4".split(' ');
let g=initGame();const out=[];
MV.forEach((s,i)=>{const mv=findMoveBySAN(g,s);if(!mv)throw new Error('ILLEGAL ply '+(i+1)+' '+s);g=makeMove(g,mv);out.push(g.history[g.history.length-1].san);
 if(i===11){const f=toFEN(g).split(' ');f[4]='0';f[5]='7';console.log('FEN after ply 12:',f.join(' '));console.log('target         :','r2qkb1r/1pp2ppp/p1n1pn2/3p4/3P2b1/2PBPN2/PP3PPP/RNBQ1RK1 w kq - 0 7');console.log('match(board+turn+castling+ep):',f.slice(0,4).join(' ')==='r2qkb1r/1pp2ppp/p1n1pn2/3p4/3P2b1/2PBPN2/PP3PPP/RNBQ1RK1 w kq -');}});
console.log('plies',out.length);let p='';out.forEach((s,i)=>{p+=(i%2?'':(i/2+1)+'. ')+s+' '});console.log(p);
console.log('ply13',out[12],'ply14',out[13],'status',getStatus(g));
