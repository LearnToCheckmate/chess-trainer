DR13 AND DR14 WAIT (the lead, 24 Dec 2026, about 9:40am ET: the orchestrator settles the large jobs with Kunal first). This is what seat B13 had when they were stopped; nothing of it is in
chess.jsx. The branch f13-dr13 stands on DR12 (f13-dr12 at bdf1f48f) and is not to be merged.

pure.txt      the pure part, run over his 40 games with the stored depth-16 numbers: spotDeal (which positions, in which order), spotProve (the engine's best at depth 16, what else is right, or no
              slip after all), spotReply (what the players he met played here, most common first), spotPin / spotFact / spotIdea (the sentences, by rule off the board), spotAskTxt. It goes into
              chess.jsx between spotLine's block and "WHAT HAS BEEN READ OF HIS GAMES"; the names go into gates/engine-extract.js beside the other spot names.
              Over his 40 games: 8 proven positions for each of two spots; 67 of 272 idea sentences fall back to "The move here is ...". No second reader has read them yet.
app-work.txt  ct_spotwork, what he has practiced: {v:1, s:{spot id:{at, p:{position:{ok:day} or {again:{at,day,due}}}}}}.
app-run.txt   the practice on the drill's own screen (drillKindRef 'spot'): spotLook, spotSays, spotJudge, spotRight, spotDone. A draft, never built.

What is still to write for DR13: the third kind in the drill (drillKindRef 'spot': titles, count box "Position 2 of 8" over the spot's name, no types row, the end card, Back to the page), puzzleFromSpot
at the top of puzzleFromMistake, startSpot, the hook in doMove (a verdict before matchesLine: known at once, or the engine looks first), the question in the white bubble before the first move
("The bishop on g4 pins your knight. In 5 of your games you missed the right move. What is it?" and, small, "From your game of 1 October"), "Practice this" on the page's cards, the sets made ready
by the reading loop and kept in ct_spots under p[id] = {sig, cards}, gate 567, US-R382, the pictures at four sizes.
DR14: due by DR7's rule (againState), "Since you practiced: 3 won of 5" (nothing under three games; green when better than before), Home's coach line once for a new spot, mended at ten games back at
his usual. Gate 568, US-R383.
