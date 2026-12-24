# SC4: his steps at the one console sitting (OP16)

Job: jobs/gemini-serves-the-owners-account-only-2026-12-23 (batch 18, #557). His answers 281 A and 292 A of Wed 23 Dec 2026.
About five minutes. Nothing here needs a new key or a new account.

CHANGED by SC5 (jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23, the same batch): the phone reads a photo of a board itself, so the function
is deleted instead of deployed. The steps below are the new ones.

## What changed
- Photo to board (the two scan buttons of New game) is there for everybody, signed in or not. The photo is read on the phone and sent to nobody. The app
  no longer calls `scanBoard`.
- Ask why (in Review's why bubble) is drawn for ONE account: the one whose own document `users/{uid}` carries `dev: true`. That is the mark that already
  gives his account the developer tools.
- The function `scanBoard` in the repository refuses every other account. The one that is live today does not: it is older.

## The steps, in order
1. **Check the mark.** Firebase console > Firestore Database > `users` > his own document: the field `dev` is the boolean `true`.
   If the developer tools show on his phone today (the gallery, the Layout readout), it is already there and nothing is to do.
2. **Delete the scan function:** `firebase functions:delete scanBoard --region us-central1` (or in the console: Functions, scanBoard, the three dots, Delete).
   THIS STEP IS THE LOCK. Until it is done the function that is live today still answers every signed-in account: an older copy of the app, or a call sent
   past the app, still reaches Gemini.
3. **Delete its key:** `firebase functions:secrets:destroy GEMINI_API_KEY`. Nothing else uses it.
4. **Ask why has its own steps.** SC7 is built: `askWhy` asks Claude, for players who say they are 18 or older. It is deployed by
   itself, after he has made his account and key at Anthropic: `claude/agents/sc7/his-steps.md`. If the Functions page of the console
   lists `askWhy` today, that is the old one, which asks Gemini: SC7's deploy replaces it, or delete it there until then
   (`firebase functions:delete askWhy --region us-central1`).
   So in the sitting's list, "deploy the functions from main" does not mean `scanBoard`.
   CHANGED by AC24 (24 Dec 2026): in front of the sitting's first deploy, once, `firebase --version` must say 14.26.0 or newer, the first that knows
   Node 24, on which our functions run (it was Node 22); an older one: `npm install -g firebase-tools`. A deploy with `--only` moves the
   functions it names and no other, and each one named goes up on Node 24. `scanBoard`, the one of ours that stands on the server by our records,
   is on Node 22 and is deleted in step 2, so it needs no move. `firebase functions:list` shows what stands there and on which Node. Which
   function goes up in the sitting and which one waits: the table under "Before any deploy" in `functions/README.md`.
5. **Try once on his phone, signed in or not:** New game > Scan with camera, then the same with the phone in airplane mode: the board is found, read, and
   Check the board comes up.

## What is not his to do
- The privacy page already says it: a photo of a board is read on the device and sent to nobody.
- Once the function is gone, the next build takes it, its gates and the last Gemini line of the privacy page out (functions/README.md).
