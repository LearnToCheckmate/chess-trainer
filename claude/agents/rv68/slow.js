'use strict';
// RV68: THE APP'S OWN TWO SEARCHES (sfEvalOn on a review engine, sfEval1 on the analysis engine) AGAINST A MADE-UP ENGINE ON A MADE-UP CLOCK. The functions are cut out of chess.jsx as they
// stand and run with their own timers on a clock that jumps from one event to the next, so a minute of silence takes no time. The engine says what Stockfish says: an info line a depth and
// its best move, 'readyok' when it is asked (in the middle of a search too), its best move at once when it is stopped.
const fs=require('fs'),path=require('path');
function cut(src,head){const i=src.indexOf('\n  '+head);if(i<0)return null;const L=src.slice(i+1).split('\n');if(/;\s*(\/\/.*|\/\*.*\*\/\s*)?$/.test(L[0])&&!/\{\s*(\/\/.*|\/\*.*)?$/.test(L[0])&&(L[0].match(/[{(]/g)||[]).length===(L[0].match(/[})]/g)||[]).length)return L[0];
  let k=1;while(k<L.length&&!/^  \}\)?;/.test(L[k]))k++;return L.slice(0,k+1).join('\n');}
function clock(){let t=1e6,n=0;const Q=new Map();const add=(f,ms,every,eng)=>{Q.set(++n,{at:t+Math.max(0,+ms||0),f,every:every?Math.max(1,+ms||1):0,eng:!!eng});return n;};
  const C={now:()=>t,timeout:(f,ms)=>add(f,ms),interval:(f,ms)=>add(f,ms,true),clear:(i)=>{Q.delete(i);},engine:(f,ms)=>add(f,ms,false,true),
    // the phone sleeps: nothing runs for ms, then the page's timers are all due at once and the engine goes on where it was
    sleep:(ms)=>{t+=ms;for(const x of Q.values())if(x.eng)x.at+=ms;},
    run:async(done,limit)=>{const end=t+limit;while(!done()&&t<end){for(let i=0;i<6;i++)await Promise.resolve();await new Promise(r=>setImmediate(r));if(done())break;let k=null,b=null;for(const [i,x] of Q)if(!b||x.at<b.at||(x.at===b.at&&i<k)){b=x;k=i;}if(!b)break;t=Math.max(t,b.at);if(b.every)b.at=t+b.every;else Q.delete(k);b.f();}return t;}};
  return C;}
// o: slow - times slower than the one measured (a depth 0.12 s, the last one silent for 10.7 s); pong - ms to answer 'isready', null: a dead engine; score, pv - what it finds at its last depth
function engine(C,o){const log=[];return class{constructor(){this.onmessage=null;this.onerror=null;this.job=null;log.push(this);this.got=[];}
  say(m){if(this.onmessage)this.onmessage({data:m});}
  end(){const j=this.job;if(!j)return;this.job=null;for(const i of j.t)C.clear(i);C.engine(()=>this.say('bestmove '+o.pv[0]),30);}
  postMessage(m){const s=String(m);this.got.push([C.now(),s]);if(o.dead&&this.got.length>o.dead)return;
    if(s==='isready'){if(o.pong!=null)C.engine(()=>this.say('readyok'),o.pong);return;}
    if(s==='stop'){this.end();return;}
    const g=/^go depth (\d+)/.exec(s);if(!g)return;const D=+g[1],t=[];let at=0;this.job={t};
    for(let d=1;d<=D;d++){at+=(d===D?10700:120)*o.slow;const cp=d===D?o.score:o.early;t.push(C.engine(()=>{for(const [k,v] of [[1,cp],[2,cp-90]])this.say('info depth '+d+' seldepth '+(d+4)+' multipv '+k+' score cp '+v+' nodes 1 pv '+(k===1?o.pv.join(' '):'a2a3 a7a6'));},at));}
    t.push(C.engine(()=>{this.job=null;this.say('bestmove '+o.pv[0]);},at+5));}};}
