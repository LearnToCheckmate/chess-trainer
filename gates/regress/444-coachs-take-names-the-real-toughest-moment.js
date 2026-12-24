'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19), 320x568 (se) and his phone sideways (w812h375), because Coach's take leads the summary in both orientations (RV43). The sentences
//   themselves are read in node, where size does not matter.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in node, the audit's four games as the app reviews them (gates/drive/audit-games.js) in the three voices, and his 40 recorded games (gates/fixtures/kunal) from his own side;
//   a one-move stalemate made here; on screen, the audit's long game and its stalemate opened from their recorded reviews.
//   NEVER VISITS: a review graded by the built-in engine (its rows carry the same wdrop, chess.jsx reviewGame's fallback), a pasted game with no Result line that ends without mate (then
//   nobody is known to have won and no move is called game-deciding), what the reason after the move says (gate 443), the summary's other sentences (gates 169, 201, 26).
// THE ENGINE BRANCH: none is searched; the engine's numbers of both sets are recorded and the source or bundle under test grades and words the review from them.
// gates/regress/444-coachs-take-names-the-real-toughest-moment.js - RV53. TC-RV53a..h.
//
// WHY [batch 18, jobs/coachs-take-picks-the-real-toughest-moment-2026-12-23; Kunal picked it on Wed 23 Dec 2026 from the app audit of 22 Dec, finding A8-03]: Coach's take named as the
// toughest moment the move with the largest change of the RAW SCORE. A jump from winning by 13 to a forced mate is the largest there is, so it named 62...h5 "a game-deciding swing", a
// move the review itself grades Excellent with Black a bishop and two pawns up; 19.h4 with White already 13 down; and it never said that a game had ended in stalemate. Now it is the own
// slip (Inaccuracy or worse) that cost the most winning chances, the grades' own measure; "game-deciding" is said only of a move that decided the game; and a stalemate is said first.
//
// NOT THE SAME OBJECT TWICE (CLAUDE.md): the move the take names is judged with THIS FILE'S OWN winning chances and its own reading of who was winning, both from the RECORDED engine
// numbers (centipawns), never with the app's wdrop, revToughI or revDecided. The only thing taken from the app there is the grade it shows for the move.
//  TC-RV53a the audit's four games, each voice: the whole take to the letter. 56.f5 and not 62...h5; 11.Qb3 and not 19.h4; 15...g5 and not 31...Bh3.
//  TC-RV53b (his 40 games and the audit's four, 44) the move named is one the review grades Inaccuracy or worse - never Best, Excellent or Good.
//  TC-RV53c and none of that side's other slips cost more winning chances, counted here.
//  TC-RV53d "game-deciding" is said of a move only where, counted here, that side was not clearly behind before it, the other side was winning after it, it never got back into the game
//           and it lost; and wherever all four hold, it is said. Never of a game read only part of the way (RV55), whose rest nobody has seen.
//  TC-RV53e a game that ended in stalemate says so first, in the three voices, with the mate it let go; no other game speaks of stalemate; a stalemate nothing was thrown away by says
//           only who had no move.
//  TC-RV53f three of his own games to the letter, one of each kind: the slip and not a good move (twice), and a blunder that did not cost him the game, which is not called deciding.
//  TC-RV53g on screen, upright, narrow and sideways: the take reads the same, whole once opened, and the move it names is graded Mistake on its own screen.
//  TC-RV53h zero app errors.
// CONTROL-RECORD: b131c050 2026-12-23 total=20 red=12 scope=env:CT_G444_NODE_ONLY=1 how=RV53 (#557, seat B12): the rule before put back (the break 444-the-largest-change-of-score-again, CT_SRC md5 ca08768cd51b: the largest raw loss of any move) - TC-RV53a all seven takes, b (7 of 48 takes name a move graded Excellent, Good or Brilliant), c, d's partly read game, and f twice. The stalemate lines stay green there and are held by the break 444-the-stalemate-is-not-said, d's rule by 444-any-lost-position-is-game-deciding (5 red of 19 before the partly read game's line)
const L=require('../lib');
const E=require('../engine-extract.js');
const RV=require('../drive/review');
const AG=require('../drive/audit-games');
const T=require('../explain-truth.js');
console.log('444-coachs-take-names-the-real-toughest-moment: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines); bundle '+(process.env.CT_APP||'app.js')+' (screen lines)');
const HABIT=' There were a few big mistakes. A few puzzles a day is the quickest way to cut them.';   /* RE-KEYED batch 18 HM21, row 77 of the word table */
const TAKES=[
  ['g5-long-endgame',null,'Most trouble came in the endgame. The toughest moment was 56.f5 (a game-deciding swing).'],
  ['g5-long-endgame','w','Most of your trouble came in the endgame. The toughest moment was 56.f5 (a game-deciding swing).'],
  ['g5-long-endgame','b','Most of your trouble came in the middlegame. The toughest moment was 14...Bxd4 (about 1.6 pawns).'],
  ['g4-club-b',null,'Most trouble came in the middlegame. The toughest moment was 11.Qb3 (about 4.4 pawns). Black plays the pawn move ...c4, attacking White’s queen on b3 and knight on d3 at once.'+HABIT],
  ['g4-club-b','b','Most of your trouble came in the opening. The toughest moment was 7...Ne5 (about 4.2 pawns). Your knight on e5 can be taken for nothing: 8.Nxe5.'],
  ['g3-club-a',null,'The toughest moment was 15...g5. Black’s rook could take White’s queen: 15...Rxa4.'+HABIT],   /* RE-KEYED RV84 (batch 18, B12): it opened 'Most trouble came in the middlegame.'; read off the board the twelve slips of the two sides are two in the opening, five in the middlegame and five in the ending, and slips spread like that name no part (gate 564) */
  ['g3-club-a','w','Most of your trouble came in the middlegame. The toughest moment was 18.Qd5. Your queen on d5 can be taken by the knight: ...Nxd5.'+HABIT],
];
const STALE={'':'Drawn by stalemate: 10.Qe6 left Black no legal move, and 10.Bc4 was mate in four. ',w:'Drawn by stalemate: 10.Qe6 left your opponent no legal move, and 10.Bc4 was mate in four. ',b:'Drawn by stalemate: 10.Qe6 left you no legal move, and 10.Bc4 was mate in four. '};
const HIS=[   // his own games: what the take says up to the reason
  ['174109203248','The toughest moment was 16...f6 (a game-deciding swing).','it named 29...Rxc2+, graded Good, with White already 7 up'],
  ['173941014600','The toughest moment was 32.f4 (about 2.9 pawns).','it named 55.Kd3, graded Excellent, with Black already 10 up'],
  ['174163160162','The toughest moment was 22...Bd3.','it allowed a forced mate, White missed it and he won: no game-deciding swing'],
];
const SLIP=/^(Inaccuracy|Mistake|Blunder|Miss)$/;
const chance=(cp)=>100/(1+Math.exp(-0.00368208*cp));   // this file's own: Lichess's published curve, the share of the point a score is worth
const take=(rv,uc)=>{rv.summary.userColor=uc;return typeof E.coachTakeMsg==='function'?E.coachTakeMsg(rv):'NO coachTakeMsg in this source';};
const named=(t)=>{const m=/The toughest moment (?:was|came (?:earlier|later), in the (?:opening|middlegame|endgame):) (\d+\.(?:\.\.)?[^\s.]+)/.exec(t);return m?m[1]:'';};   /* RV84: a toughest moment from another part than the one the take names says so ('came earlier, in the opening: 4...Nf6'); read without it, those takes dropped out of b, c and d unseen */
const res=(pgn)=>(/\[Result "([^"]*)"\]/.exec(pgn)||[])[1]||'*';
// one game as a review: the audit's from its recorded review, his from the recorded numbers (a ply that lost under 4 points of winning chances and allowed no mate cannot be a slip, so it
// is not graded here, which is most of this gate's time)
function audit(id){const rv=AG.review(E,id);const e=JSON.parse(require('fs').readFileSync(AG.FILE,'utf8')).games[id].entry;rv.headers={Result:res(AG.pgn(id))};rv.summary.w={moves:20};rv.summary.b={moves:20};
  const N=rv.plies.length,cp=e.evW.slice(0,N+1);for(let i=0;i<=N;i++)if(E.getStatus(rv.positions[i])==='checkmate')cp[i]=rv.positions[i].turn==='w'?-99950:99950;return {id,rv,cp,best:e.bU,uc:null};}
