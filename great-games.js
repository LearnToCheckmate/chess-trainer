/* THE GREAT GAMES (batch 18 #557, LS45 and LS46; his yes to question 311, 24 Dec 2026). The games of the page Great games in Discover, where you take the winner's side and find the
   moves. Edit the games HERE and nowhere else.
   A FILE OF ITS OWN: the app asks for it when the page is opened (chess.jsx, gamesLoad) and not before, so app.js, lessons.js and the start of the app carry nothing of it. The service
   worker keeps it behind the app (sw.js, GAMES), so the page opens with no connection too, and asks for it again behind every new build.
   ONE ENTRY A GAME, the shelves in the order they stand here (India's come first on the page whatever stands first in this file):
     id       never changes once it has shipped: his place and what he found are kept under it
     shelf    'india' or 'classics'
     name     the title of the screen and of the row
     row      the row's second line: the players and the year ('Aronian against Anand, 2013')
     white, black, year, place   as the record has them
     side     'w' or 'b', the winner; who   the winner as the bubble names him ('Anand'); she:1   where the winner is a woman
     moves    the whole game in plain SAN, from the first move to the last, no numbers and no marks
     from     the half-move the board starts at, counted from 0 (0 is White's first move): the game gets sharp here. What stands between it and the first move to find plays by itself
     find     6 to 12 of the winner's moves, the same count
     ask      one sentence for each: what is going on before the move. The screen adds who he is and 'What did he play?'
     why      one sentence for each: why the move works. The screen adds the move's name and 'You found it.'
     ok       the other moves that are as good, by the engine (within 0.3 of its best move). A '!' behind one says it is stronger than the move that was played
     end      one line on why the game is famous
     src      the two sources that agree on the score, move for move
   Every sentence is our own words and true on the board. gates/great-games.js plays each game and asks the engine; gate 610 holds this file to it. */
window.CTGAMES=[
{id:'opera-1858',shelf:'classics',name:'The Opera Game',row:'Paul Morphy, 1858',white:'Paul Morphy',black:'Duke of Brunswick and Count Isouard',year:1858,place:'Paris',side:'w',who:'Morphy',
 moves:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',
 from:17,find:[18,20,22,24,26,28,30,32],
 ask:{18:'The pawn on b5 attacks your bishop, and Black\'s king still stands in the middle.',
  20:'Black took your knight, and the pawn on b5 attacks your bishop again.',
  22:'Both of Black\'s knights are pinned, and your rooks have not moved yet.',
  24:'Black\'s rook has come to d8 to guard the knight on d7.',
  26:'The rook on d7 is pinned to the king, and your last rook is still on h1.',
  28:'Black offers to trade queens, and his knight on f6 can move again.',
  30:'Only the knight on d7 stands between your rook and d8.',
  32:'The d-file is open now, and your bishop on g5 looks at d8.'},
 why:{18:'You give the knight for two pawns, and your bishop takes back on b5 with check.',
  20:'It is check, so Black cannot castle now, and whatever he puts in the way is pinned to his king.',
  22:'Castling brings the rook to the d-file at once, and it attacks the pinned knight on d7.',
  24:'When the rook takes back, it stands in the same pin, and your other rook comes to d1.',
  26:'All your pieces play now, and the pinned rook on d7 cannot move.',
  28:'You take with check and clear the b-file, so your queen can go to b8.',
  30:'Black has to take the queen with his knight, and then nothing stands between your rook and d8.',
  32:'Checkmate: the bishop guards the rook, and the king has no square left.'},
 ok:{},
 end:'Morphy gave up almost everything and gave mate with his last two pieces, in a box at the Paris opera.',
 src:['','']}
];
