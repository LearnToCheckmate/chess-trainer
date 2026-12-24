'use strict';
// BR11 (batch 18, seat B6): EVERY MOVE OF THE 42 SAVED-REVIEW GAMES GRADED BY THE SHIPPED GRADER ON THE APP'S OWN CADENCE NUMBERS (search-app.js:
// Hash 64, table cleared every 4 positions, the mate-boundary re-search), beside chess.com's grade of the same move.
// The grader is chess.jsx's own, unpatched, through gates/engine-extract.js: sfGradePly(pos, move, evW[i], evW[i+1], ev2W[i], bU[i], aU[i], null,
// undefined, false, gradeHist(res, evW, bU, i)) - the review's own call (chess.jsx `const _gr=`), less the missed-Brilliant extra, which never
// changes a label. The Book overlay is NOT applied (the lesson list is not loaded in node): Brilliant, Great and Forced are exempt from it in
// the app (effCls), so the Brilliant and Great counts here are the ones the app would show; other grades inside the book are the raw ones.
// usage: node grade-app.js [app16.jsonl] [out.json]      -> one row per ply of every game whose positions are all searched
const fs=require('fs'),path=require('path');
const W=process.env.BR11_W||(require('fs').existsSync(require('path').resolve(__dirname,'../../../../chess.jsx'))?require('path').resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');
const F=__dirname,DATA=process.env.BR11_DATA||__dirname,IN=process.argv[2]||path.join(F,'out','app16.jsonl'),OUT=process.argv[3]||path.join(F,'out','app16-grades.json');
delete process.env.CT_SRC;
const _w=process.stderr.write.bind(process.stderr);process.stderr.write=()=>true;const E=require(W+'/gates/engine-extract');process.stderr.write=_w;
const CC=JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games;
const IDS=require('./ids.js')(DATA);const H={};let fixes=0;for(const l of fs.readFileSync(IN,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);o.gid=IDS.idOf(o.gid);if(o.fixesDone){(H[o.gid]=H[o.gid]||{}).__fixed=true;continue;}const h=H[o.gid]=H[o.gid]||{};
  if(o.fix!=null){if(o.r){h[o.fix]=Object.assign({},o.r,{refixed:true,first:h[o.fix]});fixes++;}}else for(const p of Object.keys(o.rs))if(!h[p])h[p]=o.rs[p];}
const uciOf=m=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
const rows=[],games=[];let skipped=0;
for(const gid of Object.keys(CC).sort()){const pgn=fs.readFileSync(path.join(DATA,'pgns',gid+'.pgn'),'utf8');const res=E.loadSANs(E.parsePGN(pgn));const N=res.plies.length;const h=H[gid];
  let whole=!!h&&!!h.__fixed;if(whole)for(let i=0;i<=N;i++)if(!h[i]){whole=false;break;}
  if(!whole){skipped++;continue;}
  const tag=k=>(new RegExp('\\['+k+' "([^"]*)"').exec(pgn)||[])[1]||'';
  const evW=[],ev2W=[],bU=[],aU=[];for(let i=0;i<=N;i++){evW.push(h[i].w1);ev2W.push(h[i].w2);bU.push(h[i].b);aU.push(h[i].alt);}
  games.push({gid,white:tag('White'),black:tag('Black'),eW:tag('WhiteElo'),eB:tag('BlackElo'),tc:tag('TimeControl'),plies:N,ccRating:CC[gid].reviewAccuracyAndRating});
  for(let i=0;i<N;i++){const pos=res.positions[i],pl=res.plies[i].move,hist=E.gradeHist(res,evW,bU,i);
    const a=E.sfGradePly(pos,pl,evW[i],evW[i+1],ev2W[i],bU[i],aU[i],null,undefined,false,hist);
    // the grade the same move gets when the Brilliant rule says no (sfGradePly's own okOverride): what a Brilliant falls to
    const labelNB=a.cls.label==='Brilliant'?E.sfGradePly(pos,pl,evW[i],evW[i+1],ev2W[i],bU[i],aU[i],()=>false,undefined,false,hist).cls.label:a.cls.label;
    const mover=pos.turn,sg=mover==='w'?1:-1,bm=sg*evW[i],s2=ev2W[i]==null?null:sg*ev2W[i],pm=sg*evW[i+1];
    const wasBest=bU[i]===uciOf(pl);const pv=hist.prevMove,pp=i>0?res.positions[i-1]:null;
    const recap=!!(pv&&pp&&(pos.board[pl.tr][pl.tc]||pl.epCap)&&(pp.board[pv.tr][pv.tc]||pv.epCap)&&pl.tr===pv.tr&&pl.tc===pv.tc);   // the Great rule's own recapture test, chess.jsx `const _recap=`
    const isCap=!!(pos.board[pl.tr][pl.tc]||pl.epCap);const retake=!!(pv&&pl.tr===pv.tr&&pl.tc===pv.tc&&isCap);   // takes the piece that just moved there (a capture or not)
    let nLegal=0;try{nLegal=E.getLegal(pos).length;}catch(e){}
    // board facts for reading the Great extras: was the mover in check, is it a king move, a mate, a promotion, and what a capture nets on its square
    const mp=pos.board[pl.fr][pl.fc];let inChk=false;try{inChk=E.isInCheck(pos.board,pos.turn);}catch(e){}
    let capGain=null;if(isCap){try{const g2=E.makeMove(pos,pl);const cv=pos.board[pl.tr][pl.tc]?(E.SEEVAL[pos.board[pl.tr][pl.tc].t]||0):(E.SEEVAL.p||0);capGain=cv-E.seeSq(g2,pl.tr,pl.tc,g2.turn);}catch(e){capGain=null;}}
    rows.push({gid,i,san:res.plies[i].san,w:tag('White'),b:tag('Black'),cc:CC[gid].grades[i],label:a.cls.label,labelNB,sel:a.sel,wasBest,best:bU[i],before:evW[i],after:evW[i+1],w2:ev2W[i],
      bm,s2,pm,wpBest:E.winPct(bm),wpSecond:s2==null?null:E.winPct(s2),gap:s2==null?null:E.winPct(bm)-E.winPct(s2),wd:a.wdrop,recap,retake,isCap,capGain,inChk,king:!!(mp&&mp.t==='k'),mate:/#$/.test(res.plies[i].san),promo:!!pl.promo,chk:/[+#]$/.test(res.plies[i].san),nLegal,prevDrop:hist.prevDrop||0,
      gate:a.gate?{ok:a.gate.ok,isSac:a.gate.isSac,loss:a.gate.loss,cap:a.gate.cap,lossWin:a.gate.lossWin,evAfter:a.gate.evAfter,evBefore:a.gate.evBefore,sac:a.gate.sac,arm:a.gate.arm,gT:a.gate.gT,gSq:a.gate.gSq}:null,refixed:!!h[i].refixed||!!h[i+1].refixed,firstBefore:h[i].refixed&&h[i].first?h[i].first.w1:null,firstAfter:h[i+1].refixed&&h[i+1].first?h[i+1].first.w1:null,fen:E.toFEN(pos)});}}
fs.writeFileSync(OUT,JSON.stringify({what:'BR11 grade-app.js',chessJsxMd5:E.SOURCE_MD5,input:IN,games,rows,skipped,fixes}));
console.log('graded '+games.length+' games ('+rows.length+' plies) on chess.jsx '+E.SOURCE_MD5+'; '+skipped+' games not yet wholly searched; '+fixes+' mate-boundary re-searches applied -> '+OUT);
