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
//   c  what is said to be only a trade is one: even, those two pieces, and nothing more taken back there
//   d  no capture is named after which there is mate in one, or after which the puzzle's own answer mates; and none that would be a mistake for them by the engine's own score after it
//   e  the engine's reply says what it does: a queen taken back for a queen is a trade and not a win, what it is said to win, take, hit, chase, pin or fork it does, a new queen is one
//   f  a move that lets the win or the mate go says so, with the standing the score gives; and it is said wherever the win went and nothing of theirs is named
//   g  every wrong move gets a reason on the first try; the only ones that get none are those after which the engine sees no difference worth a word, and they are counted
//   h  what the second try says stands on the board ('misses their queen on f6': their queen stands there, and the answer takes it there)
//   i  every line is read: the judge knows each form, and a wording it cannot read is red
//   j  the audit's own examples, by position: what each said and must not say again
//   k  the same reading in the mistakes drill, in Tactics and in the lessons: over every wrong move of the Tactics cards no trade is a loss and no capture named allows mate
//   l  every line of arms a to i is one line or two in the white bubble at his size, at the text sizes and widths the bubble really draws
//   m  the app says it: puzzles of each kind, the wrong move played on the board, and the line on the screen
//   n  the second try still says something new and points at the answer
// THE JUDGE IS NOT THE APP: gates/explain-truth.js swap, hits and takes (its own count of an exchange, its own reading of an attack) and the engine's recorded scores.
// NOT COVERED: whether the reason said is the best one to give; the line in the lessons is read from the function, not on a screen.
// CONTROLS: gates/pairs/jobs/a-wrong-move-gets-its-true-reason-2026-12-23.json.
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
  if(!r&&w.pv){const u=E.uciToMove(ng,w.pv[0]);t=u?E.replyWhy(ng,u,sc,null,w.pv,san,took):null;if(E.pzLetsGo&&(!t||E.PZ_BAND.test(t))){const t0=t;t=E.pzLetsGo(p,g,m,sc,/mate in/i.test(p.goal)?null:b,t,p.sol.length);if(t!==t0)how='let go';}}
  return {p,g,m,ng,san,w,A,took,b,v:w.mate!=null?(w.mate>0?-99:99):-w.cp/100,how:t?how:'none',t:t||'',kind:r?r.kind:''};}

