// gates/measure-brilliant-step7.js - #555 seat B2, jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04
// STEP 7 (decisions/brilliant-park-lifts-for-the-rebuilds-step-7-only-2026-12-04): THE BRILLIANT LABEL READ AGAINST THE ENGINE'S OWN LINE,
// AND QUESTION 117'S LIST OF WHAT EACH OPTION DROPS AND ADDS. REPORT-ONLY: asserts nothing, changes no Brilliant on screen.
//
// Stockfish names no Brilliants: the label is the app's rule on top of its numbers. Step 7 asks two things of a Brilliant, from the engine
// alone: (i) NEAR-BEST - the move is the engine's first line, or loses less win chance than the top of the Excellent band (CLS_BANDS[1][0],
// 3.6754; the same line option A of question 117 draws for clause A); and (ii) THE SACRIFICE SHOWS IN THE ENGINE'S LINE - the move and the
// engine's best line after it, counted by playing them (this file's own count: captures and promotions, until the line settles two quiet
// plies after the last capture, check or promotion), leave the mover two or more points down, or reach mate after the mover was two or
// more points down. A move the engine answers by not taking the piece, or by winning it straight back, gave nothing up in the engine's eyes.
// Because that literal reading drops most of chess.com's own Brilliants (a combination wins its material back: 6...Bxf2+ Kxf2 Qxd1), the
// report also gives a LOOSE reading of (ii): the mover is two or more points down at SOME point of the line, whatever it wins back later.
//
// The options of question 117 (B15-Q20 on the Desk), each built as a copy of the working tree's chess.jsx (string edits below, each checked
// to apply once): D today's rule 3; A clause A's line at the top of the Excellent band (803d79ba's dial); C = A and a piece that could be
// won where it stood never counts on the landing arm (clause E without the safe-square question, undoing his q25 pick B). These two
// reproduce the question's own numbers on the 42 reviews (A 33 and 9, C 33 and 7). OPTION B IS NOT BUILT HERE: its code is in no commit
// this seat could find, and the two readings tried of 'a piece left hanging one move after it was attacked' (clause C's hangAge > 1, and
// hangAge 1 refused) gave 30 and 9, and 28 and 4, not the question's 30 and 3 - so B is reported from the question's own list of moves,
// each read against step 7 here.
// Corpora: his 196 games (docs/chesscom-reviewed-games-<his account>-since-2026-09-01, one <game id>.pgn per game in a directory) with the 42
// saved chess.com reviews (docs/chesscom-saved-reviews-<his account>-2026-11-10), graded as gates/measure-brilliant-one-rule.js --rule3 grades
// them (the SHIPPED brilliantGate, rule 3, with the review's own inputs); and the 28 famous games (gates/fixtures/brilliancy-classics-games
// .json) graded by sfGradePly on their kept numbers (gates/fixtures/brilliancy-classics-engine.json).
// ENGINE: the app's stockfish-18-lite-single in node, MultiPV 2, Hash 16, go depth 16 (the depth the 117 numbers were measured at), one
// search per position before and after each candidate; kept in claude/agents/brilliant/555-step7-engine.json, so --report needs no engine.
// usage: node gates/measure-brilliant-step7.js --engine <pgn-dir>                 (CT_JOBS engines, default 2; resumes)
//        node gates/measure-brilliant-step7.js --report <pgn-dir> <saved-reviews.json> [out.txt]
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const ROOT=path.join(__dirname,'..');const SF=path.join(ROOT,'stockfish-18-lite-single.js');const DEPTH=16;
const CACHE=path.join(ROOT,'claude','agents','brilliant','555-step7-engine.json');
const NEAR=3.6754;
// BR7 (batch 17): rule A shipped, so clause A's test in chess.jsx now reads lossWin<_lineA (BRIL_A_LINE 3.6754). The variants are written
// against whichever form the measured tree carries, so D, A and C mean the same rules on a tree before BR7 and after it.
const SRC0=(()=>{try{return fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8');}catch(e){return '';}})();
const LA=SRC0.indexOf('lossWin<_lineA && evAfter>=BRIL_FLOOR')>=0?'lossWin<_lineA && evAfter>=BRIL_FLOOR':'lossWin<BRIL_A && evAfter>=BRIL_FLOOR';
const VARIANTS={
  D:LA==='lossWin<BRIL_A && evAfter>=BRIL_FLOOR'?[]:[[LA,'lossWin<8.2096 && evAfter>=BRIL_FLOOR']],
  A:[[LA,'lossWin<3.6754 && evAfter>=BRIL_FLOOR']],
  C:[[LA,'lossWin<3.6754 && evAfter>=BRIL_FLOOR'],['if(originPre>=3&&gapWin<BRIL_A){escape=brilHasEscape(pos,pl);if(!escape)land=0;}','if(originPre>=3){land=0;}']]};
// CT_BR1=1 [batch 17 BR1, jobs/measure-which-brilliant-rule-comes-closest-to-chess-com-2026-12-14]: the best-move rules, each rule D with clause A's line
// (loss under 8.2096 win percent) replaced: M0 the move IS the engine's best (lossWin is 0 for a played best move); M1 and M2 best or within 1 / 2 win
// percent of it; M3 within the top of the Excellent band (3.6754), which is option A's own line - so M3 reproduces A, the control for the other two.
// Report-only, and the default output of this script is unchanged without the flag.
if(process.env.CT_BR1){const L=LA;
  for(const [n,m] of [['M0','0.0001'],['M1','1'],['M2','2']])VARIANTS[n]=[[L,'lossWin<'+m+' && evAfter>=BRIL_FLOOR']];}
function engine(){
  const p=cp.spawn(process.execPath,[SF],{stdio:['pipe','pipe','ignore']});let buf='',waiter=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const line=buf.slice(0,k).trim();buf=buf.slice(k+1);if(waiter)waiter(line);}});
  const send=s=>p.stdin.write(s+'\n');const until=(pred)=>new Promise(res=>{waiter=(l)=>{if(pred(l)){waiter=null;res(l);}};});
  return {async init(){send('uci');await until(l=>l==='uciok');send('setoption name MultiPV value 2');send('setoption name Hash value 16');send('isready');await until(l=>l==='readyok');},
    eval(fen){return new Promise(res=>{const o={1:null,2:null};
      waiter=(l)=>{if(l.startsWith('info ')&&/ score /.test(l)&&/ pv /.test(l)){const mpv=+((/ multipv (\d+)/.exec(l)||[])[1]||1);const m=/ score (cp|mate) (-?\d+)/.exec(l);if(!m||!(mpv in o))return;
          o[mpv]={k:m[1],v:+m[2],pv:l.split(' pv ')[1].trim().split(/\s+/)};}
        else if(l.startsWith('bestmove')){waiter=null;res(o);}};
      send('ucinewgame');send('position fen '+fen);send('go depth '+DEPTH);});},quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
// side-to-move score -> the app's White-frame store (mate in n = +-(100000-100n))
const W=(fen,s)=>{if(!s)return null;const sg=fen.split(' ')[1]==='w'?1:-1;if(s.k==='mate')return s.v>0?sg*(100000-s.v*100):sg*(-100000-s.v*100);return sg*s.v;};
const loadCache=()=>{try{return JSON.parse(fs.readFileSync(CACHE,'utf8'));}catch(e){return {what:'',depth:DEPTH,fens:{}};}};
function games196(dir){return fs.readdirSync(dir).filter(f=>f.endsWith('.pgn')).sort().map(f=>({gid:f.replace(/\.pgn$/,''),pgn:fs.readFileSync(path.join(dir,f),'utf8')}));}
// the candidate plies, as --rule3 picks them (a rule-2 sacrifice term of 2 or more, or clause K's in-check capture)
function candidates(E,dir){const out=[];for(const {gid,pgn} of games196(dir)){const res=E.loadSANs(E.parsePGN(pgn));if(!res||!res.plies.length)continue;
  for(let i=0;i<res.plies.length;i++){const pos=res.positions[i],pl=res.plies[i].move;const g0=E.brilliantGate(pos,pl,0,0,0,null,2);let k=false;
    if(!g0.isSac&&E.isInCheck(pos.board,pos.turn)&&pos.board[pl.tr]&&pos.board[pl.tr][pl.tc]){try{k=E.brilCheckArm(pos,pl,E.makeMove(pos,pl),pos.turn).v>=2;}catch(e){k=false;}}
    if(g0.isSac||k)out.push({gid,res,i,pos,pl,san:res.plies[i].san,hW:(/\[White "([^"]*)"/.exec(pgn)||[])[1]||'',hB:(/\[Black "([^"]*)"/.exec(pgn)||[])[1]||''});}}
  return out;}
const uciOf=(E,m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
// --one <variant> <pgn-dir>: grade every candidate and the classics under one tree (CT_SRC), on the kept numbers
function one(variant,dir){const E=require('./engine-extract');const C=require('./make-brilliancy-classics.js');const cache=loadCache().fens;const out={md5:E.SOURCE_MD5,K:[],C:[]};
  for(const j of candidates(E,dir)){const f0=E.toFEN(j.pos),N=j.res.positions[j.i+1],f1=E.toFEN(N);const a=cache[f0],b=cache[f1];if(!a){out.K.push({gid:j.gid,i:j.i,miss:true});continue;}
    const before=a.w1;let after;const st=E.getStatus(N);if(st==='checkmate')after=j.pos.turn==='w'?99950:-99950;else if(st==='stalemate')after=0;else if(b)after=b.w1;else{out.K.push({gid:j.gid,i:j.i,miss:true});continue;}
    const mover=j.pos.turn;let loss=Math.min(1500,Math.max(0,mover==='w'?(before-after):(after-before)));const wasBest=a.b===uciOf(E,j.pl);if(wasBest)loss=0;
    const evA=Math.max(-99,Math.min(99,after/100)),evB=Math.max(-99,Math.min(99,before/100));const nb=E.nextBestW(before,a.w2,wasBest),evN=nb==null?null:Math.max(-99,Math.min(99,nb/100));
    const lossWin=wasBest?0:E.winDrop(before,after,mover);
    const g3=E.brilliantGate(j.pos,j.pl,loss,evA,evB,evN,3,{lossWin,playedIsBest:wasBest,positions:j.res.positions,i:j.i});
    out.K.push({gid:j.gid,i:j.i,ok:!!g3.ok,lossWin,wasBest,arm:g3.arm,hangAge:g3.hangAge,originPre:g3.originPre,san:j.san});}
  const CE=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures','brilliancy-classics-engine.json'),'utf8')).fens;
  for(const g of C.load().games){const RR=C.replay(g);const R=RR.r;const ev=R.positions.map(p=>CE[E.toFEN(p)]||[Math.round(E.evalPawns(p)*100),null,null,null]);
    const evW=ev.map(x=>x[0]),ev2W=ev.map(x=>x[1]),bU=ev.map(x=>x[2]),aU=ev.map(x=>x[3]);
    for(let i=0;i<R.plies.length;i++){const h=E.gradeHist(R,evW,bU,i);const a=E.sfGradePly(R.positions[i],R.plies[i].move,evW[i],evW[i+1],ev2W[i],bU[i],aU[i],null,undefined,false,h);
      if(a.cls.label==='Brilliant')out.C.push({id:g.id,i,name:RR.name(i),fen:E.toFEN(R.positions[i]),uci:uciOf(E,R.plies[i].move),best:bU[i],lossWin:(a.gate&&a.gate.lossWin)||0});}}
  process.stdout.write(JSON.stringify(out));}
// (ii): the mover's material along [move].concat(the engine's line after it), this file's own count
function lineSac(E,pos,ucis){let g=pos,net=0,min=0,last=-1;const me=pos.turn;let mate=false;
  for(let k=0;k<ucis.length;k++){const m=E.uciToMove(g,ucis[k]);if(!m)break;const cap=m.epCap?{t:'p'}:g.board[m.tr][m.tc];const V={p:1,n:3,b:3,r:5,q:9,k:0};
    let v=cap?V[cap.t]:0;if(m.promo)v+=V[String(m.promo).toLowerCase()]-1;net+=g.turn===me?v:-v;min=Math.min(min,net);const san=E.toSAN(g,m,E.applyMove(g.board,m));if(cap||m.promo||/[+#]$/.test(san))last=k;
    g=E.makeMove(g,m);if(E.getStatus(g)==='checkmate'){mate=g.turn!==me;break;}if(k-last>=2)break;}
  return {net,min,mate,shows:net<=-2||(mate&&min<=-2),any:min<=-2};}
async function engineRun(dir){const E=require('./engine-extract');const C=loadCache();const need=[];const add=(f)=>{if(!(f in C.fens)&&need.indexOf(f)<0)need.push(f);};
  for(const j of candidates(E,dir)){add(E.toFEN(j.pos));const N=j.res.positions[j.i+1];const st=E.getStatus(N);if(st!=='checkmate'&&st!=='stalemate')add(E.toFEN(N));}
  // the classics: the position after each move any tree calls Brilliant (D is the widest; A, B and C only remove)
  const d=JSON.parse(cp.execFileSync(process.execPath,[__filename,'--one','D',dir],{maxBuffer:1<<28}).toString());
  for(const c of d.C){const p=E.fromFEN(c.fen);const N=E.makeMove(p,E.uciToMove(p,c.uci));const st=E.getStatus(N);if(st!=='checkmate'&&st!=='stalemate')add(E.toFEN(N));}
  const K=Math.max(1,+(process.env.CT_JOBS||2));let k=0;const t0=Date.now();console.log('searching',need.length,'positions with',K,'engines at depth',DEPTH);
  const save=()=>{const ord={};Object.keys(C.fens).sort().forEach(f=>{ord[f]=C.fens[f];});fs.writeFileSync(CACHE,JSON.stringify({what:'gates/measure-brilliant-step7.js: the app engine (stockfish-18-lite-single, MultiPV 2, Hash 16, go depth '+DEPTH+') at every candidate position of his 196 games, before and after the move, and after each famous-game Brilliant: fen -> {w1, w2 (White-frame store scores of lines 1 and 2), b (best uci), pv (line 1)}',depth:DEPTH,fens:ord}));};
  await Promise.all(Array.from({length:K},async()=>{const eng=engine();await eng.init();while(k<need.length){const f=need[k++];const o=await eng.eval(f);
    C.fens[f]={w1:W(f,o[1]),w2:W(f,o[2]),b:o[1]&&o[1].pv[0]||null,pv:o[1]?o[1].pv.slice(0,16):[]};if(k%50===0){process.stderr.write(k+'/'+need.length+' '+Math.round((Date.now()-t0)/1000)+'s\n');save();}}eng.quit();}));
  save();console.log('kept',Object.keys(C.fens).length,'positions in',CACHE,Math.round((Date.now()-t0)/1000)+'s');}
function report(dir,ccFile,outFile){const E=require('./engine-extract');const cache=loadCache().fens;const CC=JSON.parse(fs.readFileSync(ccFile,'utf8')).games||{};
  const LET={'!':'Brilliant',B:'Best',G:'Great',b:'Blunder',e:'Excellent',f:'Forced',g:'Good',i:'Inaccuracy',k:'Book',m:'Mistake',x:'Miss'};
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ct-step7-'));const src=fs.readFileSync(path.join(ROOT,'chess.jsx'),'utf8');const R={};
  for(const v of Object.keys(VARIANTS)){let s=src;for(const [a,b] of VARIANTS[v]){if(s.split(a).length!==2)throw new Error('variant '+v+': the edit does not apply once: '+a);s=s.replace(a,b);}
    const f=path.join(tmp,v+'.jsx');fs.writeFileSync(f,s);R[v]=JSON.parse(cp.execFileSync(process.execPath,[__filename,'--one',v,dir],{env:Object.assign({},process.env,{CT_SRC:f}),maxBuffer:1<<28}).toString());}
  const cands=candidates(E,dir);const key=(g,i)=>g+':'+i;const info={};
  for(const j of cands){const k=key(j.gid,j.i);const cg=CC[j.gid]&&CC[j.gid].grades?LET[CC[j.gid].grades[j.i]]||null:null;
    const N=j.res.positions[j.i+1];const b=cache[E.toFEN(N)];const L=lineSac(E,j.pos,[uciOf(E,j.pl)].concat(b?b.pv:[]));
    info[k]={name:j.gid+' '+j.hW+'-'+j.hB+' '+(Math.floor(j.i/2)+1)+(j.pos.turn==='w'?'.':'...')+j.san,cc:cg,saved:!!CC[j.gid],L,line:(b?[j.san].concat(E.explainLine?[]:[]):[]),pv:b?b.pv.slice(0,8).join(' '):''};}
  const fires={};for(const v of Object.keys(VARIANTS)){fires[v]=new Set(R[v].K.filter(x=>x.ok).map(x=>key(x.gid,x.i)));for(const x of R[v].K.filter(x=>x.ok))Object.assign(info[key(x.gid,x.i)],{lossWin:x.lossWin,wasBest:x.wasBest,arm:x.arm});}
  const near=(k)=>{const x=info[k];return x.wasBest||(typeof x.lossWin==='number'&&x.lossWin<NEAR);};const s7=(k)=>near(k)&&info[k].L.shows;const s7b=(k)=>near(k)&&info[k].L.any;
  const lines=[];const P=(s)=>lines.push(s);
  const tag=(k)=>{const x=info[k];return x.name+(x.saved?' [chess.com '+(x.cc||'?')+']':' [no saved review]')+'  lossWin '+(x.lossWin==null?'?':Math.round(x.lossWin*100)/100)+(x.wasBest?' (best)':'')+' | engine line after it: '+x.pv+' | mover net '+x.L.net+', lowest '+x.L.min+(x.L.mate?' mate':'')+(x.L.any?' (given up along the way: kept by the loose reading)':'');};
  P('# #555 B2 STEP 7 - THE BRILLIANT LABEL AGAINST THE ENGINE LINE, AND QUESTION 117 (B15-Q20) OPTION BY OPTION | working tree chess.jsx '+E.SOURCE_MD5+' | variants '+Object.keys(VARIANTS).map(v=>v+' '+R[v].md5).join(', ')+' | engine stockfish-18-lite-single depth '+DEPTH+' MultiPV 2');
  P('# (i) near-best: the engine\'s first move, or lossWin < '+NEAR+'; (ii) the sacrifice shows in the engine line: the move and the engine\'s line after it leave the mover 2 or more down when it settles, or mate after being 2 or more down.');
  const missing=R.D.K.filter(x=>x.miss).length;P('# his 196 games: '+cands.length+' candidate plies'+(missing?(', '+missing+' WITHOUT ENGINE NUMBERS (run --engine)'):''));
  const ccB=Object.values(CC).reduce((n,g)=>n+(g.grades||'').split('').filter(c=>c==='!').length,0);
  P('\n## THE COUNTS (42 saved reviews: chess.com '+ccB+' Brilliants)');
  P('option | his 196 games: fires | 42 reviews: chess.com hits, extras | WITH STEP 7 AS WRITTEN (not won back): fires | hits, extras | STEP 7 READ LOOSELY (given up at some point of the line): fires | hits, extras');
  for(const v of Object.keys(VARIANTS)){const F=[...fires[v]];const sv=F.filter(k=>info[k].saved);const S7=F.filter(s7);const sv7=S7.filter(k=>info[k].saved);
    const S8=F.filter(s7b);const sv8=S8.filter(k=>info[k].saved);
    P(v+' | '+F.length+' | '+sv.filter(k=>info[k].cc==='Brilliant').length+', '+sv.filter(k=>info[k].cc!=='Brilliant').length+' | '+S7.length+' | '+sv7.filter(k=>info[k].cc==='Brilliant').length+', '+sv7.filter(k=>info[k].cc!=='Brilliant').length+' | '+S8.length+' | '+sv8.filter(k=>info[k].cc==='Brilliant').length+', '+sv8.filter(k=>info[k].cc!=='Brilliant').length);}
  for(const v of Object.keys(VARIANTS)){if(v==='D')continue;
    const drop=[...fires.D].filter(k=>!fires[v].has(k)),add=[...fires[v]].filter(k=>!fires.D.has(k));
    P('\n## OPTION '+v+' AGAINST TODAY (D), without step 7: drops '+drop.length+', adds '+add.length);
    for(const k of drop.filter(k=>info[k].saved))P('  DROPS '+tag(k));P('  (and '+drop.filter(k=>!info[k].saved).length+' in games with no saved review)');for(const k of add)P('  ADDS '+tag(k));}
  for(const v of Object.keys(VARIANTS)){const F=[...fires[v]];const dn=F.filter(k=>!near(k)),ds=F.filter(k=>near(k)&&!info[k].L.shows);
    P('\n## STEP 7 ON OPTION '+v+': drops '+(dn.length+ds.length)+' of its '+F.length+' ('+dn.length+' not near-best, '+ds.length+' the engine line shows no sacrifice); adds none (it only asks more)');
    for(const k of dn.filter(k=>info[k].saved))P('  NOT NEAR-BEST '+tag(k));for(const k of ds.filter(k=>info[k].saved))P('  NO SACRIFICE IN THE ENGINE LINE '+tag(k));
    P('  (and in games with no saved review: '+dn.filter(k=>!info[k].saved).length+' not near-best, '+ds.filter(k=>!info[k].saved).length+' no sacrifice in the line)');
    for(const k of F.filter(k=>s7(k)&&info[k].saved))P('  KEPT BY STEP 7 '+tag(k));}
  P('\n## THE FAMOUS GAMES (28 classics, graded on their kept numbers; step 7 reads the engine line after each)');
  const cname=(c)=>c.id+' '+c.name;const cset=(v)=>new Set(R[v].C.map(c=>c.id+':'+c.i));const byk={};R.D.C.forEach(c=>{byk[c.id+':'+c.i]=c;});
  for(const v of Object.keys(VARIANTS)){const S=cset(v);const kept=R[v].C.filter(c=>{const p=E.fromFEN(c.fen);const N=E.makeMove(p,E.uciToMove(p,c.uci));const b=cache[E.toFEN(N)];const L=lineSac(E,p,[c.uci].concat(b?b.pv:[]));c.L=L;c.pv=b?b.pv.slice(0,8).join(' '):'';return (c.best===c.uci||c.lossWin<NEAR)&&L.shows;});
    P(v+': '+S.size+' Brilliant, with step 7 '+kept.length);if(v!=='D')for(const k of Object.keys(byk))if(!S.has(k))P('  '+v+' DROPS '+cname(byk[k]));
    for(const c of R[v].C)if(kept.indexOf(c)<0)P('  STEP 7 DROPS ('+v+') '+cname(c)+' | engine line after it: '+c.pv+' | mover net '+c.L.net+(c.L.mate?' mate':'')+((c.best===c.uci||c.lossWin<NEAR)?'':' | not near-best, lossWin '+c.lossWin));}
  const txt=lines.join('\n')+'\n';if(outFile)fs.writeFileSync(outFile,txt);process.stdout.write(txt);}
if(require.main===module){const a=process.argv.slice(2);
  if(a[0]==='--one')one(a[1],a[2]);else if(a[0]==='--engine')engineRun(a[1]);else if(a[0]==='--report')report(a[1],a[2],a[3]);
  else{console.log('usage: --engine <pgn-dir> | --report <pgn-dir> <saved-reviews.json> [out.txt]');process.exit(2);}}
module.exports={lineSac,VARIANTS};
