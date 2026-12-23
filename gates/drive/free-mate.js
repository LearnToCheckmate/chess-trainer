// gates/drive/free-mate.js - drives a MATE LESSON WHOSE KING PICKS ITS OWN REPLIES (lessons.js defender:'exact') and says, for every move, what
// the gates' exact table says about it. For gates 458 to 461 [#557 batch 18, LS17, jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23] and
// 503 [LS24, Two Bishops Mate]; the checks the five share are in gates/drive/exact-mate.js. Gate 84 plays its runs at three sizes with it.
//
//   const M=require('../drive/free-mate');
//   const S=M.lesson('Two-Rook Checkmate');              // the lesson (CT_LESSONS or lessons.js), found by name
//   M.book(S,H)  M.fails(S)                              // node only: the demo and the failure lines
//   const P=await M.practice(b,S);                       // Discover -> Endgames -> the lesson -> demo to its end -> Now I'll try it
//   const r=await P.play('Ra5+');                        // tap a white move and read what the app did with it (see play() below)
//   await P.offTheBook({first:'Ra5+'})  await P.refusals()  await P.byHints()  await P.fifty()     // whole runs, each to the mate
//
// NOTHING HERE ASSERTS. Each function returns what it read; the gate says what is right. NO ENGINE IS ASKED: the white moves are picked with
// gates/lone-king-table.js, which knows the exact number of moves to mate in every position (the mate that keeps every piece: T.keep), so a gate built on
// this measures the app's refusals, hints and king against the truth and not against a second engine. The king's reply is read from the note the player reads
// AND from the pieces on the board, and the two must agree (boardOk).
//
// cost: how many moves a white move loses against the quickest mate (0 = a quickest move). A king's reply is `longest` when no other holds out longer.
'use strict';
const fs=require('fs'),path=require('path');
const D=require('./lesson');
const E=require('../engine-extract.js');
const T=require('../lone-king-table');
const ROOT=path.join(__dirname,'..','..');
const SRC=process.env.CT_SRC||path.join(ROOT,'chess.jsx');
const sanOf=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));
const bySan=(g,san)=>E.getLegal(g).find(m=>E.cleanSAN(sanOf(g,m))===E.cleanSAN(san))||null;
const sq=(r,c)=>E.FILES[c]+(8-r);
const sqs=(m)=>[sq(m.fr,m.fc),sq(m.tr,m.tc)];
const mapOf=(g)=>{const o={};for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=g.board[r][c];if(p)o[sq(r,c)]=p.c+p.t;}return o;};
const same=(a,b)=>{const ka=Object.keys(a||{}),kb=Object.keys(b||{});return ka.length===kb.length&&ka.every(k=>a[k]===b[k]);};
const place=(g)=>E.toFEN(g).split(' ')[0];
// the exact table: whole moves to the mate that keeps every piece, before a white move and after it; null = there is none any more (stalemate, a piece the king takes or can win)
const mateIn=(g)=>T.keepMoves(g.board,'w');
const costOf=(g,ng)=>{if(E.getStatus(ng)==='checkmate')return 0;const p=T.keep(ng.board,'b');return p==null?null:p/2+1-mateIn(g);};
const kingSq=(board)=>{for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(board[r][c]&&board[r][c].c==='b'&&board[r][c].t==='k')return [r,c];return null;};
// THE GATE'S OWN READING OF WHAT THE KING CAN DO NEXT, from its legal moves: a white piece it can take, or no move at all
const kingCanTake=(ng)=>{const m=E.getLegal(ng).find(x=>ng.board[x.tr][x.tc]);return m?{sq:sq(m.tr,m.tc),t:ng.board[m.tr][m.tc].t}:null;};
const stale=(ng)=>E.getStatus(ng)==='stalemate';
// A REFUSAL AS THE PLAYER READS IT: the move is not kept, the pieces stand where they stood, and the note is this reason, whole, and then the app's "Try again" in one of its
// three forms (which one depends on how many tries the position has seen: LS15, gate 457 holds that)
const refusedFor=(r,why)=>!!r&&!r.kept&&r.boardOk===true&&r.note.indexOf(why)===0&&/^ Try again(?:\.| with the lit piece\.|: the move is lit\.)/.test(r.note.slice(why.length));
// THE GATE'S OWN BOX: every square the king can walk to, over squares White does not cover, with the king lifted off the board (as gate 156's)
function ownBox(board){const b=board.map(r=>r.slice());const k=kingSq(board);if(!k)return [];b[k[0]][k[1]]=null;const ok=(r,c)=>!b[r][c]&&!E.isAttacked(b,r,c,'w');
  const seen={},res=[],st=[k];seen[k[0]*8+k[1]]=1;if(ok(k[0],k[1]))res.push(k);
  while(st.length){const [r,c]=st.pop();for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const nr=r+dr,nc=c+dc;if(nr<0||nr>7||nc<0||nc>7||seen[nr*8+nc])continue;seen[nr*8+nc]=1;if(ok(nr,nc)){res.push([nr,nc]);st.push([nr,nc]);}}}
  return res;}
