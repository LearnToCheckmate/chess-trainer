'use strict';
// GEOMETRY [batch 17 B4, QA9]: his phone (kunal761), the narrowest and shortest named screen (se, 320x568), where the longest of these sentences has the least room, and his phone held
// sideways with its real insets (812x375+0,21,47,47), where the sentence is in the white bubble. Not a laptop: the change is words, and the side panel there has room for them all.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in node, every move that is no slip of the audit's six games (gates/drive/audit-games.js: Legal's mate, Reti v Tartakower, g3-club-a, g4-club-b, g5-long-endgame,
//   g7-stalemate) as the app reviews them, with no voice and in the mover's own; hand-made positions with the engine's sheet left out; on screen, three of those games opened from their
//   recorded reviews. His 40 recorded games are judged by the same instrument in gate 318 (TC-RV58k).
//   NEVER VISITS: a slip's sentence (gates 318, 442 and 443), an opening move's own line, the line cards' words (gate 318), the spoken text (Ask why).
// THE ENGINE BRANCH: none is searched. The engine's numbers of the audit's games are recorded (gates/record-audit-reviews.js) and seeded as the app's own review cache; the source or
// bundle under test grades and words the review from them (rv.engine.path 'cache', asserted).
// gates/regress/476-review-sentences-name-what-matters.js - RV58. TC-RV58a..j. US-R287.
//
// WHY [batch 18, jobs/review-sentences-name-what-matters-2026-12-23; Kunal picked it on Wed 23 Dec 2026 (questions 266 and 267) from the app audit of 22 Dec, findings A8-06, A8-07, A8-08,
// A8-11 and A8-17]: 22...Qxb8 took a queen with mate in one on the board and read only "It wins White's queen"; 10.Bg5+, a double check with mate next move, read "It lets White's d1
// rook out"; 5.Qd3 backed up the knight on e4 twice in one sentence; every push of a pawn that was passed already "makes a passed pawn"; and under the grade Excellent stood "good move".
//   a  a mate the move passed up is named, at once or in two, whatever the grade
//   b  two clauses with the same words are said once
//   c  a forced mate is said, after the one large thing the move does and without the small ones; a check from two pieces is called double check
//   d  "makes a passed pawn" only of a pawn that was not passed; of one that was, how far it has to go
//   e  no rook is put on a file it stood on
//   f  the opening words follow the grade
//   g  over every good move of the six games no claim is false and none is missing (gates/explain-truth.js goodClaims: its own board reading beside the recorded engine numbers)
//   h  no grade changed
//   i  with no engine sheet (a review graded by the built-in engine) the board alone proves the same mates
//   j  on the screen
// NOT THE SAME OBJECT TWICE (CLAUDE.md): the named moves are pinned to their EXACT sentences, and the walk judges with goodClaims, which plays the moves and reads the board with its own
// code (its own attackers, passed pawns and exchange count) and never with the app's readings.
// CONTROL-RECORD: 052d214e 2026-12-23 total=43 red=35 scope=env:CT_G476_NODE_ONLY=1 how=RV58: THE TREE BEFORE (CT_SRC the chess.jsx of 2ce90479, md5 5866433a7476): 22...Qxb8 'It wins White's queen' with nothing of the mate, 10.Bg5+ 'It lets White's d1 rook out', 5.Qd3 backs up the knight twice, every push of a passed pawn 'pushes a passed pawn', 'good move' under Excellent and 'Fine.' under Good; 294 of the 582 sentences flagged by the judge; green there: the precondition, 33.dxe6 and 34.cxd6 (which really make one), 65...f4+, the discovered check, the denominator, the passed-pawn line and the grades. The real tree 43/0
const L=require('../lib');
const E=require('../engine-extract.js');
const RV=require('../drive/review');
const AG=require('../drive/audit-games');
const T=require('../explain-truth.js');
console.log('476-review-sentences-name-what-matters: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines); bundle '+(process.env.CT_APP||'app.js')+' (screen lines)');
const G1='g1-legal',G2='g2-reti',G3='g3-club-a',G4='g4-club-b',G5='g5-long-endgame';
// ── the audit's moves, each to the letter: [case, game, move, sentence, the player's side or null] ────────────────────────────────────────────────────────────────────────
const PINS=[
  ['TC-RV58a',G4,'22...Qxb8','Black’s excellent move. It wins White’s queen, but 22...Qd2 was mate at once. Black is winning.',null],
  ['TC-RV58a',G4,'22...Qxb8','An excellent move. It wins their queen, but 22...Qd2 was mate at once. You are winning.','b'],
  ['TC-RV58a',G4,'22...Qxb8','Your opponent’s excellent move. It wins your queen, but 22...Qd2 was mate at once. You are losing.','w'],
  ['TC-RV58a',G4,'23...Qb5+','Black’s excellent move. It gives check, but 23...Qd2 was mate at once. Black is winning.',null],
  ['TC-RV58a',G4,'24...Qb4+','Black’s excellent move. It gives check, but 24...Qd2 was mate at once. Black is winning.',null],
  ['TC-RV58b',G2,'5.Qd3','White’s excellent move. It backs up White’s knight on e4.',null],
  ['TC-RV58b',G4,'21.Qb8','White’s excellent move. Black is winning.',null],   // it read 'backs up': no guard was added. RE-KEYED [batch 18 RV82, the second reader]: the queen on a8 looked at that bishop and the queen behind it already, so the pin is not this move's, and ...exf4 still takes the bishop on f4 for a pawn, so it is not saved
  ['TC-RV58c',G2,'10.Bg5+','The only good move. It is double check, and mate comes next move whatever Black plays.',null],
  ['TC-RV58c',G2,'10.Bg5+','The only good move. It is double check, and mate comes next move whatever your opponent plays.','w'],
  ['TC-RV58c',G2,'9.Qd8+','White gives up the queen on d8. Mate comes within two moves whatever Black plays.',null],
  ['TC-RV58c',G1,'6.Bxf7+','The only good move. It gives check, and mate comes next move whatever Black plays.',null],
  ['TC-RV58c',G4,'21...Bg4+','Black’s best move. It gives check, and mate comes next move whatever White plays.',null],
  ['TC-RV58c',G3,'37.Ra5','White’s best move. Mate comes within two moves whatever Black plays.',null],
  ['TC-RV58c',G3,'36.e8=Q+','White’s excellent move. It makes a new queen with check, and mate comes within four moves whatever Black plays.',null],   // RE-KEYED [batch 18 RV82, the second audit's B1-07], and 27.Ra7+, 33.dxe6 and the discovered check below: a check is always named, and a threat the sentence before had found
  ['TC-RV58c',G5,'76...Qd6','Black’s excellent move. Mate comes within three moves whatever White plays.',null],
  ['TC-RV58d',G3,'33.dxe6','White’s best move. It wins Black’s bishop, and threatens mate in four, starting 34.e7. White is winning.',null],   // (must still) the audit's own correction: 33.dxe6 and 34.cxd6 really make a passed pawn; RE-KEYED [batch 18 RV82] 33.dxe6 says the mate it threatens, the larger thing, and 34.cxd6 holds the correction
  ['TC-RV58d',G3,'34.cxd6','White’s best move. It wins a pawn, and makes a passed pawn. White is winning.',null],
  ['TC-RV58d',G3,'35.e7','White’s excellent move. The passed pawn is one step from a queen, and mate comes within five moves whatever Black plays.',null],
  ['TC-RV58d',G3,'38.d7','White’s best move. The passed pawn is one step from a queen, and mate comes next move whatever Black plays.',null],
  ['TC-RV58d',G5,'61...f5','Black’s best move. The passed pawn is four steps from a queen. Black is winning.',null],
  ['TC-RV58d',G5,'62...h5','Black’s excellent move. The passed pawn is four steps from a queen. Black is winning.',null],
  ['TC-RV58d',G5,'65...f4+','Black leaves the bishop on e4 to be taken.',null],
  ['TC-RV58d',G5,'67...h4','Black’s best move. The passed pawn is three steps from a queen. Black is winning.',null],
  ['TC-RV58d',G5,'68...f2','Black’s best move. The passed pawn is one step from a queen. Black is winning.',null],
  ['TC-RV58d',G5,'74...h3','Black’s excellent move. The passed pawn is two steps from a queen, and mate comes within five moves whatever White plays.',null],
  ['TC-RV58d',G5,'75...h2','Black’s excellent move. The passed pawn is one step from a queen, and mate comes within four moves whatever White plays.',null],
  ['TC-RV58e',G3,'27.Ra7+','White’s excellent move. It gives check. White is winning.',null],
  ['TC-RV58e',G3,'32.Ra8','White’s excellent move. White is winning.',null],
  ['TC-RV58f',G2,'5...e5','Black’s good move. It puts a pawn in the center, and lets Black’s f8 bishop out. 5...Nxe4 was a little stronger. White is a little better.',null],
];
// ── a hand-made position: one move from it, graded as told, with no engine sheet ───────────────────────────────────────────────────────────────────────────────────────────
function hand(fen,san,label,o,next){const pos=E.fromFEN(fen),m=E.findMoveBySAN(pos,san);if(!m)return 'no move '+san;const post=E.makeMove(pos,m),nx=next?E.findMoveBySAN(post,next):null;
  const a=Object.assign({cls:{label},loss:0,evalAfter:0,bestMove:null,gist:E.moveGist(pos,m),motifs:E.moveMotifs(pos,m)||[],gate:{}},o||{});
  try{return (E.reviewText(a,{mover:pos.turn==='w'?'White':'Black',pos,ply:{move:m,san},prev:null,next:null,nextPly:nx?{move:nx,san:next}:null,nextPos:post,moveNo:+fen.split(' ')[5]||1,label,userColor:null,maxw:150})||{}).line||'';}catch(e){return 'THREW '+e.message;}}
