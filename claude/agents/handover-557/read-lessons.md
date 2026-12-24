# Lessons (final read, batch 18, #557)

Read on fd019da5 and int/r8.js (md5 7757522a028d); the mends and what stays open checked again on b18-int (e6d5e355). SEEN = browser at 375x761 with his insets. TRIED = the no-browser tool, or Node with the app's own functions. Scripts, outputs, pictures: S/readers/w-lessons.
**For the builder: section 5 has the 29 notes, one line each, and 16 more texts of the same kind.**

## 1. Findings, worst first

**lessons-1, P1 (LS18 + LS19 + LS17): a mate lesson that takes no move any more.** Mended: c4116f08, on b18-int. I read that mend and did not run it.
Route: Two-Rook, Rook & Knight or Bishop & Knight Mate, a few moves in, close the app, open the lesson again, tap Analyze while it says "The king is getting ready…", come back once the table is done. The note stays for ever. TRIED (jsd-run1a.out).
Same state in King & Rook Mate and the Box Method, Analyze tapped 0.9 to 1.8 s after a refused move: REASONED, not tried.

**lessons-2, P1 (older than the batch): a run with a wrong try, or with the bulb on, banks a flawless day.** Mended: c4116f08.
Route: Traxler Counterattack, one wrong try, finish: "Flawless · this line is Learned", and the day is in ct_learnprog. TRIED (jsd-run2.out). By my count 2 of 222 lines reach it: Traxler, and the Italian Game's Evans Gambit line (not tried).

**lessons-3, P1 (older): the coach's Run leaves a Black opening stuck.** Taken as LS27, on branch b11-ls27; I read that mend and it covers both halves.
Route: Home, coach line, Mastery plan, Run on the Caro-Kann: White's 1.e4 never comes and no move is taken. Run on a lesson whose main line is learned throws an error and plays the demo. TRIED (jsd-run3b.out). My browser run of it was stopped in the line, as you asked, so it is not SEEN.

**lessons-4, P2 (LS18, LS19): the finish the app plays by itself moves another board.** Mended: c4116f08.
Route: Traxler to Complete!, then at once Next lesson where a practice place is kept, or Analyze. TRIED (jsd-run1.out D, jsd-run2.out G).

**lessons-5, P2, OPEN (LS15 + LS18): "Try again with the lit piece", and no piece is lit.**
Route: Italian Game, 1.e4, two misses, close the lesson, open it again. The note is kept, the count of misses is not. SEEN (b-lit-piece-not-lit.png).
Mend: keep the count in the place, or keep the note without its last sentence.

**lessons-6, P2, OPEN (LS17 + LS18): the bulb is on and nothing is lit.**
Route: King & Queen Mate, bulb on, 1.Qb4 (off the book), another move, close before the king answers, open again: his turn, no square lit until his next move is answered. SEEN (c-bulb-on-nothing-lit.png). Three misses there read only "Try again.": TRIED. By the code the same holds in all seven lessons whose king answers.
Mend: when such a run opens off the book with no hint, work one out (mateHint, stageHint, or the engine once).

**lessons-7, P2, OPEN (LS18): an earlier day's wrong try spoils a clean run started over today.**
Route: a wrong try in Bird's Opening, close; later open it, Try again, play the whole line right: "A wrong try slipped in", no day. SEEN (n-yesterdays-wrong-try.png, from a place I stored as the app writes it).
Mend: drop the mark when Try again starts a run in a later sitting. The rule behind it is #547 item 134, so it may need Kunal's word.

**lessons-8, P2, OPEN (older): a faster mate than the book's is praised and not counted.** Fishing Pole Trap, 8...Qh2#: "That works too!", no day and no word why. SEEN (h-other-mate.png). The only such lesson in 1,088 learner positions. Mend: finishRep() there too.

**lessons-9, P2, OPEN (LS21's subject, all older): 29 notes say what their board does not show.** 16 pins that are none (the piece's own pawn stands behind it), Mieses "unpins" (it pins), Halloween "forks" x3, Milner-Barry "hitting the queen", open g- and f-files with pawns on them x3, pawns counted wrong x3, "fully developed" x2. List: section 5. No gate or story holds any of these texts.
Second reading, 9 more notes. The one that costs a piece: Englund Gambit 8...Qa5 says "ready for …Nf6", where the e5-pawn takes the knight.

