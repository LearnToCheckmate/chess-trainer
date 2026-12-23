// claude/agents/probes/557-ls11-lesson-probe.js - LS11 assessment (#557, batch 18, seat B9). READ-ONLY: it measures what a player meets in
// a lesson's practice, in headless Chromium against the bundle named by CT_APP, and prints it. It is not a gate and asserts nothing.
//   CT_APP=<trial bundle> CT_SHOTS=<dir> LS11_OUT=<file.jsonl> node claude/agents/probes/557-ls11-lesson-probe.js <key>[@<geo>][,<key>[@<geo>]...]
//   LS11_DRY=1 node claude/agents/probes/557-ls11-lesson-probe.js        (node only: every lesson found, its book line and off-book move legal)
// keys: 2b Two Bishops Mate, 2bt the same with the engine timed as a device runs it, rn Rook & Knight Mate, an Anastasia's Mate,
//       kr King & Rook Mate, qb Queen Mate: the Box Method, bn Bishop & Knight Mate, kq King & Queen Mate, gal the Preview gallery's cards.
// geo: a gates/lib.js GEOS key (default kunal761 = 375x761 with insets 51,31, his phone).
// THE FIVE THINGS (jobs/bench-lesson-one-format-two-content-types-2026-09-28, whatTheFixDoesAndDoesNotReach), each read off the screen:
//   1 does the defender choose      - the black replies, read from the BOARD (piece images), compared with the lesson's script
//   2 a progress-making move kept   - one off-book first move that this probe's own engine (a separate worker in the page) scores as still
//                                     mating, tapped on the board: kept (the board moves, a reply comes) or refused (the board does not move)
//   3 a progress indicator          - the practice prompt text, the line-length strip (lesson-progress), any stage line
//   4 the hint draws something      - the squares painted with the hint colour when Hints is on, at move 1 and (free/stage lessons) at
//                                     every move of a run that follows the hint to mate
//   5 where Complete! goes          - the finish card (lesson-finish), its buttons, the Lesson N of M row, and where 'Next lesson' lands
// The logs beside this file (557-ls11-probe-*.log) were written by this script run from a scratch copy; the copy differed only in how it
// found the tree (an absolute path where this file uses its own location). Probe 1 ran an earlier revision: the walk and every reader
// were the same; later revisions added a geometry per key, the gallery list, the 12M-node look, the timed key and a picture at a stage's close.
'use strict';
const WT=process.env.LS11_WT||require('path').resolve(__dirname,'..','..','..');
const L=require(WT+'/gates/lib');
const D=require(WT+'/gates/drive/lesson');
const E=require(WT+'/gates/engine-extract.js');
const fs=require('fs'),path=require('path');
const OUT=process.env.LS11_OUT||path.join(require('os').tmpdir(),'ls11-probe.jsonl');
let GEO='kunal761';const GEOS=(process.argv[3]||'kunal761').split(',');
const SPECS={
  '2b':{name:'Two Bishops Mate',off:'Bc4+',kind:'free'},
  '2bt':{name:'Two Bishops Mate',off:'Bc4+',kind:'free',engDet:false},   // the engine as a real device runs it: timed searches, not repeatable
  'rn':{name:'Rook & Knight Mate',off:'Rh6+',kind:'script'},
  'an':{name:"Anastasia's Mate",off:'Nxf8',kind:'script'},
  'kr':{name:'King & Rook Mate',off:'Ra5',kind:'stage'},
  'qb':{name:'Queen Mate: the Box Method',off:'Qh5',kind:'stage'},
  'bn':{name:'Bishop & Knight Mate',off:'Nd4',kind:'script'},
  'kq':{name:'King & Queen Mate',off:'Qd3',kind:'script'},
};
const lessons=(()=>{const ctx={};new Function('window',fs.readFileSync(path.join(WT,'lessons.js'),'utf8'))(ctx);const C=ctx.CTLESSONS;return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);})();
const rec=(o)=>{fs.appendFileSync(OUT,JSON.stringify(o)+'\n');};
const say=(...a)=>{console.log(new Date().toISOString().slice(11,19)+' '+a.join(' '));};
const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const sanOf=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));
const bySan=(g,san)=>E.getLegal(g).find(m=>E.cleanSAN(sanOf(g,m))===E.cleanSAN(san))||null;
const sq=(r,c)=>E.FILES[c]+(8-r);
const sqs=(m)=>[sq(m.fr,m.fc),sq(m.tr,m.tc)];
const mapOf=(g)=>{const o={};for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=g.board[r][c];if(p)o[sq(r,c)]=p.c+p.t;}return o;};
const same=(a,b)=>{const ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(k=>a[k]===b[k]);};

