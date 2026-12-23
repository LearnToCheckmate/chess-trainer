# HM16: the browser's Back, and the one thing no gate here can prove

Batch 18, #557, builder seat B1. Job `the-browsers-back-goes-back-one-screen-2026-12-23`, gate 471, story US-R282.

**What is owed: one try on a real phone.** The Back that Playwright presses always goes to the step before. The Back button of a real browser does not:
Chrome (Android and desktop), Safari and Firefox jump over a step that a page added without a tap. Chrome's own words: a page with a tap "can create many
unskippable same-document history entries, until either a cross-document navigation or a back/forward occurs", and all entries of one page share the
same state (docs/history_manipulation_intervention.md in the Chromium source, read through a web search; the page itself is not reachable from here). One step added at the wrong moment would therefore make Back leave the app from everywhere. So the app adds a step only at a tap,
and gate 471 (TC-HM16-p) reads that. Whether the button then stops at every step can only be seen on the button.

**The try, about a minute, in Chrome on an Android phone (or a desktop Chrome, with the mouse on the Back button):**
1. Open the website from another page, so that there is something to go back to.
2. Tap Discover, Openings, a lesson, its three dots. Press Back five times: the sheet, the lesson, Openings, Discover close in turn, Home stays, and the fifth leaves the site.
3. Start a game against the computer, make a move, press Back: Home, with the game offered there.
4. In a review tap Analyze, move a piece, press Back twice: the first asks, the second goes back to the moves.

If Back ever leaves the site before Home, write down the screen and the last thing tapped.

**How it is built** (chess.jsx: `NAV_ON`, `navTrail`, and the block "THE STEPS OF THE BROWSER'S HISTORY" in AppMain):
- A step holds only its number. `navTrail` keeps the screens he came through since Home; `navSheets` lists what can be open over them. A new sheet or
  screen needs one line there, or Back goes past it.
- Back does what the screen's own arrow or X does. A board that another screen has used since is not shown again; Back goes to the screen before it.
- A press of Back is never answered with a new step. Where it only asks, or closes a card that came by itself, the app goes forward again.
- In the app on an iPhone's Home Screen (`navigator.standalone`) all of it is off: there steps would give the swipe from the left edge, beside the board, a meaning.
