'use strict';
// GEOMETRY [batch 17 B4, QA9]: his phone (kunal761) and the narrowest and shortest named screen (se, 320x568), where a sentence with a second move in it is longest against its box.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in node, every slip (Inaccuracy, Mistake, Blunder, Miss) of the audit's four games as the app reviews them (gates/drive/audit-games.js) and of his 40 recorded games with
//   their recorded engine facts (gates/fixtures/kunal); on screen, the audit's g3-club-a opened from its recorded review, 18.Qd5 and 26...Nh6 read on the move's own line.
//   NEVER VISITS: a review graded by the built-in engine (no engine line: the ladder then reads the board alone, gate 307), the mistakes drill's card (gates 51, 52, 403), a slip with
//   no board reason (the fallback, gate 133), Coach's take (gate 444).
// THE ENGINE BRANCH: none is searched; the engine's numbers of both sets are recorded and the source or bundle under test grades and words the review from them.
// gates/regress/443-a-blunder-sentence-names-what-is-lost-first.js - RV51. TC-RV51a..h.
//
// WHY [batch 18, jobs/a-blunder-sentence-names-what-is-lost-first-2026-12-23; Kunal picked it on Wed 23 Dec 2026 from the app audit of 22 Dec, finding A8-05]: 18.Qd5 puts the queen
// where a knight takes it, the score goes from +4.0 to -4.4, and the review read only "White's bishop could take Black's pawn: 18.Bxg5." The same at 3.Qxa5 (the rook takes the
// queen), 6.Qxd7+ (three pieces can), 26...Nh6 (a knight left for nothing) and 11.Qb3 (a queen and a knight walked into a pawn fork). What the better move would have taken stood above
// every reading of the move itself. Now the piece lost is said first, only where it really can be taken for less than it costs and the engine's line takes it, and the better move is the
// second sentence.
//
// NOT THE SAME OBJECT TWICE (CLAUDE.md): the walk judges each sentence with THIS FILE'S OWN reading - its own count of an exchange (swap), its own replay of the recorded engine line -
// and never with seeSq, rtLefts, rtTakenOn, rtLostQ or the ladder's own checks. The audit's moves are pinned to their EXACT sentences.
const L=require('../lib');
const E=require('../engine-extract.js');
const RV=require('../drive/review');
const AG=require('../drive/audit-games');
const T=require('../explain-truth.js');
console.log('443-a-blunder-sentence-names-what-is-lost-first: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines); bundle '+(process.env.CT_APP||'app.js')+' (screen lines)');
const V={p:1,n:3,b:3,r:5,q:9,k:100},NM={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q',king:'k'};
const rc=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];
// ── this gate's own count: what the side to move wins by taking on a square and taking again, each side free to stop (the pieces' worth, the king never given) ─────────────
function swap(g,r,c){const t=g.board[r][c];if(!t)return 0;const caps=E.getLegal(g).filter(m=>m.tr===r&&m.tc===c);if(!caps.length)return 0;
  let m=caps[0];for(const x of caps)if(V[g.board[x.fr][x.fc].t]<V[g.board[m.fr][m.fc].t])m=x;
  return Math.max(0,V[t.t]-swap(E.makeMove(g,m),r,c));}
// the engine line played from g: what the side to move nets by the end of its last capture run inside `max` moves, and the squares its captures land on with the piece still standing there
function played(g,ucis){let cur=g,net=0;const me=g.turn,took=[],left=new Set();const at=[];
  for(let k=0;k<(ucis||[]).length;k++){const m=E.uciToMove(cur,ucis[k]);if(!m)break;const x=cur.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null);
    if(x){net+=(cur.turn===me?1:-1)*V[x.t];if(cur.turn===me&&!left.has(m.tr*8+m.tc))took.push(m.tr*8+m.tc);}if(m.promo)net+=(cur.turn===me?1:-1)*(V[m.promo]-1);
    if(cur.turn!==me)left.add(m.fr*8+m.fc);at.push({k,net,cap:!!x});cur=E.makeMove(cur,m);}
  return {took,at};}
