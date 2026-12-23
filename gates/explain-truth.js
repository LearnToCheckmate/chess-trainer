// gates/explain-truth.js - #555 seat B2, jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04 (steps 1
// and 5): THE TRUTH INSTRUMENT. It walks his 40 recorded games (gates/fixtures/kunal: the PGN, the review's raw engine output, and the engine
// facts gates/record-kunal-40-facts.js recorded at depth 18), builds every Review line the tree under test shows (reviewText, and Coach's
// take coachWorst) and JUDGES EACH SENTENCE AGAINST THE RECORDED ENGINE FACTS WITH ITS OWN CODE - not with the app's checker or its fact
// sheet, so the thing measured is not the thing measuring (CLAUDE.md, "the check and the thing being checked were the same object").
// The app is handed the same recorded engine output (as a.fx, built by the tree's own factSheet when it has one), so what is judged is
// whether the WORDS say what the engine shows.
//
// The judgements (cause names are the table's rows):
//   missed-mate-allowed   a slip whose position after shows a forced mate for the opponent, and the sentence does not say mate
//   missed-mate-own       a slip where the mover had a forced mate, the move lost it, and the sentence does not say mate
//   threat-not-engine     'threatening X' where X is not the first move of the engine's null-move search after the reply
//   threat-mate-unsaid    'threatening X' where the engine's threat is a mate and the sentence does not say mate
//   threat-not-mate       'threatening mate' where the engine's threat is not a mate
//   threat-too-small      a named threat the engine's null-move search gains less than 1.5 pawns with
//   mate-length           'mate in N' where the engine's mate is not in N
//   wins-not-won          'wins / could win' material, or a piece that 'can be taken' (a ladder rung), where the engine's line after the move does not net 1 or more
//   gist-wins-not-won     'It wins the X' (the move's own gist) where the move plus the engine's reply line nets the mover less than 1
// usage (module): const T=require('./explain-truth'); T.walk(E, {games}) -> {rows, plies, games}; T.judge(row) -> [causes]
'use strict';
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'fixtures','kunal');
const key=(fen)=>fen.split(' ').slice(0,4).join(' ');
const V={p:1,n:3,b:3,r:5,q:9,k:0};
function load(){
  const P=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
  const D=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
  const F=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-facts.json'),'utf8'));
  return {P,D,F};
}
// a recorded fact (side-to-move frame) as the app's White-frame score
function cpW(f,stm){if(!f)return null;let v;if(f.mate!=null){v=f.mate>0?(100000-f.mate*100):(-100000-f.mate*100);}else if(f.cp!=null)v=f.cp;else return null;return stm==='w'?v:-v;}
// the material the side to move at g nets along an engine line, to where it settles (the instrument's own count, not fxLine); lead: quiet moves allowed before the first take
function lineNet(E,g,ucis,lead){let cur=g,net=0,last=-1+(lead||0);const me=g.turn;const sans=[];
  for(let k=0;k<(ucis||[]).length;k++){const m=E.uciToMove(cur,ucis[k]);if(!m)break;const pc=cur.board[m.fr][m.fc];const cap=m.epCap?{t:'p'}:cur.board[m.tr][m.tc];
    const nb=E.applyMove(cur.board,m);const san=E.toSAN(cur,m,nb);sans.push(san);let v=cap?V[cap.t]:0;if(m.promo)v+=V[String(m.promo).toLowerCase()]-1;
    net+=cur.turn===me?v:-v;if(cap||m.promo||/[+#]$/.test(san))last=k;cur=E.makeMove(cur,m);if(E.getStatus(cur)==='checkmate'){return {net,mate:true,sans};}if(k-last>=2)break;}
  return {net,mate:false,sans};}
// does the side to move at g take, along that line, a piece that stands on one of the named squares now and has not moved away
function lineTakesOn(E,g,ucis,sqs){let cur=g;const me=g.turn;const live=new Set(sqs.map(q=>(8-(+q[1]))*8+'abcdefgh'.indexOf(q[0])));for(const u of ucis||[]){const m=E.uciToMove(cur,u);if(!m)break;const at=m.tr*8+m.tc;if(live.has(at)&&cur.turn===me&&cur.board[m.tr][m.tc])return true;live.delete(m.fr*8+m.fc);cur=E.makeMove(cur,m);}return false;}
const nullAfter=(E,g)=>{try{const Ot=g.turn,M=Ot==='w'?'b':'w';if(E.isInCheck(g.board,Ot))return null;return E.toFEN({...g,turn:M,ep:null});}catch(e){return null;}};
const uciOf=(E,m)=>m?(E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'')):null;
// walk: every ply of every game; rows carry what the tree shows and the engine facts the judge reads. opts.games limits (a probe).
function walk(E,opts){opts=opts||{};const {P,D,F}=load();const facts=F.facts;const rows=[];let games=0,plies=0,noFacts=0;
  for(const url of Object.keys(D.games)){if(opts.games&&games>=opts.games)break;const G=D.games[url];const R=E.loadSANs(E.parsePGN(P[G.gi]));if(!R.ok)continue;const e=G.entry;const N=R.plies.length;if(e.evW.length<N+1)continue;
    games++;plies+=N;const A=[];
    for(let i=0;i<N;i++){const h=E.gradeHist(R,e.evW,e.bU,i);A.push(E.sfGradePly(R.positions[i],R.plies[i].move,e.evW[i],e.evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,true,h));}
    const fx=(i)=>facts[key(E.toFEN(R.positions[i]))]||null;
    const ENG=[];   // the engine output each ply's sheet is built from (the same recorded facts the judge reads)
    for(let i=0;i<N;i++){const pre=fx(i),post=fx(i+1);if(!pre||!post){noFacts++;ENG.push(null);continue;}
      const M=R.positions[i].turn,Ot=M==='w'?'b':'w';const rep=(A[i+1]&&A[i+1].bestMove)||(R.plies[i+1]&&R.plies[i+1].move)||null;
      let thr=null,repU=null;if(rep){try{const g3=E.makeMove(R.positions[i+1],rep);const nf=nullAfter(E,g3);repU=uciOf(E,rep);thr=nf?facts[key(nf)]||null:null;}catch(x){}}
      ENG.push({pre:{pv:pre.pv,cpW:cpW(pre,M)},post:{pv:post.pv,cpW:cpW(post,Ot)},rep:repU,thr:thr?{pv:thr.pv,cpW:cpW(thr,Ot)}:null,raw:{pre,post,thr}});
      if(typeof E.factSheet==='function'&&!opts.noSheet){const S=E.factSheet(R.positions[i],R.plies[i].move,ENG[i]);if(S)A[i].fx=S;}}
    const rv={analysis:A,plies:R.plies,positions:R.positions,summary:{book:0}};const id=url.split('/').pop();
    for(let i=0;i<N;i++){const a=A[i];const Lb=E.effLabel(a.cls,i,0);
      const ctx={pos:R.positions[i],ply:R.plies[i],prev:typeof E.revPrev==='function'?E.revPrev({plies:R.plies,positions:R.positions},i):A[i-1],next:A[i+1],   // RV49 (batch 18, B4): the move before as the app hands it (revPrev); it was the analysis row, which carries no move, so no take-back was ever read here
        nextPly:R.plies[i+1],nextPos:R.positions[i+1],moveNo:Math.floor(i/2)+1,label:Lb,userColor:null,maxw:150};
      let t=null;try{t=E.reviewText(a,ctx);}catch(x){t={line:'THREW '+x.message,more:''};}
      let coach='';if(/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(Lb)){try{coach=(E.coachWorst(rv,i,null)||{}).why||'';}catch(x){coach='THREW '+x.message;}}
      rows.push({id,i,mv:(Math.floor(i/2)+1)+(i%2?'...':'.')+R.plies[i].san,label:Lb,slip:/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(Lb),
        line:t?(t.line||''):'',more:t?(t.more||''):'',rung:t?(t.rung||''):'',coach,pos:R.positions[i],move:R.plies[i].move,post:R.positions[i+1],eng:ENG[i],a,san:R.plies[i].san});}}
  return {rows,games,plies,noFacts};}
// the judge: the causes a row's sentences are wrong by, read against the engine facts with this file's own code
function judge(E,row){const out=[];const e=row.eng;if(!e)return out;const M=row.pos.turn,Ot=M==='w'?'b':'w';
  const texts=[row.line,row.more,row.coach].filter(Boolean);const all=texts.join(' ');const saysMate=/\bmate\b/.test(all);
  const pre=e.raw.pre,post=e.raw.post,thr=e.raw.thr;
  if(row.slip){
    const allows=post&&post.mate!=null&&post.mate>0;   // post: Ot to move; mate>0 = Ot mates
    const own=pre&&pre.mate!=null&&pre.mate>0&&!(post&&post.mate!=null&&post.mate<0);
    if(allows&&!saysMate)out.push('missed-mate-allowed');
    if(own&&!allows&&!saysMate)out.push('missed-mate-own');
    const mN=/\bmate in (\w+)/.exec(all);if(mN){const W={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};const n=W[mN[1]]||+mN[1];
      const ok=[allows?post.mate:0,own?pre.mate:0,(thr&&thr.mate>0)?thr.mate:0].includes(n);if(!ok)out.push('mate-length');}
    for(const t of texts){const th=/threaten(?:s|ing) (?:a forced )?(mate\b|(?:\d+\.+|\.\.\.)?[^\s,.:]+)(?: with check)?(?=[,.:]|$)/.exec(t);if(!th)continue;
      if(!thr||!e.rep){out.push('threat-not-engine');break;}
      const g3=E.makeMove(row.post,E.uciToMove(row.post,e.rep));const gN={...g3,turn:Ot,ep:null};
      const tm=thr.pv&&thr.pv[0]?E.uciToMove(gN,thr.pv[0]):null;const want=tm?E.toSAN(gN,tm,E.applyMove(gN.board,tm)).replace(/[+#]$/,''):'';
      const base=post.mate!=null?(post.mate>0?99999:-99999):post.cp;const now=thr.mate!=null?(thr.mate>0?99999:-99999):thr.cp;const gain=now-base;
      if(th[1]==='mate'){if(!(thr.mate>0))out.push('threat-not-mate');}
      else{const got=String(th[1]).replace(/^\d+\.+|^\.\.\./,'');if(got!==want)out.push('threat-not-engine');else if(thr.mate>0&&!/threatening mate|threatens mate/.test(t))out.push('threat-mate-unsaid');
        else if(!(thr.mate>0)&&gain<150)out.push('threat-too-small');}
      break;}
    if(/\b(?:could win|wins?) (?:\S+ (?:pawn|knight|bishop|rook|queen)|material)(?:[:.,]| for a\b| and a\b)|can be taken for nothing|can be taken by the |can be taken straight back|attacking \S+ \S+ on [a-h][1-8] and|short of defenders/.test(row.line+' '+row.more)&&!/threaten/.test(row.line)){
      const cap=row.pos.board[row.move.tr][row.move.tc];const v=(cap?V[cap.t]:(row.move.epCap?1:0))+(row.move.promo?V[String(row.move.promo).toLowerCase()]-1:0);
      const L=lineNet(E,row.post,post.pv);let won=L.mate||L.net-v>=1;
      /* RV51 (batch 18, B4): a fork answered by a quiet move and a piece the line takes a move later (11.Qb3 c4 12.Qb7 cxd3) lose material past the point this count stops at. They
         are borne out when the line, with one quiet move more allowed, nets a pawn or more AND takes a piece the sentence names on the square it names. */
      const nmd=(row.line.match(/(?:pawn|knight|bishop|rook|queen) on [a-h][1-8]\b/g)||[]).map(x=>x.slice(-2));
      if(!won&&nmd.length&&/can be taken |attacking /.test(row.line)){const L1=lineNet(E,row.post,post.pv,1);won=(L1.mate||L1.net-v>=1)&&lineTakesOn(E,row.post,post.pv,nmd);}
      if(!won&&!(post.mate>0))out.push('wins-not-won');}
  }
  const gw=/\bIt wins (?:the|a|your|their|White’s|Black’s) (pawn|knight|bishop|rook|queen)\b/.exec(row.line);
  if(gw){const cap=row.pos.board[row.move.tr][row.move.tc];const v=(cap?V[cap.t]:(row.move.epCap?1:0))+(row.move.promo?V[String(row.move.promo).toLowerCase()]-1:0);
    const L=lineNet(E,row.post,post.pv);if(!(post.mate<0)&&v-L.net<1)out.push('gist-wins-not-won');}
  return out;}
// THE MISTAKES DRILL (#555 B2 part 7): every slip the review would make a drill card of (graded Mistake or Blunder by the review's own
// selector, with a best move), the card as the app builds it - the stored why (mistakeWhy, as the review pass calls it, with the row's
// sheet when the tree passes one) and the verdict the drill shows when he finds the move (drillVerdict over that why) - judged against
// the recorded facts with this file's own replay:
//   drill-mate-unsaid     the best move forces mate (the engine's best line from the card's position is a mate) and the card says no mate
//   drill-allows-unsaid   the played move allows a forced mate and the card says no mate
//   drill-wins-not-won    the card says the best move wins material ('wins', 'forks', 'pins', 'short of defenders') and the engine's best
//                         line from the card's position nets the mover less than a pawn (only where that line starts with the card's move)
//   drill-hangs-not-lost  the card says the played move hangs or drops a piece and the played move with the engine's line after it loses
//                         the mover less than a pawn
function drillRows(E,w){return w.rows.filter(r=>r.a&&r.a.bestMove&&r.eng&&/^(Mistake|Blunder)$/.test((r.a.cls&&r.a.cls.label)||''));}
function drillCard(E,r,opts){opts=opts||{};const a=r.a;const D=(!opts.noSheet&&typeof E.drillFx==='function')?E.drillFx(a.fx):undefined;
  const why=E.mistakeWhy(r.pos,a.bestMove,a.bestSan,r.san,a.evalBefore,a.evalAfter,r.pos.turn,r.move,D);
  let v='';try{v=E.drillVerdict(r.pos,a.bestMove,r.move,why,D)||'';}catch(e){v='THREW '+e.message;}return {why,verdict:v,D};}
function drillJudge(E,r,card){const out=[];const e=r.eng;if(!e)return out;const pre=e.raw.pre,post=e.raw.post;const txt=card.why+' '+card.verdict;const saysMate=/\bmate\b/.test(txt);
  const bu=uciOf(E,r.a.bestMove);const lineIsBest=!!(pre&&pre.pv&&pre.pv[0]===bu);
  if(lineIsBest&&pre.mate!=null&&pre.mate>0&&!saysMate)out.push('drill-mate-unsaid');
  if(post&&post.mate!=null&&post.mate>0&&!saysMate)out.push('drill-allows-unsaid');
  if(/\b(?:wins (?:the|a|material)|forks|pins the|short of defenders)\b/.test(txt)&&lineIsBest){const L=lineNet(E,r.pos,pre.pv);if(!(L.mate||L.net>=1))out.push('drill-wins-not-won');}
  if(/\b(?:hangs|drops) the\b/.test(txt)&&post&&post.pv){const cap=r.pos.board[r.move.tr][r.move.tc];const v=(cap?V[cap.t]:(r.move.epCap?1:0));const L=lineNet(E,r.post,post.pv);if(!(L.mate||post.mate>0||L.net-v>=1))out.push('drill-hangs-not-lost');}
  return out;}
// THE LINE CARDS (#555 B2 part 4): every engine line recorded for a position of his games, worded by the tree's explainLine (4 rows, as a
// card shows), and each 'hits the X on sq' idea judged against the SAME line with this file's own replay: the line must later take on sq or
// move the piece off it, or the hit is an idea the engine line does not show ('30.Re1 hits the pawn on e6' on his 27...Rd2 card).
// #555 B2 part 6: the same for 'chases the X off sq' (the line's first later move touching sq must move the piece off it) and 'pins the X
// to the Y' (a later move of the pinning side must take the pinned piece or the one behind it, before either steps away), each read with
// this file's own replay and ray scan.
const RAYS={b:[[1,1],[1,-1],[-1,1],[-1,-1]],r:[[1,0],[-1,0],[0,1],[0,-1]]};RAYS.q=RAYS.b.concat(RAYS.r);
const NM={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
function chaseHeld(ms,i,sq){const r=8-(+sq[1]),c='abcdefgh'.indexOf(sq[0]);for(const x of ms.slice(i+1)){if(x.fr===r&&x.fc===c)return true;if(x.tr===r&&x.tc===c)return false;}return false;}
function pinHeld(E,gs,ms,i,X,Y){const m=ms[i],after=gs[i+1],me=gs[i].turn,mover=after.board[m.tr][m.tc];if(!mover||!RAYS[mover.t])return false;
  for(const [dr,dc] of RAYS[mover.t]){const seen=[];for(let r=m.tr+dr,c=m.tc+dc;r>=0&&r<8&&c>=0&&c<8&&seen.length<2;r+=dr,c+=dc){const q=after.board[r][c];if(!q)continue;if(q.c===me)break;seen.push({r,c,t:q.t});}
    if(seen.length<2||NM[seen[0].t]!==X||NM[seen[1].t]!==Y)continue;
    for(let j=i+1;j<ms.length;j++){const x=ms[j];const hit=seen.some(s=>s.r===x.tr&&s.c===x.tc),left=seen.some(s=>s.r===x.fr&&s.c===x.fc);if(hit&&gs[j].turn===me)return true;if(left)return false;}}
  return false;}
function lineJudge(E,opts){opts=opts||{};const {F}=load();const out={lines:0,hits:0,bad:[],chases:0,pins:0,badChase:[],badPin:[]};
  for(const k of Object.keys(F.facts)){const f=F.facts[k];if(f.why!=='P'||!f.pv||!f.pv.length)continue;const fen=k+' 0 1';let rows;try{rows=E.explainLine(fen,f.pv,4);}catch(e){continue;}out.lines++;
    let g=E.fromFEN(fen);const ms=[],gs=[g];for(const u of f.pv){const m=E.uciToMove(g,u);if(!m)break;ms.push(m);g=E.makeMove(g,m);gs.push(g);}
    (rows||[]).forEach((o,i)=>{const cm=/\bchases the (\w+) off ([a-h][1-8])/.exec(o.why||'');if(cm){out.chases++;if(!chaseHeld(ms,i,cm[2]))out.badChase.push({fen,row:i,san:o.san,why:o.why});}
      const pm=/\bpins the (\w+) to the (\w+)/.exec(o.why||'');if(pm){out.pins++;if(!pinHeld(E,gs,ms,i,pm[1],pm[2]))out.badPin.push({fen,row:i,san:o.san,why:o.why});}});
    (rows||[]).forEach((o,i)=>{const m=/\bhits the (\w+) on ([a-h][1-8])/.exec(o.why||'');if(!m)return;out.hits++;const r=8-(+m[2][1]),c='abcdefgh'.indexOf(m[2][0]);
      if(!ms.slice(i+1).some(x=>(x.fr===r&&x.fc===c)||(x.tr===r&&x.tc===c)))out.bad.push({fen,row:i,san:o.san,why:o.why});});}
  return out;}
module.exports={load,walk,judge,lineJudge,lineNet,cpW,key,drillRows,drillCard,drillJudge};
