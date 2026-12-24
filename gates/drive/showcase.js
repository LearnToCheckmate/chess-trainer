// gates/drive/showcase.js - THE APP'S OWN SCREENS FOR THE SHOP WINDOWS: the front page of the website (site/pictures.js, WB2) and the stores' pictures (store/pictures.js, WB10).
// [batch 18 #557, seat B3; jobs/a-front-page-for-the-website-2026-12-23 and jobs/store-pictures-made-by-script-2026-12-23]
// Each entry of SCREENS takes a launched and opened `b` (gates/lib.js) and leaves the app on one finished screen, reached the way a player reaches it.
//
// THE EXAMPLE GAME IS MADE UP, AND SO ARE ITS PLAYERS. GAME is the oldest trap of the lessons: on move 5 White leaves the queen to be taken, and when Black takes it White
// mates in two more moves. It is the game of the picture he picked look A from (question 298). Robin and Sam are nobody. NO REAL PERSON IS IN A PICTURE: said(b) reads the
// words a person sees on the screen and refuses a player's name from REAL, an address or an @name.
// AN OPENING'S NAME IS A WORD OF CHESS, NOT A PERSON IN THE PICTURE [the lead's ruling of 24 Dec 2026: the rules are about the app's name as pixels and about his own
// address and phone number; the picture he picked says "Philidor Defense"]. So the names the app itself gives openings (its book and its lessons, read out of chess.jsx)
// are taken out of the words before the check: "Philidor Defense" under a game passes, a player called Philidor does not.
'use strict';
const fs=require('fs'),path=require('path');const R=require('./review'),LS=require('./lesson'),Z=require('./puzzles'),P=require('./play');
const GAME='[Event "Example game"]\n[White "Robin"]\n[Black "Sam"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5# 1-0';
const GAME_PLIES=13,THE_MOVE=9;   // 5.Nxe5 is the ninth move played: the queen is left to be taken
// a player who has been here before, with nothing of anybody's in it.
// Three missed moves to practice, the newest first: Sam's fifth move of GAME, which takes the queen and is mated (taking the knight was right), and two made-up forks.
const CARD=(ts,o)=>({label:'Blunder',ts,last:null,typeV:2,...o});
const MISSED=[
  CARD(1791000009000,{fen:'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5',uci:'d6e5',played:'Bxd1',why:'Taking the queen allows mate in two.',hint:'The knight on e5 can be taken.',wc:{g:'Blunder',drop:60},type:'mate'}),
  CARD(1791000005000,{fen:'r3k2r/ppp2ppp/8/3N4/8/8/PPP2PPP/R3K2R w - - 0 15',uci:'d5c7',played:'Rd1',why:'The knight on c7 attacks the king and the rook.',hint:'The knight can attack two pieces at once.',wc:{g:'Blunder',drop:25},type:'fork'}),
  CARD(1791000001000,{fen:'4k3/pp3ppp/3n1r2/8/4P3/5P2/PPP3PP/6K1 w - - 0 24',uci:'e4e5',played:'Kf2',why:'The pawn on e5 attacks the knight and the rook.',hint:'A pawn can attack two pieces at once.',wc:{g:'Blunder',drop:25},type:'fork'})];
const STORE={ct_pool:'3',ct_demodone:'1',ct_lastlesson:'0',ct_mymistakes:MISSED};
// the road of puzzles: the first rank's ten and four of the second's, by the app's own ranks (the lines of chess.jsx that make them, run as they stand); two of today's three done.
// None of the few written by hand (their ids begin with c): PZ24 brought some down a rank and counts them in both
const ROAD_IDS=(()=>{try{const S=fs.readFileSync(path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n'),a=S.findIndex(l=>l.startsWith('const PUZZLES=[')),b=S.findIndex(l=>l.startsWith('const PZ_TIERS='));
    const T=Function(S.slice(a,b+1).join('\n')+';return PZ_TIERS;')();return T[0].ids.filter(i=>/^g/.test(i)).slice(0,10).concat(T[1].ids.slice(0,4));}catch(e){return Array.from({length:14},(_,i)=>'g'+i);}})();
const ROAD={solved:Object.fromEntries(ROAD_IDS.map(id=>[id,1])),streak:4,streakAt:Date.now(),best:6,xp:280,online:0,onlineIds:{}};
const REAL=/\b(Morphy|Anderssen|Steinitz|Lasker|Capablanca|Alekhine|Euwe|Botvinnik|Smyslov|Tal|Petrosian|Spassky|Fischer|Karpov|Kasparov|Kramnik|Anand|Carlsen|Ding|Gukesh|Nakamura|Caruana|Polgar|Philidor|Ruy|L[oó]pez|R[eé]ti|Nimzowitsch|Najdorf|Marshall|Pirc|Petroff|Caro|Kann|Evans|Greco|Damiano|Lucena|Vancura|L[eé]gal|Boden|Stamma|Bird|Budapest|Benko|Benoni|Alapin|Rubinstein|Tarrasch|Chigorin|Zukertort|Larsen|Blackburne|Staunton|Stafford|Cochrane|Schliemann|Smith|Morra|Traxler|Lange|G[oö]ring|Albin|Jerome|Rousseau|Ponziani|Tennison|Blumenfeld|Gr[uü]nfeld|Englund|Grob|Horwitz|Barnes|Winawer|Colle|Torre|Trompowsky|Veresov|Richter|Rauzer|Sveshnikov|Kalashnikov|Taimanov|Paulsen|Owen|Mieses|Sokolsky|Polugaevsky|Kunal|Jsmiller|DukeKarl)\b|@|https?:/i;
// the names the app gives openings: its book (BOOK_NAMES), its opening lessons (OPEN_AT) and the lessons it names beside them (RELATED), the longest first
const OPENINGS=(()=>{try{const s=fs.readFileSync(path.join(__dirname,'..','..','chess.jsx'),'utf8'),names=new Set();
  const b=/const BOOK_NAMES="([^"]*)"/.exec(s);if(b)for(const n of b[1].split('|'))if(n){names.add(n);for(const part of n.split(/ · |: /))names.add(part);}
  for(const re of [/const OPEN_AT=(\{[^}]*\})/,/const RELATED=(\{[^;]*?\});/]){const m=re.exec(s);if(m){const o=JSON.parse(m[1]);for(const k of Object.keys(o)){names.add(k);for(const part of k.split(/ · |: /))names.add(part);if(Array.isArray(o[k]))o[k].forEach(x=>names.add(x));}}}
  return [...names].filter(n=>n.length>3).sort((a,b)=>b.length-a.length);}catch(e){return [];}})();
