// gates/record-natural-wrong-moves.js - batch 18, seat B4 (PZ22): THE WRONG MOVES A PLAYER WOULD REALLY TRY, AND WHAT THE ENGINE SAYS AFTER THEM, RECORDED ONCE.
//
// The second app audit (docs/app-audit-2-puzzles, B3-03, B3-04, B3-10) read the line after a wrong move over "natural wrong moves: the engine's first choices at depth 3". For every puzzle of the pack this
// takes the first three choices at depth 3 (MultiPV 8) that are neither the answer nor a mate, and asks the engine, at a fixed depth so that a second recording says the same:
//   base   the puzzle's own position (its score from the side that solves it)
//   post   the position after the wrong move: its best line and score, in the OTHER side's frame, as the app's 0.3 second search gives them to the line under the board
// Gate 550 reads the file with no engine on its clock. The engine is the app's own stockfish-18-lite-single.js in node: one process, one thread, Hash 16, the table cleared before each question.
// REPORT ONLY: not a gate, asserts nothing. usage: node gates/record-natural-wrong-moves.js [out.json] [from] [to]     resumes: a puzzle that has its facts at the same depth is skipped.
'use strict';
process.env.CT_EXTRACT_ALLOW_STALE='1';
const fs=require('fs'),path=require('path'),cp=require('child_process');const E=require('./engine-extract');
const OUT=process.argv[2]||path.join(__dirname,'fixtures','550-natural-wrong-moves.json'),FROM=+(process.argv[3]||0),TO=+(process.argv[4]||1e9);const SF=path.join(__dirname,'..','stockfish-18-lite-single.js');
const DEPTH=+(process.env.CT_DEPTH||12),CAP=+(process.env.CT_MOVETIME||3000);
const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n'),i0=src.findIndex(l=>l.startsWith('const PUZZLES=[')),j0=src.findIndex(l=>l.startsWith('const PZ_TIERS='));const {PZ}=Function(src.slice(i0,j0+1).join('\n')+';return {PZ};')();
function engine(){const p=cp.spawn(process.execPath,[SF],{stdio:['pipe','pipe','ignore']});let buf='',on=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(on)on(l);}});const send=(s)=>p.stdin.write(s+'\n');const until=(w)=>new Promise(ok=>{on=(l)=>{if(l===w){on=null;ok();}};});
  return {async init(){send('uci');await until('uciok');send('setoption name Hash value 16');send('isready');await until('readyok');},
    async ask(fen,depth,mpv){send('setoption name MultiPV value '+(mpv||1));send('ucinewgame');send('isready');await until('readyok');
      return new Promise(ok=>{const o={};on=(l)=>{if(/^info /.test(l)&&/ pv /.test(l)){const m=/ score (cp|mate) (-?\d+)/.exec(l),k=/ multipv (\d+)/.exec(l);if(m)o[k?+k[1]:1]={pv:l.split(' pv ')[1].trim().split(/\s+/).slice(0,10),[m[1]]:+m[2]};}else if(/^bestmove/.test(l)){on=null;ok(o);}};send('position fen '+fen);send('go depth '+depth+' movetime '+CAP);});},
    quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
const uci=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
(async()=>{let rec={about:'',puzzles:{}};try{rec=JSON.parse(fs.readFileSync(OUT,'utf8'));}catch(e){}
  rec.about="PZ22 (batch 18): for every puzzle of the pack, the first three choices of the engine at depth 3 that are neither the answer nor a mate, and what it says after each at a fixed depth. id -> {fen, sol, base:{cp|mate}, wrong:[{m:uci, cp|mate, pv}]}: base in the frame of the side that solves, wrong in the frame of the other side, who is to move. Written by gates/record-natural-wrong-moves.js (its header says how), read by gate 550.";
  rec.engine={file:'stockfish-18-lite-single.js (node)',pick:'depth 3, MultiPV 8',depth:DEPTH,movetimeCap:CAP,hash:16,threads:1,clearedPerQuestion:true};
  const e=engine();await e.init();const t0=Date.now();let n=0;const save=()=>fs.writeFileSync(OUT,JSON.stringify(rec).replace(/,"([^"]+)":\{"fen"/g,',\n"$1":{"fen"')+'\n');
  for(let k=FROM;k<Math.min(TO,PZ.length);k++){const p=PZ[k];if(rec.puzzles[p.id])continue;const g=E.fromFEN(p.fen),ans=E.findMoveBySAN(g,p.sol[0]);const a=await e.ask(p.fen,3,8);const wrong=[];
    for(const i of Object.keys(a).map(Number).sort((x,y)=>x-y)){if(wrong.length>=3)break;const m=E.uciToMove(g,a[i].pv[0]);if(!m||uci(m)===uci(ans))continue;const g2=E.makeMove(g,m);if(E.getStatus(g2)==='checkmate')continue;
      const row={m:uci(m)};if(!/mate/.test(E.getStatus(g2))){const q=(await e.ask(E.toFEN(g2),DEPTH))[1];if(q)Object.assign(row,q);}wrong.push(row);}
    const b=(await e.ask(p.fen,DEPTH))[1]||{};const base={};if(b.mate!=null)base.mate=b.mate;else base.cp=b.cp;rec.puzzles[p.id]={fen:p.fen,sol:p.sol[0],base,wrong};n++;if(n%25===0)save();}
  save();e.quit();console.log(n+' puzzles asked, '+Object.keys(rec.puzzles).length+' in the file, '+((Date.now()-t0)/1000).toFixed(1)+' s, depth '+DEPTH);process.exit(0);})();
