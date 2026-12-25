// gates/drive/his-games.js - HIS 40 RECORDED GAMES, REVIEWED IN NODE AS THE APP REVIEWS THEM (batch 18, B12: gate 565, which reads Coach's take on each).
//
// gates/fixtures/kunal holds the 40 games (kunal-40.pgn), the app's own Quick review numbers for them (kunal-40-evals.json: the score of every position, the second choice, the best move and
// the move after it) and the engine's facts at depth 18 (kunal-40-facts.json: the best line and the score of every position, and what the reply to every move threatens). review(E,id) builds from
// them the review the app builds - the positions, each move graded on its own two scores (revPairs, revGradePly), and the fact sheet the sentences read (factSheet, with a threat for a slip
// only, as the app asks for one) - with the functions of the chess.jsx that engine-extract read. gates/drive/audit-games.js does the same for the app audit's six games.
//   ids()        the 40, in the order they were played
//   side(id)     his side, 'w' or 'b', by the name on the board; pgn(id) the game; result(id)
//   review(E,id) {id, analysis, plies, positions, plyBase, headers, summary:{userColor, book, w, b}}; the two sides' moves and grade counts as the summary shows them
//                and beside them, for a test's own reading and never for the app's: rec {cp: the score of every position the grades come from, eng: the engine's line, score and mate at every
//                position, thr: what the reply to a slip threatens} - scores from White's side in hundredths of a pawn, a mate as {side, n}
//   name(E,rv,i) '26...Ra8'; label(E,rv,i) the grade the review shows for that move
// AS A COMMAND it reads the takes out: node gates/drive/his-games.js [ids...] prints every game's own take, his side (see also gates/drive/takes.js, for games that are not in the repository).
'use strict';
const fs=require('fs'),path=require('path');
const DIR=path.join(__dirname,'..','fixtures','kunal');
let FX=null;
function fx(){if(FX)return FX;const P=fs.readFileSync(path.join(DIR,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
  const D=JSON.parse(fs.readFileSync(path.join(DIR,'kunal-40-evals.json'),'utf8')),F=JSON.parse(fs.readFileSync(path.join(DIR,'kunal-40-facts.json'),'utf8'));
  const tag=(p,k)=>(new RegExp('\\['+k+' "([^"]*)"\\]').exec(p)||[])[1]||'';
  const G={};for(const url of Object.keys(D.games)){const p=P[D.games[url].gi];G[url.split('/').pop()]={pgn:p,entry:D.games[url].entry,at:(tag(p,'UTCDate')||tag(p,'Date'))+' '+(tag(p,'UTCTime')||tag(p,'StartTime')),white:tag(p,'White'),black:tag(p,'Black'),res:tag(p,'Result')||'*',how:tag(p,'Termination')};}
  return FX={G,facts:F.facts};}
const ids=()=>Object.keys(fx().G).sort((a,b)=>fx().G[a].at<fx().G[b].at?-1:1);
const pgn=(id)=>fx().G[id].pgn;const result=(id)=>fx().G[id].res;
const side=(id)=>/^kunal/i.test(fx().G[id].white)?'w':'b';
const key=(fen)=>fen.split(' ').slice(0,4).join(' ');
const whiteCp=(f,stm)=>{const v=f.mate!=null?(f.mate>0?(100000-f.mate*100):(-100000-f.mate*100)):f.cp;return stm==='w'?v:-v;};   // a recorded fact (the side to move's frame) as the app's White-frame score
const recOf=(f,stm)=>f?{pv:f.pv||[],cp:whiteCp(f,stm),mate:f.mate?{side:f.mate>0?stm:(stm==='w'?'b':'w'),n:Math.abs(f.mate)}:null}:null;
const label=(E,rv,i)=>E.effLabel(rv.analysis[i].cls,i,rv.summary.book);
const name=(E,rv,i)=>E.revNo(rv,i)+(rv.positions[i].turn==='w'?'.':'...')+String(rv.plies[i].san).replace(/[+#]$/,'');
function review(E,id){const {G,facts}=fx(),g=G[id],e=g.entry,R=E.loadSANs(E.parsePGN(g.pgn));if(!R.ok)throw new Error(id+': the moves could not be read');
  const N=R.plies.length;if(e.evW.length<N+1)throw new Error(id+': '+N+' moves and '+e.evW.length+' scores');
  const evW=e.evW.slice(0,N+1);for(let i=0;i<=N;i++)if(E.getStatus(R.positions[i])==='checkmate')evW[i]=R.positions[i].turn==='w'?-99950:99950;   // the patch importGame applies on read (#371)
  const X=E.revPairs(R,{evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU},null),A=[];for(let i=0;i<N;i++)A.push(E.revGradePly(R,X,i,true,null));
  const at=(i)=>facts[key(E.toFEN(R.positions[i]))]||null;let bk=0;try{bk=E.bookSound(E.openingBookPlies(R.plies.map(p=>p.san),R.positions,[]),(i)=>A[i].cls.label)||0;}catch(x){bk=0;}
  const rec={cp:evW,eng:R.positions.map((p,i)=>recOf(at(i),p.turn)),thr:{}};
  /* the sheet of a move is made when it is first asked for: a take reads its side's slips and one or two moves more, and all 67 of a game take four times as long as the grades */
  A.forEach((a,i)=>{let S;const make=()=>{const pre=at(i),post=at(i+1);if(!pre||!post)return null;const M=R.positions[i].turn,Ot=M==='w'?'b':'w';let thr=null,rep=null;
      if(/^(Inaccuracy|Mistake|Blunder|Miss)$/.test(E.effLabel(a.cls,i,bk)||'')){rep=(A[i+1]&&A[i+1].bestMove)||(R.plies[i+1]&&R.plies[i+1].move)||null;
        if(rep)try{const g3=E.makeMove(R.positions[i+1],rep);if(!E.isInCheck(g3.board,M))thr=facts[key(E.toFEN({...g3,turn:Ot,ep:null}))]||null;}catch(x){thr=null;}if(thr)rec.thr[i]=recOf(thr,Ot);}
      return E.factSheet(R.positions[i],R.plies[i].move,{pre:{pv:pre.pv,cpW:whiteCp(pre,M)},post:{pv:post.pv,cpW:whiteCp(post,Ot)},rep:thr?E.fxU(rep):null,thr:thr?{pv:thr.pv,cpW:whiteCp(thr,Ot)}:null})||null;};
    Object.defineProperty(a,'fx',{configurable:true,enumerable:true,get(){return S===undefined?(S=make()):S;}});});
  const uc=side(id),S={w:{moves:0,counts:{}},b:{moves:0,counts:{}},userColor:uc,book:bk};
  A.forEach((a,i)=>{const s=S[R.positions[i].turn],L=E.effLabel(a.cls,i,bk)||'';if(L&&L!=='Book')s.moves++;s.counts[L]=(s.counts[L]||0)+1;});
  return {id,pgn:g.pgn,analysis:A,plies:R.plies,positions:R.positions,plyBase:0,headers:{White:g.white,Black:g.black,Result:g.res,...(g.how?{Termination:g.how}:null)/* how it ended, as the app's own headers hold it: the take reads it (RV85) */},summary:S,rec};}
module.exports={ids,pgn,side,result,review,label,name,DIR};
if(require.main===module){const E=require('../engine-extract.js'),want=process.argv.slice(2);console.log('chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
  for(const id of (want.length?want:ids())){const rv=review(E,id);console.log(id+' '+rv.summary.userColor+' '+rv.headers.Result+' | '+(typeof E.takeParts==='function'?E.takeParts(rv,'').join(' | '):E.coachTake(rv)));}}