function his(url,G,pg){const R=E.loadSANs(E.parsePGN(pg));if(!R.ok)return null;const e=G.entry,N=R.plies.length;if(e.evW.length<N+1)return null;const cp=e.evW.slice(0,N+1),A=[];
  for(let i=0;i<=N;i++)if(E.getStatus(R.positions[i])==='checkmate')cp[i]=R.positions[i].turn==='w'?-99950:99950;
  const X=typeof E.revPairs==='function'?E.revPairs(R,{evW:cp,ev2W:e.ev2W,bU:e.bU,aU:e.aU},null):null;   // RV52 (batch 18): graded on the move's own two scores, as the app grades; a source from before it on the two stored ones
  for(let i=0;i<N;i++){const s=R.positions[i].turn==='w'?1:-1,bf=X?X.P[i].bf:cp[i],af=X?X.P[i].af:cp[i+1],drop=chance(s*bf)-chance(s*af);
    A.push(drop>=4||s*af<=-9000?(X?E.revGradePly(R,X,i,false,null):E.sfGradePly(R.positions[i],R.plies[i].move,cp[i],cp[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,false,E.gradeHist(R,cp,e.bU,i))):
      {cls:{label:'Good'},wdrop:Math.max(0,drop),loss:Math.max(0,s*(bf-af)),evalBefore:Math.max(-99,Math.min(99,bf/100)),evalAfter:Math.max(-99,Math.min(99,af/100))});}
  const w=/\[White "([^"]*)"\]/.exec(pg);return {id:url.split('/').pop(),rv:{analysis:A,plies:R.plies,positions:R.positions,plyBase:0,headers:{Result:res(pg)},summary:{book:0,w:{moves:20},b:{moves:20}}},cp,best:e.bU,uc:w&&/^kunal/i.test(w[1])?'w':'b'};}
const uci=(m)=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr)+(m.promo?String(m.promo).toLowerCase():'');
const aft=(g,i)=>{let q=i+1;while(q<g.rv.plies.length&&E.getLegal(g.rv.positions[q]).length===1)q++;return g.cp[q];};   // RV52: the score after a move, read past the replies that were the only legal one, by this file's own count
L.run(async()=>{
  const games=AG.ids().map(audit);const {P,D}=T.load();for(const url of Object.keys(D.games)){const g=his(url,D.games[url],P[D.games[url].gi]);if(g)games.push(g);}
  L.say(games.length>=44,'node TC-RV53b PRECONDITION the audit\'s four games and his 40 are read as reviews ('+games.length+' games, '+games.reduce((s,g)=>s+g.rv.plies.length,0)+' half moves)',games.length);
  const byId=new Map(games.map(g=>[g.id,g]));
  for(const [id,uc,want] of TAKES){const t=take(byId.get(id).rv,uc);L.say(t===want,'node TC-RV53a '+id+', '+(uc?'his side '+uc:'no side')+': "'+t+'"'+(t===want?'':' - expected "'+want+'"'),t);}
  // every game: the audit's in the three voices, his from his side
  const rows=[];for(const g of games)for(const uc of (g.uc?[g.uc]:[null,'w','b'])){const t=take(g.rv,uc),nm=named(t),i=nm?g.rv.plies.findIndex((p,k)=>AG.name(E,g.rv,k).replace(/[+#]$/,'')===nm):-1;rows.push({g,uc,t,nm,i});}
  const got=rows.filter(r=>r.nm);const cost=(g,i)=>{const s=g.rv.positions[i].turn==='w'?1:-1;return uci(g.rv.plies[i].move)===String(g.best[i]||'')?0:Math.max(0,chance(s*g.cp[i])-chance(s*aft(g,i)));};
  const lab=(g,i)=>AG.label(E,g.rv,i);const show=(r)=>r.g.id+' '+(r.uc||'both')+' '+r.nm+(r.i>=0?' ['+lab(r.g,r.i)+' '+cost(r.g,r.i).toFixed(1)+']':'');
  const good=got.filter(r=>r.i<0||!SLIP.test(lab(r.g,r.i)));
  L.say(got.length>=40&&good.length===0,'node TC-RV53b the toughest moment named is always a move the review grades Inaccuracy or worse ('+good.length+' of '+got.length+' are not'+(good.length?': '+good.slice(0,4).map(show).join('; '):'')+')',good.slice(0,8).map(show));
  const worse=[];for(const r of got.filter(x=>x.i>=0)){let k=-1,c=cost(r.g,r.i)+0.05;for(let j=0;j<r.g.rv.plies.length;j++){if(r.uc&&r.g.rv.positions[j].turn!==r.uc)continue;if(!SLIP.test(lab(r.g,j)))continue;const d=cost(r.g,j);if(d>c){c=d;k=j;}}if(k>=0)worse.push(show(r)+' but '+AG.name(E,r.g.rv,k)+' cost '+c.toFixed(1));}
  L.say(got.length>=40&&worse.length===0,'node TC-RV53c and no other slip of that side cost more winning chances, counted here ('+worse.length+' of '+got.length+(worse.length?': '+worse.slice(0,4).join('; '):'')+')',worse.slice(0,8));
  const decided=(r)=>{const g=r.g,s=g.rv.positions[r.i].turn==='w'?1:-1,R=g.rv.headers.Result;const lost=R===(s>0?'0-1':'1-0');if(!lost||s*g.cp[r.i]<=-150||s*aft(g,r.i)>-300)return false;for(let k=r.i+2;k<g.cp.length;k++)if(s*g.cp[k]>-150)return false;return true;};
  const said=got.filter(r=>/\(a game-deciding swing\)/.test(r.t)),wrong=got.filter(r=>r.i>=0&&/\(a game-deciding swing\)/.test(r.t)!==decided(r));
  L.say(said.length>=5&&got.length-said.length>=5&&wrong.length===0,'node TC-RV53d "a game-deciding swing" is said of a move exactly where that side was not clearly behind before it, was lost after it, never got back and lost ('+said.length+' of '+got.length+' takes say it; wrong: '+(wrong.map(show).slice(0,5).join('; ')||'none')+')',wrong.slice(0,8).map(show));
  {const g=byId.get('g5-long-endgame'),t=take(Object.assign({},g.rv,{cut:{after:120},summary:Object.assign({},g.rv.summary)}),null);L.say(t==='Most trouble came in the endgame. The toughest moment was 56.f5 (about 2.8 pawns).','node TC-RV53d (must not) of the same game read only part of the way nothing is called game-deciding: "'+t+'"',t);}
  {const g=byId.get('g7-stalemate');for(const uc of [null,'w','b']){const t=take(g.rv,uc),want=STALE[uc||''];L.say(t.indexOf(want)===0,'node TC-RV53e the stalemate is said first, '+(uc?'his side '+uc:'no side')+': "'+t.slice(0,120)+'..."'+(t.indexOf(want)===0?'':' - expected it to start "'+want+'"'),t);}
    const others=rows.filter(r=>r.g.id!=='g7-stalemate'&&/stalemate/i.test(r.t));L.say(rows.length>=48&&others.length===0,'node TC-RV53e (must not) no other game speaks of a stalemate ('+others.length+' of '+rows.filter(r=>r.g.id!=='g7-stalemate').length+')',others.map(show));
    let q=E.fromFEN('k7/P7/2K5/8/8/8/8/8 w - - 0 1');const m=E.getLegal(q).find(x=>uci(x)==='c6b6');const q2=E.makeMove(q,m);const one={analysis:[{cls:{label:'Best'},loss:0,wdrop:0,evalBefore:0,evalAfter:0,bestSan:''}],plies:[{san:'Kb6',move:m}],positions:[q,q2],plyBase:0,headers:{Result:'1/2-1/2'},summary:{book:0,w:{moves:1},b:{moves:1}}};const t=take(one,null);
    L.say(E.getStatus(q2)==='stalemate'&&t==='Drawn by stalemate: 1.Kb6 left Black no legal move. A clean game on both sides.','node TC-RV53e (must still) a stalemate that threw nothing away says only who had no move: "'+t+'"',t);}
  for(const [id,want,was] of HIS){const g=byId.get(id),t=g?take(g.rv,g.uc):'';L.say(!!g&&t.indexOf(want)>=0,'node TC-RV53f his game '+id+' ('+was+'): "'+(/The toughest moment was[^(]*?(?:\([^)]*\)\.|\.(?= |$))/.exec(t)||[t.slice(0,90)])[0]+'"'+(t.indexOf(want)>=0?'':' - expected "'+want+'"'),t);}
  if(process.env.CT_G444_NODE_ONLY){L.note('444 NARROWED by CT_G444_NODE_ONLY: the node lines only - the screen lines did NOT run');return;}
  // ── THE SCREEN ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const read=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="sum-coach-txt"]')].find(x=>x.getBoundingClientRect().width>1);if(!e)return null;const r=e.getBoundingClientRect(),rg=document.createRange();rg.selectNodeContents(e);const q=rg.getBoundingClientRect();
    return {t:(e.innerText||'').replace(/\s+/g,' ').replace(/^Coach.s take\s*/,'').trim(),l:r.left,r:r.right,top:r.top,b:r.bottom,ink:{l:q.left,r:q.right,t:q.top,b:q.bottom},vw:innerWidth,more:!![...document.querySelectorAll('[data-ct="sum-coach-more"]')].find(x=>x.getBoundingClientRect().width>1)};});
  RV.keepGradeOpen(true);
  for(const geo of (process.env.CT_G444_GEOS||'kunal761,se,w812h375').split(',')){const G=geo+' ';
    for(const id of ['g5-long-endgame','g7-stalemate']){const want=take(byId.get(id).rv,null);
      const b=await L.launch(L.geoOpts({geo,store:{ct_pool:'3',ct_evalcache:AG.cache([id])},name:'g444-'+geo+'-'+id.slice(0,2)}));await b.open();let r0=null,r1=null,st=null;
      try{await RV.importPgn(b,AG.pgn(id),60000);st=await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{path:r.engine.path,plies:r.plies.length}:null;});r0=await read(b);if(r0&&r0.more){await b.tapCt('sum-coach-more',300);}r1=await read(b);}catch(e){L.note(G+id+' '+String(e).slice(0,160));}
      L.say(!!st&&st.path==='cache'&&!!r1,G+'TC-RV53g PRECONDITION '+id+' opened on its summary from its recorded engine numbers (path '+(st&&st.path)+', '+(st&&st.plies)+' half moves)',st);
      L.say(!!r1&&r1.t===want&&(id==='g5-long-endgame'?/toughest moment was 56\.f5 \(a game-deciding swing\)/.test(r1.t):r1.t.indexOf(STALE[''])===0),G+'TC-RV53g '+id+': Coach\'s take reads "'+(r1&&r1.t)+'"',r1&&r1.t);
      L.say(!!r1&&r1.ink.l>=r1.l-0.5&&r1.ink.r<=r1.r+0.5&&r1.ink.b<=r1.b+1&&r1.l>=-0.5&&r1.r<=r1.vw+0.5,G+'TC-RV53g '+id+': opened, the whole take is in its box and on the screen ('+(r1?Math.round(r1.l)+'..'+Math.round(r1.r)+' of '+r1.vw+', text to '+Math.round(r1.ink.b)+' in '+Math.round(r1.b):'none')+')',r1);
      if(process.env.CT_G444_SHOT)await b.shot(process.env.CT_G444_SHOT+'-'+geo+'-'+id.slice(0,2)).catch(()=>{});
      if(id==='g5-long-endgame'&&geo!=='w812h375'){let mv=null;try{await RV.startReview(b);const i=byId.get(id).rv.plies.findIndex((p,k)=>AG.name(E,byId.get(id).rv,k)==='56.f5');await RV.goPly(b,i+1);await b.page.waitForTimeout(450);mv=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-move-line"]')].find(x=>x.getBoundingClientRect().width>1);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});}catch(e){L.note(G+'56.f5 '+String(e).slice(0,160));}
        L.say(!!mv&&/\bf5 \?(?![?!])/.test(mv),G+'TC-RV53g the move it names carries the Mistake mark, a single ?, on its own screen ("'+mv+'"; the word itself is dropped where the row is narrow)',mv);}
      L.say(b.errs.length===0,G+'TC-RV53h '+id+': zero app errors',b.errs.slice(0,3));await b.close();}}
},'444-coachs-take-names-the-real-toughest-moment');