const onEdge=(bx)=>bx.length>0&&bx.every(([r,c])=>r===0||r===7||c===0||c===7);
const inCorner=(bx)=>onEdge(bx)&&[[0,0],[0,7],[7,0],[7,7]].some(([cr,cc])=>bx.every(([r,c])=>Math.abs(r-cr)<=2&&Math.abs(c-cc)<=2));

// ── the lesson and the app's own helpers ─────────────────────────────────────────────────────────────────────────────────────────────────
const library=()=>{const ctx={};new Function('window',fs.readFileSync(process.env.CT_LESSONS||path.join(ROOT,'lessons.js'),'utf8'))(ctx);const C=ctx.CTLESSONS||{};return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);};
const lesson=(name)=>library().find(o=>o&&o.name===name)||{name,missing:true,line:[],notes:[],stages:[],fails:[]};
// top-level functions of chess.jsx by name, run on the app's own move code; {missing:[...]} when one is not there
function helpers(want){const src=fs.readFileSync(SRC,'utf8').split('\n');const out={},starts=[];for(let i=0;i<src.length;i++)if(/^(async\s+function|function\*?|const|let|var)\s/.test(src[i]))starts.push(i);
  for(let s=0;s<starts.length;s++){const m=/^(?:function\*?|const)\s+([A-Za-z_$][\w$]*)/.exec(src[starts[s]]);if(m&&want.includes(m[1])&&!out[m[1]])out[m[1]]=src.slice(starts[s],s+1<starts.length?starts[s+1]:src.length).join('\n');}
  const miss=want.filter(n=>!out[n]);if(miss.length)return {missing:miss};
  return new Function('opp','isAttacked','isInCheck','FILES','getStatus','getLegal','findKing','makeMove','applyMove',want.map(n=>out[n]).join('\n')+'\nreturn {'+want.join(',')+'};')(E.opp,E.isAttacked,E.isInCheck,E.FILES,E.getStatus,E.getLegal,E.findKing,E.makeMove,E.applyMove);}
const app=(more)=>helpers(['PNAME','freeHangs','freeSyncVerdict','freeNeeds','freeFiftySay','mateTable','mateKey','matePlies','mateAnswer','mateHint','mateGoneSay','stageBox','stageRim','stageEdge','stageCorner','stageDone','stageNext'].concat(more||[]));

// ── node only ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the demo line, white move by white move: what each costs, whether the king's scripted answer is a longest defence and how many moves it gives away when it is not, where the app's stage
// counter closes stage 1 and where this file's own flood first finds the king shut in (edge or corner, whichever the stage asks for)
function book(S,H){let g=E.fromFEN(S.fen),K=0,closed=null,own=null,ok=true,bad=null;const rows=[];const shut=((S.stages||[])[0]||{}).done==='corner'?inCorner:onEdge;
  for(let i=0;i<S.line.length;i++){const m=bySan(g,S.line[i]);if(!m){ok=false;bad='ply '+(i+1)+' '+S.line[i]+' is not legal in '+place(g);break;}const ng=E.makeMove(g,m);
    if(i%2===0){const r={ply:i+1,san:S.line[i],cost:costOf(g,ng),take:kingCanTake(ng),status:E.getStatus(ng)};rows.push(r);
      if(r.status!=='checkmate'){if(H&&!H.missing&&(S.stages||[]).length){const K2=H.stageNext(S.stages,K,ng);if(K2!==K&&closed==null)closed=i+1;K=K2;}if(own==null&&shut(ownBox(ng.board)))own=i+1;}}
    else{const all=E.getLegal(g).map(x=>T.keep(E.makeMove(g,x).board,'w')).map(x=>x==null?999:x);const mine=T.keep(ng.board,'w');const top=Math.max(...all);Object.assign(rows[rows.length-1],{reply:S.line[i],longest:(mine==null?999:mine)===top,gave:mine==null||top===999?0:(top-mine)/2});}
    g=ng;}
  return {ok,bad,rows,end:E.getStatus(g),closed,own,moves:rows.length,start:mateIn(E.fromFEN(S.fen))};}
