'use strict';
// BR11 (batch 18, seat B6): THE APP'S ENGINE, SEARCHED THE WAY A REAL REVIEW SEARCHES, at every position of the 42 games that have a saved
// chess.com review - so the Great rule (which reads the engine's first and second lines at EVERY ply) and every Brilliant candidate of those
// games can be graded on the numbers the app itself would hold, not on the measuring harness's per-position numbers.
// THE CADENCE IS READ FROM chess.jsx, NOT RETYPED: REV_UCI_SETUP (uci, MultiPV 2, Hash 64), revGoCmds (UCI_LimitStrength off, ucinewgame when the
// position opens a table group, position fen, go depth 16+dx), REV_TBLK (a table group is 4 positions, cleared at every index that is a
// multiple of 4), uciScoreOf / revFoldNew / revFold / revResult / revStoreOf (how an info line becomes the stored White-side number), and
// revMateFixes (the move that allows a mate is searched again from a cleared table, at most 8 a game) - importGame's loop, chess.jsx near
// `const _TBLK=REV_TBLK`. A terminal last position (mate, stalemate) is not sent to the engine: it is the last of its game, so no other
// search can depend on it, and it is stored as revStoreOf stores it (mate) or as 0 (stalemate).
// ONE engine process. One JSON line per table group, appended as the group finishes; rerun to resume (a group already written is skipped).
// usage: node search-app.js <out.jsonl>     env BR_DX (0 Quick, 2 Deep, 4 Deeper, 6 Deepest), BR_MAXSEC (stop cleanly after a group once past it),
//        BR_GAMES (comma list of game ids; default the 42 saved-review games), BR_GROUPS (file of <gameId>:<ply>: only the groups holding the
//        position before and after each named ply)
const fs=require('fs'),path=require('path'),cp=require('child_process');
const W=process.env.BR11_W||(require('fs').existsSync(require('path').resolve(__dirname,'../../../../chess.jsx'))?require('path').resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');
const F=__dirname,DATA=process.env.BR11_DATA||__dirname,DX=+(process.env.BR_DX||0),OUT=process.argv[2];
if(!OUT){console.log('usage: node search-app.js <out.jsonl>');process.exit(2);}
const _w=process.stderr.write.bind(process.stderr);process.stderr.write=()=>true;const E=require(W+'/gates/engine-extract');process.stderr.write=_w;
// the review's own search pieces, taken as text from the same chess.jsx the extractor read
const R=(()=>{const src=fs.readFileSync(W+'/chess.jsx','utf8').split('\n');const {mateW,evalPawns,getStatus}=E;const o={};
  const grabFn=(n)=>{const k=src.findIndex(l=>l.startsWith('function '+n+'('));if(k<0)throw new Error('not found: '+n);let j=k+1;while(!/^(function|const|let|var|\/\*|\/\/)/.test(src[j]))j++;return src.slice(k,j).join('\n');};
  const grabConst=(n)=>{const l=src.find(x=>x.startsWith('const '+n+'='));if(!l)throw new Error('not found: '+n);return l;};
  const REVIEW_HASH_MB=eval('('+/^const REVIEW_HASH_MB=(\d+);/.exec(grabConst('REVIEW_HASH_MB'))[1]+')');
  const REV_DCAP=eval('('+/^const REV_DCAP=(\d+);/.exec(grabConst('REV_DCAP'))[1]+')');
  const REV_TBLK=eval('('+/^const REV_TBLK=(\d+);/.exec(grabConst('REV_TBLK'))[1]+')');
  const REV_UCI_SETUP=eval('('+/^const REV_UCI_SETUP=(\[.*?\]);/.exec(grabConst('REV_UCI_SETUP'))[1]+')');
  for(const n of ['revGoCmds','uciScoreOf','revFoldNew','revFold','revResult','revStoreOf','revMateFixes'])o[n]=eval('('+grabFn(n)+')');
  return Object.assign(o,{REVIEW_HASH_MB,REV_DCAP,REV_TBLK,REV_UCI_SETUP});})();
console.log('cadence read from chess.jsx: setup '+JSON.stringify(R.REV_UCI_SETUP)+' | table group '+R.REV_TBLK+' | go '+JSON.stringify(R.revGoCmds('<fen>',true,DX)));
function engine(){const p=cp.spawn(process.execPath,[path.join(W,'stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',waiter=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const line=buf.slice(0,k).trim();buf=buf.slice(k+1);if(waiter)waiter(line);}});
  const send=s=>p.stdin.write(s+'\n');const until=(pred)=>new Promise(res=>{waiter=(l)=>{if(pred(l)){waiter=null;res(l);}};});
  return {pid:p.pid,async init(){send(R.REV_UCI_SETUP[0]);await until(l=>l==='uciok');for(const c of R.REV_UCI_SETUP.slice(1))send(c);send('isready');await until(l=>l==='readyok');},
    eval(fen,fresh){return new Promise(res=>{const sign=fen.split(' ')[1]==='w'?1:-1;const a=R.revFoldNew();let pv2=null;
      waiter=(l)=>{const sc=R.uciScoreOf(l);if(sc){R.revFold(a,sc,sign);if((sc.mpv||1)===2&&sc.pv)pv2=sc.pv.slice(0,8);}else if(l.startsWith('bestmove')){waiter=null;const r=R.revResult(a,l.split(' ')[1],true);r.pv2=pv2;res(r);}};
      for(const c of R.revGoCmds(fen,fresh,DX))send(c);});},quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
const CCg=JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games;
const GIDS=(process.env.BR_GAMES?process.env.BR_GAMES.split(','):Object.keys(CCg)).sort();
const GROUPS=process.env.BR_GROUPS?fs.readFileSync(process.env.BR_GROUPS,'utf8').split(/\s+/).filter(Boolean):null;
const IDS=require('./ids.js')(DATA);   // what is written names a game by its number of ours, 1 to 42, never by chess.com's
const done=new Set(),fixDone=new Set(),held={};
try{for(const l of fs.readFileSync(OUT,'utf8').split('\n')){if(!l.trim())continue;let o;try{o=JSON.parse(l);}catch(e){continue;}
  o.gid=IDS.idOf(o.gid);
  if(o.fix!=null){fixDone.add(o.gid+'|'+o.fix);if(o.r)(held[o.gid]=held[o.gid]||{})[o.fix]=o.r;}else if(o.fixesDone){fixDone.add(o.gid+'|all');}else{done.add(o.gid+'|'+o.g);for(const p of Object.keys(o.rs))(held[o.gid]=held[o.gid]||{})[p]=held[o.gid][p]||o.rs[p];}}}catch(e){}
(async()=>{const t0=Date.now(),MAX=+(process.env.BR_MAXSEC||0);const eng=engine();await eng.init();console.log('engine pid '+eng.pid+' | depth '+(R.REV_DCAP+DX)+' | games '+GIDS.length+' | out '+OUT);
  let nPos=0,nGroups=0,stopped=false;
  const store=(pos,r)=>{const v=R.revStoreOf(pos,r);return {w1:v.cpW,w2:v.cp2W,b:v.bm,alt:v.alt,pv:v.pv,pv2:r&&r.pv2||null};};
  outer:for(const gid of GIDS){const res=E.loadSANs(E.parsePGN(fs.readFileSync(path.join(DATA,'pgns',gid+'.pgn'),'utf8')));if(!res||!res.plies.length)throw new Error('no moves read for '+gid);
    if(CCg[gid]&&res.plies.length!==CCg[gid].grades.length)throw new Error(gid+': '+res.plies.length+' plies read, '+CCg[gid].grades.length+' chess.com grades');
    const N=res.plies.length;let want=null;if(GROUPS){want=new Set();for(const k of GROUPS){const [g,i]=k.split(':');if(g!==gid)continue;for(const p of [+i,+i+1])if(p<=N)want.add(Math.floor(p/R.REV_TBLK)*R.REV_TBLK);}if(!want.size)continue;}
    for(let g=0;g<=N;g+=R.REV_TBLK){if(want&&!want.has(g))continue;if(done.has(gid+'|'+g))continue;const g1=Math.min(N,g+R.REV_TBLK-1),rs={};
      for(let i=g;i<=g1;i++){const pos=res.positions[i],st=E.getStatus(pos);
        if(st==='checkmate'){rs[i]={w1:pos.turn==='w'?-99950:99950,w2:null,b:null,alt:null,pv:null,pv2:null,terminal:st};continue;}
        if(st==='stalemate'){rs[i]={w1:0,w2:null,b:null,alt:null,pv:null,pv2:null,terminal:st};continue;}
        rs[i]=store(pos,await eng.eval(E.toFEN(pos),i===g));nPos++;}
      fs.appendFileSync(OUT,JSON.stringify({gid:IDS.noOf(gid),g,rs})+'\n');done.add(gid+'|'+g);held[gid]=Object.assign(held[gid]||{},rs);nGroups++;
      if(nGroups%25===0)console.log(nGroups+' groups, '+nPos+' positions, '+Math.round((Date.now()-t0)/1000)+'s (game '+gid+')');
      if(MAX&&(Date.now()-t0)/1000>MAX){stopped=true;break outer;}}
    // the mate-boundary re-searches, once the whole game is held (never with BR_GROUPS: a part of a game cannot say where its mates begin)
    if(!want&&!fixDone.has(gid+'|all')){const h=held[gid]||{};let whole=true;for(let i=0;i<=N;i++)if(!h[i]){whole=false;break;}
      if(whole){const evW=[];for(let i=0;i<=N;i++)evW.push(h[i].w1);
        for(const i of R.revMateFixes(evW,N).slice(0,8)){if(fixDone.has(gid+'|'+i))continue;const pos=res.positions[i];const r=await eng.eval(E.toFEN(pos),true);nPos++;
          if(r&&r.ok&&(r.mate!=null||r.cp!=null)){fs.appendFileSync(OUT,JSON.stringify({gid:IDS.noOf(gid),fix:i,r:store(pos,r)})+'\n');}else fs.appendFileSync(OUT,JSON.stringify({gid:IDS.noOf(gid),fix:i,r:null})+'\n');}
        fs.appendFileSync(OUT,JSON.stringify({gid:IDS.noOf(gid),fixesDone:true})+'\n');fixDone.add(gid+'|all');}}
    if(MAX&&(Date.now()-t0)/1000>MAX){stopped=true;break;}}
  eng.quit();console.log((stopped?'PARTIAL ':'ALLDONE ')+nGroups+' groups, '+nPos+' positions searched in '+Math.round((Date.now()-t0)/1000)+'s');setTimeout(()=>process.exit(0),400);})();