// ---- page readers ----
const rawBoard=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const kids=[...g.children].slice(0,64);const bl=kids[56]?(kids[56].innerText||''):'',br=kids[63]?(kids[63].innerText||''):'';
  const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const nm=(i)=>{const c=i%8,rw=Math.floor(i/8);const f=flip?7-c:c,r=flip?rw:7-rw;return String.fromCharCode(97+f)+(r+1);};
  const h=(s)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36);};
  const pieces={},hint=[];kids.forEach((k,i)=>{const im=k.querySelector('img');if(im)pieces[nm(i)]=h(im.getAttribute('src')||'');
    if([...k.children].some(d=>d.style&&d.style.background==='rgba(255, 200, 30, 0.75)'))hint.push(nm(i));});
  const r=g.getBoundingClientRect();return {pieces,hint:hint.sort(),flip,rect:{x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)}};});
// the board once it has stopped moving: two readings 300ms apart agree
async function board(b){let a=await rawBoard(b);for(let i=0;i<12;i++){await b.page.waitForTimeout(300);const c=await rawBoard(b);if(a&&c&&JSON.stringify(a.pieces)===JSON.stringify(c.pieces))return c;a=c;}return a;}
const screen=(b)=>b.page.evaluate(()=>{
  const R=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)};};
  const vis=(e)=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;};
  const q=(s)=>document.querySelector(s);const T=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
  const bub=q('[data-ct="lesson-bubble"]');const prog=[...document.querySelectorAll('[data-ct="lesson-progress"]')].filter(vis)[0]||null;
  const fin=q('[data-ct="lesson-finish"]');const cel=q('[data-ct="celebrate"]');
  const btns=[...document.querySelectorAll('button')].filter(vis).map(x=>({t:(x.innerText||'').replace(/\s+/g,' ').trim().slice(0,70),a:x.getAttribute('aria-label')||'',ct:x.getAttribute('data-ct')||'',dis:!!x.disabled,r:R(x)}));
  let days=null;try{days=JSON.parse(localStorage.getItem('ct_learnprog')||'{}');}catch(e){}
  return {name:T(q('[data-ct="lesson-name"]')),note:T(q('[data-ct="lesson-note"]')),
    bubble:bub?{move:T(bub.querySelector('[data-ct="lesson-bubble-move"]')),txt:T(bub.querySelector('[data-ct="lesson-bubble-txt"]')),r:R(bub)}:null,
    prompt:T(q('[data-ct="lesson-prompt"]')),hintWords:T(q('[data-ct="lesson-hint-words"]')),hintWarn:T(q('[data-ct="lesson-hint-warn"]')),noteLine:T(q('[data-ct="lesson-note-line"]')),
    count:T(q('[data-ct="lesson-count-txt"]')),countRow:T(q('[data-ct="lesson-count-row"]')),
    progress:prog?{r:R(prog),fill:prog.firstElementChild?prog.firstElementChild.style.width:null}:null,
    finish:(fin&&vis(fin))?{r:R(fin),txt:T(fin),btns:[...fin.querySelectorAll('button')].map(x=>({t:T(x),a:x.getAttribute('aria-label')||'',ct:x.getAttribute('data-ct'),r:R(x)}))}:null,
    celebrate:cel?{kind:cel.getAttribute('data-kind'),txt:T(cel)}:null,movesLine:T(q('[data-ct="lesson-moves-line"]')),
    intro:(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Got it/.test((x.innerText||'').trim()));if(!g)return null;let p=g;while(p&&p.parentElement&&getComputedStyle(p.parentElement).position!=='fixed')p=p.parentElement;return T(p);})(),
    btns,learnprog:days,vw:innerWidth,vh:innerHeight};});
