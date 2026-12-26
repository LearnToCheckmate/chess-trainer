'use strict';
// GEOMETRY [batch 17 B4, QA9]: his phone (kunal761) and the narrowest and shortest named screen (se, 320x568), where the two sentences are longest against their box.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in node, the audit's four games (gates/drive/audit-games.js: g3-club-a, g4-club-b, g5-long-endgame, g7-stalemate) as the app reviews them, hand-made exchanges and
//   promotions through the shipped reviewText, and EVERY capture and promotion of those games and of his 40 recorded games (gates/fixtures/kunal/kunal-40.pgn) in both voices; on
//   screen, the audit's g5-long-endgame and g4-club-b, opened from their recorded reviews and read on each move's own line.
//   NEVER VISITS: the sentence of a slip (its reason is the ladder's: gates 307, 318 and 443), a Brilliant's sentence (gates 21 and 271), an exchange with a move elsewhere
//   between two of its captures (the count is of captures on one square straight after one another), the spoken text (Ask why).
// THE ENGINE BRANCH: none is searched. The engine's numbers of the audit's games are recorded (gates/record-audit-reviews.js) and seeded as the app's own review cache; the bundle
// under test grades and words the review from them (rv.engine.path 'cache', asserted). The moves view's own live reading of the board decides nothing read here.
// gates/regress/442-a-review-sentence-says-the-promotion-and-the-whole-exchange.js - RV50 and RV49. TC-RV50a..e, TC-RV49a..g.
//
// WHY [batch 18, jobs/a-review-sentence-says-the-promotion-first-2026-12-23 and jobs/a-review-sentence-counts-the-whole-exchange-2026-12-23; Kunal picked both on Wed 23 Dec 2026
// from the app audit of 22 Dec (findings A8-02 and A8-01)]: 18...dxc1=Q, a pawn that takes a rook and becomes a queen, read "It makes a passed pawn, and backs up Black's pawn on
// c5"; all four promotions the audit read said the same. And after 5.Qxd4 Qxd4, 6.Nxd4 read "It wins Black's queen" over a queen swap - the third capture in a row on a square
// was read as if nothing had gone before (19.Bxc7 "wins Black's rook", 35.gxf4 "wins Black's knight").
// THE AUDIT'S EXPECTED WORDS FOR 6.Nxd4 ARE NOT TRUE ON THAT BOARD, AND THIS GATE PINS WHAT IS: it asked for "so material is even", and White is a pawn down there (2...dxc4
// took the c-pawn). The line said "so material is even" on EVERY like-for-like recapture before this build, whatever the count was; it is said now only when the count is even.
//
// NOT THE SAME OBJECT TWICE (CLAUDE.md): the 40-game walk judges every sentence with THIS FILE'S OWN COUNT - the pieces on the board after the move, the captures straight before
// it on the square, the piece that was taken and the piece that moved - and never with exchRead, matStand or any other function of the sentence builder. The named positions
// assert the EXACT sentence, so an alternation cannot let two branches through.
// CONTROL-RECORD: b023deaf 2026-12-23 total=14 red=10 scope=env:CT_G442_NODE_ONLY=1 how=RV50: THE TREE BEFORE (CT_SRC the chess.jsx of 7e437603, md5 56bf6c6ac25e): all four promotions of the audit's games read 'It makes a passed pawn' (18...dxc1=Q with 'and backs up Black's pawn on c5', the audit's own words), the engine line says only 'queens', and 12 of the 14 promotion sentences over his 40 games and the audit's name no new piece; the passed-pawn push, the slip's own line and the two denominators stay green
// CONTROL-RECORD: 007caea0 2026-12-23 total=39 red=30 scope=env:CT_G442_NODE_ONLY=1 how=RV49 (CT_G442_GAMES=0, the named positions without the walk): THE TREE BEFORE (CT_SRC the chess.jsx of 7e437603, md5 56bf6c6ac25e): 6.Nxd4 'It wins Black's queen', 19.Bxc7 'It wins Black's rook', 35.gxf4 'It wins Black's knight', the audit's words to the letter, and 9.bxc3 'so material is even' with White a pawn down; on RV50's tree (md5 d5e29a40be67) 19 red, every one of them RV49's or TC-RV50d
// CONTROL-RECORD: 265586bd 2026-12-23 total=27 red=13 scope=trial:8974f81e35a6 how=RV50 from the grading machine (gates/pairs/jobs/a-review-sentence-says-the-promotion-first-2026-12-23.json, when this gate held RV50's 27 lines): break the-promotion-is-not-read - 18...dxc1=Q says no new queen, in node and on both screens
// CONTROL-RECORD: 265586bd 2026-12-23 total=27 red=5 scope=trial:23be3c67a4f3 how=RV50 from the grading machine: break the-promotion-forgets-what-it-took - 18...dxc1=Q names the queen and not the rook, in node and on both screens
// CONTROL-RECORD: 265586bd 2026-12-23 total=27 red=1 scope=trial:f89a92c31470 how=RV50 from the grading machine: break the-quieter-points-come-back - a promotion that threatens a mate says the threat first (TC-RV50c)
// CONTROL-RECORD: 5d7c2f95 2026-12-23 total=67 red=14 scope=trial:97f1d0b6e1ad how=RV49 from the grading machine (gates/pairs/jobs/a-review-sentence-counts-the-whole-exchange-2026-12-23.json; the real tree 67 pass on 01508e77615a): break the-third-capture-is-read-alone - 6.Nxd4 'It wins Black's queen', 19.Bxc7, 35.gxf4, in node and on both screens
// CONTROL-RECORD: 5d7c2f95 2026-12-23 total=67 red=9 scope=trial:2806eda17606 how=RV49 from the grading machine: break material-is-even-whatever-the-count - 6.Nxd4 'so material is even' with White a pawn down, and the walk over his games
// CONTROL-RECORD: 5d7c2f95 2026-12-23 total=67 red=8 scope=trial:91ecf7ee6575 how=RV49 from the grading machine: break a-real-win-is-no-longer-said - every must-still win of TC-RV49d
const L=require('../lib');
const E=require('../engine-extract.js');
const RV=require('../drive/review');
const AG=require('../drive/audit-games');
const fs=require('fs'),path=require('path');
console.log('442-a-review-sentence-says-the-promotion-and-the-whole-exchange: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines); bundle '+(process.env.CT_APP||'app.js')+' (screen lines)');
const V={p:1,n:3,b:3,r:5,q:9,k:0},NM={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q'},NO={a:1,an:1,two:2,three:3};
// ── a line played from a position, every ply graded as told ('Best' unless said), and the sentence of one ply in one voice ──────────────────────────────────────────────
function play(fen,sans){let g=fen?E.fromFEN(fen):E.initGame();const f=fen?fen.split(' '):null,base=f?2*((+f[5]||1)-1)+(f[1]==='b'?1:0):0;
  const rv={positions:[g],plies:[],analysis:[],plyBase:base,summary:{book:0},headers:{}};
  for(const s of sans.trim().split(/\s+/)){const m=E.findMoveBySAN(g,s);if(!m)throw new Error('no move '+s+' in '+E.toFEN(g));
    rv.plies.push({move:m,san:E.toSAN(g,m,E.applyMove(g.board,m))});rv.analysis.push(row(g,m));g=E.makeMove(g,m);rv.positions.push(g);}
  return rv;}
const row=(g,m)=>({cls:{label:'Best'},loss:0,evalAfter:0,bestMove:null,gist:E.moveGist(g,m),motifs:E.moveMotifs(g,m)||[],gate:{}});
const prevOf=(rv,i)=>typeof E.revPrev==='function'?E.revPrev(rv,i):(i>0?{move:rv.plies[i-1].move,pos:rv.positions[i-1],chain:E.revChain(rv,i-1)}:null);   // the context the app hands the sentence (a control source has no revPrev: the literal its two callers wrote)
function say(rv,i,uc,o){const pos=rv.positions[i],a=Object.assign({},rv.analysis[i],o||{});
  try{return (E.reviewText(a,{mover:pos.turn==='w'?'White':'Black',pos,ply:rv.plies[i],prev:prevOf(rv,i),next:rv.analysis[i+1],nextPly:rv.plies[i+1],nextPos:rv.positions[i+1],moveNo:E.revNo(rv,i),label:a.cls.label,userColor:uc||null,maxw:150})||{}).line||'';}catch(e){return 'THREW '+e.message;}}
const nm=(rv,i)=>E.revNo(rv,i)+(rv.positions[i].turn==='w'?'.':'...')+rv.plies[i].san;
// ── this gate's own reading of a board: who has what, and the captures straight before a ply on its square ──────────────────────────────────────────────────────────────
const pts=(b,side)=>{let s=0;for(const r of b)for(const x of r)if(x)s+=(x.c===side?1:-1)*V[x.t];return s;};
const took=(rv,i)=>{const m=rv.plies[i].move,b=rv.positions[i].board;return b[m.tr][m.tc]?b[m.tr][m.tc].t:(m.epCap?'p':null);};
const same=(rv,i,j)=>rv.plies[i]&&rv.plies[j]&&rv.plies[i].move.tr===rv.plies[j].move.tr&&rv.plies[i].move.tc===rv.plies[j].move.tc;
function runBefore(rv,i){const o=[];for(let j=i-1;j>=0&&same(rv,j,i);j--){const t=took(rv,j),pro=rv.plies[j].move.promo||null;if(!t&&!pro)break;o.unshift({c:rv.positions[j].turn,t,pro});if(!t)break;}
  o.forEach((x,k)=>{x.w=k>0&&o[k-1].pro?'p':x.t;});return o;}   // w: what the piece taken was worth on the square - a queen just made there is a pawn
const free=(b,r0,c0,me)=>{for(let c=Math.max(0,c0-1);c<=Math.min(7,c0+1);c++)for(let r=r0+(me==='w'?-1:1);r>=0&&r<8;r+=me==='w'?-1:1)if(b[r][c]&&b[r][c].t==='p'&&b[r][c].c!==me)return false;return true;};   // no pawn of theirs ahead on its file or either neighbour
const listOf=(s)=>{const c={};for(const part of s.trim().split(/, | and /)){const m=/^(?:(a|an|two|three) )?(pawn|knight|bishop|rook|queen)s?$/.exec(part.trim());if(!m)return null;c[NM[m[2]]]=(c[NM[m[2]]]||0)+NO[m[1]||'a'];}return c;};
const bag=(ts)=>{const c={};for(const t of ts)c[t]=(c[t]||0)+1;return c;};
const minus=(a,b)=>{const o={};for(const t in a){const n=a[t]-Math.min(a[t],b[t]||0);if(n)o[t]=n;}return o;};
const eq=(a,b)=>!!a&&!!b&&JSON.stringify(Object.keys(a).sort().map(k=>[k,a[k]]))===JSON.stringify(Object.keys(b).sort().map(k=>[k,b[k]]));
// what the side to move nets at most by taking on one square and going on taking there, the cheapest man first and each side free to stop: this gate's own count, by legal captures
const swapOn=(g,r,c)=>{const t=g.board[r][c];if(!t)return 0;const w=(z)=>{const p=g.board[z.fr][z.fc].t;return p==='k'?99:V[p];};const ms=E.getLegal(g).filter(z=>z.tr===r&&z.tc===c&&(!z.promo||z.promo==='q')).sort((a,b)=>w(a)-w(b));return ms.length?Math.max(0,V[t.t]-swapOn(E.makeMove(g,ms[0]),r,c)):0;};
// what is wrong with one capture's sentence, [] when nothing is; `kinds` counts what it claimed
function wrong(rv,i,l,uc,kinds){const bad=[],pos=rv.positions[i],m=rv.plies[i].move,me=pos.turn,x=took(rv,i),mover=pos.board[m.fr][m.fc].t,run=runBefore(rv,i);
  const again=same(rv,i+1,i),last=i+1>=rv.plies.length,tot=pts(rv.positions[i+1].board,me);const k=(n)=>{kinds[n]=(kinds[n]||0)+1;};let q;
  let owed=0;for(const x0 of run){const g=(x0.t?V[x0.t]:0)+(x0.pro?V[x0.pro]-1:0);owed+=x0.c===me?g:-g;}
  const freshQ=i>0&&same(rv,i-1,i)&&rv.plies[i-1].move.promo;
  const gain=(x?V[x]:0)+(m.promo?V[m.promo]-1:0);
  if(/^Checkmate\.|^Stalemate\./.test(l))return bad;
  if(/material is even/.test(l)){k('even');if(tot!==0)bad.push('says material is even and this gate counts '+tot);if(again)bad.push('gives the result while the next move takes there again');}
  if((q=/(White|Black|you|they) (?:is|are) (still )?((?:a|two|three) [a-z ,]+?) (up|down)\b/.exec(l))){k(q[4]);const who=q[1]==='White'?'w':q[1]==='Black'?'b':q[1]==='you'?uc:(uc==='w'?'b':'w');
    const c=listOf(q[3].replace(/\ba piece\b/,'a knight').replace(/\btwo pieces\b/,'two knights'));let p=0;for(const t in c||{})p+=c[t]*V[t];
    if(who!==me)bad.push('counts for the other side');if(!c||(q[4]==='up'?p:-p)!==tot)bad.push('says '+q[3]+' '+q[4]+' and this gate counts '+tot);if(again)bad.push('gives the result while the next move takes there again');
    if(q[2]&&owed+gain!==0)bad.push('says still, and the exchange changed the count by '+(owed+gain));}
  if((q=/takes the (pawn|knight|bishop|rook|queen) back/.exec(l))){k('back');if(x!==NM[q[1]])bad.push('took a '+x);if(!run.length||run[run.length-1].c===me||run[run.length-1].t!==NM[q[1]])bad.push('no '+q[1]+' of the mover was just taken there');}
  if((q=/takes back on ([a-h][1-8])(?: and gets (.+?) for (.+?)(?=\.|, and (?!a |two |three )))?/.exec(l))){k('back on');if(!run.length||run[run.length-1].c===me)bad.push('nothing of the mover was just taken there');
    if(q[2]){if(again)bad.push('gives the result while the next move takes there again');const got=bag(run.filter(z=>z.c===me&&z.w).map(z=>z.w).concat([x])),gave=bag(run.filter(z=>z.c!==me&&z.w).map(z=>z.w));
      if(!eq(listOf(q[2]),minus(got,gave))||!eq(listOf(q[3]),minus(gave,got)))bad.push('gets '+q[2]+' for '+q[3]+', counted '+JSON.stringify(minus(got,gave))+' for '+JSON.stringify(minus(gave,got)));}}
  const tw=/\btrades [^.,]*? and wins (a pawn|material)\b/.exec(l);   // RV82: 'It trades a knight for a bishop and wins a pawn' - what the whole exchange on that square nets, counted here with legal captures
  if(tw){k('trades and wins');const net=(x?V[x]:0)-swapOn(rv.positions[i+1],m.tr,m.tc);if(tw[1]==='a pawn'?net!==1:net<2)bad.push('says it wins '+tw[1]+', and the exchange nets '+net);}
  if(!tw&&(q=/\bwins (?:White’s|Black’s|your|their|a(?= pawn\b)) (pawn|knight|bishop|rook|queen)(?: for (a (?:pawn|knight|bishop|rook|queen)\b)?)?/.exec(l))){const f=/ for /.test(q[0]);k(f?'wins for':'wins');if(x!==NM[q[1]])bad.push('took a '+x);
    if(!f&&owed<0)bad.push('says wins, and the mover was '+(-owed)+' down on the square');if(run.length&&owed<0&&owed+gain<2)bad.push('says wins, and the exchange nets '+(owed+gain));
    if(f&&!run.length&&((!again&&!last)||mover!==NM[(q[2]||'').replace(/^a /,'')]))bad.push('names a price nobody took');}
  if((q=/\b(trades|gives up) a (pawn|knight|bishop|rook|queen) for a (pawn|knight|bishop|rook|queen)/.exec(l))){k(q[1]);if(mover!==NM[q[2]]||x!==NM[q[3]])bad.push('a '+mover+' took a '+x);if(!again)bad.push('nothing was taken back');
    if(q[1]==='trades'?V[mover]!==V[x]:V[mover]<=V[x])bad.push(q[1]+' for the wrong worth');}
  if((q=/\btrades (pawn|knight|bishop|rook|queen)s\b/.exec(l))){k('trades alike');if(mover!==NM[q[1]]||x!==NM[q[1]])bad.push('a '+mover+' took a '+x);if(!again)bad.push('nothing was taken back');}
  if((q=/\btakes (?:White’s|Black’s|your|their) (pawn|knight|bishop|rook|queen)\b/.exec(l))){k('takes');if(x!==NM[q[1]])bad.push('took a '+x);}
  if(/takes the new /.test(l)){k('new taken');if(!freshQ)bad.push('no promotion stood there');}
  if(m.promo){k('promotes');const w=/^[^.]*\. It (?:takes the (pawn|knight|bishop|rook|queen) and )?makes a new (knight|bishop|rook|queen)\b/.exec(l);
    if(!w||NM[w[2]]!==m.promo||(x?w[1]===undefined||NM[w[1]]!==x:w[1]!==undefined))bad.push('the promotion is not said first, with what it took ('+x+', '+m.promo+')');if(/passed pawn/.test(l))bad.push('a pawn that promoted is called passed');}
  if((q=/puts a rook on the open ([a-h])-file/.exec(l))){k('open file');const c='abcdefgh'.indexOf(q[1]);if(mover!=='r'||m.tc!==c||m.fc===c||rv.positions[i+1].board.some(r=>r[c]&&r[c].t==='p'))bad.push('no rook came to an open '+q[1]+' file');}
  if(/makes a passed pawn|the passed pawn is /i.test(l)){const was=free(pos.board,m.fr,m.fc,me),is=free(rv.positions[i+1].board,m.tr,m.tc,me),mk=/makes a passed/.test(l);k(mk?'makes passed':'pushes passed');if(mover!=='p'||!is||(mk?was:!was))bad.push('passed before it: '+was+', after it: '+is);
    const st=/the passed pawn is (\w+) steps? from a queen/i.exec(l),left=me==='w'?m.tr:7-m.tr;if(st&&['','one','two','three','four','five'].indexOf(st[1])!==left)bad.push('says '+st[1]+' steps from a queen, counted '+left);}   // RV58: a pawn passed already says how far it has to go
  if(!m.promo&&!/^[^.]*\. It (?:is double check, and |(?:stops|threatens) \S+ mate, and )?(?:takes|wins|trades|gives up|starts a trade)\b/.test(l))bad.push('a capture, and the sentence does not say it first');
  return bad;}
// ── the named positions: the exact sentence, and this gate's own count of the board beside it ───────────────────────────────────────────────────────────────────────────
L.run(async()=>{
  const one=(id,what,fen,line,at,want,uc,o,label)=>{let rv=null,l='';try{rv=play(fen,line);if(label)rv.analysis[at].cls={label};l=say(rv,at,uc,o);}catch(e){l='THREW '+e.message;}
    L.say(l===want,id+' '+what+': "'+l+'"'+(rv?' (material after it, counted here from the mover: '+pts(rv.positions[at+1].board,rv.positions[at].turn)+')':'')+(l===want?'':' - expected "'+want+'"'),l);return rv;};
  // ── THE AUDIT'S GAMES, reviewed by the source under test from their recorded engine numbers ──────────────────────────────────────────────────────────────────────────────
  const RVS={};for(const id of ['g3-club-a','g4-club-b','g5-long-endgame','g7-stalemate']){try{RVS[id]=AG.review(E,id);}catch(e){RVS[id]=null;L.note(id+': '+String(e.message||e).slice(0,160));}}
  L.say(Object.values(RVS).every(Boolean),'TC-RV49a PRECONDITION the audit\'s four games are read and graded from their recorded reviews: '+Object.keys(RVS).map(k=>k+' '+(RVS[k]?RVS[k].plies.length:'none')).join(', '));
  const at=(id,what,g,nm0,want,uc)=>{const rv=RVS[g];let l='',i=-1,lab='';try{i=AG.ply(E,rv,nm0);lab=AG.label(E,rv,i);l=AG.line(E,rv,i,uc);}catch(e){l='THREW '+e.message;}
    L.say(i>=0&&l===want,id+' '+g+' '+nm0+' ('+lab+') '+what+': "'+l+'"'+(i>=0?' (material after it, counted here from the mover: '+pts(rv.positions[i+1].board,rv.positions[i].turn)+')':'')+(l===want?'':' - expected "'+want+'"'),l);};
  // RV50: the four promotions the audit read, every one 'It makes a passed pawn' before this build
  at('TC-RV50a','takes the rook and makes a new queen','g4-club-b','18...dxc1=Q','Black’s best move. It takes the rook and makes a new queen, and threatens mate in five, starting 19...Qc2 with check. Black is winning.');   // RE-KEYED [batch 18 RV82], and four lines below: the threat the sentence on the slip before had named stays with the move
  at('TC-RV50a','makes a new queen','g3-club-a','36.e8=Q+','White’s excellent move. It makes a new queen with check, and mate comes within four moves whatever Black plays.');   // RE-KEYED [batch 18 RV82: a check is always named, the second audit's B1-07] RV58: the grade's own opening word, and the mate the engine shows
  at('TC-RV50a','makes a new queen','g5-long-endgame','69...f1=Q','Black’s excellent move. It makes a new queen. Black is winning.');
  at('TC-RV50a','makes a new queen','g5-long-endgame','77...h1=Q','Black’s best move. It makes a new queen, and mate comes within two moves whatever White plays.');
  at('TC-RV50a','the same in the player\'s voice','g4-club-b','18...dxc1=Q','The best move. It takes the rook and makes a new queen, and threatens mate in five, starting 19...Qc2 with check. You are winning.','b');
  one('TC-RV50b','(must still) a pawn the push takes past White’s last pawn is a passed pawn: 22...d4 of one of his games','4r1k1/pp3ppp/1bp5/3p4/2P5/BP3P2/P3r1PP/R4R1K b - - 0 22','d4',0,'Black’s best move. It makes a passed pawn, and puts a pawn in the center.',null);
  one('TC-RV50c','a promotion that threatens a mate says the new piece first','5nk1/P4ppp/8/8/8/B7/5PPP/6K1 w - - 0 40','a8=Q',0,'White’s best move. It makes a new queen, and threatens 41.Qxf8 mate.',null);
  one('TC-RV50c','an underpromotion names the piece it makes and what it attacks','6k1/2P1q3/8/8/8/8/5PPP/6K1 w - - 0 40','c8=N',0,'White’s best move. It makes a new knight, and attacks Black’s queen on e7.',null);   // RE-KEYED [batch 18 RV82]: 'so it has to move' only where the engine's best answer moves it, and none is handed here
  one('TC-RV50d','the queen just made is taken: nobody has won a queen','4r1k1/1P3ppp/8/8/8/7P/5PP1/6K1 w - - 0 40','b8=Q Rxb8',1,'Black’s best move. It takes the new queen, so Black is a rook up. Black is winning.',null,{evalAfter:-6});
  one('TC-RV50d','the queen just made, taken by a bishop that is taken: White has a bishop for a pawn, not "for a queen"','5k2/7P/8/4b3/8/8/5PP1/6KR w - - 0 44','h8=Q+ Bxh8 Rxh8+',2,'White’s best move. It wins Black’s bishop for a pawn, with check.',null);   // RE-KEYED [batch 18 RV82], and three lines below: the check is named
  one('TC-RV50e','the better move of a slip that promotes says so','6k1/4Ppp1/7p/8/8/8/5PPP/6K1 w - - 0 36','h3 Kh7',0,'White’s blunder. Black’s best reply is the king move ...Kh7, and the game is about even.' /* RV81: the standing after a blunder is said */,null,(()=>{const g=E.fromFEN('6k1/4Ppp1/7p/8/8/8/5PPP/6K1 w - - 0 36');return {loss:900,evalAfter:0,bestMove:E.findMoveBySAN(g,'e8=Q+')};})(),'Blunder');
  {const g0='6k1/4Ppp1/7p/8/8/8/5PPP/6K1 w - - 0 36';let more='';try{const rv=play(g0,'h3 Kh7');const a=Object.assign({},rv.analysis[0],{cls:{label:'Blunder'},loss:900,bestMove:E.findMoveBySAN(rv.positions[0],'e8=Q+')});
     more=(E.reviewText(a,{pos:rv.positions[0],ply:rv.plies[0],prev:null,next:rv.analysis[1],nextPly:rv.plies[1],nextPos:rv.positions[1],moveNo:36,label:'Blunder',userColor:null,maxw:150})||{}).more||'';}catch(e){more='THREW '+e.message;}
   L.say(/36\.e8=Q with check was better: it makes a new queen\./.test(more)&&!/passed pawn/.test(more),'TC-RV50e the same slip, behind the tap: "'+more+'"',more);}
  // RV49: the three the audit named, and the recapture it held up as the right words
  const D4='d4 d5 c4 dxc4 e4 e5 Nf3 exd4 Qxd4 Qxd4 Nxd4';
  at('TC-RV49a','the queens are swapped, and White is still the pawn down that 2...dxc4 took','g5-long-endgame','6.Nxd4','White’s best move. It takes the queen back, and White is still a pawn down.');
  at('TC-RV49a','the same in the player\'s voice','g5-long-endgame','6.Nxd4','The best move. It takes the queen back, and you are still a pawn down.','w');
  one('TC-RV49a','5.Qxd4 of that game, taken there next: what it takes, and no result yet (it read "so material is even")',null,D4,8,'White’s best move. It takes the pawn back.',null);
  at('TC-RV49a','5...Qxd4, the capture between: a trade, and no result yet','g5-long-endgame','5...Qxd4','Black’s best move. It trades queens.');
  at('TC-RV49a','the audit\'s own example of the right words, "so material is even", with White a pawn down','g5-long-endgame','9.bxc3','White’s best move. It takes the knight back, and White is still a pawn down. Black is a little better.');
  at('TC-RV49b','the rooks are swapped, and the pawn taken first makes the count even','g5-long-endgame','19.Bxc7','White’s best move. It takes the rook back, so material is even. White is a little better.');
  at('TC-RV49c','a knight for the bishop, and the pawn taken first makes the count even','g5-long-endgame','35.gxf4','White’s best move. It takes back on f4, so material is even.');
  one('TC-RV49c','35.gxf4 with one white pawn more: what White is up is said','6k1/5p1p/6p1/3n4/5p2/6P1/P4PKP/2B5 w - - 0 34','Bxf4 Nxf4+ gxf4',2,'White’s best move. It takes back on f4, so White is a pawn up. White is a little better.',null,{evalAfter:1.2});
  one('TC-RV49c','34...Nxf4, taken there next, gives no result','6k1/5p1p/6p1/3n4/5p2/6P1/P4PKP/2B5 w - - 0 34','Bxf4 Nxf4+ gxf4',1,'Black’s best move. It takes back on f4 with check.',null);
  one('TC-RV49d','(must still) a real win is said as one: a queen and a pawn for a knight','4k3/8/4q3/4p3/8/5N2/5PPP/4R1K1 w - - 0 20','Nxe5 Qxe5 Rxe5+',2,'White’s best move. It wins a queen and a pawn for a knight, with check.',null);
  one('TC-RV49d','(must still) a knight given for a pawn is won',null,'e4 e5 Nf3 Nc6 Nxe5 Nxe5',5,'Black’s best move. It wins White’s knight for a pawn.',null);
  one('TC-RV49d','(must still) an unguarded queen is won','3q2k1/5pp1/7p/8/8/8/5PPP/3R2K1 w - - 0 20','Rxd8+ Kh7',0,'White’s best move. It wins Black’s queen with check.',null);
  one('TC-RV49d','(must still) an unguarded rook is won','6k1/5ppp/8/3r4/8/5B2/5PPP/6K1 w - - 0 20','Bxd5',0,'White’s best move. It wins Black’s rook.',null);
  one('TC-RV49d','(must still) the king takes the pawn after the queens are swapped: 1.Qf6+ Qxf6 2.exf6+ Kxf6','3q4/6k1/8/4P3/7Q/8/5PPP/6K1 w - - 0 1','Qf6+ Qxf6 exf6+ Kxf6',3,'Black’s best move. It wins a pawn.',null);
  one('TC-RV49e','a rook taken by a knight nobody takes back is won, and no price is named','2r3k1/1p3ppp/3R4/8/2n5/8/2P1NPPP/2K5 b - - 0 22','Nxd6 c4 Nxc4',0,'Black’s best move. It wins White’s rook.',null);
  one('TC-RV49e','the same rook, and the knight is taken back: the price is in the sentence','2r3k1/1p3ppp/3R4/8/2n1N3/8/2P2PPP/2K5 b - - 0 22','Nxd6 Nxd6',0,'Black’s best move. It wins White’s rook for a knight.',null);
  one('TC-RV49e','a longer exchange is not named as one piece for another: 1.Nxf7 Rxf7 2.Bxf7+ Qxf7','r2q1rk1/ppp2ppp/8/6N1/2B5/8/PPP2PPP/R2Q2K1 w - - 0 19','Nxf7 Rxf7 Bxf7+ Kxf7',0,'White’s best move. It starts a trade on f7.',null);
  one('TC-RV49f','a pawn taken en passant and taken back is a swap of pawns',null,'e4 e6 e5 d5 exd6 Bxd6',5,'Black’s best move. It takes the pawn back and brings a bishop out, so material is even.',null);
  // what may follow the exchange is true too: a rook is put on an open file only when it comes from another one, and a pawn that was passed already is pushed, not made passed
  one('TC-RV49h','a rook that moves up the file it was on','r4r2/p1nb4/3k1p1p/1p1p1p2/2pP4/2P3N1/PP2RPPP/4R1K1 w - - 0 26','Re7',0,'White’s best move.',null);
  one('TC-RV49h','(must still) a rook that comes to the open file','3r2k1/pp3ppp/8/8/8/8/PP3PPP/4R1K1 w - - 0 24','Rd1',0,'White’s best move. It attacks Black’s rook on d8, and puts a rook on the open d-file.',null);
  one('TC-RV49h','62...h5 of the audit\'s long game: the pawn was passed before it moved','8/8/7p/4kp2/4b3/8/8/3K4 b - - 0 62','h5',0,'Black’s best move. The passed pawn is four steps from a queen.',null);
  one('TC-RV49h','4...cxd4 of one of his games: the pawn is taken there next, so it stands in no center','rnbqkbnr/pp3ppp/4p3/2pp4/3P4/2P1PN2/PP3PPP/RNBQKB1R b KQkq - 0 4','cxd4 exd4',0,'Black’s best move. It trades pawns.',null);
  one('TC-RV49h','(must still) 5.exd4, the take-back that stays','rnbqkbnr/pp3ppp/4p3/2pp4/3P4/2P1PN2/PP3PPP/RNBQKB1R b KQkq - 0 4','cxd4 exd4 Nc6',1,'White’s best move. It takes the pawn back and puts a pawn in the center, so material is even.',null);
  one('TC-RV49h','(must still) a pawn that takes the last pawn in its way','8/5k2/8/3p4/4P3/8/5K2/8 w - - 0 50','exd5',0,'White’s best move. It wins a pawn, and makes a passed pawn.',null);
  // the engine line's words count the exchange too
  {const rv=play(null,D4),u=rv.plies.map(p=>E.fxU(p.move));let r=[];try{r=(E.explainLine(E.toFEN(rv.positions[0]),u,12,1)||[]).map(x=>x.why);}catch(e){r=['THREW '+e.message];}
   L.say(r[10]==='takes back on d4, so the queens are traded'&&!/wins/.test(r[10]),'TC-RV49f the engine line in words: 6.Nxd4 "'+r[10]+'" (it read "wins the queen")',r.slice(7));
   const rq=play('r2q1rk1/1Q1bbppp/4p3/2pp4/3PnB2/4P3/PP1pKPPP/2RN1B1R b - - 3 18','dxc1=Q');let s='';try{s=(E.explainLine(E.toFEN(rq.positions[0]),[E.fxU(rq.plies[0].move)],1,18)||[])[0].why;}catch(e){s='THREW '+e.message;}
   L.say(s==='takes the rook and queens','TC-RV50a the engine line in words: 18...dxc1=Q "'+s+'" (it read "queens")',s);}
  // ── TC-RV49g / TC-RV50f: every capture and promotion of his 40 games, judged by this file's own count ─────────────────────────────────────────────────────────────────
  {const P=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
   for(const id of AG.ids())P.push(AG.pgn(id));   // and the audit's own games
   const NG=process.env.CT_G442_GAMES!=null&&process.env.CT_G442_GAMES!==''?+process.env.CT_G442_GAMES:P.length;if(NG<P.length)L.note('CT_G442_GAMES='+NG+': the first '+NG+' games only - a probe, never the suite');
   const kinds={},bad=[];let caps=0,said=0,games=0;
   for(const pgn of P.slice(0,NG)){const R=E.loadSANs(E.parsePGN(pgn));if(!R||!R.ok)continue;games++;const id=(/\/(\d+)"\]/.exec((/\[Link "[^"]*"\]/.exec(pgn)||[''])[0])||[])[1]||('game '+games);
     const rv={positions:R.positions,plies:R.plies,analysis:R.plies.map(()=>({})),plyBase:0,summary:{book:0},headers:{}};
     for(let i=0;i<R.plies.length;i++){const m=R.plies[i].move;if(!took(rv,i)&&!m.promo)continue;caps++;rv.analysis[i]=row(R.positions[i],m);
       for(const uc of [null,R.positions[i].turn]){const l=say(rv,i,uc);said++;const w=wrong(rv,i,l,uc,kinds);if(w.length)bad.push({g:id,ply:nm(rv,i),line:l,why:w});}}}
   if(NG)L.say(games===NG&&caps>(NG===P.length?600:20),'TC-RV49g DENOMINATOR his 40 games and the audit\'s ('+games+' games) hold '+caps+' captures and promotions, '+said+' sentences in two voices',{games,caps});
   const need=['even','up','down','back','back on','wins','wins for','trades','trades alike','trades and wins','gives up','takes','promotes'];
   if(NG===P.length)L.say(need.every(k=>kinds[k]>0),'TC-RV49g every wording is met in them, so none is judged over nothing: '+Object.keys(kinds).sort().map(k=>k+' '+kinds[k]).join(', '),kinds);
   if(NG)L.say(said>0&&bad.length===0,'TC-RV49g every one of them is true of the board it is said over, by this gate\'s own count ('+bad.length+' of '+said+' are not)',bad.slice(0,6));}
  if(process.env.CT_G442_NODE_ONLY){L.note('442 NARROWED by CT_G442_NODE_ONLY: the node lines only - the screen lines at kunal761 and 320x568 did NOT run');return;}
  // ── THE SCREEN: the two sentences where he reads them ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const read=(b)=>b.page.evaluate(()=>{const vis=(s)=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
    const w=vis('rev-why-txt');let fit=null;if(w){const r=w.getBoundingClientRect(),st=getComputedStyle(w);const ch=r.height,lc=w.style.webkitLineClamp,hh=w.style.height;w.style.webkitLineClamp='none';w.style.height='auto';const sh=w.getBoundingClientRect().height;w.style.webkitLineClamp=lc;w.style.height=hh;
      fit={ch:Math.round(ch*10)/10,sh:Math.round(sh*10)/10,l:Math.round(r.left),r:Math.round(r.right),vw:window.innerWidth,fs:parseFloat(st.fontSize)};}
    return {why:tx(w),move:tx(vis('rev-move-line')),fit};});
  RV.keepGradeOpen(true);
  const SCREEN=[['g5-long-endgame',[['TC-RV49a','6.Nxd4',/^White’s \w+ move\. It takes the queen back, and White is still a pawn down\.$/],['TC-RV49b','19.Bxc7',/^White’s \w+ move\. It takes the rook back, so material is even\. White is a little better\.$/],
      ['TC-RV49c','35.gxf4',/^White’s \w+ move\. It takes back on f4, so material is even\.$/],['TC-RV50a','69...f1=Q',/^Black’s \w+ move\. It makes a new queen\. Black is winning\.$/]]],
    ['g4-club-b',[['TC-RV50a','18...dxc1=Q',/^Black’s \w+ move\. It takes the rook and makes a new queen, and threatens mate in five, starting 19\.\.\.Qc2 with check\. Black is winning\.$/ /* RE-KEYED 26 Dec 2026 as the same sentence in node above (batch 18 RV82) */]]]];
  for(const geo of (process.env.CT_G442_GEOS||'kunal761,se').split(',')){const G=geo+' ';
    const b=await L.launch(L.geoOpts({geo,store:{ct_pool:'3',ct_evalcache:AG.cache(SCREEN.map(x=>x[0]))},name:'g442-'+geo}));await b.open();
    for(const [id,reads] of SCREEN){let open=false,st=null;
      try{await RV.importPgn(b,AG.pgn(id),60000);await RV.startReview(b);open=true;st=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{path:r.engine.path,plies:r.plies.length}:null;});}catch(e){L.note(G+id+' '+String(e).slice(0,160));}
      L.say(open&&!!st&&st.path==='cache'&&!!RVS[id]&&st.plies===RVS[id].plies.length,G+'TC-RV49a PRECONDITION '+id+' is open in Review from its recorded engine numbers (path '+(st&&st.path)+', '+(st&&st.plies)+' half moves)',st);
      if(open)for(const [tc,nm0,re] of reads){let r=null;const i=RVS[id]?AG.ply(E,RVS[id],nm0):-1;try{await RV.goPly(b,i+1);await b.page.waitForTimeout(450);r=await read(b);}catch(e){L.note(G+tc+' '+String(e).slice(0,160));}
        const san=nm0.replace(/^\d+\.+/,'');
        L.say(!!r&&!!r.why&&(r.move||'').replace(/\s/g,'').indexOf(san)>=0&&re.test(r.why)&&r.why===AG.line(E,RVS[id],i,null),G+tc+' '+nm0+' ('+(r&&r.move)+') reads "'+(r&&r.why)+'"',r);
        L.say(!!r&&!!r.fit&&r.fit.sh<=r.fit.ch+0.5&&r.fit.l>=0&&r.fit.r<=r.fit.vw&&r.fit.fs>=12,G+tc+' '+nm0+': the whole sentence is in its box ('+(r&&r.fit?r.fit.sh+' in '+r.fit.ch+', '+r.fit.l+'..'+r.fit.r+' of '+r.fit.vw+', '+r.fit.fs+'px':'none')+')',r&&r.fit);
        if(process.env.CT_G442_SHOT&&/6\.Nxd4|18\.\.\.dxc1/.test(nm0))await b.shot(process.env.CT_G442_SHOT+'-'+geo+'-'+(/dxc1/.test(nm0)?'promotion':'swap'));}
      try{await RV.gradeSheet(b,false);}catch(e){}}
    await b.close();}
});
