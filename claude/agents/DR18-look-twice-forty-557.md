# DR18 Look twice: forty for the second reader (seat B24, 24 Dec 2026)

Every board is made up: from the app's own lessons and from games its engine played on from them. Nobody's game. Please say of each: is the slip a slip, is the fine move fine, is the sentence true on the
board (the man stands there, the capture can be made, the sum is right), and does the arrow show what the sentence says.
The board is what he sees: where the other side has just moved, their move is on it; where the move is his own, it is not played yet and an arrow shows it.
A slip gives away 2.5 or more; one he is asked to use has one best answer, the next at least 1.0 worse. A fine move costs 0.3 at the most. Mate counts as 10.

The same out of his own games (the games are reviewed first, about a minute or two each; the file after --keep keeps what is read, so the line can be run again and goes on):

    node gates/look-twice.js <his games>.pgn --keep <a file> --check


chess.jsx ae7e514826ad. Made here from the app's own lessons and from games its engine played on from them; nobody's game.

### 1. Did they slip (r0)
He is White, at the bottom. White is in capitals.

    8  r . . . . r k .
    7  . b p . b p p .
    6  p . n . . . . p
    5  P p . n N q . .
    4  . . . . . . . .
    3  . B P P . . . P
    2  . P . . . P P .
    1  R N B . R Q K .
       a b c d e f g h

- Board: `r4rk1/1bp1bpp1/p1n4p/Pp1nNq2/8/1BPP3P/1P3PP1/RNB1RQK1 w - - 0 1`
- Question: Black just played queen to f5. Did they slip?
- Answer: **Yes, a slip**, and he plays Bxd5
- Sentence: "Your bishop on b3 takes the knight on d5 for nothing." (arrow from b3 to d5)
- Engine, depth 18, for the side that moved: +0.4 before the move, -4.8 after it; the best answer is Bxd5, the next best leaves -3.2

### 2. Is it safe (r1)
He is White, at the bottom. White is in capitals.

    8  r . b q k b n r
    7  p p p p . p p p
    6  . . n . . . . .
    5  . . . . . . . .
    4  . . . p P . . .
    3  . . . . . N . .
    2  P P P . . P P P
    1  R N B Q K B . R
       a b c d e f g h

- Board: `r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 1`
- Question: You want to play knight takes d4. Is it safe? (an arrow from f3 to d4)
- Answer: **Safe**
- Sentence: "If the knight takes the knight on d4, your queen on d1 takes back: a knight for a knight." (arrow from d1 to d4)
- Engine, depth 18, for the side that moved: +0.3 before the move, +0.4 after it

### 3. Is it safe (r2)
He is Black, at the bottom. White is in capitals.

    1  R . B K Q B . R
    2  P P P . . P P P
    3  . . . . . N . .
    4  . . . P . . b .
    5  . . . . . . . .
    6  . . n . . N . .
    7  p p p . p p p p
    8  r . . k q b . r
       h g f e d c b a

- Board: `r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq - 0 1`
- Question: You want to castle. Is it safe? (an arrow from e8 to g8)
- Answer: **Not safe**
- Sentence: "The knight on c6 takes the bishop on b4 for nothing." (arrow from c6 to b4)
- Engine, depth 18, for the side that moved: -0.3 before the move, -5.7 after it; the best answer is Nxb4, the next best leaves -5.5

### 4. Did they slip (r3)
He is White, at the bottom. White is in capitals.

    8  r n b q k b . r
    7  . p . . p p p p
    6  p . . p . n . .
    5  . . . . . . . .
    4  . . . N P . . .
    3  . . N . . . . .
    2  P P P . . P P P
    1  R . B Q K B . R
       a b c d e f g h

