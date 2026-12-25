'use strict';
// GEOMETRY: arms a to k read no screen. Arms l to n stand at his phone (kunal761, 375x761, R19) and at the narrowest screen the app is held to (se, 320x568).
// THE ENGINE BRANCH: arms a to k ask no engine: they read what the app's own engine said of these moves at a fixed depth (gates/fixtures/550-natural-wrong-moves.json, written by gates/record-natural-wrong-moves.js).
// Arms m and n let the app ask its own engine, as he does, with ct_pool '3'; what they pin of an answer that comes from it is its kind, never its number.
// gates/regress/550-a-wrong-move-gets-its-true-reason.js - PZ22. TC-PZ22a..n. US-R365.
//
// WHY [batch 18, jobs/a-wrong-move-gets-its-true-reason-2026-12-23; the second app audit's B3-03, B3-04 and B3-10, each repeated by a second reader]: the line after a wrong move in Puzzles.
//   B3-03  it looked at what could be taken back and forgot what the move had just taken: a fair queen trade was told 'hangs the queen', and a bishop that takes a queen 'hangs the bishop'.
//   B3-04  it named a capture without playing it: 'Bh6 hangs the bishop (Bxh6)', and after Bxh6 there is mate in one. In 100 of the recheck's 263 lines the capture named would be a mistake for them.
//   B3-10  a move that loses nothing at once and lets the win go got no reason on the first try ('Rbd1 isn't it. Try again'), though the drill gives one and the second try had one ready.
//
//   a  the denominator: the first three choices of the engine at depth 3 that the app does not take as right, on every puzzle of the pack, and lines of every kind among them
//   b  no even trade is called a loss: whatever is said to hang, to be dropped or to be given up is lost for good, counted on that square with what the move took; and what is given up for something names
//      what comes back for it
//   c  what is said to be only a trade is one: even, those two pieces, nothing more taken back there, and he does not stand clearly worse after it (the second reader's 1.Rxd1 on g585)
//   d  no capture is named after which there is mate in one, or after which the puzzle's own answer mates; and none that would be a mistake for them by the engine's own score after it
//   e  the engine's reply says what it does: a queen taken back for a queen is a trade and not a win, what it is said to win, take, hit, chase, pin or fork it does, a new queen is one
//   f  a move that lets the win or the mate go says so, with the standing the score gives; and it is said wherever the win went and nothing of theirs is named
//   g  every wrong move gets a reason on the first try; the only ones that get none are those after which the engine sees no difference worth a word, and they are counted
//   h  what the second try says stands on the board ('misses their queen on f6': their queen stands there, and the answer takes it there)
//   i  every line is read: the judge knows each form, and a wording it cannot read is red
//   j  the audit's own examples, by position: what each said and must not say again
//   o  (the final read of batch 18, puzzles-tactics-2) no man is called lost that he wins back at once on another square, or by a check that forks, or in a draw by checks without end; and a pawn that has
//      just become a queen is called the pawn it was. The reader's own finds by position, at the first move and at later ones, each with the line it must have; over the whole record no man is called lost that
//      the count and the engine's own score after the capture both say he wins back; and at every later move of every puzzle, his captures and checks, by the count and gates/fixtures/550-later-moves.json (the
//      engine's score after each capture the count is in doubt about)
//   k  the same reading in the mistakes drill, in Tactics and in the lessons: over every wrong move of the Tactics cards no trade is a loss and no capture named allows mate
//   l  every line of arms a to i is one line or two in the white bubble at his size, at the text sizes and widths the bubble really draws
//   m  the app says it: puzzles of each kind, the wrong move played on the board, and the line on the screen
//   n  the second try still says something new and points at the answer
// THE JUDGE IS NOT THE APP: gates/explain-truth.js swap, hits and takes (its own count of an exchange, its own reading of an attack) and the engine's recorded scores.
// NOT COVERED: whether the reason said is the best one to give; the line in the lessons is read from the function, not on a screen.
// CONTROLS: gates/pairs/jobs/a-wrong-move-gets-its-true-reason-2026-12-23.json.
// CONTROL-RECORD: bcf0156f 2026-12-24 total=16 red=2 scope=env:CT_G550_ARMS=node,CT_G550_PART=0-60 how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/a-wrong-move-gets-its-true-reason-2026-12-23.json, break what-the-move-took-is-forgotten: the board's reason looks at what can be taken back and forgets what the move has just taken, as it did before the job: 'Qxg3 hangs the queen (Rxg3)' over a queen for a queen - red: TC-PZ22j, TC-PZ22k; the code as it stands 16 of 16 in the same scope
// CONTROL-RECORD: 79abb81c 2026-12-25 total=20 red=3 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G550_ARMS=node,CT_G550_PART=430-470 how=#557 the final read (batch 18, B45): breaks/g550-what-he-wins-back-elsewhere-is-forgotten.diff - red: TC-PZ22o twice (14 of the 25 examples; Nxc3 on puzzle 468) and TC-PZ22p (Rxa6 on 436 and Bxb7 on 456 at the second move); the real code 20 of 20 on every slice of the pack
// CONTROL-RECORD: 79abb81c 2026-12-25 total=20 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G550_ARMS=node,CT_G550_PART=0-1 how=#557 the final read (batch 18, B45): breaks/g550-a-new-queen-is-a-queen-lost.diff - red: TC-PZ22o (f8=Q+, g1=Q+ and d8=Q+ "hangs the queen")
process.env.CT_EXTRACT_ALLOW_STALE='1';
const fs=require('fs'),path=require('path');
const L=require('../lib'),E=require('../engine-extract'),T=require('../explain-truth'),Z=require('../drive/puzzles');
const REC=process.env.CT_G550_REC||path.join(__dirname,'..','fixtures','550-natural-wrong-moves.json');
const PART=process.env.CT_G550_PART||'';   // '0-60': a narrowed run (that slice of the pack); it says so and cannot stand for the gate
const ARMS=process.env.CT_G550_ARMS||'node,screen';
const V=T.V,PT=T.PT,PN='(pawn|knight|bishop|rook|queen)',bare=(s)=>String(s).replace(/[+#]+$/,'');
const at=(g,s)=>g.board[8-(+s[1])]['abcdefgh'.indexOf(s[0])],opp=(c)=>c==='w'?'b':'w';
const band=(v)=>{const a=Math.abs(v),s=v>0;return a<0.5?'level':a<1.5?(s?'slightly better':'slightly worse'):a<3?(s?'clearly better':'clearly worse'):a<6?(s?'winning':'losing'):(s?'completely winning':'completely losing');};
const chance=(cp)=>50+50*(2/(1+Math.exp(-0.00368208*Math.max(-1000,Math.min(1000,cp))))-1);   // the review's own scale of winning chances, for "a mistake for them"
const pack=()=>{const s=fs.readFileSync(E.SRC_PATH,'utf8').split('\n'),i=s.findIndex(l=>l.startsWith('const PUZZLES=[')),j=s.findIndex(l=>l.startsWith('const PZ_TIERS='));return Function(s.slice(i,j+1).join('\n')+';return {PZ};')().PZ;};
const replyOf=(ng,words)=>{const q=/^the (\w+) on ([a-h][1-8]) takes? back$/.exec(words);return E.getLegal(ng).find(c=>q?false:bare(E.toSAN(ng,c,E.applyMove(ng.board,c)))===bare(words))||null;};
const mateIn1=(g)=>E.getLegal(g).some(m=>E.getStatus(E.makeMove(g,m))==='checkmate');

// THE LINE AS THE APP MAKES IT, in the app's order (doMove): the board's reason; the engine's reply; and where that names nothing but itself and the standing, what the move let go
function first(p,g,w,b){const m=E.uciToMove(g,w.m),ng=E.makeMove(g,m),san=E.toSAN(g,m,ng.board),tk=g.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null),took=tk?{t:tk.t,tr:m.tr,tc:m.tc}:null,A={sol:p.sol,reply:p.reply||[]};
  const sc=w.mate!=null?{mate:w.mate}:{cp:w.cp},r=E.wrongWhy(g,m,A);let t=r?r.text:null,how=r?'board':'engine';
  if((!r||(r.kind==='trades'&&(w.mate!=null?w.mate>0:w.cp>=150)))&&w.pv){const u=E.uciToMove(ng,w.pv[0]);how='engine';t=u?E.replyWhy(ng,u,sc,null,w.pv,san,took,g):null;   // an even trade that leaves him clearly worse is told what the engine sees
    if(u&&E.pzLetsGo&&(!t||E.PZ_BAND.test(t))){const t0=t,rs=E.toSAN(ng,u,E.applyMove(ng.board,u));t=E.pzLetsGo(p,g,m,sc,/mate in/i.test(p.goal)?null:b,t,E.sameReply(san,ng,u,rs)?'':rs);if(t!==t0)how='let go';}
    if(!t&&r){t=r.text;how='board';}}
  return {p,g,m,ng,san,w,A,took,b,v:w.mate!=null?(w.mate>0?-99:99):-w.cp/100,how:t?how:'none',t:t||'',kind:r?r.kind:''};}

/* o (the final read of batch 18, puzzles-tactics-2): WHAT HE TAKES AT ONCE AFTER THE CAPTURE THAT IS NAMED, WHEREVER IT STANDS, by this file's own count of an exchange. A man he could take on that square before the
   wrong move is counted only for what taking it pays more now, and what they take on another square after it (the exchange or more) is off it. v: the most he wins so, s: the move. */
const matOf=(b,me)=>{let n=0;for(const R of b)for(const y of R)if(y&&y.t!=='k')n+=(y.c===me?1:-1)*V[y.t];return n;};
function elsewhere(g,g3){const me=g.turn,b={v:0,s:'',t:null};for(const o of E.getLegal(g3)){const t=g3.board[o.tr][o.tc],y=t?t.t:o.epCap?'p':null;if((!y&&!o.promo)||(o.promo&&!/q/i.test(o.promo)))continue;
    const g4=E.makeMove(g3,o);let v=matOf(g4.board,me)-matOf(g3.board,me)-T.swap(E,g4,o.tr,o.tc);if(v<=b.v)continue;const was=g.board[o.tr][o.tc];
    if(was&&was.c!==me&&was.t===y){let p=0;for(let i=0;i<8;i++)for(let j=0;j<8;j++){const z=g.board[i][j];if(z&&z.c===me&&T.hits(g.board,i,j,o.tr,o.tc))p=Math.max(p,V[y]-T.swap(E,{...g,board:E.applyMove(g.board,{fr:i,fc:j,tr:o.tr,tc:o.tc}),turn:opp(me),ep:null},o.tr,o.tc));}v-=p;if(v<=b.v)continue;}
    let r=0;for(const z of E.getLegal(g4)){const q=g4.board[z.tr][z.tc];if(!q||(z.tr===o.tr&&z.tc===o.tc)||V[q.t]<3)continue;const n=V[q.t]-T.swap(E,E.makeMove(g4,z),z.tr,z.tc);if(n>r&&n>=2)r=n;}v-=r;   // and what they take on another square after it: 'dxe5' wins no knight where Qxh7 comes next
    if(v>b.v){b.v=v;b.s=bare(E.toSAN(g3,o,g4.board));b.t=y&&!o.promo&&v===V[y]?y:null;}}return b;}
/* p: the later moves the count is in doubt about: at every move of his after the first, each capture and check that is not the answer, and each capture of theirs after it that takes a piece (or a new queen)
   where this file's count finds that he takes back as much, or all but half a piece, on another square at once. It asks nothing of the app but the rules of chess, so what the app says cannot thin it out.
   gates/record-natural-wrong-moves.js --later writes the engine's score after each of those captures into gates/fixtures/550-later-moves.json. */
const LATER=process.env.CT_G550_LATER||path.join(__dirname,'..','fixtures','550-later-moves.json'),uci=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
const atMove=(p,k)=>{let g=E.fromFEN(p.fen);for(let i=0;i<k;i++){g=E.makeMove(g,E.findMoveBySAN(g,p.sol[i]));g=E.makeMove(g,E.findMoveBySAN(g,p.reply[i]));}return g;};
function laterDoubt(PZ){const rows=[];let tried=0;for(const p of PZ)for(let k=1;k<p.sol.length;k++){const g=atMove(p,k),ok=[p.sol[k]].concat((p.also&&p.also[k])||[]).map(bare);
    for(const m of E.getLegal(g)){if(m.promo&&!/q/i.test(m.promo))continue;const ng=E.makeMove(g,m),san=bare(E.toSAN(g,m,ng.board)),st=E.getStatus(ng),tk=g.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null);if(ok.includes(san)||(st!=='playing'&&st!=='check')||!(tk||m.promo||st==='check'))continue;tried++;const tv=tk?V[tk.t]:0;
      for(const c of E.getLegal(ng)){const on=ng.board[c.tr][c.tc];if(!on||V[on.t]<3||(c.promo&&!/q/i.test(c.promo)))continue;const g3=E.makeMove(ng,c),s3=E.getStatus(g3);if(s3!=='playing'&&s3!=='check')continue;
        const worth=m.promo&&c.tr===m.tr&&c.tc===m.tc?1:V[on.t],back=T.swap(E,g3,c.tr,c.tc);if(worth-tv<1)continue;const e=elsewhere(g,g3);if(e.v>back&&tv+e.v>=(worth>=3?2.5:1))rows.push({id:p.id,k,m:uci(m),c:uci(c),v:e.v,fen:E.toFEN(g3)});}}}
  return {rows,tried};}