const note=async(b)=>(await D.noteText(b))||'';
// wait for the app to stop 'thinking' / 'moving' (the free defender looks 500 ms, and again for 2000 ms before a refusal)
async function settled(b){let n='';for(let i=0;i<80;i++){n=await note(b);if(!/thinking|is moving/.test(n))break;await b.page.waitForTimeout(150);}await b.settle(350);return n;}
// ---- this probe's own engine, a separate worker in the page (shares nothing with the app's) ----
async function sfInit(b){await b.page.evaluate(()=>{window.__p11=new Worker('./stockfish-18-lite-single.js');window.__p11o=[];window.__p11.onmessage=e=>window.__p11o.push(String(e.data));window.__p11.postMessage('uci');window.__p11.postMessage('isready');});
  for(let i=0;i<100;i++){await b.page.waitForTimeout(100);if(await b.page.evaluate(()=>window.__p11o.includes('readyok')))return true;}return false;}
async function sfGo(b,fen,nodes){await b.page.evaluate((a)=>{window.__p11o=[];const w=window.__p11;w.postMessage('ucinewgame');w.postMessage('position fen '+a[0]);w.postMessage('go nodes '+a[1]);},[fen,nodes]);
  for(let i=0;i<400+nodes/10000;i++){await b.page.waitForTimeout(100);const r=await b.page.evaluate(()=>{const bl=window.__p11o.find(x=>x.startsWith('bestmove'));if(!bl)return null;const inf=window.__p11o.filter(x=>/^info .* score /.test(x));const l=inf[inf.length-1]||'';const mm=l.match(/score mate (-?\d+)/),cm=l.match(/score cp (-?\d+)/),d=l.match(/ depth (\d+)/);return {best:bl.split(' ')[1],mate:mm?+mm[1]:null,cp:cm?+cm[1]:null,depth:d?+d[1]:null};});if(r)return r;}return null;}
// the score of the position AFTER white move san, from Black's side (mate -N = White mates in N)
async function scoreAfter(b,g,san){const m=bySan(g,san);if(!m)return {san,legal:false};const ng=E.makeMove(g,m);const st=E.getStatus(ng);if(st==='checkmate')return {san,legal:true,mateNow:true};const r=await sfGo(b,E.toFEN(ng),1500000);return Object.assign({san,legal:true,status:st},r);}

async function openPractice(b,op){await D.openLesson(b,'Endgames',new RegExp('^'+esc(op.name)+'$'));const intro=await screen(b);await D.startDemoPaused(b);const d0=await screen(b);await D.toEnd(b);const dEnd=await screen(b);
  await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);return {intro:intro.intro,demo0:{note:d0.note,bubble:d0.bubble,btns:d0.btns.map(x=>x.a||x.t)},demoEnd:{note:dEnd.note,bubble:dEnd.bubble,btns:dEnd.btns.map(x=>x.a||x.t)}};}
// tap one white move; returns {san, note, kept, reply (SAN of the black move the BOARD shows, or null), g (the game after)}.
// last: no reply is expected after this move (the last ply of a scripted line). A refusal in a stage lesson replays the king's way out on
// the board for about 1.8 s before the board goes back, so a refusal note is waited out before the board is read.
async function play(b,g,m,decode,last){const [f,t]=sqs(m);const before=await board(b);await b.move(f,t,200);const n=await settled(b);await b.page.waitForTimeout(/^\u2717/.test(n)?2400:500);
  const ng=E.makeMove(g,m);const san=sanOf(g,m);const st=E.getStatus(ng);const noReply=!!last||st==='checkmate'||st==='stalemate';let pg=null;
  for(let tries=0;tries<24;tries++){const after=await board(b);pg=decode(after.pieces);
    if(same(pg,mapOf(g)))return {san,note:await note(b),kept:false,reply:null,g,boardMoved:JSON.stringify(before.pieces)!==JSON.stringify(after.pieces)};
    if(same(pg,mapOf(ng))){if(noReply)return {san,note:await note(b),kept:true,reply:null,g:ng,over:st};await b.page.waitForTimeout(400);continue;}
    for(const r of E.getLegal(ng)){const g2=E.makeMove(ng,r);if(same(pg,mapOf(g2)))return {san,note:await settled(b),kept:true,reply:sanOf(ng,r),g:g2};}
    await b.page.waitForTimeout(400);}
  if(pg&&same(pg,mapOf(ng)))return {san,note:await note(b),kept:true,reply:null,g:ng,over:st,noReplyCame:true};
  return {san,note:await note(b),kept:null,reply:null,g,unread:pg};}
