'use strict';
// BR11 (batch 18, seat B6) - the measuring harness. REPORT-ONLY: changes nothing in the app.
// Every candidate ply of his 196 games is graded ONCE per review depth by the SHIPPED brilliantGate (this worktree's chess.jsx, read through
// gates/engine-extract.js), with two string edits, each checked to apply exactly once:
//   (1) the rule-3 verdict expression `isSac3 && loss<cap && lossWin<_lineA && evAfter>=BRIL_FLOOR` calls globalThis.__OK with the gate's
//       own unrounded inputs, so every candidate rule is a plain predicate over what the shipped gate computed (no copy of the gate);
//   (2) clause E gets a switch (globalThis.__CC) that turns it into BR1's rule C ("a piece that could be won where it stood never counts").
// With __OK left at the shipped expression and __CC off the patched source grades exactly as the shipped one (the report's reproduction rows).
// usage: node h.js            -> writes out/recs.json (his games' candidates at depths 16/18/20/22, the 28 famous games at 16, the three moves of game 43)
// env:   BR11_W (worktree), BR11_CACHE (folder holding eng18.json, eng20.json, eng22.json), BR11_OUT (output file)
//        BR11_SRC: WHICH ENGINE NUMBERS. 'harness' (default): one position at a time, table cleared before each, Hash 16 - the repo's stored
//          depth-16 numbers and BR10's depth 18/20/22 caches, what every table of q14, BR1 and BR7 was measured on.
//          'cap': seat B4's numbers for 51 moves searched THE WAY A REVIEW SEARCHES (Hash 64, table cleared every 4 positions), Quick and Deep
//          (scratchpad f-b4c/cap.json, BR11_CAP). 'app16': this seat's search of every position of the 42 saved-review games the same way, at
//          Quick (out/app16.jsonl, BR11_APP16; search-app.js). A move with no numbers in the chosen set is `miss`.
const fs=require('fs'),path=require('path');
const W=process.env.BR11_W||(require('fs').existsSync(require('path').resolve(__dirname,'../../../../chess.jsx'))?require('path').resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');
const F=__dirname,DATA=process.env.BR11_DATA||__dirname,CDIR=process.env.BR11_CACHE||path.join(F,'cache'),OUT=process.env.BR11_OUT||path.join(F,'out','recs.json');
const src=fs.readFileSync(W+'/chess.jsx','utf8');
const OLD='isSac3 && loss<cap && lossWin<_lineA && evAfter>=BRIL_FLOOR';
const OLDE='if(originPre>=3&&gapWin<BRIL_A){escape=brilHasEscape(pos,pl);if(!escape)land=0;}';
if(src.split(OLD).length!==2)throw new Error('edit 1 does not apply once');
if(src.split(OLDE).length!==2)throw new Error('edit 2 does not apply once');
let s=src.replace(OLD,'globalThis.__OK({isSac3,loss,cap,lossWin,lineA:_lineA,evAfter,evBefore,evNext,gapWin,originPre,escape,take,sac,given,arm,gT,gSq,capT,hang,hangT,hangSq,hangAge,chkV,sacLand,inChk:r3?r3.inChk:null,capV:r3?r3.capV:null})');
s=s.replace(OLDE,'if(originPre>=3&&globalThis.__CC){land=0;}else '+OLDE);
// (3) S: the landing arm counts only when the exchange on that square, played out in full with promotions counted, loses the mover at least
//     __S points (this file's own count, LS below); (4) R1: the counter-threat test the gate applies to a QUEEN left en prise (taking it costs
//     the taker at least as much, by a threat the move itself made) applied to every piece left en prise (R1s: only when it costs the taker
//     MORE); (5) R3: a piece left en prise is not given when every capture of it allows mate in one. S1q: S at 1 point, asked of a queen only.
const OLD3="const _chkMove=(()=>{try{return isInCheck(r3.g2.board,mc==='w'?'b':'w');}catch(e){return false;}})();";
const OLD4="if(x.t==='q'&&t2.won>0&&t2.back>=t2.won)";
const OLD5="const tf=brilTakeFree(r3.g2,x.r,x.c);";
for(const [n,o] of [[3,OLD3],[4,OLD4],[5,OLD5]])if(s.split(o).length!==2)throw new Error('edit '+n+' does not apply once');
s=s.replace(OLD3,"if(globalThis.__S>0&&land>=2&&(!globalThis.__SQ||(r3.g2.board[pl.tr][pl.tc]&&r3.g2.board[pl.tr][pl.tc].t==='q'))&&globalThis.__LS(pos,pl,r3.g2)<globalThis.__S)land=0;"+OLD3);
s=s.replace(OLD4,"if(t2.won>0&&((x.t==='q'&&t2.back>=t2.won)||(globalThis.__R1===1&&t2.back>=t2.won)||(globalThis.__R1===2&&t2.back>t2.won)))");
s=s.replace(OLD5,'if(globalThis.__R3&&globalThis.__MOT(r3.g2,x.r,x.c)){continue;}'+OLD5);
fs.writeFileSync(F+'/src-H.jsx',s);
process.env.CT_SRC=F+'/src-H.jsx';
const _w=process.stderr.write.bind(process.stderr);process.stderr.write=()=>true;
const E=require(W+'/gates/engine-extract');const C=require(W+'/gates/make-brilliancy-classics.js');process.stderr.write=_w;
const crypto=require('crypto');const md5=f=>crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,12);
const SHIPPED=x=>!!(x.isSac3&&x.loss<x.cap&&x.lossWin<x.lineA&&x.evAfter>=-1.0);   // BRIL_FLOOR is -1.0
let REC=null;globalThis.__CC=false;globalThis.__S=0;globalThis.__SQ=false;globalThis.__R1=0;globalThis.__R3=false;globalThis.__OK=x=>{REC=x;return SHIPPED(x);};
// LS: what the mover loses on the square it moved to when the opponent plays the exchange there as well as it can (every capture tried, a
// promotion counted as the piece it makes): what the opponent nets there, less what the move itself took or made. 0 or less: no loss.
const PV=E.SEEVAL;
function seeP(g,r,c,d){const tgt=g.board[r]&&g.board[r][c];if(!tgt||(d||0)>12)return 0;let best=0,L=[];try{L=E.getLegal(g);}catch(e){L=[];}
  for(const m of L){if(m.tr!==r||m.tc!==c)continue;const pg=m.promo?(PV[String(m.promo).toLowerCase()]||0)-(PV.p||0):0;let g2=null;try{g2=E.makeMove(g,m);}catch(e){g2=null;}if(!g2)continue;
    const v=(PV[tgt.t]||0)+pg-seeP(g2,r,c,(d||0)+1);if(v>best)best=v;}
  return best;}