// every failure line: legal from the lesson's own position, and what is on the board when it stops
function fails(S){return (S.fails||[]).map(f=>{let g=E.fromFEN(S.fen),ok=!!(f&&f.name&&f.why&&Array.isArray(f.line)&&Array.isArray(f.notes)&&f.line.length===f.notes.length),bad=null;const marks=[];
  for(let i=0;ok&&i<f.line.length;i++){const m=bySan(g,f.line[i]);if(!m){ok=false;bad='ply '+(i+1)+' '+f.line[i];break;}const ng=E.makeMove(g,m);if(i%2===0)marks.push({ply:i+1,san:f.line[i],cost:costOf(g,ng),take:kingCanTake(ng),status:E.getStatus(ng)});g=ng;}
  const lone=g.board.flat().filter(Boolean).map(p=>p.c+p.t).sort().join(',');return {name:f&&f.name,ok,bad,marks,status:ok?E.getStatus(g):null,turn:g.turn,left:lone,fen:place(g),mate:ok&&!/mate$/.test(E.getStatus(g))?(g.turn==='w'?T.moves(g.board,'w'):T.moves(g.board,'b')):null};});}
let seed=1;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};

// ── white's choices, by the exact table ──────────────────────────────────────────────────────────────────────────────────────────────────
const whites=(g)=>E.getLegal(g).map(m=>{const ng=E.makeMove(g,m),st=E.getStatus(ng);return {m,ng,san:sanOf(g,m),st,cost:st==='stalemate'?null:costOf(g,ng),take:st==='checkmate'?null:kingCanTake(ng)};});
const quickest=(g,not)=>{const a=whites(g).filter(x=>x.cost===0&&!x.take);return a.find(x=>x.st==='checkmate')||a.find(x=>!not||E.cleanSAN(x.san)!==E.cleanSAN(not))||a[0]||null;};
// a move that keeps the win but is not a quickest one: `cost` moves slower, not the book's, nothing left to take; null when there is none
const slower=(g,cost,not)=>{const a=whites(g).filter(x=>x.cost===cost&&!x.take&&x.st!=='checkmate'&&(!not||E.cleanSAN(x.san)!==E.cleanSAN(not)));return a.length?a[Math.floor(rnd()*a.length)]:null;};
// a move that makes the mate at least three moves longer (cost 4 or more) and leaves nothing to take: the ones Two Bishops Mate's engine test refused until LS24. Two rooks have none in any position five or
// more moves from mate, and in only some of the nearer ones, so toFar looks one move ahead: a move at most one slower than the quickest after which, whichever of its longest defences the king
// chooses, the next position has one. null when there is no such move
const farMove=(g)=>whites(g).filter(y=>y.cost!=null&&y.cost>=4&&!y.take&&y.st!=='checkmate').sort((p,q)=>p.cost-q.cost)[0]||null;
const longestReplies=(ng)=>{const r=E.getLegal(ng).map(m=>{const g2=E.makeMove(ng,m),p=T.keep(g2.board,'w');return {g2,p:p==null?999:p};});const top=Math.max(...r.map(x=>x.p));return r.filter(x=>x.p===top).map(x=>x.g2);};
const toFar=(g)=>whites(g).filter(x=>x.cost!=null&&x.cost<=1&&!x.take&&x.st!=='checkmate').sort((p,q)=>p.cost-q.cost).find(x=>{const r=longestReplies(x.ng);return r.length>0&&r.every(g2=>!!farMove(g2));})||null;
// THE MOVES OF A RUN OFF THE BOOK, one at a time: st = {slow, far} is what is still wanted, bk the demo's move here (never chosen while another will do). While the much slower move has
// not been met and the mate is three moves away or nearer, the run plays moves one slower than the quickest, eight more at most: the mate stays as near and the next position may have one
function offBookMove(g,st,bk){const f=st.far?farMove(g):null;if(f){st.far=false;return f;}const t=st.far?toFar(g):null;if(t){if(t.cost&&st.slow)st.slow--;return t;}
  if(st.more==null)st.more=8;const s=st.slow>0||(st.far&&st.more>0&&mateIn(g)<=3)?slower(g,1,bk):null;if(s){if(st.slow>0)st.slow--;else st.more--;return s;}return quickest(g,bk);}
