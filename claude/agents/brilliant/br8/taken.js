'use strict';
// BR8 taken.js - IS EACH MISSED BRILLIANT A SACRIFICE OR A TRADE? For every missed Brilliant of his (out/missed-42.json) the offered piece is actually TAKEN,
// by every legal capture of it, and the engine answers. Board and engine only; no rule of ours decides anything here. Also: is the missed move still
// the engine's choice on a longer look (depth 20, three lines), and what does the move he played give up there.
//   back1   what his best reply to the capture wins straight away: a capture's value less what is taken back on that square (seeSq), 0 for a quiet move
//   settled the material he is up or down, from the position before the missed move, when the engine's line after the capture goes quiet (two plies
//           with no capture, check or promotion), or the word mate
// usage: BR11_DATA=<folder> node taken.js <out.jsonl> [from] [to]        one engine process, one line per position, appended; rerun resumes
const fs=require('fs'),path=require('path'),cp=require('child_process');const B=require('./lib8.js');const E=B.engine(null);const OUTF=process.argv[2];if(!OUTF){console.log('usage: node taken.js <out.jsonl>');process.exit(2);}
const D=+(process.env.BR8_DEPTH||20),DT=+(process.env.BR8_DEPTH_TAKE||18),MAX=+(process.env.BR8_MAXSEC||0);
const FROM=+(process.argv[3]||0),TO=+(process.argv[4]||999);const his=JSON.parse(fs.readFileSync(path.join(B.OUT,'missed-42.json'),'utf8')).his.slice(FROM,TO);
function engine(){const p=cp.spawn(process.execPath,[path.join(B.W,'stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',waiter=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(waiter)waiter(l);}});const send=s=>p.stdin.write(s+'\n');const until=(f)=>new Promise(r=>{waiter=(l)=>{if(f(l)){waiter=null;r(l);}};});
  return {pid:p.pid,async init(){send('uci');await until(l=>l==='uciok');send('setoption name Hash value 64');send('isready');await until(l=>l==='readyok');},
    // lines[k] = {cp|mate (side to move), pv}
    go(fen,depth,mpv){return new Promise(res=>{const lines=[];waiter=(l)=>{if(/^info /.test(l)&&/ score /.test(l)&&/ pv /.test(l)&&!/bound/.test(l)){const k=+((/ multipv (\d+)/.exec(l)||[])[1]||1),m=/ score (cp|mate) (-?\d+)/.exec(l),dp=+(/ depth (\d+)/.exec(l)||[])[1];lines[k-1]={depth:dp,cp:m[1]==='cp'?+m[2]:null,mate:m[1]==='mate'?+m[2]:null,pv:/ pv (.*)$/.exec(l)[1].split(' ')};}
        else if(l.startsWith('bestmove')){waiter=null;res(lines);}};send('ucinewgame');send('setoption name MultiPV value '+(mpv||1));send('position fen '+fen);send('go depth '+depth);});},
    quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}
const V={p:1,n:3,b:3,r:5,q:9,k:0};const san=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));
const sc=(x)=>!x?null:x.mate!=null?(x.mate>0?'mate in '+x.mate:'mated in '+(-x.mate)):Math.round(x.cp)/100;const neg=(x)=>!x?null:x.mate!=null?(x.mate>0?'mated in '+x.mate:'mate in '+(-x.mate)):Math.round(-x.cp)/100;
// what one capture wins at once: the value taken less what the opponent wins back on that square
const nets=(g,m)=>{const q=g.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null);if(!q)return 0;const g2=E.makeMove(g,m);return V[q.t]-E.seeSq(g2,m.tr,m.tc,g2.turn);};
// the mover's material change along a line of moves from g, `net` so far; stops when two plies pass quietly
function settle(g,ucis,me,net){let last=-1,k=0,mate=null;for(;k<ucis.length;k++){const m=E.uciToMove(g,ucis[k]);if(!m)break;const q=g.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null);let v=q?V[q.t]:0;if(m.promo)v+=V[String(m.promo).toLowerCase()]-1;net+=g.turn===me?v:-v;const s=san(g,m);if(q||m.promo||/[+#]$/.test(s))last=k;g=E.makeMove(g,m);if(E.getStatus(g)==='checkmate'){mate=g.turn!==me;break;}if(k-last>=2)break;}return {net,mate,plies:k+1};}
(async()=>{const done=new Set();try{for(const l of fs.readFileSync(OUTF,'utf8').split('\n'))if(l.trim())done.add(JSON.parse(l).key);}catch(e){}
  const eng=engine();await eng.init();const t0=Date.now();console.log('engine pid '+eng.pid+' | depth '+D+' (three lines), '+DT+' after each capture | '+his.length+' positions');let stopped=false;
  for(const x of his){if(done.has(x.key))continue;const g=E.fromFEN(x.fen),mm=E.uciToMove(g,x.uci),me=g.turn;const root=await eng.go(x.fen,D,3);const rank=root.findIndex(r=>r&&r.pv[0]===x.uci);
    const pm=E.findMoveBySAN(g,x.played),gp=E.makeMove(g,pm);const pl=E.getStatus(gp)==='checkmate'?null:(await eng.go(E.toFEN(gp),D-1,1))[0];
    const cap0=g.board[mm.tr][mm.tc]||(mm.epCap?{t:'p'}:null),own=cap0?V[cap0.t]:0;const g2=E.makeMove(g,mm);const rep=(await eng.go(E.toFEN(g2),D-1,1))[0];
    const rc=E.sq2rc(x.gSq),off=g2.board[rc[0]][rc[1]];const takes=[];
    for(const c of E.getLegal(g2).filter(m=>m.tr===rc[0]&&m.tc===rc[1])){if(c.promo&&!/q/i.test(c.promo))continue;const s=san(g2,c),g3=E.makeMove(g2,c);const st=E.getStatus(g3);if(st==='checkmate'){takes.push({by:s,mated:true});continue;}const L=(await eng.go(E.toFEN(g3),DT,1))[0];
      const rm=L&&L.pv[0]?E.uciToMove(g3,L.pv[0]):null;const sset=settle(g3,L?L.pv:[],me,own-V[off.t]);takes.push({by:s,ev:sc(L),mate:!!(L&&L.mate!=null&&L.mate>0),reply:rm?san(g3,rm):null,back1:rm?nets(g3,rm):0,settled:sset.mate===true?'mate':sset.net,line:B.sanLine(E,E.toFEN(g3),L?L.pv:[],10)});}
    const o={key:x.key,gid:x.gid,name:x.name,missed:x.missed,rank:rank<0?null:rank+1,root:root.map(r=>r&&({san:san(g,E.uciToMove(g,r.pv[0])),ev:sc(r),line:B.sanLine(E,x.fen,r.pv,10)})),played:neg(pl),answer:rep?{san:B.sanLine(E,E.toFEN(g2),rep.pv,10),ev:neg(rep)}:null,off:off.t+x.gSq,own,takes};
    fs.appendFileSync(OUTF,JSON.stringify(o)+'\n');console.log(x.gid+' '+x.name+' > '+x.missed+': '+(o.rank?'line '+o.rank:'not in the first three')+' at depth '+D+' ('+o.root.map(r=>r.san+' '+r.ev).join(', ')+'); his '+o.played+' | offered '+o.off+' (he took '+own+'): '+(takes.map(t=>t.by+(t.mated?' is mate':' -> '+t.reply+' ('+t.ev+'), back at once '+t.back1+', settled '+t.settled)).join('; ')||'cannot be taken'));
    if(MAX&&(Date.now()-t0)/1000>MAX){stopped=true;break;}}
  eng.quit();console.log((stopped?'PARTIAL ':'TAKEN-DONE ')+Math.round((Date.now()-t0)/1000)+'s');setTimeout(()=>process.exit(0),400);})();
