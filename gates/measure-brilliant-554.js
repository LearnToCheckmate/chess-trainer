// gates/measure-brilliant-554.js - #554 seat B3: THE BRILLIANT RULE OVER EVERY CORPUS THE BRILLIANCY GATES USE, BEFORE AND AFTER.
// REPORT-ONLY: asserts nothing. It grades every ply through the SHIPPED sfGradePly (gates/engine-extract.js, so CT_SRC=<a chess.jsx>
// measures another tree) and prints the Brilliant plies of each corpus, so a rule change can be diffed move by move:
//   K  his own games: gates/fixtures/kunal/kunal-40.pgn with the app's recorded review numbers (kunal-40-evals.json; no engine)
//   F  the named chess.com Brilliants of gates/brilliant-fixed-tests.json, on their recorded numbers (no engine)
//   C  the 28 classics games of gates/fixtures/brilliancy-classics-games.json, every ply, on the APP'S OWN ENGINE's numbers
//      (stockfish-18-lite-single, MultiPV 2, Hash 16, go depth 16 - make-brilliancy-classics.js's settings). Those numbers are kept in
//      gates/fixtures/brilliancy-classics-engine.json, so the classics re-grade with no engine on every later run and in gate 271.
// usage: node gates/measure-brilliant-554.js [--search] [--json out.json]   (--search runs the engine for any classics ply not yet kept;
// CT_JOBS engines, default 2). It prints the chess.jsx md5 it read.
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');
const E=require('./engine-extract');const C=require('./make-brilliancy-classics.js');
// THE CHECKER is always the working tree's (brilClaimCheck, #554 item 83), whatever CT_SRC grades: so a BEFORE tree's sentences are
// checked by the same instrument as the AFTER tree's. Loaded as a second copy of engine-extract over ../chess.jsx.
const CK=(()=>{const k=require.resolve('./engine-extract');const keep=require.cache[k];delete require.cache[k];const sv=process.env.CT_SRC;delete process.env.CT_SRC;
  let m=null;try{m=require('./engine-extract');}catch(e){m=null;}if(sv!==undefined)process.env.CT_SRC=sv;require.cache[k]=keep;return m&&typeof m.brilClaimCheck==='function'?m:null;})();