**lessons-10, P2, OPEN (LS17): a position may come up three times and nothing is said.** King & Rook Mate and the Box Method end such a run as a draw; the four exact mates go on (King & Queen Mate, Kf4 Kf7, Ke4 Ke6, twice). TRIED (repeat.out). Mend: the stage lessons' warning and end.

**lessons-11, P2, OPEN (LS12, LY21): the count box's list cuts long names at 320 wide.** 9 of 53 Gambits end in "…", none at 375. SEEN (p-list-320.png); this machine's font is a little wider than a phone's. Mend: two lines.

## 2. Claims
- "Any move that keeps the win is accepted" (Two-Rook Checkmate's own plan text; US-R278's title says "counts") is not so there: at its start Rc4, Rd4+ and Re4, 3 of 25 moves, lose one rook, still win, and are refused. The refusal's own words are true.
- US-R292, "the note under a move is true of the board I am looking at": its test reads captures and castling only (lessons-9). LS15's comment that a lesson opened again keeps its count: false (lessons-5). US-R278's "A run I close and open again goes on where it was": not its hint (lessons-6).
- True when I checked: the table equals a solver of my own in every place (249,984 with the queen, 15,249,024 with each pair, 0 differ); stalemate, mate and a queen left to the king, 30,000 positions; the words after refused moves; all 68 changed notes; LS16's 87 of 92 and 52 of 53; 2,016 kept places of runs where the king answers.
- An older phone's store: nothing written at the start, Continue opens the last lesson with no card. A lesson only looked at before shows its card once more. TRIED (jsd-run4.out).

## 3. A state each test leaves out
LS11: nothing built. LS12: a refused move's long note sideways. LS13: a wrong move's note, Complete!. LS14: a mate lesson at 600 to 699 tall. LS15: a miss, then closed and opened again. LS16: the list's names at 320. LS17: any size but 375x761; a third repetition. LS18: the bulb after a cut-off answer; a wrong try kept to another day. LS19: a lesson played as Black, or another line.
LS20: none I can name. LS21: pins, forks, files, pawn counts. LS22: a run that ended without mate. LY21: the opened list at 320. LY30: a finished run sideways. LY32: a tablet sideways. LY33: a mate lesson's long refusal on the iPad.

## 4. Not read, not settled
- LS12, LS13, LS14, LS20, LY21, LY30, LY32, LY33: skimmed. I read the change and some pictures and measured no layout myself.
- What was merged after fd019da5 (LS23, LS25, LS26 and the rest) I did not read, but for the two mends above.
- Where a phone cannot make the table, the place of those lessons is never kept (Node only: lessonPlaceAt gives null).
- "Black is clearly better" and other verdicts in the notes: no engine was run on them.

## 5. For the builder: the texts that do not match their boards

Each line: lesson | place in lessons.js (b18-int e6d5e355) | ply, move | the text now | what the board shows | the smallest true wording. Every board fact was checked by program (w-lessons/mend29.out, extra.js); the new wordings pass gate 481's rule on "Recapture" and "Take", and leave the bulb words to say. The same data to apply by script: M in w-lessons/mend29.js, X and P in w-lessons/texts.js.

### The 29

