# LS46 (#557, batch 18, seat B26): the twelve great games, their scores, their sentences, their sources

Job: jobs/great-games-six-of-indias-2026-12-24, and the games of jobs/great-games-the-screen-and-six-classics-2026-12-24 (LS45, seat B25, who built the page and the screen). His yes to question 311, 12:03pm ET, Thu 24 Dec 2026. Gate 611, story US-R428. The games live in `great-games.js`; 123 moves to find in twelve games.

## The scores: two sources each, the same move for move

| game | half-moves, end | first source | second source |
|---|---|---|---|
| Anand's immortal (Aronian against Anand, 2013) | 46, given up after 23...Be3 | The Week in Chess 950, in the public archive github.com/rozim/chessdata at commit aaadf90e, file Twic/twic950.pgn | PGN Mentor, Wijk aan Zee 2013, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/WijkaanZee2013.pgn |
| Beating Capablanca (Sultan Khan (British India), 1930) | 129, given up after 65.Rb8 | BritBase, Hastings 1930-31, in the public archive github.com/rozim/chessdata at commit aaadf90e, file Britbase/pghast30.pgn | PGN Mentor, Hastings 1930-31, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/Hastings1930.pgn |
| Gukesh becomes champion (Ding against Gukesh, 2024) | 116, given up after 58...Ke5 | The Week in Chess 1571, in the public archive github.com/rozim/chessdata at commit aaadf90e, file Twic/twic1571.pgn | the Lichess broadcast of the match, data/sources/2024/lichess-14.pgn of github.com/fraware/grandmaster-vs-model at commit 844572e9 |
| Praggnanandhaa beats Carlsen (Norway, 2024) | 73, given up after 37.Rxh7 | The Week in Chess 1543, in the public archive github.com/rozim/chessdata at commit aaadf90e, file Twic/twic1543.pgn | Chessfolio, "Pragg Crashes Through" (chessfolio.io/library/praggnanandhaa-carlsen-norway-chess-2024); see below |
| Humpy takes the lead (Humpy against Gunina, 2020) | 69, given up after 35.bxc3 | The Week in Chess 1319, in the public archive github.com/rozim/chessdata at commit aaadf90e, file Twic/twic1319.pgn | PGN Mentor, the games of Koneru, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/Koneru.pgn |
| Divya's king hunt (Divya against Abdinova, 2024) | 55, mate | The Week in Chess 1544, in the public archive github.com/rozim/chessdata at commit aaadf90e, file Twic/twic1544.pgn | The Washington Times, David R. Sands, 18 June 2024 (Budding talents, old souls); see below |
| The Opera Game (Paul Morphy, 1858) | 33, mate | PGN Mentor, the games of Morphy, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/Morphy.pgn | samples/starter-games.pgn of github.com/jbyrd4/lofi-chess-cafe at commit 00a1a376, 50 famous games taken from several public PGN files |
| The Immortal Game (Adolf Anderssen, 1851) | 45, mate | PGN Mentor, the games of Anderssen, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/Anderssen.pgn | immortal_games.pgn of github.com/tonymorris/immortalgames at commit 901badf2 (2014) |
| The Evergreen Game (Adolf Anderssen, 1852) | 47, mate | PGN Mentor, the games of Anderssen, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/Anderssen.pgn | immortal_games.pgn of github.com/tonymorris/immortalgames at commit 901badf2 (2014) |
| Rubinstein's immortal (Rotlewi against Rubinstein, 1907) | 50, given up after 25...Rh3 | PGN Mentor, Lodz 1907, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/Lodz1907.pgn | immortal_games.pgn of github.com/tonymorris/immortalgames at commit 901badf2 (2014) |
| The game of the century (Byrne against Fischer, 1956) | 82, mate | PGN Mentor, the games of Fischer, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/Fischer.pgn | immortal_games.pgn of github.com/tonymorris/immortalgames at commit 901badf2 (2014) |
| Kasparov's immortal (Kasparov against Topalov, 1999) | 87, given up after 44.Qa7 | PGN Mentor, Wijk aan Zee 1999, in the public archive github.com/rozim/chessdata at commit aaadf90e, file PgnMentor/WijkaanZee1999.pgn | The Week in Chess 220, in the public archive github.com/rozim/chessdata at commit aaadf90e, file Twic/twic220.pgn |

The public archive github.com/rozim/chessdata keeps the files of The Week in Chess, PGN Mentor and BritBase as their owners publish them; its two copies of one game come from different publishers. The moves were taken out by a program, not typed.