// steer the king into a stalemate chance: of the safe moves at most three slower than the quickest mate (the app's own slack), the one that brings a forced
// stalemate nearest, whatever the king answers (the exact stalemate table), and not one that can lead back to a position in `seen` while another will do
function towardStalemate(g,seen){let best=null,bv=null;for(const x of whites(g)){if(x.cost==null||x.cost>3||x.take||x.st==='checkmate')continue;const p=T.toStalemate(x.ng.board,'b');if(p==null)continue;
    const again=seen&&E.getLegal(x.ng).some(m=>seen.has(place(E.makeMove(x.ng,m))));const v=p*100+x.cost+(again?5000:0);if(bv==null||v<bv){bv=v;best=x;}}return best;}

// THE WHOLE RUNS, by the moves they choose: P has {S,g,ply,off,rows,play(move)} and may have king(position, the demo's answer or null); end(o) closes a run. The page's P is made by practice()
// below; a P whose play() answers from the table in node plays the same runs without a page
function runs(P,end){
  // A RUN OFF THE BOOK, NO HINTS: the named first move, then moves that keep the win but are neither the book's nor a quickest one (one slower, `slow` of them) and, with o.far, one
  // move that makes the mate at least three moves longer (offBookMove looks for a position that has one), then a quickest mate. Every move is one the exact table says still wins, so
  // every one should be kept.
  P.offTheBook=async(o={})=>{seed=o.seed||17;const st={slow:o.slow==null?2:o.slow,far:!!o.far};for(let n=0;n<(o.max||30);n++){const x=n===0&&o.first?o.first:(offBookMove(P.g,st,P.S.line[P.ply])||{}).m;
      const r=await P.play(x||'(no move)');if(!r.kept||r.mate||!r.replyLegal)break;}return end();};
  // what the king can answer after the move `san`: the app's own choice when a gate gives it (P.king(position, the demo's answer or null), the app's function run in node: to steer by, never
  // to judge by), else every longest defence
  const answers=(ng,san)=>{const own=!P.off&&E.cleanSAN(P.S.line[P.ply]||'')===E.cleanSAN(san)?bySan(ng,P.S.line[P.ply+1]||''):null,m=P.king&&P.king(ng,own);return m?[E.makeMove(ng,m)]:longestReplies(ng);};
  // THE REFUSALS, met in play and not set up: play on and, the first time each is on the board, tap a move of each kind asked for; then mate it. The kinds:
  //   {hang:'n'} leaves that piece (null: any) for the king to take - one the king has walked up to, when there is such a piece   {stale:1} stalemate
  //   {gone:1} leaves nothing to take and is not stalemate, and still throws the win away (the king attacks two pieces next)        {far:4} makes the mate that many moves longer, or more
  // o.pieces is short for hang kinds plus stalemate; o.kinds names them all. o.hang: play this move, by name, for the first one. While a kind is still to be met the next move is
  // chosen so that it can be (the exact stalemate table, or a look one move ahead); each refused move leaves the board where it was, so the next kind is looked for there too
  P.refusals=async(o={})=>{seed=o.seed||23;const seen=new Set();const want=(o.kinds||(o.pieces||[null]).map(t=>({hang:t})).concat([{stale:1}])).map(k=>({k,got:null}));
      const at=(g,x)=>g.board[8-(+x.take.sq[1])][x.take.sq.charCodeAt(0)-97],isHang=(k)=>'hang' in k;
      const find=(k,g,w,n)=>{if(isHang(k)){const c=w.filter(x=>x.take&&(!k.hang||x.take.t===k.hang));return (o.hang&&c.find(y=>E.cleanSAN(y.san)===E.cleanSAN(o.hang)))||c.find(y=>at(g,y)&&at(g,y).t===y.take.t&&at(g,y).c==='w')||(n>=(o.patience==null?6:o.patience)?c[0]:null);}
        if(k.stale)return w.find(x=>x.st==='stalemate')||null;const calm=w.filter(x=>!x.take&&x.st!=='stalemate'&&x.st!=='checkmate');if(k.gone)return calm.find(x=>x.cost==null)||null;return calm.filter(x=>x.cost!=null&&x.cost>=k.far).sort((p,q)=>p.cost-q.cost)[0]||null;};
      for(let n=0;n<(o.max||40);n++){seen.add(place(P.g));const w=whites(P.g);let through=false;
      for(const h of want){if(h.got)continue;const x=find(h.k,P.g,w,n);if(x){const r=await P.play(x.m);h.got={san:x.san,take:x.take,cost:x.cost,before:mateIn(P.g),r};if(r.kept){through=true;break;}}}
      if(through)break;const left=want.filter(h=>!h.got).map(h=>h.k);let x=null;
      if(left.some(k=>k.gone||k.far)){const safe=w.filter(y=>y.cost!=null&&!y.take&&y.st!=='checkmate').sort((p,q)=>p.cost-q.cost);   // the rarest kind first: the quickest move after which the king's answer leaves one to be played
        for(const y of safe){const next=answers(y.ng,y.san);if(next.length&&next.every(g2=>!seen.has(place(g2))&&left.some(k=>(k.gone||k.far)&&find(k,g2,whites(g2),99)))){x=y;break;}}}
      if(!x&&left.length&&!P.off&&o.follow!==false&&left.some(isHang)){const bm=bySan(P.g,P.S.line[P.ply]);if(bm)x={m:bm};}
      if(!x&&left.some(k=>k.stale))x=towardStalemate(P.g,seen);if(!x)x=quickest(P.g);if(!x)break;
      const r=await P.play(x.m);if(!r.kept||r.mate||!r.replyLegal)break;}
      const get=(f)=>{const h=want.find(z=>f(z.k));return h&&h.got;};return end({hang:get(isHang)||null,hangs:want.filter(z=>isHang(z.k)).map(z=>z.got),stale:get(k=>k.stale)||null,gone:get(k=>k.gone)||null,far:get(k=>k.far)||null});};
  // THE 50-MOVE ROAD: safe moves that get nowhere (the mate no nearer than `cap` moves, no position twice while another move will do), until the mate that is left can no
  // longer come within 50 moves; the first move that crosses that line is tapped, and then a quickest one. {over:{n,san,M (exact moves to mate after it),left,r},next}
  P.fifty=async(o={})=>{seed=o.seed||29;const cap=o.cap||10,seen=new Set([place(P.g)]);let over=null,next=null;for(let n=1;n<=50;n++){const K=mateIn(P.g),left=50-n;const w=whites(P.g).filter(x=>x.cost!=null&&x.cost<=2&&!x.take&&x.st!=='checkmate').map(x=>Object.assign(x,{M:K-1+x.cost}));
      const x=w.filter(y=>y.M>left).sort((p,q)=>p.M-q.M)[0];if(x){const r=await P.play(x.m);over={n,san:x.san,M:x.M,left,r};if(!r.kept){const q=quickest(P.g);next=q&&await P.play(q.m);}break;}
      const c=w.filter(y=>y.M<=cap);const top=Math.max(...(c.length?c:w).map(y=>y.M));let pool=(c.length?c:w).filter(y=>y.M===top);const fresh=pool.filter(y=>!E.getLegal(y.ng).some(m=>seen.has(place(E.makeMove(y.ng,m)))));if(fresh.length)pool=fresh;
      if(!pool.length)break;const r=await P.play(pool[Math.floor(rnd()*pool.length)].m);if(!r.kept||!r.replyLegal)break;seen.add(place(P.g));}return end({over,next});};
  // ROUND IN A CIRCLE: after o.first, two safe moves that bring the position back whatever the table's king does about it (P.king, the app's own king, is needed to foresee it), played twice; a
  // quickest move goes in between while there is no such pair. {circle:[san,san], at: the rows played before it}. A position that comes up a third time ends the run
  P.circle=async(o={})=>{seed=o.seed||31;if(o.first){const r=await P.play(o.first);if(!r.kept)return end({circle:null});}const safe=(g)=>whites(g).filter(x=>x.cost!=null&&!x.take&&x.st!=='checkmate').sort((p,q)=>p.cost-q.cost),next=(x)=>{const m=P.king&&P.king(x.ng,null);return m?E.makeMove(x.ng,m):null;};
    for(let n=0;n<6;n++){const home=place(P.g);let two=null;for(const a of safe(P.g)){const g1=next(a);if(!g1)continue;const b=safe(g1).find(y=>{const g2=next(y);return !!g2&&place(g2)===home;});if(b){two=[a.san,b.san];break;}}
      if(two){const at=P.rows.length;for(let i=0;i<4;i++){const r=await P.play(two[i%2]);if(!r.kept)break;}return end({circle:two,at});}
      const q=quickest(P.g);if(!q)break;const r=await P.play(q.m);if(!r.kept||r.mate)break;}
    return end({circle:null});};
  return P;}

