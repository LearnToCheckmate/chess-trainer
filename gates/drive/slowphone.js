'use strict';
// gates/drive/slowphone.js - THE APP'S OWN TWO ENGINE SEARCHES ON A SLOW PHONE, IN NODE, IN NO TIME. RV68 (batch 18, B6); read by gate 511.
//
// WHAT IT IS. The two functions a review searches a position with - sfEvalOn on one of the review's own engines, sfEval1 on the analysis engine (a phone whose review engines do not
// start) - and the ones they stand on (ensureAna, engIdle, anaIdle, stopIdle, engMsg, poolSlotMsg) are CUT OUT OF chess.jsx AS THEY STAND, by name, and run with their refs, timers and
// Date taken from a made-up clock that jumps from one event to the next: a minute of silence costs nothing. The engine is made up too and says what Stockfish says: two info lines a
// depth, 'readyok' when it is asked (in the middle of a search as well), 'bestmove' at the end of a search and when it is stopped.
// WHAT IT CANNOT SHOW: a real engine's numbers, a real phone's speed, anything on a screen, or the review's own loop (importGame), which is not cut out: only how one search ends.
//
//   const S=require('../drive/slowphone');const p=S.phone(chessJsx,{slow:6,...});
//   await p.wait(p.f.ensureAna(1200));                               the analysis engine loads
//   const x=await p.wait(p.f.sfEval1(fen,2000,16,true));             x: {r: the search's answer, done, secs: by the made-up clock}
//   const s=p.slot();await p.wait(p.f.sfEvalOn(s,fen,2000,true,0));  one of the review's engines
//   p.C.timeout(()=>p.C.sleep(60000),5000);                          the phone is locked for a minute, five seconds from now
// options: slow - times slower than the engine measured on 24 Nov 2026 (#553 B2: the last depth of a hard endgame said nothing for 10.7 s; the depths before it take 0.12 s each here);
//   pong - ms until it answers 'isready', null for an engine that answers nothing; depthScore, earlyScore - the score at the last depth and at every one before it, for the side to move;
//   pv - the line it finds. p.engines: every engine started, each with got: [when, command].
const fs=require('fs');
// one declaration of the app's component (two spaces in), to its closing line
function cut(src,head){const i=src.indexOf('\n  '+head);if(i<0)throw new Error('slowphone: not found in the source: '+head);const L=src.slice(i+1).split('\n'),n=(re)=>(L[0].match(re)||[]).length;
  if(/;\s*(\/\/.*|\/\*.*\*\/\s*)?$/.test(L[0])&&n(/[{(]/g)===n(/[})]/g))return L[0];
  let k=1;while(k<L.length&&!/^  \}\)?;/.test(L[k]))k++;return L.slice(0,k+1).join('\n');}
// one declaration at the top of the file
function cutTop(src,name){const L=src.split('\n'),i=L.findIndex(l=>l.startsWith('function '+name+'(')||l.startsWith('const '+name+'='));if(i<0)throw new Error('slowphone: not found in the source: '+name);
  let k=i+1;while(k<L.length&&!/^(async\s+function|function|const|let|var|\/\*|\/\/)/.test(L[k]))k++;return L.slice(i,k).join('\n');}
function clock(){let t=1e6,n=0;const Q=new Map();const add=(f,ms,every,eng)=>{Q.set(++n,{at:t+Math.max(0,+ms||0),f,every:every?Math.max(1,+ms||1):0,eng:!!eng});return n;};
  return {now:()=>t,timeout:(f,ms)=>add(f,ms),interval:(f,ms)=>add(f,ms,true),clear:(i)=>{Q.delete(i);},engine:(f,ms)=>add(f,ms,false,true),
    // the phone is locked: nothing runs for ms; then the page's timers are all due at once and the engine goes on where it was
    sleep:(ms)=>{t+=ms;for(const x of Q.values())if(x.eng)x.at+=ms;},
    run:async(done,limit)=>{const end=t+limit;while(!done()&&t<end){for(let i=0;i<6;i++)await Promise.resolve();await new Promise(r=>setImmediate(r));if(done())break;let k=null,b=null;for(const [i,x] of Q)if(!b||x.at<b.at||(x.at===b.at&&i<k)){b=x;k=i;}if(!b)break;t=Math.max(t,b.at);if(b.every)b.at=t+b.every;else Q.delete(k);b.f();}return t;}};}