const compact=(s)=>({name:s.name,note:s.note,bubble:s.bubble&&{move:s.bubble.move,txt:s.bubble.txt},prompt:s.prompt,hintWords:s.hintWords,hintWarn:s.hintWarn,count:s.count,progress:s.progress,finish:s.finish,celebrate:s.celebrate,movesLine:s.movesLine,
  btns:s.btns.map(x=>(x.a||x.t)+(x.dis?' [disabled]':'')+' @'+Math.round(x.r.x)+','+Math.round(x.r.y)+' '+Math.round(x.r.w)+'x'+Math.round(x.r.h)),learnprog:s.learnprog});

async function one(key){
  const spec=SPECS[key];const op=lessons.find(o=>o.name===spec.name);if(!op){say('NO SUCH LESSON',spec.name);return;}
  const slug=key+'-'+GEO;const R={key,lesson:op.name,kind:spec.kind,geo:GEO,fen:op.fen,line:op.line,defender:op.defender||null,stages:(op.stages||[]).map(s=>s.name),steps:{}};
  const b=await L.launch(Object.assign({geo:GEO,name:'ls11-'+slug,dev:false},spec.engDet===false?{engDet:false}:{}));R.engDet=spec.engDet!==false;await b.open();R.stamp=await b.stamp();R.bundleMd5=b.bundleMd5;say('==',op.name,'| bundle',b.bundleMd5,'|',R.stamp,'| geo',GEO);
  try{
    const pre=await openPractice(b,op);R.steps.pre=pre;say('intro card:',JSON.stringify(pre.intro));
    // ---- practice, before the first move ----
    const m0=await screen(b);R.steps.m0=compact(m0);await b.shot('ls11-'+slug+'-1-practice-m0');
    const bd0=await board(b);const g0=E.fromFEN(op.fen);const want=mapOf(g0);const key2piece={};let learned=true;
    for(const s of Object.keys(want)){if(!bd0.pieces[s]){learned=false;continue;}key2piece[bd0.pieces[s]]=want[s];}
    if(Object.keys(bd0.pieces).length!==Object.keys(want).length)learned=false;
    const decode=(p)=>{const o={};for(const s of Object.keys(p))o[s]=key2piece[p[s]]||('?'+p[s]);return o;};
    R.steps.boardAtM0={rect:bd0.rect,flip:bd0.flip,isLessonFen:learned&&same(decode(bd0.pieces),want)};
    say('practice m0: note =',JSON.stringify(m0.bubble?m0.bubble.txt:m0.note),'| prompt =',JSON.stringify(m0.prompt),'| strip =',JSON.stringify(m0.progress),'| count row =',JSON.stringify(m0.count),'| board is the lesson fen:',R.steps.boardAtM0.isLessonFen,'| board',JSON.stringify(bd0.rect));
    // ---- thing 4: the hint at move 1 ----
    await D.tapBtn(b,/^Hints$/,500);const h1=await screen(b);const hb1=await rawBoard(b);await b.shot('ls11-'+slug+'-2-hint-m0');
    const bookM=bySan(g0,op.line[0]);R.steps.hintM0={squares:hb1.hint,bookMoveSquares:bookM?sqs(bookM).sort():null,words:h1.hintWords,warn:h1.hintWarn,note:h1.bubble?h1.bubble.txt:h1.note};
    say('hint at move 1: painted',JSON.stringify(hb1.hint),'(book move',op.line[0],'=',JSON.stringify(bookM&&sqs(bookM).sort())+') | words =',JSON.stringify(h1.hintWords),'| warn =',JSON.stringify(h1.hintWarn));
    await D.tapBtn(b,/^Hints$/,400);const hOff=await rawBoard(b);R.steps.hintOffM0={squares:hOff.hint};
    // ---- thing 2: the off-book first move, scored by this probe's own engine first ----
    const ok=await sfInit(b);const sBook=ok?await scoreAfter(b,g0,op.line[0]):null,sOff=ok?await scoreAfter(b,g0,spec.off):null;R.steps.engine={ok,book:sBook,off:sOff,nodes:1500000};
    say('own engine, 1.5M nodes, score after the move from Black\'s side: book',op.line[0],JSON.stringify(sBook),'| off-book',spec.off,JSON.stringify(sOff));
    // a deeper look at the lesson's own claim about its first move (Two Bishops' first note says Bc4+ mates faster than the book's Be5)
    if(ok&&key==='2b'&&GEO==='kunal761'&&!process.env.LS11_NODEEP&&!process.env.LS11_DEEPDONE){const N=12000000,deep={nodes:N};deep.root=await sfGo(b,E.toFEN(g0),N);for(const sn of [op.line[0],spec.off]){const mm=bySan(g0,sn);deep[sn]=await sfGo(b,E.toFEN(E.makeMove(g0,mm)),N);}R.steps.engineDeep=deep;process.env.LS11_DEEPDONE='1';
      say('own engine, 12M nodes: the start position',JSON.stringify(deep.root),'| after',op.line[0],JSON.stringify(deep[op.line[0]]),'| after',spec.off,JSON.stringify(deep[spec.off]));}
    const offM=bySan(g0,spec.off);let g=g0;const run1=[];
    if(offM){const p=await play(b,g,offM,decode);const s=await screen(b);await b.shot('ls11-'+slug+'-3-offbook-'+spec.off.replace(/\W/g,''));
      R.steps.offBook={san:spec.off,kept:p.kept,reply:p.reply,note:p.note,boardMoved:p.boardMoved,screen:compact(s)};
      say('OFF-BOOK',spec.off,'->',p.kept===true?'KEPT':(p.kept===false?'REFUSED (board unchanged)':'UNREAD'),'| reply',p.reply,'| note =',JSON.stringify(p.note));
      if(p.kept){g=p.g;run1.push({w:spec.off,b:p.reply,book:false});}}
    if(spec.kind==='script'){
      // ---- things 1, 3, 5: the book line, every reply read off the board ----
      const walk=async(tag)=>{let gg=E.fromFEN(op.fen);const rows=[];let step=0;
        for(let i=0;i<op.line.length;i+=2){const m=bySan(gg,op.line[i]);if(!m){rows.push({i,err:'book move '+op.line[i]+' not legal on the tracked board'});break;}
          const p=await play(b,gg,m,decode,i+1>=op.line.length);const s=await screen(b);const exp=op.line[i+1]||null;
          rows.push({ply:i+1,white:op.line[i],kept:p.kept,reply:p.reply,script:exp,replyIsScript:exp?(p.reply!=null&&E.cleanSAN(p.reply)===E.cleanSAN(exp)):null,note:p.note,progress:s.progress,prompt:s.prompt});
          say('  '+tag,'ply',i+1,op.line[i],p.kept?'kept':'NOT KEPT','| reply',p.reply,'(script',exp+')','| strip',JSON.stringify(s.progress&&s.progress.fill),'| note =',JSON.stringify(p.note.slice(0,150)));
          if(!p.kept)break;gg=p.g;step++;if(step===1&&tag==='run1')await b.shot('ls11-'+slug+'-4-after-move-1');}
        return rows;};
      R.steps.run1=await walk('run1');await b.settle(900);
      const c1=await screen(b);R.steps.complete1=compact(c1);await b.shot('ls11-'+slug+'-5-complete-after-a-wrong-try');
      say('COMPLETE (run 1, after the refused off-book try): note =',JSON.stringify(c1.bubble?c1.bubble.txt:c1.note),'| finish card =',JSON.stringify(c1.finish&&{r:c1.finish.r,btns:c1.finish.btns.map(x=>x.a||x.t)}),'| celebrate =',JSON.stringify(c1.celebrate),'| days =',JSON.stringify(c1.learnprog&&c1.learnprog[op.name]));
      // Practice again (the finish card's button), then the same line with no wrong try
      if(c1.finish){await b.page.click('[data-ct="lesson-finish-again"]');await b.settle(700);const a0=await screen(b);R.steps.again={prompt:a0.prompt,note:a0.bubble?a0.bubble.txt:a0.note,progress:a0.progress};say('Practice again ->',JSON.stringify(R.steps.again));
        R.steps.run2=await walk('run2');await b.settle(900);const c2=await screen(b);R.steps.complete2raw=compact(c2);await b.shot('ls11-'+slug+'-6-complete-flawless');
        say('COMPLETE (run 2, flawless): note =',JSON.stringify(c2.bubble?c2.bubble.txt:c2.note),'| celebrate =',JSON.stringify(c2.celebrate),'| finish =',JSON.stringify(c2.finish&&{r:c2.finish.r,btns:c2.finish.btns.map(x=>x.a||x.t)}),'| days =',JSON.stringify(c2.learnprog&&c2.learnprog[op.name]));
        if(c2.celebrate){await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="celebrate"]');if(c)c.click();});await b.settle(600);}
        await b.page.waitForFunction(()=>!document.querySelector('[data-ct="celebrate"]'),null,{timeout:6000}).catch(()=>{});
        const c3=await screen(b);R.steps.complete2=compact(c3);await b.shot('ls11-'+slug+'-7-complete-card');
        say('  after the celebration closes: finish =',JSON.stringify(c3.finish&&{r:c3.finish.r,txt:c3.finish.txt,btns:c3.finish.btns.map(x=>(x.a||x.t)+' '+Math.round(x.r.w)+'x'+Math.round(x.r.h))}),'| board',JSON.stringify((await rawBoard(b)).rect));
        if(c3.finish&&c3.finish.btns.some(x=>x.ct==='lesson-finish-next')){await b.page.click('[data-ct="lesson-finish-next"]');await b.settle(900);const nx=await screen(b);R.steps.next={name:nx.name,count:nx.count,intro:nx.intro};await b.shot('ls11-'+slug+'-8-next-lesson');say('Next lesson ->',JSON.stringify(nx.name),'|',JSON.stringify(nx.count));}}
    }else{
      // ---- free / stage lesson: follow the painted hint to mate (things 1, 2, 4), then replay the same white moves with hints off (thing 5) ----
      if(!R.steps.offBook||!R.steps.offBook.kept){say('off-book move not kept: following the hint from the start position instead');}
      await D.tapBtn(b,/^Hints$/,500);let mated=false,noHint=0;const rows=[];
      for(let k=0;k<52;k++){const hb=await board(b);const s=await screen(b);const hs=hb.hint;let m=null;
        if(hs.length===2){m=E.getLegal(g).find(x=>{const a=sqs(x);return (a[0]===hs[0]&&a[1]===hs[1])||(a[0]===hs[1]&&a[1]===hs[0]);})||null;}
        const row={n:k+1,hint:hs,hintIsLegal:!!m,prompt:s.prompt,note:s.bubble?s.bubble.txt:s.note};
        if(!m){noHint++;row.fallback=true;/* no hint painted: ask this probe's engine, so the run can go on and the gap is counted */const r=await sfGo(b,E.toFEN(g),400000);m=r&&E.getLegal(g).find(x=>(sqs(x).join('')+(x.promo||''))===r.best.slice(0,4));if(!m){rows.push(row);say('  no hint and no engine move at move',k+1);break;}}
        const p=await play(b,g,m,decode);row.white=p.san;row.kept=p.kept;row.reply=p.reply;row.after=p.note;rows.push(row);
        say('  hint run move',k+1,': hint',JSON.stringify(hs),row.fallback?'(NONE PAINTED - probe engine chose)':'','-> played',p.san,p.kept?'kept':'REFUSED','| reply',p.reply,'| note =',JSON.stringify(p.note.slice(0,230)));
        if(k===0)await b.shot('ls11-'+slug+'-4-hint-run-move-1');if(!R.steps.stageCloseShot&&/Stage \d+ done\./.test(p.note||'')){R.steps.stageCloseShot=true;await b.shot('ls11-'+slug+'-4b-stage-1-done');}
        if(p.kept){g=p.g;run1.push({w:p.san,b:p.reply});if(/ is checkmate!/.test(p.note)||p.over==='checkmate'){mated=true;break;}}
        else if(p.kept===null){say('  board unread',JSON.stringify(p.unread));break;}}
      R.steps.hintRun={rows,mated,movesWithNoHintPainted:noHint,moves:rows.length,hintedMovesRefused:rows.filter(r=>r.kept===false&&!r.fallback).length};await b.settle(900);
      say('  hint run: hinted moves the app then REFUSED:',R.steps.hintRun.hintedMovesRefused,'of',rows.length,'| engine repeatable (ct_engdet):',R.engDet);
      const c1=await screen(b);R.steps.completeHinted=compact(c1);await b.shot('ls11-'+slug+'-5-mate-with-hints-on');
      say('MATE with hints on:',mated,'| moves',rows.length,'| moves with no hint painted',noHint,'| note =',JSON.stringify(c1.bubble?c1.bubble.txt:c1.note),'| finish =',JSON.stringify(c1.finish&&c1.finish.btns.map(x=>x.a||x.t)),'| buttons =',JSON.stringify(c1.btns.map(x=>x.a||x.t)));
      // replay with hints off: 'Bank it' if offered, else Practice again / Try again
      const bank=c1.btns.find(x=>x.ct==='lesson-bank-it'||/^Bank it/.test(x.a||x.t));
      if(bank){await D.tapBtn(b,/^Bank it/,800);}else if(c1.finish){await b.page.click('[data-ct="lesson-finish-again"]');await b.settle(500);if((await screen(b)).btns.some(x=>x.a==='Hints'))await D.tapBtn(b,/^Hints$/,300);}
      const a0=await screen(b);const hb0=await rawBoard(b);R.steps.replayStart={via:bank?'Bank it':'Practice again',prompt:a0.prompt,note:a0.bubble?a0.bubble.txt:a0.note,hintPainted:hb0.hint};say('replay start via',R.steps.replayStart.via,'->',JSON.stringify(R.steps.replayStart));
      let gg=E.fromFEN(op.fen);const rows2=[];let mated2=false,diverged=false;
      for(let i=0;i<run1.length;i++){const m=bySan(gg,run1[i].w);if(!m){rows2.push({i,err:run1[i].w+' not legal'});diverged=true;break;}
        const p=await play(b,gg,m,decode);rows2.push({n:i+1,white:p.san,kept:p.kept,reply:p.reply,replyInRun1:run1[i].b,sameReply:p.reply===run1[i].b,note:p.note});
        say('  replay move',i+1,p.san,p.kept?'kept':'REFUSED','| reply',p.reply,'(run 1:',run1[i].b+')');
        if(!p.kept){diverged=true;break;}gg=p.g;if(/ is checkmate!/.test(p.note)||p.over==='checkmate'){mated2=true;break;}if(p.reply!==run1[i].b){diverged=true;break;}}
      R.steps.replay={rows:rows2,mated:mated2,diverged};await b.settle(900);
      const c2=await screen(b);R.steps.complete2raw=compact(c2);await b.shot('ls11-'+slug+'-6-mate-hints-off');
      say('MATE with hints off:',mated2,'diverged:',diverged,'| note =',JSON.stringify(c2.bubble?c2.bubble.txt:c2.note),'| celebrate =',JSON.stringify(c2.celebrate),'| days =',JSON.stringify(c2.learnprog&&c2.learnprog[op.name]));
      if(c2.celebrate){await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="celebrate"]');if(c)c.click();});await b.settle(600);}
      await b.page.waitForFunction(()=>!document.querySelector('[data-ct="celebrate"]'),null,{timeout:6000}).catch(()=>{});
      const c3=await screen(b);R.steps.complete2=compact(c3);await b.shot('ls11-'+slug+'-7-mate-card');
      say('  after the celebration closes: finish =',JSON.stringify(c3.finish&&{r:c3.finish.r,txt:c3.finish.txt,btns:c3.finish.btns.map(x=>(x.a||x.t)+' '+Math.round(x.r.w)+'x'+Math.round(x.r.h))}),'| board',JSON.stringify((await rawBoard(b)).rect),'| buttons =',JSON.stringify(c3.btns.map(x=>x.a||x.t)));
      if(c3.finish&&c3.finish.btns.some(x=>x.ct==='lesson-finish-next')){await b.page.click('[data-ct="lesson-finish-next"]');await b.settle(900);const nx=await screen(b);R.steps.next={name:nx.name,count:nx.count,intro:nx.intro};await b.shot('ls11-'+slug+'-8-next-lesson');say('Next lesson ->',JSON.stringify(nx.name),'|',JSON.stringify(nx.count));}
    }
  }catch(e){R.error=String(e&&e.stack||e).split('\n').slice(0,4).join(' | ');say('PROBE ERROR',R.error);try{await b.shot('ls11-'+slug+'-error');}catch(_){}}
  R.errs=(b.errs||[]).length;rec(R);await b.close();
}
if(process.env.LS11_DRY){for(const k of Object.keys(SPECS)){const sp=SPECS[k];const op=lessons.find(o=>o.name===sp.name);if(!op){console.log(k,'NO LESSON',sp.name);continue;}let g=E.fromFEN(op.fen);const off=bySan(g,sp.off);let ok=true,bad=null;for(const s2 of op.line){const m=bySan(g,s2);if(!m){ok=false;bad=s2;break;}g=E.makeMove(g,m);}
  console.log(k,op.name,'| fen',op.fen,'| plies',op.line.length,'| book legal',ok,bad||'','| end',E.getStatus(g),'| off',sp.off,off?('legal '+sqs(off).join('-')):'NOT LEGAL','| defender',op.defender||'-','| stages',(op.stages||[]).length);}
  console.log('engine-extract source md5',E.SOURCE_MD5);process.exit(0);}
