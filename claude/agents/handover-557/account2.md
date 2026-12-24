# account2: HIS PROGRESS, one question (reader's report, batch 18, tree 0e2d4c09, chess.jsx 8c7888a44e18, bundle int/read2.js 4af8b4bc49d1). STOPPED at 21:00Z, 23 Dec, on the stop word, after about 10 of 90 minutes: most of the list is not read yet (parts 3 and 4).

TRIED = run in node (the app's own functions, or the real Firestore SDK against a closed port on this machine). REASONED = the lines and the input. Nothing here has been seen in a browser.
Scripts: readers/w-account2 (fs-offline.js with NM=<S>/b16/capsync/ios/node_modules; partial-doc.js, pairs1.js, accts1.js, accts2.js with WT=<a tree>; each with its .out). None is waiting in the line, none runs over a second.

## 1. Findings, worst first

A2-1 | AC11, AC12, SYN-02 (older, but AC11 makes route b ordinary) | P0 class | After a dead line the account's copy is replaced by this phone's old one, with no merge.
 Why: index.html 316 _load is getDoc. On a dead line Firestore refuses it only while nothing is waiting to go up; with one small save waiting it ANSWERS, with the waiting fields only. TRIED, firebase 10.12.2:
 nothing waiting = refused 'unavailable'; the {pz} save waiting = exists true, fromCache true, data {pz, updatedAt} and no more. That answer has no ctProgress, so syncFoldLegacy gives null (TRIED, partial-doc.js), the merge
 is skipped, the pull counts as done, and syncSave queues every synced value and this phone's change times (REASONED, chess.jsx 8619, 8624, 8660, 8664). When the line is back each of them replaces the account's.
 Route a: he opens the app on a line that is on but carries nothing (a train, wifi without internet; navigator.onLine is true, so WB12's guard does not help). The board colours are saved 0.8 s after sign-in without waiting for
 the pull (11369), the pull ends some 10 s later with {theme, skin, hintprefs}; the line comes back with the app open. Route b: the app is open and pulled, the line drops, the first thing he does is solve a puzzle: that save goes at
 1 s (11379), the pull at 2.5 s gets {pz}.
 Lost: all that other devices put in the account since this phone's last real pull. A device that still holds its own copy gives it back at its next opening; one that was signed out with "Remove my data" (the default) does not.
 Mend: _load refuses an answer from the cache (getDocFromServer, or throw when snap.metadata.fromCache), so it is a failed pull and is tried again; the board colours' save waits for syncPulledRef as the puzzles' save does.
 Not proven: the whole route in a browser; that Firebase Auth hands over the signed-in user on such a line.

A2-2 | AC11, ERR-07 | P1 | On a phone with a full store a SIGNED-IN player's new progress is neither here nor in the account, and the message says the account would keep it: "This device is out of storage space, so new progress is
 not being saved. Free some space, or sign in to keep a copy in your account." The wrap throws before the change is timed, counted or pushed (8672 to 8676), and the backup reads only the store (8539), so a lesson, a streak day or
 a card that did not fit is never sent; it is gone at the next opening. Sign out then answers "all is in the account" (syncFlush compares q.sent with q.n, and n did not go up) and clears the phone without asking. REASONED.
 Mend: on a refused write of a synced key keep the text in memory and hand it to syncSave as `over`, count it in syncSeqRef, and say to a signed-in player what is true.

A2-5 | RV70, AC12 rule 3 | P1 | His own account drops off the list on BOTH phones when two lists add up to more than eight and the friends on them are not answered about, also when he has said yes to his own. TRIED with the
 shipped acctsCut and syncMerge (accts2.js): five accounts on each phone, his own on both and followed first, a friend's name in the iPad's box. The iPad puts out cc:kunal; the iPhone, with his name in its box, then takes it off too,
 with its stored games, because the mark is read before the cut. He is told (ct_acctout). With one friend answered "not mine" that friend goes and his own stays. Why: acctsCut knows two kinds (marked not his, or not), where the
 app's own acctRank (9287) knows three: his, not answered about, someone else's. So "his own account never drops out" (RV70's title) and rule 3's "first stay the names in his own two boxes" hold only on the phone that cuts.
 Mend: give acctsCut the third kind (his by his answer before not answered), and let a phone whose own box holds the name keep it. A ninth he types is refused by acctNoRoom (9298), so that way in is closed.

A2-3 | rule 9 of AC12 ("what he has earned is never lost by a merge"), older | P2 | Opening training goes back a step. ct_train holds one record a lesson, but the list that was changed last wins every lesson both have. TRIED
 (pairs1.js): Fork trained a 4th time on the iPad yesterday; the phone, offline since before that, trains Pin today; after its pull Fork is back at 3 with its old due day, here and in the account. Mend: merge lesson by lesson, the
 later `last` stands (one line in syncMerge). The rules page does not name ct_train as a union, the rule's own heading says "never".

A2-4 | #553, older | P2 | The review depth he picked for each game (ct_gdepth) is one value: a pick on one phone removes every pick made on the other since. TRIED (pairs1.js). Same mend, by game.

## 2. Tried and held

- DR7: a card answered right here keeps its `again` when an older app's copy, changed later, has none (pairs1.js). Two coach games from one set-up position are two: a saved coach game carries no fen (14005).
- The day format sorts as text, so "the later day" is right across a month and a year (9809).
- A clock two days ahead: a card solved on that phone and made again today stays away for two days (pairs1.js). The mark is the later time; nothing guards against a time in the future. Rare on a phone, not counted as a finding.
- With no connection at all at the opening WB12 does not start Firebase, so A2-1's route a needs a line that says it is on.

## 3. Half done, in the order I would go on

1. A2-1 through the app: the no-browser tool with a stand-in account whose load answers as fs-offline.out shows; then one browser run in the short lane with the real SDK files (f-b12/fbpkg/package) and every googleapis request refused.
2. A2-2 through the app: a setItem that throws QuotaExceededError for one key, signed in; read the account and press Sign out.
3. A2-5 through the app, two phones and one account; what acctForget takes with the account beside its games (cards, the kept reviews); the rest of RV70 and RV48.
4. The old app beside the new: take syncMerge and its family out of 135b2e43 too and run triples (old phone, new phone, account) for every one of the 32 keys, with stores that have no change times, old key shapes, a week offline.
   None of this has run. Pairs run so far: 11, made by hand (5 values, 6 of the followed accounts); no generator yet, so nothing may be claimed about the rest.
5. The moment between a card in the app's state and the same card in the store: a pull that lands there writes the list without it and marks nothing (8621 to 8638 with 8594). REASONED only, a few milliseconds wide.
6. HM12 against the shapes months-old builds wrote (git log over the writers of each key). The start of the app: what is written before the first answer. RV65, RV48, PZ17, DR11, LS18, PL10, RV57, WB12: not read.

## 4. Not covered
Everything under 3. No job in my list but AC11 and AC12's merge, push, pull, sign-out and the cloud bridge has been read whole.