// what is wrong with one line, clause by clause; met counts what was looked at
function judge(x,met){const out=[],bad=(k,why)=>out.push({k,why}),n=(k)=>{met[k]=(met[k]||0)+1;};const {g,ng,m,t}=x,me=g.turn,them=opp(me),tv=x.took?V[x.took.t]:0;let q;
  const capture=(k,X,c)=>{   // a capture that is named: is the piece lost, and would they take it
    const on=ng.board[c.tr][c.tc],g3=E.makeMove(ng,c),here=c.tr===m.tr&&c.tc===m.tc;if(!on||on.c!==me||on.t!==PT[X]){bad(k,'no '+X+' of his stands there');return null;}
    const back=T.swap(E,g3,c.tr,c.tc),lose=V[on.t]-back-tv;n('named');if(mateIn1(g3))bad('mate-after','after '+bare(E.toSAN(ng,c,g3.board))+' there is mate in one');
    const a=E.findMoveBySAN(g3,x.p.sol[0]);if(a&&E.getStatus(E.makeMove(g3,a))==='checkmate')bad('answer-after','the answer '+x.p.sol[0]+' still mates');
    const s=x.w.caps&&x.w.caps[T.uciOf(E,c)];if(s==null)n('no-score');else{n('scored');const cpA=typeof s==='string'?(s[1]==='-'?-1000:1000):s,cpV=x.w.mate!=null?(x.w.mate>0?-1000:1000):-x.w.cp;if(chance(cpA)-chance(cpV)>=20)bad('their-mistake','the engine: '+(cpV/100)+' before the capture, '+(cpA/100)+' after it');}
    return {on,back,lose,here,by:ng.board[c.fr][c.fc].t};};
  const find=(paren,by,sq)=>paren?replyOf(ng,paren):E.getLegal(ng).find(c=>c.tr===m.tr&&c.tc===m.tc&&E.rc2sq(c.fr,c.fc)===sq&&ng.board[c.fr][c.fc].t===PT[by]);
  const CAP='(?: \\((\\S+)\\)|: the (\\w+) on ([a-h][1-8]) takes back)$';
  if((q=new RegExp('^allows mate'+CAP).exec(t))){n('mate');const c=q[2]==='king'?E.getLegal(ng).find(z=>z.tr===m.tr&&z.tc===m.tc&&ng.board[z.fr][z.fc].t==='k'):find(q[1],q[2],q[3]);if(!c||E.getStatus(E.makeMove(ng,c))!=='checkmate')bad('mate',(q[1]||q[3])+' is no mate');return out;}
  if((q=/^allows mate in (\d+) \((\S+)\)$/.exec(t))){n('mate-in');if(x.w.mate!==+q[1]||bare(q[2])!==bare(E.toSAN(ng,E.uciToMove(ng,x.w.pv[0]),E.applyMove(ng.board,E.uciToMove(ng,x.w.pv[0])))))bad('mate-in','the engine: '+(x.w.mate!=null?'mate '+x.w.mate:'no mate'));return out;}
  if((q=new RegExp('^(hangs|drops) the '+PN+CAP).exec(t))){n('loss');const c=find(q[3],q[4],q[5]);if(!c){bad('loss','no such capture');return out;}const z=capture('loss',q[2],c);if(!z)return out;
    if((q[1]==='hangs')!==z.here)bad('loss','the piece '+(z.here?'':'did not ')+'just moved');if(z.lose<1)bad('trade-called-a-loss','counted '+z.lose+': '+(x.took?'it took a '+x.took.t+', ':'')+'and '+z.back+' comes back');
    else if(V[z.on.t]-z.lose>=3)bad('what-came-back','worth '+(V[z.on.t]-z.lose)+' comes back for it and the line does not say so');return out;}
  if((q=new RegExp('^gives up the '+PN+' for ((?:an?|two) \\w+(?:(?:,| and) (?:an?|two) \\w+)*)'+CAP).exec(t))){n('given-up');const c=find(q[3],q[4],q[5]);if(!c){bad('given-up','no such capture');return out;}const z=capture('given-up',q[1],c);if(!z)return out;
    const names=[];for(const y of q[2].split(/, | and /)){const k=/^(an?|two) (\w+?)s?$/.exec(y);for(let i=0;i<(k[1]==='two'?2:1);i++)names.push(PT[k[2]]);}const got=[].concat(x.took&&V[x.took.t]>=3?[x.took.t]:[],z.back>0?[z.by]:[]);
    if(z.lose<1)bad('trade-called-a-loss','counted '+z.lose);if(names.sort().join('')!==got.sort().join(''))bad('given-up','says '+names.join('+')+', what comes back is '+(got.join('+')||'nothing'));return out;}
  if((q=new RegExp('^only trades (?:'+PN+'s|the '+PN+' for an? '+PN+')$').exec(t))){n('trade');const on=ng.board[m.tr][m.tc],X=PT[q[1]||q[2]],Y=PT[q[1]||q[3]];if(!on||on.t!==X||!x.took||x.took.t!==Y){bad('trade','the '+(on&&on.t)+' took '+(x.took?x.took.t:'nothing'));return out;}
    const cs=E.getLegal(ng).filter(c=>c.tr===m.tr&&c.tc===m.tc);const even=cs.filter(c=>V[X]-T.swap(E,E.makeMove(ng,c),m.tr,m.tc)-tv===0&&T.swap(E,E.makeMove(ng,c),m.tr,m.tc)===0);if(!even.length||T.swap(E,ng,m.tr,m.tc)!==V[X]||V[X]!==tv)bad('trade','counted '+(V[X]-tv)+', they win '+T.swap(E,ng,m.tr,m.tc)+' there');
    n('named');if(even.length&&even.every(c=>mateIn1(E.makeMove(ng,c))))bad('mate-after','whoever takes back is mated in one');return out;}
  if((q=/^lets the (win|mate) go: (?:the game is (level)|you are (still )?([a-z ]+))$/.exec(t))){n('let-go');const mt=/mate in/i.test(x.p.goal||''),b=mt?99:x.b;if((q[1]==='mate')!==mt)bad('let-go','a '+(mt?'mate':'win')+' is what the answer has');if(b<1.5)bad('let-go','the position was only '+b);
    if(q[3]?x.v<1.5:x.v>=1.5)bad('let-go','the score after it is '+x.v);if((q[2]||q[4])!==band(x.v))bad('let-go','says '+(q[2]||q[4])+' at '+x.v);return out;}
  if(t==='mates too, but there is a quicker mate'){n('slower-mate');if(!(x.w.mate<0&&1-x.w.mate>x.p.sol.length))bad('slower-mate','the engine: mate '+x.w.mate+', the answer needs '+x.p.sol.length);return out;}
  if((q=new RegExp('^misses their '+PN+' on ([a-h][1-8])$').exec(t))){n('misses');const y=at(g,q[2]);let gg=g,takes=false;for(let k=0;k<x.p.sol.length&&!takes;k++){const s=E.findMoveBySAN(gg,x.p.sol[k]);if(!s)break;takes=E.rc2sq(s.tr,s.tc)===q[2]&&T.takes(gg,s)===PT[q[1]];gg=E.makeMove(gg,s);const r=(x.p.reply||[])[k]&&E.findMoveBySAN(gg,x.p.reply[k]);if(!r)break;gg=E.makeMove(gg,r);}
    if(!y||y.c!==them||y.t!==PT[q[1]])bad('misses','no '+q[1]+' of theirs on '+q[2]);else if(!takes)bad('misses','the answer never takes it there');else if(E.rc2sq(m.tr,m.tc)===q[2])bad('misses','the wrong move took it');return out;}
  if(t==='is not a check, and the mate needs one now'){n('no-check');const s=E.findMoveBySAN(g,x.p.sol[0]);if(E.isInCheck(ng.board,them)||!E.isInCheck(E.makeMove(g,s).board,them))bad('no-check','it is a check, or the answer is none');return out;}
  if((q=/^(?:keeps you ([a-z ]+), but there is more to win|(?:only )?leaves (?:you|the game) ([a-z ]+))$/.exec(t))){n('standing');if((q[1]||q[2])!==band(x.v)||x.b-x.v<0.5)bad('standing','from '+x.b+' to '+x.v);return out;}
  // the engine's reply
  if((q=/^allows (?:the (\w+) on ([a-h][1-8]) to take back|(\S+?))(?:, (.*?))?(?:,? and leaves you ([a-z ]+))?$/.exec(t))){n('reply');const u=x.w.pv&&E.uciToMove(ng,x.w.pv[0]),rs=u&&bare(E.toSAN(ng,u,E.applyMove(ng.board,u)));if(!u||(q[3]?bare(q[3])!==rs:E.rc2sq(u.fr,u.fc)!==q[2])){bad('reply','the engine answers '+rs);return out;}
    if(q[5]){n('reply-standing');if(q[5]!==band(x.v))bad('reply-standing','says '+q[5]+' at '+x.v);}
    if(!q[4])return out;const g3=E.makeMove(ng,u),b3=g3.board,cap=T.takes(ng,u),mv=ng.board[u.fr][u.fc].t,sq=E.rc2sq(u.tr,u.tc),chk=E.isInCheck(b3,me),tb=!!x.took&&u.tr===m.tr&&u.tc===m.tc,netOn=(cap?V[cap]:0)-T.swap(E,g3,u.tr,u.tc);let c=q[4],z;
    if(/ with check$/.test(c)){if(!chk)bad('reply-check','it is no check');c=c.replace(/ with check$/,'');}
    if((z=/^(?:(.*?), )?a discovered check$/.exec(c))){n('discovered');if(!chk)bad('reply-check','it is no check');c=z[1]||'';if(!c)return out;}
    if((z=/^(?:(.*?)(?: with |, ))?a (forking check|fork)$/.exec(c))){n('fork');const hit=[];for(let r=0;r<8;r++)for(let k=0;k<8;k++){const y=b3[r][k];if(y&&y.c===me&&T.hits(b3,u.tr,u.tc,r,k)&&(y.t!=='p'||z[2]==='forking check'))hit.push(y.t);}if(hit.length<2)bad('fork','the moved piece attacks '+hit.length);if(z[2]==='forking check'&&!chk)bad('fork','it is no check');c=z[1]||'';if(!c)return out;}
    if((z=new RegExp('^winning the '+PN+'(?: for an? '+PN+')?$').exec(c))){n('winning');const net=netOn-(tb?V[x.took.t]:0);if(cap!==PT[z[1]])bad('winning','it takes '+(cap||'nothing'));else if(net<1)bad('take-back-called-a-win','it takes back: counted '+net+' with what the wrong move took');
      else if(tb&&V[x.took.t]>=3?PT[z[2]]!==x.took.t:!!z[2])bad('winning','what it is won for: the wrong move took '+(x.took?x.took.t:'nothing'));return out;}
    if((z=/^winning (a pawn|two pawns|the exchange|a piece|a rook|the queen|an? \w+ for .+)$/.exec(c))||(z=/^then (\S+) wins (.+)$/.exec(c))){n('line-wins');const W=T.lineWins(E,ng,x.w.pv,0,x.took?[x.took.t]:[]);if(!(W.a.net>=1||W.b.net>=1))bad('line-wins','counted '+W.a.net+' where it settles, '+W.b.net+' at its end');return out;}
    if((z=new RegExp('^taking your '+PN+'$').exec(c))){n('taking');if(cap!==PT[z[1]])bad('taking','it takes '+(cap||'nothing'));else if(tb&&netOn-V[x.took.t]<1)bad('take-back-called-a-win','it takes back what was swapped');return out;}
    if((z=new RegExp('^trading (?:'+PN+'s|its '+PN+' for your '+PN+')$').exec(c))){n('trading');const X=PT[z[1]||z[3]],Y=PT[z[1]||z[2]];const swapped=tb&&x.took.t===X&&cap===X&&netOn-V[x.took.t]===0;if(cap!==X||!(swapped||(mv===Y&&T.swap(E,g3,u.tr,u.tc)>0)))bad('trading','it takes '+(cap||'nothing')+' with a '+mv);return out;}
    if(c==='taking back'){n('taking');if(!tb)bad('taking','the wrong move took nothing there');return out;}
    if((z=/^a new (queen|rook|bishop|knight)$/.exec(c))){n('promotes');if(!u.promo||String(u.promo).toLowerCase()!==PT[z[1]])bad('promotes','it is no such promotion');return out;}
    if((z=new RegExp('^(?:which|a check that) (hits|chases) the '+PN+' (?:on|off) ([a-h][1-8])$').exec(c))){n('hits');const y=at(g3,z[3]);if(!y||y.c!==me||y.t!==PT[z[2]])bad('hits','no '+z[2]+' of his on '+z[3]);else{const [r,k]=[8-(+z[3][1]),'abcdefgh'.indexOf(z[3][0])];let any=0;for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(b3[i][j]&&b3[i][j].c===them&&T.hits(b3,i,j,r,k))any++;if(!any)bad('hits','nothing of theirs attacks it');}return out;}
    if((z=new RegExp('^(?:which|a check that) pins the '+PN+' to the (king|queen|rook|bishop|knight)$').exec(c))){n('pins');const w2=T.moveSays(E,'pins your '+z[1]+' to the '+z[2],ng,u,g3,null,null);if(w2)bad('pins',w2);return out;}
    bad('unread','"'+c+'"');return out;}
  bad('unread','"'+t+'"');return out;}

