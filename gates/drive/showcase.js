// gates/drive/showcase.js - THE APP'S OWN SCREENS FOR THE SHOP WINDOWS: the front page of the website (site/pictures.js, WB2) and the stores' pictures (WB10). [batch 18 #557, B3]
// Each entry of SCREENS takes a launched and opened `b` (gates/lib.js) and leaves the app on one finished screen, reached the way a player reaches it. The game is made up and so are its
// players: GAME is the oldest trap in the lessons, a queen given up for a mate in seven moves, played by nobody in particular. NO REAL PERSON'S NAME IS IN A PICTURE: said(b) reads
// everything on the screen and refuses a name from REAL (famous players, whose names also stand in some openings), an address or an @name.
'use strict';
const R=require('./review'),LS=require('./lesson'),Z=require('./puzzles'),P=require('./play');
const GAME='[Event "Example game"]\n[White "Robin"]\n[Black "Sam"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5# 1-0';
// a player who has been here before, with nothing of anybody's in it
// one missed move to practice: Sam's fifth move of GAME, which takes the queen and is mated; taking the knight was right
const MISSED=[{fen:'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5',uci:'d6e5',label:'Blunder',played:'Bxd1',ts:1791000000000,last:null,why:'Taking the queen allows mate in two.',hint:'Which white piece can be taken for nothing?',wc:{g:'Blunder',drop:60},type:'mate',typeV:2}];
const STORE={ct_pool:'3',ct_demodone:'1',ct_lastlesson:'0',ct_mymistakes:MISSED};
const ROAD={solved:Object.fromEntries(Array.from({length:12},(_,i)=>['g'+i,1])),streak:4,streakAt:Date.now(),best:6,xp:240,online:0,onlineIds:{}};
const REAL=/\b(Morphy|Anderssen|Steinitz|Lasker|Capablanca|Alekhine|Euwe|Botvinnik|Smyslov|Tal|Petrosian|Spassky|Fischer|Karpov|Kasparov|Kramnik|Anand|Carlsen|Ding|Gukesh|Nakamura|Caruana|Polgar|Philidor|Ruy|L[oó]pez|R[eé]ti|Nimzowitsch|Najdorf|Marshall|Pirc|Petroff|Caro|Kann|Evans|Greco|Damiano|Lucena|Vancura|L[eé]gal|Boden|Stamma|Bird|Budapest|Benko|Benoni|Alapin|Rubinstein|Tarrasch|Chigorin|Zukertort|Larsen|Kunal|Jsmiller|DukeKarl)\b|@|https?:/i;
async function said(b,what){const t=await b.page.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));const m=REAL.exec(t);if(m)throw new Error(what+': "'+m[0]+'" is on the screen: "'+t.slice(Math.max(0,m.index-30),m.index+40)+'"');return t;}
async function review(b,ply){if(b._ctReview!=='showcase'){await R.importPgn(b,GAME,100000);b._ctReview='showcase';}if(ply==null){if(!(await R.onSummary(b))){await b.tapCt('rev-back',500);}await b.settle(500);return;}await R.startReview(b);await R.goPly(b,ply);await b.settle(1500);}
const SCREENS={
  summary:async(b)=>{await review(b,null);},
  review:async(b)=>{await review(b,9);},                         // 5.Nxe5: the queen is left to be taken
  puzzle:async(b)=>{await Z.states['train'](b);await b.settle(600);},
  hint:async(b)=>{await Z.states['train-hint'](b);await b.settle(700);},
  lesson:async(b)=>{await LS.states['demo-m4'](b);await LS.fwd(b,1);await b.settle(900);},   // the Italian Game, 3.Bc4
  play:async(b)=>{await P.states['cpu-4ply'](b);await b.settle(900);},
  mistakes:async(b)=>{await b.home();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1300);},   // NOT RUN YET
  road:async(b)=>{await b.page.evaluate((r)=>localStorage.setItem('chesstrainer.progress.v1',JSON.stringify(r)),ROAD);await b.open();await b.tile('Puzzles');await b.settle(900);},   // twelve solved: the first rank done, the second under way. NOT RUN YET
};
module.exports={GAME,MISSED,STORE,REAL,SCREENS,said};