const claim=(pos,pl,g)=>{if(!CK)return '';try{const c=CK.brilClaimCheck(pos,pl,g,null);return c.give?' claim ok':' CLAIM FAILS: '+c.why.join('; ');}catch(e){return ' claim ERR '+e.message;}};
const ROOT=path.join(__dirname,'..');const SF=path.join(ROOT,'stockfish-18-lite-single.js');const DEPTH=16;
const CACHE=path.join(__dirname,'fixtures','brilliancy-classics-engine.json');
function engine(){
  const p=cp.spawn(process.execPath,[SF],{stdio:['pipe','pipe','ignore']});let buf='',waiter=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const line=buf.slice(0,k).trim();buf=buf.slice(k+1);if(waiter)waiter(line);}});
  const send=s=>p.stdin.write(s+'\n');const until=(pred)=>new Promise(res=>{waiter=(l)=>{if(pred(l)){waiter=null;res(l);}};});
  return {async init(){send('uci');await until(l=>l==='uciok');send('setoption name MultiPV value 2');send('setoption name Hash value 16');send('setoption name UCI_LimitStrength value false');send('isready');await until(l=>l==='readyok');},
    eval(fen){return new Promise(res=>{const sign=fen.split(' ')[1]==='w'?1:-1;let cpv=null,mate=null,cp2=null,mate2=null,alt=null;
      waiter=(l)=>{if(l.startsWith('info ')&&/ score /.test(l)){const mpv=+((/ multipv (\d+)/.exec(l)||[])[1]||1);const m=/ score (cp|mate) (-?\d+)/.exec(l);if(!m)return;const v=+m[2],first=(/ pv (\S+)/.exec(l)||[])[1];
        if(mpv===1){if(m[1]==='mate'){mate=E.mateW(v,sign);cpv=null;}else{cpv=sign*v;mate=null;}}else if(mpv===2){if(m[1]==='mate'){mate2=E.mateW(v,sign);cp2=null;}else{cp2=sign*v;mate2=null;}if(first)alt=first;}}
        else if(l.startsWith('bestmove')){waiter=null;const bm=l.split(/\s+/)[1];res({cp:cpv,mate,cp2,mate2,alt,bestmove:bm&&bm!=='(none)'?bm:null});}};
      send('ucinewgame');send('position fen '+fen);send('go depth '+DEPTH);});},quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
function toW(pos,r){let cpW;if(!r)cpW=Math.round(E.evalPawns(pos)*100);else if(r.mate!=null)cpW=r.mate>0?(100000-r.mate*100):(-100000-r.mate*100);else cpW=(r.cp==null?Math.round(E.evalPawns(pos)*100):r.cp);
  try{if(E.getStatus(pos)==='checkmate')cpW=(pos.turn==='w')?-99950:99950;}catch(e){}
  let cp2W=null;if(r){if(r.mate2!=null)cp2W=r.mate2>0?(100000-r.mate2*100):(-100000-r.mate2*100);else if(r.cp2!=null)cp2W=r.cp2;}return [cpW,cp2W,r?r.bestmove:null,r?r.alt:null];}
// grade every ply of a replayed game from per-position [cpW,cp2W,best,alt]; returns the Brilliant plies
function brilliantsOf(R,ev,name){const N=R.plies.length;const evW=ev.map(x=>x[0]),ev2W=ev.map(x=>x[1]),bU=ev.map(x=>x[2]),aU=ev.map(x=>x[3]);const out=[];
  for(let i=0;i<N;i++){const h=E.gradeHist(R,evW,bU,i);const a=E.sfGradePly(R.positions[i],R.plies[i].move,evW[i],evW[i+1],ev2W[i],bU[i],aU[i],null,undefined,false,h);
    if(a.cls.label==='Brilliant'){const g=a.gate||{};out.push(name(i)+' ['+g.arm+' '+g.gT+(g.gSq||'')+' sac '+g.sac+']'+claim(R.positions[i],R.plies[i].move,g));}}
  return out;}
function corpusK(){const P=fs.readFileSync(path.join(__dirname,'fixtures/kunal/kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
  const D=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/kunal/kunal-40-evals.json'),'utf8'));const rows=[];let plies=0;
  for(const url of Object.keys(D.games)){const G=D.games[url];const R=E.loadSANs(E.parsePGN(P[G.gi]));if(!R.ok)continue;const e=G.entry;const N=R.plies.length;if(e.evW.length<N+1)continue;plies+=N;
    const ev=e.evW.map((w,i)=>[w,e.ev2W[i],e.bU[i],e.aU[i]]);const id=url.split('/').pop();
    for(const b of brilliantsOf(R,ev,i=>(Math.floor(i/2)+1)+(i%2?'...':'.')+R.plies[i].san))rows.push(id+' '+b);}
  return {plies,rows};}
function corpusF(){const T=JSON.parse(fs.readFileSync(path.join(__dirname,'brilliant-fixed-tests.json'),'utf8')).tests;const rows=[];
  for(const t of T){const pos=E.fromFEN(t.fen);const pl=E.getLegal(pos).find(m=>E.cleanSAN(E.toSAN(pos,m,E.applyMove(pos.board,m)))===E.cleanSAN(t.san));
    const g=pl?E.brilliantGate(pos,pl,t.loss,t.evA,t.evB,t.evN,3):null;if(g&&g.ok)rows.push(t.id+' '+t.label+' ['+g.arm+' '+g.gT+(g.gSq||'')+' sac '+g.sac+']'+claim(pos,pl,g));}
  return {plies:T.length,rows};}
async function corpusC(search){const {games}=C.load();let cache={};try{cache=JSON.parse(fs.readFileSync(CACHE,'utf8')).fens||{};}catch(e){}
  const need=[];const Rs=games.map(g=>{const RR=C.replay(g);RR.r.positions.forEach(p=>{const f=E.toFEN(p);const st=E.getStatus(p);if(!(f in cache)&&st!=='checkmate'&&st!=='stalemate'&&need.indexOf(f)<0)need.push(f);});return {g,RR};});
  if(need.length&&search){const K=Math.max(1,+(process.env.CT_JOBS||2));let k=0;const t0=Date.now();
    await Promise.all(Array.from({length:K},async()=>{const eng=engine();await eng.init();while(k<need.length){const f=need[k++];const p=E.fromFEN(f);cache[f]=toW(p,await eng.eval(f));if(k%100===0)process.stderr.write(k+'/'+need.length+' '+Math.round((Date.now()-t0)/1000)+'s\n');}eng.quit();}));
    const ord={};Object.keys(cache).sort().forEach(f=>{ord[f]=cache[f];});
    fs.writeFileSync(CACHE,JSON.stringify({what:'the app engine (stockfish-18-lite-single, MultiPV 2, Hash 16, go depth '+DEPTH+') on every position of the 28 classics games: fen -> [cpW, cp2W, best uci, second uci], White-frame centipawns as chess.jsx _store writes them. Written by gates/measure-brilliant-554.js --search.',depth:DEPTH,fens:ord})+'\n');}
  else if(need.length)throw new Error(need.length+' classics positions have no kept engine numbers: run with --search');
  const rows=[];let plies=0;const meas={};
  for(const {g,RR} of Rs){const ev=RR.r.positions.map(p=>{const f=E.toFEN(p);return cache[f]||toW(p,null);});plies+=RR.r.plies.length;
    for(const b of brilliantsOf(RR.r,ev,RR.name))rows.push(g.id+' '+b);
    // the record make-brilliancy-classics.js --measure writes, from the same numbers (so --write-measured needs no engine)
    const R=RR.r,N=R.plies.length,evW=ev.map(x=>x[0]),ev2W=ev.map(x=>x[1]),bU=ev.map(x=>x[2]),aU=ev.map(x=>x[3]);const bril=[],labels=[];
    for(let i=0;i<N;i++){const h=E.gradeHist(R,evW,bU,i);const a=E.sfGradePly(R.positions[i],R.plies[i].move,evW[i],evW[i+1],ev2W[i],bU[i],aU[i],null,undefined,false,h);
      labels.push(a.cls.label);if(a.cls.label==='Brilliant')bril.push({i,move:RR.name(i),evBefore:evW[i],evAfter:evW[i+1],best:bU[i]});}
    meas[g.id]={plies:N,status:RR.status,brilliant:bril,labels:labels.map(l=>l[0]+l[1]).join(' ')};}
  return {plies,rows,meas};}
module.exports={corpusK,corpusF,corpusC,CACHE};
if(require.main===module)(async()=>{
  const a=process.argv.slice(2);const out={src:E.SRC_PATH,md5:E.SOURCE_MD5,rule:E.BRIL_RULE};
  console.log('# measure-brilliant-554 | chess.jsx',E.SRC_PATH,'md5',E.SOURCE_MD5,'| rule',E.BRIL_RULE);
  for(const [k,f] of [['K',corpusK],['F',corpusF],['C',()=>corpusC(a.includes('--search'))]]){const r=await f();out[k]=r;
    console.log('\n## '+k+' plies '+r.plies+' | Brilliant '+r.rows.length+' | sentence claim fails '+r.rows.filter(x=>/CLAIM FAILS/.test(x)).length);r.rows.forEach(x=>console.log('  '+x));}
  if(a.includes('--write-measured')){fs.writeFileSync(C.MEAS,JSON.stringify({srcMd5:E.SOURCE_MD5,engine:path.basename(SF),depth:DEPTH,rule:E.BRIL_RULE,games:out.C.meas},null,1)+'\n');console.log('# written',path.relative(ROOT,C.MEAS),'from the kept engine numbers');}
  if(out.C)delete out.C.meas;
  const j=a.indexOf('--json');if(j>=0)fs.writeFileSync(a[j+1],JSON.stringify(out,null,1)+'\n');
})().catch(e=>{console.error(e);process.exit(1);});
