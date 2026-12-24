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
//   only-good-move          (RV74) 'The only good move.' of a Great move whose second choice, by the review's own recorded search, still leaves the mover three pawns or more ahead
//   best-by-far             (RV74) 'The best move by far.' where it does not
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
        line:t?(t.line||''):'',more:t?(t.more||''):'',rung:t?(t.rung||''):'',coach,pos:R.positions[i],move:R.plies[i].move,post:R.positions[i+1],eng:ENG[i],a,san:R.plies[i].san,ev2:e.ev2W[i] /* RV74: the review's own second choice, White's frame */});}}
  return {rows,games,plies,noFacts};}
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
  if((q=/\bputs a rook on the open ([a-h]) file\b/.exec(l))){n('open-file');const c='abcdefgh'.indexOf(q[1]);if(pc.t!=='r'||m.tc!==c||m.fc===c||b1.some(r=>r[c]&&r[c].t==='p'))bad('open-file',q[0]);}
  for(const x of l.matchAll(/\b(backs up|saves) (?:(?:your|their|the|White’s|Black’s) )?(pawn|knight|bishop|rook|queen) on ([a-h][1-8])\b/g)){n(x[1]);const r=8-(+x[3][1]),c='abcdefgh'.indexOf(x[3][0]),p=b1[r][c];
    if(!p||p.c!==M||p.t!==PT[x[2]])bad(x[1]==='saves'?'saves':'backs-up',x[0]+': no such piece there');
    else if(x[1]==='backs up'?hitBy(b1,M,r,c)<=hitBy(b0,M,r,c):swap(E,row.post,r,c)>=swap(E,{...row.pos,turn:Ot,ep:null},r,c))bad(x[1]==='saves'?'saves':'backs-up',x[0]);}
  {const cl=l.split(/\. |, and |, but /).map(x=>x.replace(/^It /,'').replace(/^it /,'').replace(/\.$/,'').trim()).filter(Boolean),tw=cl.find((x,i)=>cl.indexOf(x)!==i);n('sentence');if(tw)bad('clause-twice',tw);}
  if(!over){const w=/^(?:(?:White|Black|Your opponent)’s |The |An? )?(best|excellent|good) move\b(?! by far)/i.exec(l),want={Best:'best',Excellent:'excellent',Good:'good'}[row.label]||'';if(want)n('opening-word');if((w?w[1].toLowerCase():'')!==want)bad('opening-word',(w?w[1]:'no grade word')+' under '+row.label);}
  if(row.label==='Great'&&!over&&typeof row.ev2==='number'){n('great-second');const s2=(M==='w'?1:-1)*row.ev2;if(s2>=300&&/\bonly good move\b/.test(l))bad('only-good-move','the second choice is '+(s2/100)+' ahead');if(s2<300&&/\bbest move by far\b/.test(l))bad('best-by-far','the second choice is '+(s2/100));}
  return out;}
// the judge: the causes a row's sentences are wrong by, read against the engine facts with this file's own code
function judge(E,row){const out=row.slip?[]:goodClaims(E,row).map(x=>x.k);const e=row.eng;if(!e)return out;const M=row.pos.turn,Ot=M==='w'?'b':'w';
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
      // a loss that comes after a quiet reply and a quiet answer (17...Qf7 18.Bb3 O-O-O 19.Nxe4 Nxe4 20.Rxe4) is past the same point: borne out when the sentence quotes the moves that win it and
      // the line, with one quiet move more allowed, nets a pawn or more (gate 443 TC-RV51i replays the quoted moves and counts what they win, by name)
      if(!won&&/(?:could win|wins?) [^.:]+: (?:\d+\.|\.\.\.)/.test(row.line)){const L1=lineNet(E,row.post,post.pv,1);won=L1.mate||L1.net-v>=1;}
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
module.exports={load,walk,judge,goodClaims,lineJudge,lineNet,cpW,key,drillRows,drillCard,drillJudge};