- **Praggnanandhaa against Carlsen: the second source was compared through the web search tool, in three stretches** (moves 1 to 14, 15 to 25, 26 to 37), because the page cannot be opened from the build machine. No difference in any of them.
- Divya against Abdinova: the same way, for the same reason. The game was compared with the first source through the web search tool on 24 Dec 2026 in stretches: moves 1 to 13, the diagram after 14...Qxb2, moves 16 to 25, and the end, 27.Qxf5+ Kh6 28.Rh3 mate; ChessBase India's report of round 5 has 13...Qxd2 to 18.Qc7. Not seen in a second source: 26.f5+ Qxf5, which has to stand between them for the queen to take on f5. One reading gave the 23rd move as Qg5+, which is no legal move; the first source has Qg4+.
- Sultan Khan against Capablanca: BritBase and PGN Mentor's file of the tournament agree. Another file of PGN Mentor (the games of Capablanca) has 32...Qa4 where both have 32...Qh3; the board is the same again after 33...Qd7.

## The two games the job left open

- **Humpy against Valentina Gunina, Cairns Cup, St. Louis, eighth round, 15 February 2020:** she gives a knight, wins the rook in the corner and then hunts the king with checks a club player can find; the win gave her the lead, and she won the cup the day after.
- **Divya against Narmin Abdinova, World Junior, Gandhinagar, fifth round, 6 June 2024:** a king hunt that ends in mate on the board after 28 moves, 16 of her last 16 moves the engine's best; the clearest of the wins of hers that were looked at.
- Looked at and left, because only one whole source could be found: Lei Tingjie against Humpy (World Cup 2025), Divya against Ni Shiqun and Hryzlova against Divya (Olympiad 2024).

## Where a game starts, and what is asked

Each winner's move from the point where the game gets sharp was read by the app's own engine (stockfish-18-lite-single, one thread, depth 18, five lines, an empty table for each position; `gates/fixtures/611-engine-depth-18.json`). Asked are moves that are its best or within 0.3 of it, and where not every move is as good. What is not asked plays by itself.

One exception, by name in the gate: 23...Be3 of Aronian against Anand, the move the game is famous for, stands 0.31 under 23...Qh4 at depth 18 (+5.99 and +6.30; read once at depth 22: +7.59 and +10.03). Both win easily; the file marks 23...Qh4 as the stronger one, and the bubble says so to a player who finds it.

Two games have one long stretch that plays by itself, because in it the engine's five best moves are all as good or his next move is no best one: Sultan Khan from 26.Be2 to 53.Rc6 (53 half-moves) and Gukesh from 30...Rxb4 to 55...Rxf2 (49). The screen runs a stretch of more than 12 fast (LS45), and Next jumps over it.

