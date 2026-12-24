// gates/look-twice.js - #557 DR18 (batch 18, B24; jobs/look-twice-ten-quick-looks-2026-12-24): THE LOOKS OF ANY PGN FILE, AND THE READY ONES, BY THE APP'S OWN CODE AND WITHOUT A BROWSER. For the second
// reader: each look with its board, the question, the answer, the sentence and the engine's numbers. Report only: no gate, it asserts nothing, and what it prints of somebody's games stays out of the repository.
//
// The rules are read out of chess.jsx (gates/engine-extract.js: lookScan, lookRead, lookDeal), so what is printed is what the app asks. The engine is the app's own, one thread, in node.
//
// USAGE
//   node gates/look-twice.js <games.pgn> [--me <name>[,<name>]] [--rounds <n>] [--keep <file>] [--reviews <file>] [--check]
//       the first <n> rounds (default 4, so forty looks) as the app deals them out of these games. The app takes the numbers from a game's stored review; here a game is reviewed first, as a Quick review does it
//       (depth 16, two lines), the newest games first, until there are three times as many looks as asked for. That is about a minute or two a game, so:
//       --keep <file>     what is read is kept there, and the next run goes on (CT_SECS=<seconds> ends a run cleanly)
//       --reviews <file>  the numbers come from stored reviews (the shape of gates/fixtures/kunal/kunal-40-evals.json: {games: {url: {gi, entry}}}, gi the game's place in the file), and no game is reviewed
//       --check           each look is read once more at depth 18, two lines, from an empty table, and its numbers are printed beside it
//       --me              his names in the file; left out, the name that stands in most games
//   node gates/look-twice.js --ready [<n>]          the ready looks of the app, all or the first <n>, with the numbers of gates/fixtures/608-ready-looks.json
//   node gates/look-twice.js --read-ready <file>    reads every ready look at depth 18 and writes that fixture; goes on where it stopped (CT_SECS)
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');const E=require('./engine-extract');const ROOT=path.join(__dirname,'..'),FIX=path.join(__dirname,'fixtures','608-ready-looks.json');
const A=process.argv.slice(2),val=(k)=>{const i=A.indexOf(k);return i>=0?A[i+1]:null;},has=(k)=>A.includes(k),T0=Date.now(),late=()=>process.env.CT_SECS&&(Date.now()-T0)/1000>+process.env.CT_SECS;
const f4=(g)=>E.toFEN(g).split(' ').slice(0,4).join(' ');
// ask(fen, depth) -> {cp, best, cp2, alt}, from White's side; a mate as 100000 less 100 a move, as a review stores it
function engine(){const p=cp.spawn(process.execPath,[path.join(ROOT,'stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',on=null;p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(on)on(l);}});
  const send=(s)=>p.stdin.write(s+'\n'),until=(w)=>new Promise(r=>{on=(l)=>{if(l===w){on=null;r();}};});
  return {n:0,async start(){send('uci');await until('uciok');send('setoption name Hash value 64');send('setoption name MultiPV value 2');send('isready');await until('readyok');},
    ask(fen,depth){this.n++;const s=fen.split(' ')[1]==='w'?1:-1,num=(k,v)=>s*(k==='cp'?+v:(+v>0?100000-100*+v:-100000-100*+v));send('ucinewgame');return new Promise(r=>{const o={cp:null,best:null,cp2:null,alt:null};on=(l)=>{const m=l.startsWith('info ')?/ multipv (\d) .*?score (cp|mate) (-?\d+).* pv (\S+)/.exec(l):null;
        if(m){if(m[1]==='1')o.cp=num(m[2],m[3]);else{o.cp2=num(m[2],m[3]);o.alt=m[4];}}else if(l.startsWith('bestmove')){on=null;const b=l.split(' ')[1];o.best=b==='(none)'?null:b;r(o);}};send('position fen '+fen);send('go depth '+depth);});},
    stop(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},150);}};}
