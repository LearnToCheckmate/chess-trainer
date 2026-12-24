'use strict';
/* First steps (LS30, LS31): the ten lessons, words and positions. Which squares and moves are right is NOT here: it comes from the app's own move rules.
   k  the kind of step
      sq     tap the named squares, one after another (ask)                    line   one tap on a file, a rank or a diagonal; the whole line lights up
      men    tap his own pieces by name, one kind after another (ask)           reach  tap every square the piece on `at` can go to
      can    tap every piece that passes a test: 'move' (his pawns that can move), 'take' (black pieces that `at` can take), 'check' (what gives check)
      go     bring the piece on `at` to the star on `to` (promo: it becomes a queen there)
      do     one move that passes a test: 'take', 'most', 'free', 'out', 'check', 'mate', 'castle', 'passing'
      tell   checkmate or stalemate: tap the piece that gives check, or the black king when none does (boards, one after another)
      play   play on against the app's king to checkmate
   then      a line to read when the step is done; it waits for Go on. A step without one goes on by itself after a second.
   words     the chess words explained there for the first time */
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
module.exports=[
 {n:'The board and the squares',steps:[
  {k:'sq',fen:'8/8/8/8/8/8/8/8',head:'The board',txt:'The board has 64 squares. Each one has a name: its letter is at the bottom, its number at the side. Tap e4.',ask:['e4'],hint:'Find the e at the bottom, then go up to the 4.',words:'board, square'},
  {k:'sq',fen:'8/8/8/8/8/8/8/8',head:'Names',txt:'First comes the letter, then the number. Tap {sq}.',ask:['c6','g2','a7'],hint:'Find the {f} at the bottom, then go up to the {r}.'},
  {k:'line',fen:'8/8/8/8/8/8/8/8',line:'d',head:'Files',txt:'A line of squares from the bottom to the top is a file. Tap any square of the d-file.',hint:'Every square whose name begins with d.',words:'file'},
  {k:'line',fen:'8/8/8/8/8/8/8/8',line:'3',head:'Ranks',txt:'A line from one side to the other is a rank. Tap any square of the 3rd rank.',hint:'Every square whose name ends in 3.',words:'rank'},
  {k:'line',fen:'8/8/8/8/8/8/8/8',line:'a1h8',head:'Diagonals',txt:'A slanting line is a diagonal. All its squares have one color. One runs from a1 to h8. Tap any square on it.',hint:'It starts in the corner on a1 and goes from corner to corner.',words:'diagonal'},
  {k:'men',fen:START,head:'The pieces',ask:[['k','Every game begins like this. You play White, and White moves first. Your king is on e1. Tap it.'],['q','Your queen stands beside it, on d1. Tap it.'],['r','Two rooks stand in the corners. Tap both.'],['n','Next to the rooks stand two knights. Tap both.'],['b','And then two bishops. Tap both.']],hint:'Your pieces are the white ones.',then:'The eight in front of them are pawns. All of them together are called the pieces.',words:'White, Black, king, queen, rook, knight, bishop, pawn, piece'}],
  end:'You can find any square now, and you know the pieces by name.'},
 {n:'Rook, bishop and queen',steps:[
  {k:'reach',fen:'8/8/8/8/3R4/8/8/8',at:'d4',head:'The rook',txt:'The rook goes in a straight line, along a file or a rank, as far as it likes. Tap every square it can reach.',hint:'All of the d-file and all of the 4th rank. Tap the end of a line, and the squares on the way count too.'},
  {k:'go',fen:'8/8/8/8/8/8/R7/8',at:'a2',to:'f7',head:'Move the rook',txt:'Now move it: tap the rook, then a square. Bring it to the square with the star, in as few moves as you can.',hint:'First get to the 7th rank or to the f-file.'},
  {k:'reach',fen:'8/8/8/8/4B3/8/8/8',at:'e4',head:'The bishop',txt:'The bishop goes along the diagonals, as far as it likes. Tap every square it can reach.',hint:'Two slanting lines cross where it stands. Follow both of them to the edge.',then:'Every one of them is light. A bishop stays on its color for the whole game.'},
  {k:'go',fen:'8/8/8/8/8/8/8/5B2',at:'f1',to:'b7',head:'Move the bishop',txt:'Bring it to the star in as few moves as you can.',hint:'Look where the diagonals from f1 and from b7 cross.'},
  {k:'reach',fen:'8/8/8/8/3Q4/8/8/8',at:'d4',head:'The queen',txt:'The queen goes like a rook and like a bishop. No piece can do more. Tap every square it can reach.',hint:'Eight lines: four straight and four slanting.'},
  {k:'reach',fen:'8/8/8/8/3P4/5N2/2P5/3Q1B2',at:'d1',head:'In the way',txt:'Rook, bishop and queen cannot jump. Here your own pieces stand in the way. Tap every square the queen can reach.',hint:'Each line stops in front of your own piece.'}],
  end:'Rook, bishop and queen go far. The king does not.'},
 {n:'The king',steps:[
  {k:'reach',fen:'8/8/8/3K4/8/8/8/8',at:'d5',head:'The king',txt:'The king goes to any square next to it, and no further. Tap every square it can reach.',hint:'Straight or slanting, but only one step.'},
  {k:'go',fen:'8/8/8/8/8/8/8/4K3',at:'e1',to:'b4',head:'A short walk',txt:'Bring the king to the star in as few moves as you can.',hint:'A slanting step takes you over and up in one move.'},
  {k:'reach',fen:'3r4/8/8/8/4K3/8/8/8',at:'e4',head:'Not safe',txt:'The king may not go to a square that a black piece can reach. Tap every square that is safe for it.',hint:'The black rook can reach every square of the d-file.'},
  {k:'go',fen:'3r4/8/8/4K3/3P4/8/8/8',at:'e5',to:'c5',head:'Past the rook',txt:'Your pawn stands in the rook\'s way. Use that: bring the king to the star, and keep it safe.',hint:'Behind your pawn the d-file is safe.'},
  {k:'reach',fen:'8/8/4k3/8/4K3/8/8/8',at:'e4',head:'Two kings',txt:'One king may never stand next to the other. Tap every square your king can reach.',hint:'The black king reaches the squares next to it too. Stay off those.'}],
  end:'Look after your king. When it is caught, the game is lost.'},
 {n:'The knight',steps:[
  {k:'reach',fen:'8/8/8/8/4N3/8/8/8',at:'e4',head:'The knight',txt:'The knight jumps in the shape of an L, over anything in its way. Tap every square it can reach.',hint:'Two squares in a line, then one to the side.',then:'It stood on a light square, and every one of these is dark. With each jump the color changes.'},
  {k:'reach',fen:'8/8/8/8/8/8/8/N7',at:'a1',head:'In the corner',txt:'Near the edge it has less room. Tap every square it can reach from here.',hint:'Two squares in a line, then one to the side.'},
  {k:'reach',fen:START,at:'b1',head:'Over the others',txt:'No other piece can jump. This is how a game begins. Tap every square the knight on b1 can reach.',hint:'It jumps over the pawns in front of it.'},
  {k:'go',fen:'8/8/8/8/8/8/8/1N6',at:'b1',to:'f4',head:'One L after another',txt:'Bring it to the star in as few moves as you can.',hint:'Work back from the star: from which squares can a knight jump to f4?'}],
  end:'That was the hardest one. Now the smallest.'},
 {n:'The pawn, and becoming a queen',steps:[
  {k:'reach',fen:'8/8/8/8/8/8/4P3/8',at:'e2',head:'The pawn',txt:'The pawn goes one square straight ahead. From where it starts it may also go two. Tap every square it can reach.',hint:'Straight ahead, on the e-file.'},
  {k:'can',test:'move',fen:'8/8/4p3/4P3/2P5/n7/P5P1/8',head:'Stopped',txt:'A pawn never goes back, and a piece right in front of it stops it. Tap every white pawn that can move.',hint:'Look at the square in front of each pawn. It must be empty.'},
  {k:'go',fen:'8/8/1P6/8/8/8/8/8',at:'b6',to:'b8',promo:1,head:'The last rank',txt:'A pawn that gets to the last rank becomes another piece. Bring it there and choose a queen.',hint:'Two steps straight ahead.',then:'This is called promotion. Nearly everybody takes a queen, because no piece can do more.',words:'promotion'},
  {k:'go',fen:'8/8/3p4/1p1P2P1/1P6/8/8/8',at:'g5',to:'g8',promo:1,any:1,head:'A free way',txt:'Only one of these pawns has a free way to the last rank. Find it and make a queen.',hint:'Two of them have a black pawn right in front.'}],
  end:'Now you know how every piece moves. Next you learn to take.'},
 {n:'Taking, and what each piece is worth',steps:[
  {k:'do',test:'take',fen:'8/3n4/8/8/8/8/3R4/8',head:'Taking',txt:'You take a black piece by moving onto its square. It leaves the board. Take the knight with your rook.',hint:'The knight stands on d7, on the same file as your rook.',words:'take'},
  {k:'can',test:'take',at:'d4',fen:'3r3b/b5n1/8/8/3Q1pn1/1p6/8/8',head:'What can it take?',txt:'On each of its lines the queen can take the first black piece. Tap every piece it can take.',hint:'Follow the queen\'s lines one by one. What stands behind another piece is safe.'},
  {k:'can',test:'take',at:'e4',fen:'8/8/8/3pbn2/4P3/8/8/8',head:'The pawn takes',txt:'A pawn goes straight ahead, but it takes diagonally: one square, to the left or the right. Tap what it can take.',hint:'Not the piece right in front of it.'},
  {k:'do',test:'most',fen:'8/2r1b3/1p6/3N4/5n2/8/8/8',head:'What it is worth',txt:'A pawn is worth 1, a knight 3, a bishop 3, a rook 5 and a queen 9. Take the piece that is worth the most.',hint:'Your knight can take a rook, a bishop, a knight or a pawn.'},
  {k:'do',test:'free',fen:'8/2p5/3p4/1p5n/b7/8/8/3Q4',head:'Look first',txt:'Before you take, look: can a black piece take back? Take the one that nothing guards.',hint:'A black pawn guards the squares diagonally ahead of it.',words:'guard, take back'}],
  end:'Look first: what do you win, and what can you lose?'},
 {n:'Check, and three ways out of it',steps:[
  {k:'can',test:'check',fen:'r5k1/8/8/2b5/4n3/8/6PP/6K1',head:'Check',txt:'If a black piece could take your king next, your king is in check. Tap the piece that gives check.',hint:'Which of the black pieces can reach g1?',words:'check'},
  {k:'do',test:'out',fen:'4r1k1/8/8/8/8/8/8/4K3',head:'One: step away',txt:'You must get out of check at once. The first way: the king goes to a safe square.',hint:'Off the e-file: the rook can reach all of it.'},
  {k:'do',test:'out',fen:'6k1/8/8/8/8/3B4/5PPP/r5K1',head:'Two: put a piece between',txt:'Here the king has no safe square. The second way: put your bishop between the rook and the king.',hint:'The bishop can get to f1 or to b1.'},
  {k:'do',test:'out',fen:'6k1/8/8/8/8/3N4/5PPP/4r1K1',head:'Three: take it',txt:'The third way: take the piece that gives check.',hint:'Your knight is one jump away from e1.'},
  {k:'do',test:'out',fen:'4r1k1/8/8/1B6/8/6N1/3P4/4K3',head:'You choose',txt:'Check again, and here all three ways are open. Get out of it as you like.',hint:'Your bishop can take the rook. The knight or the bishop can go between.'},
  {k:'do',test:'check',fen:'4k3/8/8/8/3N4/8/3B1PPP/R5K1',head:'Your turn',txt:'Now give check yourself: move a piece so that it could take the black king next.',hint:'Look at the rook. The black king is on the 8th rank and on the e-file.'}],
  end:'There are three ways out of check. When none is left, it is checkmate.'},
 {n:'Checkmate and stalemate',steps:[
  {k:'do',test:'mate',fen:'6k1/5ppp/8/8/8/8/8/R5K1',head:'Checkmate',txt:'Check with no way out is checkmate, and the game is won. Give checkmate in one move.',hint:'The black king is shut in by its own pawns.',words:'checkmate'},
  {k:'do',test:'mate',fen:'4k3/8/4K3/2Q5/8/8/8/8',head:'Queen and king',txt:'People also say mate. Here your king guards the squares in front of the black king. Find the mate with the queen.',hint:'The queen may go right next to the black king when your own king guards it.',words:'mate'},
  {k:'do',test:'mate',fen:'7k/8/5K2/8/8/8/8/6Q1',head:'Stalemate',txt:'No move left, but not in check: that is stalemate, a draw. Nobody wins. Do not let it happen here, find the mate.',hint:'Put the queen right next to the king, where your own king guards it.',words:'stalemate, draw'},
  {k:'tell',boards:['7k/5K2/6Q1/8/8/8/8/8','R5k1/5ppp/8/8/8/8/8/6K1','k7/2Q5/2K5/8/8/8/8/8','7k/6Q1/5K2/8/8/8/8/8'],head:'Which is it?',txt:'Black has no move left. Tap the white piece that gives check. If none does, tap the black king.',hint:'Could one of your pieces take the black king next?'}],
  end:'Checkmate wins the game. Stalemate is only a draw.'},
 {n:'Castling and en passant',steps:[
  {k:'do',test:'castle',fen:'4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1',head:'Castling',txt:'The king goes two squares toward the rook, and the rook lands on its other side. Both in one move. King to g1.',hint:'Tap the king, then g1. The rook goes by itself.',words:'castling'},
  {k:'do',test:'castle',fen:'4k3/8/8/8/8/8/PPP5/R3K3 w Q - 0 1',head:'The other side',txt:'It works on this side too, and again the king goes two squares. Castle with the rook on a1.',hint:'Tap the king, then c1.'},
  {k:'do',test:'castle',fen:'4k3/8/b7/8/8/8/P4PPP/R3K2R w KQ - 0 1',head:'Not always',txt:'The king may not pass a square that Black can reach, and the bishop can reach f1. Castle on the other side.',hint:'Tap the king, then c1.',then:'You also may not castle out of check, with a piece in between, or after the king or that rook has moved.'},
  {k:'do',test:'passing',fen:'4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1',head:'En passant',txt:'Black\'s pawn has just gone from d7 to d5. You may take it as if it had gone only one square. Move your pawn to d6.',hint:'Tap your pawn on e5, then d6.',then:'This is called en passant, French for "in passing". You can do it only right away, on your next move.',words:'en passant'}],
  end:'Now you know every move there is.'},
 {n:'Your first mate: king and queen',steps:[
  {k:'do',test:'mate',fen:'3k4/8/3K4/8/8/8/6Q1/8',head:'The last move',txt:'The black king is on the edge, and yours stands in front of it. Give checkmate in one move.',hint:'Go to the 8th rank, away from the king.'},
  {k:'play',fen:'3k4/6Q1/8/8/4K3/8/8/8',head:'Bring your king',txt:'The queen holds the black king on the edge, but alone it cannot give mate. Bring your king. Black moves too.',hint:'Walk your king to the 6th rank, in front of the black king.'},
  {k:'play',fen:'8/8/8/4k3/8/8/8/3QK3',head:'The whole way',txt:'Put the queen a knight\'s jump away from the black king, and follow it to the edge. Then bring your king.',hint:'A knight\'s jump away, the queen is safe, and the king has to give way.',then:'Checkmate! With an extra queen you can win a game now.'}],
  end:'That was the last lesson. Next comes your first opening: the Italian Game.'}
];
