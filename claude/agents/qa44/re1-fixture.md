# QA44 fixture: 7.Re1, Kunal2023 (White) v rodelguadalupe

## 1. What exists in the repo (tree b1b2bc78)
- The real game's PGN is NOT in the repo. `git grep -i rodelguadalupe` hits only claude/agents/qa44/inventory.json:418,420 (the QA44 inventory, which itself says "PGN NOT in the repo").
- Gate 133 holds the position only: gates/regress/133-hint-texts-read-the-position.js:106 (F1) and :129 (F12), FEN r2qkb1r/1pp2ppp/p1n1pn2/3p4/3P2b1/2PBPN2/PP3PPP/RNBQ1RK1 w kq - 0 7, Re1, Inaccuracy, reply e5, best Nbd2. No PGN, no ply number.
- No game with this FEN prefix exists in gates/fixtures (brilliancy-motif-sample.json has similar London positions from other games, none match).
- No stored-games seed of his games in the harness (no ct_acctgames fixture of his real list). The KEV/LNG cards do not seed through the store: they carry the game inline, see 3.

## 2. Constructed game (NOT the real game)
Verified with the app's own engine (chess.jsx lines 40-135 getLegal/applyMove/makeMove/toSAN, cleanSAN :367, findMoveBySAN :4710), run in node. No chess.js exists in the repo or gates (gates/node_modules is absent; only esbuild) and pip install was blocked, so the app's own move code is the verifier. Script: scratchpad/qa44-verify.js, output: scratchpad/qa44-verify.out.

PGN (27 plies, ends after 14.Bxe4; the result is a choice, see 3):
    1. d4 d5 2. e3 Nf6 3. Bd3 Nc6 4. c3 Bg4 5. Nf3 e6 6. O-O a6 7. Re1 e5 8. Nbd2 Bd6 9. h3 Bh5 10. dxe5 Nxe5 11. Nxe5 Bxe5 12. Nf3 Bd6 13. e4 dxe4 14. Bxe4

Verification output:
    FEN after ply 12: r2qkb1r/1pp2ppp/p1n1pn2/3p4/3P2b1/2PBPN2/PP3PPP/RNBQ1RK1 w kq - 0 7
    target         : r2qkb1r/1pp2ppp/p1n1pn2/3p4/3P2b1/2PBPN2/PP3PPP/RNBQ1RK1 w kq - 0 7
    match(board+turn+castling+ep): true
    plies 27 ; ply13 Re1 ; ply14 e5 ; status playing
The app's toFEN prints halfmove/fullmove as "0 1" always (chess.jsx:54), so those two fields were set by hand: ply 12 is ...a6, a pawn move, so halfmove 0 is right, and fullmove is 7. Board, side, castling (kq; White has castled), ep match character for character.

Caveat, plainly: plies 1-12 are forced by the FEN, but the ORDER of those 12 plies and ALL of plies 13-27 beyond 7.Re1 e5 (and Re1/e5 themselves are his real moves) are invented. They will not match his real game; best move Nbd2 is the real engine verdict at the FEN so 7.Re1 should still grade Inaccuracy/Nbd2 (the position is the same), but the line card, later plies and the game total are those of this fake game. The 8.Nbd2 here is played as move 8, so the engine's "best" at ply 13 is unaffected.

## 3. Store shape and how the cards seed a game
- KEV/LNG cards (chess.jsx:13353 _KEVG, :13354 _LNGG, used at :13593 and :13600) look in the loaded list first, `(ccGamesRef.current||[]).find(x=>/184179360928/.test(x.pgn||''))`, and fall back to the inline object, then call `pickCcGame(g)` (:10754) after `setMode('analyze');setReview(null)`, in a setTimeout of 900 ms. So a card needs no store seeding, only the inline game object. A new card should do the same, finding by opponent name: `x.black==='rodelguadalupe'` (or /rodelguadalupe/i on the PGN), fallback to an inline `_REG`.
- Game object (what _KEVG has): `{src:'cc', acct:'Kunal2023', white:'Kunal2023', black:'rodelguadalupe', wr:'win'|'checkmated'|'resigned'|'timeout'|..., tc:'blitz', date:<ms epoch>, pgn:"<PGN text with headers + movetext>"}`. wr is the WHITE side's result code (gameInfo, :10614: 'win' means White won; losing codes mean Black won). Pick wr to match the Result header you write.
- PGN headers _KEVG uses: Date "YYYY.MM.DD", White, Black, Result, ECO, WhiteElo, BlackElo, TimeControl "300", Termination, Link "https://www.chess.com/game/live/<id>", EndTimeUTC, TimeClass "blitz", Rules "chess", ApiWhiteAccuracy, ApiBlackAccuracy. Minimum for a harness game (gate 169 :269): only pgn/white/black/wr/src/acct/tc/date. Real chess.com ids and ratings are not known, so invent none; put a clearly fake Link or omit it.
- Review key: `gkey(g)=src:date:white:black` (:10610); userColor comes from acct match (gameInfo :10614), so white must equal 'Kunal2023' (case-insensitive).
- If a gate/harness seeds the real store instead: gates/regress/169-review-sentences-name-moves.js:269 `ACCT=(u,pgn,white,black,wr)=>({ct_accts:['cc:'+u], ct_acctgames:{['cc:'+u]:[{src:'cc',acct:u,pgn,white,black,wr,tc:'blitz',date:Date.now()-86400000}]}, ct_pool:'3', ct_bril_reset_v1:'1'})` as localStorage; the app migrates ct_acctgames into IndexedDB 'ct'/'acctgames' on launch (chess.jsx:579, :869-874). Account ids are `cc:kunal2023` (acctId :846). Read it back with gates/lib.js acctGames().
- To land on ply 13 with the why sheet: the card (a step with fn) must, after Review opens, go to ply 13 and tap the why chip; QA44 inventory line says 'grade sheet opened by the why chip'. Not investigated here (research only).
