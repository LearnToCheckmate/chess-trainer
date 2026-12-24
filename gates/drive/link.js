// gates/drive/link.js - THE LETTERS OF A SHARED GAME'S LINK, RUN IN NODE (batch 18 B32, RV86; gate 618).
//
// The coder and the reader are the app's own: the lines of chess.jsx from LINK_ABC to linkPgn, read out of the source under test (CT_SRC, else chess.jsx) and run on the rules that
// gates/engine-extract.js reads out of the same file. Nothing of them is written again here.
//   load(E,rules)       {linkWrite, linkRead, linkPgn, linkMoves, linkKey, linkSum, LINK_ABC, ...}; rules replaces some of the app's own (a getLegal that lists its moves in another order)
//   game(E,pgn)         one game's text as the app reads it: {positions, plies, set, no, result, sans, fen}
//   split(E,text)       a file of games, one text each
//   place(E,g,move)     the place of a move by the rule at the head of the coder, worked out here on its own from the moves' names
//   random(E,seed,o)    a legal game made up move by move: castling and promotions are taken more often than chance; o {fen, plies}
//
// HIS OWN GAMES ARE NOT IN THE REPOSITORY. One line runs the link over a file of them wherever it lies and prints counts and lengths only, no name and no move:
//   node gates/drive/link.js <file.pgn> [more files]
'use strict';
const fs=require('fs'),path=require('path');
const RULES=['getLegal','makeMove','initGame','toFEN','readSetupFen','pgnMovesFrom','FILES'];
function block(file){const src=fs.readFileSync(file,'utf8').split('\n'),a=src.findIndex(l=>l.startsWith('const LINK_ABC=')),z=src.findIndex((l,i)=>i>a&&l.startsWith('const linkPgn='));
  if(a<0||z<0)return null;let e=z+1;while(e<src.length&&!/^(async\s+function\s|function\s|const\s|let\s|var\s|\/\*|\/\/)/.test(src[e]))e++;return src.slice(a,e).join('\n');}
const NAMES=['LINK_ABC','LINK_V','LINK_GAME','LINK_MAX','LINK_NAME','LINK_RES','LINK_GRADES','linkTwo','linkSum','linkSeal','linkOpen','linkKey','linkMoves','linkBody','linkName','linkClean','linkWrite','linkRead','linkPgn'];
function load(E,rules){const code=block(E.SRC_PATH);if(!code)return null;const R=Object.assign({},...RULES.map(k=>({[k]:E[k]})),rules||{});
  return new Function(...RULES,code+'\nreturn {'+NAMES.join(',')+'};')(...RULES.map(k=>R[k]));}
const split=(E,text)=>E.pgnSplit(text);
function game(E,pgn){const st=E.pgnStart(pgn);if(st.err)return null;const res=E.loadSANs(E.parsePGN(pgn),st.game),h=E.parsePGNHeaders(pgn);if(!res.plies.length)return null;
  return {positions:res.positions,plies:res.plies,set:!!st.fen,fen:st.fen||'',no:Math.floor((st.plyBase||0)/2)+1,plyBase:st.plyBase||0,result:/^(1-0|0-1|1\/2-1\/2)$/.test(h.Result||'')?h.Result:'*',whole:!!res.ok,sans:res.plies.map(p=>p.san),names:{w:h.White||'',b:h.Black||''}};}
