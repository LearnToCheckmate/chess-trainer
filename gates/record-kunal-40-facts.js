// gates/record-kunal-40-facts.js - #555 seat B2, jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04,
// the rebuild's step (1) "measure first" and the engine half of step (2): RECORD WHAT THE ENGINE SAYS ABOUT EVERY POSITION OF HIS 40 GAMES
// ONCE, so the truth gate (gate 318) and the measurement (gates/measure-explanations.js) can check every sentence against the engine with no
// engine on the suite's clock - the same split as gates/record-kunal-40-evals.js (raw review output) and gate 239.
//
// REPORT-ONLY: not a gate, asserts nothing. For each game of gates/fixtures/kunal/kunal-40.pgn it asks Stockfish (the app's own
// stockfish-18-lite-single, in node, one process, MultiPV 1, Hash 16, a cleared table per position) about:
//   P  every position of the game (the best line, its score in the side-to-move frame, cp or mate);
//   N  the NULL-MOVE position after every move (the side that just moved moves again: what the move just played THREATENS);
//   R  for every slip ply (Blunder, Mistake, Inaccuracy, Miss by the tree's own grading), the position after the review's reply
//      (next.bestMove, or the reply played) and ITS null move (what that reply threatens - the threat the ladder's W5 names).
// Keyed by FEN without the move counters, so a position met twice is asked once. Depth CT_DEPTH (default 16, the review's own
// depth) capped by CT_MOVETIME ms (default 4000). NOT native Stockfish at depth 22 (the job's step 1 asks for that): no native
// binary exists in this container; the file says which engine, depth and cap it used.
// usage: node gates/record-kunal-40-facts.js [out.json] [maxGames]   resumes: FENs already in out are skipped.
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');
const E=require('./engine-extract');
const ROOT=path.join(__dirname,'..');
const SF=path.join(ROOT,'stockfish-18-lite-single.js');
const DEPTH=+(process.env.CT_DEPTH||16),CAP=+(process.env.CT_MOVETIME||4000);
const FX=path.join(__dirname,'fixtures','kunal');
const OUT=process.argv[2]||path.join(FX,'kunal-40-facts.json');
const MAX=parseInt(process.argv[3]||'999',10);
function engine(){
  const p=cp.spawn(process.execPath,[SF],{stdio:['pipe','pipe','ignore']});
  let buf='',waiter=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const line=buf.slice(0,k).trim();buf=buf.slice(k+1);if(waiter)waiter(line);}});
  const send=s=>p.stdin.write(s+'\n');
  const until=(pred)=>new Promise(res=>{waiter=(l)=>{if(pred(l)){waiter=null;res(l);}};});
  return {
    async init(){send('uci');await until(l=>l==='uciok');send('setoption name Hash value 16');send('isready');await until(l=>l==='readyok');},
    ask(fen){return new Promise(res=>{let pv=null,cpv=null,mate=null,depth=0;
      waiter=(l)=>{if(l.startsWith('info ')&&/ pv /.test(l)){const m=/ score (cp|mate) (-?\d+)/.exec(l),d=/ depth (\d+)/.exec(l);if(m){if(m[1]==='mate'){mate=+m[2];cpv=null;}else{cpv=+m[2];mate=null;}}depth=d?+d[1]:depth;pv=l.split(' pv ')[1].trim().split(/\s+/).slice(0,16);}
        else if(l.startsWith('bestmove')){waiter=null;const bm=l.split(' ')[1];res({pv:pv&&pv.length?pv:(bm&&bm!=='(none)'?[bm]:[]),cp:cpv,mate,depth});}};
      send('ucinewgame');send('position fen '+fen);send('go depth '+DEPTH+' movetime '+CAP);});},
    quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}
  };
}
const key=(fen)=>fen.split(' ').slice(0,4).join(' ');
const nullOf=(g)=>{try{const M=g.turn,Ot=M==='w'?'b':'w';if(E.isInCheck(g.board,M))return null;   // the side to move is in check: no null move
  const n={...g,turn:Ot,ep:null};if(E.isInCheck(n.board,M))return null;return E.toFEN(n);}catch(e){return null;}};
