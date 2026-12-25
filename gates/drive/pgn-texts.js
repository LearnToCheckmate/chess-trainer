'use strict';
// gates/drive/pgn-texts.js - PASTED-GAME TEXTS WHOSE MOVES ARE KNOWN, for gate 447 (batch 18 B10, RV54). Nothing here reads the app's own PGN reader.
//   TEXTS    hand-written texts, each with the moves of its main line and, for a broken one, where and why the reader must say it stopped
//   maker(E) texts made from real games: text(sans,seed) puts side lines up to three deep, comments with brackets and moves in them, codes, marks,
//            ; lines and results in side lines around the moves it is given; BREAKS[name](text) then breaks one on purpose. The truth is the list of
//            moves the text was made from. E is gates/engine-extract.js, used only to find legal moves for the side lines.
//   simple   a second reader that works another way: the comments out, then the innermost ( ) again and again until none is left, then codes, numbers
//            and marks, up to the result or the next game's tags. It is right on any well-formed text and knows nothing of a broken one.
const HD='[Event "T"]\n[White "Anna"]\n[Black "Boris"]\n[Result "1-0"]\n\n';
const A='e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 Bg5 h6 Bh4 g5 Bg3 Bg4 Nbd2 Qe7 h3 Bh5';   // the audit's main line, 20 half-moves
const TEXTS=[];const ok=(name,pgn,want)=>TEXTS.push({name,pgn,want,cut:null});const cut=(name,pgn,want,why,no)=>TEXTS.push({name,pgn,want,cut:why,no});
// -- whole games: every move, no note --
ok('audit nested',HD+'1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 (5... O-O 6. O-O (6. Bg5 h6) 6... d6) 6. Bg5 h6 7. Bh4 g5 8. Bg3 Bg4 9. Nbd2 Qe7 10. h3 Bh5 1-0',A);
ok('audit annotated',HD+'1. e4 {Best by test. [%clk 0:09:58] [%eval 0.3]} e5 (1... c5 2. Nf3 d6 (2... Nc6 3. d4) 3. d4) 2. Bc4 $1 Nc6 $6 {a natural move; see 2... Nf6} 3. Qh5 ; the threat is mate\nNf6?? (3... g6 {holds} 4. Qf3 Nf6) 4. Qxf7# {mate} 1-0','e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#');
ok('one deep',HD+'1. e4 e5 (1... c5 2. Nf3) 2. Nf3 Nc6 *','e4 e5 Nf3 Nc6');
ok('three deep',HD+'1. e4 e5 (1... c5 2. Nf3 d6 (2... Nc6 3. d4 cxd4 (3... e5 4. dxe5) 4. Nxd4) 3. d4) 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('five deep',HD+'1. e4 (1. d4 (1. c4 (1. Nf3 (1. g3 (1. b3 b6) 1... g6) 1... Nf6) 1... c5) 1... d5) 1... e5 2. Nf3 1-0','e4 e5 Nf3');
ok('two side lines in a row',HD+'1. e4 e5 (1... c5) (1... e6 2. d4) 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('comment with brackets',HD+'1. e4 {the ) and ( and [%clk 0:01:00] and 1... c5} e5 {(unclosed} 2. Nf3 {] } Nc6 1-0','e4 e5 Nf3 Nc6');
ok('side line whose comment has brackets',HD+'1. e4 e5 (1... c5 {see (a) and ) too} 2. Nf3 {(} d6) 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('comment in a comment',HD+'1. e4 {good {very} move 1... c5} 1... e5 2. Nf3 1-0','e4 e5 Nf3');
ok('a brace opened twice, closed once (as PGN reads it)',HD+'1. e4 {he { stopped} 1... e5 2. Nf3 {ok} Nc6 1-0','e4 e5 Nf3 Nc6');
ok('semicolon to the end of the line',HD+'1. e4 e5 ; 2. d4 was better (see 3. Nf3\n2. Nf3 Nc6 ; fine\n1-0','e4 e5 Nf3 Nc6');
ok('semicolon in a side line, closing on the next line',HD+'1. e4 e5 (1... c5 ; the Sicilian )\n2. Nf3) 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('semicolons between moves of a side line',HD+'1. e4 e5 (1... c5; 1... e6 2. d4) 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('percent line',HD+'1. e4 e5\n% 2. d4 a comment (\n2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('codes and marks',HD+'1. e4! $1 e5?! $6 2. Nf3!? $5$146 Nc6!! $3 3. Bb5?? a6? 1-0','e4 e5 Nf3 Nc6 Bb5 a6');
ok('marks apart',HD+'1. e4 ! e5 ?! 2. Nf3 += Nc6 = 3. Bb5 +- a6 -+ 1-0','e4 e5 Nf3 Nc6 Bb5 a6');
ok('book symbols',HD+'1. e4 \u00B1 e5 \u2A72 2. Nf3\u25A1 Nc6\u221E 3. Bb5 \u2213 1-0','e4 e5 Nf3 Nc6 Bb5');
ok('clocks after every move',HD+'1. e4 {[%clk 0:04:59.9]} 1... e5 {[%clk 0:04:59.9]} 2. Nf3 {[%clk 0:04:58]} 2... Nc6 {[%clk 0:04:57]} 1-0','e4 e5 Nf3 Nc6');
ok('evals and arrows',HD+'1. e4 { [%eval 0.17] [%cal Ge2e4,Re7e5][%csl Gd4] } 1... e5 { [%eval 0.2] } 2. Nf3 1-0','e4 e5 Nf3');
ok('dots after a side line',HD+'1. e4 (1. d4) 1... e5 2. Nf3 (2. f4) 2... Nc6 1-0','e4 e5 Nf3 Nc6');
ok('no dots after a side line',HD+'1. e4 (1. d4) e5 2. Nf3 {x} Nc6 1-0','e4 e5 Nf3 Nc6');
ok('one dot twice',HD+'1. e4 (1. d4) 1. ... e5 2. Nf3 2. ... Nc6 1-0','e4 e5 Nf3 Nc6');
ok('a result inside a comment',HD+'1. e4 {0-1? No: 1-0, or 1/2-1/2} e5 2. Nf3 (2. Qh5 {1-0}) Nc6 1-0','e4 e5 Nf3 Nc6');
ok('a result inside a side line',HD+'1. e4 e5 (1... f6 2. d4 1-0) 2. Nf3 Nc6 1/2-1/2','e4 e5 Nf3 Nc6');
ok('words after the result',HD+'1. e4 e5 2. Nf3 Nc6 1-0 Black resigns in a level position, see Bb5','e4 e5 Nf3 Nc6');
ok('words at the end, no result','1. e4 e5 2. Nf3 Nc6 White wins on time','e4 e5 Nf3 Nc6');
ok('a draw agreed','1. e4 e5 2. Nf3 Nc6 a draw agreed','e4 e5 Nf3 Nc6');
ok('gg','1. e4 e5 2. Nf3 Nc6 gg','e4 e5 Nf3 Nc6');
ok('a link at the end','1. e4 e5 2. Nf3 Nc6 https://lichess.org/abcd1234','e4 e5 Nf3 Nc6');
ok('two games',HD+'1. e4 e5 2. Nf3 Nc6 1-0\n\n'+HD.replace('Anna','Zoe')+'1. d4 d5 2. c4 e6 0-1','e4 e5 Nf3 Nc6');
ok('two games, the first with no result',HD+'1. e4 e5 2. Nf3\n\n'+HD+'1. d4 d5 0-1','e4 e5 Nf3');
ok('two games, no tags','1. e4 e5 2. Nf3 Nc6 1-0\n1. d4 d5 2. c4 1-0','e4 e5 Nf3 Nc6');
ok('no spaces','1.e4 e5 2.Nf3 Nc6 3.Bb5 a6','e4 e5 Nf3 Nc6 Bb5 a6');
ok('no numbers','e4 e5 Nf3 Nc6 Bb5 a6','e4 e5 Nf3 Nc6 Bb5 a6');
ok('numbers with no dots','1 e4 e5 2 Nf3 Nc6 3 Bb5 a6','e4 e5 Nf3 Nc6 Bb5 a6');
ok('numbers in brackets style','1) e4 e5 2) Nf3 Nc6','e4 e5 Nf3 Nc6');
ok('each half-move numbered','1. e4 2. e5 3. Nf3 4. Nc6 5. Bb5 6. a6','e4 e5 Nf3 Nc6 Bb5 a6');
ok('the number said again for Black','1. e4 1. e5 2. Nf3 2. Nc6 3. Bb5 3. a6','e4 e5 Nf3 Nc6 Bb5 a6');
ok('one wrong number','1. e4 e5 2. Nf3 Nc6 31. Bb5 a6 4. Ba4 Nf6','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6');
ok('commas','1. e4, e5 2. Nf3, Nc6','e4 e5 Nf3 Nc6');
ok('a move a line, with times','1.\ne4\n5.0s\ne5\n3.2s\n2.\nNf3\n0.1s\nNc6\n1:05','e4 e5 Nf3 Nc6');
ok('Windows lines',(HD+'1. e4 e5\n2. Nf3 Nc6 {a\nb}\n1-0').replace(/\n/g,'\r\n'),'e4 e5 Nf3 Nc6');
ok('a hard space and a hidden mark','1.\u00A0e4\u200B e5\uFEFF 2.\u00A0Nf3 Nc6','e4 e5 Nf3 Nc6');
ok('the one-character dots','1. e4 \u2026e5 2. Nf3 2\u2026Nc6 3. Bb5 3\u2026 a6','e4 e5 Nf3 Nc6 Bb5 a6');
ok('figurines','1. e4 e5 2. \u2658f3 \u265Ec6 3. \u2657b5 a6','e4 e5 Nf3 Nc6 Bb5 a6');
ok('zeros for castling','1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. 0-0 Nf6 5. d3 0-0','e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 O-O');
ok('long dash castling','1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O\u2013O Nf6','e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6');
ok('small letters castling','1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. o-o Nf6','e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6');
ok('small piece letters','1. e4 e5 2. nf3 nc6 3. Bc4','e4 e5 Nf3 Nc6 Bc4');
ok('a phone\'s capital','1. E4 e5 2. D4 exd4 3. C3','e4 e5 d4 exd4 c3');
// [RE-KEYED 25 Dec 2026, batch 18 RV71 (B46): every move is kept as the app writes it, so a check or a mate written in words has its sign; these two were kept without it]
ok('words for check','1. e4 e5 2. Qh5 Ke7 3. Qxe5 mate','e4 e5 Qh5 Ke7 Qxe5#');
ok('check written ch','1. e4 e5 2. Qh5 g6 3. Qxe5 ch Be7','e4 e5 Qh5 g6 Qxe5+ Be7');
ok('en passant written out','1. e4 a6 2. e5 d5 3. exd6 e.p. cxd6','e4 a6 e5 d5 exd6 cxd6');
ok('en passant stuck on','1. e4 a6 2. e5 d5 3. exd6e.p. cxd6','e4 a6 e5 d5 exd6 cxd6');
ok('promotion with no sign','1. a4 b5 2. axb5 a6 3. bxa6 Bb7 4. axb7 Nc6 5. bxa8Q Qxa8','a4 b5 axb5 a6 bxa6 Bb7 axb7 Nc6 bxa8=Q Qxa8');
ok('promotion in brackets','1. a4 b5 2. axb5 a6 3. bxa6 Bb7 4. axb7 Nc6 5. bxa8(N) Qxa8','a4 b5 axb5 a6 bxa6 Bb7 axb7 Nc6 bxa8=N Qxa8');
ok('promotion with a small letter','1. a4 b5 2. axb5 a6 3. bxa6 Bb7 4. axb7 Nc6 5. bxa8=q Qxa8','a4 b5 axb5 a6 bxa6 Bb7 axb7 Nc6 bxa8=Q Qxa8');
ok('text before the game','My best game this year, against Boris (club night): 1. e4 e5 2. Nf3 Nc6','e4 e5 Nf3 Nc6');
ok('text before the tags','Look at this one!\nhttps://example.org/g/12345678\n\n'+HD+'1. e4 e5 2. Nf3 1-0','e4 e5 Nf3');
ok('a remark with moves in it, not in brackets','1. e4 e5 better was 1... c5 2. Nf3 Nc6','e4 e5 Nf3 Nc6');
ok('a tag this cannot parse','[Event "Rapid "Open""]\n[White "Anna"]\n\n1. e4 e5 2. Nf3','e4 e5 Nf3');
ok('a tag with a bracket in it','[Event "Open [A] Bob"]\n[White "Anna"]\n\n1. e4 e5 2. Nf3','e4 e5 Nf3');
ok('a tag left open','[Event "Rapid\n[White "Anna"]\n[Black "Boris"]\n\n1. e4 e5 2. Nf3','e4 e5 Nf3');
ok('a tag shape inside a comment',HD+'1. e4 e5 {see [Kasparov "My games"] here} 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('all on one line','[White "Morphy"] [Black "Duke Karl / Count Isouard"] 1. e4 e5 2. Nf3 d6 1-0','e4 e5 Nf3 d6');
ok('square bracket note',HD+'1. e4 e5 [1... c5 2. Nf3 d6] 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('a set-up game','[SetUp "1"]\n[FEN "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4"]\n\n4. Ng5 d5 (4... Bc5 5. Nxf7 (5. Bxf7+ Ke7)) 5. exd5 Na5 *','Ng5 d5 exd5 Na5');
ok('a set-up game, Black first','[SetUp "1"]\n[FEN "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 5 4"]\n\n4... Nxe4 {!} (4... Bc5 5. d3) 5. Nxe4 d5 *','Nxe4 Nxe4 d5');
ok('a comment left open at the end',HD+'1. e4 e5 2. Nf3 Nc6 {and White went on to win','e4 e5 Nf3 Nc6');
ok('a bracket too many',HD+'1. e4 e5 (1... c5)) 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('a bracket too many, further on',HD+'1. e4 e5 (1... c5) 2. d4) 2. Nf3 Nc6 1-0','e4 e5 Nf3 Nc6');
ok('mate, then anything','1. f3 e5 2. g4 Qh4# 3. Kf2 what?','f3 e5 g4 Qh4#');
// -- broken games: the moves before the break, and the note says where and why --
cut('a mistyped move',HD+'1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b4 7. Bb3 d6 1-0','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1','move',6);
cut('a square that does not exist','1. e4 e5 2. Nf9 Nc6 3. Bb5','e4 e5','bad',2);
cut('a move broken off at the end','1. e4 e5 2. Nf3 Nc6 3. B','e4 e5 Nf3 Nc6','bad',3);
cut('another language\'s letters','1. e4 e5 2. Sf3 Sc6 3. Lb5 a6','e4 e5','bad',2);
cut('Russian letters','1. e4 e5 2. \u041Af3 \u041Ac6 3. \u0421b5 a6','e4 e5','bad',2);
cut('a side line never closed',HD+'1. e4 e5 (1... c5 2. Nf3 d6 2. Nf3 Nc6 3. Bb5 a6 1-0','e4 e5','(',2);
cut('a side line in a side line never closed',HD+'1. e4 e5 (1... c5 2. Nf3 d6 (2... Nc6 3. d4) 2. Nf3 Nc6 1-0','e4 e5','(',2);
cut('a comment never closed',HD+'1. e4 e5 2. Nf3 {a good move Nc6 3. Bb5 a6 1-0','e4 e5 Nf3','{',2);
cut('Black\'s move missing',HD+'1. e4 e5 2. Nf3 3. Bb5 a6 4. Ba4 Nf6 1-0','e4 e5','half',2);
cut('White\'s move missing, and Black\'s fits in its place',HD+'1. d4 d6 2. Nf3 Nc6 3. d5 4. e3 g6 1-0','d4 d6 Nf3 Nc6','half',3);
cut('a whole move missing',HD+'1. e4 e5 2. Nf3 Nc6 4. O-O Nf6 5. d3 d6 1-0','e4 e5 Nf3 Nc6','gap',3);
cut('three moves missing',HD+'1. e4 e5 2. Nf3 Nc6 6. d3 d6 7. h3 h6 1-0','e4 e5 Nf3 Nc6','gap',3);
cut('the last number jumps',HD+'1. e4 e5 2. Nf3 Nc6 4. d3 d6 1-0','e4 e5 Nf3 Nc6','gap',3);
cut('a missing move both sides could castle over','1. e4 e5 2. Nf3 Nf6 3. Bc4 Bc5 4. d3 5. O-O O-O 6. Nc3 d6','e4 e5 Nf3 Nf6 Bc4 Bc5','half',4);
cut('a null move','1. e4 e5 2. -- Nc6 3. Nf3','e4 e5','bad',2);
cut('a dropped piece','1. e4 e5 2. N@f3 Nc6','e4 e5','bad',2);
cut('a semicolon that hides the rest','1. e4 e5; 2. Nf3 Nc6; 3. Bb5 a6','e4 e5',';',2);
cut('a capture of nothing','1. e4 e5 2. Nxf3 Nc6','e4 e5','move',2);
cut('d5 that only exd5 could be','1. e4 d5 2. d5 Qxd5','e4 d5','move',2);
cut('a side line with no opening bracket',HD+'1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 5... O-O 6. O-O) 6. Bg5 h6 1-0','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3','twice',5);
cut('the game pasted twice over','1. e4 e5 2. Nf3 Nc6 1. e4 e5 2. Nf3 Nc6 3. Bb5','','twice');
cut('a word where a move was, no numbers','e4 e5 oops Nc6 Bb5','e4 e5','bad',2);
// -- nothing to play from --
TEXTS.push({name:'starts at move 12',pgn:'12. Nf3 d5 13. g3 Nf6',want:'',none:'gap'});TEXTS.push({name:'starts at move 12, one move',pgn:'12. Nf3 d5',want:'',none:'gap'});
TEXTS.push({name:'no moves',pgn:'hello there',want:'',none:null});TEXTS.push({name:'only tags',pgn:HD,want:'',none:null});TEXTS.push({name:'an empty first game',pgn:HD+'*\n\n'+HD+'1. e4 e5 1-0',want:'',none:null});TEXTS.push({name:'empty',pgn:'',want:'',none:null});

const maker=(E)=>{
  let seed=1;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};const R=(n)=>Math.floor(rnd()*n),P=(p)=>rnd()<p,pick=(a)=>a[R(a.length)];
  const san=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));
  const JUNK=['good','a natural move; see 12... Nf6','(better)','the point) is','(unclosed','1-0 was near','[%clk 0:09:58]','[%eval -0.35] [%csl Gd4]','Qxf7# wins','threatens Nd5 and 14. Bg5','; not a line','% not a line either','$14 code in words','O-O next','1/2-1/2?','e4 e5 Nf3','He said: "[White] is fine"','$1','','two\nlines (of it)'];
  const REST=['a remark (with a bracket','2. d4 was the move','threat: Qh5#','1-0','see {this','x','fine)'];
  const MARK=['','','','','!','?','!!','??','!?','?!'];
  // one line of moves from position g (ply p), n half-moves, side lines nested to `deep`
  const line=(g,p,sans,o,deep)=>{let s='',need=true;
    for(let i=0;i<sans.length;i++){const w=p%2===0,no=Math.floor(p/2)+1;const m=E.findMoveBySAN(g,sans[i]);
      s+=(w?no+'.'+(o.tight?'':' '):(need?no+'...'+(o.tight?'':' '):''))+sans[i]+pick(MARK)+(P(o.nag)?' $'+(1+R(20)):'')+' ';need=false;
      if(P(o.com)){s+='{'+pick(JUNK)+'} ';need=!o.loose||P(.5);}
      if(deep>0&&P(o.rav)){const k=1+(P(.25)?1:0);for(let q=0;q<k;q++){const alt=[];let h=g;const L=E.getLegal(h).filter(x=>san(h,x)!==sans[i]);if(!L.length)break;let mv=pick(L);const len=1+R(5);
          for(let z=0;z<len;z++){alt.push(san(h,mv));h=E.makeMove(h,mv);const M=E.getLegal(h);if(!M.length)break;mv=pick(M);}
          s+='('+(!o.std&&P(.2)?'{'+pick(JUNK)+'} ':'')+line(g,p,alt,{...o,rav:o.rav*2,semi:0},deep-1).trim()+(!o.std&&P(.1)?' '+pick(['1-0','*','0-1']):'')+') ';}need=!o.loose||P(.5);}
      if(P(o.semi)){s+='; '+pick(REST)+'\n';need=true;}
      if(P(o.nl))s+='\n';
      g=E.makeMove(g,m);p++;}
    return s;};
  const HDR=(r)=>'[Event "Club (A) {B}; night"]\n[Site "?"]\n[Date "2026.12.20"]\n[White "Anna"]\n[Black "Boris"]\n[Result "'+r+'"]\n\n';
  const text=(sans,s0,std)=>{seed=s0;const o={std,tight:P(.3),loose:P(.4),nag:pick([0,.1]),com:pick([0,.15,.4]),rav:pick([0,.08,.2]),semi:pick([0,0,.05]),nl:pick([0,.1,.2])};const r=pick(['1-0','0-1','1/2-1/2','*']);
    if(std)return HDR(r).replace(/\{B\};/,'B')+line(E.initGame(),0,sans,o,3)+'\n'+r+'\n';
    return (P(.7)?HDR(r):'')+line(E.initGame(),0,sans,o,3)+(P(.8)?r:'')+(P(.15)?'\n\n'+HDR('0-1')+'1. d4 d5 2. c4 e6 0-1':'');};
  // breaks: each takes the text and the moves, and changes the text
  const swap=(t,a,b,c)=>t.slice(0,a)+c+t.slice(b);
  const at=(t,re)=>{const h=t.indexOf('[Result')>=0?t.indexOf('\n\n')+2:0;const x=[];let m;re.lastIndex=h;while((m=re.exec(t)))x.push([m.index,m.index+m[0].length,m[0]]);return x;};
  const SANRE=/(?<![A-Za-z0-9=])(?:O-O(?:-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?)[+#]?(?![A-Za-z0-9=])/g;
  const BREAKS={
    typo:(t)=>{const x=pick(at(t,SANRE));return x&&swap(t,x[0],x[1],pick(['Nf9','Bxh','Qd','Rz4','e44','Kx','Nbb','dxe','Sf3','--','Bh0','h9']));},
    wrong:(t)=>{const x=pick(at(t,SANRE));return x&&swap(t,x[0],x[1],pick(['Ka8','Qh1','bxc3','Nxd8','a8=Q','Rxe1','Bb1','Nh1']));},
    dropMove:(t)=>{const x=pick(at(t,SANRE));return x&&swap(t,x[0],x[1],'');},
    dropPair:(t)=>{const x=at(t,/\d+\.+\s*\S+\s+(?=\d+\.)/g);const y=pick(x);return y&&swap(t,y[0],y[1],'');},
    open:(t)=>{const x=pick(at(t,/\(/g));return x&&swap(t,x[0],x[1],'');},
    shut:(t)=>{const x=pick(at(t,/\)/g));return x&&swap(t,x[0],x[1],'');},
    openB:(t)=>{const x=pick(at(t,/\{/g));return x&&swap(t,x[0],x[1],'');},
    shutB:(t)=>{const x=pick(at(t,/\}/g));return x&&swap(t,x[0],x[1],'');},
    cutOff:(t)=>t.slice(0,Math.floor(t.length*(.3+rnd()*.7))),
    words:(t)=>{const x=pick(at(t,/ (?=\d+\. ?[A-Za-z])/g));return x&&swap(t,x[0],x[1],' '+pick(['lovely stuff','better was Nf3','hmm','what a move'])+' ');},
    lineLost:(t)=>{const h=t.indexOf('[Result')>=0?t.indexOf('\n\n')+2:0;const L=t.slice(h).split('\n');if(L.length<3)return null;L.splice(R(L.length-1),1);return t.slice(0,h)+L.join('\n');},
  };
  return {text,BREAKS,reseed:(k)=>{seed=k;},pick,R,P};
};
const simple=(t)=>{const z=String(t).indexOf('\n[Event ',1);let s=(z<0?String(t):String(t).slice(0,z)).replace(/^\[[^\n]*\][ \t\r]*$/gm,' ').replace(/\{[^}]*\}|;[^\n]*|^%[^\n]*/gm,' '),p;   // a comment in braces, a ; line and a % line: whichever opens first
  do{p=s;s=s.replace(/\([^()]*\)/g,' ');}while(s!==p);
  const w=s.replace(/\$\d+/g,' ').replace(/\d+\.+/g,' ').replace(/[!?]+/g,' ').split(/\s+/).filter(Boolean);const e=w.findIndex(x=>/^(1-0|0-1|1\/2-1\/2|\*)$/.test(x));return e<0?w:w.slice(0,e);};
module.exports={TEXTS,HD,maker,simple};
