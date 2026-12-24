// gates/record-audit2-positions.js - batch 18, seat B4 (RV81, RV82): WHAT THE ENGINE SAYS ABOUT THE NAMED POSITIONS OF THE SECOND APP AUDIT, RECORDED ONCE.
//
// The audit of 23 Dec 2026 (docs/app-audit-2-review, findings B1-01 to B1-13) read 1,966 sentences over 31 of his games. Those games are not in this repository; what the findings do give is
// each example's position, the move played and its grade. gates/fixtures/audit-2026-12-23/review-positions.json holds that list, and this file fills in, for each one:
//   pre     the best line before the move and its score, with the second choice beside it (MultiPV 2: 'the only good move' is a claim about the second)
//   post    the best line after the move and its score (its first move is the reply the sentence names)
//   thr     the null move after that reply: what the reply threatens
//   back    the best line after the reply (the answer to it: does it take the piece that threatens, does the attacked piece move)
//   own     the null move after the move itself, when it is no check: what the side that made it would do next, its own threat (RV82)
// Scores are in the SIDE TO MOVE's frame, cp or mate, as in gates/fixtures/kunal/kunal-40-facts.json. The engine is the app's own stockfish-18-lite-single.js in node: one process, one thread,
// Hash 16, the table cleared before each question, depth CT_DEPTH (16, the review's own) under a cap of CT_MOVETIME ms.
// REPORT ONLY: not a gate, asserts nothing. Gates 555 and 556 read the file with no engine on their clock.
// usage: node gates/record-audit2-positions.js [file]      resumes: a position that has its facts at the same depth is skipped.
'use strict';
process.env.CT_EXTRACT_ALLOW_STALE='1';
const fs=require('fs'),path=require('path'),cp=require('child_process');const E=require('./engine-extract');
const FILE=process.argv[2]||path.join(__dirname,'fixtures','audit-2026-12-23','review-positions.json');const SF=path.join(__dirname,'..','stockfish-18-lite-single.js');
const DEPTH=+(process.env.CT_DEPTH||16),CAP=+(process.env.CT_MOVETIME||6000);
function engine(){const p=cp.spawn(process.execPath,[SF],{stdio:['pipe','pipe','ignore']});let buf='',on=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(on)on(l);}});const send=(s)=>p.stdin.write(s+'\n');
  const until=(w)=>new Promise(ok=>{on=(l)=>{if(l===w){on=null;ok();}};});
  return {async init(){send('uci');await until('uciok');send('setoption name Hash value 16');send('isready');await until('readyok');},
    async ask(fen,mpv){send('setoption name MultiPV value '+(mpv||1));send('ucinewgame');send('isready');await until('readyok');
      return new Promise(ok=>{const o={};let d=0;on=(l)=>{if(/^info /.test(l)&&/ pv /.test(l)){const m=/ score (cp|mate) (-?\d+)/.exec(l),k=/ multipv (\d+)/.exec(l),x=/ depth (\d+)/.exec(l);if(!m)return;d=x?+x[1]:d;o[k?+k[1]:1]={pv:l.split(' pv ')[1].trim().split(/\s+/).slice(0,16),[m[1]]:+m[2],depth:d};}
          else if(/^bestmove/.test(l)){on=null;ok(o);}};send('position fen '+fen);send('go depth '+DEPTH+' movetime '+CAP);});},
    quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
const nullAfter=(g)=>{const M=g.turn==='w'?'b':'w';if(E.isInCheck(g.board,g.turn))return null;return E.toFEN({...g,turn:M,ep:null});};
const over=(g)=>/checkmate|stalemate/.test(E.getStatus(g));
(async()=>{const rec=JSON.parse(fs.readFileSync(FILE,'utf8'));const e=engine();await e.init();let n=0;const t0=Date.now();
  rec.engine={file:'stockfish-18-lite-single.js (node)',depth:DEPTH,movetimeCap:CAP,hash:16,threads:1,clearedPerQuestion:true,at:new Date().toISOString()};
  for(const p of rec.positions){if(p.facts&&p.facts.depth===DEPTH)continue;const g=E.fromFEN(p.fen),mv=E.findMoveBySAN(g,p.mv);if(!mv)throw new Error(p.k+' '+p.mv+' is not legal in '+p.fen);const post=E.makeMove(g,mv);
    const f={depth:DEPTH};const a=await e.ask(p.fen,2);f.pre=a[1];if(a[2])f.second=a[2];
    if(!over(post)){f.post=(await e.ask(E.toFEN(post)))[1];const rm=f.post&&E.uciToMove(post,f.post.pv[0]);if(rm){const g3=E.makeMove(post,rm);if(!over(g3)){f.back=(await e.ask(E.toFEN(g3)))[1];const nf=nullAfter(g3);if(nf)f.thr=(await e.ask(nf))[1];}}const of=nullAfter(post);if(of)f.own=(await e.ask(of))[1];}
    p.facts=f;n++;fs.writeFileSync(FILE,JSON.stringify(rec,null,1)+'\n');}
  e.quit();console.log(n+' positions asked, '+rec.positions.length+' in the file, '+Math.round((Date.now()-t0)/1000)+' s, depth '+DEPTH);process.exit(0);})();
