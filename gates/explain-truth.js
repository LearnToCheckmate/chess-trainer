// gates/explain-truth.js - #555 seat B2, jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04 (steps 1
// and 5): THE TRUTH INSTRUMENT. It walks his 40 recorded games (gates/fixtures/kunal: the PGN, the review's raw engine output, and the engine
// facts gates/record-kunal-40-facts.js recorded at depth 18), builds every Review line the tree under test shows (reviewText, and Coach's
// take: takeCost since RV85, coachWorst before it) and JUDGES EACH SENTENCE AGAINST THE RECORDED ENGINE FACTS WITH ITS OWN CODE - not with the app's checker or its fact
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
//   slip-<claim>          (RV81, batch 18) a clause of a slip's sentence about the better move, the best reply, a threat or the standing that the board, the recorded lines or the recorded scores do not
//                         bear out, or that this file cannot read (slipClaims lists the claims)
// and of a move that is no slip (goodClaims, RV58, batch 18 B4), each with its own reading of the board (hits, passed, swap below) beside the engine's facts:
//   mate-next-unsaid        the engine shows the mover mating within five moves after the move, and the sentence says no mate
//   mate-next-not-engine    'mate comes next move / within N moves' where the engine's mate for the mover is not in N
//   quicker-mate-unsaid     the mover had mate in one or two, played a slower move, and the sentence does not name the mate
//   quicker-mate-not-mate   'X was mate at once / in two' where X does not mate at once, or some reply to it escapes mate next move
//   double-check            'is double check' where fewer than two pieces give check, or a double check a Best, Excellent or Good sentence does not call one
//   passed-made             'makes a passed pawn' of a pawn that was passed already, or that is not passed after it
//   passed-steps            'the passed pawn is N steps from a queen' of a pawn that was not passed before the move, or is not N steps away
//   open-file               'puts a rook on the open X file' where the rook stood on that file already, or a pawn stands on it
//   backs-up / saves        'backs up the X on sq' where no guard was added; 'saves the X on sq' where taking it won as much before the move as after
//   clause-twice            the same clause twice in one sentence
//   opening-word            Best, Excellent and Good open with their own word ('An excellent move.'), and no other grade opens with one of them ('The best move by far.' is Great's)
//   great-opening           (RV74, RV82) a Great move opens 'The only good move' where the second choice does as well, 'The best move by far' less than two pawns ahead of it, or 'A great move' where one of the
//                           two holds; by the review's own recorded search
// and, beside those, what a good move's sentence says the move does and what it leaves out (goodMoves, RV82, batch 18 B4; gate 556):
//   check-unsaid, check-backs-up, gives-check, check-answer      a check that is not called one, has a guard for its reason, is none, or is said to do what it does not
//   fork-unsaid, forks, two-at-once                              a fork whose line wins one of the two and is not named, or one that is none
//   has-to-move, attacks, pins, moves-away, out-of-danger        an attack, a pin or an escape that the board or the best answer does not bear out
//   threatens, stops                                             a threat that is not the engine's, or takes something else; a mate that was not stopped
//   capture, capture-second                                      a capture that is none, or that is not said first
//   guards, lets-out, castling, small                            the small things
//   unread                                                       a clause this file cannot read: a new wording is taught here by hand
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
// walk: every ply of every game; rows carry what the tree shows and the engine facts the judge reads. opts.games limits (a probe). RV81 (gates 555 and 556): opts.part [from,to] walks those games only,
// opts.only (a RegExp of grades) keeps the rows of those grades, opts.voices the readings of each ('mine' his own move, 'theirs' his opponent's, null nobody's: a pasted game; a list, or a function of the grade), opts.coach false leaves Coach's take out.
function walk(E,opts){opts=opts||{};const {P,D,F}=load();const facts=F.facts;const rows=[],graded=[];let games=0,plies=0,noFacts=0,gi=-1;const voicesOf=typeof opts.voices==='function'?opts.voices:()=>opts.voices||[null];
  for(const url of Object.keys(D.games)){gi++;if(opts.part&&(gi<opts.part[0]||gi>=opts.part[1]))continue;if(opts.games&&games>=opts.games)break;const G=D.games[url];const R=E.loadSANs(E.parsePGN(P[G.gi]));if(!R.ok)continue;const e=G.entry;const N=R.plies.length;if(e.evW.length<N+1)continue;
    games++;plies+=N;const A=[];
    for(let i=0;i<N;i++){const h=E.gradeHist(R,e.evW,e.bU,i);A.push(E.sfGradePly(R.positions[i],R.plies[i].move,e.evW[i],e.evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,true,h));}
    const fx=(i)=>facts[key(E.toFEN(R.positions[i]))]||null;
    const ENG=[];   // the engine output each ply's sheet is built from (the same recorded facts the judge reads)
    for(let i=0;i<N;i++){const pre=fx(i),post=fx(i+1);if(!pre||!post){noFacts++;ENG.push(null);continue;}
      const M=R.positions[i].turn,Ot=M==='w'?'b':'w';const rep=(A[i+1]&&A[i+1].bestMove)||(R.plies[i+1]&&R.plies[i+1].move)||null;
      let thr=null,repU=null,back=null;if(rep){try{const g3=E.makeMove(R.positions[i+1],rep);const nf=nullAfter(E,g3);repU=uciOf(E,rep);thr=nf?facts[key(nf)]||null:null;back=facts[key(E.toFEN(g3))]||null;}catch(x){}}
      ENG.push({pre:{pv:pre.pv,cpW:cpW(pre,M)},post:{pv:post.pv,cpW:cpW(post,Ot)},rep:repU,thr:thr?{pv:thr.pv,cpW:cpW(thr,Ot)}:null,raw:{pre,post,thr,back /* RV81: the engine's answer to the reply */}});
      if(typeof E.factSheet==='function'&&!opts.noSheet){const S=E.factSheet(R.positions[i],R.plies[i].move,ENG[i]);if(S)A[i].fx=S;}}
    const rv={analysis:A,plies:R.plies,positions:R.positions,summary:{book:0}};const id=url.split('/').pop();
    graded.push({gi,id,labels:A.map((a,i)=>E.effLabel(a.cls,i,0)),at:(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.')+R.plies[i].san});
    for(let i=0;i<N;i++){const a=A[i];const Lb=E.effLabel(a.cls,i,0);if(opts.only&&!opts.only.test(Lb))continue;const M0=R.positions[i].turn;
     for(const voice of voicesOf(Lb)){
      const ctx={pos:R.positions[i],ply:R.plies[i],prev:typeof E.revPrev==='function'?E.revPrev({plies:R.plies,positions:R.positions,analysis:A /* RV82: the sheet of the move before, as the app's review hands it */},i):A[i-1],next:A[i+1],   // RV49 (batch 18, B4): the move before as the app hands it (revPrev); it was the analysis row, which carries no move, so no take-back was ever read here
        nextPly:R.plies[i+1],nextPos:R.positions[i+1],moveNo:Math.floor(i/2)+1,label:Lb,userColor:voice==='mine'?M0:voice==='theirs'?OP(M0):null,maxw:150};
      let t=null;try{t=E.reviewText(a,ctx);}catch(x){t={line:'THREW '+x.message,more:''};}
      let coach='';if(opts.coach!==false&&/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(Lb)){try{if(typeof E.takeCost==='function'){const s=E.takeSlip(rv,i,null);coach=s?E.takePick(E.takeCost(s,E.rtV(null))):'';}else coach=(E.coachWorst(rv,i,null)||{}).why||'';}catch(x){coach='THREW '+x.message;}}
      rows.push({id,i,mv:(Math.floor(i/2)+1)+(i%2?'...':'.')+R.plies[i].san,label:Lb,slip:/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(Lb),
        line:t?(t.line||''):'',more:t?(t.more||''):'',rung:t?(t.rung||''):'',coach,pos:R.positions[i],move:R.plies[i].move,post:R.positions[i+1],eng:ENG[i],was:i>0&&ENG[i-1]&&ENG[i-1].raw.thr?{rep:ENG[i-1].rep,thr:ENG[i-1].raw.thr}:null /* the reply the sentence on the move before spoke of, and the null move after it: what it threatened */,own:(()=>{const nf=nullAfter(E,R.positions[i+1]);return nf?facts[key(nf)]||null:null;})() /* RV82: what the mover would do with one more move: his threat */,a,san:R.plies[i].san,ev2:e.ev2W[i] /* RV74: the review's own second choice, White's frame */,
        gi,voice,last:i===N-1,rep:(A[i+1]&&A[i+1].bestMove)||(R.plies[i+1]&&R.plies[i+1].move)||null,ev0:Math.max(-99,Math.min(99,e.evW[i]/100)),ev1:Math.max(-99,Math.min(99,e.evW[i+1]/100)),
        ask:(q)=>{const x=E.reviewText(a,{...ctx,...(typeof q==='number'?{maxw:q}:q)})||{};return {line:x.line||'',more:x.more||'',rung:x.rung||'',pending:!!x.pending};}});}}}   /* RV81: the voice, the reply, the two recorded scores in pawns, and the same sentence asked for another width (or, RV82, with anything else of what it is handed changed) */
  return {rows,games,plies,noFacts,graded};}
/* RV81 and RV82: THE NAMED POSITIONS OF THE SECOND APP AUDIT (gates/fixtures/audit-2026-12-23/review-positions.json, filled in by gates/record-audit2-positions.js) as rows of the same shape. The games
   are not in the repository, so the grade is the one the finding gives and no history is handed to the grader; the reply is the engine's, and no move of the game follows. */
const AUD2=path.join(__dirname,'fixtures','audit-2026-12-23','review-positions.json');
function auditRows(E,opts){opts=opts||{};const rec=JSON.parse(fs.readFileSync(AUD2,'utf8')),rows=[],none=[];const pw=(f,stm)=>{const v=cpW(f,stm);return v==null?null:v;};
  for(const p of rec.positions){if(opts.f&&!opts.f.includes(p.f))continue;const f=p.facts;if(!f||!f.pre||!f.post){none.push(p.k+' '+p.no+'.'+p.mv);continue;}
    const pos=E.fromFEN(p.fen),M=pos.turn,O=OP(M),mv=E.findMoveBySAN(pos,p.mv),post=E.makeMove(pos,mv),san=E.toSAN(pos,mv,post.board);const e0=pw(f.pre,M),e1=pw(f.post,O),e2=f.second?pw(f.second,M):null;
    const a=E.sfGradePly(pos,mv,e0,e1,e2,f.pre.pv[0],f.second?f.second.pv[0]:null,null,undefined,true,{});const rep=f.post.pv&&f.post.pv[0]?E.uciToMove(post,f.post.pv[0]):null;
    const eng={pre:{pv:f.pre.pv,cpW:e0},post:{pv:f.post.pv,cpW:e1},rep:uciOf(E,rep),thr:f.thr?{pv:f.thr.pv,cpW:cpW(f.thr,O)}:null,raw:{pre:f.pre,post:f.post,thr:f.thr||null,back:f.back||null}};const S=E.factSheet(pos,mv,eng);if(S)a.fx=S;
    /* RV82: a good move is read as the app reads it after the slip that allowed it: the sheet of that slip holds this move as the reply and what it threatens (the null move after it, f.own) */
    let prev=null;const mu=uciOf(E,mv),good=!/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(p.label);if(good&&typeof E.fxLine==='function'){const al=E.fxLine(pos,[mu].concat(f.post.pv||[])),ow=f.own,sc=(x)=>x.mate!=null?(x.mate>0?100000-x.mate*100:-100000-x.mate*100):x.cp;
      prev={move:{tr:-1,tc:-1},pos:null,slip:true,fx:{v:1,M:O,Ot:M,after:{u:mu,line:al},moveGain:0,lost:al.net,threat:ow&&ow.pv&&ow.pv[0]?{rep:mu,u:ow.pv[0],line:E.fxLine({...post,turn:M,ep:null},ow.pv,16,1),mate:ow.mate>0?{side:M,n:ow.mate}:null,gain:sc(ow)+sc(f.post)}:null}};}
    /* the move before it, where the list holds it too (k054: 9...Bxd1 and 10.Bxd8, a queen each) */
    {const b=rec.positions.find(x=>x.k===p.k&&x!==p&&(M==='w'?x.no===p.no-1&&x.fen.split(' ')[1]==='b':x.no===p.no&&x.fen.split(' ')[1]==='w'));if(b){const p0=E.fromFEN(b.fen),m0=E.findMoveBySAN(p0,b.mv);if(m0&&E.toFEN(E.makeMove(p0,m0)).split(' ')[0]===p.fen.split(' ')[0])prev={...(prev||{}),move:m0,pos:p0};}}
    const base={id:p.k,f:p.f,want:p.want||null,i:(p.no-1)*2+(M==='w'?0:1),mv:p.no+(M==='w'?'.':'...')+san,label:p.label,slip:/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(p.label),coach:'',pos,move:mv,post,san,eng,a,ev2:e2,rep,ev0:Math.max(-99,Math.min(99,e0/100)),ev1:Math.max(-99,Math.min(99,e1/100)),own:f.own||null,last:true};
    for(const voice of (opts.voices||['mine','theirs',null])){const ctx={pos,ply:{move:mv,san},prev,next:rep?{bestMove:rep}:null,nextPly:null,nextPos:post,moveNo:p.no,label:p.label,userColor:voice==='mine'?M:voice==='theirs'?O:null,maxw:150};
      let t=null;try{t=E.reviewText(a,ctx);}catch(x){t={line:'THREW '+x.message,more:''};}rows.push({...base,uc:p.uc,voice,line:t?(t.line||''):'',more:t?(t.more||''):'',rung:t?(t.rung||''):'',ask:(x)=>{const y=E.reviewText(a,{...ctx,...x})||{};return {line:y.line||'',more:y.more||'',rung:y.rung||'',pending:!!y.pending};}});}}
  return {rows,none,all:rec.positions.length,engine:rec.engine};}
/* RV58: a good move's claims. THIS FILE'S OWN READING OF A BOARD, none of the app's: hits - does the piece on r,c attack tr,tc; passed - no pawn of theirs ahead of it on its file or
   a neighbour; swap - what the side to move nets by taking on a square and taking again, each side free to stop. Returns [{k:the cause, q:what was read}]; `met` (an object) counts the
   claims judged, so a caller can hold that none was judged over nothing. */
function hits(b,r,c,tr,tc){const p=b[r][c];if(!p||(r===tr&&c===tc))return false;const dr=tr-r,dc=tc-c,ar=Math.abs(dr),ac=Math.abs(dc);
  if(p.t==='n')return ar*ac===2;if(p.t==='k')return Math.max(ar,ac)===1;if(p.t==='p')return ac===1&&dr===(p.c==='w'?-1:1);
  const di=ar===ac,st=!dr||!dc;if(p.t==='b'?!di:p.t==='r'?!st:!(di||st))return false;const sr=Math.sign(dr),sc=Math.sign(dc);for(let y=r+sr,x=c+sc;y!==tr||x!==tc;y+=sr,x+=sc)if(b[y][x])return false;return true;}
const hitBy=(b,side,r,c)=>{let n=0;for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(b[y][x]&&b[y][x].c===side&&hits(b,y,x,r,c))n++;return n;};
const passed=(b,r0,c0,me)=>{for(let c=Math.max(0,c0-1);c<=Math.min(7,c0+1);c++)for(let r=r0+(me==='w'?-1:1);r>=0&&r<8;r+=me==='w'?-1:1)if(b[r][c]&&b[r][c].t==='p'&&b[r][c].c!==me)return false;return true;};
function swap(E,g,r,c){const t=g.board[r][c];if(!t)return 0;const caps=E.getLegal(g).filter(m=>m.tr===r&&m.tc===c);if(!caps.length)return 0;const w=(m)=>V[g.board[m.fr][m.fc].t]||100;let m=caps[0];for(const x of caps)if(w(x)<w(m))m=x;
  return Math.max(0,(V[t.t]||0)-swap(E,E.makeMove(g,m),r,c));}
const NW={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8},PT={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q'};
const mates=(E,g)=>E.getLegal(g).some(m=>E.getStatus(E.makeMove(g,m))==='checkmate');   // the side to move at g has a mate in one
function goodClaims(E,row,met){const out=[],l=row.line||'',M=row.pos.turn,Ot=M==='w'?'b':'w',m=row.move,b0=row.pos.board,b1=row.post.board,pc=b0[m.fr][m.fc];const n=(k)=>{if(met)met[k]=(met[k]||0)+1;},bad=(k,q)=>out.push({k,q});let q;
  const over=E.getStatus(row.post)==='checkmate'||/^(?:Checkmate|Stalemate)\b/.test(l),raw=row.eng&&row.eng.raw,pre=raw&&raw.pre,post=raw&&raw.post,plain=/^(?:Best|Excellent|Good)$/.test(row.label);
  const mN=post&&post.mate!=null&&post.mate<0?-post.mate:0;   // post is the other side's frame: below 0 the mover mates
  if(raw&&!over&&row.label!=='Book'){
    if(mN>=1&&mN<=5){n('mate-next');if(!/\bmates?\b/i.test(l))bad('mate-next-unsaid','the engine mates in '+mN);}
    if((pre&&pre.mate===1)||(pre&&pre.mate===2&&mN!==1)){n('quicker-mate');if(!/\bwas mate (?:at once|in two)\b/.test(l))bad('quicker-mate-unsaid','the mover had mate in '+pre.mate);}}
  if((q=/\bmate comes (?:next move|within (\w+) moves)\b/i.exec(l))){n('mate-said');if(raw&&(q[1]?NW[q[1]]:1)!==mN)bad('mate-next-not-engine',q[0]+', the engine '+(mN||'no mate'));}
  if((q=/(\S+?)(?: with check)? was mate (at once|in two)\b/.exec(l))){n('quicker-said');const san=q[1].replace(/^\d+\.+|^\.\.\./,'');const x=E.getLegal(row.pos).find(z=>E.toSAN(row.pos,z,E.applyMove(b0,z)).replace(/[+#]$/,'')===san);
    const g=x&&E.makeMove(row.pos,x);const ok=!!g&&(q[2]==='at once'?E.getStatus(g)==='checkmate':(()=>{const rs=E.getLegal(g);return rs.length>0&&rs.every(z=>mates(E,E.makeMove(g,z)));})());if(!ok)bad('quicker-mate-not-mate',q[0]);}
  {let k=null;for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b1[r][c]&&b1[r][c].t==='k'&&b1[r][c].c===Ot)k=[r,c];const two=!!k&&hitBy(b1,M,k[0],k[1])>=2,says=/\bis double check\b/.test(l);if(two||says)n('double-check');
   if(says!==two&&(says||(plain&&!over&&!/ was mate /.test(l))))bad('double-check',two?'two pieces give check and it is not said':'fewer than two pieces give check');}
  if(/\bmakes a passed pawn\b/.test(l)){n('passed-made');if(pc.t!=='p'||passed(b0,m.fr,m.fc,M)||!passed(b1,m.tr,m.tc,M))bad('passed-made','passed before: '+(pc.t==='p'&&passed(b0,m.fr,m.fc,M)));}
  if((q=/\bthe passed pawn is (\w+) steps? from a queen\b/i.exec(l))){n('passed-steps');const left=M==='w'?m.tr:7-m.tr;if(pc.t!=='p'||m.promo||!passed(b0,m.fr,m.fc,M)||!passed(b1,m.tr,m.tc,M)||NW[q[1]]!==left)bad('passed-steps',q[0]+', counted '+left);}
  if((q=/\bputs a rook on the open ([a-h])-file\b/.exec(l))){n('open-file');const c='abcdefgh'.indexOf(q[1]);if(pc.t!=='r'||m.tc!==c||m.fc===c||b1.some(r=>r[c]&&r[c].t==='p'))bad('open-file',q[0]);else if(openFiles(b1)>4)bad('open-file',q[0]+': '+openFiles(b1)+' files are open');}
  for(const x of l.matchAll(/\b(backs up|saves) (?:(?:your|their|the|White’s|Black’s) )?(pawn|knight|bishop|rook|queen) on ([a-h][1-8])\b/g)){n(x[1]);const r=8-(+x[3][1]),c='abcdefgh'.indexOf(x[3][0]),p=b1[r][c];
    if(!p||p.c!==M||p.t!==PT[x[2]])bad(x[1]==='saves'?'saves':'backs-up',x[0]+': no such piece there');
    else if(x[1]==='backs up'?hitBy(b1,M,r,c)<=hitBy(b0,M,r,c):swap(E,row.post,r,c)>=swap(E,{...row.pos,turn:Ot,ep:null},r,c))bad(x[1]==='saves'?'saves':'backs-up',x[0]);}
  {const cl=l.split(/\. |, and |, but /).map(x=>x.replace(/^It /,'').replace(/^it /,'').replace(/\.$/,'').trim()).filter(Boolean),tw=cl.find((x,i)=>cl.indexOf(x)!==i);n('sentence');if(tw)bad('clause-twice',tw);}
  if(!over){const w=/^(?:(?:White|Black|Your opponent)’s |The |An? )?(best|excellent|good) move\b(?! by far)/i.exec(l),want={Best:'best',Excellent:'excellent',Good:'good'}[row.label]||'';if(want)n('opening-word');if((w?w[1].toLowerCase():'')!==want)bad('opening-word',(w?w[1]:'no grade word')+' under '+row.label);}
  /* RV82 (the second audit's B1-10): 'the only good move' only where every other one lets the win, the lead or the draw go (the second choice a pawn or more behind and under it); 'the best move by far' only
     two pawns or more ahead of a second choice that does as well; else 'a great move'. RV74 asked it of a second choice at three pawns only. */
  if(row.label==='Great'&&!over&&typeof row.ev2==='number'){n('great-second');const s2=(M==='w'?1:-1)*row.ev2/100,s1=(M==='w'?1:-1)*(typeof row.ev1==='number'?row.ev1:row.a.evalAfter),only=s1-s2>=1&&(s1>=1.5?s2<1.5:s1>-1.5&&s2<=-1.5),far=!only&&s1-s2>=2;
    const says=/\bonly good move\b/.test(l)?'only':/\bbest move by far\b/.test(l)?'far':/\bgreat move\b/i.test(l)?'great':'';if(says!==(only?'only':far?'far':'great'))bad('great-opening','it says "'+says+'": the move leaves '+s1+', the second choice '+s2);}
  return out;}
/* RV81 (batch 18, B4; the second app audit's B1-01, B1-02, B1-05, B1-09 and B1-13): WHAT A SLIP'S SENTENCE SAYS OF THE BETTER MOVE, OF THE BEST REPLY AND OF THE STANDING, clause by clause, in any of the three
   voices (his move, his opponent's, nobody's). THIS FILE'S OWN COUNT of an engine line: plays() plays it out, tally() lists what each side took with like for like crossed out (a bishop and a knight are
   alike), and a line is counted twice - to where it settles (two quiet moves in a row) and to its end, a last capture that can be taken back left out - and what is said to be won must be what one of the
   two counts shows, with a pawn or more left by BOTH. A clause this file cannot read is a cause of its own (unread): a new wording is taught here by hand, never let through. */
const OP=(s)=>s==='w'?'b':'w',SQ=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])],takes=(g,m)=>m.epCap?'p':(g.board[m.tr][m.tc]?g.board[m.tr][m.tc].t:null);
function plays(E,g,ucis){const w=[];let cur=g;for(const u of ucis||[]){const m=E.uciToMove(cur,u);if(!m)break;const x=takes(cur,m),nx=E.makeMove(cur,m);w.push({m,side:cur.turn,x,promo:m.promo?String(m.promo).toLowerCase():null,quiet:!x&&!m.promo&&!E.isInCheck(nx.board,nx.turn),g:nx});cur=nx;}return w;}
function tally(w,n,me,gave0){const got=[],gave=(gave0||[]).slice();let up=0;for(const p of w.slice(0,n)){if(p.x)(p.side===me?got:gave).push(p.x);if(p.promo)up+=(p.side===me?1:-1)*(V[p.promo]-1);}const both=got.includes('n')&&got.includes('b');   // RV82: a knight and a bishop taken
  for(const like of [(a,b)=>a===b,(a,b)=>'bn'.includes(a)&&'bn'.includes(b)])for(let i=got.length-1;i>=0;i--){const j=gave.findIndex(t=>like(t,got[i]));if(j>=0){gave.splice(j,1);got.splice(i,1);}}
  const v=(ts)=>ts.reduce((a,t)=>a+V[t],0);return {got:got.sort().join(''),gave:gave.sort().join(''),net:v(got)-v(gave)+up,promo:!!up,both};}
function settles(w,lead){let last=(lead||0)-1;for(let k=0;k<w.length;k++){if(!w[k].quiet)last=k;else if(k-last>=2)return k+1;}return w.length;}
function whole(E,w){const z=w[w.length-1];return z&&z.x&&swap(E,z.g,z.m.tr,z.m.tc)>0?w.length-1:w.length;}
function lineWins(E,g,ucis,lead,gave0){const w=plays(E,g,ucis),a=tally(w,settles(w,lead),g.turn,gave0),b=tally(w,whole(E,w),g.turn,gave0);return {w,a,b,net:Math.min(a.net,b.net)};}
// 'their knight', 'two pawns', 'a knight and a pawn', 'a rook for a knight' -> the pieces won and given; null for 'material'
const bagOf=(t)=>{const o=[];for(const x of String(t).split(/, | and /)){const m=/^(?:(?:your|their|White’s|Black’s)|(an?|two|three)) (pawn|knight|bishop|rook|queen)s?$/.exec(x.trim());if(!m)return null;for(let i=0;i<({two:2,three:3}[m[1]]||1);i++)o.push(PT[m[2]]);}return o.sort().join('');};
// loose: the older engine-line form ('White wins material: 24.Qxb7 ...') may stay vague where the whole line wins far more than the moves it quotes; the audit's B1-02 asks every other claim for the piece
function wonAs(t,W,loose){if(!(W.net>=1))return 'both counts of the line do not leave a pawn (settled '+W.a.net+', whole '+W.b.net+')';if(t==='material')return loose||W.a.promo||W.b.promo||W.a.got.length>2||W.a.gave.length>2?'':'says material where the count can name it: '+(W.a.got||'-')+' for '+(W.a.gave||'-');
  /* RV82, the second reader: a pawn won is 'a pawn' and not 'your pawn' (which pawn, nobody asks); and of a knight and a bishop taken for a bishop, 'a piece' is won: which of the two cannot be said */
  if(new RegExp('^'+PO+' pawn$').test(t))return 'a pawn won is called "'+t+'"';if(t==='a piece')return [W.a,W.b].some(c=>c.both&&/^[nb]$/.test(c.got)&&!c.gave)?'':'says a piece where it can be named: '+(W.a.got||'-')+' for '+(W.a.gave||'-');
  const [x,y]=String(t).split(' for '),got=bagOf(x),gave=y?bagOf(y):'';if(got===null||gave===null)return 'cannot read "'+t+'"';if(/^[nb]$/.test(got)&&!gave&&W.a.both&&W.b.both)return 'a knight and a bishop are taken for one of theirs, and it names one of the two';
  const q=(c)=>(c.got===got&&c.gave===gave)||(got==='q'&&!gave&&!c.gave&&/^p{0,2}q$/.test(c.got));return q(W.a)||q(W.b)?'':'counted '+(W.a.got||'-')+' for '+(W.a.gave||'-')+' where it settles, '+(W.b.got||'-')+' for '+(W.b.gave||'-')+' at its end';}
// RV82, the second reader: how many files hold no pawn; and whether the man the moved piece now pins along (dr,dc) was pinned to the same man before the move, by any of the mover's
const openFiles=(b)=>[0,1,2,3,4,5,6,7].filter(c=>!b.some(r=>r[c]&&r[c].t==='p')).length;
function pinnedBefore(b0,b1,M,m,dr,dc){const two=[];for(let r=m.tr+dr,c=m.tc+dc;r>=0&&r<8&&c>=0&&c<8&&two.length<2;r+=dr,c+=dc)if(b1[r][c])two.push([r,c]);const [A,B]=two;const same=(p)=>b0[p[0]][p[1]]&&b0[p[0]][p[1]].t===b1[p[0]][p[1]].t&&b0[p[0]][p[1]].c!==M;if(!same(A)||!same(B))return false;
  for(let r=A[0]+dr,c=A[1]+dc;r!==B[0]||c!==B[1];r+=dr,c+=dc)if(b0[r][c])return false;for(let r=A[0]-dr,c=A[1]-dc;r>=0&&r<8&&c>=0&&c<8;r-=dr,c-=dc){const t=b0[r][c];if(t)return t.c===M&&(t.t==='q'||t.t===(dr&&dc?'b':'r'));}return false;}
const RAY={b:[[1,1],[1,-1],[-1,1],[-1,-1]],r:[[1,0],[-1,0],[0,1],[0,-1]]};RAY.q=RAY.b.concat(RAY.r);
const PN='(pawn|knight|bishop|rook|queen)',PO='(?:your|their|White’s|Black’s)';
/* one clause about one move ('takes their knight', 'attacks Black’s queen on c6'), without its 'it': g0 the position before the move m, g1 the one after, W its line counted (lineWins, or null), ans the engine's answer.
   '' when the board bears it out, else what is wrong with it. */
function moveSays(E,cl,g0,m,g1,W,ans){const M=g0.turn,O=OP(M),b0=g0.board,b1=g1.board,pc=b0[m.fr][m.fc],x=takes(g0,m);let q;const back=!!(ans&&ans.tr===m.tr&&ans.tc===m.tc),free={...g1,turn:M,ep:null};
  if((q=new RegExp('^takes '+PO+' '+PN+'( in return)?( and (?:you take|they take|White takes|Black takes|(?:you|they|White|Black) can take) back)?(?: and makes a new (queen|rook|bishop|knight))?$').exec(cl)))return x!==PT[q[1]]?('it takes '+(x||'nothing')):(q[3]&&/ can take /.test(q[3]))?(swap(E,g1,m.tr,m.tc)>=1?'':'taking back wins nothing'):(q[3]&&!back)?'the answer does not take back':(!q[3]&&!q[4]&&back&&!q[2])?'the answer takes back and that is not said':((q[4]?PT[q[4]]:null)!==(m.promo?String(m.promo).toLowerCase():null))?'the promotion is not the one said':'';
  if((q=/^takes back on ([a-h][1-8])$/.exec(cl)))return x&&E.rc2sq(m.tr,m.tc)===q[1]?'':'it takes nothing there';
  if((q=/^wins (.+)$/.exec(cl)))return W?wonAs(q[1],W):'no engine line to count';
  if((q=new RegExp('^attacks '+PO+' '+PN+' on ([a-h][1-8])$').exec(cl))){const [r,c]=SQ(q[2]),t=b1[r][c];return !t||t.c!==O||t.t!==PT[q[1]]?'no such piece there':!hits(b1,m.tr,m.tc,r,c)?'the moved piece does not attack it':swap(E,free,r,c)>=1?'':'taking it wins nothing';}
  if((q=new RegExp('^pins '+PO+' '+PN+' to the (king|queen|rook|bishop|knight)$').exec(cl))){const p=b1[m.tr][m.tc],Y=q[2]==='king'?'k':PT[q[2]];for(const [dr,dc] of (RAY[p.t]||[])){const seen=[];for(let r=m.tr+dr,c=m.tc+dc;r>=0&&r<8&&c>=0&&c<8&&seen.length<2;r+=dr,c+=dc){const t=b1[r][c];if(!t)continue;if(t.c===M)break;seen.push(t.t);}
      if(seen[0]===PT[q[1]]&&seen[1]===Y)return pinnedBefore(b0,b1,M,m,dr,dc)?'it was pinned so before the move':'';}return 'no such pin on a line from the moved piece';}
  if((q=/^brings a (knight|bishop) out$/.exec(cl)))return pc.t===PT[q[1]]&&m.fr===(M==='w'?7:0)?'':'not a '+q[1]+' leaving its first row';
  if(cl==='puts a pawn in the center')return pc.t==='p'&&(m.tr===3||m.tr===4)&&(m.tc===3||m.tc===4)?'':'not a pawn move to a middle square';
  if(cl==='castles the king to safety')return m.castle?'':'not castling';
  if((q=/^puts a rook on the open ([a-h])-file$/.exec(cl)))return pc.t==='r'&&'abcdefgh'[m.tc]===q[1]&&m.fc!==m.tc&&!b1.some(r=>r[m.tc]&&r[m.tc].t==='p')?(openFiles(b1)>4?openFiles(b1)+' files are open: no reason':''):'not a rook reaching a file with no pawns';
  if((q=new RegExp('^attacks '+PO+' (king|queen|rook|bishop|knight|pawn) on ([a-h][1-8]) and (queen|rook|bishop|knight|pawn) on ([a-h][1-8]) at once$').exec(cl))){for(const [w,sq] of [[q[1],q[2]],[q[3],q[4]]]){const [r,c]=SQ(sq),t=b1[r][c];if(!t||t.c!==O||t.t!==(w==='king'?'k':PT[w]))return 'no '+w+' on '+sq;if(!hits(b1,m.tr,m.tc,r,c))return 'the moved piece does not attack '+sq;}return '';}
  if(/^(?:makes|pushes) a passed pawn$/.test(cl))return pc.t==='p'&&passed(b1,m.tr,m.tc,M)&&(cl[0]==='p')===passed(b0,m.fr,m.fc,M)?'':'the pawn is not passed so';
  if((q=/^makes a new (queen|rook|bishop|knight)$/.exec(cl)))return m.promo&&String(m.promo).toLowerCase()===PT[q[1]]?'':'no such promotion';
  if((q=new RegExp('^moves '+PO+' '+PN+' out of danger$').exec(cl)))return pc.t!==PT[q[1]]?'another piece moved':swap(E,{...g0,turn:O,ep:null},m.fr,m.fc)>=1&&swap(E,g1,m.tr,m.tc)<1?'':'it was in no danger, or still is';
  if((q=new RegExp('^(?:backs up|saves) '+PO+' '+PN+' on ([a-h][1-8])$').exec(cl))){const [r,c]=SQ(q[2]),t=b1[r][c];return !t||t.c!==M||t.t!==PT[q[1]]?'no such piece there':swap(E,{...g0,turn:O,ep:null},r,c)>=1&&swap(E,g1,r,c)<1?(/^backs up /.test(cl)&&!hits(b1,m.tr,m.tc,r,c)?'another man guards it, not the one that moved':''):'it was in no danger, or still is';}
  if((q=new RegExp('^lets '+PO+' '+PN+' guard '+PO+' '+PN+' on ([a-h][1-8])$').exec(cl))){const [r,c]=SQ(q[3]),t=b1[r][c];if(!t||t.c!==M||t.t!==PT[q[2]])return 'no such piece there';if(!(swap(E,{...g0,turn:O,ep:null},r,c)>=1&&swap(E,g1,r,c)<1))return 'it was in no danger, or still is';
    for(let y=0;y<8;y++)for(let x=0;x<8;x++){const p=b1[y][x];if(p&&p.c===M&&p.t===PT[q[1]]&&(y!==m.tr||x!==m.tc)&&hits(b1,y,x,r,c)&&!(b0[y][x]&&b0[y][x].c===M&&hits(b0,y,x,r,c)))return '';}return 'no '+q[1]+' guards it that did not before';}
  return null;}
/* what a slip's sentence says of the standing: `up` the recorded score for the mover before and after the move, in pawns */
const STEP=(v)=>v>=3?'winning':v>=1.5?'clearly better':v>=0.5?'a little better':'even';
function standSays(t,row,M,post,ucis,E){const s=M==='w'?1:-1,b=s*row.ev0,a=s*row.ev1,you=row.voice==='mine'?M:row.voice==='theirs'?OP(M):null;let q;const side=(w)=>w==='you'||w==='your'?you:w==='they'?(you&&OP(you)):w==='White'?'w':w==='Black'?'b':null,of=(sd)=>sd===M?a:-a;
  if(t==='the game is about even')return Math.abs(a)<0.5?'':'the score is '+a;if(t==='your lead is gone')return you===M&&b>=1.5&&Math.abs(a)<0.5?'':'from '+b+' to '+a;
  if((q=/^(you|they) are only a little better now$/.exec(t)))return side(q[1])===M&&b>=1.5&&a>=0.5&&a<1.5?'':'from '+b+' to '+a;
  if((q=/^(you|they|White|Black) (?:are|is) losing$/.exec(t)))return of(side(q[1]))<=-3?'':'the score is '+a;
  if((q=/^(you|they|White|Black) (?:are|is) (still )?(winning|clearly better|a little better)$/.exec(t)))return STEP(of(side(q[1])))===q[3]&&(!q[2]||side(q[1])===M)?'':'the score is '+a+' for the mover';
  if((q=/^(you|they|White|Black) (?:end|ends) up (.+) down$/.exec(t))){const w=plays(E,post,ucis),g=w.length?w[whole(E,w)-1].g:post,n={};for(const r of g.board)for(const p of r)if(p&&p.t!=='k')n[p.t]=(n[p.t]||0)+(p.c===M?1:-1);const mm=(n.b||0)*(n.n||0)<0;while((n.b||0)*(n.n||0)<0){const k=Math.sign(n.b);n.b-=k;n.n+=k;}
    const down=Object.keys(n).flatMap(k=>n[k]<0?Array(-n[k]).fill(k):[]),up=Object.keys(n).some(k=>n[k]>0);const want=bagOf(q[2].replace(/\ba piece\b/,'a knight').replace(/\btwo pieces\b/,'two knights'));const norm=(x)=>String(x||'').replace(/b/g,'n').split('').sort().join('');
    return side(q[1])===M&&!up&&norm(down.join(''))===norm(want)?'':'at the end of the line the mover is down '+(down.join('')||'nothing')+(up?' and up something':'')+(mm?' (a bishop for a knight)':'');}
  return null;}
// 'your rooks on a1 and h1' said out in full, so one reading serves both forms (RV82)
const unpair=(s)=>String(s||'').replace(/\b(your|their|White’s|Black’s) (queen|rook|bishop|knight|pawn)s on ([a-h][1-8]) and ([a-h][1-8])\b/g,'$1 $2 on $3 and $2 on $4');
function slipClaims(E,row0,met){const row={...row0,line:unpair(row0.line),more:unpair(row0.more)},out=[],M=row.pos.turn,O=OP(M),raw=row.eng&&row.eng.raw,txt=((row.line||'')+' '+(row.more||'')).trim(),line=noMissed(row.line||'');const n=(k)=>{if(met)met[k]=(met[k]||0)+1;},bad=(k,q)=>out.push({k,q});if(!raw)return out;
  const MV='((?:\\d+\\.+|\\.\\.\\.)[^\\s,:]+?)',san=(t)=>String(t).replace(/^\d+\.+|^\.\.\./,''),sayOf=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m)).replace(/[+#]$/,'');const R=(x)=>new RegExp(x);let q;
  const best=row.a.bestMove||null,g1=best?E.makeMove(row.pos,best):null,ownLine=!!(best&&raw.pre&&raw.pre.pv&&raw.pre.pv[0]===uciOf(E,best)&&raw.pre.mate==null),WB=ownLine?lineWins(E,row.pos,raw.pre.pv,1):null;
  const rep=row.rep||(raw.post&&raw.post.pv&&raw.post.pv[0]?E.uciToMove(row.post,raw.post.pv[0]):null) /* the last move there is: no reply was played, and the sentence names the first move of the engine's line */,g3=rep?E.makeMove(row.post,rep):null,repLine=!!(rep&&raw.post&&raw.post.pv&&raw.post.pv[0]===uciOf(E,rep)),ans=g3?(repLine&&raw.post.pv[1]?E.uciToMove(g3,raw.post.pv[1]):raw.back&&raw.back.pv&&raw.back.pv[0]?E.uciToMove(g3,raw.back.pv[0]):null):null;
  const c0=takes(row.pos,row.move);
  const say=(k,cl,g,m,ga,W,an)=>{n(k);const w=moveSays(E,cl,g,m,ga,W,an);if(w===null)bad('unread',k+': "'+cl+'"');else if(w)bad(k,'"'+cl+'": '+w);};
  // the move that was missed, and the better move
  if((q=R('\\bmissed '+MV+'(?: with check)?(?:, which wins ([^.]+?)|: it ([^.]+)|, an? (\\w+) fork of ([^.]+?)|, which kept (?:you|them|White|Black) (winning|clearly better))?(?:, and let the (win|lead) go)?\\.(?= |$)').exec(txt))){
    const s=M==='w'?1:-1,b=s*row.ev0,a=s*row.ev1;n('missed');if(!best||san(q[1])!==sayOf(row.pos,best))bad('missed','names '+q[1]+', not the better move');
    else{if(q[2])say('missed-wins','wins '+q[2],row.pos,best,g1,WB);if(q[3])say('missed-it',q[3],row.pos,best,g1,WB);
      if(q[4]){n('missed-fork');const p=row.pos.board[best.fr][best.fc];const tg=[];const two=new RegExp('^'+PO+' two '+PN+'s$').exec(q[5]);if(two){for(let r=0;r<8;r++)for(let c=0;c<8;c++){const t=g1.board[r][c];if(t&&t.c===O&&t.t===PT[two[1]]&&hits(g1.board,best.tr,best.tc,r,c))tg.push([r,c]);}}
        else for(const x of q[5].matchAll(/(king|queen|rook|bishop|knight|pawn) on ([a-h][1-8])/g)){const [r,c]=SQ(x[2]),t=g1.board[r][c];if(t&&t.c===O&&t.t===(x[1]==='king'?'k':PT[x[1]])&&hits(g1.board,best.tr,best.tc,r,c))tg.push([r,c]);}
        if(!p||p.t!==PT[q[4]])bad('missed-fork','the better move is not made by a '+q[4]);else if(tg.length<2)bad('missed-fork','"'+q[5]+'": the moved piece attacks '+tg.length+' of them');else if(!WB||WB.net<1)bad('missed-fork','the fork wins nothing along the engine\'s line');}
      if(q[6]){n('missed-kept');if((q[6]==='winning')!==(b>=3)||b<1.5)bad('missed-kept','the score before was '+b);}
      if(q[7]){n('let-go');if(!(a<0.5&&(q[7]==='win'?b>=3:b>=1.5&&b<3)))bad('let-go','from '+b+' to '+a);}}}
  // the other way to take the man that the move itself took (the second reader's finding 10: 'which wins their rook' was said of the rook he had just taken)
  if((q=R('\\bmissed '+MV+'(?: with check)?, taking '+PO+' '+PN+' with the (other )?(king|queen|rook|bishop|knight|pawn)(?:, and let the (?:win|lead) go)?\\.(?= |$)').exec(row.line||''))){n('missed-other-hand');const t=best&&takes(row.pos,best),p=best&&row.pos.board[best.fr][best.fc],p0=row.pos.board[row.move.fr][row.move.fc];
    if(!best||san(q[1])!==sayOf(row.pos,best))bad('missed-other-hand','names '+q[1]+', not the better move');else if(t!==PT[q[2]]||!p||p.t!==(q[4]==='king'?'k':PT[q[4]]))bad('missed-other-hand','it is a '+(p&&p.t)+' that takes '+(t||'nothing'));
    else if(best.tr!==row.move.tr||best.tc!==row.move.tc||c0!==t)bad('missed-other-hand','the move played did not take that man');else if(!!q[3]!==(p0.t===p.t))bad('missed-other-hand','"other" of a '+p.t+' beside a '+p0.t);}
  // a Miss that names what the missed move threatened (the second reader's finding 7): the threat recorded after the slip before, where its reply is this better move
  if((q=R('\\bmissed '+MV+'(?: with check)?, threatening (?:(mate)\\b(?: in \\w+)?|(a forced mate)|'+MV+'(?![\\w=+#-])(?: with check)?(?:, which ((?:wins|takes|attacks) (?:[^.,]|\\.(?=\\S))+))?)').exec(row.line||''))){n('missed-threat');const w=row.was,gN=best?{...g1,turn:M,ep:null}:null;
    if(!best||san(q[1])!==sayOf(row.pos,best))bad('missed-threat','names '+q[1]+', not the better move');else if(!w||w.rep!==uciOf(E,best))bad('missed-threat','the slip before was not answered with it');
    else if(q[2]||q[3]){if(!(w.thr.mate>0))bad('missed-threat','the threat is no mate');}else if(w.thr.mate>0)bad('missed-threat','the threat is mate in '+w.thr.mate+' and is not said');else if(/^attacks /.test(q[5]||'')){const tm=E.uciToMove(gN,w.thr.pv[0]);say('missed-threat',q[5],gN,tm,E.makeMove(gN,tm),null,null);}else{const z=threatSays(E,gN,w.thr.pv,M,q[4],q[5]);if(z)bad('missed-threat',z);}}
  {const cl=[];for(const x of txt.matchAll(new RegExp(MV+'(?: with check)? was better: it ([^.]+)\\.','g')))cl.push([x[1],x[2]]);for(const x of txt.matchAll(new RegExp('Better for them was '+MV+'(?: with check)?: it ([^.]+)\\.','g')))cl.push([x[1],x[2]]);
   if((/ was better\.(?: |$)/.test(line)||/Better for them was [^:]+$/.test(line))&&(q=/^It ([^.]+)\./.exec(row.more||'')))cl.push([null,q[1]]);
   for(const [mv,c] of cl){if(mv&&(!best||san(mv)!==sayOf(row.pos,best))){n('better');bad('better','names '+mv+', not the better move');continue;}if(best)say('better',c,row.pos,best,g1,WB);}}
  if(/ was the steadier move/.test(txt)){n('steadier');if((WB&&WB.net>=1)||(M==='w'?1:-1)*(row.ev0-row.ev1)>=1.5)bad('steadier','the better move wins '+(WB?WB.net:'?')+' and the slip cost '+((M==='w'?1:-1)*(row.ev0-row.ev1)).toFixed(2));}
  // the best reply, what it does, and the standing after it
  if((q=R('best reply is (?:the \\w+ move )?'+MV+'(?: with check)?(?:: it ([^.,]+)|, (a trade of \\w+s))?(?:, and ([^.]+))?\\.(?= |$)').exec(txt))){n('reply');if(!rep||san(q[1])!==sayOf(row.post,rep))bad('reply','names '+q[1]+', not the reply');
    else{if(q[2]){const c=q[2],bk=/^takes back on /.test(c);if(/ in return$/.test(c)&&c0!==takes(row.post,rep))bad('reply-it','"'+c+'": the slip took '+(c0||'nothing'));if(bk&&!c0)bad('reply-it','"'+c+'": the slip took nothing');say('reply-it',c,row.post,rep,g3,null,ans);}
      if(q[3]){n('reply-trade');const x=takes(row.post,rep),by=row.post.board[rep.fr][rep.fc];if(!x||!by||by.t!==x||PT[/trade of (\w+)s/.exec(q[3])[1]]!==x||!ans||ans.tr!==rep.tr||ans.tc!==rep.tc)bad('reply-trade',q[3]+': the reply takes '+(x||'nothing')+' with '+(by?by.t:'?')+' and the answer '+(ans?'is '+sayOf(g3,ans):'is not known'));}
      if(q[4]){n('standing');const w=standSays(q[4],row,M,row.post,repLine?raw.post.pv:[],E);if(w===null)bad('unread','standing: "'+q[4]+'"');else if(w)bad('standing','"'+q[4]+'": '+w);}}}
  // RV82: the reply attacks one man, which can be won; what a small slip attacks; two captures of the same kind set side by side; a man that two now aim at
  if((q=R('(?:could play|plays?) (?:the \\w+ move )?'+MV+'(?: with check)?(?:,|, taking '+PO+' '+PN+' and) attacking (?:('+PO+' '+PN+')|the other) on ([a-h][1-8])\\.(?= |$)').exec(line))){n('reply-attacks');const x=rep?takes(row.post,rep):null;if(!rep||san(q[1])!==sayOf(row.post,rep))bad('reply','names '+q[1]+', not the reply');else{if((q[2]?PT[q[2]]:null)!==(x&&V[x]>=3?x:null))bad('reply-attacks','it takes '+(x||'nothing'));say('reply-attacks','attacks '+(q[3]||('your '+q[2]))+' on '+q[5],row.post,rep,g3,null,ans);}}
  if((q=R('(?:could play|plays?) (?:the \\w+ move )?'+MV+'(?: with check)?, taking '+PO+' '+PN+' and (?:threatening|attacking) ').exec(line))){n('reply-takes');const x=rep?takes(row.post,rep):null;if(!rep||san(q[1])!==sayOf(row.post,rep)||x!==PT[q[2]])bad('reply-takes','the reply takes '+(x||'nothing'));}
  if((q=R('\\. It (attacks '+PO+' '+PN+' on [a-h][1-8])\\. (?:Your|White’s|Black’s) best reply is ').exec(line)))say('slip-attacks',q[1],row.pos,row.move,row.post,null,rep);
  if((q=R('(?:^|\\. )Taking (the other|'+PO+') '+PN+'(?: with the (?:other )?(pawn|knight|bishop|rook|queen|king)|, not the (pawn|knight|bishop|rook|queen),)? was better: '+MV+'(?: with check)?\\.(?= |$)').exec(line))){n('two-of-a-kind');const x=best?takes(row.pos,best):null,by=best&&row.pos.board[best.fr][best.fc],same=!!best&&best.tr===row.move.tr&&best.tc===row.move.tc;
    if(!best||san(q[5])!==sayOf(row.pos,best))bad('two-of-a-kind','names '+q[5]+', not the better move');else if(x!==PT[q[2]]||!c0||(q[4]?same||c0!==PT[q[4]]:!same&&c0!==x))bad('two-of-a-kind','the move took '+(c0||'nothing')+', the better one '+(x||'nothing'));else if(!q[4]&&(q[1]==='the other')===same||(q[3]&&by.t!==(q[3]==='king'?'k':PT[q[3]])))bad('two-of-a-kind',same?'the same man is taken':'another man is taken');}
  if((q=R('was better: '+MV+'(?: with check)?\\. Now '+MV+'(?: with check)? (?:takes '+PO+' '+PN+'|trades '+PN+'s)\\.(?= |$)').exec(line))){n('what-the-wrong-hand-cost');const x=rep?takes(row.post,rep):null,nx=x?V[x]-swap(E,g3,rep.tr,rep.tc):0;if(!rep||san(q[2])!==sayOf(row.post,rep)||x!==PT[q[3]||q[4]])bad('what-the-wrong-hand-cost','"'+q[2]+'": the reply is '+(rep?sayOf(row.post,rep)+', taking '+(x||'nothing'):'none'));else if(q[3]?nx<1:(nx!==0||row.post.board[rep.fr][rep.fc].t!==x))bad('what-the-wrong-hand-cost','"'+(q[3]?'takes':'trades')+'": counted '+nx+' there');}
  if((q=R('(?:could play|plays?) (?:the \\w+ move )?'+MV+'(?: with check)?: (?:two (\\w+?)s|an? (\\w+) and an? (\\w+)) now aim at '+PO+' '+PN+' on ([a-h][1-8])(?:, and (nothing|only (?:an? (\\w+)|(?:your|their|White’s|Black’s) king)) guards it)?\\.(?= |$)').exec(line))){n('aim-at');const [r,c]=SQ(q[6]),t=g3&&g3.board[r][c],men=(sd)=>{const o=[];for(let y=0;y<8;y++)for(let x=0;x<8;x++){const p=g3.board[y][x];if(p&&p.c===sd&&(y!==r||x!==c)&&hits(g3.board,y,x,r,c))o.push(p.t);}return o;};
    if(!rep||san(q[1])!==sayOf(row.post,rep))bad('reply','names '+q[1]+', not the reply');else if(!t||t.c!==M||t.t!==PT[q[5]])bad('aim-at','no '+q[5]+' there');else{const A=men(O),G=men(M),want=q[2]?[PT[q[2]],PT[q[2]]]:[PT[q[3]],PT[q[4]]];for(const w of want){const k=A.indexOf(w);if(k<0){bad('aim-at','no such men aim at it: '+A.join(''));break;}A.splice(k,1);}
      if(takes(row.post,rep)&&V[takes(row.post,rep)]>=3)bad('aim-at','the reply takes a '+takes(row.post,rep)+', and the sentence is about another man');if(q[7]&&(q[7]==='nothing'?G.length!==0:G.length!==1||G[0]!==(q[8]?PT[q[8]]:'k')))bad('aim-at','guarded by '+(G.join('')||'nothing'));if(!(swap(E,{...g3,turn:O,ep:null},r,c)>=1))bad('aim-at','the captures there win nothing');}}
  // a threat and what it wins
  if((q=R('threatening '+MV+'(?: with check)?, which (wins|takes) ([^.]+)\\.').exec(line))&&rep&&raw.thr){n('threat-prize');const gN={...g3,turn:O,ep:null},tm=raw.thr.pv&&raw.thr.pv[0]?E.uciToMove(gN,raw.thr.pv[0]):null,x=tm?takes(gN,tm):null,Wt=tm?lineWins(E,gN,raw.thr.pv,1):null;let z,one=new RegExp('^(?:'+PO+' (?!pawn)|a (?=pawn))'+PN+'( and more)?(?: for an? '+PN+')?$').exec(q[3]);
    if(!tm||san(q[1])!==sayOf(gN,tm))bad('threat-prize','names '+q[1]+', not the threat');else if(x&&(!one||PT[one[1]]!==x))bad('threat-prize','"'+q[3]+'": that move takes a '+x);
    else if(q[2]==='wins'&&x&&!one[3]&&Wt.a.net<V[x]-1)bad('threat-prize','"'+q[3]+'": the line nets '+Wt.a.net);else if(one&&one[2]&&Wt.a.net<V[x]+2)bad('threat-prize','"and more": the line nets '+Wt.a.net);
    else if(one&&one[3]&&!(Wt.a.got===x&&Wt.a.gave===PT[one[3]]))bad('threat-prize','"'+q[3]+'": counted '+Wt.a.got+' for '+Wt.a.gave);else if(!x&&(z=wonAs(q[3],{...Wt,net:Wt.a.net})))bad('threat-prize','"'+q[3]+'": '+z);else if(!(Wt.a.net>=1))bad('threat-prize','the threat\'s line nets '+Wt.a.net);}
  if((q=R('threatening '+MV+'(?: with check)?, which (attacks '+PO+' (?:king|queen|rook|bishop|knight) on [a-h][1-8] and \\w+ on [a-h][1-8] at once)\\.').exec(line))&&rep&&raw.thr){const gN={...g3,turn:O,ep:null},tm=raw.thr.pv&&raw.thr.pv[0]?E.uciToMove(gN,raw.thr.pv[0]):null;if(!tm||san(q[1])!==sayOf(gN,tm))bad('threat-prize','names '+q[1]+', not the threat');else say('threat-prize',q[2],gN,tm,E.makeMove(gN,tm),null,null);}
  // a quiet threat is one that can be seen: the man it moves attacks what its line takes first (the second reader's 12: '...Qd2, threatening 49...Ka7, which wins a queen for a bishop')
  if((q=R('threatening '+MV+', which (?:wins|takes) ').exec(line))&&rep&&raw.thr&&raw.thr.pv&&raw.thr.pv[0]){const gN={...g3,turn:O,ep:null},w=plays(E,gN,raw.thr.pv);if(w.length&&w[0].quiet){n('threat-quiet');const y=w.find((z,k)=>k>0&&z.side===O&&z.x);if(!y||!hits(w[0].g.board,w[0].m.tr,w[0].m.tc,y.m.tr,y.m.tc))bad('threat-quiet','a quiet threat, and what it wins it does not attack');}}
  // a threat named where the reply itself attacks a man worth as much ('27.Rfd1, threatening 28.Qe6 with check, which wins your queen', and the rook on d1 attacks that queen)
  if((q=R('threatening '+MV+'(?: with check)?(?:, which|\\.)').exec(line))&&rep&&raw.thr&&raw.thr.pv&&raw.thr.pv[0]&&!(raw.thr.mate>0)){const gN={...g3,turn:O,ep:null},tm=E.uciToMove(gN,raw.thr.pv[0]),net=lineWins(E,gN,raw.thr.pv,1).a.net;if(tm&&san(q[1])===sayOf(gN,tm)&&net>=1){n('threat-or-attack');
      for(let r=0;r<8;r++)for(let c=0;c<8;c++){const t=g3.board[r][c];if(!t||t.c!==M||t.t==='k'||V[t.t]<3||V[t.t]<net-1||(tm.tr===r&&tm.tc===c)||!hits(g3.board,rep.tr,rep.tc,r,c)||hits(row.post.board,rep.fr,rep.fc,r,c))continue;if(swap(E,gN,r,c)>=2)bad('attack-unsaid','the reply attacks the '+t.t+' on '+E.rc2sq(r,c)+', and the sentence names '+q[1]);}}}
  // a threat the best answer simply takes
  if(/threatening /.test(line)&&!/threatening (?:mate|a forced mate)/.test(line)&&rep&&raw.thr&&raw.thr.pv&&raw.thr.pv[0]&&ans&&ans.tr===rep.tr&&ans.tc===rep.tc){n('threat-answered');const gN={...g3,turn:O,ep:null},tm=E.uciToMove(gN,raw.thr.pv[0]);
    if(tm&&tm.fr===rep.tr&&tm.fc===rep.tc){const L=swap(E,g3,rep.tr,rep.tc);if(L>=1)bad('threat-gone','the answer '+sayOf(g3,ans)+' takes the piece that threatens, and wins '+L+' there');}}
  // what the reply's line wins, with its moves
  if((q=/(?:^|\. )(?:You|Your opponent|White|Black) (?:wins?|could win) ([^.:,]+)(?:: ((?:(?:\d+\.+|\.\.\.)?[KQRBNa-hO][^\s.:]*(?: with check,?)? ?)+)|, starting ((?:\d+\.+|\.\.\.)[^\s,:]+?)(?: with check)?)\.(?= |$)/.exec(line))){n(q[2]?'line-wins':'line-starts');
    if(q[2]){let cur=row.post;const us=[];let wrong='';for(const w of q[2].replace(/ with check,?/g,'').replace(/,/g,'').trim().split(/\s+/)){const x=E.getLegal(cur).find(z=>sayOf(cur,z)===san(w));if(!x){wrong=w;break;}us.push(uciOf(E,x));cur=E.makeMove(cur,x);}
      const w=wrong?null:plays(E,row.post,us),t=w&&tally(w,w.length,O,c0?[c0]:[]);if(wrong)bad('line-wins',wrong+' is not a move there');else{const z=wonAs(q[1],{a:t,b:t,net:t.net},true);if(z)bad('line-wins','"'+q[1]+'" in '+q[2]+': '+z);}
      if(!wrong&&raw.post&&raw.post.pv&&us[0]!==raw.post.pv[0])bad('line-wins','the run does not start as the engine\'s line does');}
    else if(!raw.post||!raw.post.pv||san(q[3])!==sayOf(row.post,E.uciToMove(row.post,raw.post.pv[0])))bad('line-starts','starts '+q[3]+', the engine\'s line does not');}
  // the capture played beside the capture missed
  if((q=R('(?:^|\\. )(?:You|Your opponent|White|Black) took '+PO+' '+PN+'(?: with the (pawn|knight|bishop|rook|queen|king))?(?:, but '+MV+'(?: with check)? takes '+PO+' '+PN+'(?:,? and ([^.]+))?)?\\.(?= |$)').exec(line))){n('two-captures');const pc=row.pos.board[row.move.fr][row.move.fc];
    if(c0!==PT[q[1]])bad('two-captures','the move took '+(c0||'nothing'));if(q[2]&&(pc.t!==(q[2]==='king'?'k':PT[q[2]])||!best||best.tr!==row.move.tr||best.tc!==row.move.tc))bad('two-captures','"with the '+q[2]+'": the better move does not take the same piece, or another piece moved');
    if(q[3]&&(!rep||san(q[3])!==sayOf(row.post,rep)||takes(row.post,rep)!==PT[q[4]]))bad('two-captures','"'+q[3]+' takes a '+q[4]+'": the reply is '+(rep?sayOf(row.post,rep)+', taking '+(takes(row.post,rep)||'nothing'):'none'));
    if(q[3]&&rep&&takes(row.post,rep)&&V[takes(row.post,rep)]-swap(E,g3,rep.tr,rep.tc)<1)bad('two-captures','"'+q[3]+' takes a '+q[4]+'": it is taken back for as much, a trade');   // the second reader's finding 8
    if(q[5]){let d=0;if(g3)for(const r of g3.board)for(const p of r)if(p&&p.t!=='k')d+=(p.c===M?1:-1)*V[p.t];const w=/^material is even$/.test(q[5])?d===0:/ down$/.test(q[5])?d<0:/ up$/.test(q[5])?d>0:null;if(w===null)bad('unread','two captures: "'+q[5]+'"');else if(!w)bad('two-captures','"'+q[5]+'": the count of the board for the mover is '+d);}}
  return out;}
// a threat named by a sentence, its move and what that move is said to win or take, against the recorded null-move line from gN (side: whose threat it is): '' when it is so
function threatSays(E,gN,pv,side,mv,words){const san=(t)=>String(t).replace(/^\d+\.+|^\.\.\./,''),tm=pv&&pv[0]?E.uciToMove(gN,pv[0]):null;if(!tm)return 'no threat is recorded';if(san(mv)!==E.toSAN(gN,tm,E.applyMove(gN.board,tm)).replace(/[+#]$/,''))return 'names '+mv+', not the threat';
  const W=lineWins(E,gN,pv,1),x=takes(gN,tm);if(!(W.a.net>=1))return 'its line nets '+W.a.net;if(!words)return '';const one=new RegExp('^(wins|takes) (?:'+PO+' (?!pawn)|a (?=pawn))'+PN+'( and more)?(?: for an? '+PN+')?$').exec(words);
  if(x)return !one||PT[one[2]]!==x?'"'+words+'": that move takes a '+x:one[1]==='wins'&&!one[4]&&W.a.net<V[x]-1?'"'+words+'": the line nets '+W.a.net:'';const z=wonAs(words.replace(/^(?:wins|takes) /,''),{...W,net:W.a.net});return z?'"'+words+'": '+z:'';}
// the clause of a Miss that names a threat of the move that was missed: it is the mover's own, slipClaims judges it (missed-threat), and no other reading of a threat asks it of the reply
const noMissed=(s)=>String(s||'').replace(/\bmissed (?:\d+\.+)\S+?(?: with check)?, threatening (?:[^.]|\.(?=\S))*\.(?= |$)/g,' ');
// the judge: the causes a row's sentences are wrong by, read against the engine facts with this file's own code
function judge(E,row0){const row={...row0,line:unpair(row0.line),more:unpair(row0.more),coach:unpair(row0.coach)},out=row.slip?[]:goodClaims(E,row).map(x=>x.k);const e=row.eng;if(!e)return out;const M=row.pos.turn,Ot=M==='w'?'b':'w';
  const texts=[row.line,row.more,row.coach].filter(Boolean).map(noMissed) /* what a missed move threatened is judged by slipClaims, against the threat recorded after the slip before it */;const all=texts.join(' ');const saysMate=/\bmates?\b/.test(all);   // 'Black mates at once: ...Rd1.' ends with the move since 24 Dec 2026 (batch 18, B12): 'mates' is the only word for it there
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
    // RV81: what the BETTER move wins is said now ('Black missed 12...Bb4, which wins two pawns.', '21.Rxd5 was better: it wins Black's pawn.'); it is no loss of the move played, and slipClaims judges it
    const lostTxt=(row.line+' '+row.more).replace(/ missed (?:\d+\.+)[^\s,:]+(?: with check)?[,:.][^.]*\.?/g,' ').replace(/ was better: it [^.]*\./g,' ').replace(/Better for them was [^:]+: it [^.]*\./g,' ').replace(/, threatening (?:\d+\.+|\.\.\.)\S+(?: with check)?, which [^.]*\./g,'. ').replace(/(^|\s)It [^.]*\./g,(x)=>/^\s?It allows /.test(x)?x:' ');
    /* batch 18 (B12): a Miss has the reply behind the tap since RV81, and '20...fxe4, which wins White’s knight' there is what the threat wins (judged above, and by gate 555), not what the move lost: 19.Bh6 of game 25 */
    if(/\b(?:could win|wins?) (?:\S+ (?:pawn|knight|bishop|rook|queen)|material)(?:[:.,]| for a\b| and a\b)|can be taken for nothing|can be taken by the |can be taken straight back|attacking \S+ \S+ on [a-h][1-8] and|short of defenders/.test(lostTxt)&&!/threaten/.test(row.line)){
      const cap=row.pos.board[row.move.tr][row.move.tc];const v=(cap?V[cap.t]:(row.move.epCap?1:0))+(row.move.promo?V[String(row.move.promo).toLowerCase()]-1:0);
      const L=lineNet(E,row.post,post.pv);let won=L.mate||L.net-v>=1;
      /* RV51 (batch 18, B4): a fork answered by a quiet move and a piece the line takes a move later (11.Qb3 c4 12.Qb7 cxd3) lose material past the point this count stops at. They
         are borne out when the line, with one quiet move more allowed, nets a pawn or more AND takes a piece the sentence names on the square it names. */
      const nmd=(row.line.match(/(?:pawn|knight|bishop|rook|queen) on [a-h][1-8]\b/g)||[]).map(x=>x.slice(-2));
      if(!won&&nmd.length&&/can be taken |attacking /.test(row.line)){const L1=lineNet(E,row.post,post.pv,1);won=(L1.mate||L1.net-v>=1)&&lineTakesOn(E,row.post,post.pv,nmd);}
      // a loss that comes after a quiet reply and a quiet answer (17...Qf7 18.Bb3 O-O-O 19.Nxe4 Nxe4 20.Rxe4) is past the same point: borne out when the sentence quotes the moves that win it and
      // the line, with one quiet move more allowed, nets a pawn or more (gate 443 TC-RV51i replays the quoted moves and counts what they win, by name)
      if(!won&&/(?:could win|wins?) [^.:]+: (?:\d+\.|\.\.\.)/.test(row.line)){const L1=lineNet(E,row.post,post.pv,1);won=L1.mate||L1.net-v>=1;}
      if(!won&&!(post.mate>0))out.push('wins-not-won');}
    for(const x of slipClaims(E,row))out.push('slip-'+x.k);   // RV81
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
//   drill-wins-not-won    the card says the best move wins material ('wins', 'forks', 'pins', 'short of defenders', 'with a smaller piece') and the engine's best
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
  if(/\b(?:wins (?:the|a|material)|forks|pins the|short of defenders|with a smaller piece)\b/.test(txt)&&lineIsBest){const L=lineNet(E,r.pos,pre.pv);if(!(L.mate||L.net>=1))out.push('drill-wins-not-won');}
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
// opts.part [which, of]: every of-th of those lines from the which-th on (QA51, gate 318 in two threads)
function lineJudge(E,opts){opts=opts||{};const {F}=load();const out={lines:0,hits:0,bad:[],chases:0,pins:0,badChase:[],badPin:[]};let at=-1;
  for(const k of Object.keys(F.facts)){const f=F.facts[k];if(f.why!=='P'||!f.pv||!f.pv.length)continue;at++;if(opts.part&&at%opts.part[1]!==opts.part[0])continue;const fen=k+' 0 1';let rows;try{rows=E.explainLine(fen,f.pv,4);}catch(e){continue;}out.lines++;
    let g=E.fromFEN(fen);const ms=[],gs=[g];for(const u of f.pv){const m=E.uciToMove(g,u);if(!m)break;ms.push(m);g=E.makeMove(g,m);gs.push(g);}
    (rows||[]).forEach((o,i)=>{const cm=/\bchases the (\w+) off ([a-h][1-8])/.exec(o.why||'');if(cm){out.chases++;if(!chaseHeld(ms,i,cm[2]))out.badChase.push({fen,row:i,san:o.san,why:o.why});}
      const pm=/\bpins the (\w+) to the (\w+)/.exec(o.why||'');if(pm){out.pins++;if(!pinHeld(E,gs,ms,i,pm[1],pm[2]))out.badPin.push({fen,row:i,san:o.san,why:o.why});}});
    (rows||[]).forEach((o,i)=>{const m=/\bhits the (\w+) on ([a-h][1-8])/.exec(o.why||'');if(!m)return;out.hits++;const r=8-(+m[2][1]),c='abcdefgh'.indexOf(m[2][0]);
      if(!ms.slice(i+1).some(x=>(x.fr===r&&x.fc===c)||(x.tr===r&&x.tc===c)))out.bad.push({fen,row:i,san:o.san,why:o.why});});}
  return out;}
/* RV82 (batch 18, B4; the second app audit's B1-03, B1-06, B1-07, B1-08, B1-10): WHAT A GOOD MOVE'S SENTENCE SAYS THE MOVE DOES, clause by clause, in any of the three voices, and what it leaves out.
   THIS FILE'S OWN READING, none of the app's: an attack by hits(), an exchange by swap(), a line by lineWins(), the threat by the recorded null-move search of the position after the move (row.own). What
   is asked beyond goodClaims: a clause it cannot read is a cause of its own (unread); a check that is not said (check-unsaid) or is given a guard for its reason; a fork whose line wins one of the two and is
   not named (fork-unsaid); a piece that 'has to move' in check, with no move, or whose engine answer leaves it standing; a guard on a man nothing could win; the queen let out in the first ten moves. */
const GP='(your|their|White’s|Black’s)',GQ='([a-h][1-8])',GK='(king|queen|rook|bishop|knight|pawn)',GM='((?:\\d+\\.+|\\.\\.\\.)[^\\s,:]+?)',GS='(?=, and | and (?!more\\b|an? |two |three )|, so |\\.|,|$)';
const CAPT=/^(?:takes (?:your|their|White’s|Black’s|an?|the new|the) (?!king\b)\w+(?: back| in return)?(?: and makes a new \w+)?|takes back on [a-h][1-8](?: and gets (?:an? |two |three )\w+(?: and (?:an? |two )\w+)? for (?:an? |two |three )\w+(?: and (?:an? |two )\w+)?)?|wins (?:your|their|White’s|Black’s|an?|two|three) \w+(?: and (?:an?|two) \w+)?(?: for (?:an?|two|three) \w+(?: and (?:an?|two) \w+)?)?|trades (?:\w+s|an? \w+ for an? \w+)(?: and wins (?:an?|two) \w+)?|gives up an? \w+ for an? \w+|starts a trade on [a-h][1-8]|makes a new \w+)/;
const TAIL=/^(?:, so material is even|,? (?:so|and) (?:you are|they are|White is|Black is) (?:still )?[^.]+? (?:up|down)|, so the \w+s are traded|, so the trade is even|, [^,.]+ (?:up|down) on the trade)(?=[.,]|$)/;
function goodMoves(E,row0,met){const row={...row0,line:unpair(row0.line)},out=goodClaims(E,row,met),l=row.line||'',raw=row.eng&&row.eng.raw;if(row.slip||!raw||/^(?:Checkmate|Stalemate)\b/.test(l))return out;const n=(k)=>{if(met)met[k]=(met[k]||0)+1;},bad=(k,q)=>out.push({k,q});
  const M=row.pos.turn,O=OP(M),m=row.move,g0=row.pos,g1=row.post,b1=g1.board,you=row.voice==='mine'?M:row.voice==='theirs'?O:null;const who=(w)=>w==='your'?you:w==='their'?(you&&OP(you)):w==='White’s'?'w':'b';
  const san=(t)=>String(t).replace(/^\d+\.+|^\.\.\./,''),sayOf=(g,x)=>E.toSAN(g,x,E.applyMove(g.board,x)).replace(/[+#]$/,''),kt=(x)=>x==='king'?'k':PT[x];const post=raw.post,rep=post&&post.pv&&post.pv[0]?E.uciToMove(g1,post.pv[0]):null;
  let kO=null;for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b1[r][c]&&b1[r][c].t==='k'&&b1[r][c].c===O)kO=[r,c];const ck=E.isInCheck(b1,O),own0=takes(g0,m),W=post&&post.pv?lineWins(E,g0,[uciOf(E,m)].concat(post.pv),1):null;
  const man=(w,x,sq)=>{const [r,c]=SQ(sq),t=b1[r][c];return t&&t.c===who(w)&&t.t===kt(x)?[r,c]:null;};const mateSaid=/\bmate comes \b|\bwas mate \b/i.test(l),praised=/^(?:Best|Excellent|Good|Great)$/.test(row.label),free={...g1,turn:M,ep:null};
  // what must be said
  if(ck&&praised){n('check');if(!/\b(?:gives check|with check|double check)\b/.test(l.replace(/\S+ with check (?:was|is) /g,'')))bad('check-unsaid','it gives check');if(/ backs up /.test(l))bad('check-backs-up','a guard is given beside a check');}
  if(praised&&!mateSaid&&W&&!m.promo&&!/double check/.test(l)){const me=b1[m.tr][m.tc],tg=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const t=b1[r][c];if(t&&t.c===O&&hits(b1,m.tr,m.tc,r,c)&&(t.t==='k'||V[t.t]>V[me.t]||hitBy(b1,O,r,c)===0))tg.push(r*8+c);}
    if(tg.length>=2){n('two-attacked');if(W.net-(own0?V[own0]:0)>=1&&W.w.slice(1).some(x=>x.side===M&&x.x&&tg.includes(x.m.tr*8+x.m.tc))){n('fork-wins');if(!/\bforks /.test(l))bad('fork-unsaid',tg.map(z=>E.rc2sq(z>>3,z&7)).join(' ')+' attacked at once, the line takes one there and wins '+W.net);}}}
  // what is said
  const q0=/(?:^|\. )((?:It|The passed pawn) .*?)\.(?= |$)/.exec(l);if(!q0)return out;let s=q0[1].replace(/^It /,'').replace(/^The passed/,'the passed'),guard=0,cl=0,q;const R=(x)=>new RegExp('^'+x);
  while(s&&guard++<8){cl++;
    if(cl===1&&own0&&!mateSaid&&!CAPT.test(s)&&!/^(?:is double check|stops )/.test(s))bad('capture-second','it takes a '+own0+' and that is not said first');
    if((q=CAPT.exec(s))){n('capture');if(!own0&&!m.promo)bad('capture','it takes nothing');}
    else if((q=R('forks '+GP+' '+GK+' on '+GQ+' and '+GK+' on '+GQ+'( with check)?(?:, and wins ([^.]+))?$').exec(s))){n('forks');const A=man(q[1],q[2],q[3]),B=man(q[1],q[4],q[5]);
      if(who(q[1])!==O||!A||!B||!hits(b1,m.tr,m.tc,A[0],A[1])||!hits(b1,m.tr,m.tc,B[0],B[1]))bad('forks','the moved piece does not attack both');if(!!q[6]!==ck)bad('forks',ck?'it is a check':'it is no check');if(!(W&&W.net-(own0?V[own0]:0)>=1))bad('forks','the line wins '+(W?W.net:'?'));
      if(q[7]){const z=wonAs(q[7],W);if(z)bad('forks','"wins '+q[7]+'": '+z);}else if(!own0)bad('forks','it does not say what is won');}
    else if((q=R('gives check(?: from '+GP+' '+GK+' on '+GQ+')?(?:, and (?:'+GP+' king (has to move|has to go to '+GQ+')|'+GM+'(?: with check)? is the only answer))?'+GS).exec(s))){n('gives-check');if(!ck)bad('gives-check','it is no check');else{const direct=hits(b1,m.tr,m.tc,kO[0],kO[1]);const rs=E.getLegal(g1);
      if(!!q[1]===direct)bad('gives-check',direct?'the moved piece gives it':'another piece gives it, unnamed');if(q[1]){const A=man(q[1],q[2],q[3]);if(!A||who(q[1])!==M||!hits(b1,A[0],A[1],kO[0],kO[1]))bad('gives-check','the '+q[2]+' on '+q[3]+' does not');}
      if(q[4]){if(who(q[4])!==O||!rs.length||rs.some(r=>b1[r.fr][r.fc].t!=='k'))bad('check-answer','another man can answer it');if(q[6]&&(rs.length!==1||E.rc2sq(rs[0].tr,rs[0].tc)!==q[6]))bad('check-answer','it has '+rs.length+' answers');}
      if(q[7]&&(rs.length!==1||san(q[7])!==sayOf(g1,rs[0])))bad('check-answer','not the only answer: '+rs.length);}}
    else if((q=R('threatens '+GM+', which (attacks '+GP+' '+GK+' on '+GQ+' and '+GK+' on '+GQ+' at once)'+GS).exec(s))){n('threatens');const f=row.own,tm=f&&f.pv&&f.pv[0]?E.uciToMove(free,f.pv[0]):null;if(ck)bad('threatens','it is a check');else if(!f)n('threat-no-record');else if(!tm||sayOf(free,tm)!==san(q[1]))bad('threatens','the engine\'s threat is '+(tm?sayOf(free,tm):'nothing'));else{const z=moveSays(E,q[2],free,tm,E.makeMove(free,tm),null,null);if(z||who(q[3])!==O)bad('threatens','"'+q[2]+'": '+z);}}
    else if((q=R('threatens (?:mate in (\\w+)|a forced mate), starting '+GM+'(?: with check)?'+GS).exec(s))||(q=R('threatens ()'+GM+'(?: with check)?( mate)?(?:, which (wins|takes) ([^.,]+?))?'+GS).exec(s))){n('threatens');const f=row.own,tm=f&&f.pv&&f.pv[0]?E.uciToMove(free,f.pv[0]):null,by=E.getLegal(free).find(x=>sayOf(free,x)===san(q[2]));
      if(ck)bad('threatens','it is a check');else if(!by)bad('threatens',q[2]+' is no move of his');else if(q[3]){if(E.getStatus(E.makeMove(free,by))!=='checkmate')bad('threatens',q[2]+' is no mate');}
      else if(!f)n('threat-no-record');else if(!tm||sayOf(free,tm)!==san(q[2]))bad('threatens','the engine\'s threat is '+(tm?sayOf(free,tm):'nothing'));
      else if(/^threatens (?:mate|a forced)/.test(s)){if(!(f.mate>0&&(!q[1]||NW[q[1]]===f.mate)))bad('threatens','the engine: '+(f.mate!=null?'mate '+f.mate:'no mate'));}
      else if(q[4]){const L=lineWins(E,free,f.pv,1),x=takes(free,tm),z=new RegExp('^(?:'+GP+' (?!pawn)|a (?=pawn))'+PN+'( and more)?(?: for an? '+PN+')?$').exec(q[5]);{const w0=L.w[0],y0=L.w.find((u,k)=>k>0&&u.side===M&&u.x);if(w0&&w0.quiet&&(!y0||!hits(w0.g.board,w0.m.tr,w0.m.tc,y0.m.tr,y0.m.tc)))bad('threatens','a quiet threat, and what it wins it does not attack');}if(!(L.a.net>=1))bad('threatens','its line nets '+L.a.net);else if(x&&(!z||PT[z[2]]!==x||(z[1]&&who(z[1])!==O)))bad('threatens','"'+q[5]+'": that move takes a '+x);else if(!x){const y=wonAs(q[5],{...L,net:L.a.net});if(y)bad('threatens','"'+q[5]+'": '+y);}}}
    else if((q=R('stops '+GM+'(?: with check)? mate'+GS).exec(s))){n('stops');const gN={...g0,turn:O,ep:null},x=E.getLegal(gN).find(z=>sayOf(gN,z)===san(q[1]));if(!x||E.getStatus(E.makeMove(gN,x))!=='checkmate')bad('stops',q[1]+' was no mate');if(mates(E,g1))bad('stops','there is still a mate in one');}
    else if((q=R('attacks '+GP+' '+GK+' on '+GQ+' and '+GK+' on '+GQ+' at once'+GS).exec(s))){n('two-at-once');const A=man(q[1],q[2],q[3]),B=man(q[1],q[4],q[5]);if(who(q[1])!==O||!A||!B||!hits(b1,m.tr,m.tc,A[0],A[1])||!hits(b1,m.tr,m.tc,B[0],B[1]))bad('two-at-once','the moved piece does not attack both');}
    else if((q=R('attacks '+GP+' '+PN+', so it has to move'+GS).exec(s))){n('has-to-move');const at=rep?b1[rep.fr][rep.fc]:null;if(ck)bad('has-to-move','the other side is in check');else if(!at||at.t!==PT[q[2]]||who(q[1])!==O||!hits(b1,m.tr,m.tc,rep.fr,rep.fc))bad('has-to-move','the best answer is '+(rep?sayOf(g1,rep):'?')+', which leaves it standing');}
    else if((q=R('(attacks '+GP+' '+PN+' on '+GQ+')'+GS).exec(s))){n('attacks');const z=moveSays(E,q[1],g0,m,g1,null,rep);if(z||who(q[2])!==O)bad('attacks','"'+q[1]+'": '+z);}
    else if((q=R('(pins '+GP+' '+PN+' to the '+GK+')'+GS).exec(s))){n('pins');const z=moveSays(E,q[1],g0,m,g1,null,rep);if(z||who(q[2])!==O)bad('pins','"'+q[1]+'": '+z);}
    else if((q=R('moves '+GP+' '+GK+' away from '+GP+' '+GK+' on '+GQ+GS).exec(s))){n('moves-away');const [r,c]=SQ(q[5]),t=g0.board[r][c];if(who(q[1])!==M||g0.board[m.fr][m.fc].t!==kt(q[2])||!t||t.c!==O||t.t!==kt(q[4])||!hits(g0.board,r,c,m.fr,m.fc))bad('moves-away','that man did not attack it');}
    else if((q=R('(moves '+GP+' '+PN+' out of danger)'+GS).exec(s))){n('out-of-danger');const z=moveSays(E,q[1],g0,m,g1,null,rep);if(z)bad('out-of-danger',z);}
    else if((q=R('((?:backs up|saves) '+GP+' '+PN+' on '+GQ+')'+GS).exec(s))){n('guards');const z=moveSays(E,q[1],g0,m,g1,null,rep);if(z||who(q[2])!==M)bad('guards','"'+q[1]+'": '+z);}
    else if((q=R('lets '+GP+' '+PN+' guard '+GP+' '+PN+' on '+GQ+GS).exec(s))){n('guard-opened');const z=moveSays(E,q[0],g0,m,g1,null,rep);if(z||who(q[1])!==M||who(q[3])!==M)bad('guard-opened','"'+q[0]+'": '+z);}
    else if((q=R('(?:takes '+GP+' king out of check|blocks the check)'+GS).exec(s))){n('out-of-check');const pc0=g0.board[m.fr][m.fc];if(!E.isInCheck(g0.board,M))bad('out-of-check','he was not in check');else if(q[1]?(pc0.t!=='k'||who(q[1])!==M):(pc0.t==='k'||own0))bad('out-of-check','"'+q[0]+'": moved a '+pc0.t);}
    else if((q=R('puts a knight in the center'+GS).exec(s))){n('knight-center');const pc0=g0.board[m.fr][m.fc];if(pc0.t!=='n'||!/^[de][45]$/.test(E.rc2sq(m.tr,m.tc)))bad('knight-center','no knight on a middle square');else if(swap(E,g1,m.tr,m.tc)>=1)bad('knight-center','it can be won there');}
    else if((q=R('lets '+GP+' '+GQ+' (bishop|rook|queen) out'+GS).exec(s))){n('lets-out');const [r,c]=SQ(q[2]),t=b1[r][c],cnt=(g,y,x)=>E.getLegal(g).filter(z=>z.fr===y&&z.fc===x).length;if(!t||t.c!==M||t.t!==PT[q[3]]||who(q[1])!==M||cnt(free,r,c)<cnt(g0,r,c)+2)bad('lets-out','it had '+cnt(g0,r,c)+' moves and has '+cnt(free,r,c));
      if(row.i<20&&q[3]==='queen')bad('lets-out','the queen, in the first ten moves');if(q[3]!=='bishop')for(let y=0;y<8;y++)for(let x=0;x<8;x++){const u=g0.board[y][x];if(u&&u.c===M&&u.t==='b'&&!(y===m.fr&&x===m.fc)&&cnt(g0,y,x)<=1&&cnt(free,y,x)>=cnt(g0,y,x)+2)bad('lets-out','the bishop on '+E.rc2sq(y,x)+' comes out too and is not named');}}
    else if((q=R('clears the way to castle'+GS).exec(s))){n('castling');const cas=(g)=>E.getLegal(g).some(x=>x.castle);if(cas(g0)||!cas(free))bad('castling','he could castle before, or cannot now');}
    else if((q=R('(brings a (?:knight|bishop) out|puts a pawn in the center|castles the king to safety|puts a rook on the open [a-h]-file|makes a passed pawn|pushes a passed pawn)'+GS).exec(s))){n('small');const z=moveSays(E,q[1],g0,m,g1,null,rep);if(z)bad('small','"'+q[1]+'": '+z);}
    else if((q=/^is double check(?=,|$)/.exec(s))||(q=/^(?:the passed pawn is|it is) \w+ steps? from a queen(?=,|$)/.exec(s))||(q=/^mate comes (?:next move|within \w+ moves) whatever .*$/.exec(s))||(q=/^but \S+(?: with check)? was mate (?:at once|in two)$/.exec(s)))n('judged-above');
    else{bad('unread','"'+s+'"');break;}
    s=s.slice(q[0].length);if((q=/^,? with check(?=[,. ]|$)/.exec(s))){n('with-check');if(!ck)bad('gives-check','it is no check');s=s.slice(q[0].length);}
    if((q=TAIL.exec(s)))s=s.slice(q[0].length);if((q=/^(?:, and | and |, (?=but ))(?:it (?=\w))?/.exec(s))){s=s.slice(q[0].length);continue;}if(s)bad('unread','after a clause: "'+s+'"');break;}
  return out;}
/* GATE 318 IN TWO THREADS (batch 18 QA51, B21). share: one thread's part of the work - some of his games walked (opts.part, as walk takes it) and some of the engine lines judged (opts.lines, as
   lineJudge takes it). Every answer is the call the gate made itself until then, made here once for each row and kept on it: judged (judge), claims and met (slipClaims or goodClaims), sheet
   (factSheet), and of a drill row card and cardJudged; a call that throws is kept as well (threw), so that the question that asks for it throws where it always did and the ones before it are still
   heard. ask, a function, cannot cross from one thread to another and is left out. halfOf: where the first n of his games are half their moves. */
function share(E,opts){const w=walk(E,{part:opts.part}),drill=new Set(drillRows(E,w));const keep=(o,k,f)=>{try{o[k]=f();}catch(e){(o.threw=o.threw||{})[k]={m:String((e&&e.message)||e),s:e&&e.stack};}return o;};
  const rows=w.rows.map((r)=>{const {ask,...x}=r;x.met={};keep(x,'judged',()=>judge(E,r));keep(x,'claims',()=>r.slip?slipClaims(E,r,x.met):goodClaims(E,r,x.met));
    keep(x,'sheet',()=>typeof E.factSheet==='function'&&r.eng?E.factSheet(r.pos,r.move,r.eng):null);if(drill.has(r)){keep(x,'card',()=>drillCard(E,r));keep(x,'cardJudged',()=>drillJudge(E,r,x.card));}return x;});
  return keep({rows,games:w.games,plies:w.plies,noFacts:w.noFacts},'lines',()=>opts.lines?lineJudge(E,{part:opts.lines}):null);}
function halfOf(n){const {D}=load(),p=Object.keys(D.games).slice(0,n).map(u=>D.games[u].entry.evW.length),all=p.reduce((a,b)=>a+b,0);let k=0,s=0;while(k<p.length&&s+p[k]/2<all/2)s+=p[k++];return k;}
module.exports={share,halfOf,unpair,load,walk,auditRows,judge,goodClaims,goodMoves,slipClaims,moveSays,lineWins,wonAs,takes,swap,hits,OP,V,PT,uciOf,lineJudge,lineNet,cpW,key,drillRows,drillCard,drillJudge};
