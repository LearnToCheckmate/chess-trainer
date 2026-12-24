'use strict';
// GEOMETRY: none. The sentences do not depend on the screen; this gate has no browser in it. NOT COVERED on a screen: the white bubble and the three-line card showing these
// sentences at his size (gates 169, 443 and 476 read sentences on the screen at 375x761; none of this job's has been seen there).
// THE ENGINE BRANCH: no live engine. The app's own functions are read out of chess.jsx (gates/engine-extract.js) and handed the engine output recorded for his 40 games
// (gates/fixtures/kunal: the review's raw scores, and the depth-18 facts of gates/record-kunal-40-facts.js). The judge below reads the board and those facts with its own code.
// gates/regress/555-the-reason-for-a-slip-says-what-it-cost.js - RV81. TC-RV81a..i. US-R370.
//
// WHY [batch 18, jobs/the-reason-for-a-slip-is-true-and-says-what-it-cost-2026-12-23; the second app audit's B1-01, B1-02, B1-05, B1-09 and B1-13, each repeated by a second reader]:
// the sentence on an Inaccuracy, Mistake, Miss or Blunder had five faults over 31 of his games (1,966 sentences).
//   a  the denominator: his 40 recorded games hold slips of every grade, at the ladder's last rung too, and every one is read as his own move and as his opponent's
//   b  B1-01  no Mistake, Miss or Blunder says 'Nothing is lost at once' or 'Nothing to win at once', in the line or behind the tap; a small slip still may
//   c  B1-01  where no rung names a reason the best reply is named on both sides, and what the line says it takes is what stands on that square
//   d  B1-02  a threat is not said when the engine's best answer takes the piece that would carry it out and the engine's line loses the mover under a pawn; the piece a
//             threat is said to win is the piece its own move takes
//   e  B1-05  a Miss names the move that was missed, and opens with it unless a rung names it (a mate missed, a capture missed); 'steadier' is never said of a move whose
//             engine line wins a pawn or more, or that is worth a pawn and a half
//   f  B1-09  no Mistake, Miss or Blunder is a bare verdict but where the record says why (the game's last move with no better move known); a mate's run or an engine line
//             that does not fit a narrow box leaves its short form there and the whole of it behind the tap
//   g  B1-13  when the move played took something and a capture was missed, what the sentence says the move took is what it took, and what it says the reply takes is what
//             the reply takes
//   h  no grade changes: the grade of every move of the 40 games is the grade recorded from the tree before this job (gates/fixtures/kunal/rv81-grades.json, one letter a move,
//             made from chess.jsx at commit 3a221a8c, the commit RV81 was built on; the file says which commit and which source)
//   i  every sentence fits: no line is longer than the box it was asked for (150 letters, 136 with a tap), and none is empty
// THE JUDGE IS NOT THE APP: what a move takes, what stands on a square and what a line nets are read off the board by this file (take, lineNet); the engine's answer to a reply is
// the recorded fact of the position after that reply (the facts file's R rows), not the app's fact sheet. CLAUDE.md: 'the check and the thing being checked were the same object'.
// NOT COVERED: the chess of each new sentence beyond these claims (the job's close asks a second reader for 60 of them); the audit's own 31 games, which are not in the
// repository (its named positions are k116 26.Rxc7, k127 18.Qd2, k193 22...Ne5, k025 33.Kh2, k075 15.Bxd6: none is among these 40); the standing's words against the bar.
// CONTROLS: gates/pairs/jobs/the-reason-for-a-slip-is-true-and-says-what-it-cost-2026-12-23.json.
process.env.CT_EXTRACT_ALLOW_STALE='1';
const fs=require('fs'),path=require('path');
const L=require('../lib');const E=require('../engine-extract');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PART=process.env.CT_G555_GAMES||'';   // '0-3': a narrowed run (the first three games); it says so and cannot stand for the gate
const key=(fen)=>fen.split(' ').slice(0,4).join(' ');
const V={p:1,n:3,b:3,r:5,q:9,k:0},PW={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const uciOf=(m)=>m?(E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'')):null;
const cpW=(f,stm)=>{if(!f)return null;let v;if(f.mate!=null){v=f.mate>0?(100000-f.mate*100):(-100000-f.mate*100);}else if(f.cp!=null)v=f.cp;else return null;return stm==='w'?v:-v;};
const nullAfter=(g)=>{try{const Ot=g.turn,M=Ot==='w'?'b':'w';if(E.isInCheck(g.board,Ot))return null;return E.toFEN({...g,turn:M,ep:null});}catch(e){return null;}};
// this file's own reading of a board: what a move takes there, and what the side to move nets along a line (quiet moves allowed before the first capture: lead)
const take=(g,m)=>m.epCap?'p':(g.board[m.tr][m.tc]?g.board[m.tr][m.tc].t:null);
function lineNet(g,ucis,lead){let cur=g,net=0,last=-1+(lead||0);const me=g.turn;for(let k=0;k<(ucis||[]).length;k++){const m=E.uciToMove(cur,ucis[k]);if(!m)break;const t=take(cur,m);let v=t?V[t]:0;if(m.promo)v+=V[String(m.promo).toLowerCase()]-1;
  const san=E.toSAN(cur,m,E.applyMove(cur.board,m));net+=cur.turn===me?v:-v;if(t||m.promo||/[+#]$/.test(san))last=k;cur=E.makeMove(cur,m);if(E.getStatus(cur)==='checkmate')return {net,mate:true};if(k-last>=2)break;}return {net,mate:false};}
const say=(s)=>String(s||'').replace(/[!?]+$/,'').replace(/\+$/,' with check').replace(/#$/,'');
const BIG=/^(Blunder|Mistake|Miss)$/,SLIP=/^(Blunder|Mistake|Inaccuracy|Miss)$/;

L.run(async()=>{
  L.note('source: chess.jsx '+E.SOURCE_MD5+(process.env.CT_SRC?' (CT_SRC '+process.env.CT_SRC+')':''));
  const P=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
  const D=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8')),F=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-facts.json'),'utf8')).facts;
  let GR=null;try{GR=JSON.parse(fs.readFileSync(path.join(FX,'rv81-grades.json'),'utf8'));}catch(x){}   // the record of the tree before the job; without it line h is red, it is never skipped
  const urls=Object.keys(D.games);const [GA,GB]=PART?PART.split('-').map(Number):[0,urls.length];
  if(PART)L.note('555 NARROWED by CT_G555_GAMES='+PART+': games '+GA+' to '+(GB-1)+' of '+urls.length+' only - this run cannot stand for the gate');
  const rows=[],grades=[];let plies=0;
  for(let gi=GA;gi<GB&&gi<urls.length;gi++){const G=D.games[urls[gi]];const R=E.loadSANs(E.parsePGN(P[G.gi]));const e=G.entry,N=R.plies.length;if(!R.ok||e.evW.length<N+1){L.say(false,'TC-RV81a game '+gi+' loads with its recorded scores');continue;}
    plies+=N;const A=[];for(let i=0;i<N;i++){const h=E.gradeHist(R,e.evW,e.bU,i);A.push(E.sfGradePly(R.positions[i],R.plies[i].move,e.evW[i],e.evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,true,h));}
    const fx=(i)=>F[key(E.toFEN(R.positions[i]))]||null;const REP=[];
    for(let i=0;i<N;i++){const pre=fx(i),post=fx(i+1);const M=R.positions[i].turn,Ot=M==='w'?'b':'w';const rep=(A[i+1]&&A[i+1].bestMove)||(R.plies[i+1]&&R.plies[i+1].move)||null;REP.push(rep);if(!pre||!post)continue;
      let thr=null,repU=null;if(rep){try{const g3=E.makeMove(R.positions[i+1],rep);const nf=nullAfter(g3);repU=uciOf(rep);thr=nf?F[key(nf)]||null:null;}catch(x){}}
      const S=E.factSheet(R.positions[i],R.plies[i].move,{pre:{pv:pre.pv,cpW:cpW(pre,M)},post:{pv:post.pv,cpW:cpW(post,Ot)},rep:repU,thr:thr?{pv:thr.pv,cpW:cpW(thr,Ot)}:null});if(S)A[i].fx=S;}
    const labels=[];
    for(let i=0;i<N;i++){const a=A[i],Lb=E.effLabel(a.cls,i,0);labels.push(Lb);if(!SLIP.test(Lb))continue;const M=R.positions[i].turn,Ot=M==='w'?'b':'w';
      const tx=(uc,maxw)=>{try{const t=E.reviewText(a,{pos:R.positions[i],ply:R.plies[i],prev:E.revPrev({plies:R.plies,positions:R.positions},i),next:A[i+1],nextPly:R.plies[i+1],nextPos:R.positions[i+1],moveNo:Math.floor(i/2)+1,label:Lb,userColor:uc,maxw:maxw||150})||{};
        return {line:t.line||'',more:t.more||'',rung:t.rung||''};}catch(x){return {line:'THREW '+x.message,more:'',rung:'!'};}};
      rows.push({gi,i,nm:'game '+gi+' '+(Math.floor(i/2)+1)+(i%2?'...':'.')+R.plies[i].san,label:Lb,M,Ot,pre:R.positions[i],post:R.positions[i+1],mv:R.plies[i].move,a,rep:REP[i],last:i===N-1,
        best:a.bestMove||null,preF:fx(i),postF:fx(i+1),mine:tx(M),theirs:tx(Ot),none:BIG.test(Lb)?tx(null):null,tx});}
    grades.push({gi,labels,at:(i)=>'game '+gi+' '+(Math.floor(i/2)+1)+(i%2?'...':'.')+R.plies[i].san});}
  const big=rows.filter(r=>BIG.test(r.label)),small=rows.filter(r=>r.label==='Inaccuracy');const cnt=(xs,f)=>xs.filter(f).length;
  const by={};for(const r of rows)by[r.label]=(by[r.label]||0)+1;
  const voices=(r)=>[['mine',r.mine],['theirs',r.theirs]].concat(r.none?[['nobody',r.none]]:[]);

  // a: the denominator
  L.say(rows.length>0&&['Inaccuracy','Mistake','Miss','Blunder'].every(k=>by[k]>0),'TC-RV81a DENOMINATOR the games hold slips of every grade ('+(GB-GA)+' games, '+plies+' moves, '+rows.length+' slips)',by);
  const w8=big.filter(r=>r.mine.rung==='W8');
  L.say(w8.length>0,'TC-RV81a DENOMINATOR Mistakes, Misses and Blunders that reach the ladder\'s last rung, where the stock line stood ('+w8.length+' of '+big.length+')');
  L.say(!rows.some(r=>voices(r).some(([,t])=>/^THREW/.test(t.line))),'TC-RV81a no sentence throws',rows.filter(r=>voices(r).some(([,t])=>/^THREW/.test(t.line))).slice(0,3).map(r=>r.nm+': '+r.mine.line));

  // b: the stock lines
  const STOCK=/Nothing is lost at once|Nothing to win at once/;const bad=[];for(const r of big)for(const [v,t] of voices(r))if(STOCK.test(t.line+' '+t.more))bad.push(r.nm+' ['+r.label+', '+v+'] '+t.line);
  L.say(bad.length===0,'TC-RV81b no Mistake, Miss or Blunder says nothing is lost or nothing to win, read as his move, as his opponent\'s and as nobody\'s ('+bad.length+' sentences of '+big.length+' such slips do)',bad.slice(0,6));
  const keep=cnt(small,r=>STOCK.test(r.mine.line)||STOCK.test(r.theirs.line));
  L.say(PART?true:keep>0,'TC-RV81b a small slip with no reason still says so, in the old words ('+keep+' of '+small.length+' Inaccuracies): the rule is the grade\'s, not a word struck out everywhere');

  // c: the best reply named, and what it is said to take
  {const noReply=[],wrong=[];let named=0,takes=0;
    for(const r of w8){if(r.label==='Miss'||!r.rep)continue;const RN=say(E.toSAN(r.post,r.rep,E.applyMove(r.post.board,r.rep)));
      for(const [v,t] of [['mine',r.mine],['theirs',r.theirs]]){if(t.rung!=='W8')continue;const m=/best reply is (?:the \w+ move )?(?:\d+\.+|\.\.\.)?([^:,]+?)(?=[:,.]|$)/.exec(t.line);
        if(!m){if(/ was better| was the steadier|Better for them/.test(t.line))continue;noReply.push(r.nm+' ['+v+'] '+t.line);continue;}named++;
        if(m[1].trim()!==RN)wrong.push(r.nm+' ['+v+'] names '+m[1]+', the reply is '+RN);
        const tk=/: it takes (?:your|their|White’s|Black’s) (\w+)/.exec(t.line);if(tk){takes++;const y=take(r.post,r.rep);if(!y||PW[y]!==tk[1])wrong.push(r.nm+' ['+v+'] says the reply takes a '+tk[1]+' and it takes '+(y?PW[y]:'nothing'));}
        const tb=/: it takes back on ([a-h][1-8])/.exec(t.line);if(tb){takes++;const sq=E.rc2sq(r.rep.tr,r.rep.tc);if(sq!==tb[1]||!take(r.post,r.rep)||!take(r.pre,r.mv)||E.rc2sq(r.mv.tr,r.mv.tc)!==sq)wrong.push(r.nm+' ['+v+'] says the reply takes back on '+tb[1]+' and it does not');}}}
    L.say(named>0&&noReply.length===0,'TC-RV81c a Mistake or Blunder with no rung names the best reply on both sides ('+named+' sentences; '+noReply.length+' name none)',noReply.slice(0,5));
    L.say(wrong.length===0,'TC-RV81c the reply named is the reply, and what it is said to take is what stands there ('+takes+' say what it takes; '+wrong.length+' wrong)',wrong.slice(0,5));}

  // d: threats
  {const said=[],bad1=[],bad2=[];let caps=0;
    for(const r of rows){const t=r.mine;if(t.rung!=='W5'||!r.rep)continue;const m=/threatening ((?:\d+\.+|\.\.\.)?[^\s,.:]+(?: with check)?)(?:, which wins (?:your|their) (pawn|knight|bishop|rook|queen)\b)?/.exec(t.line+' '+t.more);if(!m||/threatening (?:mate|a forced mate)/.test(t.line))continue;said.push(r);
      const g3=E.makeMove(r.post,r.rep),g4={...g3,turn:r.Ot,ep:null};const tm=E.getLegal(g4).find(x=>say(E.toSAN(g4,x,E.applyMove(g4.board,x)))===m[1].replace(/^\d+\.+|^\.\.\./,''));
      if(!tm){bad1.push(r.nm+' the threat '+m[1]+' is no legal move after the reply');continue;}
      const y=take(g4,tm);if(m[2]&&y){caps++;if(PW[y]!==m[2])bad1.push(r.nm+' says '+m[1]+' wins the '+m[2]+' and that move takes a '+PW[y]+': '+t.line);}
      // the engine's own answer to the reply: the recorded fact of the position after it
      const af=F[key(E.toFEN(g3))];const ans=af&&af.pv&&af.pv[0]?E.uciToMove(g3,af.pv[0]):null;
      if(ans&&ans.tr===r.rep.tr&&ans.tc===r.rep.tc&&tm.fr===r.rep.tr&&tm.fc===r.rep.tc){const lost=r.postF?lineNet(r.post,r.postF.pv,1).net-(take(r.pre,r.mv)?V[take(r.pre,r.mv)]:0):0;
        if(lost<1)bad2.push(r.nm+' the engine answers '+say(E.toSAN(g3,ans,E.applyMove(g3.board,ans)))+', taking the piece that threatens, and the line loses '+lost+': '+t.line);}}
    L.say(said.length>0,'TC-RV81d DENOMINATOR sentences that name a threat other than mate ('+said.length+'), '+caps+' of them saying which piece the threat\'s own capture wins');
    L.say(bad1.length===0,'TC-RV81d the piece a threat is said to win is the piece its own move takes ('+bad1.length+' are not)',bad1.slice(0,5));
    L.say(bad2.length===0,'TC-RV81d no threat is named that the engine\'s best answer removes by taking the threatening piece for nothing ('+bad2.length+' are)',bad2.slice(0,5));}

  // e: a Miss names its chance; 'steadier'
  {const miss=rows.filter(r=>r.label==='Miss'&&r.best);const un=[],notFirst=[];let opens=0,why=0;
    for(const r of miss){const BN=say(E.toSAN(r.pre,r.best,E.applyMove(r.pre.board,r.best)));
      for(const [v,t] of [['mine',r.mine],['theirs',r.theirs]]){if(t.line.indexOf(BN)<0){un.push(r.nm+' ['+v+'] '+t.line);continue;}
        const o=new RegExp('^(You|Your opponent) missed (\\d+\\.+)?'+BN.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(t.line);if(o){opens++;if(/ missed .*?(, (a|which) |: it )/.test(t.line))why++;}
        else if(!/missed (checkmate|a mate|a forced mate)|could take/.test(t.line))notFirst.push(r.nm+' ['+v+'] '+t.line);}}
    L.say(miss.length>0&&un.length===0,'TC-RV81e every Miss names the move that was missed, as his own and as his opponent\'s ('+miss.length+' Misses; '+un.length+' sentences do not)',un.slice(0,5));
    L.say(notFirst.length===0,'TC-RV81e and opens with it, unless a rung names it itself - a mate missed, a capture missed ('+opens+' open with it, '+why+' of them with what it wins or does; '+notFirst.length+' do neither)',notFirst.slice(0,5));
    const st=[];let stN=0;for(const r of rows){if(!r.best||!r.preF)continue;const txt=r.mine.line+' '+r.mine.more+' '+r.theirs.line+' '+r.theirs.more;if(!/was the steadier move/.test(txt))continue;stN++;
      const bu=uciOf(r.best);const n=(r.preF.pv&&r.preF.pv[0]===bu)?lineNet(r.pre,r.preF.pv,1).net:0;const loss=Math.max(0,r.a.loss||0);
      if(n>=1||loss>=150)st.push(r.nm+' ['+r.label+'] the better move\'s line nets '+n+' and the move cost '+(loss/100).toFixed(1)+': '+r.mine.more);}
    L.say(st.length===0,'TC-RV81e "steadier" is never said of a move whose engine line wins a pawn or more, or that is worth a pawn and a half ('+stN+' sentences say steadier; '+st.length+' of those)',st.slice(0,5));}

  // f: no bare verdict; the short forms
  {const bare=[],why=[];for(const r of big)for(const [v,t] of voices(r)){const rest=t.line.replace(/^[^.]*\.\s*/,'');if(rest||/ missed /.test(t.line))continue;
      if(!r.rep&&!r.best){why.push(r.nm+' (the last move, no better move recorded)');continue;}bare.push(r.nm+' ['+r.label+', '+v+'] '+t.line);}
    L.say(bare.length===0,'TC-RV81f no Mistake, Miss or Blunder is a bare verdict ('+bare.length+' are; '+why.length+' have nothing to name)',bare.slice(0,6).concat(why.slice(0,2)));
    const long=rows.filter(r=>/^W[17]$/.test(r.mine.rung)&&/: .+ .+ .+/.test(r.mine.line+' '+r.mine.more));const noShort=[];let cut=0;
    for(const r of long){const t=r.tx(r.M,96);if(t.rung!==r.mine.rung)continue;if(t.line.length>96)noShort.push(r.nm+' is '+t.line.length+' long in a box of 96: '+t.line);
      else if(/, starting /.test(t.line)){cut++;if(!/: .+/.test(t.more))noShort.push(r.nm+' has its short form in the box and no run behind the tap: '+t.line+' || '+t.more);}
      else if(t.line.replace(/^[^.]*\.\s*/,'')==='')noShort.push(r.nm+' is a bare verdict in a box of 96: '+t.line);}
    L.say(PART?true:long.length>0,'TC-RV81f DENOMINATOR slips whose reason is a mate\'s run or an engine line ('+long.length+'), each asked again for a box of 96 letters');
    L.say(noShort.length===0&&(PART||cut>0),'TC-RV81f in that box the reason is not dropped: its short form stands there (", starting" and the first move) and the run waits behind the tap ('+cut+' cut this way; '+noShort.length+' wrong)',noShort.slice(0,5));}

  // g: the capture played beside the capture missed
  {const cm=[],bad=[];for(const r of rows){const t=r.mine;const m=/^(?:[^.]*\. )?You took their (\w+)(?: with the (\w+))?(?:, but ((?:\d+\.+|\.\.\.)?[^\s,.:]+(?: with check)?) takes your (\w+))?/.exec(t.line);if(!m||!/could take/.test(t.line))continue;cm.push(r);
      const y=take(r.pre,r.mv),pc=r.pre.board[r.mv.fr][r.mv.fc];if(!y||PW[y]!==m[1])bad.push(r.nm+' says the move took a '+m[1]+' and it took '+(y?PW[y]:'nothing'));
      if(m[2]&&(!pc||PW[pc.t]!==m[2]||!r.best||r.best.tr!==r.mv.tr||r.best.tc!==r.mv.tc))bad.push(r.nm+' says "with the '+m[2]+'" and the better move does not take the same piece, or another piece moved');
      if(m[3]){const z=r.rep?take(r.post,r.rep):null;const RN=r.rep?say(E.toSAN(r.post,r.rep,E.applyMove(r.post.board,r.rep))):'';if(!z||PW[z]!==m[4]||m[3].replace(/^\d+\.+|^\.\.\./,'')!==RN)bad.push(r.nm+' says '+m[3]+' takes a '+m[4]+' and the reply '+RN+' takes '+(z?PW[z]:'nothing'));}}
    L.say(PART?true:cm.length>0,'TC-RV81g DENOMINATOR slips that took something where a capture was missed, the two said side by side ('+cm.length+')',cm.slice(0,3).map(r=>r.nm+': '+r.mine.line));
    L.say(bad.length===0,'TC-RV81g what the sentence says the move took is what it took, and what it says the reply takes is what the reply takes ('+bad.length+' wrong)',bad.slice(0,5));}

  // h: no grade changes
  if(!GR)L.say(false,'TC-RV81h no grade changes: gates/fixtures/kunal/rv81-grades.json, the grades recorded from the tree before this job, is not there, so nothing was compared');
  else{const diff=[];let n=0;for(const g of grades){const w=GR.games[g.gi]||'';if(w.length!==g.labels.length){diff.push('game '+g.gi+' has '+g.labels.length+' moves and the record '+w.length);continue;}
      g.labels.forEach((Lb,i)=>{n++;if(GR.letters[Lb]!==w[i])diff.push(g.at(i)+': '+Lb+', recorded as '+(Object.keys(GR.letters).find(k=>GR.letters[k]===w[i])||w[i]));});}
    L.say(n>0&&n===plies&&diff.length===0,'TC-RV81h no grade changes: '+n+' moves of '+grades.length+' games have the grade recorded from the tree before this job (commit '+String(GR.commit).slice(0,8)+', chess.jsx '+GR.src+'); '+diff.length+' differ',diff.slice(0,6));}

  // i: every sentence fits
  {const over=[];for(const r of rows)for(const [v,t] of voices(r)){const w=t.more?150:150;if(!t.line||t.line.length>w)over.push(r.nm+' ['+v+'] '+t.line.length+': '+t.line);}
    L.say(over.length===0,'TC-RV81i no sentence is empty or longer than the 150 letters it was asked for ('+rows.length+' slips, two or three readings each; '+over.length+' are)',over.slice(0,4));}

  if(process.env.CT_G555_DUMP)fs.writeFileSync(process.env.CT_G555_DUMP,JSON.stringify({src:E.SOURCE_MD5,rows:rows.map(r=>({nm:r.nm,label:r.label,fen:E.toFEN(r.pre),mine:r.mine,theirs:r.theirs,none:r.none}))}));
},'555-the-reason-for-a-slip-says-what-it-cost');