// one phone: the app's functions with their refs, its timers and that engine
function phone(srcFile,o){const src=fs.readFileSync(srcFile,'utf8');const C=clock();const names=['const ensureAna=','const engIdle=','const anaIdle=','const S_ANA=','const stopIdle=','const engMsg=','const sfEval1=','const poolSlotMsg=','const sfEvalOn='];
  const text=names.map(n=>{const c=cut(src,n);if(!c)throw new Error('not found in the source: '+n);return c;});
  const pure=['uciScoreOf','revFoldNew','revFold','revResult','revGoCmds','mateW','engDet','engDetSearch'];const E=o.E;const refs=['sfAnaRef','sfAnaReadyRef','sfAnaCbRef','sfAnaBusyRef','sfAnaAbortRef','sfAnaSyncRef','sfAnaGoRef','sfAnaOwedRef','sfAnaStopWaitRef','sfAnaPingRef'];
  const R={};for(const r of refs)R[r]={current:/Go|Owed|Ping/.test(r)?0:/Ready|Busy/.test(r)?false:null};
  const W=engine(C,o);const A={...R,Worker:W,setTimeout:C.timeout,clearTimeout:C.clear,setInterval:C.interval,clearInterval:C.clear,Date:{now:C.now},REVIEW_HASH_MB:64,REV_DCAP:16,REV_TWO_LINES:'setoption name MultiPV value 2'};
  A.engDet=()=>false;A.engDetSearch=(ms)=>'go movetime '+ms;
  const top=pure.filter(p=>!A[p]).map(p=>{const L=src.split('\n'),i=L.findIndex(l=>l.startsWith('function '+p+'(')||l.startsWith('const '+p+'='));if(i<0)throw new Error('not found in the source: '+p);let k=i+1;while(k<L.length&&!/^(async\s+function|function|const|let|var|\/\*|\/\/)/.test(L[k]))k++;return L.slice(i,k).join('\n');});
  const f=new Function(...Object.keys(A),top.join('\n')+'\n'+text.join('\n')+'\nreturn {ensureAna,sfEval1,sfEvalOn,poolSlotMsg};')(...Object.values(A));
  const slot=()=>{const s={w:null,ready:true,cb:null,S:{go:{current:0},owed:{current:0},wait:{current:null},sync:{current:null},ping:{current:0}}};s.w=new W();s.w.onmessage=f.poolSlotMsg(s);return s;};
  const wait=async(p,limit)=>{let r,d=false;p.then(x=>{r=x;d=true;},e=>{r={threw:String(e)};d=true;});const t0=C.now();await C.run(()=>d,limit||900000);return {r,done:d,secs:Math.round((C.now()-t0)/100)/10};};
  return {C,f,slot,wait,R};}
module.exports={phone,clock,cut};
if(require.main===module)(async()=>{const T=process.argv[2],SRC=process.argv[3];const E=require(T+'/gates/engine-extract.js');const fen='4Q3/kp6/p1p5/2b5/7P/1B3q2/P6K/8 b - - 0 1',o={E,pv:['f3f4','h2h3'],score:-250,early:40,pong:20,slow:1};
  const show=(n,x)=>console.log(n+': '+(x.done?JSON.stringify({ok:x.r&&x.r.ok,cp:x.r&&x.r.cp,dp:x.r&&x.r.dp,best:x.r&&x.r.bestmove}):'NOT DONE')+' after '+x.secs+' s');
  for(const slow of [1,6]){const p=phone(SRC,{...o,slow});await p.wait(p.f.ensureAna(1200));show('analysis engine, '+slow+' times slower',await p.wait(p.f.sfEval1(fen,2000,16,true)));const s=p.slot();show('review engine, '+slow+' times slower',await p.wait(p.f.sfEvalOn(s,fen,2000,true,0)));}
  {const p=phone(SRC,{...o,pong:null});p.R.sfAnaReadyRef.current=true;const s=p.slot();show('review engine that answers nothing',await p.wait(p.f.sfEvalOn(s,fen,2000,true,0),60000));}
  {const p=phone(SRC,{...o,slow:6});await p.wait(p.f.ensureAna(1200));const q=p.f.sfEval1(fen,2000,16,true);p.C.timeout(()=>p.C.sleep(60000),5000);show('analysis engine, the phone asleep for a minute',await p.wait(q));}
  {const p=phone(SRC,{...o,slow:6});const s=p.slot();const q=p.f.sfEvalOn(s,fen,2000,true,0);p.C.timeout(()=>p.C.sleep(60000),5000);show('review engine, the phone asleep for a minute',await p.wait(q));show('   asked again on the same engine',await p.wait(p.f.sfEvalOn(s,fen,2000,true,0)));}
})();