// what a move lost along the line, counted to where the line settles: two quiet moves in a row after the reply and its answer
function lostBy(p,gain){let last=0,net=0;for(const s of p.at){if(s.cap){last=s.k;net=s.net;}else if(s.k-last>=2)break;}return net-gain;}
// ── the audit's slips, each to the letter: what is lost first, then the better move ─────────────────────────────────────────────────────────────────────────────────────────
const PINS=[
  ['TC-RV51a','g3-club-a','18.Qd5','White’s blunder. White’s queen on d5 can be taken by the knight: ...Nxd5. 18.Bxg5 was better: it takes Black’s pawn.',null],
  ['TC-RV51a','g3-club-a','18.Qd5','A blunder. Your queen on d5 can be taken by the knight: ...Nxd5. 18.Bxg5 was better: it takes their pawn.','w'],
  ['TC-RV51a','g3-club-a','18.Qd5','Your opponent’s blunder. Their queen on d5 can be taken by the knight: ...Nxd5. Better for them was 18.Bxg5: it takes your pawn.','b'],
  ['TC-RV51b','g3-club-a','26...Nh6','Black’s mistake. Black’s knight on h6 can be taken for nothing: 27.Bxh6. 26...cxb4 was better: it takes White’s pawn.',null],
  ['TC-RV51b','g4-club-b','11.Qb3','White’s blunder. Black plays ...c4, attacking White’s queen on b3 and knight on d3 at once. 11.Nxc5 was better: it takes Black’s pawn.',null],
  ['TC-RV51b','g7-stalemate','3.Qxa5','White’s blunder. White’s queen takes a pawn but can be taken straight back: ...Rxa5. 3.Bxa6 was better: it takes Black’s rook.',null],
  ['TC-RV51b','g7-stalemate','6.Qxd7+','White’s blunder. White’s queen takes a pawn but can be taken straight back: ...Qxd7. 6.Qxb8 was better: it takes Black’s knight.',null],
];
const LOST=/ (pawn|knight|bishop|rook|queen) (?:on ([a-h][1-8]) can be taken (?:for nothing(?: by the (\w+))?|by the (\w+))|takes a (pawn|knight|bishop|rook|queen) but can be taken straight back)(?:: (?:\d+\.|\.\.\.)?(\S+?)(?: with check)?)?\./;
const COULD=/^[^.]*\. \S+ (?:pawn|knight|bishop|rook|queen|king) could take /;
L.run(async()=>{
  // ── TC-RV51a, b: the audit's moves, each to the letter ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const RVS={};for(const id of AG.ids()){try{RVS[id]=AG.review(E,id);}catch(e){RVS[id]=null;L.note(id+': '+String(e.message||e).slice(0,160));}}
  L.say(AG.ids().length>=4&&Object.values(RVS).every(Boolean),'TC-RV51a PRECONDITION the audit\'s games are read and graded from their recorded reviews: '+Object.keys(RVS).map(k=>k+' '+(RVS[k]?RVS[k].plies.length:'none')).join(', '));
  const at=(id,g,nm0,want,uc)=>{const rv=RVS[g];let l='',lab='',i=-1;try{i=AG.ply(E,rv,nm0);lab=AG.label(E,rv,i);l=AG.line(E,rv,i,uc);}catch(e){l='THREW '+e.message;}
    L.say(i>=0&&l===want,id+' '+g+' '+nm0+' ('+lab+'): "'+l+'"'+(l===want?'':' - expected "'+want+'"'),l);};
  for(const [id,g,nm0,want,uc] of PINS)at(id,g,nm0,want,uc);
  // ── the walk: every slip of the audit's games and of his 40 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const rows=[];const SL=/^(Blunder|Mistake|Inaccuracy|Miss)$/;
  const add=(src,rv,i,label,text)=>{const F=rv.analysis[i].fx;if(!F)return;const pos=rv.positions[i],m=rv.plies[i].move;rows.push({src,nm:AG.name(E,rv,i),label,pos,post:rv.positions[i+1],m,ucis:F.after.line.ucis,best:rv.analysis[i].bestMove,line:text.line||'',more:text.more||'',
    cap:pos.board[m.tr][m.tc]||(m.epCap?{t:'p'}:null),mate:!!F.after.mate||!!F.best.mate});};
  for(const id of Object.keys(RVS)){const rv=RVS[id];if(!rv)continue;for(let i=0;i<rv.plies.length;i++){const lb=AG.label(E,rv,i);if(SL.test(lb))add(id,rv,i,lb,AG.text(E,rv,i,null));}}
  const nAudit=rows.length;
  {const {P,D,F}=T.load(),facts=F.facts;const NG=process.env.CT_G443_GAMES!=null&&process.env.CT_G443_GAMES!==''?+process.env.CT_G443_GAMES:1e9;let g=0;if(NG<1e9)L.note('CT_G443_GAMES='+NG+': the first '+NG+' of his games only - a probe, never the suite');
   const fx=(p)=>facts[T.key(E.toFEN(p))]||null;const nullOf=(p)=>{const o=p.turn,m=o==='w'?'b':'w';if(E.isInCheck(p.board,o))return null;return E.toFEN({...p,turn:m,ep:null});};
   for(const url of Object.keys(D.games)){if(g>=NG)break;const G=D.games[url],R=E.loadSANs(E.parsePGN(P[G.gi])),e=G.entry,N=R.plies.length;if(!R.ok||e.evW.length<N+1)continue;g++;
     const A=[];for(let i=0;i<N;i++)A.push(E.sfGradePly(R.positions[i],R.plies[i].move,e.evW[i],e.evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,false,E.gradeHist(R,e.evW,e.bU,i)));
     const rv={analysis:A,plies:R.plies,positions:R.positions,plyBase:0,summary:{book:0},headers:{}};
     for(let i=0;i<N;i++){const lb=A[i].cls.label;if(!SL.test(lb))continue;const a=fx(R.positions[i]),b=fx(R.positions[i+1]);if(!a||!b)continue;const M=R.positions[i].turn,O=M==='w'?'b':'w';
       const rep=E.uciToMove(R.positions[i+1],b.pv[0]);let thr=null;if(rep){const nf=nullOf(E.makeMove(R.positions[i+1],rep));thr=nf?facts[T.key(nf)]||null:null;}
       const S=E.factSheet(R.positions[i],R.plies[i].move,{pre:{pv:a.pv,cpW:T.cpW(a,M)},post:{pv:b.pv,cpW:T.cpW(b,O)},rep:rep?E.fxU(rep):null,thr:thr?{pv:thr.pv,cpW:T.cpW(thr,O)}:null});if(!S)continue;A[i].fx=S;
       const nx=A[i+1]?Object.assign({},A[i+1],{bestMove:rep}):(rep?{bestMove:rep}:null);   // the reply the line starts with is the reply the sentence names, as in the app, where both come from one search
       const t=E.reviewText(A[i],{pos:R.positions[i],ply:R.plies[i],prev:AG.prevOf(E,rv,i),next:nx,nextPly:R.plies[i+1],nextPos:R.positions[i+1],moveNo:E.revNo(rv,i),label:lb,userColor:null,maxw:150})||{};
       add(url.split('/').pop(),rv,i,lb,t);}}
   L.say(rows.length-nAudit>(NG<1e9?0:400)&&nAudit>20,'TC-RV51d DENOMINATOR '+nAudit+' slips of the audit\'s games and '+(rows.length-nAudit)+' of '+g+' of his games, each with its recorded engine line',{audit:nAudit,his:rows.length-nAudit});}
  // c. a piece named lost can be taken as the sentence says, at a profit counted here, and the recorded line takes it where it stands
  const says=[],bad=[];
  for(const r of rows){const q=LOST.exec(r.line);if(!q)continue;says.push(r);const why=[];const sq=q[2]?rc(q[2]):[r.m.tr,r.m.tc],p=r.post.board[sq[0]][sq[1]],M=r.pos.turn;
    if(!p||p.c!==M||p.t!==NM[q[1]])why.push('no '+q[1]+' of the mover there');
    else{const caps=E.getLegal(r.post).filter(m=>m.tr===sq[0]&&m.tc===sq[1]),by=q[3]||q[4];const gain=swap(r.post,sq[0],sq[1])-(q[5]?V[NM[q[5]]]:0);
      if(!caps.length)why.push('nothing can take it');if(by&&!caps.some(m=>r.post.board[m.fr][m.fc].t===NM[by]))why.push('no '+by+' can take it');
      if(q[5]&&(!r.cap||r.cap.t!==NM[q[5]]))why.push('the move took no '+q[5]);
      if(gain<1)why.push('taking it nets '+gain);if(/for nothing/.test(q[0])&&!caps.some(m=>!E.getLegal(E.makeMove(r.post,m)).some(z=>z.tr===sq[0]&&z.tc===sq[1])))why.push('every take is answered');
      if(q[6]&&!caps.some(m=>E.toSAN(r.post,m,E.applyMove(r.post.board,m)).replace(/[+#]$/,'')===q[6]))why.push(q[6]+' is not one of the takes');
      if(played(r.post,r.ucis).took.indexOf(sq[0]*8+sq[1])<0)why.push('the engine line does not take it');}
    if(why.length)bad.push({g:r.src,ply:r.nm,line:r.line,why});}
  L.say(says.length>20&&bad.length===0,'TC-RV51d every sentence that names a piece lost is true: it can be taken as said, at a profit by this gate\'s own count, and the engine\'s line takes it ('+bad.length+' of '+says.length+' are not)',bad.slice(0,6));
  // d. and it is said first wherever the engine's first reply takes a piece for less than it costs (a Mistake, a Blunder or a Miss with no mate in the engine's lines)
  const miss=[],due=[];
  for(const r of rows){if(r.mate||r.label==='Inaccuracy')continue;const m=E.uciToMove(r.post,r.ucis[0]);if(!m)continue;const x=r.post.board[m.tr][m.tc];if(!x||V[x.t]<3)continue;
    const moved=m.tr===r.m.tr&&m.tc===r.m.tc,gain=swap(r.post,m.tr,m.tc)-(moved&&r.cap?V[r.cap.t]:0);if(gain<2)continue;
    const loss=lostBy(played(r.post,r.ucis),(r.cap?V[r.cap.t]:0)+(r.m.promo?V[r.m.promo]-1:0));if(loss<1)continue;
    due.push(r);const q=LOST.exec(r.line);if(!q)miss.push({g:r.src,ply:r.nm,line:r.line,lost:loss,reply:r.ucis[0]});}
  L.say(due.length>20&&miss.length===0,'TC-RV51e every slip whose piece the engine takes at once, at a profit of two or more, names that a piece is lost ('+miss.length+' of '+due.length+' do not)',miss.slice(0,6));
  // e. 'could take' leads only where the move itself loses less than it missed
  const cl=rows.filter(r=>COULD.test(r.line)),wrong=[];
  for(const r of cl){const loss=lostBy(played(r.post,r.ucis),(r.cap?V[r.cap.t]:0));if(loss<1)continue;const b=r.best,x=b&&(r.pos.board[b.tr][b.tc]);const got=x?V[x.t]-swap(E.makeMove(r.pos,b),b.tr,b.tc):0;if(loss>=got)wrong.push({g:r.src,ply:r.nm,line:r.line,lost:loss,missed:got});}
  L.say(cl.length>10&&wrong.length===0,'TC-RV51f a capture missed leads the sentence only where the move itself lost less ('+wrong.length+' of '+cl.length+' lost as much or more)',wrong.slice(0,6));
  // f. the better move comes after the loss, under the board or behind the tap
  const no2=says.filter(r=>{if(!r.best)return false;const s=E.toSAN(r.pos,r.best,E.applyMove(r.pos.board,r.best)).replace(/[+#]$/,'');const t=r.line+' '+r.more,q=LOST.exec(t);return t.indexOf(s,q.index+1)<0;}),inLine=says.filter(r=>/\b(?:was better|was the steadier move|Better for them was)\b/.test(r.line));
  L.say(says.length>20&&no2.length===0&&inLine.length*2>says.length,'TC-RV51g after the piece lost comes the better move ('+no2.length+' of '+says.length+' leave it out; '+inLine.length+' say it under the board, the others behind the tap)',no2.slice(0,4).map(r=>({g:r.src,ply:r.nm,line:r.line,more:r.more})));
  if(process.env.CT_G443_NODE_ONLY){L.note('443 NARROWED by CT_G443_NODE_ONLY: the node lines only - the screen lines at kunal761 and 320x568 did NOT run');return;}
  // ── THE SCREEN ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const read=(b)=>b.page.evaluate(()=>{const vis=(s)=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
    const w=vis('rev-why-txt');let fit=null;if(w){const r=w.getBoundingClientRect(),st=getComputedStyle(w);const ch=r.height,lc=w.style.webkitLineClamp,hh=w.style.height;w.style.webkitLineClamp='none';w.style.height='auto';const sh=w.getBoundingClientRect().height;w.style.webkitLineClamp=lc;w.style.height=hh;
      fit={ch:Math.round(ch*10)/10,sh:Math.round(sh*10)/10,l:Math.round(r.left),r:Math.round(r.right),vw:window.innerWidth,fs:parseFloat(st.fontSize)};}
    return {why:tx(w),move:tx(vis('rev-move-line')),fit};});
  RV.keepGradeOpen(true);
  for(const geo of (process.env.CT_G443_GEOS||'kunal761,se').split(',')){const G=geo+' ',id='g3-club-a',rv=RVS[id];
    const b=await L.launch(L.geoOpts({geo,store:{ct_pool:'3',ct_evalcache:AG.cache([id])},name:'g443-'+geo}));await b.open();let open=false,st=null;
    try{await RV.importPgn(b,AG.pgn(id),60000);await RV.startReview(b);open=true;st=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{path:r.engine.path,plies:r.plies.length}:null;});}catch(e){L.note(G+id+' '+String(e).slice(0,160));}
    L.say(open&&!!st&&st.path==='cache'&&!!rv&&st.plies===rv.plies.length,G+'TC-RV51h PRECONDITION '+id+' is open in Review from its recorded engine numbers (path '+(st&&st.path)+', '+(st&&st.plies)+' half moves)',st);
    if(open&&rv)for(const nm0 of ['18.Qd5','26...Nh6']){let r=null;const i=AG.ply(E,rv,nm0);try{await RV.goPly(b,i+1);await b.page.waitForTimeout(450);r=await read(b);}catch(e){L.note(G+nm0+' '+String(e).slice(0,160));}
      const want=PINS.find(p=>p[1]===id&&p[2]===nm0&&!p[4])[3];
      L.say(!!r&&(r.move||'').replace(/\s/g,'').indexOf(nm0.replace(/^\d+\.+/,''))>=0&&r.why===want,G+'TC-RV51h '+nm0+' ('+(r&&r.move)+') reads "'+(r&&r.why)+'"',r);
      L.say(!!r&&!!r.fit&&r.fit.sh<=r.fit.ch+0.5&&r.fit.l>=0&&r.fit.r<=r.fit.vw&&r.fit.fs>=12,G+'TC-RV51h '+nm0+': the whole sentence is in its box ('+(r&&r.fit?r.fit.sh+' in '+r.fit.ch+', '+r.fit.l+'..'+r.fit.r+' of '+r.fit.vw+', '+r.fit.fs+'px':'none')+')',r&&r.fit);
      if(process.env.CT_G443_SHOT&&nm0==='18.Qd5')await b.shot(process.env.CT_G443_SHOT+'-'+geo);}
    await b.close();}
});