// the Preview gallery's cards, read off the open gallery (developer tools on, as the gallery is a developer screen)
async function gallery(){const b=await L.launch({geo:GEO,name:'ls11-gallery-'+GEO});await b.open();await b.home();const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.page.waitForTimeout(500);
  {const more=await b.page.evaluate(()=>{const m=document.querySelector('[data-ct="gal-more"]');if(m&&m.getAttribute('aria-expanded')==='false'){m.click();return true;}return !!m;});await b.page.waitForTimeout(300);say('GALLERY: the more control was '+(more?'found and opened':'not found'));}
  const g=await b.page.evaluate(()=>{const p=document.querySelector('[data-ct="gallery-panel"]');if(!p)return null;const T=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim();const by={};for(const e of p.querySelectorAll('[data-ct]')){const k=e.getAttribute('data-ct');by[k]=(by[k]||0)+1;}
    const cards=[...p.querySelectorAll('button')].map(x=>({ct:x.getAttribute('data-ct')||'',t:T(x).slice(0,160)}));return {text:T(p),by,cards};});
  const RE=/two bishops|bishops mate|free defender|defender|stage lesson|box method|king (&|and) rook/i;
  const hits=g?g.cards.filter(c=>RE.test(c.t)):[];const inText=g?RE.test(g.text):null;
  say('GALLERY at',GEO+':',g?(g.cards.length+' buttons in the open gallery; by data-ct '+JSON.stringify(g.by)):'NO GALLERY PANEL','| cards naming Two Bishops / defender / stage / Box Method / King & Rook:',JSON.stringify(hits),'| those words anywhere in the gallery text:',inText);
  if(g)say('GALLERY card titles:',JSON.stringify(g.cards.filter(c=>/card/.test(c.ct)).map(c=>c.t.slice(0,70))));
  rec({key:'gal',geo:GEO,bundleMd5:b.bundleMd5,gallery:g&&{by:g.by,cards:g.cards},hits,inText});await b.close();}
(async()=>{fs.mkdirSync(path.dirname(OUT),{recursive:true});
  for(const item of (process.argv[2]||'2b').split(',')){const [k,geo]=item.split('@');GEO=geo||GEOS[0];
    if(k==='gal'){try{await gallery();}catch(e){say('GALLERY ERROR',String(e&&e.stack||e).split('\n').slice(0,3).join(' | '));}continue;}
    if(!SPECS[k]){say('unknown key',k);continue;}await one(k);}
  say('PROBE DONE');L.done('ls11 probe');})();