- Board: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 1`
- Question: Black just played pawn to a6. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your bishop takes the pawn on a6, the pawn on b7 takes the bishop." (arrow from b7 to a6)
- Engine, depth 18, for the side that moved: -0.5 before the move, -0.4 after it

### 5. Did they slip (r4)
He is White, at the bottom. White is in capitals.

    8  r . b q k b . r
    7  . p . . . p p p
    6  p . N p p . . .
    5  . . . n . . . .
    4  . . . . P P . .
    3  . . N . . . . .
    2  P P P . B . P P
    1  R . B Q K . . R
       a b c d e f g h

- Board: `r1bqkb1r/1p3ppp/p1Npp3/3n4/4PP2/2N5/PPP1B1PP/R1BQK2R w KQkq - 0 1`
- Question: Black just played knight to d5. Did they slip?
- Answer: **Yes, a slip**, and he plays Nxd8
- Sentence: "Your knight on c6 takes the queen on d8: a queen for a knight." (arrow from c6 to d8)
- Engine, depth 18, for the side that moved: -0.4 before the move, -6.7 after it; the best answer is Nxd8, the next best leaves -4.3

### 6. Is it safe (r5)
He is White, at the bottom. White is in capitals.

    8  r . b q k . . r
    7  . p . . . p n p
    6  p b p . . . . .
    5  . . . p . . . .
    4  . P . N . . . .
    3  . N P . . . . .
    2  P . . . B P P P
    1  R . . Q . R K .
       a b c d e f g h

- Board: `r1bqk2r/1p3pnp/pbp5/3p4/1P1N4/1NP5/P3BPPP/R2Q1RK1 w kq - 0 1`
- Question: You want to play bishop to g4. Is it safe? (an arrow from e2 to g4)
- Answer: **Safe**
- Sentence: "If the bishop takes the bishop on g4, your queen on d1 takes back: a bishop for a bishop." (arrow from d1 to g4)
- Engine, depth 18, for the side that moved: +0.6 before the move, +0.4 after it

### 7. Is it safe (r6)
He is White, at the bottom. White is in capitals.

    8  r . b q k b . r
    7  . . p . . p p p
    6  p . n . . . . .
    5  . p . . P . . .
    4  . . . p . . . .
    3  . B . . . N . .
    2  P P P n . P P P
    1  R . B Q . R K .
       a b c d e f g h

- Board: `r1bqkb1r/2p2ppp/p1n5/1p2P3/3p4/1B3N2/PPPn1PPP/R1BQ1RK1 w kq - 0 1`
- Question: You want to play bishop takes f7. Is it safe? (an arrow from b3 to f7)
- Answer: **Not safe**
- Sentence: "The king on e8 takes the bishop on f7: a bishop for a pawn." (arrow from e8 to f7)
- Engine, depth 18, for the side that moved: +1.4 before the move, -2.6 after it; the best answer is Kxf7, the next best leaves +3.1

### 8. Did they slip (r7)
He is Black, at the bottom. White is in capitals.

    1  R N . K Q B N R
    2  P P . . P P P P
    3  . . . . . . . .
    4  . . p P . . . .
    5  . . . . B . . .
    6  . . . . . . . .
    7  p p p . . p p p
    8  r n b k q b n r
       h g f e d c b a

- Board: `rnbqkbnr/ppp2ppp/8/3B4/4Pp2/8/PPPP2PP/RNBQK1NR b KQkq - 0 1`
- Question: White just played bishop takes d5. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your queen takes the bishop on d5, the pawn on e4 takes the queen." (arrow from e4 to d5)
- Engine, depth 18, for the side that moved: -0.3 before the move, -0.5 after it

### 9. Did they slip (r8)
He is Black, at the bottom. White is in capitals.

    1  R . . K Q B . R
    2  P P P . P P P P
    3  . . N . . N . .
    4  . . . P . . . .
    5  . . . p . . B .
    6  . . . . . n . p
    7  p p p . p p p .
    8  r n b k q b . r
       h g f e d c b a

- Board: `r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1`
- Question: White just played knight to c3. Did they slip?
- Answer: **Yes, a slip**, and he plays axb5
- Sentence: "Your pawn on a6 takes the bishop on b5: a bishop for a pawn." (arrow from a6 to b5)
- Engine, depth 18, for the side that moved: +0.4 before the move, -3.5 after it; the best answer is axb5, the next best leaves +0.2

### 10. Is it safe (r9)
He is Black, at the bottom. White is in capitals.

    1  R . . K Q . . R
    2  P P P B . . . P
    3  . . . . . P N .
    4  . . . . N . P .
    5  . . P . p . . .
    6  . . . . . p b p
    7  p . p n . . p .
    8  r . . k q b . r
       h g f e d c b a

- Board: `r1bqk2r/1p2np1p/pbp5/3p1P2/1P1N4/1NP5/P3BPPP/R2QK2R b KQkq - 0 1`
- Question: You want to play knight takes f5. Is it safe? (an arrow from e7 to f5)
- Answer: **Safe**
- Sentence: "If the knight takes the knight on f5, your bishop on c8 takes back: a knight for a knight." (arrow from c8 to f5)
- Engine, depth 18, for the side that moved: 0.0 before the move, 0.0 after it

### 11. Is it safe (r10)
He is Black, at the bottom. White is in capitals.

    1  . K R . . . . R
    2  P P . . Q P P .
    3  . . P B B N . P
    4  . . . P . . b .
    5  . . . . p p . .
    6  p . n . . . . .
    7  . p p q . p . p
    8  . k . r . b . r
       h g f e d c b a

- Board: `r1b1r1k1/p1p1qpp1/5n1p/2pp4/1b2P3/P1NBBP2/1PPQ2PP/R4RK1 b - - 0 1`
- Question: You want to play knight to g4. Is it safe? (an arrow from f6 to g4)
- Answer: **Not safe**
- Sentence: "The pawn on f3 takes the knight on g4: a knight for a pawn." (arrow from f3 to g4)
- Engine, depth 18, for the side that moved: +1.2 before the move, -3.4 after it; the best answer is fxg4, the next best leaves -2.6

### 12. Did they slip (r11)
He is White, at the bottom. White is in capitals.

    8  r . . . . r k .
    7  p p p . . p p p
    6  . . n b . q . .
    5  . . . . . b . .
    4  . . P . . . . .
    3  P . . . . N P .
    2  . P Q N P P . P
    1  . . K R . B . R
       a b c d e f g h

- Board: `r4rk1/ppp2ppp/2nb1q2/5b2/2P5/P4NP1/1PQNPP1P/2KR1B1R w - - 0 1`
- Question: Black just played bishop to f5. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your queen takes the bishop on f5, the queen on f6 takes the queen." (arrow from f6 to f5)
- Engine, depth 18, for the side that moved: +0.7 before the move, +0.7 after it

### 13. Did they slip (r12)
He is Black, at the bottom. White is in capitals.

    1  R N . K Q B . R
    2  P P P . . . p P
    3  . . . . . N . .
    4  . . . P . B . .
    5  . . . . . . . .
    6  . . . . . . . .
    7  p p p . p p p p
    8  r n b k q b n r
       h g f e d c b a

- Board: `rnbqkbnr/pppp1ppp/8/8/2B1P3/2N5/Pp3PPP/R1BQK1NR b KQkq - 0 1`
- Question: White just played knight to c3. Did they slip?
- Answer: **Yes, a slip**, and he plays bxa1=Q
- Sentence: "Your pawn on b2 takes the rook on a1 and is a new queen." (arrow from b2 to a1)
- Engine, depth 18, for the side that moved: -0.5 before the move, -6.9 after it; the best answer is bxa1=Q, the next best leaves -5.8

### 14. Is it safe (r13)
He is White, at the bottom. White is in capitals.

    8  r . b . k . . r
    7  p . . . . p p p
    6  . . n . p . . .
    5  q p . p P n . .
    4  . . . P . . . .
    3  . . N . . N . .
    2  P P . . B P P P
    1  R . . Q K . . R
       a b c d e f g h

- Board: `r1b1k2r/p4ppp/2n1p3/qp1pPn2/3P4/2N2N2/PP2BPPP/R2QK2R w KQkq - 0 1`
- Question: You want to play bishop takes b5. Is it safe? (an arrow from e2 to b5)
- Answer: **Safe**
- Sentence: "If the queen takes the bishop on b5, your knight on c3 takes the queen." (arrow from c3 to b5)
- Engine, depth 18, for the side that moved: +1.2 before the move, +1.2 after it

### 15. Is it safe (r14)
He is Black, at the bottom. White is in capitals.

    1  . K R . Q B N R
    2  P P P . . . . P
    3  . . N . . . . .
    4  . . . . P B . .
    5  . . . . P . . b
    6  . . . . . n . .
    7  p p p n . p p p
    8  r . . k q b . r
       h g f e d c b a

- Board: `r1bqk2r/ppp1nppp/2n5/b2P4/2BP4/5N2/P4PPP/RNBQ1RK1 b kq - 0 1`
- Question: You want to play knight takes d4. Is it safe? (an arrow from c6 to d4)
- Answer: **Not safe**
- Sentence: "The queen on d1 takes the knight on d4: a knight for a pawn." (arrow from d1 to d4)
- Engine, depth 18, for the side that moved: 0.0 before the move, -3.3 after it; the best answer is Qxd4, the next best leaves -3.1

### 16. Did they slip (r15)
He is Black, at the bottom. White is in capitals.

    1  R . . K Q . . R
    2  P P P B . . P P
    3  . . N . . . . .
    4  . . . q . P . .
    5  . . . . . . . .
    6  n . . p B p . n
    7  p p p . . . p p
    8  r . . k . b . r
       h g f e d c b a

- Board: `r1b1k2r/pp3ppp/n1pBp2n/8/2P1q3/5N2/PP2BPPP/R2QK2R b KQkq - 0 1`
- Question: White just played knight to f3. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your queen takes the knight on f3, the pawn on g2 takes the queen." (arrow from g2 to f3)
- Engine, depth 18, for the side that moved: +0.6 before the move, +0.7 after it

### 17. Did they slip (r16)
He is Black, at the bottom. White is in capitals.

    1  b K R . . . . R
    2  P . P . . P . .
    3  . P . . . P . P
    4  . . . . . . . .
    5  . . . . . . . .
    6  p . n . . . n .
    7  . p p . Q . q p
    8  . k . . . . . .
       h g f e d c b a

- Board: `6k1/pq1Q1pp1/1n3n1p/8/8/P1P3P1/2P2P1P/R4RKb b - - 0 1`
- Question: White just played queen to d7. Did they slip?
- Answer: **Yes, a slip**, and he plays Qg2
- Sentence: "Your queen on b7 goes to g2, and that is mate." (arrow from b7 to g2)
- Engine, depth 18, for the side that moved: +0.6 before the move, -10.0 after it; the best answer is Qg2, the next best leaves -8.5

### 18. Is it safe (r17)
He is Black, at the bottom. White is in capitals.

    1  R . . K . B N R
    2  P P P . P P P P
    3  . . Q . . . . .
    4  . . . . . B . .
    5  . . . p n . . .
    6  . . . . . n . .
    7  p p k . . p p p
    8  r . b . q b . r
       h g f e d c b a

- Board: `r1bq1b1r/ppp2kpp/2n5/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R b KQ - 0 1`
- Question: You want to play king to e6. Is it safe? (an arrow from f7 to e6)
- Answer: **Safe**
- Sentence: "If the queen takes the bishop on f8, your rook on h8 takes the queen." (arrow from h8 to f8)
- Engine, depth 18, for the side that moved: -1.0 before the move, -1.0 after it

### 19. Is it safe (r18)
He is White, at the bottom. White is in capitals.

    8  r . . q r . k .
    7  p p p . b p . p
    6  . n n . . . p B
    5  . . . p P b . .
    4  . . . . . . . .
    3  . . N Q . N . .
    2  P P B . . P P P
    1  . . . . R R K .
       a b c d e f g h

- Board: `r2qr1k1/ppp1bp1p/1nn3pB/3pPb2/8/2NQ1N2/PPB2PPP/4RRK1 w - - 0 1`
- Question: You want to play pawn to e6. Is it safe? (an arrow from e5 to e6)
- Answer: **Not safe**
- Sentence: "The bishop on f5 takes the queen on d3: a queen for a bishop." (arrow from f5 to d3)
- Engine, depth 18, for the side that moved: -0.6 before the move, -4.3 after it; the best answer is Bxd3, the next best leaves -2.0

### 20. Did they slip (r19)
He is White, at the bottom. White is in capitals.

    8  r . q . . . k .
    7  p R . . p r b p
    6  . . n . . . p .
    5  . . . . . . . .
    4  . . . p P . b .
    3  . Q P . . N . .
    2  P . . . . P P P
    1  . . B . . R K .
       a b c d e f g h

- Board: `r1q3k1/pR2prbp/2n3p1/8/3pP1b1/1QP2N2/P4PPP/2B2RK1 w - - 0 1`
- Question: Black just played rook takes f7. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your queen takes the rook on f7, the king on g8 takes the queen." (arrow from g8 to f7)
- Engine, depth 18, for the side that moved: +0.8 before the move, +0.8 after it

### 21. Did they slip (r20)
He is White, at the bottom. White is in capitals.

    8  r . b q k b . r
    7  p p p p . p . p
    6  . . n . . n p .
    5  . . . . p . N .
    4  . . B . P . . .
    3  . . . . . . . .
    2  P P P P . P P P
    1  R N B Q K . . R
       a b c d e f g h

- Board: `r1bqkb1r/pppp1p1p/2n2np1/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 1`
- Question: Black just played pawn to g6. Did they slip?
- Answer: **Yes, a slip**, and he plays Nxf7
- Sentence: "Your knight on g5 takes the pawn on f7 and hits the queen on d8 and the rook on h8 at once." (arrow from g5 to f7)
- Engine, depth 18, for the side that moved: -0.1 before the move, -3.8 after it; the best answer is Nxf7, the next best leaves -2.3

### 22. Is it safe (r21)
He is Black, at the bottom. White is in capitals.

    1  . K R . . B . R
    2  . P P . . P . P
    3  Q . . . . N P .
    4  P . . . P . . .
    5  p . p P p . . q
    6  . n . b . p . .
    7  . p . b . . p p
    8  . r . k . . . r
       h g f e d c b a

- Board: `r3k1r1/pp2b1p1/2p1b1n1/q2pPp1p/3P3P/1PN4Q/P1P2PP1/R1B2RK1 b q - 0 1`
- Question: You want to play knight takes h4. Is it safe? (an arrow from g6 to h4)
- Answer: **Safe**
- Sentence: "If the queen takes the knight on h4, your bishop on e7 takes the queen." (arrow from e7 to h4)
- Engine, depth 18, for the side that moved: +3.3 before the move, +3.4 after it

### 23. Is it safe (r22)
He is Black, at the bottom. White is in capitals.

    1  . K R . Q B N R
    2  P P P . . P P P
    3  . . N . . . B .
    4  . . . n . . . .
    5  . . . P p . p .
    6  . . . . . n . p
    7  p p p . . p . .
    8  r . b k q b . r
       h g f e d c b a

- Board: `r1bqkb1r/2p2ppp/p1n5/1p1pP3/4n3/1B3N2/PPP2PPP/RNBQ1RK1 b kq - 0 1`
- Question: You want to play bishop to c5. Is it safe? (an arrow from f8 to c5)
- Answer: **Not safe**
- Sentence: "The queen on d1 takes the pawn on d5 and hits the knight on c6 and the knight on e4 at once." (arrow from d1 to d5)
- Engine, depth 18, for the side that moved: -0.4 before the move, -4.5 after it; the best answer is Qxd5, the next best leaves -4.0

### 24. Did they slip (r23)
He is Black, at the bottom. White is in capitals.

    1  R N . . . . K .
    2  P P P . . P B P
    3  . . Q . . . P .
    4  . . . . . . . .
    5  n q . . R . . .
    6  p . . . p r . .
    7  . p p . . p p p
    8  . k . . . b . r
       h g f e d c b a

- Board: `r1b3k1/ppp2pp1/2rp3p/3R2qn/8/1P3Q2/PBP2PPP/1K4NR b - - 0 1`
- Question: White just played rook to d5. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your queen takes the rook on d5, the queen on f3 takes the queen." (arrow from f3 to d5)
- Engine, depth 18, for the side that moved: -1.0 before the move, -1.1 after it

### 25. Did they slip (r24)
He is White, at the bottom. White is in capitals.

    8  r . q . . . k .
    7  p R . . p r b p
    6  . . n . . . p .
    5  . . . . . . N .
    4  . . . . P . b .
    3  . Q P p . . . .
    2  P . . . . P P P
    1  . . B . . R K .
       a b c d e f g h

- Board: `r1q3k1/pR2prbp/2n3p1/6N1/4P1b1/1QPp4/P4PPP/2B2RK1 w - - 0 1`
- Question: Black just played pawn to d3. Did they slip?
- Answer: **Yes, a slip**, and he plays Qxf7
- Sentence: "Your queen on b3 sees all the way to f7 and takes the rook for nothing." (arrow from b3 to f7)
- Engine, depth 18, for the side that moved: +0.8 before the move, -2.6 after it; the best answer is Qxf7, the next best leaves -1.0

### 26. Is it safe (r25)
He is White, at the bottom. White is in capitals.

    8  r . b . k . . r
    7  p p . . . . p p
    6  . . p B p p . .
    5  . . P n . n . .
    4  . q . . . . . .
    3  . . . . . . . .
    2  P P . N B P P P
    1  . . R Q R . K .
       a b c d e f g h

- Board: `r1b1k2r/pp4pp/2pBpp2/2Pn1n2/1q6/8/PP1NBPPP/2RQR1K1 w kq - 0 1`
- Question: You want to play knight to c4. Is it safe? (an arrow from d2 to c4)
- Answer: **Safe**
- Sentence: "If the queen takes the knight on c4, your bishop on e2 takes the queen." (arrow from e2 to c4)
- Engine, depth 18, for the side that moved: +2.5 before the move, +2.3 after it

### 27. Is it safe (r26)
He is White, at the bottom. White is in capitals.

    8  . . r . . . r .
    7  p b . . . p . p
    6  . p n q p k . p
    5  . . p p . . . .
    4  P . . P . . Q .
    3  . . P . P N . .
    2  . P B . . P P P
    1  R . . . K . . R
       a b c d e f g h

- Board: `2r3r1/pb3p1p/1pnqpk1p/2pp4/P2P2Q1/2P1PN2/1PB2PPP/R3K2R w KQ - 0 1`
- Question: You want to play knight to e5. Is it safe? (an arrow from f3 to e5)
- Answer: **Not safe**
- Sentence: "The rook on g8 takes the queen on g4: a queen for a rook." (arrow from g8 to g4)
- Engine, depth 18, for the side that moved: +1.5 before the move, -4.5 after it; the best answer is Rxg4, the next best leaves +0.4

### 28. Did they slip (r27)
He is White, at the bottom. White is in capitals.

    8  r n b q k b . r
    7  . p . . . p p p
    6  p . . p p n . .
    5  . . . . . . . .
    4  . . . N P . . .
    3  . . N . . . . .
    2  P P P . B P P P
    1  R . B Q K . . R
       a b c d e f g h

- Board: `rnbqkb1r/1p3ppp/p2ppn2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq - 0 1`
- Question: Black just played pawn to e6. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your knight takes the pawn on e6, the pawn on f7 takes the knight." (arrow from f7 to e6)
- Engine, depth 18, for the side that moved: -0.4 before the move, -0.5 after it

### 29. Did they slip (r28)
He is Black, at the bottom. White is in capitals.

    1  . K . . . . . .
    2  . . P . . . . P
    3  . . . N . R N .
    4  . P . q P . . .
    5  P . n . b . . Q
    6  p . . . . p . .
    7  . p p . . . r p
    8  . k . . . . . .
       h g f e d c b a

- Board: `6k1/pr3pp1/2p4p/Q2b1n1P/3Pq1P1/1NR1N3/P4P2/6K1 b - g3 0 1`
- Question: White just played pawn to g4. Did they slip?
- Answer: **Yes, a slip**, and he plays Qh1
- Sentence: "Your queen on e4 goes to h1, and that is mate." (arrow from e4 to h1)
- Engine, depth 18, for the side that moved: +0.3 before the move, -10.0 after it; the best answer is Qh1, the next best leaves -8.5

### 30. Is it safe (r29)
He is Black, at the bottom. White is in capitals.

    1  b K R . . . . R
    2  P . . . . P . .
    3  . P P . . P . P
    4  . . . . Q . . .
    5  . . . . . . . .
    6  p . n . . . n .
    7  . p p . . . q p
    8  . k . . . . . .
       h g f e d c b a

- Board: `6k1/pq3pp1/1n3n1p/8/3Q4/P1P2PP1/2P4P/R4RKb b - - 0 1`
- Question: You want to play bishop takes f3. Is it safe? (an arrow from h1 to f3)
- Answer: **Safe**
- Sentence: "If the rook takes the bishop on f3, your queen on b7 takes the rook." (arrow from b7 to f3)
- Engine, depth 18, for the side that moved: -0.5 before the move, -0.7 after it

### 31. Is it safe (r30)
He is White, at the bottom. White is in capitals.

    8  r . . q k . . r
    7  . b . n p p b p
    6  p . . p . n . .
    5  . p . N . p . .
    4  . . . B P . . .
    3  . . . B . . . .
    2  P P P Q . . P P
    1  . . K R . . N R
       a b c d e f g h

- Board: `r2qk2r/1b1nppbp/p2p1n2/1p1N1p2/3BP3/3B4/PPPQ2PP/2KR2NR w kq - 0 1`
- Question: You want to play queen to f4. Is it safe? (an arrow from d2 to f4)
- Answer: **Not safe**
- Sentence: "The pawn on e7 goes to e5 and hits the queen on f4 and the bishop on d4 at once." (arrow from e7 to e5)
- Engine, depth 18, for the side that moved: +0.3 before the move, -2.9 after it; the best answer is e5, the next best leaves -1.5

### 32. Did they slip (r31)
He is Black, at the bottom. White is in capitals.

    1  . K R . R . . .
    2  P . P . . . P .
    3  . P . . . . . P
    4  . . . . P P . p
    5  . Q p . N . . .
    6  . . . q p . p .
    7  k p . . . p . .
    8  . . r . . . n r
       h g f e d c b a

- Board: `rn3r2/2p3pk/1p1pq3/3N1pQ1/p1PP4/P5P1/1P3P1P/3R1RK1 b - - 0 1`
- Question: White just played knight to d5. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your queen takes the knight on d5, the pawn on c4 takes the queen." (arrow from c4 to d5)
- Engine, depth 18, for the side that moved: +3.5 before the move, +3.2 after it

### 33. Did they slip (r32)
He is White, at the bottom. White is in capitals.

    8  r . . q . k r b
    7  . b . n p p . .
    6  p . . p . B . p
    5  . p . N . . . .
    4  . . . . B . . .
    3  . . . . . N Q .
    2  P P P . . . P P
    1  . . K R . . . R
       a b c d e f g h

- Board: `r2q1krb/1b1npp2/p2p1B1p/1p1N4/4B3/5NQ1/PPP3PP/2KR3R w - - 0 1`
- Question: Black just played bishop to h8. Did they slip?
- Answer: **Yes, a slip**, and he plays Bxe7
- Sentence: "Your bishop on f6 takes the pawn on e7 with check and hits the queen on d8 too." (arrow from f6 to e7)
- Engine, depth 18, for the side that moved: +1.6 before the move, -6.3 after it; the best answer is Bxe7, the next best leaves -3.5

### 34. Is it safe (r33)
He is White, at the bottom. White is in capitals.

    8  r . b q k . . r
    7  p p p p n p p p
    6  . . n . . . . .
    5  b . . . . . . .
    4  . . B p P . . .
    3  . . P . . N . .
    2  P . . . . P P P
    1  R N B Q . R K .
       a b c d e f g h

- Board: `r1bqk2r/ppppnppp/2n5/b7/2BpP3/2P2N2/P4PPP/RNBQ1RK1 w kq - 0 1`
- Question: You want to play pawn takes d4. Is it safe? (an arrow from c3 to d4)
- Answer: **Safe**
- Sentence: "If the knight takes the pawn on d4, your knight on f3 takes the knight." (arrow from f3 to d4)
- Engine, depth 18, for the side that moved: +0.2 before the move, 0.0 after it

### 35. Is it safe (r34)
He is Black, at the bottom. White is in capitals.

    1  . K . R . B N R
    2  . P P Q . . P .
    3  P . N . P P B .
    4  . . . . . . . P
    5  . . . p P . p .
    6  p . n . . n . p
    7  . p p b q p b .
    8  . k r . . . . r
       h g f e d c b a

- Board: `r4rk1/1bpqbpp1/p1n2n1p/1p1Pp3/P7/1BPP1N1P/1P2QPP1/RNB1R1K1 b - - 0 1`
- Question: You want to play rook to d8. Is it safe? (an arrow from a8 to d8)
- Answer: **Not safe**
- Sentence: "The pawn on d5 takes the knight on c6: a knight for a pawn." (arrow from d5 to c6)
- Engine, depth 18, for the side that moved: -0.4 before the move, -3.9 after it; the best answer is dxc6, the next best leaves -3.3

### 36. Did they slip (r35)
He is Black, at the bottom. White is in capitals.

    1  . K . R Q B N R
    2  . P P . P . P P
    3  P . N . . P B .
    4  . . . P . . . .
    5  . . . p . . p .
    6  . . n . p n . p
    7  p p p b . p . .
    8  . k r . q b . r
       h g f e d c b a

- Board: `r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 1`
- Question: White just played pawn to h3. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your bishop takes the pawn on h3, the pawn on g2 takes the bishop." (arrow from g2 to h3)
- Engine, depth 18, for the side that moved: +0.5 before the move, +0.5 after it

### 37. Did they slip (r36)
He is Black, at the bottom. White is in capitals.

    1  R . . K . . . R
    2  P P P . Q . . .
    3  . . . B . P . .
    4  . . . . . N . P
    5  . . p p B n . p
    6  p . . b b . P .
    7  . p . q . . p .
    8  k . r . . . . r
       h g f e d c b a

- Board: `r4r1k/1p2q1p1/1P1bb2p/p1nBpp2/P1N5/2P1B3/3Q1PPP/R3K2R b KQ - 0 1`
- Question: White just played queen to d2. Did they slip?
- Answer: **Yes, a slip**, and he plays Nb3
- Sentence: "Your knight on c5 goes to b3 and hits the queen on d2 and the rook on a1 at once." (arrow from c5 to b3)
- Engine, depth 18, for the side that moved: +1.1 before the move, -3.4 after it; the best answer is Nb3, the next best leaves -2.2

### 38. Is it safe (r37)
He is White, at the bottom. White is in capitals.

    8  r n . b . . k .
    7  . p . . . p . p
    6  p . q n p . p .
    5  . . . . . . . .
    4  . . . . . . . .
    3  P B N Q P . . P
    2  . P . . . P P .
    1  R . B . . . K .
       a b c d e f g h

- Board: `rn1b2k1/1p3p1p/p1qnp1p1/8/8/PBNQP2P/1P3PP1/R1B3K1 w - - 0 1`
- Question: You want to play bishop to a4. Is it safe? (an arrow from b3 to a4)
- Answer: **Safe**
- Sentence: "If the queen takes the bishop on a4, your knight on c3 takes the queen." (arrow from c3 to a4)
- Engine, depth 18, for the side that moved: +0.3 before the move, +0.2 after it

### 39. Is it safe (r38)
He is Black, at the bottom. White is in capitals.

    1  R . . K . B . R
    2  P P P . . P P P
    3  . . Q . . N . .
    4  . . . . P B . .
    5  . . . P . . . .
    6  . n . . . p . .
    7  p p p . p . p p
    8  r n b k q b . r
       h g f e d c b a

- Board: `r1bqkbnr/pp1p1ppp/2p3n1/4P3/2BP4/2N2Q2/PPP2PPP/R1B1K2R b KQkq - 0 1`
- Question: You want to play knight takes e5. Is it safe? (an arrow from g6 to e5)
- Answer: **Not safe**
- Sentence: "The pawn on d4 takes the knight on e5: a knight for a pawn." (arrow from d4 to e5)
- Engine, depth 18, for the side that moved: +1.4 before the move, -2.8 after it; the best answer is dxe5, the next best leaves -0.2

### 40. Did they slip (r39)
He is Black, at the bottom. White is in capitals.

    1  . K R . . B N R
    2  P P P Q . . P P
    3  . . . P . . B .
    4  . . . . N . . .
    5  . . . . . . . .
    6  . . n p . . . p
    7  p p p b . . p .
    8  r . . k q b n r
       h g f e d c b a

- Board: `rnbqk2r/1p2bppp/p3pn2/8/3N4/1B2P3/PP2QPPP/RNB2RK1 b kq - 0 1`
- Question: White just played knight takes d4. Did they slip?
- Answer: **No, it is fine**
- Sentence: "If your queen takes the knight on d4, the pawn on e3 takes the queen." (arrow from e3 to d4)
- Engine, depth 18, for the side that moved: +0.3 before the move, +0.1 after it