1. Chigorin Defense | MORE[20].notes[7], line 1132 | ply 8, 4...Bg4 | "Pin the knight; …Bxf3 and …e5 are coming." | White's own pawn on e2 stands behind the f3-knight: no pin | "Hit the knight; …Bxf3 and …e5 are coming."
2. Trompowsky Attack | OPENINGS[17].notes[2], line 280 | ply 3, 2.Bg5 | "The Trompowsky: pin the knight before Black sets up a normal defense." | Black's own pawn on e7 stands behind the f6-knight: no pin | "The Trompowsky: hit the knight before Black sets up a normal defense."
3. Richter-Veresov Attack | MORE[23].notes[4], line 1147 | ply 5, 3.Bg5 | "Pin the knight; Bxf6 and e4 ideas follow." | Black's own pawn on e7 stands behind the f6-knight: no pin | "Hit the knight; Bxf6 and e4 ideas follow."
4. Staunton Gambit | MORE[17].notes[6], line 1117 | ply 7, 4.Bg5 | "Pin the knight; pressure on e4 and f6 builds." | Black's own pawn on e7 stands behind the f6-knight: no pin | "Hit the knight; pressure on e4 and f6 builds."
5. English Opening | OPENINGS[12].notes[7], line 233 | ply 8, 4...Bb4 | "Black pins the c3-knight. Flexible, strategic, transpositional: the English can stay its own beast or morph into QG/Réti structures. A favorite of world champions." | White's own pawn on d2 stands behind the c3-knight: no pin | "Black hits the c3-knight. Flexible, strategic, transpositional: the English can stay its own beast or morph into QG/Réti structures. A favorite of world champions."
6. Four Knights Game | OPENINGS[40].notes[6], line 543 | ply 7, 4.Bb5 | "The Spanish-style pin on the c6-knight." | Black's own pawn on d7 stands behind the c6-knight: no pin | "Spanish-style pressure on the c6-knight."
7. Four Knights Game | OPENINGS[40].notes[7], line 543 | ply 8, 4...Bb4 | "Black copies, pinning the c3-knight." | White's own pawn on d2 stands behind the c3-knight: no pin | "Black copies, hitting the c3-knight."
8. Rossolimo Sicilian | MORE[5].notes[4], line 1057 | ply 5, 3.Bb5 | "The Rossolimo: pin the knight and avoid the open Sicilian." | Black's own pawn on d7 stands behind the c6-knight: no pin | "The Rossolimo: hit the knight and avoid the open Sicilian."
9. Schliemann Gambit | MORE[10].notes[4], line 1082 | ply 5, 3.Bb5 | "The Ruy López pin." | Black's own pawn on d7 stands behind the c6-knight: no pin | "The Ruy López: pressure on the c6-knight."
10. Exchange Ruy López | MORE[26].notes[4], line 1162 | ply 5, 3.Bb5 | "The Ruy López pin." | Black's own pawn on d7 stands behind the c6-knight: no pin | "The Ruy López: pressure on the c6-knight."
11. Marshall Attack | MORE[9].notes[4], line 1077 | ply 5, 3.Bb5 | "The Spanish bishop pins toward c6." | Black's own pawn on d7 stands behind the c6-knight: no pin | "The Spanish bishop presses on c6."
12. Marshall Attack | MORE[9].notes[6], line 1077 | ply 7, 4.Ba4 | "Keep the pin." | Black's own pawn on d7 stands behind the c6-knight: no pin | "Keep the pressure on c6."
13. Open Ruy López | MORE[25].notes[4], line 1157 | ply 5, 3.Bb5 | "The Ruy López pin." | Black's own pawn on d7 stands behind the c6-knight: no pin | "The Ruy López: pressure on the c6-knight."
14. Open Ruy López | MORE[25].notes[6], line 1157 | ply 7, 4.Ba4 | "Keep the pin." | Black's own pawn on d7 stands behind the c6-knight: no pin | "Keep the pressure on c6."
15. Ruy Lopez: Closed | MORE[64].notes[4], line 1352 | ply 5, 3.Bb5 | "The Spanish bishop pins toward c6 and e5." | Black's own pawn on d7 stands behind the c6-knight: no pin; e5 is not hit, only its guard | "The Spanish bishop presses on c6, the guard of e5."
16. Ruy Lopez: Closed | MORE[64].notes[6], line 1352 | ply 7, 4.Ba4 | "Retreat, keeping the pin alive." | Black's own pawn on d7 stands behind the c6-knight: no pin | "Retreat, keeping the pressure on c6."
17. Scotch Game > Mieses (4...Nf6 5.Nxc6) | OPENINGS[2].vars[1].notes[11], line 59 | ply 12, 6...Qe7 | "Black hits the e5-pawn and unpins. Sharp and concrete; White has space, Black the bishop pair. Roughly balanced, well-charted." | no Black man was pinned; the queen pins the e5-pawn to the king on e1 (exf6 is not legal). Both sides have both bishops | "Black hits the e5-pawn and pins it to the king. Sharp and concrete; White has space. Roughly balanced, well-charted."
18. Halloween Gambit | OPENINGS[27].notes[8], line 379 | ply 9, 5.d4 | "The point: d4 forks the e5-knight and seizes the center." | the pawn hits one man only, the knight on e5: no fork | "The point: d4 hits the e5-knight and seizes the center."
19. Halloween Gambit > Critical (5...Ng6 6.e5) | OPENINGS[27].vars[0].notes[8], line 385 | ply 9, 5.d4 | "d4 forks the e5-knight." | the pawn hits one man only, the knight on e5: no fork | "d4 hits the e5-knight."
20. Halloween Gambit > Greedy knight (5...Nc6) | OPENINGS[27].vars[1].notes[8], line 390 | ply 9, 5.d4 | "d4 forks the knight." | the pawn hits one man only, the knight on e5: no fork | "d4 hits the knight."
21. Milner-Barry Gambit | MORE[77].notes[18], line 1420 | ply 19, 10.Nc3 | "Develop with tempo, hitting the queen and heading for Nb5 and Re1 against e6. White has a lead in development and open lines for the pawn." | no White man hits the queen on d4; Nb5 next would | "Develop, heading for Nb5 to hit the queen, then Re1 against e6. White has a lead in development and open lines for the pawn."
22. Rousseau Gambit > Popular mistake (4.Nc3) | OPENINGS[18].vars[1].notes[9], line 306 | ply 10, 5...Rxg8 | "Black takes back with the bishop pair and an open g-file." | a White and a Black pawn stand on the g-file (g2, g7) | "Black takes back with the bishop pair."
23. Rousseau Gambit > Popular mistake (4.Nc3) | OPENINGS[18].vars[1].notes[13], line 306 | ply 14, 7...Bd6 | "The bishops aim kingside. Black is clearly better: two bishops, open g-file, faster development." | pawns on g2 and g7; each side has two minor pieces out | "The bishops aim kingside. Black is clearly better: two bishops and a big center."
24. Latvian Gambit | OPENINGS[45].notes[5], line 569 | ply 6, 3...Qf6 | "Hit the e5-knight and eye the open f-file." | pawns on f2 and f5 stand on the f-file | "Hit the e5-knight and guard the f5-pawn."
25. King's Gambit: Cunningham | MORE[62].notes[10], line 1342 | ply 11, 6.O-O | "Castle anyway: a pawn down for the open f-file, a development lead and pressure on f7." | White has 6 pawns, Black 8 | "Castle anyway: two pawns down for the half-open f-file, a development lead and pressure on f7."
26. Evans Gambit | OPENINGS[29].notes[11], line 410 | ply 12, 6...exd4 | "Black grabs the pawn. You're a pawn down now. But watch what you get for it." | White has 6 pawns, Black 8; 8.cxd4 says 'down only the one pawn', which then follows | "Black grabs the pawn. You're two pawns down now. But watch what you get for it."
27. Evans Gambit > Compromised Defense (Black grabs everything) | OPENINGS[29].vars[0].notes[11], line 416 | ply 12, 6...exd4 | "Black grabs (a pawn up)." | White has 6 pawns, Black 8. Change 30 with it | "Black grabs (two pawns up)."
28. Scandinavian: Icelandic Gambit | MORE[54].notes[7], line 1302 | ply 8, 4...Bxe6 | "Recapture with the bishop; Black is fully developed and a pawn down for strong activity." | Black's knight b8 and bishop f8 are at home, the king is not castled | "Recapture with the bishop; Black is ahead in development and a pawn down for strong activity."
29. Italian Game > Giuoco Pianissimo (quiet) | OPENINGS[0].vars[0].notes[11], line 13 | ply 12, 6...d6 | "Both sides fully developed. A quiet maneuvering game where understanding plans beats memorizing moves." | White's knight b1 and bishop c1 and Black's bishop c8 are at home | "Both sides are castled. A quiet maneuvering game where understanding plans beats memorizing moves."

