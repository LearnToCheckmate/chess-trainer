'use strict';
// BR8 (batch 18, seat B6, #557) - WHAT THE MISSED BRILLIANT MARKER MARKS OVER HIS 42 REVIEWED GAMES. Report-only: changes nothing in the app.
// jobs/show-where-a-brilliant-move-was-available-and-the-player-did-not-play-it-2026-10-11
//
// THE GRADER IS THE APP'S OWN, never a copy: gates/engine-extract.js reads the declarations out of a chess.jsx. engine(null) reads this tree's
// own file unpatched; engine(file) reads the one named (a patched copy for the trade options, or an older build's file for the history). Every
// caller prints the md5 of the file it read.
// THE ENGINE NUMBERS ARE BR11'S, never searched here: ../br11/out/app16.jsonl (md5 6ae07d87030a as it was searched, baecc765bc4e since the games in it go by
// number), every position of the 42 saved-review games
// searched the way a Quick review searches (64 MB table, cleared every 4 positions, the app's own second look where a mate begins).
// THE GAMES are not in the repo, and what these scripts print and write (out/) names them, so out/ is not kept either (the tracker's collection docs: his reviewed games since
// 2026-09-01 as pgns/<id>.pgn, and his 42 saved reviews of 2026-11-10 as reviews.json): put both beside this file or name their folder in BR11_DATA.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const W=process.env.BR8_W||path.resolve(__dirname,'../../../..');
const DATA=process.env.BR11_DATA||__dirname;
const APP16=process.env.BR11_APP16||path.join(W,'claude/agents/brilliant/br11/out/app16.jsonl');
const OUT=process.env.BR8_OUT||path.join(__dirname,'out');
const IDS=require('../br11/ids.js')(DATA);const me=()=>(process.env.BR8_PLAYER||IDS.me()).toLowerCase();   // the kept numbers name a game by 1 to 42; games42 names it by chess.com's number, as pgns/ and reviews.json do
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex');
const md5f=(f)=>md5(fs.readFileSync(f)).slice(0,12);
// the pure engine of one chess.jsx. srcFile null: this tree's, exactly as the gates read it (CT_SRC unset, so a missing name throws)
function engine(srcFile){const x=path.join(W,'gates/engine-extract.js');const keep=process.env.CT_SRC;if(srcFile)process.env.CT_SRC=srcFile;else delete process.env.CT_SRC;
  const w=process.stderr.write.bind(process.stderr);process.stderr.write=()=>true;let E;try{delete require.cache[require.resolve(x)];E=require(x);}finally{process.stderr.write=w;if(keep===undefined)delete process.env.CT_SRC;else process.env.CT_SRC=keep;}
  return E;}
// the lesson list the app's Book count reads, from lessons.js, as gate 87 loads it
const OPENINGS=(()=>{const g={},prev=global.window;global.window=g;const LJ=path.join(W,'lessons.js');try{delete require.cache[require.resolve(LJ)];}catch(e){}try{require(LJ);}finally{global.window=prev;}
  const o=(g.CTLESSONS&&g.CTLESSONS.OPENINGS)||[];if(!o.length)throw new Error('lessons.js gave no openings: the Book count would be short');return o;})();