// the side that just moved (opposite of g.turn) moves again
const nullAfter=(g)=>{try{const Ot=g.turn,M=Ot==='w'?'b':'w';if(E.isInCheck(g.board,Ot))return null;return E.toFEN({...g,turn:M,ep:null});}catch(e){return null;}};
(async()=>{
  const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
  const D=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
  let rec={about:'',engine:'',facts:{}};try{rec=JSON.parse(fs.readFileSync(OUT,'utf8'));}catch(e){}
  rec.about='Engine facts for every position of gates/fixtures/kunal/kunal-40.pgn (P), the null move after every move (N: what that move threatens), and for every slip ply the position after the review reply and its null move (R). Keyed by FEN without move counters. pv: UCI best line (up to 16 plies); cp or mate in the SIDE-TO-MOVE frame. Written by gates/record-kunal-40-facts.js; read by gates/measure-explanations.js and gate 318.';
  rec.engine={file:'stockfish-18-lite-single.js (node)',depth:DEPTH,movetimeCap:CAP,multipv:1,hash:16,clearedPerPosition:true,chessJsxMd5:E.SOURCE_MD5,at:new Date().toISOString()};
  const want=[];const seen=new Set(Object.keys(rec.facts));const add=(fen,why)=>{if(!fen)return;const k=key(fen);if(seen.has(k))return;seen.add(k);want.push({fen,k,why});};
  let games=0;
  for(const url of Object.keys(D.games)){if(games>=MAX)break;const G=D.games[url];const R=E.loadSANs(E.parsePGN(PGN[G.gi]));if(!R.ok)continue;const e=G.entry;const N=R.plies.length;if(e.evW.length<N+1)continue;games++;
    for(let i=0;i<=N;i++){add(E.toFEN(R.positions[i]),'P');if(i>0)add(nullAfter(R.positions[i]),'N');}
    const A=[];for(let i=0;i<N;i++){const h=E.gradeHist(R,e.evW,e.bU,i);A.push(E.sfGradePly(R.positions[i],R.plies[i].move,e.evW[i],e.evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,true,h));}
    for(let i=0;i<N;i++){const Lb=E.effLabel(A[i].cls,i,0);if(!/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(Lb))continue;
      const post=R.positions[i+1];const rep=(A[i+1]&&A[i+1].bestMove)||(R.plies[i+1]&&R.plies[i+1].move)||null;if(!rep)continue;
      // the best move's position too (the alternative's own line), for the W3 and the 'could have' sentences
      if(A[i].bestMove){try{const gb=E.makeMove(R.positions[i],A[i].bestMove);add(E.toFEN(gb),'B');}catch(x){}}
      try{const g3=E.makeMove(post,rep);add(E.toFEN(g3),'R');add(nullAfter(g3),'RN');}catch(x){}}}
  console.log('record-kunal-40-facts: chess.jsx md5 '+E.SOURCE_MD5+', '+games+' games, '+want.length+' positions to ask ('+Object.keys(rec.facts).length+' already recorded), depth '+DEPTH+' cap '+CAP+' ms');
  const eng=engine();await eng.init();const t0=Date.now();let n=0;
  for(const w of want){const r=await eng.ask(w.fen);rec.facts[w.k]=Object.assign({why:w.why},r);n++;
    if(n%100===0){fs.writeFileSync(OUT,JSON.stringify(rec));console.log(n+'/'+want.length+' '+Math.round((Date.now()-t0)/1000)+'s');}}
  fs.writeFileSync(OUT,JSON.stringify(rec));eng.quit();
  console.log('recorded '+Object.keys(rec.facts).length+' positions in '+OUT+' ('+Math.round((Date.now()-t0)/1000)+' s)');
})().catch(e=>{console.error(e);process.exit(1);});