### Found on the second reading (30 goes with 27; 33 and 34 are a matter of words)

30. Evans Gambit > Compromised Defense (Black grabs everything) | OPENINGS[29].vars[0].notes[13], line 416 | ply 14, 7...dxc3 | "Black gets greedy and takes a SECOND pawn. Now you invest heavily for the attack." | White has 5 pawns, Black 8: it is the third pawn | "Black gets greedy and takes a THIRD pawn. Now you invest heavily for the attack."
31. Englund Gambit > The b2 trap (6.Bc3??) | OPENINGS[19].vars[0].notes[10], line 330 | ply 11, 6.Bc3 | "The trap! It defends a1 and hits the queen, but it's pinned to the king." | nothing pins the bishop yet; 6...Bb4 is the next move | "The trap! It defends a1 and hits the queen, but …Bb4 will pin it to the king."
32. Englund Gambit | OPENINGS[19].notes[15], line 323 | ply 16, 8...Qa5 | "The queen reaches safety on a5, still backing the pin on c3. Black is developed and ready for …Nf6 and …O-O. White stands better (the Englund is dubious), but Black has a real, active game." | a knight on f6 is taken by the e5-pawn; bishop c8 and knight g8 are at home; White's bishop on d2 stands behind the c3-knight | "The queen reaches safety on a5, still backing the pressure on c3. Black is ready for …Nge7 and …O-O. White stands better (the Englund is dubious), but Black has a real, active game."
33. Englund Gambit | OPENINGS[19].notes[11], line 323 | ply 12, 6...Bb4 | "Pin the c3-knight, develop, and shelter the queen's escape route." | White's bishop on d2 stands behind the knight, nothing dearer (a matter of words, less sure than the rest) | "Hit the c3-knight, develop, and shelter the queen's escape route."
34. Englund Gambit | OPENINGS[19].notes[13], line 323 | ply 14, 7...Qa3 | "The queen slips out, keeping the b4-bishop's pin alive." | the same (a matter of words) | "The queen slips out, keeping the b4-bishop's pressure alive."
35. Scandinavian: Portuguese | MORE[55].notes[5], line 1307 | ply 6, 3...Bg4 | "The Portuguese pin: develop with tempo and threaten …Qxd5 with pieces swarming." | no man stands between the bishop and the queen on d1: it hits her, it pins nothing | "The Portuguese idea: develop with tempo on the queen and threaten …Qxd5 with pieces swarming."
36. Rousseau Gambit > White grabs the pawn (4.exf5) | OPENINGS[18].vars[0].notes[13], line 301 | ply 14, 7...Bxf5 | "…Bxf5 wins the pawn back. A big center, the bishop pair, and a clear lead. Black is clearly better." | both sides have both bishops | "…Bxf5 wins the pawn back. A big center and a clear lead. Black is clearly better."
37. Fried Liver Attack > Black's safe defense (5...Na5!) | OPENINGS[34].vars[0].notes[13], line 506 | ply 14, 7...bxc6 | "Recapture. Black is a pawn down but has the bishop pair, fast development and open lines. Full, well-known compensation. Roughly equal." | both sides have both bishops | "Recapture. Black is a pawn down but has fast development and open lines. Full, well-known compensation. Roughly equal."
38. London System > Jobava London (2.Nc3, 3.Bf4) | OPENINGS[9].vars[1].notes[7], line 190 | ply 8, 4...e6 | "Develop solidly. The Jobava is the trendy, sharper cousin: with Nc3 (not c3), White keeps Nb5, e4, and quick-attack ideas. More punch than the classic London." | after 3...a6 the a6-pawn takes a knight on b5; the note at 3...a6 says it stops Nb5 | "Develop solidly. The Jobava is the trendy, sharper cousin: with Nc3 (not c3), White keeps e4 and quick-attack ideas. More punch than the classic London."

