# The day Sign in with Apple goes on

For the build, after his steps 6 and 7 (ios/steps.html): his account at Apple exists, Apple is set up as a way to sign in at Firebase, and he has given
Apple's own logo file. One commit does all of it. Gates 518, 521 and 522 are red until every line below agrees with the app.

## The app
1. `siwa-logo-black.svg`: Apple's own file, unchanged, beside the icons, and in the list of `sw.js`. Nobody draws one.
2. `index.html`: `appleSignIn:true`. That is the whole switch, for the website and both store apps.
3. `ios/switches.json`: the client ID for Google's sign in inside the iPhone app (step 6). `ios/apple-rules.html.tpl`: 4.8 moves to Met.
4. The same day, on his own phone: sign in with Apple, hide the email, sign out, sign in with Google. Then add the other way in the Account sheet.

## The privacy page (`node store/pages/check.js` names each one that no longer holds)
5. `short-account`: "If you sign in, with Google or with Apple, your progress is kept in your account too, so it is there on your other devices."
6. `acct-choice`: "... and it is done with your Google account or your Apple Account. ..."
7. `id-what`: "A user ID, your name and your email address, as Google or Apple gives them to the app, and your profile photo from Google. If you hide your
   email, Apple gives the app an address made for it."
8. A new line under "Services your device talks to", `data-host="appleid.apple.com"`: "Apple: only when you sign in with Apple, or delete an account that does."

## The delete page
9. `d-account`: "If you are signed out, sign in the way you did before, with Google or with Apple."
10. `d-google`: "Google or Apple asks you to confirm that it is you. If you close that window, nothing is deleted."
11. `d-again`: "If the app says that this could not be confirmed, sign out, ..."
12. A line for what stays: Apple's own list of apps you sign in to. Deleting takes this app off it; where that fails, the app says where to remove it.

## The support page
13. `q-progress`: "Sign in the same way on both, with the same Google account or Apple Account: ..." And one sentence more: signed in, the Account sheet
    has a button to add the other way, and both then open the same account.

## The stores' forms (`store/forms/answers.json`, then `node store/forms/check.js write`)
14. Google, "Which methods of account creation": the answer stays OAuth; the reason names both ways.
15. Name and email, in both stores: from Google or from Apple. The photo comes from Google alone.
16. The notes for the reviewers name both buttons. The test account stays a Google account.
17. The line on Sign in with Apple under "later" goes.