function LSof(pos,pl,g2){const cap=pos.board[pl.tr][pl.tc];const capV=cap?(PV[cap.t]||0):(pl.epCap?(PV.p||0):0);const pg=pl.promo?(PV[String(pl.promo).toLowerCase()]||0)-(PV.p||0):0;return seeP(g2,pl.tr,pl.tc,0)-capV-pg;}
// MOT: every legal capture of the piece on (r,c) lets the side that left it there mate in one
function MOT(g2,r,c){let caps=[];try{caps=E.getLegal(g2).filter(m=>m.tr===r&&m.tc===c);}catch(e){return false;}if(!caps.length)return false;
  for(const cm of caps){let g3=null;try{g3=E.makeMove(g2,cm);}catch(e){g3=null;}if(!g3)return false;let mate=false;for(const m of E.getLegal(g3)){let g4=null;try{g4=E.makeMove(g3,m);}catch(e){g4=null;}if(g4&&E.getStatus(g4)==='checkmate'){mate=true;break;}}if(!mate)return false;}
  return true;}
globalThis.__LS=LSof;globalThis.__MOT=MOT;
const VARS={C:{CC:true},S1:{S:1},S2:{S:2},S1q:{S:1,SQ:true},R1:{R1:1},R1s:{R1:2},R3:{R3:true},S1R1:{S:1,R1:1},S1qR1:{S:1,SQ:true,R1:1},S1qR1s:{S:1,SQ:true,R1:2},S1R1R3:{S:1,R1:1,R3:true}};
const setSw=(sw)=>{globalThis.__CC=!!(sw&&sw.CC);globalThis.__S=(sw&&sw.S)||0;globalThis.__SQ=!!(sw&&sw.SQ);globalThis.__R1=(sw&&sw.R1)||0;globalThis.__R3=!!(sw&&sw.R3);};
const SRC=process.env.BR11_SRC||'harness';
const DEPTHS=SRC==='harness'?['16','18','20','22']:SRC==='cap'?['16','18']:['16'];
const CF={'16':W+'/claude/agents/brilliant/555-step7-engine.json','18':CDIR+'/eng18.json','20':CDIR+'/eng20.json','22':CDIR+'/eng22.json'};
const caches={};const SRCFILES={};
if(SRC==='harness'){for(const D of DEPTHS){caches[D]=JSON.parse(fs.readFileSync(CF[D],'utf8')).fens;SRCFILES[D]=CF[D];}}
const IDS=require('./ids.js')(DATA);const CAPF=process.env.BR11_CAP||require('path').join(F,'cache','b4-cap.json');
const APPF=process.env.BR11_APP16||path.join(F,'out','app16.jsonl');
const CAP=SRC==='cap'?JSON.parse(fs.readFileSync(CAPF,'utf8')):null;
const capAt=(D,gid,p)=>{for(const k of Object.keys(CAP[D]||{})){const [g,g0,hi]=k.split('|');if(IDS.idOf(g)===gid&&+g0===Math.floor(p/4)*4&&p<=+hi&&CAP[D][k][p])return CAP[D][k][p];}return null;};
const APP={};if(SRC==='app16'){for(const l of fs.readFileSync(APPF,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);o.gid=IDS.idOf(o.gid);if(o.fixesDone)continue;const h=APP[o.gid]=APP[o.gid]||{};
  if(o.fix!=null){if(o.r){h[o.fix]=Object.assign({},o.r,{refixed:true,first:h[o.fix]});}}else for(const p of Object.keys(o.rs))if(!h[p])h[p]=o.rs[p];}}