| game | asked | plays by itself, and what the engine says of it |
|---|---|---|
| Anand's immortal | 13...Ng4 14...cxd4 15...Bc5 16...Nde5 17...Bxd4+ 18...Nxg4 19...f5 20...Qf6 21...Qxg6 23...Be3 | 22...Qh5 (0.87 under the best, 3 others as good) |
| Beating Capablanca | 20.g5 21.Bg4 22.Kd2 26.Be2 53.Rc6 55.Bf1 59.Bg3 60.Kd2 61.Rxb6 62.Rb7+ 63.b6 | 23.Qxc2 (the best), 44.h6 (0.27 under the best, 3 others as good), 45.b5 (the best, 3 others as good), 46.Bg3 (0.26 under the best, and so is everything that was read), 47.Bf4 (the best), 48.Kb2 (0.14 under the best, and so is everything that was read), 49.Kb1 (0.47 under the best, and so is everything that was read), 50.Ka1 (0.37 under the best, and so is everything that was read), 51.Kb2 (the best, and so is everything that was read), 52.Rg1 (0.17 under the best, and so is everything that was read), 54.Rgc1 (0.62 under the best), 56.Re1 (0.29 under the best, 3 others as good), 57.Rec1 (0.31 under the best), 58.Kc3 (0.18 under the best, 3 others as good), 64.Bb5 (1.30 under the best, and so is everything that was read), 65.Rb8 (2.47 under the best, 4 others as good) |
| Gukesh becomes champion | 26...bxa3 29...Qxb4 30...Rxb4 55...Rxf2 56...Bd5 57...Kxd5 58...Ke5 | 28...Qb5 (the best, and so is everything that was read), 31...Rxa8 (the best, and so is everything that was read), 42...g4 (0.02 under the best, and so is everything that was read), 43...Rd6 (0.14 under the best, and so is everything that was read), 44...Kg5 (0.05 under the best, and so is everything that was read), 45...f5 (0.02 under the best, and so is everything that was read), 46...hxg4 (the best, and so is everything that was read), 47...Bf7 (0.02 under the best, and so is everything that was read), 48...Rd2+ (the best, and so is everything that was read), 49...Kf6 (the best, and so is everything that was read), 50...Kg5 (0.01 under the best, and so is everything that was read), 51...Be6 (0.01 under the best, and so is everything that was read), 52...Rb2 (0.02 under the best, and so is everything that was read), 53...Kf6 (the best, and so is everything that was read), 54...Ke5 (the best, and so is everything that was read) |
| Praggnanandhaa beats Carlsen | 14.Bg5 17.Bxf6 18.Nc2 23.Nd5 25.Qh5+ 27.Rxd5 29.Rb3 33.Qb1 34.Rb7 35.Kh2 36.Qb3 37.Rxh7 | 13.f5 (the best, and so is everything that was read), 19.Ne3 (0.02 under the best), 24.Qf3 (0.09 under the best), 26.Rf3 (0.08 under the best, 3 others as good), 28.bxc4 (the best), 32.Qd1 (the best) |
| Humpy takes the lead | 14.Ng5 15.Qf3 16.Qh3 18.Bxg5 19.Qh4 24.Be4 26.Rfe1 27.Nd5+ 28.Nxf6 29.Qh8+ 30.Qh7+ 31.Re3 | 17.Qxh8 (the best), 20.Rad1 (the best), 21.e5 (0.56 under the best), 22.Bxf6 (1.12 under the best, and so is everything that was read), 23.Qh5+ (0.68 under the best, and so is everything that was read), 25.Bxc6 (the best), 32.Qg8+ (the best, 3 others as good), 33.Qg7+ (0.02 under the best), 34.Rd4 (0.22 under the best, and so is everything that was read) |
| Divya's king hunt | 13.a3 14.axb4 15.Qf3 16.Qxc6+ 17.Rxa7+ 18.Qc7 19.Qxf7+ 20.f4+ 24.Rf3 25.Qh3+ 26.f5+ 28.Rh3# | 21.Qxe6+ (the best), 22.Qh3+ (the best), 23.Qg4+ (the best), 27.Qxf5+ (the best) |
| The Opera Game | 10.Nxb5 11.Bxb5+ 12.O-O-O 13.Rxd7 14.Rd1 15.Bxd7+ 16.Qb8+ 17.Rd8# | - |
| The Immortal Game | 11.Rg1 12.h4 13.h5 14.Qf3 15.Bxf4 16.Nc3 20.Ke2 21.Nxg7+ 22.Qf6+ 23.Be7# | 17.Nd5 (0.87 under the best, and so is everything that was read), 18.Bd6 (2.45 under the best, and so is everything that was read), 19.e5 (0.92 under the best, 3 others as good) |
| The Evergreen Game | 15.Ne4 16.Bxd3 18.exf6 19.Rad1 20.Rxe7+ 21.Qxd7+ 22.Bf5+ 23.Bd7+ 24.Bxe7# | 17.Nf6+ (3.25 under the best, and so is everything that was read) |
| Rubinstein's immortal | 18...Rac8 19...Bb6+ 20...Ng4 21...Qh4 22...Rxc3 23...Rd2 24...Bxe4+ 25...Rh3 | - |
| The game of the century | 11...Na4 13...Nxe4 15...Nxc3 17...Be6 18...Bxc4+ 19...Ne2+ 23...axb6 27...Nxf2 30...Bd5 36...Ng3+ 38...Bb3+ 41...Rc2# | 14...Qb6 (0.20 under the best), 16...Rfe8+ (the best), 20...Nxd4+ (0.06 under the best, and so is everything that was read), 21...Ne2+ (the best), 24...Ra4 (0.57 under the best), 25...Nxd1 (0.20 under the best), 26...Rxa2 (the best), 28...Rxe1 (the best), 29...Bf8 (the best), 31...Ne4 (the best, 3 others as good), 35...Bc5+ (0.95 under the best), 37...Bb4+ (the best, and so is everything that was read), 39...Ne2+ (the best, and so is everything that was read), 40...Nc3+ (the best, and so is everything that was read) |
| Kasparov's immortal | 24.Rxd4 25.Re7+ 26.Qxd4+ 27.b4+ 28.Qc3 29.Ra7 31.Qxf6 34.Qa1+ 36.Bf1 37.Rd7 38.Bxc4 39.Qxh8 | 30.Rxb7 (the best), 32.Qxa6+ (the best), 33.c3+ (0.64 under the best), 35.Qb2+ (the best) |

## The line at the end of each game, and where it comes from

