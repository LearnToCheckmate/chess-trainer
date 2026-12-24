# SC4: his steps at the one console sitting (OP16)

Job: jobs/gemini-serves-the-owners-account-only-2026-12-23 (batch 18, #557). His answers 281 A and 292 A of Wed 23 Dec 2026.
About five minutes. Nothing here needs a new key or a new account.

## What changed
- Photo to board (the two scan buttons of New game) and Ask why (in Review's why bubble) are drawn for ONE account: the one whose own
  document `users/{uid}` carries `dev: true`. That is the mark that already gives his account the developer tools. Nobody else sees
  either, signed in or not.
- The functions `scanBoard` and `askWhy` refuse every other account before they read, count or send anything.

## The steps, in order
1. **Check the mark.** Firebase console > Firestore Database > `users` > his own document: the field `dev` is the boolean `true`.
   If the developer tools show on his phone today (the gallery, the Layout readout), it is already there and nothing is to do.
   It now also opens Gemini for that account, so no other account gets it.
2. **Deploy the scan function from main:** `firebase deploy --only functions:scanBoard`
   If it asks for a value for ANTHROPIC_API_KEY or GH_PAT, which this function does not use: type none, Enter. Setting the real key
   later (claude/agents/sc7/his-steps.md, step 5) replaces it. (From memory: it could not be tried here.)
   THIS STEP IS THE LOCK. Until it is done the function that is live today still answers every signed-in account: a player on an
   older copy of the app, or a call sent past the screen, still reaches Gemini. The app's change only takes the buttons away.
3. **Ask why has its own steps.** SC7 is built: `askWhy` asks Claude, for players who say they are 18 or older. It is deployed by
   itself, after he has made his account and key at Anthropic: `claude/agents/sc7/his-steps.md`. If the Functions page of the console
   lists `askWhy` today, that is the old one, which asks Gemini: SC7's deploy replaces it, or delete it there until then
   (`firebase functions:delete askWhy --region us-central1`).
   So in the sitting's list, "deploy the functions from main" means `scanBoard` and the server review copy, not `askWhy`.
4. **Try once, signed in as himself, on his phone:** New game > Scan with camera > a board is read and Check the board comes up.
   In Review, the why bubble has Ask why; after "I am 18 or older" a question answers "Ask why is not available yet." That is right
   until SC7's steps are done.
5. **Try once as anybody else** (signed out, or a second account): New game has no Scan with camera and no Upload a photo, and
   Review's why bubble has no Ask why.

## What is not his to do
- The privacy page already says it (Photo to board and Ask why are on the developer's own account only).
- When the phone reads a photo itself (SC5), the scan buttons come back for everybody and `scanBoard` is no longer called.