// ── the page ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const raw=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const kids=[...g.children].slice(0,64);const bl=kids[56]?(kids[56].innerText||''):'',br=kids[63]?(kids[63].innerText||''):'';
  const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const nm=(i)=>{const c=i%8,rw=Math.floor(i/8);return String.fromCharCode(97+(flip?7-c:c))+((flip?rw:7-rw)+1);};
  const h=(s)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36);};
  const pieces={},hint=[];kids.forEach((k,i)=>{const im=k.querySelector('img');if(im)pieces[nm(i)]=h(im.getAttribute('src')||'');if([...k.children].some(d=>d.style&&d.style.background==='rgba(255, 200, 30, 0.75)'))hint.push(nm(i));});
  const r=g.getBoundingClientRect();return {pieces,hint:hint.sort(),rect:{x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1)}};});
// the board once it stands still: two readings 160 ms apart agree
async function still(b){let a=await raw(b);for(let i=0;i<20;i++){await b.page.waitForTimeout(160);const c=await raw(b);if(a&&c&&JSON.stringify(a)===JSON.stringify(c))return c;a=c;}return a;}
const note=async(b)=>(await D.noteText(b))||'';
const days=(b,name)=>b.page.evaluate((n)=>{try{const c=JSON.parse(localStorage.getItem('ct_learnprog')||'{}')[n];return c&&Array.isArray(c.days)?c.days.length:0;}catch(e){return -1;}},name);
async function practice(b,S,o={}){   // o.demo false: straight from the paused demo to practice, without stepping it to its end
  await D.openLesson(b,'Endgames',new RegExp('^'+S.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$'));await D.startDemoPaused(b);const demo=await still(b);if(o.demo!==false)await D.toEnd(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,60);
  // the app works the lesson's table out here: what the note says until the board is his, and for how long (null: nothing was said)
  const t0=Date.now();let wait=null;for(let i=0;i<800;i++){const n=await note(b);if(/getting ready/.test(n)){wait=wait||{said:n,ms:0};wait.ms=Date.now()-t0;}else if(wait||i>8)break;await b.page.waitForTimeout(40);}await b.page.waitForTimeout(300);
  const first=await still(b);const g0=E.fromFEN(S.fen),want=mapOf(g0),name={};for(const s of Object.keys(want))if(first&&first.pieces[s])name[first.pieces[s]]=want[s];
  const decode=(x)=>{const o={};for(const s of Object.keys((x&&x.pieces)||{}))o[s]=name[x.pieces[s]]||'?';return o;};
  const P={S,b,g:g0,rows:[],off:false,started:same(decode(first),want),demoRect:demo&&demo.rect,rect:first&&first.rect,wait,opening:await note(b),strip:await b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-progress"]')),decode};
  // PLAY ONE WHITE MOVE by tapping, and read what the app did: {san, cost (exact), note, ms, kept, reply (SAN in the note), replyLegal, longest,
  // boardOk (the pieces on the board are the gate's own position after move and reply, or the position before it when refused), rest (the note
  // after the king's answer), onBook (move and reply, and everything before them, are the demo's), mate}
  // P.onRow, when a gate sets it, is called with every row as it is read (a gate takes its pictures there)
  P.play=async(x)=>{const r=await one(x);if(P.onRow)await P.onRow(r,P);return r;};
  const one=async(x)=>{const m=typeof x==='string'?bySan(P.g,x):x;if(!m)return {san:String(x),illegal:true,kept:false,note:'(not legal here: '+x+')'};
    const g=P.g,ng=E.makeMove(g,m),san=sanOf(g,m),r={n:P.rows.length+1,san,fen:place(g),cost:stale(ng)?null:costOf(g,ng)};const [f,t]=sqs(m);const before=await still(b);const t0=Date.now();await b.move(f,t,60);
    let n='';for(let i=0;i<600;i++){n=await note(b);if(!/thinking|is moving/.test(n)&&n.indexOf(E.cleanSAN(san))>=0)break;await b.page.waitForTimeout(60);}r.ms=Date.now()-t0;r.note=n;   // up to about 36 s, for a busy machine; the answer itself takes about half a second
    r.mate=/ is checkmate!/.test(n);r.kept=/^(✓|🎉) /.test(n);
    if(!r.kept){const now=await still(b);r.boardOk=JSON.stringify(now.pieces)===JSON.stringify(before.pieces);r.refused=true;P.rows.push(r);return r;}
    const book=E.cleanSAN(P.S.line[P.ply]||'')===E.cleanSAN(san);
    if(r.mate){P.g=ng;P.ply++;P.off=P.off||!book;r.boardOk=same(P.decode(await still(b)),mapOf(ng));r.onBook=!P.off;P.rows.push(r);return r;}
    const rs=(n.match(/the king answers (\S+?)\./)||[])[1],rm=rs&&bySan(ng,rs);r.reply=rs||null;r.replyLegal=!!rm;if(!rm){r.boardOk=false;P.rows.push(r);return r;}
    const g2=E.makeMove(ng,rm);const all=E.getLegal(ng).map(y=>T.keep(E.makeMove(ng,y).board,'w')).map(y=>y==null?999:y),mine=T.keep(g2.board,'w');r.longest=(mine==null?999:mine)===Math.max(...all);
    P.off=P.off||!book||E.cleanSAN(P.S.line[P.ply+1]||'')!==E.cleanSAN(rs);r.onBook=!P.off;r.mateNow=mine==null?null:(mine+1)/2;r.bookNote=String((P.S.notes||[])[P.ply]||'');r.rest=n.slice(n.indexOf('the king answers '+rs+'.')+('the king answers '+rs+'.').length).replace(/\s*· move \d+\s*$/,'').trim();
    r.shut={edge:onEdge(ownBox(ng.board)),corner:inCorner(ownBox(ng.board))};r.count=+((n.match(/· move (\d+)\s*$/)||[])[1]||0);
    P.g=g2;P.ply+=2;r.boardOk=same(P.decode(await still(b)),mapOf(g2));P.rows.push(r);return r;};
  P.ply=0;
  const end=async(o)=>{const l=P.rows[P.rows.length-1]||{};return Object.assign({rows:P.rows,mated:!!l.mate&&E.getStatus(P.g)==='checkmate',last:l.note||'',days:await days(b,S.name),ms:P.rows.map(r=>r.ms)},o);};
  runs(P,end);
  // A RUN BY THE HINTS ALONE: Hints on, and at every move the painted pair of squares is the move that is played. o.first is played before the hints
  // go on, to take the run off the book first: on the book the hint is the demo's move, off it the app's own
  P.byHints=async(o={})=>{if(o.first){const r=await P.play(o.first);if(!r.kept||!r.replyLegal)return end({hints:[]});}await D.tapBtn(b,/^Hints$/,400);const hs=[];for(let n=0;n<(o.max||50);n++){let p=null;for(let i=0;i<25;i++){p=await raw(b);if(p&&p.hint.length===2)break;await b.page.waitForTimeout(120);}
      const pair=(p&&p.hint)||[];const m=E.getLegal(P.g).find(x=>sqs(x).slice().sort().join()===pair.join());hs.push({pair,san:m?sanOf(P.g,m):null});if(!m)break;const r=await P.play(m);if(!r.kept||r.mate||!r.replyLegal)break;}
    await D.tapBtn(b,/^Hints$/,200).catch(()=>{});return end({hints:hs});};
  return P;}
module.exports={lesson,library,app,helpers,book,fails,practice,runs,whites,quickest,slower,farMove,toFar,offBookMove,towardStalemate,mateIn,costOf,ownBox,onEdge,inCorner,kingCanTake,stale,refusedFor,sanOf,bySan,sqs,mapOf,place,raw,still,note,days,E,T,D,SRC,ROOT,reseed:(n)=>{seed=n;},rnd};