// the drill's own card merge (BR13), read out of the same chess.jsx: cardRunFollows, cardRuns, brilRunKey
function drillMerge(E,srcFile){const L=fs.readFileSync(srcFile||path.join(W,'chess.jsx'),'utf8').split('\n');
  const grab=(re)=>{const k=L.findIndex(l=>re.test(l));if(k<0)throw new Error('not found in chess.jsx: '+re);let j=k+1;while(j<L.length&&!/^(async\s+function|function|const|let|var|\/\*|\/\/)/.test(L[j]))j++;return L.slice(k,j).join('\n');};
  const code=[/^function cardRunFollows\(/,/^const _cardRunMemo=/,/^function cardRuns\(/,/^const brilRunKey=/].map(grab).join('\n');
  const names=['fromFEN','findMoveBySAN','makeMove','getLegal','toFEN','brilKind'];return new Function(...names,code+'\nreturn {cardRuns,brilRunKey};')(...names.map(n=>E[n]));}
// BR11's numbers: game id -> position -> {w1,w2,b,alt,pv,pv2}; a mate-boundary second look replaces the first, as the app does (br11/grade-app.js)
function app16(){const H={};let fixes=0,groups=0;for(const l of fs.readFileSync(APP16,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);o.gid=IDS.idOf(o.gid);if(o.fixesDone){(H[o.gid]=H[o.gid]||{}).__fixed=true;continue;}const h=H[o.gid]=H[o.gid]||{};
    if(o.fix!=null){if(o.r){h[o.fix]=Object.assign({},o.r,{refixed:true});fixes++;}}else{groups++;for(const p of Object.keys(o.rs))if(!h[p])h[p]=o.rs[p];}}
  return {H,fixes,groups};}
const LET={'!':'Brilliant',B:'Best',G:'Great',b:'Blunder',e:'Excellent',f:'Forced',g:'Good',i:'Inaccuracy',k:'Book',m:'Mistake',x:'Miss'};
const tagOf=(pgn,k)=>(new RegExp('\\['+k+' "([^"]*)"').exec(pgn)||[])[1]||'';
const readPgn=(gid)=>fs.readFileSync(path.join(DATA,'pgns',gid+'.pgn'),'utf8');
// the 42 games with everything the review's grader reads: {gid,white,black,uc,res,sans,evW,ev2W,bU,aU,pv,pv2,cc}
function games42(E,only){const CC=JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games;const A=app16();const out=[];let positions=0;
  for(const gid of Object.keys(CC).sort()){if(only&&only.indexOf(gid)<0)continue;const pgn=readPgn(gid),res=E.loadSANs(E.parsePGN(pgn)),N=res.plies.length,h=A.H[gid];
    if(!h||!h.__fixed)throw new Error(gid+': not wholly searched');for(let i=0;i<=N;i++)if(!h[i])throw new Error(gid+': no numbers at position '+i);
    if(CC[gid].grades.length!==N)throw new Error(gid+': '+N+' moves read, '+CC[gid].grades.length+' chess.com grades');
    const col=(f)=>{const a=[];for(let i=0;i<=N;i++)a.push(f(h[i]));return a;};positions+=N+1;
    const white=tagOf(pgn,'White'),black=tagOf(pgn,'Black'),uc=white.toLowerCase()===me()?'w':black.toLowerCase()===me()?'b':null;if(!uc)throw new Error(gid+': he is neither side');
    out.push({gid,pgn,white,black,uc,opp:uc==='w'?black:white,res,sans:res.plies.map(p=>p.san),evW:col(x=>x.w1),ev2W:col(x=>x.w2),bU:col(x=>x.b).slice(0,N),aU:col(x=>x.alt).slice(0,N),pv:col(x=>x.pv),pv2:col(x=>x.pv2),cc:CC[gid].grades.split('').map(c=>LET[c]||null),
      date:tagOf(pgn,'Date'),tc:tagOf(pgn,'TimeClass'),result:tagOf(pgn,'Result'),eW:tagOf(pgn,'WhiteElo'),eB:tagOf(pgn,'BlackElo')});}
  return {games:out,positions,fixes:A.fixes,groups:A.groups};}
const uciOf=(E,m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
const no=(i,side)=>(Math.floor(i/2)+1)+(side==='w'?'.':'...');
/* ONE GAME, GRADED AS THE REVIEW GRADES IT AT QUICK. The call is the review's own (chess.jsx `const _gr=(i)=>`): sfGradePly(position, move,
   evW[i], evW[i+1], ev2W[i], bU[i], aU[i], null, undefined, MISSED_BRIL, gradeHist(res,evW,bU,i,null)) - the last null because a Quick review
   has no other Quick numbers to read. Book is the app's (bookSound over openingBookPlies with the lesson list). Then the app's two readers:
     drill  the review's capture loop: his move, the engine's best move is a Brilliant (mbril) and his own move is not one
     mark   revMissed: drill, and his move lost MISS_CLEAR (50) centipawns or more, and the move is past the Book
   `side`: whose moves (his by default; the other colour answers "what if it marked his opponents", which the app does not do). */
function gradePly(E,g,i,rule,want){const h=E.gradeHist?E.gradeHist(g.res,g.evW,g.bU,i,null):{positions:g.res.positions,i};   // a build before gradeHist handed the grader the positions and the ply
  return E.sfGradePly(g.res.positions[i],g.res.plies[i].move,g.evW[i],g.evW[i+1],g.ev2W[i],g.bU[i],g.aU[i],null,rule,want,h);}
function gradeGame(E,g){const rows=[];const N=g.res.plies.length;
  for(let i=0;i<N;i++)rows.push(gradePly(E,g,i,undefined,E.MISSED_BRIL));
  const book=E.bookSound(E.openingBookPlies(g.sans,g.res.positions,OPENINGS)||0,(i)=>rows[i]&&rows[i].cls&&rows[i].cls.label);
  return {rows,book};}
function missedOf(E,g,graded,side){const {rows,book}=graded,who=side||g.uc,out=[];
  rows.forEach((a,i)=>{const pos=g.res.positions[i];if(pos.turn!==who||!a.mbril||!a.mbril.move||a.cls.label==='Brilliant')return;const mm=a.mbril.move,sg=who==='w'?1:-1,gt=a.mbril.gate;
    const inBook=i<book,clear=(a.loss||0)>=E.MISS_CLEAR;
    out.push({gid:g.gid,opp:g.opp,i,no:Math.floor(i/2)+1,side:who,name:no(i,who)+g.sans[i],played:g.sans[i],missed:a.mbril.san,uci:uciOf(E,mm),mine:who===g.uc,label:a.cls.label,shown:E.effLabel(a.cls,i,book),cc:g.cc[i],loss:a.loss,wdrop:Math.round(a.wdrop*100)/100,
      inBook,clear,mark:clear&&!inBook&&who===g.uc,evBest:sg*a.evalBefore,evPlayed:sg*a.evalAfter,evNext:gt.evNext==null?null:gt.evNext,arm:gt.arm,gT:gt.gT,gSq:gt.gSq,sac:gt.sac,given:gt.given,gapWin:gt.gapWin,originPre:gt.originPre,escape:gt.escape,hangAge:gt.hangAge,kind:E.brilKind?E.brilKind({fen:E.toFEN(pos),uci:uciOf(E,mm)}):null,
      fen:E.toFEN(pos),pv:g.pv[i],pvPlayed:g.pv[i+1],key:g.gid+'|'+i});});
  return out;}
/* THE SAME LIST, ASKED OF THE MARKER'S OWN FUNCTION FIRST (a quarter of the work: the full grade, with its motifs, only where missedBrilliant says
   yes). Equal to missedOf by the way sfGradePly is written - its mbril IS missedBrilliant's answer, kept when the played move is neither the
   engine's nor itself Brilliant - and history.js checks it is, position by position, on the shipped file before it is used for an older one. */
function missedFast(E,g,who,rule){const out=[];const N=g.res.plies.length;
  for(let i=0;i<N;i++){const pos=g.res.positions[i];if(pos.turn!==who||!g.bU[i])continue;const bm=E.uciToMove(pos,g.bU[i]);if(!bm)continue;const pl=g.res.plies[i].move;if(bm.fr===pl.fr&&bm.fc===pl.fc&&bm.tr===pl.tr&&bm.tc===pl.tc)continue;
    const cl=(x)=>Math.max(-99,Math.min(99,x/100)),evB=cl(g.evW[i]);const m0=E.missedBrilliant(pos,bm,evB,evB,g.ev2W[i]==null?null:cl(g.ev2W[i]),rule,{positions:g.res.positions,i});if(!m0)continue;
    const a=gradePly(E,g,i,rule,true);if(!a.mbril||a.cls.label==='Brilliant')continue;out.push({gid:g.gid,opp:g.opp,i,name:no(i,who)+g.sans[i],missed:a.mbril.san,uci:uciOf(E,bm),loss:a.loss,wdrop:a.wdrop,key:g.gid+'|'+i,gate:a.mbril.gate});}
  return out;}
// the review's drill cards for one game's misses, in the shape the capture loop stores them (the fields cardRuns reads)
const cardOf=(m)=>({fen:m.fen,uci:m.uci,label:'Brilliant',missed:true,played:m.played,no:m.no});
// a line of moves in words, from a position and engine moves
function sanLine(E,fen,ucis,max){let g=E.fromFEN(fen);const out=[];for(const u of (ucis||[]).slice(0,max||8)){const m=E.uciToMove(g,u);if(!m)break;out.push(E.toSAN(g,m,E.applyMove(g.board,m)));g=E.makeMove(g,m);}return out;}
module.exports={W,DATA,APP16,OUT,IDS,md5,md5f,engine,OPENINGS,drillMerge,app16,games42,gradePly,gradeGame,missedOf,missedFast,cardOf,uciOf,no,LET,tagOf,readPgn,sanLine,get ME(){return me();}};
