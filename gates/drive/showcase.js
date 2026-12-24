// gates/drive/showcase.js - THE APP'S OWN SCREENS FOR THE SHOP WINDOWS: the front page of the website (site/pictures.js, WB2) and the stores' pictures (store/pictures.js, WB10).
// [batch 18 #557, seat B3; jobs/a-front-page-for-the-website-2026-12-23 and jobs/store-pictures-made-by-script-2026-12-23]
// Each entry of SCREENS takes a launched and opened `b` (gates/lib.js) and leaves the app on one finished screen, reached the way a player reaches it.
//
// THE EXAMPLE GAME IS MADE UP, AND SO ARE ITS PLAYERS. GAME is an Italian Game with the oldest trap of the lessons in it: on move 6 White leaves the queen to be taken, and
// when Black takes it White mates in two more moves. Robin and Sam are nobody. NO REAL PERSON'S NAME IS IN A PICTURE: said(b) reads everything on the screen and refuses a
// name from REAL (famous players, and the people some openings are named after), an address or an @name. That is why the game goes 2...Nc6 and 3...d6: by 2...d6 the same
// trap stands in an opening that carries a person's name, and the review's summary prints the opening's name. (The picture of question 298 was drawn that way; the look he
// picked is the page's, not the game's.)
'use strict';
const R=require('./review'),LS=require('./lesson'),Z=require('./puzzles'),P=require('./play');
const GAME='[Event "Example game"]\n[White "Robin"]\n[Black "Sam"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. Nc3 Bg4 5. h3 Bh5 6. Nxe5 Bxd1 7. Bxf7+ Ke7 8. Nd5# 1-0';
const GAME_PLIES=15,THE_MOVE=11;   // 6.Nxe5 is the eleventh move played: the queen is left to be taken
// a player who has been here before, with nothing of anybody's in it.
// One missed move to practice: Sam's sixth move of GAME, which takes the queen and is mated; taking the knight was right.
const MISSED=[{fen:'r2qkbnr/ppp2ppp/2np4/4N2b/2B1P3/2N4P/PPPP1PP1/R1BQK2R b KQkq - 0 6',uci:'c6e5',label:'Blunder',played:'Bxd1',ts:1791000000000,last:null,why:'Taking the queen allows mate in two.',hint:'The knight on e5 can be taken.',wc:{g:'Blunder',drop:60},type:'mate',typeV:2}];
const STORE={ct_pool:'3',ct_demodone:'1',ct_lastlesson:'0',ct_mymistakes:MISSED};
const ROAD={solved:Object.fromEntries(Array.from({length:12},(_,i)=>['g'+i,1])),streak:4,streakAt:Date.now(),best:6,xp:240,online:0,onlineIds:{}};
const REAL=/\b(Morphy|Anderssen|Steinitz|Lasker|Capablanca|Alekhine|Euwe|Botvinnik|Smyslov|Tal|Petrosian|Spassky|Fischer|Karpov|Kasparov|Kramnik|Anand|Carlsen|Ding|Gukesh|Nakamura|Caruana|Polgar|Philidor|Ruy|L[oó]pez|R[eé]ti|Nimzowitsch|Najdorf|Marshall|Pirc|Petroff|Caro|Kann|Evans|Greco|Damiano|Lucena|Vancura|L[eé]gal|Boden|Stamma|Bird|Budapest|Benko|Benoni|Alapin|Rubinstein|Tarrasch|Chigorin|Zukertort|Larsen|Blackburne|Staunton|Stafford|Cochrane|Schliemann|Smith|Morra|Traxler|Lange|G[oö]ring|Albin|Jerome|Rousseau|Ponziani|Tennison|Blumenfeld|Gr[uü]nfeld|Englund|Grob|Horwitz|Barnes|Winawer|Colle|Torre|Trompowsky|Veresov|Richter|Rauzer|Sveshnikov|Kalashnikov|Taimanov|Paulsen|Owen|Mieses|Sokolsky|Polugaevsky|Kunal|Jsmiller|DukeKarl)\b|@|https?:/i;
// THE WORDS A PERSON SEES, on one line: every piece of text whose middle is on the screen (down to `h` points from the top when h is given) and is the topmost thing there. The
// app keeps several screens mounted at once (CLAUDE.md), so the page's whole text would also hold the list under an open lesson, with every opening's name in it, and a
// picture does not show that. Throws when one of the words is a real person's.
const PAINTED=(h)=>{const out=[],H=Math.min(innerHeight,h||innerHeight),w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t)continue;const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName))continue;
    const g=document.createRange();g.selectNodeContents(n);let seen=false;
    for(const r of g.getClientRects()){if(r.width<1||r.height<1)continue;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>=innerWidth||y>=H)continue;const e=document.elementFromPoint(x,y);if(e&&(e===p||p.contains(e)||e.contains(p))){seen=true;break;}}
    if(seen)out.push(t);}
  return out.join(' ');};
async function said(b,what,h){const t=await b.page.evaluate(PAINTED,h||0);const m=REAL.exec(t);if(m)throw new Error(what+': "'+m[0]+'" is on the screen: "'+t.slice(Math.max(0,m.index-30),m.index+40)+'"');return t;}
// the example game reviewed: on its summary (ply null) or on one of its moves
async function review(b,ply){
  if(b._ctReview!=='showcase'){R.shareAnalysis(true);await R.importPgn(b,GAME,120000);b._ctReview='showcase';}
  if(ply==null){if(!(await R.onSummary(b))){await b.tapCt('rev-back',500);}await b.settle(500);return;}
  await R.startReview(b);await R.goPly(b,ply);await b.settle(1500);
}
const SCREENS={
  summary:async(b)=>{await review(b,null);},
  review:async(b)=>{await review(b,THE_MOVE);},
  puzzle:async(b)=>{await Z.states['train'](b);await b.settle(600);},
  hint:async(b)=>{await Z.states['train-hint'](b);await b.settle(700);},
  lesson:async(b)=>{await LS.states['demo-m4'](b);await LS.fwd(b,1);await b.settle(900);},   // the first opening lesson, five moves in
  play:async(b)=>{await P.states['cpu-4ply'](b);await b.settle(900);},
  mistakes:async(b)=>{await b.home();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1300);},
  road:async(b)=>{await b.page.evaluate((r)=>localStorage.setItem('chesstrainer.progress.v1',JSON.stringify(r)),ROAD);await b.open();await b.tile('Puzzles');await b.settle(900);},   // twelve solved: the first rank done, the second under way
};
module.exports={GAME,GAME_PLIES,THE_MOVE,MISSED,STORE,REAL,SCREENS,PAINTED,said,review};