### The same words in the lessons' idea and plan texts (only the words to change are quoted)

39. Trompowsky Attack | OPENINGS[17].idea, line 279 | idea text | "2.Bg5 pins (or trades for) the f6-knight" | as 2 | "2.Bg5 hits (or trades for) the f6-knight"
40. Chigorin Defense | MORE[20].idea, line 1131 | idea text | "pin with …Bg4" | as 1 | "press with …Bg4"
41. Richter-Veresov Attack | MORE[23].idea, line 1146 | idea text | "pinning the f6-knight" | as 3 | "pressing the f6-knight"
42. Scandinavian: Portuguese | MORE[55].idea, line 1306 | idea text | "Black pins with …Bg4" | as 35 | "Black hits the queen with …Bg4"
43. Rousseau Gambit > Popular mistake (4.Nc3) | OPENINGS[18].vars[1].plans, line 307 | plan text | "Black has the bishop pair, an open g-file, and faster development." | as 22 and 23 | "Black has the bishop pair and a big center."
44. Italian Game > Two Knights Defense | OPENINGS[0].vars[1].plans, line 19 | plan text | "Black has the bishop pair and quick play" | both sides have both bishops | "Black has quick play"
45. Fried Liver Attack > Black's safe defense (5...Na5!) | OPENINGS[34].vars[0].plans, line 507 | plan text | "Black has the bishop pair and activity" | both sides have both bishops | "Black has activity"
