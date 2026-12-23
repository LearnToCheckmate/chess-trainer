// gates/drive/showcase.js - THE APP'S OWN SCREENS FOR THE SHOP WINDOWS: the front page of the website (site/pictures.js, WB2) and the stores' pictures (WB10). [batch 18 #557, B3]
// Each entry of SCREENS takes a launched and opened `b` (gates/lib.js) and leaves the app on one finished screen, reached the way a player reaches it. The game is made up and so are its
// players: GAME is the oldest trap in the lessons, a queen given up for a mate in seven moves, played by nobody in particular. NO REAL PERSON'S NAME IS IN A PICTURE: said(b) reads
// everything on the screen and refuses a name from REAL (famous players, whose names also stand in some openings), an address or an @name.
'use strict';
const R=require('./review'),LS=require('./lesson'),Z=require('./puzzles'),P=require('./play');
const GAME='[Event "Example game"]\n[White "Robin"]\n[Black "Sam"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5# 1-0';
// a player who has been here before, with nothing of anybody's in it
const STORE={ct_pool:'3',ct_demodone:'1',ct_lastlesson:'0'};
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
};
module.exports={GAME,STORE,REAL,SCREENS,said};