// a move as four signs, and the order of the head of the coder written once more: the square left, the square gone to, then queen, rook, bishop, knight
const SQ=(r,c)=>'abcdefgh'[c]+(8-r),uci=(m)=>SQ(m.fr,m.fc)+SQ(m.tr,m.tc)+(m.promo||''),at=(s)=>(+s[1]-1)*8+'abcdefgh'.indexOf(s[0]);
const before=(a,b)=>at(a.slice(0,2))-at(b.slice(0,2))||at(a.slice(2,4))-at(b.slice(2,4))||' qrbn'.indexOf(a[4]||' ')-' qrbn'.indexOf(b[4]||' ');
const place=(E,g,m)=>{const L=[...new Set(E.getLegal(g).map(uci))].sort(before);return {n:L.indexOf(uci(m)),of:L.length};};
const rnd=(seed)=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};};
function random(E,seed,o){o=o||{};const R=rnd(seed),st=o.fen?E.readSetupFen(o.fen):null;let g=st?st.game:E.initGame();const positions=[g],plies=[];
  while(plies.length<(o.plies||80)){const L=E.getLegal(g);if(!L.length)break;const cas=L.filter(m=>m.castle),pro=L.filter(m=>m.promo),ps=L.filter(m=>{const p=g.board[m.fr][m.fc];return p&&p.t==='p';}),ep=L.filter(m=>m.epCap);
    const S=(cas.length&&R()<0.5)?cas:(ep.length&&R()<0.7)?ep:(pro.length&&R()<0.8)?pro:(ps.length&&R()<0.3)?ps:L,m=S[Math.floor(R()*S.length)];g=E.makeMove(g,m);positions.push(g);plies.push({san:g.history[g.history.length-1].san,move:m});}
  return {positions,plies,set:!!st,fen:o.fen||'',no:st?Math.floor(st.plyBase/2)+1:1,plyBase:st?st.plyBase:0,result:['*','1-0','0-1','1/2-1/2'][Math.floor(R()*4)],sans:plies.map(p=>p.san),names:null};}
// one game there and back: '' when every move, every position and every other thing it says is the same
function trip(E,K,G,o){o=Object.assign({ply:Math.max(1,Math.floor(G.plies.length/2)),grade:'Brilliant',turned:false,names:null},o||{});const t=K.linkWrite(Object.assign({},G,o));if(!t)return {t:'',bad:'no link was made'};
  const r=K.linkRead(t);if(!r)return {t,bad:'its own link was refused'};const bad=[];const san=r.plies.map(p=>p.san).join(' ');
  if(san!==G.plies.map(p=>E.toSAN(G.positions[G.plies.indexOf(p)],p.move,E.applyMove(G.positions[G.plies.indexOf(p)].board,p.move))).join(' '))bad.push('the moves differ');
  if(r.positions.length!==G.positions.length||r.positions.some((p,i)=>E.toFEN(p)!==E.toFEN(G.positions[i])))bad.push('a position differs');
  if(r.result!==G.result)bad.push('the result is '+r.result+', not '+G.result);if(r.ply!==o.ply)bad.push('it opens at '+r.ply+', not '+o.ply);if(r.grade!==(o.ply?o.grade:''))bad.push('the grade is '+r.grade);if(r.turned!==o.turned)bad.push('the board is the other way round');
  if((r.names?r.names.w+'|'+r.names.b:null)!==(o.names?o.names.w+'|'+o.names.b:null))bad.push('the names are '+JSON.stringify(r.names));if(r.plyBase!==G.plyBase)bad.push('it numbers from '+r.plyBase+', not '+G.plyBase);
  return {t,r,bad:bad.join('; ')};}
module.exports={load,block,split,game,place,uci,random,rnd,trip};
if(require.main===module){const E=require('../engine-extract'),K=load(E),files=process.argv.slice(2);if(!K||!files.length){console.log(K?'usage: node gates/drive/link.js <file.pgn> [more files]':'no link coder in '+E.SRC_PATH);process.exit(2);}
  let n=0,ok=0,half=0,empty=0;const len=[],bad=[];for(const f of files)for(const p of split(E,fs.readFileSync(f,'utf8'))){const G=game(E,p);n++;if(!G){empty++;continue;}if(!G.whole)half++;
    for(const o of [{},{names:{w:K.linkClean(G.names.w).slice(0,40),b:K.linkClean(G.names.b).slice(0,40)},turned:true,ply:G.plies.length,grade:'Blunder'}]){const r=trip(E,K,G,o);if(r.bad)bad.push('game '+n+': '+r.bad);else if(!o.names){ok++;len.push(r.t.length);}}}
  len.sort((a,b)=>a-b);console.log(n+' games ('+E.SOURCE_MD5+'): '+ok+' come back move for move'+(empty?', '+empty+' hold no move to read':'')+(half?', '+half+' could be read only part of the way (the link holds that part)':'')+'. Letters after the address: '+(len[0]||0)+' the shortest, '+(len[len.length>>1]||0)+' in the middle, '+(len[len.length-1]||0)+' the longest, without names. With both names on, turned and opened at the last move they come back too'+(bad.length?', but for '+bad.length:'')+'.');
  for(const b of bad.slice(0,10))console.log('  '+b);process.exit(bad.length?1:0);}