function engineOf(C,o,all){return class{constructor(){this.onmessage=null;this.onerror=null;this.job=null;this.got=[];all.push(this);}
  say(m){if(this.onmessage)this.onmessage({data:m});}
  end(){const j=this.job;if(!j)return;this.job=null;for(const i of j)C.clear(i);C.engine(()=>this.say('bestmove '+o.pv[0]),30);}
  postMessage(m){const s=String(m);this.got.push([C.now(),s]);
    if(s==='isready'){if(o.pong!=null||!this.got.some(x=>/^go /.test(x[1])))C.engine(()=>this.say('readyok'),o.pong==null?20:o.pong);return;}   // an engine that answers nothing went dead in its search: it was ready before
    if(s==='stop'){if(o.pong!=null)this.end();return;}
    const g=/^go depth (\d+)/.exec(s);if(!g)return;const D=+g[1],t=[];let at=0;this.job=t;
    for(let d=1;d<=D;d++){at+=(d===D?10700:120)*o.slow;const cp=d===D?o.depthScore:o.earlyScore;t.push(C.engine(()=>{for(const [k,v] of [[1,cp],[2,cp-90]])this.say('info depth '+d+' seldepth '+(d+4)+' multipv '+k+' score cp '+v+' nodes 1 pv '+(k===1?o.pv.join(' '):'a2a3 a7a6'));},at));}
    t.push(C.engine(()=>{this.job=null;this.say('bestmove '+o.pv[0]);},at+5));}};}
const NAMES=['const ensureAna=','const engIdle=','const anaIdle=','const S_ANA=','const stopIdle=','const engMsg=','const sfEval1=','const poolSlotMsg=','const sfEvalOn='];
const TOP=['mateW','uciScoreOf','revFoldNew','revFold','revResult','revGoCmds'];
function phone(srcFile,opts){const o={slow:1,pong:20,depthScore:-250,earlyScore:40,pv:['f3f4','h2h3'],...(opts||{})};const src=fs.readFileSync(srcFile,'utf8'),C=clock(),engines=[];
  const body=NAMES.map(n=>cut(src,n)).join('\n'),R={};
  for(const r of new Set(body.match(/\bsf\w+Ref\b/g)))R[r]={current:/Go|Owed|Ping/.test(r)?0:/Ready|Busy/.test(r)?false:null};   // whatever refs these functions name, empty as the app starts them
  const A={...R,Worker:engineOf(C,o,engines),setTimeout:C.timeout,clearTimeout:C.clear,setInterval:C.interval,clearInterval:C.clear,Date:{now:C.now},engDet:()=>false,engDetSearch:(ms)=>'go movetime '+ms};
  for(const k of ['REVIEW_HASH_MB','REV_DCAP','REV_TWO_LINES']){const m=new RegExp('^const '+k+'=([^;]+);','m').exec(src);if(!m)throw new Error('slowphone: not found in the source: '+k);A[k]=new Function('return '+m[1])();}
  const f=new Function(...Object.keys(A),TOP.map(n=>cutTop(src,n)).join('\n')+'\n'+body+'\nreturn {ensureAna,sfEval1,sfEvalOn,poolSlotMsg};')(...Object.values(A));
  const slot=()=>{const s={w:null,ready:true,cb:null,S:{go:{current:0},owed:{current:0},wait:{current:null},sync:{current:null},ping:{current:0}}};s.w=new A.Worker();s.w.onmessage=f.poolSlotMsg(s);return s;};
  const wait=async(p,limit)=>{let r=null,done=false;Promise.resolve(p).then(x=>{r=x;done=true;},e=>{r={threw:String(e)};done=true;});const t0=C.now();await C.run(()=>done,limit||900000);return {r,done,secs:Math.round((C.now()-t0)/100)/10};};
  return {C,f,slot,wait,R,engines};}
module.exports={phone,clock,cut,cutTop};
