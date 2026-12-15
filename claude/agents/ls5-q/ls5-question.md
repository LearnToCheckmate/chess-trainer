# LS5 - the technique lesson, one worked example for you to judge (batch 17, B4)

Job: `jobs/lessons-teach-the-finish-not-the-method-2026-09-24`. You said the endgame lessons teach the last move of a technique, not
the technique. One lesson has been rebuilt as a technique, and nothing else will change until you have looked at it.

The lesson is "Queen Mate: the Box Method" (Endgames, last in the list). The idea is that it teaches a method in stages:

- **The king picks its own moves.** You play against a lone king that chooses its own replies, not against a fixed script.
- **Any move that follows the stage's rule is accepted**, not only the book move.
- **A move that breaks the rule is refused**, and the screen says why and shows the king's way out.
- **There is a failure line.** It plays the classic mistake through to the end and says why it fails.

Every picture below was taken at 375x761 (your phone), on the bundle built from this branch.

## The lesson, step by step

| Picture | What it shows |
|---|---|
| `ls5-1-stage1-intro-kunal761.png` | Practice opens on stage 1's goal: "Stage 1 of 2 · Box it in: drive the king to the edge, until every square it can reach is on the edge of the board." |
| `ls5-2-box-12-kunal761.png` | After 1.Qe4 Kc5: "Box: 12 squares". The box is every square the king can walk to. |
| `ls5-3-refused-Qe2-box-grows-kunal761.png` | 2.Qe2 is refused: "Qe2 lets the king out: its box grows from 12 squares to 20. The way out: Qe2 Kd5 ..." The board plays the way out, then goes back. |
| `ls5-5-stage1-done-kunal761.png` | After 6.Kc4 Ka4: "Stage 1 done. Stage 2 of 2 · Mate on the edge: checkmate it there." |
| `ls5-6-more-sheet-what-goes-wrong-kunal761.png` | New this build: the lesson's More sheet has a "What goes wrong" block with a "Stalemate" button. |
| `ls5-7-failure-line-stalemate-kunal761.png` | The failure line played to its end: 10.Qc6?? takes the last squares without giving check. Stalemate, a draw: "Shut the box only when the king still has a move, or with check." |

## Question 1: should this shape spread to the other technique lessons?

Today the other technique endgames are each still one scripted line: King & Queen Mate, King & Rook Mate, Two-Rook Checkmate, Two Bishops Mate, Bishop & Knight Mate, King & Pawn: the 6th Rank, Square of the Pawn, Lucena Position, Philidor Position, Queen vs Pawn and Rook vs Pawn.

- **A. Yes.** Convert the technique lessons to stages one at a time, each with its own stage rules and at least one failure line. Each conversion is its own build, with a gate.
- **B. Yes, but only the mates.** Do King & Rook Mate and Two Bishops Mate next, and leave king-and-pawn alone until you have seen those two.
- **C. Not yet.** Change this lesson first (tell us what), then ask again.
- **D. No.** Keep the scripted lessons, and keep this one as the only stage lesson.

## Question 2: the strict box rule refuses some moves that still win

Stage 1's rule is "never let the box grow", and it is strict: a move that makes the box even one square bigger is refused.

- **The case** (`ls5-4-strict-rule-refuses-Qe6-kunal761.png`): after 1.Qe4 Kc5, the move 2.Qe6 is refused. "Qe6 lets the king out: its box grows from 12 squares to 14." The position is still a win; Qe6 just isn't the method's move.
- **For comparison:** the book's own 4.Qe6 is accepted later in the line, because there it shrinks the box to 5 squares.

The options:

- **A. Keep it strict.** The lesson teaches the rule, so a move that breaks the rule is refused even if it still wins. This is how it works today.
- **B. Allow a small growth.** Accept a move that grows the box by at most N squares (for example 2) while the king is still boxed in by the same queen lines. Say "This lets the box grow by 2. It still wins, but the method keeps it from growing" instead of refusing.
- **C. Something else.** Tell us.

## What is not in this build

- **No other lesson was converted.**
- **The MEDIUM Two Bishops example is not built.** That is the version where the king defends with an engine. Its free-defender engine check gave false refusals on this machine.
- **These pictures were taken in Chromium, not on your phone.**