| game | the line | source |
|---|---|---|
| Anand's immortal | Anand was the world champion then, and he said it could easily be one of the best games he had played. | ChessBase, Tata Steel 2013, round 4 (Anand: "This could easily be one of the best games I have played"), and Wikipedia, "Anand's Immortal"; read through the web search on 24 Dec 2026. The reports of the day call him the reigning world champion |
| Beating Capablanca | Capablanca had been world champion, and he later wrote that Sultan Khan had a genius for chess. | Wikipedia, "Sultan Khan (chess player)", and ChessBase, "The life of Mian Sultan Khan" (Capablanca later: that he became champion even under such conditions "reveals a genius for chess"); read through the web search on 24 Dec 2026 |
| Gukesh becomes champion | Gukesh was 18, and this game made him the youngest undisputed world champion in history. | FIDE, "Game 14: Gukesh D claims title", 12 December 2024, and Guinness World Records, "Youngest world champion (chess)" (18 years 195 days); read through the web search on 24 Dec 2026 |
| Praggnanandhaa beats Carlsen | Praggnanandhaa was 18, and it was his first classical win against Carlsen, the world's number one. | Chess.com, "2024 Norway Chess, round 3", and ChessBase India, "12th Norway Chess 2024, round 3" (his first classical win over the world number one); read through the web search on 24 Dec 2026 |
| Humpy takes the lead | With this win Humpy took the lead, and a day later she had won the Cairns Cup, ahead of the world champion. | FIDE, "Humpy Koneru wins Cairns Cup 2020" (6 of 9, the women's world champion Ju Wenjun second), and Deccan Chronicle, 16 February 2020 (sole lead after round 8); read through the web search on 24 Dec 2026 |
| Divya's king hunt | Divya won this World Junior with ten points from eleven games, and a year later the women's World Cup. | ChessBase India and FIDE, World Junior 2024 (10 of 11), and Wikipedia, "Women's Chess World Cup 2025" (won on 28 July 2025); read through the web search on 24 Dec 2026 |
| The Opera Game | Morphy gave up nearly everything and mated with his last two pieces, in a box at the Paris opera during the show. | Wikipedia, "Opera Game" (a consultation game, played in a box while an opera was performed on the stage); read through the web search on 24 Dec 2026 |
| The Immortal Game | Anderssen gave up a bishop, both rooks and his queen. Since 1855 it has been called the Immortal Game. | Wikipedia, "Immortal Game" (Ernst Falkbeer gave it the name in 1855); read through the web search on 24 Dec 2026 |
| The Evergreen Game | Steinitz compared this game to an evergreen in Anderssen's laurel wreath, and the name stayed. | Wikipedia, "Evergreen Game" (Wilhelm Steinitz in The Field, 1879); read through the web search on 24 Dec 2026 |
| Rubinstein's immortal | Rubinstein gave up his queen and a rook, and people still call this game his immortal. | Wikipedia, "Rotlewi versus Rubinstein" (Hans Kmoch gave it the name; Kasparov calls it his most famous creation); read through the web search on 24 Dec 2026 |
| The game of the century | Fischer was 13 when he played this, and a chess magazine called it the game of the century. | Wikipedia, "Game of the Century (chess)" (Hans Kmoch in Chess Review, December 1956; Fischer was 13); read through the web search on 24 Dec 2026 |
| Kasparov's immortal | He gave up both rooks and chased the king right across the board. It is called Kasparov's immortal. | Wikipedia, "Kasparov's Immortal"; read through the web search on 24 Dec 2026 |

Gukesh lost the title on 10 December 2026, so his line speaks of the day he won it. "Undisputed" stands there because Ruslan Ponomariov won FIDE's title in 2002 at 18 years and 104 days, when there were two.

## The sentences

- Written for this app, two for each move to find; none is taken from a book or a page. Before the move: what has just happened, and nothing that names the piece or the square to look for, unless the other side attacks it. After it: why it works.
- What each says of the board stands beside it as facts (`gates/fixtures/611-great-games-claims.json`), and gate 611 asks the board. Judgements ("needs help now") are a reader's matter: seat B8 read all of them on their boards on 24 December 2026; SECOND
- The winners are named as they write their names. British India stands beside Sultan Khan, who came from Punjab, in Pakistan today; FIDE made him an honorary grandmaster in 2024. No photographs, no flags, no tie to the app.

## Limits

- A claim is written by the same hand as its sentence; that the fact is what the words mean was read, not computed.
- The readings are the small engine's at a fixed depth. A deeper look can move a score by a few tenths; it does not change what is asked by more than which of two good moves is called the better one.
- The screen, and how the sentences sit in the bubble, are gate 610's and his look's.