// what is wrong with one line, clause by clause; met counts what was looked at
function judge(x,met){const out=[],bad=(k,why)=>out.push({k,why}),n=(k)=>{met[k]=(met[k]||0)+1;};const {g,ng,m,t}=x,me=g.turn,them=opp(me),tv=x.took?V[x.took.t]:0;let q;
  const capture=(k,X,c)=>{   // a capture that is named: is the piece lost, and would they take it
    const on=ng.board[c.tr][c.tc],g3=E.makeMove(ng,c),here=c.tr===m.tr&&c.tc===m.tc;if(!on||on.c!==me||on.t!==PT[X]){bad(k,'no '+X+' of his stands there');return null;}
    const back=T.swap(E,g3,c.tr,c.tc),lose=V[on.t]-back-tv;n('named');if(mateIn1(g3))bad('mate-after','after '+bare(E.toSAN(ng,c,g3.board))+' there is mate in one');
    const a=E.findMoveBySAN(g3,x.p.sol[0]);if(a&&E.getStatus(E.makeMove(g3,a))==='checkmate')bad('answer-after','the answer '+x.p.sol[0]+' still mates');
    const s=x.w.caps&&x.w.caps[T.uciOf(E,c)];if(s==null)n('no-score');else{n('scored');const cpA=typeof s==='string'?(s[1]==='-'?-1000:1000):s,cpV=x.w.mate!=null?(x.w.mate>0?-1000:1000):-x.w.cp;if(chance(cpA)-chance(cpV)>=20)bad('their-mistake','the engine: '+(cpV/100)+' before the capture, '+(cpA/100)+' after it');}
    /* o: he wins it back at once on another square (the count), and the engine's own score after that capture agrees: it stands so much above the men that are left */
    const e=elsewhere(g,g3),agree=typeof s==='number'&&s/100-matOf(g3.board,me)>=e.v-1.5,worth=/=/.test(x.san)&&here?1:V[on.t];if(e.v>back){n('won-elsewhere');if(tv+e.v>=(worth>=3?2.5:1)&&agree&&!/^gives up/.test(t))bad('won-back','after '+bare(E.toSAN(ng,c,g3.board))+' he has '+e.s+', worth '+e.v+', and the engine\'s score after it is '+s/100);}
    if(worth===1&&on.t!=='p')bad('a-pawn-called-a-queen','the new '+on.t+' on '+E.rc2sq(c.tr,c.tc)+' was a pawn');
    return {on,back,lose,here,by:ng.board[c.fr][c.fc].t,e};};
  const find=(paren,by,sq)=>paren?replyOf(ng,paren):E.getLegal(ng).find(c=>c.tr===m.tr&&c.tc===m.tc&&E.rc2sq(c.fr,c.fc)===sq&&ng.board[c.fr][c.fc].t===PT[by]);
  const CAP='(?: \\((\\S+)\\)|: the (\\w+) on ([a-h][1-8]) takes back)$';
  if((q=new RegExp('^allows mate'+CAP).exec(t))){n('mate');const c=q[2]==='king'?E.getLegal(ng).find(z=>z.tr===m.tr&&z.tc===m.tc&&ng.board[z.fr][z.fc].t==='k'):find(q[1],q[2],q[3]);if(!c||E.getStatus(E.makeMove(ng,c))!=='checkmate')bad('mate',(q[1]||q[3])+' is no mate');return out;}
  if((q=/^allows mate in (\d+) \((\S+)\)$/.exec(t))){n('mate-in');if(x.w.mate!==+q[1]||bare(q[2])!==bare(E.toSAN(ng,E.uciToMove(ng,x.w.pv[0]),E.applyMove(ng.board,E.uciToMove(ng,x.w.pv[0])))))bad('mate-in','the engine: '+(x.w.mate!=null?'mate '+x.w.mate:'no mate'));return out;}
  if((q=new RegExp('^(hangs|drops) the '+PN+CAP).exec(t))){n('loss');const c=find(q[3],q[4],q[5]);if(!c){bad('loss','no such capture');return out;}const z=capture('loss',q[2],c);if(!z)return out;
    if((q[1]==='hangs')!==z.here)bad('loss','the piece '+(z.here?'':'did not ')+'just moved');if(z.lose<1)bad('trade-called-a-loss','counted '+z.lose+': '+(x.took?'it took a '+x.took.t+', ':'')+'and '+z.back+' comes back');
    else if(V[z.on.t]-z.lose>=3)bad('what-came-back','worth '+(V[z.on.t]-z.lose)+' comes back for it and the line does not say so');return out;}
  if((q=new RegExp('^loses the pawn'+CAP).exec(t))){n('new-queen');const c=find(q[1],q[2],q[3]);if(!c){bad('loss','no such capture');return out;}const z=capture('loss',E.PNAME[ng.board[m.tr][m.tc].t],c);if(!z)return out;out.splice(0,out.length,...out.filter(y=>y.k!=='a-pawn-called-a-queen'));
    if(!m.promo||!z.here)bad('loss','the man taken was no new queen');if(z.back+tv>=1)bad('trade-called-a-loss',(z.back+tv)+' comes back for a pawn');return out;}
  if((q=new RegExp('^gives up the '+PN+' for ((?:an?|two) \\w+(?:(?:,| and) (?:an?|two) \\w+)*)'+CAP).exec(t))){n('given-up');const c=find(q[3],q[4],q[5]);if(!c){bad('given-up','no such capture');return out;}const z=capture('given-up',q[1],c);if(!z)return out;
    const names=[];for(const y of q[2].split(/, | and /)){const k=/^(an?|two) (\w+?)s?$/.exec(y);for(let i=0;i<(k[1]==='two'?2:1);i++)names.push(PT[k[2]]);}const got=[].concat(x.took?[x.took.t]:[],z.back>0?[z.by]:z.e.t&&tv<3?[z.e.t]:[]);   /* o: or the man he takes for nothing on another square */
    if(z.lose<1||(z.back<=0&&z.e.t&&tv<3&&V[z.on.t]-tv-z.e.v<1))bad('trade-called-a-loss','counted '+z.lose+', and '+z.e.v+' elsewhere');if(names.sort().join('')!==got.sort().join(''))bad('given-up','says '+names.join('+')+', what comes back is '+(got.join('+')||'nothing'));return out;}
  if((q=new RegExp('^only trades (?:'+PN+'s|the '+PN+' for an? '+PN+')$').exec(t))){n('trade');const on=ng.board[m.tr][m.tc],X=PT[q[1]||q[2]],Y=PT[q[1]||q[3]];if(!on||on.t!==X||!x.took||x.took.t!==Y){bad('trade','the '+(on&&on.t)+' took '+(x.took?x.took.t:'nothing'));return out;}
    const cs=E.getLegal(ng).filter(c=>c.tr===m.tr&&c.tc===m.tc);const even=cs.filter(c=>V[X]-T.swap(E,E.makeMove(ng,c),m.tr,m.tc)-tv===0&&T.swap(E,E.makeMove(ng,c),m.tr,m.tc)===0);if(!even.length||T.swap(E,ng,m.tr,m.tc)!==V[X]||V[X]!==tv)bad('trade','counted '+(V[X]-tv)+', they win '+T.swap(E,ng,m.tr,m.tc)+' there');
    n('named');if(even.length&&even.every(c=>mateIn1(E.makeMove(ng,c))))bad('mate-after','whoever takes back is mated in one');if(x.v!=null&&x.v<=-1.5)bad('trade-that-loses','the score after it is '+x.v+' for him');return out;}
  if((q=/^lets the (win|lead|mate) go: (?:after \S+ )?(?:the game is (level)|you are (still )?([a-z ]+))$/.exec(t))){n('let-go');const rn=/ go: after (\S+) /.exec(t),e=x.w.pv&&E.uciToMove(ng,x.w.pv[0]);if(rn&&(!e||bare(rn[1])!==bare(E.toSAN(ng,e,E.applyMove(ng.board,e)))||bare(rn[1])===bare(x.san)))bad('let-go',rn[1]+' is not the engine\'s reply, or is spelt as the move');const mt=/mate in/i.test(x.p.goal||''),b=mt?99:x.b;if((q[1]==='mate')!==mt)bad('let-go','a '+(mt?'mate':'win')+' is what the answer has');if(b<1.5||(!mt&&(q[1]==='win')!==(b>=3)))bad('let-go','the position was '+b);
    if(q[3]?x.v<1.5:x.v>=1.5)bad('let-go','the score after it is '+x.v);if((q[2]||q[4])!==band(x.v))bad('let-go','says '+(q[2]||q[4])+' at '+x.v);return out;}
  if(t==='mates too, but there is a quicker mate'){n('slower-mate');if(!(x.w.mate<0&&1-x.w.mate>x.p.sol.length))bad('slower-mate','the engine: mate '+x.w.mate+', the answer needs '+x.p.sol.length);return out;}
  if((q=new RegExp('^misses their '+PN+' on ([a-h][1-8])$').exec(t))){n('misses');const y=at(g,q[2]);let gg=g,takes=false;for(let k=0;k<x.p.sol.length&&!takes;k++){const s=E.findMoveBySAN(gg,x.p.sol[k]);if(!s)break;takes=E.rc2sq(s.tr,s.tc)===q[2]&&T.takes(gg,s)===PT[q[1]];gg=E.makeMove(gg,s);const r=(x.p.reply||[])[k]&&E.findMoveBySAN(gg,x.p.reply[k]);if(!r)break;gg=E.makeMove(gg,r);}
    if(!y||y.c!==them||y.t!==PT[q[1]])bad('misses','no '+q[1]+' of theirs on '+q[2]);else if(!takes)bad('misses','the answer never takes it there');else if(E.rc2sq(m.tr,m.tc)===q[2])bad('misses','the wrong move took it');return out;}
  if(t==='is not a check, and the mate needs one now'){n('no-check');const s=E.findMoveBySAN(g,x.p.sol[0]);if(E.isInCheck(ng.board,them)||!E.isInCheck(E.makeMove(g,s).board,them))bad('no-check','it is a check, or the answer is none');return out;}
  if((q=/^(?:keeps you ([a-z ]+), but there is more to win|(?:only )?leaves (?:you|the game) ([a-z ]+))$/.exec(t))){n('standing');if((q[1]||q[2])!==band(x.v)||x.b-x.v<0.5)bad('standing','from '+x.b+' to '+x.v);return out;}
  // the engine's reply
  if((q=/^allows (?:the (\w+) on ([a-h][1-8]) to take back|(\S+?))(?:, (.*?))?(?:(?:,? and (?:leaves you|then you are)|: you are) ([a-z ]+))?$/.exec(t))){n('reply');const u=x.w.pv&&E.uciToMove(ng,x.w.pv[0]),rs=u&&bare(E.toSAN(ng,u,E.applyMove(ng.board,u)));if(!u||(q[3]?bare(q[3])!==rs:E.rc2sq(u.fr,u.fc)!==q[2])){bad('reply','the engine answers '+rs);return out;}
    if(q[5]){n('reply-standing');if(q[5]!==band(x.v))bad('reply-standing','says '+q[5]+' at '+x.v);if(!/: you are /.test(t)&&/losing$/.test(q[5])!==/ then you are /.test(t))bad('reply-standing','not in plain words: '+t);}
    if(!q[4])return out;const g3=E.makeMove(ng,u),b3=g3.board,cap=T.takes(ng,u),mv=ng.board[u.fr][u.fc].t,sq=E.rc2sq(u.tr,u.tc),chk=E.isInCheck(b3,me),tb=!!x.took&&u.tr===m.tr&&u.tc===m.tc,netOn=(cap?V[cap]:0)-T.swap(E,g3,u.tr,u.tc);let c=q[4],z;
    if(/ with check$/.test(c)){if(!chk)bad('reply-check','it is no check');c=c.replace(/ with check$/,'');}
    if((z=/^(?:(.*?), )?a discovered check$/.exec(c))){n('discovered');if(!chk)bad('reply-check','it is no check');c=z[1]||'';if(!c)return out;}
    if((z=new RegExp('^a check that also hits your '+PN+' on ([a-h][1-8])$').exec(c))){n('check-and-hit');const hit=[];for(let r=0;r<8;r++)for(let k=0;k<8;k++){const y=b3[r][k];if(y&&y.c===me&&T.hits(b3,u.tr,u.tc,r,k))hit.push([y.t,E.rc2sq(r,k)]);}
      if(!chk||!hit.some(h=>h[0]==='k'))bad('fork','the piece that moved gives no check');if(!hit.some(h=>h[0]===PT[z[1]]&&h[1]===z[2]))bad('fork','it does not hit the '+z[1]+' on '+z[2]);else if(hit.some(h=>h[0]!=='k'&&V[h[0]]>V[PT[z[1]]]))bad('fork','it hits a dearer one: '+hit.join(' '));return out;}
    if((z=/^(?:(.*?), )?a (check and a fork|fork)$/.exec(c))){n('fork');const hit=[];for(let r=0;r<8;r++)for(let k=0;k<8;k++){const y=b3[r][k];if(y&&y.c===me&&T.hits(b3,u.tr,u.tc,r,k)&&(y.t!=='p'||z[2]!=='fork'))hit.push(y.t);}if(hit.length<2)bad('fork','the moved piece attacks '+hit.length);if((z[2]!=='fork')!==chk)bad('fork',chk?'it is a check too':'it is no check');c=z[1]||'';if(!c)return out;}
    if((z=new RegExp('^winning the '+PN+'(?: for an? '+PN+')?$').exec(c))){n('winning');const net=netOn-(tb?V[x.took.t]:0);if(cap!==PT[z[1]])bad('winning','it takes '+(cap||'nothing'));else if(net<1)bad('take-back-called-a-win','it takes back: counted '+net+' with what the wrong move took');
      else if(tb&&V[x.took.t]>=3?PT[z[2]]!==x.took.t:!!z[2])bad('winning','what it is won for: the wrong move took '+(x.took?x.took.t:'nothing'));return out;}
    if((z=/^winning (a pawn|two pawns|the exchange|a piece|a rook|the queen|an? \w+ for .+)$/.exec(c))||(z=/^then (\S+) wins (.+)$/.exec(c))){n('line-wins');const W=T.lineWins(E,ng,x.w.pv,0,x.took?[x.took.t]:[]);if(!(W.a.net>=1||W.b.net>=1))bad('line-wins','counted '+W.a.net+' where it settles, '+W.b.net+' at its end');return out;}
    if((z=new RegExp('^taking your '+PN+'$').exec(c))){n('taking');if(cap!==PT[z[1]])bad('taking','it takes '+(cap||'nothing'));else if(tb&&netOn-V[x.took.t]<1)bad('take-back-called-a-win','it takes back what was swapped');return out;}
    if((z=new RegExp('^(?:trading (?:'+PN+'s|their '+PN+' for your '+PN+')|an? '+PN+' for an? '+PN+')$').exec(c))){if(z[4]){z[2]=z[4];z[3]=z[5];}n('trading');const X=PT[z[1]||z[3]],Y=PT[z[1]||z[2]];const swapped=tb&&x.took.t===X&&cap===X&&netOn-V[x.took.t]===0;if(cap!==X||!(swapped||(mv===Y&&T.swap(E,g3,u.tr,u.tc)>0)))bad('trading','it takes '+(cap||'nothing')+' with a '+mv);return out;}
    if(c==='taking back'){n('taking');if(!tb)bad('taking','the wrong move took nothing there');return out;}
    if((z=/^a new (queen|rook|bishop|knight)$/.exec(c))){n('promotes');if(!u.promo||String(u.promo).toLowerCase()!==PT[z[1]])bad('promotes','it is no such promotion');return out;}
    if((z=new RegExp('^(?:(?:which|a check that) (?:hits|chases)|(hitting|chasing)) the '+PN+' (?:on|off) ([a-h][1-8])$').exec(c))){n('hits');const y=at(g3,z[3]);if(!y||y.c!==me||y.t!==PT[z[2]])bad('hits','no '+z[2]+' of his on '+z[3]);else{const [r,k]=[8-(+z[3][1]),'abcdefgh'.indexOf(z[3][0])];let any=0;for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(b3[i][j]&&b3[i][j].c===them&&T.hits(b3,i,j,r,k))any++;if(!any)bad('hits','nothing of theirs attacks it');}return out;}
    if((z=new RegExp('^(?:(?:which|a check that) pins|pinning) the '+PN+' to the (king|queen|rook|bishop|knight)$').exec(c))){n('pins');const w2=T.moveSays(E,'pins your '+z[1]+' to the '+z[2],ng,u,g3,null,null);if(w2)bad('pins',w2);return out;}
    bad('unread','"'+c+'"');return out;}
  bad('unread','"'+t+'"');return out;}