if(SRC==='cap')for(const D of DEPTHS)SRCFILES[D]=CAPF;if(SRC==='app16')SRCFILES['16']=APPF;
// the engine's numbers at position p of game gid: {w1, w2, b, pv} or null
function num(D,gid,p,pos){if(SRC==='harness')return caches[D][E.toFEN(pos)]||null;if(SRC==='cap'){const x=capAt(D,gid,p);return x?{w1:x.w1,w2:x.w2,b:x.b,pv:null}:null;}const x=APP[gid]&&APP[gid][p];return x&&!x.terminal?x:null;}
const uciOf=m=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
const cl=x=>Math.max(-99,Math.min(99,x/100));
// the candidate plies, exactly as gates/measure-brilliant-step7.js picks them (a rule-2 sacrifice term of 2 or more, or clause K's in-check capture)
function candidates(){const dir=path.join(DATA,'pgns'),out=[];for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.pgn')).sort()){const gid=f.replace(/\.pgn$/,''),pgn=fs.readFileSync(path.join(dir,f),'utf8');const res=E.loadSANs(E.parsePGN(pgn));if(!res||!res.plies.length)continue;
  const tag=k=>(new RegExp('\\['+k+' "([^"]*)"').exec(pgn)||[])[1]||'';
  for(let i=0;i<res.plies.length;i++){const pos=res.positions[i],pl=res.plies[i].move;const g0=E.brilliantGate(pos,pl,0,0,0,null,2);let k=false;
    if(!g0.isSac&&E.isInCheck(pos.board,pos.turn)&&pos.board[pl.tr]&&pos.board[pl.tr][pl.tc]){try{k=E.brilCheckArm(pos,pl,E.makeMove(pos,pl),pos.turn).v>=2;}catch(e){k=false;}}
    if(g0.isSac||k)out.push({gid,res,i,pos,pl,san:res.plies[i].san,hW:tag('White'),hB:tag('Black'),eW:tag('WhiteElo'),eB:tag('BlackElo')});}}
  return out;}