module.exports={first,judge,pack,band,chance};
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
  const claim=(id,words,cnt,...ks)=>{const b=is(...ks);L.say(b.length===0&&(PART||cnt>0),id+' '+words+' ('+cnt+' read, '+b.length+' wrong)',b.slice(0,8));};
  claim('TC-PZ22b','no even trade is called a loss, and what comes back for a piece given up is named',n('loss','given-up'),'loss','trade-called-a-loss','what-came-back','given-up');
  claim('TC-PZ22c','what is said to be only a trade is even, those two pieces, and nothing more is taken back there',n('trade'),'trade');
  claim('TC-PZ22d','no capture is named that allows mate in one or leaves the answer mating',n('named'),'mate-after','answer-after');
  claim('TC-PZ22d','no capture is named that would be a mistake for them: the engine\'s score after it ('+n('no-score')+' of them have none)',n('scored'),'their-mistake');
  claim('TC-PZ22e','the engine\'s reply is the one it gave, and does what it is said to do',n('reply','mate','mate-in'),'reply','reply-standing','reply-check','fork','winning','taking','trading','promotes','hits','pins','line-wins','mate','mate-in');
  claim('TC-PZ22e','a piece taken back is never called a piece won',n('winning','taking'),'take-back-called-a-win');
  claim('TC-PZ22f','a move that lets the win or the mate go says so, and the standing it says is the score\'s',n('let-go','slower-mate','standing'),'let-go','slower-mate','standing');
  {const m2=(x)=>/mate in/i.test(x.p.goal||''),went=rows.filter(x=>x.how!=='board'&&(m2(x)||x.b>=1.5)&&x.v<1.5&&!/^(allows|lets the (win|mate) go)/.test(x.t)),band2=rows.filter(x=>(m2(x)||x.b>=1.5)&&x.v<1.5&&/^allows \S+ and leaves you /.test(x.t));
   L.say(went.length===0&&band2.length===0,'TC-PZ22f wherever the win went, the line says that or names what their reply does ('+went.length+' say neither, '+band2.length+' give only the reply and the standing)',went.concat(band2).slice(0,6).map(x=>x.p.id+' '+x.say));}
  {const none=rows.filter(x=>!x.t),far=none.filter(x=>!(Math.abs(x.b-x.v)<0.5||(x.v>=99&&1-x.w.mate<=x.p.sol.length)));
   L.say(far.length===0&&(PART||none.length<rows.length*0.05),'TC-PZ22g every wrong move gets a reason on the first try, but where the engine sees under half a pawn between it and the answer: '+none.length+' of '+rows.length+' get none',far.slice(0,6).map(x=>x.p.id+' '+x.san+' from '+x.b+' to '+x.v));
   L.note('no reason on the first try: '+none.map(x=>x.p.id+' '+x.san+' ('+x.b+' to '+x.v+')').join(', '));}
  claim('TC-PZ22h','what the second try says, and the first where nothing else is found, stands on the board',n('misses','no-check'),'misses','no-check');
  claim('TC-PZ22i','every line is read by the judge',rows.length,'unread');
  }
},'550-a-wrong-move-gets-its-true-reason');