// the first real person's name in a text, when there is one: a match of REAL once the openings' names are out
const realIn=(t)=>{let x=String(t||'');for(const n of OPENINGS)x=x.split(n).join(' ');return REAL.exec(x);};
// THE WORDS A PERSON SEES, on one line: every piece of text whose middle is on the screen (down to `h` points from the top when h is given) and is the topmost thing there. The
// app keeps several screens mounted at once (CLAUDE.md), so the page's whole text would also hold the list under an open lesson, with every opening's name in it, and a
// picture does not show that. It looks twice: at what a finger would meet, and at what is painted over that and lets a finger through (the grade's name on the board), where
// it is not faded out. Throws when one of the words is a real person's.
const PAINTED=(h)=>{const all=[],H=Math.min(innerHeight,h||innerHeight),w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t)continue;const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName))continue;
    const g=document.createRange();g.selectNodeContents(n);const at=[];
    for(const r of g.getClientRects()){if(r.width<1||r.height<1)continue;const x=r.left+r.width/2,y=r.top+r.height/2;if(x>=0&&y>=0&&x<innerWidth&&y<H)at.push([x,y]);}
    if(at.length)all.push({t,p,at,seen:false});}
  const look=(more)=>{for(const o of all)if(!o.seen)o.seen=o.at.some(([x,y])=>{const e=document.elementFromPoint(x,y);return !!e&&(e===o.p||o.p.contains(e)||(!more&&e.contains(o.p)));})&&(!more||(()=>{for(let e=o.p;e;e=e.parentElement)if(+getComputedStyle(e).opacity<0.1)return false;return true;})());};
  look(false);const s=document.createElement('style');s.textContent='*{pointer-events:auto!important}';document.head.appendChild(s);look(true);s.remove();
  return all.filter(o=>o.seen).map(o=>o.t).join(' ');};
async function said(b,what,h){const t=await b.page.evaluate(PAINTED,h||0);const m=realIn(t);if(m)throw new Error(what+': "'+m[0]+'" is on the screen: "'+t.slice(Math.max(0,m.index-30),m.index+40)+'"');return t;}
// the example game reviewed: on its summary (ply null) or on one of its moves
async function review(b,ply){
  if(b._ctReview!=='showcase'){R.shareAnalysis(true);await R.importPgn(b,GAME,120000);b._ctReview='showcase';}
  if(ply==null){if(!(await R.onSummary(b))){await b.tapCt('rev-back',500);}await b.settle(500);
    // Coach's take whole: the summary shows two lines of it and a "more" to tap, and a picture that ends "The toughest moment was 5......" tells nobody anything
    if(await b.page.locator('[data-ct="sum-coach-more"][aria-expanded="false"]').count())await b.tapCt('sum-coach-more',400);return;}
  await R.startReview(b);await R.goPly(b,ply);
  // the engine finds the three best moves while he looks: a picture taken before that has three empty cards
  await b.page.waitForFunction(()=>{const e=[...document.querySelectorAll('[data-ct="rev-lines"]')].find(x=>x.getBoundingClientRect().width>1);return !e||e.getAttribute('data-state')!=='pending';},null,{timeout:40000}).catch(()=>{throw new Error('the three best moves did not come within 40 seconds');});
  await b.settle(1500);
}
const SCREENS={
  summary:async(b)=>{await review(b,null);},
  review:async(b)=>{await review(b,THE_MOVE);},
  puzzle:async(b)=>{await Z.states['train'](b);await b.settle(600);},
  hint:async(b)=>{await Z.states['train-hint'](b);await b.settle(700);},
  lesson:async(b)=>{await LS.states['demo-m4'](b);await LS.fwd(b,1);await b.settle(900);},   // the first opening lesson, five moves in
  play:async(b)=>{await P.states['cpu-4ply'](b);await b.settle(900);},
  mistakes:async(b)=>{await b.home();await b.tile('Review');await b.settle(700);await b.page.locator('[data-ct="mistakes-tile"]').last().scrollIntoViewIfNeeded();await b.tapCt('mistakes-tile',1800);await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1300);},
  road:async(b)=>{await b.page.evaluate((r)=>{const d=new Date(),date=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');localStorage.setItem('chesstrainer.progress.v1',JSON.stringify(r));
      localStorage.setItem('ct_daily',JSON.stringify({date,count:2,streak:4}));localStorage.setItem('ct_daily3',JSON.stringify({date,lesson:1,puz:1}));},ROAD);await b.open();await b.tile('Puzzles');await b.settle(900);},   // the first rank done, the second under way
};
module.exports={GAME,GAME_PLIES,THE_MOVE,MISSED,STORE,REAL,OPENINGS,realIn,SCREENS,PAINTED,said,review};