// the mover's material along [move].concat(the engine's line after it): gates/measure-brilliant-step7.js lineSac, unchanged
function lineSac(pos,ucis){let g=pos,net=0,min=0,last=-1;const me=pos.turn;let mate=false;const V={p:1,n:3,b:3,r:5,q:9,k:0};
  for(let k=0;k<ucis.length;k++){const m=E.uciToMove(g,ucis[k]);if(!m)break;const cap=m.epCap?{t:'p'}:g.board[m.tr][m.tc];
    let v=cap?V[cap.t]:0;if(m.promo)v+=V[String(m.promo).toLowerCase()]-1;net+=g.turn===me?v:-v;min=Math.min(min,net);const san=E.toSAN(g,m,E.applyMove(g.board,m));if(cap||m.promo||/[+#]$/.test(san))last=k;
    g=E.makeMove(g,m);if(E.getStatus(g)==='checkmate'){mate=g.turn!==me;break;}if(k-last>=2)break;}
  return {net,min,mate,shows:net<=-2||(mate&&min<=-2),any:min<=-2};}
const mat=(pos,c)=>{const V={p:1,n:3,b:3,r:5,q:9,k:0};let n=0;for(const row of pos.board)for(const p of row)if(p&&p.c===c)n+=V[p.t];return n;};
function gateOnce(pos,pl,before,after,w2,bm,positions,i,sw){const mover=pos.turn;let loss=Math.min(1500,Math.max(0,mover==='w'?(before-after):(after-before)));const wasBest=bm===uciOf(pl);if(wasBest)loss=0;
  const nb=E.nextBestW(before,w2,wasBest),evN=nb==null?null:cl(nb);const lossWin=wasBest?0:E.winDrop(before,after,mover);
  REC=null;setSw(sw===true?{CC:true}:sw);const g=E.brilliantGate(pos,pl,loss,cl(after),cl(before),evN,3,{lossWin,playedIsBest:wasBest,positions,i});setSw(null);
  return {g,rec:REC,wasBest,lossWin};}
// the sacrifice test under each candidate switch (only asked when the shipped test says sacrifice: every switch only takes an arm away)
function variants(base,run){const sv={};for(const k of Object.keys(VARS)){if(!base){sv[k]=false;continue;}const r=run(VARS[k]);sv[k]=!!(r&&r.isSac3);}return sv;}
// board facts about the piece the gate says was given: LS on the landing square; for a piece left en prise, the take test against the
// position before the move (what taking it costs the taker by a threat the move made) and whether taking it allows mate in one
function boardFacts(pos,pl,x){const o={LS:null,tfb:null,mot:null};try{const g2=E.makeMove(pos,pl);o.LS=LSof(pos,pl,g2);if(x&&x.gSq){const rc=E.sq2rc(x.gSq);if(x.arm==='hang'){const t=E.brilTakeFree(g2,rc[0],rc[1],pos);o.tfb={won:t.won,back:t.back,by:t.by};o.mot=MOT(g2,rc[0],rc[1]);}}}catch(e){}return o;}
function gradeK(j,D){const N=j.res.positions[j.i+1];const a=num(D,j.gid,j.i,j.pos),b=num(D,j.gid,j.i+1,N);if(!a)return {miss:true};
  const before=a.w1;let after;const st=E.getStatus(N);if(st==='checkmate')after=j.pos.turn==='w'?99950:-99950;else if(st==='stalemate')after=0;else if(b)after=b.w1;else return {miss:true};
  const r=gateOnce(j.pos,j.pl,before,after,a.w2,a.b,j.res.positions,j.i,null);const x=r.rec||{};
  const sv=variants(!!x.isSac3,(sw)=>gateOnce(j.pos,j.pl,before,after,a.w2,a.b,j.res.positions,j.i,sw).rec);const c={rec:{isSac3:sv.C}};const bf=x.isSac3?boardFacts(j.pos,j.pl,x):{};
  const L=(b&&b.pv)?lineSac(j.pos,[uciOf(j.pl)].concat(b.pv)):null;const sg=j.pos.turn==='w'?1:-1;
  return {ok:!!r.g.ok,wasBest:r.wasBest,lossWin:r.lossWin,before,after,w2:a.w2,best:a.b,pvBefore:(a.pv||[]).slice(0,8),pvAfter:b?(b.pv||[]).slice(0,10):[],w2After:b?b.w2:null,bestAfter:b?b.b:null,
    isSac3:!!x.isSac3,isSac3C:!!(c.rec&&c.rec.isSac3),sv,LS:bf.LS,tfb:bf.tfb,mot:bf.mot,loss:x.loss,cap:x.cap,evA:x.evAfter,evB:x.evBefore,evN:x.evNext,gapWin:x.gapWin===Infinity?null:x.gapWin,originPre:x.originPre,escape:x.escape,take:x.take||null,
    sac:x.sac,given:x.given,arm:x.arm,gT:x.gT,gSq:x.gSq,capT:x.capT,hangAge:x.hangAge,inChk:x.inChk,capV:x.capV,sacLand:x.sacLand,chkV:x.chkV,
    L,mateAfter:st==='checkmate',mover:j.pos.turn,matDiff:sg*(mat(j.pos,'w')-mat(j.pos,'b')),chk:/[+#]$/.test(j.san)};}
const cands=candidates();process.stderr.write('candidates '+cands.length+'\n');
const out={what:'BR11 harness records',src:SRC,chessJsxMd5:md5(W+'/chess.jsx'),patchedMd5:E.SOURCE_MD5,caches:{},K:{},C:[],Q:{}};
for(const D of DEPTHS){out.caches[D]={file:SRCFILES[D],md5:md5(SRCFILES[D]),positions:SRC==='harness'?Object.keys(caches[D]).length:null};
  out.K[D]=cands.map(j=>Object.assign({gid:j.gid,i:j.i,san:j.san,w:j.hW,b:j.hB,eW:j.eW,eB:j.eB,fen:E.toFEN(j.pos)},gradeK(j,D)));process.stderr.write('depth '+D+' done\n');}
// the 28 famous games on their kept numbers (Quick only), every ply, through the shipped sfGradePly
if(SRC==='harness'){const CE=JSON.parse(fs.readFileSync(W+'/gates/fixtures/brilliancy-classics-engine.json','utf8')).fens;
 for(const g of C.load().games){const RR=C.replay(g);const R=RR.r;const ev=R.positions.map(p=>CE[E.toFEN(p)]||[Math.round(E.evalPawns(p)*100),null,null,null]);
  const evW=ev.map(x=>x[0]),ev2W=ev.map(x=>x[1]),bU=ev.map(x=>x[2]),aU=ev.map(x=>x[3]);
  for(let i=0;i<R.plies.length;i++){const h=E.gradeHist(R,evW,bU,i);
    const run=(sw)=>{REC=null;setSw(sw);const a=E.sfGradePly(R.positions[i],R.plies[i].move,evW[i],evW[i+1],ev2W[i],bU[i],aU[i],null,undefined,false,h);setSw(null);return {a,rec:REC};};
    const b0=run(null);const a=b0.a,x=b0.rec;if(!x)continue;const sv=variants(!!x.isSac3,(sw)=>run(sw).rec);const sgn=R.positions[i].turn==='w'?1:-1;const bf=x.isSac3?boardFacts(R.positions[i],R.plies[i].move,x):{};
    out.C.push({id:g.id,i,name:RR.name(i),label:a.cls.label,ok:a.cls.label==='Brilliant',isSac3:!!x.isSac3,isSac3C:sv.C,sv,LS:bf.LS,tfb:bf.tfb,mot:bf.mot,arm:x.arm,gT:x.gT,gSq:x.gSq,loss:x.loss,cap:x.cap,lossWin:x.lossWin,evA:x.evAfter,evB:x.evBefore,evN:x.evNext,gapWin:x.gapWin===Infinity?null:x.gapWin,originPre:x.originPre,matDiff:sgn*(mat(R.positions[i],'w')-mat(R.positions[i],'b'))});}}}
// game 43's three moves (a later game, not in the 196): numbers from scratchpad b6/br10b.out, [before, after, second line, best move], White frame
{const QF='rr5k/p5bp/6p1/Q1PN1p2/P2P4/2N1P3/Rp1q1PPP/1R4K1 b - - 0 24',QS='Qc1+ Nd1 Qxb1 Nc3 Qxa2 Nxa2'.split(' ');
 const bySan=(g,s2)=>{for(const mv of E.getLegal(g)){if(E.cleanSAN(E.toSAN(g,mv,E.applyMove(g.board,mv)))===E.cleanSAN(s2))return mv;}return null;};
 const qpos=[E.fromFEN(QF)],qpl=[];for(const s2 of QS){const m=bySan(qpos[qpos.length-1],s2);qpl.push(m);qpos.push(E.makeMove(qpos[qpos.length-1],m));}
 const QN={'24...Qc1+':{i:0,n:{16:[-534,-523,225,'d2c1'],18:[-552,-539,196,'d2c1'],20:[-581,-570,200,'d2c1'],22:[-578,-550,199,'d2c1']}},
           '25...Qxb1':{i:2,n:{16:[-528,-524,293,'c1b1'],18:[-553,-557,342,'c1b1'],20:[-563,-569,361,'c1b1'],22:[-573,-571,413,'c1b1']}},
           '26...Qxa2':{i:4,n:{16:[-548,-460,-544,'b1a2'],18:[-580,-467,-572,'b1c1'],20:[-579,-521,-539,'b1c1'],22:[-591,-548,-586,'b1a2']}}};
 for(const nm of Object.keys(QN)){if(SRC==='app16')break;out.Q[nm]={};const q=QN[nm];for(const D of DEPTHS){let before,after,w2,bm;
   if(SRC==='harness')[before,after,w2,bm]=q.n[D];else{const a=capAt(D,'qxa2',q.i),b=capAt(D,'qxa2',q.i+1);if(!a||!b){out.Q[nm][D]={miss:true};continue;}before=a.w1;after=b.w1;w2=a.w2;bm=a.b;}
   const r=gateOnce(qpos[q.i],qpl[q.i],before,after,w2,bm,qpos,q.i,null);const x=r.rec||{};const sv=variants(!!x.isSac3,(sw)=>gateOnce(qpos[q.i],qpl[q.i],before,after,w2,bm,qpos,q.i,sw).rec);const c={rec:{isSac3:sv.C}};const bf=x.isSac3?boardFacts(qpos[q.i],qpl[q.i],x):{};
   // the Great inputs as sfGradePly reads them
   const h={positions:qpos,i:q.i,prevMove:q.i>0?qpl[q.i-1]:null,prevDrop:0};
   const a=E.sfGradePly(qpos[q.i],qpl[q.i],before,after,w2,bm,null,null,3,false,h);
   out.Q[nm][D]={ok:!!r.g.ok,label:a.cls.label,wasBest:r.wasBest,lossWin:r.lossWin,before,after,w2,best:bm,isSac3:!!x.isSac3,isSac3C:!!(c.rec&&c.rec.isSac3),sv,LS:bf.LS,tfb:bf.tfb,mot:bf.mot,matDiff:-(mat(qpos[q.i],'w')-mat(qpos[q.i],'b')),loss:x.loss,cap:x.cap,evA:x.evAfter,evB:x.evBefore,evN:x.evNext,gapWin:x.gapWin===Infinity?null:x.gapWin,originPre:x.originPre,escape:x.escape,take:x.take||null,sac:x.sac,given:x.given,arm:x.arm,gT:x.gT,gSq:x.gSq,capT:x.capT,mover:'b'};}}}
fs.writeFileSync(OUT+'.tmp',JSON.stringify(out));fs.renameSync(OUT+'.tmp',OUT);
process.stderr.write('wrote '+OUT+' | chess.jsx '+out.chessJsxMd5+' patched '+out.patchedMd5+'\n');
