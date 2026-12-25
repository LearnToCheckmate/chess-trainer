// gates/record-natural-wrong-moves.js - batch 18, seat B4 (PZ22): THE WRONG MOVES A PLAYER WOULD REALLY TRY, AND WHAT THE ENGINE SAYS AFTER THEM, RECORDED ONCE.
//
// The second app audit (docs/app-audit-2-puzzles, B3-03, B3-04, B3-10) read the line after a wrong move over "natural wrong moves: the engine's first choices at depth 3". For every puzzle of the pack this
// takes the first three choices at depth 3 (MultiPV 8) that the app does not take as right (not the answer, not one of its `also` moves, not a mate), and asks the engine at a fixed depth, so that a second
// recording says the same:
//   base   the puzzle's own position, its score from the side that solves it
//   cp, mate, pv   the position after the wrong move: the score in the OTHER side's frame and its best line, as the app's 0.3 second search gives them to the line under the board
//   caps   every capture they then have of a knight, a bishop, a rook or a queen: the score AFTER it, in the frame of the side that solves (a number in centipawns, or '#3' / '#-3'). It is the judge of a
//          capture named on the line: one that loses the game for them, or gives the win back, is a capture they would not make.
// Gate 550 reads the file with no engine on its clock. The engine is the app's own stockfish-18-lite-single.js in node: one process, one thread, Hash 16, the table cleared before each question.
// --later [out.json] (batch 18, B45, the final read's puzzles-tactics-2) writes gates/fixtures/550-later-moves.json instead: the engine's score after each capture that gate 550's own count is in doubt about at
// the later moves of the pack (laterDoubt in that gate says which: he takes as much back at once, on another square), in the frame of the side that solves. Row by row, resumes too.
// REPORT ONLY: not a gate, asserts nothing. usage: node gates/record-natural-wrong-moves.js [out.json] [from] [to]     resumes: a puzzle that has its facts is skipped; CT_SECS ends it cleanly after so many seconds.
'use strict';
process.env.CT_EXTRACT_ALLOW_STALE='1';
const fs=require('fs'),path=require('path'),cp=require('child_process');const E=require('./engine-extract');
const OUT=process.argv[2]||path.join(__dirname,'fixtures','550-natural-wrong-moves.json'),FROM=+(process.argv[3]||0),TO=+(process.argv[4]||1e9);const SF=path.join(__dirname,'..','stockfish-18-lite-single.js');
const DEPTH=12,CAPDEPTH=10,CAP=3000,SECS=+(process.env.CT_SECS||1e9);
const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n'),i0=src.findIndex(l=>l.startsWith('const PUZZLES=[')),j0=src.findIndex(l=>l.startsWith('const PZ_TIERS='));const {PZ}=Function(src.slice(i0,j0+1).join('\n')+';return {PZ};')();
function engine(){const p=cp.spawn(process.execPath,[SF],{stdio:['pipe','pipe','ignore']});let buf='',on=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(on)on(l);}});const send=(s)=>p.stdin.write(s+'\n');const until=(w)=>new Promise(ok=>{on=(l)=>{if(l===w){on=null;ok();}};});
  return {async init(){send('uci');await until('uciok');send('setoption name Hash value 16');send('isready');await until('readyok');},
    async ask(fen,depth,mpv){send('setoption name MultiPV value '+(mpv||1));send('ucinewgame');send('isready');await until('readyok');
      return new Promise(ok=>{const o={};on=(l)=>{if(/^info /.test(l)&&/ pv /.test(l)){const m=/ score (cp|mate) (-?\d+)/.exec(l),k=/ multipv (\d+)/.exec(l);if(m)o[k?+k[1]:1]={pv:l.split(' pv ')[1].trim().split(/\s+/).slice(0,8),[m[1]]:+m[2]};}else if(/^bestmove/.test(l)){on=null;ok(o);}};send('position fen '+fen);send('go depth '+depth+' movetime '+CAP);});},
    quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
const uci=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():''),bare=(s)=>String(s).replace(/[+#!?]/g,'');
(async()=>{const la=process.argv.indexOf('--later');if(la>0){const J=require('./regress/550-a-wrong-move-gets-its-true-reason.js'),F=process.argv[la+1]||path.join(__dirname,'fixtures','550-later-moves.json');let have={};try{for(const r of JSON.parse(fs.readFileSync(F,'utf8')).rows)have[r.slice(0,4).join(' ')]=r;}catch(e){}
    const D=J.laterDoubt(PZ),e=engine();await e.init();const t0=Date.now(),rows=[];let asked=0,left=0;for(const d of D.rows){const k=[d.id,d.k,d.m,d.c].join(' ');if(!have[k]){if((Date.now()-t0)/1000>SECS){left++;continue;}const z=(await e.ask(d.fen,DEPTH))[1];if(!z)continue;asked++;have[k]=[d.id,d.k,d.m,d.c,z.mate!=null?'#'+z.mate:z.cp];}rows.push(have[k]);}
    fs.writeFileSync(F,JSON.stringify({about:'PZ22 (batch 18, the final read): [puzzle, his move (1 the second), the wrong move, the capture that answers it, the engine\'s score after that capture for the side that solves (centipawns, or #mate)], for every later move where gate 550\'s own count finds that he takes as much back at once on another square. Written by gates/record-natural-wrong-moves.js --later, read by gate 550 (TC-PZ22p).',engine:{file:'stockfish-18-lite-single.js (node)',depth:DEPTH,movetimeCap:CAP,hash:16,threads:1,clearedPerQuestion:true},tried:D.tried,rows}).replace(/,\[/g,',\n[')+'\n');
    e.quit();console.log(D.tried+' later moves looked at, '+D.rows.length+' captures in doubt, '+asked+' asked now, '+left+' left, '+((Date.now()-t0)/1000).toFixed(1)+' s');process.exit(0);}
  let rec={about:'',puzzles:{}};try{rec=JSON.parse(fs.readFileSync(OUT,'utf8'));}catch(e){}
  rec.about="PZ22 (batch 18): for every puzzle of the pack, the first three choices of the engine at depth 3 that the app does not take as right, and what the engine says after each. id -> {sol, base:{cp|mate}, wrong:[{m:uci, cp|mate, pv, caps:{uci: cp or '#n'}}]}: base and caps in the frame of the side that solves, cp and mate of a wrong move in the frame of the other side, who is to move. Written by gates/record-natural-wrong-moves.js (its header says how), read by gate 550.";
  rec.engine={file:'stockfish-18-lite-single.js (node)',pick:'depth 3, MultiPV 8',depth:DEPTH,capsDepth:CAPDEPTH,movetimeCap:CAP,hash:16,threads:1,clearedPerQuestion:true};
  const e=engine();await e.init();const t0=Date.now();let n=0;const save=()=>fs.writeFileSync(OUT,JSON.stringify(rec).replace(/,"([^"]+)":\{"sol"/g,',\n"$1":{"sol"')+'\n');
  for(let k=FROM;k<Math.min(TO,PZ.length);k++){const p=PZ[k];if(rec.puzzles[p.id])continue;if((Date.now()-t0)/1000>SECS)break;
    const g=E.fromFEN(p.fen),right=[p.sol[0]].concat((p.also&&Array.isArray(p.also[0])&&p.also[0])||[]).map(bare);const a=await e.ask(p.fen,3,8);const wrong=[];
    for(const i of Object.keys(a).map(Number).sort((x,y)=>x-y)){if(wrong.length>=3)break;const m=E.uciToMove(g,a[i].pv[0]);if(!m)continue;const g2=E.makeMove(g,m);if(right.includes(bare(E.toSAN(g,m,g2.board)))||E.getStatus(g2)==='checkmate')continue;
      const row={m:uci(m)},st=E.getStatus(g2);if(st==='playing'||st==='check'){const q=(await e.ask(E.toFEN(g2),DEPTH))[1];if(q){if(q.mate!=null)row.mate=q.mate;else row.cp=q.cp;row.pv=q.pv;}
        const caps={};if(q&&q.mate!==1)for(const c of E.getLegal(g2)){const t=g2.board[c.tr][c.tc];if(!t||!/[nbrq]/.test(t.t)||(c.promo&&!/q/i.test(c.promo)))continue;const g3=E.makeMove(g2,c),s3=E.getStatus(g3);
          if(s3!=='playing'&&s3!=='check'){caps[uci(c)]=s3==='checkmate'?'#-0':0;continue;}const z=(await e.ask(E.toFEN(g3),CAPDEPTH))[1];if(z)caps[uci(c)]=z.mate!=null?'#'+z.mate:z.cp;}
        if(Object.keys(caps).length)row.caps=caps;}
      wrong.push(row);}
    const b=(await e.ask(p.fen,DEPTH))[1]||{};const base={};if(b.mate!=null)base.mate=b.mate;else base.cp=b.cp;rec.puzzles[p.id]={sol:p.sol[0],base,wrong};n++;if(n%25===0)save();}
  save();e.quit();console.log(n+' puzzles asked, '+Object.keys(rec.puzzles).length+' of '+PZ.length+' in the file, '+((Date.now()-t0)/1000).toFixed(1)+' s, depth '+DEPTH);process.exit(0);})();