module.exports={first,judge,pack,band,chance,laterDoubt,atMove,matOf};
if(require.main!==module)return;
L.run(async()=>{
  L.note('source: chess.jsx '+E.SOURCE_MD5+(process.env.CT_SRC?' (CT_SRC '+process.env.CT_SRC+')':'')+'; bundle '+(process.env.CT_APP||'app.js'));
  let N=null;try{N=JSON.parse(fs.readFileSync(REC,'utf8'));}catch(e){}
  const PZ=pack(),part=PART?PART.split('-').map(Number):[0,PZ.length];if(PART)L.note('550 NARROWED by CT_G550_PART='+PART+': puzzles '+part[0]+' to '+(part[1]-1)+' of '+PZ.length+' only - this run cannot stand for the gate');
  const rows=[],met={},wrong=[];let missing=0;const t0=Date.now();
  for(const p of PZ.slice(part[0],part[1])){const r=N&&N.puzzles[p.id];if(!r||r.sol!==p.sol[0]){missing++;continue;}const g=E.fromFEN(p.fen),b=r.base.mate!=null?(r.base.mate>0?99:-99):r.base.cp/100;
    for(const w of r.wrong){if(w.cp==null&&w.mate==null)continue;const x=first(p,g,w,b);x.say='\u2717 '+x.san+' '+(x.t||"isn't it")+'.';rows.push(x);if(x.t)for(const c of judge(x,met))wrong.push({k:c.k,t:p.id+' '+x.san+' (the answer '+p.sol[0]+'): "'+x.t+'" - '+c.why});}}
  const n=(...ks)=>ks.reduce((s,k)=>s+(met[k]||0),0),is=(...ks)=>wrong.filter(c=>ks.includes(c.k)).map(c=>c.k+': '+c.t);
  if(/node/.test(ARMS)){
  const by={};for(const x of rows){const k=x.how+(x.kind?' '+x.kind:'');by[k]=(by[k]||0)+1;}
  L.say(!!N&&missing===0&&(PART||rows.length>=2000),'TC-PZ22a DENOMINATOR the record holds every puzzle of the pack: '+(PZ.length-missing)+' of '+PZ.length+', '+rows.length+' natural wrong moves read in '+Math.round((Date.now()-t0)/1000)+' s',{by,missing});
  L.say(PART||['named','scored','loss','trade','given-up','mate','reply','let-go','winning','taking','trading','misses'].every(k=>met[k]>0),'TC-PZ22a DENOMINATOR lines of every kind are among them',met);
  // l, the part Node can read: the two lines of the pack that took three rows of the bubble on his phone (the screen arm measures every line)
  {const Q=rows.filter(x=>/ your queen\b/.test(x.say)),wide=Q.filter(x=>/, and then /.test(x.say)&&x.say.length>73).map(x=>x.say);L.say(wide.length===0&&(PART||Q.length>=20),'TC-PZ22l no line that takes his queen is over 73 letters with ", and then you are losing" behind it ('+Q.length+' take her, '+wide.length+' too long)',wide.slice(0,6));}
  const claim=(id,words,cnt,...ks)=>{const b=is(...ks);L.say(b.length===0&&(PART||cnt>0),id+' '+words+' ('+cnt+' read, '+b.length+' wrong)',b.slice(0,8));};
  claim('TC-PZ22b','no even trade is called a loss, and what comes back for a piece given up is named',n('loss','given-up'),'loss','trade-called-a-loss','what-came-back','given-up');
  claim('TC-PZ22c','what is said to be only a trade is even, those two pieces, and nothing more is taken back there',n('trade'),'trade');
  claim('TC-PZ22c','a trade is called only a trade where it leaves him no worse than slightly worse',n('trade'),'trade-that-loses');
  claim('TC-PZ22d','no capture is named that allows mate in one or leaves the answer mating',n('named'),'mate-after','answer-after');
  claim('TC-PZ22d','no capture is named that would be a mistake for them: the engine\'s score after it ('+n('no-score')+' of them have none)',n('scored'),'their-mistake');
  claim('TC-PZ22e','the engine\'s reply is the one it gave, and does what it is said to do',n('reply','mate','mate-in'),'reply','reply-standing','reply-check','fork','winning','taking','trading','promotes','hits','pins','line-wins','mate','mate-in');
  claim('TC-PZ22e','a piece taken back is never called a piece won',n('winning','taking'),'take-back-called-a-win');
  claim('TC-PZ22f','a move that lets the win or the mate go says so, and the standing it says is the score\'s',n('let-go','slower-mate','standing'),'let-go','slower-mate','standing');
  {const m2=(x)=>/mate in/i.test(x.p.goal||''),went=rows.filter(x=>x.how!=='board'&&(m2(x)||x.b>=1.5)&&x.v<1.5&&!/^(allows|lets the (win|lead|mate) go)/.test(x.t)),band2=rows.filter(x=>(m2(x)||x.b>=1.5)&&x.v<1.5&&/^allows \S+ and (leaves you|then you are) /.test(x.t));
   L.say(went.length===0&&band2.length===0,'TC-PZ22f wherever the win went, the line says that or names what their reply does ('+went.length+' say neither, '+band2.length+' give only the reply and the standing)',went.concat(band2).slice(0,6).map(x=>x.p.id+' '+x.say));}
  /* x.b the answer's score and x.v the wrong move's, both from his side: a move the engine's look likes as well as the answer, or better (g820 Nxa2, 0.20 beside -0.39), has nothing wrong to name */
  {const none=rows.filter(x=>!x.t),far=none.filter(x=>!(x.b-x.v<0.5||(x.v>=99&&1-x.w.mate<=x.p.sol.length)));
   L.say(far.length===0&&(PART||none.length<rows.length*0.05),'TC-PZ22g every wrong move gets a reason on the first try, but where the engine sees it less than half a pawn behind the answer: '+none.length+' of '+rows.length+' get none',far.slice(0,6).map(x=>x.p.id+' '+x.san+' from '+x.b+' to '+x.v));
   L.note('no reason on the first try: '+none.map(x=>x.p.id+' '+x.san+' ('+x.b+' to '+x.v+')').join(', '));}
  claim('TC-PZ22h','what the second try says, and the first where nothing else is found, stands on the board',n('misses','no-check'),'misses','no-check');
  claim('TC-PZ22i','every line is read by the judge',rows.length,'unread');

  // j: the audit's own examples, found in the pack by their position (B3-03: six moves that take something; B3-04: six captures nobody would make; B3-10: two moves that let the win go)
  {const EX=[['3r4/pk6/bpnbQ1r1/2q5/8/P1P1B3/2P3PP/R2R3K w','Bxc5','takes a queen'],['r1bq1rkb/pp2pp1p/6pB/3N4/8/5B2/Pn2QPPP/R4RK1 w','Bxf8','takes a rook'],['r1bq2k1/pp1nbr1p/2p1pn1p/2Pp1pN1/3P4/2N4P/PPQ1PP2/R3KBR1 w','Nxf7+','takes a rook'],
      ['5r1k/5rp1/p7/1b2B2p/1P1P1Pq1/2R3Q1/P3p1P1/2R3K1 b','Qxg3','only trades queens'],['7k/ppp3rr/1b1p4/4pQ2/4P1q1/P2P2B1/1PP1RP1P/R5K1 b','Qxf5','only trades queens'],['r2qk2r/p1p1bppp/1pn1pn2/2Pp1b2/3P4/P1NBPN2/1P3PPP/R1BQK2R w','Bxf5','only trades bishops'],
      ['rnb1k2r/p2pppbp/6p1/1q2P3/3P4/2Q2N2/PP3PPP/R1B1K2R w','Bh6','mate is still there'],['4r1k1/1pp2ppp/1b2b3/3q4/Q2Pn3/5N2/4BPPP/B4RK1 w','Ng5','mate is still there'],['8/pp3Q1p/1n2B1pk/8/5PPq/7P/PPP5/2K5 b','Nd7','mate is still there'],['6k1/5ppp/4b3/4P3/2pQ1P2/4K1P1/r6P/3B3q w','Bb3','mate is still there'],
      ['r5rk/1p4bp/2b3pN/2P4q/1P2R3/P4pP1/5P1P/2R2BK1 w','Bh3','mate is still there'],['k5r1/pp3R2/4p2p/n2pP2P/2pPn2N/Pq2B1P1/6NK/5R2 w','Rg7','mate is still there'],['2r5/p4pk1/1p2pqp1/3b4/6Q1/1P4N1/P1r2PPP/1R3RK1 w','Rbd1','misses their queen on f6'],['r1b2r2/pp2bpkp/1qn1p2p/3pP3/3P4/5NN1/PP1QBPPP/R3K2R b','Qb4','misses their queen on d2']];
    const seen=[],off=[];for(const [f,mv,want] of EX){const p=PZ.find(y=>y.fen.startsWith(f));if(!p){off.push(f+' is not in the pack');continue;}const g=E.fromFEN(p.fen),m=E.findMoveBySAN(g,mv);const best=E.findMoveBySAN(g,p.sol[0]);
      const said={puzzle:(E.wrongWhy(g,m,{sol:p.sol,reply:p.reply||[]})||{}).text||'',lesson:(E.wrongWhy(g,m)||{}).text||'',drill:E.drillVerdict(g,best,m,'')};seen.push(p.id+' '+mv+': '+(said.puzzle||'(the engine is asked)'));
      for(const k of Object.keys(said))if(/hangs|drops|gives up/.test(said[k]))off.push(p.id+' '+mv+' ('+want+'), '+k+': '+said[k]);
      if(/^only/.test(want)&&(said.puzzle!==want||said.lesson!==want||!said.drill.endsWith(mv+' '+want+'.')))off.push(p.id+' '+mv+': '+JSON.stringify(said)+', wanted "'+want+'"');
      if(/^misses/.test(want)&&E.pzMissNote(p,g,m)!==want)off.push(p.id+' '+mv+': the second try says "'+E.pzMissNote(p,g,m)+'", wanted "'+want+'"');}
    L.say(off.length===0&&seen.length===EX.length,'TC-PZ22j the audit\'s '+EX.length+' examples: no trade and no capture that allows mate is called a loss, in Puzzles, in the drill and in a lesson, and the even trades say so ('+off.length+' wrong)',off.length?off:seen);}

  // o: what he wins back at once elsewhere. [id, his move (0 the first), the wrong move, what the board alone says of it or '' for nothing, the whole first try where the record has it]
  {const EX=[['g33',0,'Qxe6','','lets the win go: after Qxh2+ you are losing'],['g236',0,'Bxa6','','lets the win go: after bxa6 you are losing'],['g458',0,'Nxc3','','lets the lead go: after Nxf4 you are losing'],['g653',0,'Rxe6','','lets the win go: after Qf7 you are slightly worse'],
      ['g476',0,'Be2','','lets the win go: after Rxe2 the game is level'],['g545',0,'Re1+','','lets the win go: after Rxe1 the game is level'],['g708',0,'Rxg7+','','lets the win go: after Kxg7 the game is level'],
      ['g1',0,'Rc5','','lets the mate go: after Rxd3 the game is level'],['g763',0,'Bg4','','lets the lead go: after Nxe5 you are losing'],   // the engine's reply takes a man, and he takes one as dear: it is not 'winning the knight', nor 'taking your queen'
      ['g441',0,'Rxc3','','allows Nxc3, taking your rook, and then you are completely losing'],['g486',0,'Qf6','','allows gxf6, taking your queen, and then you are losing'],   // a part of it comes back: it is taken, and not won
      ['g421',0,'Qxe7+','gives up the queen for a bishop and a knight (Nxe7)'],['g831',1,'Qxd5','gives up the queen for a knight (cxd5)'],['g625',2,'Qe8+',''],   // true as it is, though the checks then draw, or a pawn's trick wins the exchange; and not where their queen falls too
      ['g236',1,'Bxa6',''],['g427',1,'Rxa6',''],['g823',1,'Re8+',''],['g446',1,'Bxb7','gives up the queen for a rook and a pawn (Qxe2)'],
      ['g504',2,'f8=Q+','loses the pawn (Rxf8)'],['g587',1,'g1=Q+','loses the pawn (Rxg1)'],['g836',1,'d8=Q+','loses the pawn (Rxd8)'],
      // and what is really lost is still said to be: he has a take of his own after it, but theirs comes first, or it was his before
      ['g616',0,'Nxa3','drops the rook (Rxc7)'],['g266',0,'Bf4','drops the rook (Qxa1)'],['g378',1,'Qxa6','hangs the queen (bxa6)'],['g821',1,'Qg1+','hangs the queen (Rxg1)']];
    const off=[];for(const [id,k,mv,want,whole] of EX){const p=PZ.find(y=>y.id===id);if(!p){off.push(id+' is not in the pack');continue;}let g=E.fromFEN(p.fen);for(let i=0;i<k;i++){g=E.makeMove(g,E.findMoveBySAN(g,p.sol[i]));g=E.makeMove(g,E.findMoveBySAN(g,p.reply[i]));}
      const m=E.findMoveBySAN(g,mv);if(!m){off.push(id+' '+mv+' is no move there');continue;}const t=(E.wrongWhy(g,m,{sol:p.sol.slice(k),reply:(p.reply||[]).slice(k)})||{}).text||'';if(t!==want)off.push(id+' move '+(k+1)+' '+mv+': "'+t+'", wanted "'+want+'"');
      if(whole){const x=rows.find(y=>y.p.id===id&&bare(y.san)===bare(mv));if(x&&x.t!==whole)off.push(id+' '+mv+' on the first try: "'+x.t+'", wanted "'+whole+'"');if(!x&&!PART)off.push(id+' '+mv+' is not in the record');}}
    L.say(EX.length===25&&off.length===0,'TC-PZ22o the reader\'s finds and what must stay, '+EX.length+' wrong moves by position: no man is lost that is won back at once, a new queen is the pawn it was, and what is really lost is said ('+off.length+' wrong)',off.slice(0,8));
    claim('TC-PZ22o','no man is called lost that he wins back at once elsewhere, by the count and the engine\'s score after the capture',n('won-elsewhere'),'won-back','a-pawn-called-a-queen');}

  // p: the later moves the count is in doubt about, each with the engine's score after the capture
  {let R=null;try{R=JSON.parse(fs.readFileSync(LATER,'utf8'));}catch(e){}const D=laterDoubt(PZ.slice(part[0],part[1])),got=new Map((R?R.rows:[]).map(r=>[r.slice(0,4).join(' '),r[4]])),none=[],off=[];let named=0,agreed=0;const saidOf=new Map();
    for(const d of D.rows){const s=got.get([d.id,d.k,d.m,d.c].join(' '));if(s===undefined){none.push(d.id+' move '+(d.k+1)+' '+d.m+' '+d.c);continue;}const p=PZ.find(y=>y.id===d.id),g=atMove(p,d.k),me=g.turn,m=E.uciToMove(g,d.m),ng=E.makeMove(g,m),c=E.uciToMove(ng,d.c),g3=E.makeMove(ng,c);
      const agree=typeof s==='number'?s/100-matOf(g3.board,me)>=d.v-1.5:+String(s).slice(1)>0;if(!agree)continue;agreed++;const k=d.id+d.k+d.m;if(!saidOf.has(k))saidOf.set(k,E.wrongWhy(g,m,{sol:p.sol.slice(d.k),reply:(p.reply||[]).slice(d.k)}));const w=saidOf.get(k);
      if(!w||!/^(hangs|drops|gives up)/.test(w.text)||bare(w.reply)!==bare(E.toSAN(ng,c,g3.board)))continue;named++;if(/^(hangs|drops)/.test(w.text))off.push(d.id+' move '+(d.k+1)+' '+bare(E.toSAN(g,m,ng.board))+' "'+w.text+'": he takes '+d.v+' back at once, and the engine\'s score after it is '+s/100);}
    L.say(!!R&&none.length===0&&(PART||(D.rows.length>=100&&agreed>=20)),'TC-PZ22p DENOMINATOR '+D.tried+' later wrong moves, '+D.rows.length+' captures the count is in doubt about, each with the engine\'s score after it ('+none.length+' have none), and '+agreed+' where it agrees that he wins it back',none.slice(0,6));
    L.say(off.length===0,'TC-PZ22p at a later move too no man is called lost that he wins back at once elsewhere ('+off.length+' are; '+named+' are said to be given up for something)',off.slice(0,8));}

  // k: Tactics: every wrong move of every card, through the card's own line
  {const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n'),i=src.findIndex(l=>l.startsWith('const TACTICS=[')),j=src.findIndex((l,k)=>k>i&&/^\];/.test(l));const cards=Function(src.slice(i,j+1).join('\n')+';return TACTICS;')();const m2={},w2=[];let tried=0,said=0;
    for(const c of cards){const g=E.fromFEN(c.fen);for(const m of E.getLegal(g)){const ng=E.makeMove(g,m),san=E.toSAN(g,m,ng.board);if(bare(san)===bare(c.san)||E.getStatus(ng)==='checkmate')continue;tried++;const line=E.tacWrongLine(c,g,m.fr,m.fc,m.tr,m.tc);
      const q=/^(\S+) ((?:hangs|drops|gives up|only trades|allows) .*)\. Try again\.$/.exec(line);if(!q)continue;said++;const tk=g.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null);
      for(const z of judge({p:{sol:[c.san],reply:[],goal:''},g,m,ng,san,w:{},took:tk?{t:tk.t,tr:m.tr,tc:m.tc}:null,b:null,v:null,t:q[2]},m2))w2.push(c.motif+' '+san+': "'+q[2]+'" - '+z.k+' '+z.why);}}
    L.say(cards.length>=10&&said>0&&w2.length===0,'TC-PZ22k Tactics, every wrong move of every card: no trade is called a loss and no capture is named that allows mate or the answer ('+cards.length+' cards, '+tried+' wrong moves, '+said+' with a reason from the board; '+w2.length+' wrong)',w2.slice(0,6));}
  }
  if(process.env.CT_SRC){L.note('CT_SRC set: the screen arms l to n are skipped');return;}
  if(!/screen/.test(ARMS))return;

  // l, m, n: on the screen. A puzzle is opened by itself: every other one is marked solved, and the Journey's button opens the one that is left.
  const open=async(b,id)=>{await Z.seedSolved(b,PZ.filter(p=>p.id!==id).map(p=>p.id));await Z.startTraining(b);const p=PZ.find(x=>x.id===id);return {p,g:E.fromFEN(p.fen)};};
  const line=async(b)=>{const w=await Z.said(b);return w&&/^\u2717/.test(w.t)?w:null;};
  const until=async(b,ok,ms)=>{const t0=Date.now();let w=null;do{w=await line(b);if(w&&ok(w.t))return w;await b.page.waitForTimeout(150);}while(Date.now()-t0<ms);return w;};
  const play=async(b,g,mv)=>{const m=E.findMoveBySAN(g,mv);await b.move(E.rc2sq(m.fr,m.fc),E.rc2sq(m.tr,m.tc),0);return m;};
  const byFen=(f)=>PZ.find(p=>p.fen.startsWith(f)).id;
  const PLAIN=/isn't it/;
  for(const geo of ['kunal761','se']){const phone=geo==='kunal761';const b=await L.launch(L.geoOpts({geo,name:'pz22-'+geo,store:{ct_pool:'3'}}));await b.open();
    // m: each kind on the board, the line it leaves on the screen
    const CASES=[
      {f:'5r1k/5rp1/p7/1b2B2p/1P1P1Pq1/2R3Q1/P3p1P1/2R3K1 b',mv:'Qxg3',re:/^\u2717 Qxg3 only trades queens\.$/,what:'an even queen trade, at once from the board'},
      {f:'rnb1k2r/p2pppbp/6p1/1q2P3/3P4/2Q2N2/PP3PPP/R1B1K2R w',mv:'Bh6',re:/^\u2717 Bh6 (?:lets the mate go: after \S+ (?:the game is level|you are [a-z ]+)|allows \S+, .+)\.$/,what:'the mate is let go, and no bishop hangs'},
      {f:'2r5/p4pk1/1p2pqp1/3b4/6Q1/1P4N1/P1r2PPP/1R3RK1 w',mv:'Rbd1',re:/^\u2717 Rbd1 lets the (?:win|lead) go: after \S+ (?:the game is level|you are slightly (?:better|worse))\.$/,what:'the win is let go',second:['a3',/^\u2717 a3 misses their queen on f6\. Tap \u{1F441} to see the move\.$/u]},
      {f:'3r4/pk6/bpnbQ1r1/2q5/8/P1P1B3/2P3PP/R2R3K w',mv:'Bxc5',re:/^\u2717 Bxc5 (?:allows|lets) .+\.$/,what:'a bishop that took a queen: the engine\'s reason'},
      {f:'1k1r4/ppp2pb1/4b2p/5qp1/1P3p2/5N2/1P3QPP/R1BrR1K1 w',mv:'Rxd1',wait:/losing|worse/,re:/^\u2717 Rxd1 allows the rook on d8 to take back, trading rooks(?: with check)?(?:, and then|:) you are (?:completely )?losing\.$/,what:'an even trade that loses: at first "only trades rooks", and then what the engine sees'}];
    for(const c of (phone?CASES:CASES.slice(0,2))){let w=null,err='';try{const {g}=await open(b,byFen(c.f));await play(b,g,c.mv);w=await until(b,t=>c.wait?c.wait.test(t):!PLAIN.test(t),9000);}catch(e){err=String(e.message||e).slice(0,160);}
      L.say(!!w&&c.re.test(w.t)&&!/hangs|drops/.test(w.t),'TC-PZ22m '+geo+' '+c.mv+' ('+c.what+') reads "'+(w&&w.t)+'"'+err,w&&{t:w.t,sh:w.sh,ch:w.ch});
      L.say(!!w&&w.painted===w.chars&&!w.over,'TC-PZ22m '+geo+' and every letter of it is painted, over no square of the board ('+(w&&w.painted)+' of '+(w&&w.chars)+')',w);
      if(c.second){let v=null;try{const p=PZ.find(x=>x.fen.startsWith(c.f));await play(b,E.fromFEN(p.fen),c.second[0]);v=await until(b,t=>t.indexOf(c.second[0]+' ')>=0,4000);}catch(e){err=String(e.message||e).slice(0,160);}
        L.say(!!v&&c.second[1].test(v.t),'TC-PZ22n '+geo+' the second try ('+c.second[0]+') says something new and points at the answer: "'+(v&&v.t)+'"'+err,v&&v.t);}}
    // l: the bubble's own type and room, taken from two lines really drawn (a short one, which stands in the header, and a long one), then every line of the arms above wrapped by them
    const read=async()=>b.page.evaluate(()=>{const el=[...document.querySelectorAll('[role=dialog]')].find(e=>getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^\u2717/.test((e.textContent||'').trim()));if(!el)return null;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n=null,k;while((k=w.nextNode()))if(/\S/.test(k.data)&&!k.parentElement.closest('button')){n=k;break;}
      const box=n.parentElement.closest('b')||[el,...el.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||n.parentElement,cs=getComputedStyle(box),q=box.getBoundingClientRect(),icon=el.querySelector('[data-san-piece]');const all=document.createRange();all.selectNodeContents(box);const tops=new Set([...all.getClientRects()].filter(r=>r.height>8&&r.width>0).map(r=>Math.round(r.bottom/6)));
      return {t:(el.textContent||'').replace(/\s+/g,' ').trim(),font:cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily,room:q.width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),lh:parseFloat(cs.lineHeight),lines:Math.max(1,Math.round((box.scrollHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom))/parseFloat(cs.lineHeight))),icon:icon?icon.getBoundingClientRect().width:0};});
    let short=null,long=null,err='';try{let o=await open(b,'g0');await play(b,o.g,'Re7');await until(b,t=>!PLAIN.test(t),4000);short=await read();o=await open(b,'g421');await play(b,o.g,'Qxe7+');await until(b,t=>!PLAIN.test(t),4000);long=await read();}catch(e){err=String(e.message||e).slice(0,160);}
    L.say(!!short&&!!long&&/hangs the rook/.test(short.t)&&long.t.length>50&&short.room>150&&long.room>150,'TC-PZ22l '+geo+' YARDSTICK a short line and a long one are read off the bubble: '+(short&&Math.round(short.room))+' and '+(long&&Math.round(long.room))+' wide'+err,{short,long});
    if(short&&long){const texts=[...new Set(rows.map(x=>x.say))].concat([long.t]);
      const got=await b.page.evaluate(({texts,short,long})=>{const c=document.createElement('canvas').getContext('2d');const wrap=(t,m)=>{c.font=m.font;const sp=c.measureText(' ').width,wd=(w)=>/^[(]?[KQRBN](?:[a-h1-8]|x)/.test(w)?c.measureText(w.replace(/[KQRBN]/,'')).width+Math.max(m.icon,8)+2:c.measureText(w).width;let n=1,x=0;for(const w of t.split(' ')){const q=wd(w);if(x>0&&x+sp+q>m.room){n++;x=q;}else x+=(x>0?sp:0)+q;}return n;};
        return texts.map(t=>{const head=/^(.{1,40}?[.!?])(?:\s+|$)/u.exec(t);return head&&head[0].length===t.length?wrap(t,short):wrap(t,long);});},{texts,short,long});
      const mine=got.pop();texts.pop();const over=texts.map((t,i)=>({t,n:got[i]})).filter(x=>x.n>(phone?2:3)).sort((x,y)=>y.t.length-x.t.length);const hist={};for(const n0 of got)hist[n0]=(hist[n0]||0)+1;
      L.say(mine===long.lines,'TC-PZ22l '+geo+' YARDSTICK the long line wraps here as it does in the bubble ('+mine+' lines counted, '+long.lines+' drawn)',long);
      L.say(over.length===0&&(PART||texts.length>=1000),'TC-PZ22l '+geo+' every line said over the recorded wrong moves is '+(phone?'one line or two':'three lines at most')+' in the bubble ('+texts.length+' different lines, by lines '+JSON.stringify(hist)+'; '+over.length+' longer)',over.slice(0,6));}
    L.say(b.errs.length===0,'TC-PZ22m '+geo+' no app errors',b.errs.slice(0,3));await b.close();}
},'550-a-wrong-move-gets-its-true-reason');
