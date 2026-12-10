'use strict';
// gates/regress/349-free-defender-relook.js - THE TWO BISHOPS FREE-DEFENDER VERDICT LOOKS AGAIN BEFORE IT SAYS TRY AGAIN.
// TC-FD990a..g. (Placeholder number: the run assigns the gate's number.) Node only, no browser: about two minutes.
//
// WHY [#555 B2; jobs/a-node-level-verdict-flow-test-for-the-free-defender-trial-2026-12-10, for jobs/the-two-bishops-free-defender-
// trial-ships-on-with-a-slack-calibrated-on-a-fast-node-and-may-reject-a-correct-move-on-a-phone-2026-11-07 (job 36)]. The free-defender
// lesson judges each learner move with one engine look of the position after it (FREE_MS) and freeNetVerdict(K, score); #553 B3 measured
// (gates/measure-free-defender-slack.js) that a CORRECT move is sometimes refused because one look reads the mate distance noisily (Bf5
// with a true mate in 8 read as mate in 14). His pick A (Desk card 130, 2 Dec 2026): when the verdict is about to say Try again, look
// again for about 2 seconds first, and say Try again only if the second look agrees. chess.jsx freeJudge is that flow; freeMove calls it.
// Gate 84 cannot see this: since batch 13 its driver plays only moves the app's own one look accepts.
//
// HOW. The shipped functions, read out of chess.jsx (CT_SRC for a control): freeNetVerdict, freeJudge, FREE_RELOOK_MS, FREE_MS and the
// under-test search command engDetSearch (localStorage ct_engdet '1', as gates/lib.js sets for every browser gate: a timed search becomes
// 'go nodes', ENGDET_NODES_PER_MS per ms asked for, so every budget here is FIXED and the run repeats exactly). The engine is the app's own
// stockfish-18-lite-single, set up as the analysis worker is (MultiPV 2, Hash REVIEW_HASH_MB) and cleared with ucinewgame before every
// search, as sfBestLine does under test; the score and line are the multipv-1 ones, as freeMove keeps. Each case replays a Two Bishops
// game from the lesson's start: the learner's moves are fixed, the defender answers with the reply the app's flow returns (pv[0]), and K
// is carried forward as freeMove carries it (the M of the last kept move). The cases come from this build's re-run of #553 B3's
// measurement at the under-test budget (scratch find2.js: truth MultiPV 3 at 1.5M nodes, learner within 1 of the best mate).
//   TC-FD990a  the denominator: the cases and the prefix verdicts are non-empty, and the replay reaches each target position.
//   TC-FD990b  every prefix move is kept by the shipped flow with ONE look (no added wait on a move that is not about to be refused).
//   TC-FD990c  each target move is CORRECT by a fixed-budget truth (6M nodes): its mate distance is within 1 of the best move's.
//   TC-FD990d  the refusal is real: the first look alone (one FREE_MS search and freeNetVerdict) refuses the target move. Holds on both
//              trees - it is the defect, reproduced deterministically.
//   TC-FD990e  the shipped flow KEEPS the target move: it took a second look, of FREE_RELOOK_MS, and that look accepts it.
//   TC-FD990f  a real escape (the truth's mate is 3+ further or gone) is still refused by the shipped flow after its second look.
//   TC-FD990g  the second look is about 2 seconds (1500..2500 ms) and freeMove judges through freeJudge (not freeNetVerdict directly).
// CONTROL: the chess.jsx before job 36 (CT_SRC) - no freeJudge, so the flow driven is the one-look flow it shipped (printed as such) and
// TC-FD990e and TC-FD990g go red while TC-FD990d stays green.
// NOT COVERED, measured while choosing the cases (K 8 at 8/8/8/2B5/2B2K1k/8/8/8 w): 6.Bd4 and 6.Be6, truth mate in 9 against the best 8,
// are refused by BOTH looks (each reads 11 = K+3), so the second look does not keep every correct move; and 5.Ke4/5.Ke5 at K 12 (truth
// 11 and 13 against the best 8) are kept by the second look. Both are the slack's judgement (M >= K+3), not the second look's.
// CONTROL-RECORD: a8bdf51e 2026-12-10 total=18 red=4 scope=env:CT_SRC=170250ed-chess.jsx-md5-19ee51209e45 how=(run at b5abb0f2) #555 B2 job 36, THE TREE BEFORE (170250ed's chess.jsx, no freeJudge: the one-look flow driven, printed as such) - TC-FD990e red at 5.Ke5 (M 17 against K 14) and 6.Bb4 (M 11 against K 8), both TC-FD990g lines red; TC-FD990d (the refusal reproduced) and TC-FD990f green there. The head 18/0 (src 4c0d90be3b61), twice, the PASS/FAIL lines identical
const L=require('../lib');
const fs=require('fs'),path=require('path'),cp=require('child_process');
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(k)=>k==='ct_engdet'?'1':null}});   // engDet(): under test
const E=require('../engine-extract');
const ROOT=path.join(__dirname,'..','..');
const SRC_PATH=E.SRC_PATH;const src=fs.readFileSync(SRC_PATH,'utf8');
console.log('349-free-defender-relook: MEASURING chess.jsx '+SRC_PATH+' md5 '+E.SOURCE_MD5);
// the declarations, read by top-level block as gates/engine-extract.js and gate 84 do
const lines=src.split('\n'),starts=[];for(let i=0;i<lines.length;i++)if(/^(async\s+function|function|const|let|var)\s/.test(lines[i]))starts.push(i);
const blk={};for(let s=0;s<starts.length;s++){const m=/^(?:async\s+function|function|const|let|var)\s+([A-Za-z_$][\w$]*)/.exec(lines[starts[s]]);if(m&&!blk[m[1]])blk[m[1]]=lines.slice(starts[s],s+1<starts.length?starts[s+1]:lines.length).join('\n');}
const WANT=['freeNetVerdict','FREE_RELOOK_MS','freeJudge','ENGDET_NODES_PER_MS','engDet','engDetSearch','REVIEW_HASH_MB'];
const HAVE=WANT.filter(n=>blk[n]);
const X=new Function(HAVE.map(n=>blk[n]).join('\n')+'\nreturn {'+HAVE.join(',')+'};')();
const FREE_MS=+((/const FREE_MS=(\d+)/.exec(src)||[])[1]);
const SF=path.join(ROOT,'stockfish-18-lite-single.js');
const START='8/8/4k3/8/3BK3/8/4B3/8 w - - 0 1';   // lessons.js Two Bishops Mate (defender:'free')
const TRUTH_NODES=6000000;
// THE CASES (fixed): learner moves from the start, in UCI; the last one is the target. kind 'correct' (refused by one look, a truth-correct
// move) or 'escape' (a move the truth says loosens the net). The defender's replies are NOT listed: the flow returns them.
const CASES=[
  // 5.Ke5 (the best move, truth mate in 11): one look reads mate in 17 against K 14 and refuses; the second look reads 11.
  {name:'C1 5.Ke5',kind:'correct',moves:['d4c5','e2d1','d1b3','b3d5','e4e5'],fen:'4k3/8/8/2BB4/4K3/8/8/8 w - - 0 1'},
  // 6.Bb4 (truth mate in 9, the best 8): one look reads 11 against K 8; the second look reads 8.
  {name:'C2 6.Bb4',kind:'correct',moves:['d4c5','e2c4','c5d6','e4f4','d6c5','c5b4'],fen:'8/8/8/2B5/2B2K1k/8/8/8 w - - 0 1'},
  // 7.Ke3 (truth mate in 12 against the best 8: the king steps away from the box): one look reads 12 and the second 11, against K 8.
  {name:'E1 7.Ke3',kind:'escape',moves:['d4c5','e2c4','c5d6','e4f4','d6c5','c5e7','f4e3'],fen:'8/4B3/8/7k/2B2K2/8/8/8 w - - 0 1'},
];
function engine(hashMb){
  const p=cp.spawn(process.execPath,[SF],{stdio:['pipe','pipe','ignore']});let buf='',waiter=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(waiter)waiter(l);}});
  const send=s=>p.stdin.write(s+'\n');const until=(f)=>new Promise(r=>{waiter=(l)=>{if(f(l)){waiter=null;r(l);}};});
  const asked=[];
  return {asked,async init(){send('uci');await until(l=>l==='uciok');send('setoption name MultiPV value 2');send('setoption name Hash value '+hashMb);send('isready');await until(l=>l==='readyok');},
    // one app search, parsed as the analysis worker's onmessage and freeMove's callback do: the multipv-1 score and line
    app(fen,cmd){asked.push(cmd);return new Promise(res=>{let sc=null,pv=null;
      waiter=(l)=>{if(l.startsWith('info')&&l.indexOf(' score ')!==-1){const mp=+((/ multipv (\d+)/.exec(l)||[0,1])[1]);if(mp!==1)return;const mm=/score mate (-?\d+)/.exec(l),cm=/score cp (-?\d+)/.exec(l);
          if(mm)sc={mate:+mm[1],cp:null,mpv:1};else if(cm)sc={mate:null,cp:+cm[1],mpv:1};const pi=l.indexOf(' pv ');if(pi!==-1)pv=l.slice(pi+4).trim().split(/\s+/);}
        else if(l.startsWith('bestmove')){waiter=null;const bm=l.split(/\s+/)[1];res({pv:pv||(bm&&bm!=='(none)'?[bm]:null),sc});}};
      send('ucinewgame');send('position fen '+fen);send(cmd);});},
    // the truth: MultiPV 1 at a fixed node count, optionally restricted to one move
    truth(fen,mv){return new Promise(res=>{let mate=null,cpv=null;
      waiter=(l)=>{if(l.startsWith('info')&&l.indexOf(' score ')!==-1&&!/ multipv [2-9]/.test(l)){const mm=/score mate (-?\d+)/.exec(l),cm=/score cp (-?\d+)/.exec(l);mate=mm?+mm[1]:null;cpv=cm?+cm[1]:null;}
        else if(l.startsWith('bestmove')){waiter=null;send('setoption name MultiPV value 2');res({mate,cp:cpv});}};
      send('ucinewgame');send('setoption name MultiPV value 1');send('position fen '+fen);send('go nodes '+TRUTH_NODES+(mv?' searchmoves '+mv:''));});},
    quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};
}
const after=(fen,uci)=>{const g=E.fromFEN(fen);const m=E.uciToMove(g,uci);if(!m)return null;return E.toFEN(E.makeMove(g,m));};
// THE FLOW. With freeJudge in the source under test it is the shipped one. Without it (a source before job 36) the flow freeMove shipped
// then is driven - one look, freeNetVerdict - and said so loudly, so a control reads which flow it measured.
const PRE=!X.freeJudge;
const judge=X.freeJudge||(async(K,search,ms)=>{const r=await search(ms);return {v:X.freeNetVerdict(K,(r&&r.pv)?r.sc:null),r,looks:1};});
L.run(async()=>{
  if(PRE)console.log('     NOTE: '+SRC_PATH+' declares no freeJudge - driving the ONE-LOOK flow freeMove shipped before job 36');
  L.say(!!X.freeNetVerdict&&!!X.engDetSearch&&FREE_MS>0,'TC-FD990 PRECONDITION chess.jsx declares freeNetVerdict, engDetSearch and FREE_MS ('+FREE_MS+' ms -> '+(X.engDetSearch?X.engDetSearch(FREE_MS):'?')+')');
  if(!X.freeNetVerdict||!X.engDetSearch)return;
  L.say(/^go nodes \d+$/.test(X.engDetSearch(FREE_MS)),'TC-FD990 PRECONDITION under test the verdict search is a fixed node budget: '+X.engDetSearch(FREE_MS));
  const hash=X.REVIEW_HASH_MB||16;const eng=engine(hash);await eng.init();
  console.log('     engine '+path.basename(SF)+', MultiPV 2, Hash '+hash+', ucinewgame before every search; truth go nodes '+TRUTH_NODES);
  const nCorrect=CASES.filter(c=>c.kind==='correct').length,nEsc=CASES.filter(c=>c.kind==='escape').length;
  L.say(nCorrect>=2&&nEsc>=1,'TC-FD990a DENOMINATOR '+CASES.length+' cases: '+nCorrect+' correct moves one look refuses, '+nEsc+' real escape(s)');
  let prefixN=0,prefixBad=[];
  try{for(const C of CASES){
    let fen=START,K=null,ok=true;const asked0=eng.asked.length;
    for(let i=0;i<C.moves.length;i++){
      const mv=C.moves[i],f2=after(fen,mv);if(!f2){L.say(false,'TC-FD990a '+C.name+' move '+(i+1)+' '+mv+' is legal from '+fen);ok=false;break;}
      const last=i===C.moves.length-1;
      const search=async(ms)=>eng.app(f2,X.engDetSearch(ms));
      if(!last){const n0=eng.asked.length;const J=await judge(K,search,FREE_MS);prefixN++;
        if(!J.v.ok||eng.asked.length-n0!==1){prefixBad.push({c:C.name,i:i+1,mv,K,v:J.v,looks:eng.asked.length-n0});ok=false;break;}
        K=J.v.M;const rep=J.r&&J.r.pv&&J.r.pv[0];const f3=rep&&after(f2,rep);if(!f3){L.say(false,'TC-FD990a '+C.name+' the flow returned a legal reply after move '+(i+1),rep);ok=false;break;}fen=f3;continue;}
      // the target
      L.say(fen===C.fen,'TC-FD990a '+C.name+' the replay reaches the target position (K '+K+')',fen);
      if(fen!==C.fen){ok=false;break;}
      // the truth: the best mate from the position before (learner to move), and the mate after the move (defender to move, so its
      // score is negative and the learner's distance is the defender's distance plus the move itself: -mate + 1 counts the move made)
      // A mate score is an upper bound (a mate the search found), so the move's distance is the shorter of two readings: the position
      // after it, and the position before it searched with only that move (searchmoves). Measured here: 6.Be6 read 13 one way and 9 the other.
      const best=await eng.truth(fen),mine=await eng.truth(f2),mine2=await eng.truth(fen,mv);
      const bM=best.mate!=null&&best.mate>0?best.mate:null;
      const mR=[mine.mate!=null&&mine.mate<=0?(-mine.mate+1):null,mine2.mate!=null&&mine2.mate>0?mine2.mate:null].filter(x=>x!=null);
      const mM=mR.length?Math.min(...mR):null;
      const first=X.freeNetVerdict(K,(await search(FREE_MS)).sc);
      const n0=eng.asked.length;const J=await judge(K,search,FREE_MS);const asked=eng.asked.slice(n0);
      if(C.kind==='correct'){
        L.say(bM!=null&&mM!=null&&mM<=bM+1,'TC-FD990c '+C.name+' '+mv+' is a correct move: truth mate '+mM+' against the best '+bM);
        L.say(!first.ok,'TC-FD990d '+C.name+' one look ('+X.engDetSearch(FREE_MS)+') refuses '+mv+': K '+K+', M '+first.M+' ('+(first.why||'kept')+')');
        L.say(J.v.ok&&J.looks===2&&asked.length===2&&X.FREE_RELOOK_MS&&asked[1]===X.engDetSearch(X.FREE_RELOOK_MS),'TC-FD990e '+C.name+' the shipped flow keeps '+mv+' after a second look: '+(J.v.ok?'kept':'REFUSED ('+J.v.why+')')+', M '+J.v.M+', looks '+asked.join(' then '));
      }else{
        L.say(bM!=null&&(mM==null||mM>=bM+3),'TC-FD990c '+C.name+' '+mv+' is a real escape: truth mate '+mM+' against the best '+bM);
        L.say(!first.ok,'TC-FD990d '+C.name+' one look refuses the escape '+mv+': K '+K+', M '+first.M+' ('+(first.why||'kept')+')');
        L.say(!J.v.ok&&(PRE||(J.looks===2&&asked.length===2)),'TC-FD990f '+C.name+' the shipped flow still refuses the escape '+mv+(PRE?'':' after its second look')+': '+(J.v.ok?'KEPT':'refused ('+J.v.why+')')+', M '+J.v.M+', looks '+asked.join(' then '));
      }
      void ok;
    }
  }}finally{eng.quit();}
  L.say(prefixN>0&&prefixBad.length===0,'TC-FD990b every prefix move ('+prefixN+') is kept by the shipped flow with one look',prefixBad.length?prefixBad:undefined);
  L.say(!PRE&&X.FREE_RELOOK_MS>=1500&&X.FREE_RELOOK_MS<=2500,'TC-FD990g the second look is about 2 seconds: FREE_RELOOK_MS '+X.FREE_RELOOK_MS);
  const fm=(/const freeMove=\(g,mv\)=>\{[\s\S]*?\n  \};/.exec(src)||[''])[0];
  L.say(fm.length>0&&/freeJudge\(F\.K,/.test(fm)&&!/freeNetVerdict\(F\.K,pv/.test(fm),'TC-FD990g freeMove judges through freeJudge (its body is '+fm.length+' chars)');
},'349-free-defender-relook');
