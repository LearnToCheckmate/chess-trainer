'use strict';
// GEOMETRY [batch 17 B4, QA9]: his phone (kunal761) and the narrowest and shortest named screen (se, 320x568), where the sentence is longest against its box.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in node, the four promotions the audit read (gates/drive/audit-games.js: g3-club-a, g4-club-b, g5-long-endgame) as the app reviews them, hand-made promotions through
//   the shipped reviewText, and EVERY promotion of the audit's games and of his 40 recorded games (gates/fixtures/kunal/kunal-40.pgn) in both voices; on screen, g4-club-b and
//   g5-long-endgame, opened from their recorded reviews and read on the promotion's own line.
//   NEVER VISITS: the sentence of a promotion that is a slip (its reason is the ladder's: gates 307 and 318), a Brilliant's sentence (gates 21 and 271), the spoken text (Ask why).
// THE ENGINE BRANCH: none is searched. The engine's numbers of the audit's games are recorded (gates/record-audit-reviews.js) and seeded as the app's own review cache; the bundle
// under test grades and words the review from them (rv.engine.path 'cache', asserted). The moves view's own live reading of the board decides nothing read here.
// gates/regress/442-a-review-sentence-says-the-promotion-and-the-whole-exchange.js - RV50 (TC-RV50a..f). RV49's lines (the whole exchange) join it with that job.
//
// WHY [batch 18, jobs/a-review-sentence-says-the-promotion-first-2026-12-23; Kunal picked it on Wed 23 Dec 2026 from the app audit of 22 Dec (finding A8-02)]: 18...dxc1=Q, a pawn
// that takes a rook and becomes a queen, read "It makes a passed pawn, and backs up Black's pawn on c5"; all four promotions the audit read said the same, and none named the queen.
//
// NOT THE SAME OBJECT TWICE (CLAUDE.md): the walk over his games judges every promotion's sentence with THIS FILE'S OWN READING of the move - the piece the pawn became and the piece
// that stood on the square - and never with moveGist or any other function of the sentence builder. The named positions assert the EXACT sentence.
// CONTROL-RECORD: b023deaf 2026-12-23 total=14 red=10 scope=env:CT_G442_NODE_ONLY=1 how=RV50: THE TREE BEFORE (CT_SRC the chess.jsx of 7e437603, md5 56bf6c6ac25e): all four promotions of the audit's games read 'It makes a passed pawn' (18...dxc1=Q with 'and backs up Black's pawn on c5', the audit's own words), the engine line says only 'queens', and 12 of the 14 promotion sentences over his 40 games and the audit's name no new piece; the passed-pawn push, the slip's own line and the two denominators stay green
const L=require('../lib');
const E=require('../engine-extract.js');
const RV=require('../drive/review');
const AG=require('../drive/audit-games');
const fs=require('fs'),path=require('path');
console.log('442-a-review-sentence-says-the-promotion-and-the-whole-exchange: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines); bundle '+(process.env.CT_APP||'app.js')+' (screen lines)');
const PN={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
// ── a line played from a position, every ply graded as told ('Best' unless said), and the sentence of one ply in one voice ──────────────────────────────────────────────
function play(fen,sans){let g=fen?E.fromFEN(fen):E.initGame();const f=fen?fen.split(' '):null,base=f?2*((+f[5]||1)-1)+(f[1]==='b'?1:0):0;
  const rv={positions:[g],plies:[],analysis:[],plyBase:base,summary:{book:0},headers:{}};
  for(const s of sans.trim().split(/\s+/)){const m=E.findMoveBySAN(g,s);if(!m)throw new Error('no move '+s+' in '+E.toFEN(g));
    rv.plies.push({move:m,san:E.toSAN(g,m,E.applyMove(g.board,m))});rv.analysis.push(row(g,m));g=E.makeMove(g,m);rv.positions.push(g);}
  return rv;}
const row=(g,m)=>({cls:{label:'Best'},loss:0,evalAfter:0,bestMove:null,gist:E.moveGist(g,m),motifs:E.moveMotifs(g,m)||[],gate:{}});
function say(rv,i,uc,o){const pos=rv.positions[i],a=Object.assign({},rv.analysis[i],o||{});
  try{return (E.reviewText(a,{mover:pos.turn==='w'?'White':'Black',pos,ply:rv.plies[i],prev:AG.prevOf(E,rv,i),next:rv.analysis[i+1],nextPly:rv.plies[i+1],nextPos:rv.positions[i+1],moveNo:E.revNo(rv,i),label:a.cls.label,userColor:uc||null,maxw:150})||{}).line||'';}catch(e){return 'THREW '+e.message;}}
const nm=(rv,i)=>E.revNo(rv,i)+(rv.positions[i].turn==='w'?'.':'...')+rv.plies[i].san;
const took=(rv,i)=>{const m=rv.plies[i].move,b=rv.positions[i].board;return b[m.tr][m.tc]?b[m.tr][m.tc].t:(m.epCap?'p':null);};
// what is wrong with one promotion's sentence, by this gate's own reading of the move: [] when nothing is
function wrong(rv,i,l){const m=rv.plies[i].move,x=took(rv,i),bad=[],st=E.getStatus(rv.positions[i+1]);
  if(st==='checkmate'||st==='stalemate')return (st==='checkmate'?/^Checkmate\./:/^Stalemate\./).test(l)?bad:['the game ends on it and the sentence does not say so'];
  const w=/^[^.]*\. It (?:takes the (pawn|knight|bishop|rook|queen) and )?makes a new (knight|bishop|rook|queen)\b/.exec(l);
  if(!w)bad.push('the new piece is not named first');else{if(w[2]!==PN[m.promo])bad.push('a new '+w[2]+', and the pawn became a '+PN[m.promo]);if((w[1]||null)!==(x?PN[x]:null))bad.push('takes the '+(w[1]||'nothing')+', and a '+(x?PN[x]:'nothing')+' stood there');}
  if(/passed pawn/.test(l))bad.push('a pawn that promoted is called passed');
  return bad;}
L.run(async()=>{
  const one=(id,what,fen,line,at,want,uc,o,label)=>{let rv=null,l='';try{rv=play(fen,line);if(label)rv.analysis[at].cls={label};l=say(rv,at,uc,o);}catch(e){l='THREW '+e.message;}
    L.say(l===want,id+' '+what+': "'+l+'"'+(l===want?'':' - expected "'+want+'"'),l);return rv;};
  // ── THE AUDIT'S GAMES, reviewed by the source under test from their recorded engine numbers ──────────────────────────────────────────────────────────────────────────────
  const RVS={},IDS=['g3-club-a','g4-club-b','g5-long-endgame'];for(const id of IDS){try{RVS[id]=AG.review(E,id);}catch(e){RVS[id]=null;L.note(id+': '+String(e.message||e).slice(0,160));}}
  L.say(IDS.every(k=>!!RVS[k]),'TC-RV50a PRECONDITION the audit\'s three games with a promotion are read and graded from their recorded reviews: '+IDS.map(k=>k+' '+(RVS[k]?RVS[k].plies.length:'none')).join(', '));
  const at=(id,what,g,nm0,want,uc)=>{const rv=RVS[g];let l='',i=-1,lab='';try{i=AG.ply(E,rv,nm0);lab=AG.label(E,rv,i);l=AG.line(E,rv,i,uc);}catch(e){l='THREW '+e.message;}
    L.say(i>=0&&l===want,id+' '+g+' '+nm0+' ('+lab+') '+what+': "'+l+'"'+(l===want?'':' - expected "'+want+'"'),l);};
  // the four promotions the audit read, every one 'It makes a passed pawn' before this build
  at('TC-RV50a','takes the rook and makes a new queen','g4-club-b','18...dxc1=Q','Black’s best move. It takes the rook and makes a new queen. Black is winning.');
  at('TC-RV50a','makes a new queen','g3-club-a','36.e8=Q+','White’s good move. It makes a new queen. White is winning.');
  at('TC-RV50a','makes a new queen','g5-long-endgame','69...f1=Q','Black’s good move. It makes a new queen. Black is winning.');
  at('TC-RV50a','makes a new queen','g5-long-endgame','77...h1=Q','Black’s best move. It makes a new queen. Black is winning.');
  at('TC-RV50a','the same in the player\'s voice','g4-club-b','18...dxc1=Q','The best move. It takes the rook and makes a new queen. You are winning.','b');
  one('TC-RV50b','(must still) a pawn the push takes past White’s last pawn is a passed pawn: 22...d4 of one of his games','4r1k1/pp3ppp/1bp5/3p4/2P5/BP3P2/P3r1PP/R4R1K b - - 0 22','d4',0,'Black’s best move. It makes a passed pawn, and puts a pawn in the center.',null);
  one('TC-RV50c','a promotion that threatens a mate says the new piece first','5nk1/P4ppp/8/8/8/B7/5PPP/6K1 w - - 0 40','a8=Q',0,'White’s best move. It makes a new queen, and threatens 41.Qxf8 mate.',null);
  one('TC-RV50c','an underpromotion names the piece it makes and what it attacks','6k1/2P1q3/8/8/8/8/5PPP/6K1 w - - 0 40','c8=N',0,'White’s best move. It makes a new knight, and attacks Black’s queen, so it has to move.',null);
  one('TC-RV50e','the better move of a slip that promotes says so','6k1/4Ppp1/7p/8/8/8/5PPP/6K1 w - - 0 36','h3 Kh7',0,'White’s blunder. Black’s best reply is the king move ...Kh7.',null,(()=>{const g=E.fromFEN('6k1/4Ppp1/7p/8/8/8/5PPP/6K1 w - - 0 36');return {loss:900,evalAfter:0,bestMove:E.findMoveBySAN(g,'e8=Q+')};})(),'Blunder');
  {const g0='6k1/4Ppp1/7p/8/8/8/5PPP/6K1 w - - 0 36';let more='';try{const rv=play(g0,'h3 Kh7');const a=Object.assign({},rv.analysis[0],{cls:{label:'Blunder'},loss:900,bestMove:E.findMoveBySAN(rv.positions[0],'e8=Q+')});
     more=(E.reviewText(a,{pos:rv.positions[0],ply:rv.plies[0],prev:null,next:rv.analysis[1],nextPly:rv.plies[1],nextPos:rv.positions[1],moveNo:36,label:'Blunder',userColor:null,maxw:150})||{}).more||'';}catch(e){more='THREW '+e.message;}
   L.say(/36\.e8=Q with check was better: it makes a new queen\./.test(more)&&!/passed pawn/.test(more),'TC-RV50e the same slip, behind the tap: "'+more+'"',more);}
  {let s='';try{const rq=play('r2q1rk1/1Q1bbppp/4p3/2pp4/3PnB2/4P3/PP1pKPPP/2RN1B1R b - - 3 18','dxc1=Q');s=(E.explainLine(E.toFEN(rq.positions[0]),[E.fxU(rq.plies[0].move)],1,18)||[])[0].why;}catch(e){s='THREW '+e.message;}
   L.say(s==='takes the rook and queens','TC-RV50a the engine line in words: 18...dxc1=Q "'+s+'" (it read "queens")',s);}
  // ── TC-RV50f: every promotion of his 40 games and the audit's, judged by this file's own reading of the move ───────────────────────────────────────────────────────────
  {const P=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
   for(const id of AG.ids())P.push(AG.pgn(id));
   const bad=[],seen=[];let games=0,said=0;
   for(const pgn of P){const R=E.loadSANs(E.parsePGN(pgn));if(!R||!R.ok)continue;games++;
     const rv={positions:R.positions,plies:R.plies,analysis:R.plies.map(()=>({})),plyBase:0,summary:{book:0},headers:{}};
     for(let i=0;i<R.plies.length;i++){const m=R.plies[i].move;if(!m.promo)continue;rv.analysis[i]=row(R.positions[i],m);seen.push(nm(rv,i));
       for(const uc of [null,R.positions[i].turn]){const l=say(rv,i,uc);said++;const w=wrong(rv,i,l);if(w.length)bad.push({game:games,ply:nm(rv,i),line:l,why:w});}}}
   L.say(games===P.length&&seen.length>=7,'TC-RV50f DENOMINATOR '+games+' of '+P.length+' games hold '+seen.length+' promotions, '+said+' sentences in two voices: '+seen.join(' '),{games,seen});
   L.say(said>0&&bad.length===0,'TC-RV50f every one names the new piece first, with the piece it took, and no passed pawn ('+bad.length+' of '+said+' do not)',bad.slice(0,6));}
  if(process.env.CT_G442_NODE_ONLY){L.note('442 NARROWED by CT_G442_NODE_ONLY: the node lines only - the screen lines at kunal761 and 320x568 did NOT run');return;}
  // ── THE SCREEN: the promotion where he reads it ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const read=(b)=>b.page.evaluate(()=>{const vis=(s)=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
    const w=vis('rev-why-txt');let fit=null;if(w){const r=w.getBoundingClientRect(),st=getComputedStyle(w);const ch=r.height,lc=w.style.webkitLineClamp,hh=w.style.height;w.style.webkitLineClamp='none';w.style.height='auto';const sh=w.getBoundingClientRect().height;w.style.webkitLineClamp=lc;w.style.height=hh;
      fit={ch:Math.round(ch*10)/10,sh:Math.round(sh*10)/10,l:Math.round(r.left),r:Math.round(r.right),vw:window.innerWidth,fs:parseFloat(st.fontSize)};}
    return {why:tx(w),move:tx(vis('rev-move-line')),fit};});
  RV.keepGradeOpen(true);
  const SCREEN=[['g4-club-b',[['TC-RV50a','18...dxc1=Q',/^Black’s \w+ move\. It takes the rook and makes a new queen\. Black is winning\.$/]]],
    ['g5-long-endgame',[['TC-RV50a','69...f1=Q',/^Black’s \w+ move\. It makes a new queen\. Black is winning\.$/]]]];
  for(const geo of (process.env.CT_G442_GEOS||'kunal761,se').split(',')){const G=geo+' ';
    const b=await L.launch(L.geoOpts({geo,store:{ct_pool:'3',ct_evalcache:AG.cache(SCREEN.map(x=>x[0]))},name:'g442-'+geo}));await b.open();
    for(const [id,reads] of SCREEN){let open=false,st=null;
      try{await RV.importPgn(b,AG.pgn(id),60000);await RV.startReview(b);open=true;st=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{path:r.engine.path,plies:r.plies.length}:null;});}catch(e){L.note(G+id+' '+String(e).slice(0,160));}
      L.say(open&&!!st&&st.path==='cache'&&!!RVS[id]&&st.plies===RVS[id].plies.length,G+'TC-RV50a PRECONDITION '+id+' is open in Review from its recorded engine numbers (path '+(st&&st.path)+', '+(st&&st.plies)+' half moves)',st);
      if(open)for(const [tc,nm0,re] of reads){let r=null;const i=RVS[id]?AG.ply(E,RVS[id],nm0):-1;try{await RV.goPly(b,i+1);await b.page.waitForTimeout(450);r=await read(b);}catch(e){L.note(G+tc+' '+String(e).slice(0,160));}
        const san=nm0.replace(/^\d+\.+/,'');
        L.say(!!r&&!!r.why&&(r.move||'').replace(/\s/g,'').indexOf(san)>=0&&re.test(r.why)&&r.why===AG.line(E,RVS[id],i,null),G+tc+' '+nm0+' ('+(r&&r.move)+') reads "'+(r&&r.why)+'"',r);
        L.say(!!r&&!!r.fit&&r.fit.sh<=r.fit.ch+0.5&&r.fit.l>=0&&r.fit.r<=r.fit.vw&&r.fit.fs>=12,G+tc+' '+nm0+': the whole sentence is in its box ('+(r&&r.fit?r.fit.sh+' in '+r.fit.ch+', '+r.fit.l+'..'+r.fit.r+' of '+r.fit.vw+', '+r.fit.fs+'px':'none')+')',r&&r.fit);
        if(process.env.CT_G442_SHOT&&/18\.\.\.dxc1/.test(nm0))await b.shot(process.env.CT_G442_SHOT+'-'+geo+'-promotion');}
      try{await RV.gradeSheet(b,false);}catch(e){}}
    await b.close();}
});