const side=(v,c)=>E.spotHis(v,c)/100,pm=(v)=>Math.abs(v)<0.05?'0.0':(v>0?'+':'')+v.toFixed(1);
// one look on paper: x of lookRead, n its number, r18 its two readings {a: before the move, b: after it}
const board=(g,him)=>{const R=him==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];return R.map(r=>'    '+(8-r)+'  '+(him==='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0]).map(c=>{const p=g.board[r][c];return p?(p.c==='w'?p.t.toUpperCase():p.t):'.';}).join(' ')).join('\n')+'\n       '+(him==='w'?'a b c d e f g h':'h g f e d c b a');};
function paper(x,n,r18){const me=x.g0.turn,v=x.k==='they'?(x.ok?'No, it is fine':'Yes, a slip'):(x.ok?'Safe':'Not safe'),L=['### '+n+'. '+(x.k==='they'?'Did they slip':'Is it safe')+' ('+x.id+')','He is '+(x.side==='w'?'White':'Black')+', at the bottom. White is in capitals.','',board(x.pos,x.side),'',
    '- Board: `'+E.toFEN(x.pos)+'`','- Question: '+x.ask+' '+x.q+(x.k==='me'?' (an arrow from '+E.rc2sq(x.arrow.fr,x.arrow.fc)+' to '+E.rc2sq(x.arrow.tr,x.arrow.tc)+')':''),'- Answer: **'+v+'**'+(x.sol.length?', and he plays '+x.sol[0]:''),'- Sentence: "'+x.say+'" (arrow from '+E.rc2sq(x.why.fr,x.why.fc)+' to '+E.rc2sq(x.why.tr,x.why.tc)+')'];
  if(r18){const a=side(r18.a.cp,me),b=side(r18.b.cp,me),b2=r18.b.cp2===null?null:side(r18.b.cp2,me),g1=x.g1,bm=r18.b.best&&E.uciToMove(g1,r18.b.best);L.push('- Engine, depth 18, for the side that moved: '+pm(a)+' before the move, '+pm(b)+' after it'+(x.ok?'':'; the best answer is '+(bm?E.spotSan(g1,bm):'none')+(b2===null?'':', the next best leaves '+pm(b2))));}
  return L.join('\n')+'\n';}
const full=(x)=>{const y=E.lookRead(x);if(!y)return null;const g0=E.fromFEN(E.spotFen(x.fen));return {...y,g0,g1:E.makeMove(g0,E.uciToMove(g0,x.mv))};};
const read18=async(en,x)=>({a:await en.ask(E.toFEN(x.g0),18),b:await en.ask(E.toFEN(x.g1),18)});
(async()=>{
  if(has('--read-ready')){const out=val('--read-ready');let D={positions:{}};try{D=JSON.parse(fs.readFileSync(out,'utf8'));}catch(e){}const en=engine();await en.start();let left=0;
    for(const x of E.lookReady){const y=full(x);if(!y){console.log(x.id+' does not read on its board');continue;}for(const g of [y.g0,y.g1]){const k=f4(g);if(D.positions[k])continue;if(late()){left++;continue;}const st=E.getStatus(g);if(st==='checkmate'||st==='stalemate')continue;D.positions[k]=await en.ask(E.toFEN(g),18);}}
    const o={about:'DR18 (batch 18, B24): the ready looks of Look twice read by the app\'s own engine: every position before and after the move. cp and cp2: the best and the second best move\'s number in hundredths of a pawn from White\'s side (a mate as 100000 less 100 a move). Written by node gates/look-twice.js --read-ready, read by gate 608; no gate runs the engine again.',engine:'stockfish-18-lite-single, one thread, Hash 64, two lines, go depth 18, a new game before every position',depth:18,positions:{}};
    const live=new Set();for(const x of E.lookReady){const y=full(x);if(y){live.add(f4(y.g0));live.add(f4(y.g1));}}for(const k of Object.keys(D.positions))if(live.has(k))o.positions[k]=D.positions[k];
    fs.writeFileSync(out,JSON.stringify(o).replace(/"positions":\{/,'"positions":{\n').replace(/\},"/g,'},\n"').replace(/\}\}\}$/,'}\n}}')+'\n');en.stop();console.log(Object.keys(o.positions).length+' positions kept, '+left+' left to read, '+en.n+' searches');setTimeout(()=>process.exit(0),300);return;}
  if(has('--ready')){let D={positions:{}};try{D=JSON.parse(fs.readFileSync(FIX,'utf8'));}catch(e){}const n=+val('--ready')||E.lookReady.length;let i=0;console.log('# Look twice: the first '+n+' of the '+E.lookReady.length+' ready looks\n\nchess.jsx '+E.SOURCE_MD5+'. Made here from the app\'s own lessons and from games its engine played on from them; nobody\'s game.\n');
    for(const x of E.lookReady.slice(0,n)){const y=full(x);i++;if(!y){console.log('### '+i+'. '+x.id+' does not read on its board\n');continue;}const a=D.positions[f4(y.g0)],b=D.positions[f4(y.g1)];console.log(paper(y,i,a&&b?{a,b}:null));}return;}
  const file=A.find((x,i)=>!x.startsWith('--')&&!['--me','--rounds','--keep','--reviews'].includes(A[i-1]));if(!file){console.error(fs.readFileSync(__filename,'utf8').split('\n').filter(l=>/^\/\/   node/.test(l)).map(l=>l.slice(3)).join('\n'));process.exit(2);}
  const tag=(p,k)=>{const m=new RegExp('^\\s*\\[\\s*'+k+'\\s+"([^"]*)"','mi').exec(p);return m?m[1]:'';},games=fs.readFileSync(file,'utf8').replace(/\r/g,'').split(/\n(?=\s*\[Event )/).filter(s=>/\[White /.test(s)),n={};
  for(const p of games)for(const k of ['White','Black']){const w=tag(p,k).toLowerCase();if(w)n[w]=(n[w]||0)+1;}const me=(val('--me')||'').split(',').filter(Boolean).map(x=>x.toLowerCase());if(!me.length)me.push(Object.keys(n).sort((a,b)=>n[b]-n[a])[0]);
  const at=(p,i)=>Date.parse((tag(p,'UTCDate')||tag(p,'EndDate')||tag(p,'Date')).replace(/\./g,'-')+'T'+(tag(p,'UTCTime')||tag(p,'EndTime')||'00:00:00').slice(0,8)+'Z')||i;
  const G=games.map((p,i)=>({p,i,at:at(p,i),side:me.includes(tag(p,'White').toLowerCase())?'w':me.includes(tag(p,'Black').toLowerCase())?'b':null})).filter(g=>g.side&&!/\[\s*FEN\s+"/.test(g.p)).sort((a,b)=>b.at-a.at);
  const rounds=+val('--rounds')||4,want=rounds*E.LOOK_N*3,keep=val('--keep'),rev=val('--reviews')?Object.values(JSON.parse(fs.readFileSync(val('--reviews'),'utf8')).games).reduce((o,g)=>(o[g.gi]=g.entry,o),{}):null;let K={};try{if(keep)K=JSON.parse(fs.readFileSync(keep,'utf8'));}catch(e){}
  let en=null;const eng=async()=>{if(!en){en=engine();await en.start();}return en;},P=[],by=new Map();let done=0,short=false;
  for(const g of G){if(!rev&&P.length>=want)break;let R;try{R=E.loadSANs(E.parsePGN(g.p));}catch(e){continue;}const N=R.plies.length;if(N<8)continue;let e=rev?rev[g.i]:null;
    if(!e){if(rev)continue;const k=E.evalCacheKeyOf(R.plies,''),z=K[k]||(K[k]={});for(let i=0;i<=N;i++){const st=E.getStatus(R.positions[i]);if(z[i]||st==='checkmate'||st==='stalemate')continue;if(late()){short=true;break;}z[i]=await (await eng()).ask(E.toFEN(R.positions[i]),16);}
      if(short)break;e={evW:[],ev2W:[],bU:[],aU:[]};for(let i=0;i<=N;i++){const v=z[i]||{cp:E.getStatus(R.positions[i])==='checkmate'?(R.positions[i].turn==='w'?-99950:99950):0,cp2:null,best:null,alt:null};e.evW.push(v.cp);e.ev2W.push(v.cp2);e.bU.push(v.best);e.aU.push(v.alt);}if(keep)fs.writeFileSync(keep,JSON.stringify(K));}
    done++;for(const x of E.lookScan(R,e,g.side)){const id='game '+(g.i+1)+', move '+(Math.floor(x.i/2)+1)+(x.i%2?'...':'.')+R.plies[x.i].san,q={id,gid:'g'+g.i,...x,fen:f4(R.positions[x.i]),mv:E._mvUci(R.plies[x.i].move)};P.push(q);by.set(id,q);}}
  if(keep)fs.writeFileSync(keep,JSON.stringify(K));const c=(k,o)=>P.filter(x=>x.k===k&&!!x.ok===o).length;
  console.log('# Look twice: '+rounds+' rounds out of '+path.basename(file)+'\n\nchess.jsx '+E.SOURCE_MD5+'; '+done+' of his '+G.length+' games read, '+P.length+' looks in them: '+c('they',false)+' slips of the other side and '+c('they',true)+' fine moves that look like one, '+c('me',false)+' moves of his that were not safe and '+c('me',true)+' safe ones.\n');
  if(short){console.log('The time is up: run the same line again, it goes on with the game it was reading.');if(en)en.stop();setTimeout(()=>process.exit(0),300);return;}
  let W=E.lookTidy(null),seed=20261224;const rnd=()=>{seed=(seed*48271)%2147483647;return seed/2147483647;};let i=0;
  for(let r=0;r<rounds;r++){const D=E.lookDeal(P.concat(E.lookReady),W,rnd);W=E.lookBegin(W,D);console.log('## Round '+(r+1)+', '+D.filter(x=>x.ok).length+' fine ones\n');for(const x of D){W=E.lookMark(W,x.id,false);const y=full(x);i++;if(!y){console.log('### '+i+'. '+x.id+' does not read on its board\n');continue;}console.log(paper(y,i,has('--check')?await read18(await eng(),y):null));}}
  if(en)en.stop();setTimeout(()=>process.exit(0),300);
})();