const HAND=[
  ['TC-RV58i','10.Bg5+ of the Reti game, its score a mate and no engine sheet','rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10','Bg5+','Best',{evalBefore:99,evalAfter:99},'White’s best move. It is double check, and mate comes next move whatever Black plays.'],
  ['TC-RV58i','22...Qxb8 the same way: the mate in one is found on the board','1Q1q1rk1/4bppp/8/2ppp3/3PnBbP/4PP2/PP2K1P1/2qN1B1R b - - 0 22','Qxb8','Excellent',{evalBefore:-99,evalAfter:-99},'Black’s excellent move. It wins White’s queen, but 22...Qd2 was mate at once. Black is winning.'],
  ['TC-RV58i','a mate in two passed up, the best move of the review','3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 30','h3','Good',{evalBefore:99,evalAfter:99,best:'Re8+'},'White’s good move, but 30.Re8 with check was mate in two. White is winning.'],
  ['TC-RV58i','(must not) the mate in two that was played is not "but" anything','3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 30','Re8+','Best',{evalBefore:99,evalAfter:99,best:'Re8+'},'White’s best move. It gives check, and mate comes next move whatever Black plays.'],
  ['TC-RV58i','a double check that does not mate','4k3/8/8/8/4N3/8/8/4R1K1 w - - 0 40','Nf6+','Best',{evalBefore:5,evalAfter:5},'White’s best move. It is double check. White is winning.'],
  ['TC-RV58i','(must not) a discovered check is one check','4k3/8/8/8/4N3/8/8/4R1K1 w - - 0 40','Nc5+','Best',{evalBefore:5,evalAfter:5},'White’s best move. It gives check from White’s rook on e1, and Black’s king has to move. White is winning.'],
];
L.run(async()=>{
  const RVS={};for(const id of AG.ids()){try{RVS[id]=AG.review(E,id);}catch(e){RVS[id]=null;L.note(id+': '+String(e.message||e).slice(0,160));}}
  L.say([G1,G2,G3,G4,G5].every(k=>RVS[k]),'TC-RV58 PRECONDITION the audit\'s games are read and graded from their recorded reviews: '+Object.keys(RVS).map(k=>k+' '+(RVS[k]?RVS[k].plies.length:'none')).join(', '));
  for(const [id,g,nm0,want,uc] of PINS){const rv=RVS[g];let l='',lab='',i=-1;try{i=AG.ply(E,rv,nm0);lab=AG.label(E,rv,i);l=AG.line(E,rv,i,uc);}catch(e){l='THREW '+e.message;}
    L.say(i>=0&&l===want,id+' '+g+' '+nm0+' ('+lab+(uc?', the player has '+(uc==='w'?'White':'Black'):'')+'): "'+l+'"'+(l===want?'':' - expected "'+want+'"'),l);}
  for(const [id,what,fen,san,label,o,want] of HAND){const x=Object.assign({},o);if(x.best){x.bestMove=E.findMoveBySAN(E.fromFEN(fen),x.best);delete x.best;}const l=hand(fen,san,label,x);L.say(l===want,id+' '+what+': "'+l+'"'+(l===want?'':' - expected "'+want+'"'),l);}
  // ── g. the walk: every good move of the six games, with no voice and in the mover's own ────────────────────────────────────────────────────────────────────────────────────
  {const met={},bad=[],twice=[],made=[],opens=[];let n=0,said=0;
   for(const id of Object.keys(RVS)){const rv=RVS[id];if(!rv)continue;for(let i=0;i<rv.plies.length;i++){if(/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(AG.label(E,rv,i)))continue;n++;
     for(const uc of [null,rv.positions[i].turn]){const r=AG.row(E,rv,i,uc);said++;for(const x of T.goodClaims(E,r,met)){const o={g:id,ply:r.mv,cause:x.k,read:x.q,line:r.line};bad.push(o);if(x.k==='clause-twice')twice.push(o);if(/^passed/.test(x.k))made.push(o);if(x.k==='opening-word')opens.push(o);}}}}
   L.say(n>280,'TC-RV58g DENOMINATOR the six games hold '+n+' moves that are no slip, '+said+' sentences read',{n,said});
   const need=['mate-next','mate-said','quicker-mate','quicker-said','double-check','passed-made','passed-steps','open-file','backs up','opening-word','sentence'];   // RE-KEYED [batch 18 RV82]: 'saves' stood in these games once, at 21.Qb8 of g4, and was false there; gate 556 judges every 'saves' of his 40 games
   L.say(need.every(k=>met[k]>0),'TC-RV58g every kind of claim is met in them, so none is judged over nothing: '+Object.keys(met).sort().map(k=>k+' '+met[k]).join(', '),need.filter(k=>!met[k]));
   L.say(said>0&&twice.length===0,'TC-RV58g no sentence says a clause twice ('+twice.length+' do)',twice.slice(0,4));
   L.say(said>0&&made.length===0,'TC-RV58g no pawn that was passed already is "made" passed, and the steps to a queen are counted right ('+made.length+' are not)',made.slice(0,4));
   L.say(said>0&&opens.length===0,'TC-RV58g every Best, Excellent and Good opens with its own word, and no other grade with one of them ('+opens.length+' do not)',opens.slice(0,4));
   L.say(said>0&&bad.length===0,'TC-RV58g nothing a good move\'s sentence says is false, and no mate within five moves, quicker mate or double check is left out ('+bad.length+' of '+said+' sentences flagged)',bad.slice(0,8));}
  // ── h. the grades: this change is words only ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  {const F=JSON.parse(require('fs').readFileSync(AG.FILE,'utf8')).games;const same=Object.keys(F).every(k=>F[k].gradeVer===E.GRADE_VER);let n=0;const ch=[];
   for(const id of Object.keys(RVS)){const rv=RVS[id];if(!rv)continue;rv.plies.forEach((p,i)=>{n++;const l=rv.analysis[i].cls.label;if(l!==F[id].grades[i])ch.push(id+' '+AG.name(E,rv,i)+' '+F[id].grades[i]+' > '+l);});}
   if(same)L.say(n>300&&ch.length===0,'TC-RV58h the grade of every move of the six games is the one recorded before this change (grading version '+E.GRADE_VER+'): '+ch.length+' of '+n+' moved',ch.slice(0,6));
   else L.note('TC-RV58h NOT ASKED: the grades were recorded at grading version '+F[G1].gradeVer+' and this source grades at '+E.GRADE_VER+', so a difference would say nothing about the words ('+ch.length+' of '+n+' differ)');}
  if(process.env.CT_G476_NODE_ONLY){L.note('476 NARROWED by CT_G476_NODE_ONLY: the node lines only - the screen lines did NOT run');return;}
  // ── j. THE SCREEN ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // upright the sentence is in the sheet behind the why chip (rev-why-txt), sideways in the white bubble (its text box scrolls when it is longer than its room)
  const read=(b,side)=>b.page.evaluate((side)=>{const vis=(s)=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(x).visibility!=='hidden';});const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
    const w=vis(side?'rev-side-bubble-txt':'rev-why-txt');let fit=null;if(w){const r=w.getBoundingClientRect(),st=getComputedStyle(w),scr=/auto|scroll/.test(st.overflowY);const ch=r.height;let sh=w.scrollHeight;
      if(!scr){const lc=w.style.webkitLineClamp,hh=w.style.height;w.style.webkitLineClamp='none';w.style.height='auto';sh=w.getBoundingClientRect().height;w.style.webkitLineClamp=lc;w.style.height=hh;}
      let wide=0;const R=document.createRange();R.selectNodeContents(w);for(const q of R.getClientRects())wide=Math.max(wide,q.right);
      fit={ch:Math.round(ch*10)/10,sh:Math.round(sh*10)/10,scr,l:Math.round(r.left),r:Math.round(r.right),ink:Math.round(wide),vw:window.innerWidth,fs:parseFloat(st.fontSize)};}
    return {why:tx(w),move:tx(vis(side?'rev-side-bubble-move':'rev-move-line')),fit};},!!side);
  RV.keepGradeOpen(true);
  const CELLS={kunal761:{geo:'kunal761'},se:{geo:'se'},side:{geo:'w812h375',ins:'0,21,47,47'}};
  const SCREEN=[[G2,['5.Qd3','10.Bg5+']],[G4,['22...Qxb8']],[G5,['68...f2','74...h3']]];
  for(const cn of (process.env.CT_G476_GEOS||'kunal761,se,side').split(',')){const c=CELLS[cn];if(!c)throw new Error('no cell '+cn);const P=(c.ins?'812x375+'+c.ins:cn)+' ';
    const b=await L.launch({geo:c.geo,...(c.ins?{realInsets:c.ins}:{}),store:{ct_pool:'3',ct_evalcache:AG.cache(SCREEN.map(x=>x[0]))},name:'g476-'+cn});await b.open();
    for(const [id,list] of SCREEN){const rv=RVS[id];let open=false,st=null;
      try{await RV.importPgn(b,AG.pgn(id),60000);await RV.startReview(b);open=true;st=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{path:r.engine.path,plies:r.plies.length}:null;});}catch(e){L.note(P+id+' '+String(e).slice(0,160));}
      L.say(open&&!!st&&st.path==='cache'&&!!rv&&st.plies===rv.plies.length,P+'TC-RV58j PRECONDITION '+id+' is open in Review from its recorded engine numbers (path '+(st&&st.path)+', '+(st&&st.plies)+' half moves)',st);
      if(!open||!rv)continue;
      for(const nm0 of list){let r=null;const i=AG.ply(E,rv,nm0),want=PINS.find(p=>p[1]===id&&p[2]===nm0&&!p[4])[3];try{await RV.goPly(b,i+1);await b.page.waitForTimeout(450);r=await read(b,c.ins);}catch(e){L.note(P+nm0+' '+String(e).slice(0,160));}
        L.say(!!r&&(r.move||'').replace(/\s/g,'').indexOf(nm0.replace(/^\d+\.+/,''))>=0&&r.why===want,P+'TC-RV58j '+nm0+' ('+(r&&r.move)+') reads "'+(r&&r.why)+'"'+(r&&r.why===want?'':' - expected "'+want+'"'),r);
        const f=r&&r.fit;L.say(!!f&&(f.scr||f.sh<=f.ch+0.5)&&f.l>=0&&f.r<=f.vw&&f.ink<=f.r+0.5&&f.fs>=12,P+'TC-RV58j '+nm0+': the whole sentence can be read in its box ('+(f?f.sh+' in '+f.ch+(f.scr?', scrolls':'')+', '+f.l+'..'+f.r+' of '+f.vw+', words to '+f.ink+', '+f.fs+'px':'none')+')',f);
        if(process.env.CT_G476_SHOT&&/^10\.Bg5|^22\.\.\.Qxb8/.test(nm0))await b.shot(process.env.CT_G476_SHOT+'-'+cn+'-'+(/Bg5/.test(nm0)?'double-check':'mate-missed'));}
      try{await RV.gradeSheet(b,false);}catch(e){}}
    await b.close();}
});
