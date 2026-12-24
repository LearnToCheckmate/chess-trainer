Firebase's "Delete User Data": so that a deleted account leaves nothing behind (for OP16, about ten clicks, once)
1. console.firebase.google.com, your project, Extensions, search "Delete User Data" (made by Firebase), Install. It needs the Blaze plan, which your functions already run on.
2. Click through to "Configure extension". If it asks for a location: us-central1, where our functions run. Firestore Database ID: leave (default).
3. Cloud Firestore paths, exactly this, with no space after a comma: customers/{UID},ownerGrants/{UID},_limits/{UID}_scan,_limits/{UID}_ask
4. Cloud Firestore delete mode: Recursive. (With Shallow the subscriptions under customers would stay.)
5. Realtime Database and Cloud Storage paths: leave empty. Enable auto discovery: No. Then Install; it takes a few minutes.
6. Extensions, the Stripe one, Reconfigure: "Automatically delete customer objects in Stripe" on "Auto delete". The two work together; Stripe's own code says so.
7. Try it with a test account: scan one board, delete the account in the app. In Firestore, _limits and customers then hold nothing with that user ID.
8. Tell the run. The lines about the daily counts and the subscription then leave the delete page and the privacy page, and line 8 leaves the list for the stores.
Read on 23 Dec 2026: github.com/firebase/extensions (delete-user-data) and github.com/invertase/stripe-firebase-extensions (firestore-stripe-payments), both opened.
