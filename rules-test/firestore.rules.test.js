'use strict';
// rules-test/firestore.rules.test.js - EMULATOR TESTS FOR ../firestore.rules. #550 SEC-03..09 and SEC-16
// [docs/security-privacy-2026-11-12; Kunal "All 20, serious first"]. Batch 18 ON4 added the two 'usernames: ...' cases (not run here either).
//
// NOT RUN IN THE BUILD SANDBOX, SAID PLAINLY: the Firestore emulator is a Java download from Google's servers, which the build container
// does not have and may not fetch, so these cases were written and reasoned through but never executed. Run them before publishing the
// rules (Java 11+ and network for the first npm install):
//   cd rules-test && npm install
//   npx firebase emulators:exec --only firestore --project demo-ct "node --test firestore.rules.test.js"
// SINCE ON8 (batch 18) EVERY CASE HERE ALSO RUNS IN THE BUILD: gates/drive/rules.js reads firestore.rules and answers each request as the rules say, in Node, and gate 570
// runs this file on it (TC-ON8a). That is a reading of the rules' language and not the service: the emulator above stays the last word before publishing.
// Every case writes its own fixtures with security rules disabled, then acts as a named user. 'u-a' and 'u-b' are the two players;
// 'u-x' is a stranger with a Google account; null is signed out.
const {test, before, after, beforeEach} = require('node:test');
const fs = require('fs');
const path = require('path');
const {initializeTestEnvironment, assertSucceeds, assertFails} = require('@firebase/rules-unit-testing');
const {doc, getDoc, setDoc, updateDoc, deleteDoc, addDoc, collection, getDocs, query, where, arrayUnion, arrayRemove, deleteField, runTransaction} = require('firebase/firestore');

let env;
const as = (uid) => (uid ? env.authenticatedContext(uid, {name: uid}) : env.unauthenticatedContext()).firestore();
const seed = (fn) => env.withSecurityRulesDisabled((c) => fn(c.firestore()));
const A = {uid: 'u-a', name: 'A', photo: ''}, B = {uid: 'u-b', name: 'B', photo: ''};
const game = (o) => Object.assign({code: 'G1', status: 'active', moves: [], result: null, chat: [], tc: null, clk: null,
  createdAt: 1, updatedAt: 1, moveAt: 1, w: A, b: B}, o || {});

before(async () => {
  env = await initializeTestEnvironment({projectId: 'demo-ct',
    firestore: {rules: fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8')}});
});
after(async () => { await env.cleanup(); });
beforeEach(async () => { await env.clearFirestore(); });

// ── users (SEC-03, SEC-02)
test('users: owner only; coachfree only grows', async () => {
  await seed((db) => setDoc(doc(db, 'users/u-a'), {coachfree: 2}));
  await assertSucceeds(getDoc(doc(as('u-a'), 'users/u-a')));
  await assertFails(getDoc(doc(as('u-x'), 'users/u-a')));
  await assertFails(setDoc(doc(as('u-x'), 'users/u-a'), {x: 1}, {merge: true}));
  await assertSucceeds(setDoc(doc(as('u-a'), 'users/u-a'), {coachfree: 3}, {merge: true}));
  await assertFails(setDoc(doc(as('u-a'), 'users/u-a'), {coachfree: 0}, {merge: true}));
  await assertFails(getDocs(collection(as('u-a'), 'users')));
});

// ── users.dev (#550 wording check, "Only you"): set only in the console; no client write may create or change it
// SC7 (batch 18, #557): the yes before the first Ask why question is the player's own to give and to take back, on his own document alone. functions/index.js askWhy reads it there.
test('users: a player says he is 18 or older, and takes it back', async () => {
  await seed((db) => setDoc(doc(db, 'users/u-g'), {handle: 'g', coachfree: 1}));
  await assertSucceeds(updateDoc(doc(as('u-g'), 'users/u-g'), {ask18: true}));
  await assertSucceeds(updateDoc(doc(as('u-g'), 'users/u-g'), {ask18: false}));
  await assertSucceeds(setDoc(doc(as('u-new18'), 'users/u-new18'), {ask18: true}, {merge: true}));
  await assertFails(updateDoc(doc(as('u-other'), 'users/u-g'), {ask18: true}));
  await assertFails(updateDoc(doc(as(null), 'users/u-g'), {ask18: true}));
});

test('users: a client can never set or change dev', async () => {
  await assertFails(setDoc(doc(as('u-n'), 'users/u-n'), {dev: true}));
  await assertSucceeds(setDoc(doc(as('u-n'), 'users/u-n'), {ctProgress: {}}, {merge: true}));
  await assertFails(setDoc(doc(as('u-n'), 'users/u-n'), {dev: true}, {merge: true}));
  await seed((db) => setDoc(doc(db, 'users/u-d'), {dev: true, coachfree: 1}));
  await assertSucceeds(setDoc(doc(as('u-d'), 'users/u-d'), {ctProgress: {a: '1'}}, {merge: true}));
  await assertFails(setDoc(doc(as('u-d'), 'users/u-d'), {dev: false}, {merge: true}));
  await assertFails(updateDoc(doc(as('u-d'), 'users/u-d'), {dev: deleteField()}));
});

// ── games (SEC-04)
test('games: a started game is readable and writable only by its two players, never listable', async () => {
  await seed((db) => setDoc(doc(db, 'games/G1'), game()));
  await assertSucceeds(getDoc(doc(as('u-a'), 'games/G1')));
  await assertFails(getDoc(doc(as('u-x'), 'games/G1')));
  await assertFails(getDoc(doc(as(null), 'games/G1')));
  await assertFails(getDocs(collection(as('u-x'), 'games')));
  await assertFails(updateDoc(doc(as('u-x'), 'games/G1'), {result: '0-1', status: 'over'}));
  await assertSucceeds(updateDoc(doc(as('u-a'), 'games/G1'), {result: '0-1', status: 'over', endBy: 'resign'}));
});
test('games: create cannot overwrite an existing code, and the creator must be seated', async () => {
  await seed((db) => setDoc(doc(db, 'games/G1'), game()));
  await assertFails(setDoc(doc(as('u-x'), 'games/G1'), game({w: {uid: 'u-x'}, b: null, status: 'waiting'})));
  await assertFails(setDoc(doc(as('u-x'), 'games/G2'), game({code: 'G2', status: 'waiting', b: null})));   // creator not seated
  await assertSucceeds(setDoc(doc(as('u-x'), 'games/G2'), game({code: 'G2', status: 'waiting', w: {uid: 'u-x', name: 'X', photo: ''}, b: null})));
});
test('games: a waiting invite is readable by code and joinable into the empty seat only, as yourself', async () => {
  const w = game({status: 'waiting'}); delete w.b;
  await seed((db) => setDoc(doc(db, 'games/G1'), w));
  await assertSucceeds(getDoc(doc(as('u-x'), 'games/G1')));
  await assertFails(updateDoc(doc(as('u-x'), 'games/G1'), {status: 'active', b: {uid: 'u-b', name: 'B'}}));        // seating someone else
  await assertFails(updateDoc(doc(as('u-x'), 'games/G1'), {status: 'active', b: {uid: 'u-x'}, result: '0-1'}));     // and a result
  await assertFails(updateDoc(doc(as('u-x'), 'games/G1'), {status: 'active', w: {uid: 'u-x'}}));                    // the taken seat
  await assertSucceeds(updateDoc(doc(as('u-x'), 'games/G1'), {status: 'active', b: {uid: 'u-x', name: 'X', photo: ''}, updatedAt: 2, moveAt: 2}));
  await assertFails(getDoc(doc(as('u-b'), 'games/G1')));   // now started: the other stranger is out
});
test('games: chat is append-only under your own uid', async () => {
  await seed((db) => setDoc(doc(db, 'games/G1'), game()));
  await assertSucceeds(updateDoc(doc(as('u-a'), 'games/G1'), {chat: arrayUnion({uid: 'u-a', name: 'A', text: 'hi', t: 1})}));
  await assertFails(updateDoc(doc(as('u-a'), 'games/G1'), {chat: arrayUnion({uid: 'u-b', name: 'B', text: 'I resign', t: 2})}));
  await assertFails(updateDoc(doc(as('u-x'), 'games/G1'), {chat: arrayUnion({uid: 'u-x', name: 'X', text: 'spam', t: 3})}));
  // AO-18 (batch 18, the final read): no line comes out, neither the other's nor one's own, but with the seat, when the account is deleted; and "Deleted player" is not given another name again
  const a1 = {uid: 'u-a', name: 'A', text: 'hi', t: 1}, b1 = {uid: 'u-b', name: 'B', text: 'you idiot', t: 2};
  for (const gone of [{uid: 'u-b', name: 'Deleted player', photo: ''}, {uid: '', name: 'Deleted player', photo: ''}]) {   // as the live app leaves its seat, and as this one does
    await seed((db) => setDoc(doc(db, 'games/G1'), game({chat: [a1, b1]})));
    for (const chat of [[a1], [b1], []]) await assertFails(updateDoc(doc(as('u-b'), 'games/G1'), {chat}));
    await assertFails(updateDoc(doc(as('u-b'), 'games/G1'), {chat: [a1], b: {uid: 'u-b', name: 'Bert', photo: ''}}));
    await assertFails(updateDoc(doc(as('u-a'), 'games/G1'), {chat: [a1], b: gone}));                                   // the other player's seat
    await assertSucceeds(updateDoc(doc(as('u-b'), 'games/G1'), {chat: [a1], b: gone, updatedAt: 3}));
    await assertFails(updateDoc(doc(as('u-b'), 'games/G1'), {b: {uid: 'u-b', name: 'B', photo: ''}}));
  }
});
test('games: seats cannot be swapped and a player may rewrite only their own seat', async () => {
  await seed((db) => setDoc(doc(db, 'games/G1'), game()));
  await assertFails(updateDoc(doc(as('u-a'), 'games/G1'), {b: {uid: 'u-x', name: 'X'}}));
  await assertFails(updateDoc(doc(as('u-a'), 'games/G1'), {b: {uid: 'u-b', name: 'Renamed'}}));
  await assertSucceeds(updateDoc(doc(as('u-a'), 'games/G1'), {w: {uid: 'u-a', name: 'Deleted player', photo: ''}}));
  await assertFails(updateDoc(doc(as('u-a'), 'games/G1'), {status: 'waiting'}));
});
// batch 18 AC14: Delete account takes the user ID out of the player's own seat of a started game
test('games: a deleted account leaves its own seat with no user ID, and nobody can take it', async () => {
  await seed((db) => setDoc(doc(db, 'games/G1'), game()));
  await assertFails(updateDoc(doc(as('u-a'), 'games/G1'), {b: {uid: '', name: 'Deleted player', photo: ''}}));   // the other player's seat
  await assertFails(updateDoc(doc(as('u-a'), 'games/G1'), {w: {uid: '', name: 'A', photo: ''}}));                // only as "Deleted player"
  await assertSucceeds(updateDoc(doc(as('u-a'), 'games/G1'), {w: {uid: '', name: 'Deleted player', photo: ''}}));
  await assertFails(getDoc(doc(as('u-a'), 'games/G1')));                                                         // no longer a player of it
  await assertSucceeds(getDoc(doc(as('u-b'), 'games/G1')));
  await assertFails(updateDoc(doc(as('u-x'), 'games/G1'), {w: {uid: 'u-x', name: 'X'}}));                        // a stranger
  await assertFails(updateDoc(doc(as('u-b'), 'games/G1'), {w: {uid: 'u-b', name: 'B'}}));                        // or the opponent
  await seed((db) => setDoc(doc(db, 'games/G2'), game({code: 'G2', status: 'waiting', b: null})));
  await assertFails(updateDoc(doc(as('u-a'), 'games/G2'), {w: {uid: '', name: 'Deleted player', photo: ''}}));   // a waiting invite is deleted instead
});

// ── call signalling (SEC-05)
test('call: only the two players read or write the offer, answer and ICE candidates', async () => {
  await seed(async (db) => { await setDoc(doc(db, 'games/G1'), game()); await setDoc(doc(db, 'games/G1/call/signal'), {rtc: {from: 'u-a', offer: {sdp: 'v=0'}}}); });
  await assertSucceeds(getDoc(doc(as('u-b'), 'games/G1/call/signal')));
  await assertFails(getDoc(doc(as('u-x'), 'games/G1/call/signal')));
  await assertFails(setDoc(doc(as('u-x'), 'games/G1/call/signal'), {rtc: {from: 'u-x', offer: {sdp: 'v=0'}}}));
  await assertFails(setDoc(doc(as('u-a'), 'games/G1/call/signal'), {rtc: {from: 'u-x', offer: {sdp: 'v=0'}}}));
  await assertSucceeds(setDoc(doc(as('u-b'), 'games/G1/call/signal'), {rtcC_b: ['{}']}, {mergeFields: ['rtcC_b']}));
});
// ── the open screen's word (ON6, batch 18): games/{code}/call/here_<uid> is that player's alone - the other player of the game cannot write it (and so
// silence his alerts), read it (and see whether his screen is open) or delete it. Written, not run here (no emulator); gate 582 TC-ON6-14 and TC-ON6-25.
test('call: here_<uid> is read, written and deleted by that player alone', async () => {
  await seed(async (db) => { await setDoc(doc(db, 'games/G1'), game()); });
  await assertSucceeds(setDoc(doc(as('u-a'), 'games/G1/call/here_u-a'), {n: 3, at: 1}));
  await assertSucceeds(getDoc(doc(as('u-a'), 'games/G1/call/here_u-a')));
  await assertFails(setDoc(doc(as('u-b'), 'games/G1/call/here_u-a'), {n: 99, at: 1}));       // the other player says his screen is open
  await assertFails(getDoc(doc(as('u-b'), 'games/G1/call/here_u-a')));                        // or looks whether it is
  await assertFails(deleteDoc(doc(as('u-b'), 'games/G1/call/here_u-a')));
  await assertFails(setDoc(doc(as('u-x'), 'games/G1/call/here_u-x'), {n: 1, at: 1}));        // a stranger to the game
  await assertSucceeds(setDoc(doc(as('u-b'), 'games/G1/call/here_u-b'), {n: 3, at: 1}));
  await assertSucceeds(deleteDoc(doc(as('u-a'), 'games/G1/call/here_u-a')));
});

// ── mm (SEC-06)
test('mm: own entry only; waiting entries listable; another entry may be marked matched only with a game seating both', async () => {
  await seed(async (db) => { await setDoc(doc(db, 'mm/u-a'), {uid: 'u-a', name: 'A', photo: '', tc: null, status: 'waiting', t: 1});
    await setDoc(doc(db, 'games/G1'), game()); await setDoc(doc(db, 'games/G9'), game({code: 'G9', b: {uid: 'u-x'}})); });
  await assertSucceeds(getDocs(query(collection(as('u-b'), 'mm'), where('status', '==', 'waiting'))));
  await assertFails(setDoc(doc(as('u-b'), 'mm/u-a'), {uid: 'u-a', name: 'A', photo: '', tc: null, status: 'waiting', t: 2}));
  await assertFails(updateDoc(doc(as('u-b'), 'mm/u-a'), {status: 'matched', gameId: 'G9', matchedAt: 1}));   // G9 seats u-x, not u-b
  await assertFails(updateDoc(doc(as('u-b'), 'mm/u-a'), {status: 'matched', gameId: 'NOPE', matchedAt: 1}));
  await assertSucceeds(updateDoc(doc(as('u-b'), 'mm/u-a'), {status: 'matched', gameId: 'G1', matchedAt: 1}));
  await assertFails(deleteDoc(doc(as('u-b'), 'mm/u-a')));
});

// ── tournaments (SEC-07)
test('tournaments: host creates and runs; others only add or remove their own entry', async () => {
  await seed((db) => setDoc(doc(db, 'tournaments/T1'), {name: 'T', host: 'u-a', status: 'upcoming', players: [A], createdAt: 1}));
  const made = {name: 'T', format: 'swiss', tc: {init: 300, inc: 0}, startAt: 5, status: 'upcoming'};   // as the app makes one (AO-15: the rules look at its form now)
  await assertFails(addDoc(collection(as('u-x'), 'tournaments'), {...made, host: 'u-a', players: []}));
  await assertSucceeds(addDoc(collection(as('u-x'), 'tournaments'), {...made, host: 'u-x', players: [{uid: 'u-x', name: 'X'}]}));
  await assertFails(updateDoc(doc(as('u-x'), 'tournaments/T1'), {status: 'live'}));
  await assertFails(updateDoc(doc(as('u-x'), 'tournaments/T1'), {players: arrayUnion({uid: 'u-b', name: 'B'})}));
  await assertSucceeds(updateDoc(doc(as('u-x'), 'tournaments/T1'), {players: arrayUnion({uid: 'u-x', name: 'X', photo: ''}), updatedAt: 2}));
  await assertFails(updateDoc(doc(as('u-x'), 'tournaments/T1'), {players: arrayRemove(A)}));
  await assertSucceeds(updateDoc(doc(as('u-x'), 'tournaments/T1'), {players: arrayRemove({uid: 'u-x', name: 'X', photo: ''}), updatedAt: 3}));
  await assertSucceeds(updateDoc(doc(as('u-a'), 'tournaments/T1'), {status: 'live', schedule: []}));
  // batch 18 B44 (the final read's AO-14): whoever leaves takes out his own entry however often the host has written it, and from a list of any length; nobody else's goes with it
  const X = {uid: 'u-x', name: 'X', photo: ''}, many = [...Array(300)].map((_, i) => ({uid: 'u-' + i, name: 'N'}));
  await seed((db) => setDoc(doc(db, 'tournaments/T2'), {name: 'T', host: 'u-a', status: 'upcoming', players: [A, X, X, {uid: 'u-x', name: 'Y'}], createdAt: 1}));
  await assertFails(updateDoc(doc(as('u-x'), 'tournaments/T2'), {players: []}));
  await assertFails(updateDoc(doc(as('u-b'), 'tournaments/T2'), {players: arrayRemove(X)}));
  await assertSucceeds(updateDoc(doc(as('u-x'), 'tournaments/T2'), {players: arrayRemove(X), updatedAt: 2}));
  await assertSucceeds(updateDoc(doc(as('u-x'), 'tournaments/T2'), {players: arrayRemove({uid: 'u-x', name: 'Y'}), updatedAt: 3}));
  await seed((db) => setDoc(doc(db, 'tournaments/T3'), {name: 'T', host: 'u-a', status: 'upcoming', players: many.concat([X]), createdAt: 1}));
  await assertSucceeds(updateDoc(doc(as('u-x'), 'tournaments/T3'), {players: arrayRemove(X), updatedAt: 2}));
  await assertFails(updateDoc(doc(as('u-x'), 'tournaments/T3'), {players: arrayUnion(X), updatedAt: 3}));
});

// ── friends (SEC-08)
test('friends: requests under your own uid; a friendship only from a pending request addressed to you', async () => {
  await assertFails(addDoc(collection(as('u-x'), 'friendReqs'), {from: 'u-a', fromName: 'A', to: 'u-b', status: 'pending', at: 1}));
  await seed((db) => setDoc(doc(db, 'friendReqs/R1'), {from: 'u-a', fromName: 'A', to: 'u-b', status: 'pending', at: 1}));
  await assertFails(getDoc(doc(as('u-x'), 'friendReqs/R1')));
  await assertFails(addDoc(collection(as('u-x'), 'friends'), {users: ['u-a', 'u-x'], names: {'u-a': 'A', 'u-x': 'X'}, at: 1, req: 'R1'}));
  await assertFails(addDoc(collection(as('u-b'), 'friends'), {users: ['u-a', 'u-b'], names: {'u-a': 'Someone else', 'u-b': 'B'}, at: 1, req: 'R1'}));
  await assertSucceeds(addDoc(collection(as('u-b'), 'friends'), {users: ['u-a', 'u-b'], names: {'u-a': 'A', 'u-b': 'B'}, at: 1, req: 'R1'}));
  await assertSucceeds(getDocs(query(collection(as('u-a'), 'friends'), where('users', 'array-contains', 'u-a'))));
  await assertFails(getDocs(query(collection(as('u-x'), 'friends'), where('users', 'array-contains', 'u-a'))));
});
// ON10 (batch 18, jobs/two-friends-who-both-tap-accept-are-friends-once-2026-12-23): the app names a pair's one friendship by the two IDs and a request by its sender and its receiver,
// and leans on these refusals: the second of two writes that cross is an update, which nobody may make. Written, NOT RUN here (no emulator); gate 598 drives index.html's own bridge
// against a function that models these two blocks, and its TC-ON10q checks the rules TEXT.
test('friends: two Accepts that cross make one friendship; a request is not sent twice; each end may clear a request', async () => {
  const F = (from, me) => ({users: [from, me], names: {[from]: from === 'u-a' ? 'A' : 'B', [me]: me === 'u-a' ? 'A' : 'B'}, at: 1, req: from + '_' + me});
  await assertSucceeds(setDoc(doc(as('u-a'), 'friendReqs/u-a_u-b'), {from: 'u-a', fromName: 'A', to: 'u-b', status: 'pending', at: 1}));
  await assertFails(setDoc(doc(as('u-a'), 'friendReqs/u-a_u-b'), {from: 'u-a', fromName: 'A', to: 'u-b', status: 'pending', at: 2}));   // a second tap
  await assertSucceeds(setDoc(doc(as('u-b'), 'friendReqs/u-b_u-a'), {from: 'u-b', fromName: 'B', to: 'u-a', status: 'pending', at: 1}));
  await assertSucceeds(setDoc(doc(as('u-b'), 'friends/u-a_u-b'), F('u-a', 'u-b')));                                                     // B accepts A's request
  await assertFails(setDoc(doc(as('u-a'), 'friends/u-a_u-b'), F('u-b', 'u-a')));                                                        // A accepts B's in the same moment
  await assertSucceeds(deleteDoc(doc(as('u-b'), 'friendReqs/u-a_u-b')));                                                                // each request is cleared by either end
  await assertSucceeds(deleteDoc(doc(as('u-b'), 'friendReqs/u-b_u-a')));
  await assertFails(deleteDoc(doc(as('u-a'), 'friendReqs/u-b_u-a')));                                                                   // gone already: refused, and the app passes over it
});

// ── usernames (ON4, batch 18; jobs/friends-add-each-other-by-a-username-not-the-long-id-2026-12-20): the @username a friend is added by.
// usernames/{handle} = {uid, at}; the id is the username, 3 to 20 of a-z, 0-9 and underscore. Written, NOT RUN here (no emulator in the
// build sandbox); gate 428's TC-ON4-09 checks the rules TEXT and its other lines drive the app against a stand-in that models these rules.
test('usernames: a handle is claimed once, under your own uid, in the app\'s shape; only its owner frees it; signed-in players read it', async () => {
  await assertFails(setDoc(doc(as(null), 'usernames/kunal'), {uid: 'u-a', at: 1}));                          // signed out
  await assertFails(setDoc(doc(as('u-a'), 'usernames/kunal'), {uid: 'u-b', at: 1}));                         // a claim for another uid
  await assertSucceeds(setDoc(doc(as('u-a'), 'usernames/kunal'), {uid: 'u-a', at: 1}));
  await assertFails(setDoc(doc(as('u-b'), 'usernames/kunal'), {uid: 'u-b', at: 2}));                         // a second claim of a taken handle
  await assertFails(setDoc(doc(as('u-a'), 'usernames/kunal'), {uid: 'u-a', at: 3}));                         // even its owner cannot write it again
  await assertFails(updateDoc(doc(as('u-a'), 'usernames/kunal'), {at: 4}));
  await assertFails(updateDoc(doc(as('u-a'), 'usernames/kunal'), {uid: 'u-b'}));                             // or hand it to someone else
  // the id is the username: 3 to 20 of a-z, 0-9 and underscore, small letters only
  await assertFails(setDoc(doc(as('u-a'), 'usernames/ab'), {uid: 'u-a', at: 1}));                            // two characters
  await assertFails(setDoc(doc(as('u-a'), 'usernames/abcdefghijklmnopqrstu'), {uid: 'u-a', at: 1}));         // twenty-one
  await assertFails(setDoc(doc(as('u-a'), 'usernames/Kunal'), {uid: 'u-a', at: 1}));                         // a capital
  await assertFails(setDoc(doc(as('u-a'), 'usernames/ku-nal'), {uid: 'u-a', at: 1}));                        // a hyphen
  await assertFails(setDoc(doc(as('u-a'), 'usernames/ku nal'), {uid: 'u-a', at: 1}));                        // a space
  await assertSucceeds(setDoc(doc(as('u-a'), 'usernames/abc'), {uid: 'u-a', at: 1}));                        // three
  await assertSucceeds(setDoc(doc(as('u-a'), 'usernames/abcdefghijklmnopqrst'), {uid: 'u-a', at: 1}));       // twenty
  await assertSucceeds(setDoc(doc(as('u-a'), 'usernames/a_1'), {uid: 'u-a', at: 1}));
  // the shape: uid and at, nothing else
  await assertFails(setDoc(doc(as('u-a'), 'usernames/extra'), {uid: 'u-a', at: 1, name: 'A'}));
  await assertFails(setDoc(doc(as('u-a'), 'usernames/noat'), {uid: 'u-a'}));
  await assertFails(setDoc(doc(as('u-a'), 'usernames/badat'), {uid: 'u-a', at: 'now'}));
  // the lookup: any signed-in player, by username or by account; nobody signed out
  await assertSucceeds(getDoc(doc(as('u-b'), 'usernames/kunal')));
  await assertSucceeds(getDoc(doc(as('u-b'), 'usernames/nobody')));                                         // a free username reads as not found
  await assertSucceeds(getDocs(query(collection(as('u-b'), 'usernames'), where('uid', '==', 'u-a'))));
  await assertSucceeds(getDocs(query(collection(as('u-b'), 'usernames'), where('uid', 'in', ['u-a', 'u-x']))));
  await assertFails(getDoc(doc(as(null), 'usernames/kunal')));
  await assertFails(getDocs(query(collection(as(null), 'usernames'), where('uid', '==', 'u-a'))));
  // only its owner frees it, and then the next player may claim it
  await assertFails(deleteDoc(doc(as('u-b'), 'usernames/kunal')));
  await assertFails(deleteDoc(doc(as(null), 'usernames/kunal')));
  await assertSucceeds(deleteDoc(doc(as('u-a'), 'usernames/kunal')));
  await assertSucceeds(setDoc(doc(as('u-b'), 'usernames/kunal'), {uid: 'u-b', at: 5}));
});
// the three transactions index.html's handleClaim makes, with the same reads and writes in the same order
test('usernames: the app\'s claim and rename are one transaction with users/{uid}.handle, and a rename onto a taken handle changes nothing', async () => {
  const claim = (who, h) => { const db = as(who); return runTransaction(db, async (tx) => {
    const uref = doc(db, 'users/' + who), href = doc(db, 'usernames/' + h);
    const us = await tx.get(uref); const old = us.exists() ? us.data().handle : null;
    const hs = await tx.get(href); const mine = hs.exists() && hs.data().uid === who;
    let oref = null; if (old && old !== h) { const o = doc(db, 'usernames/' + old); const os = await tx.get(o); if (os.exists() && os.data().uid === who) oref = o; }
    if (!mine) tx.set(href, {uid: who, at: 1});                 // a taken handle is written anyway here, so the RULES are what refuse it
    if (oref) tx.delete(oref);
    if (old !== h) tx.set(uref, {handle: h, updatedAt: 1}, {merge: true});
  }); };
  const has = async (p) => { let x = false; await seed(async (db) => { x = (await getDoc(doc(db, p))).exists(); }); return x; };
  const handle = async (who) => { let h = null; await seed(async (db) => { const d = await getDoc(doc(db, 'users/' + who)); h = d.exists() ? d.data().handle : null; }); return h; };
  await seed((db) => setDoc(doc(db, 'usernames/taken'), {uid: 'u-x', at: 1}));
  // the first claim, on an account with no users document yet (the merge write creates it)
  await assertSucceeds(claim('u-a', 'kunal'));
  if (!(await has('usernames/kunal')) || (await handle('u-a')) !== 'kunal') throw new Error('the claim did not write both documents');
  // an account whose users document already holds progress keeps it
  await seed((db) => setDoc(doc(db, 'users/u-b'), {coachfree: 2, ctProgress: {a: '1'}}));
  await assertSucceeds(claim('u-b', 'bee'));
  // the rename: new created, old deleted, the account's handle moved - together
  await assertSucceeds(claim('u-a', 'kunalm'));
  if ((await has('usernames/kunal')) || !(await has('usernames/kunalm')) || (await handle('u-a')) !== 'kunalm') throw new Error('the rename did not free the old username');
  // a rename onto a taken handle is refused as a whole: the old username is still his and the account still names it
  await assertFails(claim('u-a', 'taken'));
  if (!(await has('usernames/kunalm')) || (await handle('u-a')) !== 'kunalm') throw new Error('a refused rename changed something');
  // the freed username can be claimed by another player
  await assertSucceeds(claim('u-b', 'kunal'));
  // account deletion's step: the owner finds his own username by uid and deletes it
  const mine = await getDocs(query(collection(as('u-a'), 'usernames'), where('uid', '==', 'u-a')));
  await assertSucceeds(Promise.all(mine.docs.map((d) => deleteDoc(d.ref))));
  if (await has('usernames/kunalm')) throw new Error('the account\'s username was not freed');
});

// ── nearby (SEC-16)
test('nearby: your own entry only', async () => {
  await assertFails(setDoc(doc(as('u-x'), 'nearby/u-a'), {uid: 'u-a', name: 'A', geo: 'zip:sw1', at: 1}));
  await assertSucceeds(setDoc(doc(as('u-a'), 'nearby/u-a'), {uid: 'u-a', name: 'A', geo: 'zip:sw1', at: 1}));
  await assertFails(deleteDoc(doc(as('u-x'), 'nearby/u-a')));
});
// SS6 (batch 18, the final read): opened again the app reads its player's own entry, so that Stop is there, and Stop removes it; an entry always has its time, or it would never end
test('nearby: his own entry can be read and removed, there or not, and always carries its time', async () => {
  await assertSucceeds(getDoc(doc(as('u-a'), 'nearby/u-a')));
  await assertFails(setDoc(doc(as('u-a'), 'nearby/u-a'), {uid: 'u-a', name: 'A', geo: 'zip:sw1'}));
  await assertFails(setDoc(doc(as('u-a'), 'nearby/u-a'), {uid: 'u-a', name: 'A', geo: 'zip:sw1', at: 'never'}));
  await assertSucceeds(setDoc(doc(as('u-a'), 'nearby/u-a'), {uid: 'u-a', name: 'A', geo: 'zip:sw1', at: 1}));
  await assertSucceeds(getDoc(doc(as('u-a'), 'nearby/u-a')));
  await assertFails(getDoc(doc(as(null), 'nearby/u-a')));
  await assertSucceeds(deleteDoc(doc(as('u-a'), 'nearby/u-a')));
  await assertSucceeds(deleteDoc(doc(as('u-a'), 'nearby/u-a')));   // two taps on Stop, or two phones
});

// ── customers (SEC-09)
test('customers: no client ever writes a subscription; checkout sessions are the owner\'s', async () => {
  await assertFails(setDoc(doc(as('u-a'), 'customers/u-a/subscriptions/s1'), {status: 'active'}));
  await assertFails(getDoc(doc(as('u-x'), 'customers/u-a/subscriptions/s1')));
  await assertSucceeds(addDoc(collection(as('u-a'), 'customers/u-a/checkout_sessions'), {price: 'p', mode: 'subscription'}));
  await assertFails(addDoc(collection(as('u-x'), 'customers/u-a/checkout_sessions'), {price: 'p'}));
});

// ── everything else
// ── ownerGrants (#551 batch 12, jobs/kunals-own-account-gets-pro-without-paying-2026-11-17): written only in the console; the owner
// reads their own; no client may read another's, list them, or create, change or delete one - so no client can turn Pro on.
test('ownerGrants: the owner reads their own grant; no client can write, list or read another', async () => {
  await assertFails(setDoc(doc(as('u-a'), 'ownerGrants/u-a'), {pro: true}));
  await assertFails(setDoc(doc(as('u-x'), 'ownerGrants/u-a'), {pro: true}));
  await assertFails(setDoc(doc(as(null), 'ownerGrants/u-a'), {pro: true}));
  await assertSucceeds(getDoc(doc(as('u-a'), 'ownerGrants/u-a')));   // reading a missing grant is allowed: it reads as no grant
  await seed((db) => setDoc(doc(db, 'ownerGrants/u-a'), {pro: true}));
  await assertSucceeds(getDoc(doc(as('u-a'), 'ownerGrants/u-a')));
  await assertFails(getDoc(doc(as('u-x'), 'ownerGrants/u-a')));
  await assertFails(getDoc(doc(as(null), 'ownerGrants/u-a')));
  await assertFails(getDocs(collection(as('u-a'), 'ownerGrants')));
  await assertFails(updateDoc(doc(as('u-a'), 'ownerGrants/u-a'), {pro: false}));
  await assertFails(deleteDoc(doc(as('u-a'), 'ownerGrants/u-a')));
  await assertFails(setDoc(doc(as('u-x'), 'ownerGrants/u-x'), {pro: true}, {merge: true}));
  // and a grant gives nothing else: the owner still cannot write a subscription
  await assertFails(setDoc(doc(as('u-a'), 'customers/u-a/subscriptions/s1'), {status: 'active'}));
});

// ── blocks and reports (ON8, batch 18; jobs/report-and-block-beside-the-other-players-name-2026-12-23)
const block = (by, who, o) => Object.assign({by, who, name: who, at: 1}, o || {});
test('blocks: written, read and taken back by the player who blocks, and by nobody else', async () => {
  await assertSucceeds(setDoc(doc(as('u-a'), 'blocks/u-a_u-b'), block('u-a', 'u-b')));
  await assertSucceeds(getDoc(doc(as('u-a'), 'blocks/u-a_u-b')));
  await assertSucceeds(getDocs(query(collection(as('u-a'), 'blocks'), where('by', '==', 'u-a'))));
  await assertFails(getDoc(doc(as('u-b'), 'blocks/u-a_u-b')));                                             // the blocked player is not told
  await assertFails(getDocs(query(collection(as('u-b'), 'blocks'), where('who', '==', 'u-b'))));           // nor can they ask who has blocked them
  await assertFails(deleteDoc(doc(as('u-b'), 'blocks/u-a_u-b')));
  await assertFails(setDoc(doc(as('u-x'), 'blocks/u-a_u-x'), block('u-a', 'u-x')));                        // in another player's name
  await assertFails(setDoc(doc(as('u-a'), 'blocks/other'), block('u-a', 'u-x')));                          // under another name
  await assertFails(setDoc(doc(as('u-a'), 'blocks/u-a_u-a'), block('u-a', 'u-a')));                        // yourself
  await assertFails(setDoc(doc(as('u-a'), 'blocks/u-a_u-x'), block('u-a', 'u-x', {note: 'x'})));           // a field the app does not write
  await assertFails(setDoc(doc(as(null), 'blocks/u-n_u-a'), block('u-n', 'u-a')));                         // signed out
  await assertSucceeds(deleteDoc(doc(as('u-a'), 'blocks/u-a_u-b')));
});
// the same writes, made by each of the two, before the block and after it, whichever of the two has blocked the other
const REACH = {
  'a message': (me) => updateDoc(doc(as(me), 'games/G1'), {chat: arrayUnion({uid: me, name: me, text: 'hello', t: 5})}),
  'a call': (me) => setDoc(doc(as(me), 'games/G1/call/signal'), {rtc: {from: me, offer: {sdp: 'v=0'}}}, {mergeFields: ['rtc']}),
  'a rematch offered': (me) => updateDoc(doc(as(me), 'games/G3'), {rematchBy: me === 'u-a' ? 'w' : 'b'}),
  'a rematch begun': (me) => updateDoc(doc(as(me), 'games/G3'), {moves: [], result: null, status: 'active'}),
  'a new name in the seat': (me) => updateDoc(doc(as(me), 'games/G1'), {[me === 'u-a' ? 'w' : 'b']: {uid: me, name: 'words', photo: ''}}),
  'a Quick match': (me) => setDoc(doc(as(me), 'games/Q1'), game({code: 'Q1'})),
  'a challenge': (me, him) => setDoc(doc(as(me), 'games/C1'), game({code: 'C1', status: 'waiting', w: {uid: me, name: me, photo: ''}, b: null, invite: him})),
  'joining the other\'s game': (me, him) => updateDoc(doc(as(me), 'games/' + (him === 'u-a' ? 'WA' : 'WB')), {status: 'active', b: {uid: me, name: me}, updatedAt: 9, moveAt: 9}),
  'being matched from the queue': (me, him) => updateDoc(doc(as(me), 'mm/' + him), {status: 'matched', gameId: 'G4', matchedAt: 1}),
  'a friend request': (me, him) => setDoc(doc(as(me), 'friendReqs/' + me + '_' + him), {from: me, fromName: me, to: him, status: 'pending', at: 1}),
  'accepting an old request': (me, him) => setDoc(doc(as(me), 'friends/u-a_u-b'), {users: [him, me], names: {[him]: him, [me]: me}, at: 1, req: 'old-' + him}),
};
const pair = (blocks) => async (db) => {
  await setDoc(doc(db, 'games/G1'), game());
  await setDoc(doc(db, 'games/G3'), game({code: 'G3', status: 'over', result: '1-0', moves: ['e4', 'e5']}));
  await setDoc(doc(db, 'games/G4'), game({code: 'G4'}));
  for (const [c, u] of [['WA', 'u-a'], ['WB', 'u-b']]) await setDoc(doc(db, 'games/' + c), {code: c, status: 'waiting', moves: [], result: null, chat: [], w: {uid: u, name: u, photo: ''}, createdAt: 1, updatedAt: 1, moveAt: 1});
  for (const u of ['u-a', 'u-b']) {
    await setDoc(doc(db, 'mm/' + u), {uid: u, name: u, photo: '', tc: null, status: 'waiting', t: 1});
    await setDoc(doc(db, 'friendReqs/old-' + u), {from: u, fromName: u, to: u === 'u-a' ? 'u-b' : 'u-a', status: 'pending', at: 1});
  }
  for (const b of blocks) await setDoc(doc(db, 'blocks/' + b[0] + '_' + b[1]), block(b[0], b[1]));
};
test('a block stops every way to the other player, both ways, whoever of the two made it', async () => {
  for (const what of Object.keys(REACH)) for (const [me, him] of [['u-a', 'u-b'], ['u-b', 'u-a']]) {
    await env.clearFirestore(); await seed(pair([])); await assertSucceeds(REACH[what](me, him));
    for (const b of [['u-a', 'u-b'], ['u-b', 'u-a']]) { await env.clearFirestore(); await seed(pair([b])); await assertFails(REACH[what](me, him)); }
    await env.clearFirestore(); await seed(pair([['u-a', 'u-x'], ['u-x', 'u-b']])); await assertSucceeds(REACH[what](me, him));   // somebody else's block is nothing to these two
  }
});
test('a block leaves the game the two are in: moves, the clock, a draw offer, resigning, hanging up nothing, and the deletion of an account', async () => {
  await seed(pair([['u-a', 'u-b']]));
  for (const [me, s] of [['u-a', 'w'], ['u-b', 'b']]) {
    await assertSucceeds(updateDoc(doc(as(me), 'games/G1'), {moves: ['e4'], updatedAt: 2, moveAt: 2}));
    await assertSucceeds(updateDoc(doc(as(me), 'games/G1'), {drawBy: s, notice: null}));
    await assertSucceeds(updateDoc(doc(as(me), 'games/G1'), {drawBy: null, notice: {for: 'w', msg: 'Draw declined', t: 3}}));
  }
  await assertSucceeds(updateDoc(doc(as('u-b'), 'games/G1'), {result: '1-0', status: 'over', endBy: 'resign'}));
  await assertSucceeds(updateDoc(doc(as('u-b'), 'games/G1'), {b: {uid: '', name: 'Deleted player', photo: ''}}));
});
test('games: a game begins with no move and no result, and the note after a refused draw is one of the app\'s two', async () => {
  await assertFails(setDoc(doc(as('u-a'), 'games/N1'), game({code: 'N1', result: '1-0', status: 'active'})));
  // batch 18 B44 (the final read's AO-16): with somebody else in the other seat only while they wait in Quick match's queue
  await assertFails(setDoc(doc(as('u-a'), 'games/N1'), game({code: 'N1'})));
  await seed((db) => setDoc(doc(db, 'mm/u-b'), {uid: 'u-b', name: 'B', photo: '', tc: null, status: 'matched', gameId: 'X', t: 1}));
  await assertFails(setDoc(doc(as('u-a'), 'games/N1'), game({code: 'N1'})));
  await seed((db) => setDoc(doc(db, 'mm/u-b'), {uid: 'u-b', name: 'B', photo: '', tc: null, status: 'waiting', t: 1}));
  await assertFails(setDoc(doc(as('u-a'), 'games/N1'), game({code: 'N1', moves: ['e4']})));
  await assertFails(setDoc(doc(as('u-a'), 'games/N1'), game({code: 'N1', chat: {}})));                        // AO-14: a record in the place of a list has a size too
  await assertFails(setDoc(doc(as('u-a'), 'games/N1'), game({code: 'N1', moves: {}})));
  await assertSucceeds(setDoc(doc(as('u-a'), 'games/N1'), game({code: 'N1'})));
  await assertFails(updateDoc(doc(as('u-a'), 'games/N1'), {notice: {for: 'b', msg: 'any words at all', t: 1}}));
  await assertSucceeds(updateDoc(doc(as('u-a'), 'games/N1'), {notice: {for: 'b', msg: 'Rematch declined', t: 1}}));
  await seed(async (db) => { await setDoc(doc(db, 'games/OLD'), game({code: 'OLD', result: '1-0', status: 'over', moves: ['e4']}));
    await setDoc(doc(db, 'mm/u-b'), {uid: 'u-b', name: 'B', photo: '', tc: null, status: 'waiting', t: 1}); });
  await assertFails(updateDoc(doc(as('u-a'), 'mm/u-b'), {status: 'matched', gameId: 'OLD', matchedAt: 1}));   // a finished game is no Quick match
  await assertSucceeds(updateDoc(doc(as('u-a'), 'mm/u-b'), {status: 'matched', gameId: 'N1', matchedAt: 1}));
});
// batch 18 B44, the final read's AO-16 (gate 582): what a move may be. A sentence went in as one, past the chat's checks and past a block
test('games: a move has the form of a move', async () => {
  const at = async (moves) => { await seed((db) => setDoc(doc(db, 'games/G1'), game({moves: ['e4', 'e5']}))); return updateDoc(doc(as('u-a'), 'games/G1'), {moves, moveAt: 2, updatedAt: 2}); };
  for (const m of ['Nf3', 'd4', 'exd6', 'O-O', 'O-O-O+', 'e8=Q#', 'fxg8=N', 'Nbd7', 'R1e2', 'Qh4xe1+', 'Bb5+']) await assertSucceeds(at(['e4', 'e5', m]));
  for (const m of ['you idiot!!!', 'I know where you live', '', 'e9', 'Qh4 idiot', 5, null, {a: 1}, ['e4']]) await assertFails(at(['e4', 'e5', m]));
  await assertFails(at({a: 1, b: 2, c: 3}));
});
// batch 18, the final read's AO-E and AO-Q (gate 622): a result stands, the moves only get longer, and a loss on time is the loss of the player whose move it is. Every write below is one the app makes, the one
// that is live today (main 135b2e43) too, which writes blind: from a phone whose line was gone, or that has just woken up
test('games: a result stands, a move is only ever added, and a loss on time is for the player whose move it is', async () => {
  const up = (me, d) => updateDoc(doc(as(me), 'games/G1'), d), put = (o) => seed((db) => setDoc(doc(db, 'games/G1'), game(o)));
  const flag = (r) => ({result: r, status: 'over', endBy: 'time', autoEnded: true, updatedAt: 9});
  // White to move: White's loss on time is written by either phone, and by both; Black's is not
  await put({moves: ['e4', 'e5']});
  await assertFails(up('u-a', flag('1-0')));                                                                  // White's phone wakes up: "Black's clock is empty", though Black has moved
  await assertSucceeds(up('u-b', flag('0-1')));
  await assertSucceeds(up('u-a', flag('0-1')));                                                               // the other phone writes the same
  // ... it stands: a mate from a dead line, a move, another result, a resignation, a list of moves without the last
  await assertFails(up('u-a', {moves: ['e4', 'e5', 'Qh5'], moveAt: 9, clk: null, drawBy: null, result: '1-0', status: 'over', endBy: 'mate'}));
  await assertFails(up('u-a', {moves: ['e4', 'e5', 'Nf3'], moveAt: 9, clk: null, drawBy: null}));
  await assertFails(up('u-a', flag('1-0')));
  await assertFails(up('u-b', {result: '1-0', status: 'over', endBy: 'resign', resignedBy: 'b', drawBy: null}));
  await assertFails(up('u-a', {result: null}));
  await assertFails(up('u-a', {moves: []}));
  // ... and what goes on in a finished game goes on: a message, a rematch asked for, taken back, taken up
  await assertSucceeds(up('u-a', {chat: arrayUnion({uid: 'u-a', name: 'A', text: 'gg', t: 1})}));
  await assertSucceeds(up('u-a', {rematchBy: 'w', notice: null}));
  await assertSucceeds(up('u-a', {rematchBy: null}));
  await assertSucceeds(up('u-b', {moves: [], result: null, status: 'active', drawBy: null, rematchBy: null, notice: null, endBy: null, resignedBy: null, moveAt: 10}));
  // a move is added; one that arrives a second time does not take the answer to it away
  await put({moves: ['e4']});
  await assertSucceeds(up('u-b', {moves: ['e4', 'e5'], moveAt: 5, drawBy: null}));
  await assertFails(up('u-a', {moves: ['e4'], moveAt: 4, drawBy: null}));
  // the live app writes the loss on time together with the late move; a draw on time, a mate, a resignation and a draw agreed are written as ever
  await assertSucceeds(up('u-a', {moves: ['e4', 'e5', 'Nf3'], moveAt: 9, drawBy: null, result: '0-1', status: 'over', endBy: 'time'}));
  for (const [moves, me, d] of [[['e4'], 'u-a', flag('1/2-1/2')], [['f3', 'e5', 'g4'], 'u-b', {moves: ['f3', 'e5', 'g4', 'Qh4#'], result: '0-1', status: 'over', endBy: 'mate'}],
    [['e4'], 'u-a', {result: '0-1', status: 'over', endBy: 'resign', resignedBy: 'w', drawBy: null}], [['e4'], 'u-b', {result: '1/2-1/2', status: 'over', endBy: 'draw', drawBy: null}],
    [['e4', 'e5'], 'u-b', {result: '0-1', status: 'over'}]]) { await put({moves}); await assertSucceeds(up(me, d)); }   // the last: a game over days claimed by the live app, which does not say how it ended
});
// batch 18, the final read's AO-15 (gate 622 TC-PL18ae): what the other player's app draws is of the kind it takes it for. A record in the place of a name or a move stopped that app
test('games and tournaments: a name is a text, a move reads like one, a list is a list, and what is odd already does not stop the other player', async () => {
  const up = (me, d) => updateDoc(doc(as(me), 'games/G1'), d), put = (o) => seed((db) => setDoc(doc(db, 'games/G1'), game(o))), rec = {a: 1}, two = {moves: ['e4', 'e5']};
  await put(two);
  for (const d of [{w: {...A, name: rec}}, {w: {...A, photo: rec}}, {w: {...A, rating: 'high'}}, {moves: ['e4', 'e5', rec]}, {moves: ['e4', 'e5', null]}, {moves: ['e4', 'e5', 'you idiot']}, {moves: ['e4', 'e5', 'Nf3', 'Nc6']}, {moves: 'e4 e5 Nf3'},
    {result: rec}, {result: 'you lose'}, {result: '0-1', status: 'over', endBy: rec}, {drawBy: rec}, {rematchBy: 'x'}, {status: 5}, {clk: 'x'}, {clk: {w: 'x', b: 1}}, {tc: {label: 'you idiot'}}]) await assertFails(up('u-a', d));
  await assertSucceeds(up('u-a', {w: {...A, name: 'Emma', rating: 812, rgames: 3}}));
  for (const san of ['Nf3', 'O-O', 'O-O-O+', 'exd8=Q#', 'R1a3', 'Qh4e1', 'Nbxd7+']) { await put(two); await assertSucceeds(up('u-a', {moves: ['e4', 'e5', san], moveAt: 9, drawBy: null, srv: {of: 9, at: 1}})); }
  // a game that has a record in it already is still resigned, and the seat in it still given up
  await put({moves: ['e4', rec], w: {uid: 'u-a', name: rec}, tc: {label: rec}});
  await assertSucceeds(up('u-b', {result: '1-0', status: 'over', endBy: 'resign', resignedBy: 'b', drawBy: null}));
  await assertSucceeds(up('u-b', {b: {uid: '', name: 'Deleted player', photo: ''}}));
  await seed((db) => setDoc(doc(db, 'mm/u-b'), {uid: 'u-b', name: 'B', photo: '', tc: null, status: 'waiting', t: 1}));   // the other one looks for a game (AO-16)
  for (const o of [{w: {uid: 'u-a', name: rec}}, {b: {uid: 'u-b', name: rec}}, {chat: {}}, {moves: {}}, {tc: 'x'}, {tc: {label: rec}}, {clk: 5}]) await assertFails(setDoc(doc(as('u-a'), 'games/K1'), game({code: 'K1', ...o})));
  await assertSucceeds(setDoc(doc(as('u-a'), 'games/K1'), game({code: 'K1', tc: {kind: 'corr', days: 3, label: '3 days'}})));
  const t = {name: 'Friday', host: 'u-a', format: 'swiss', tc: {init: 300, inc: 0}, startAt: 5, status: 'upcoming', players: [A], createdAt: 1, updatedAt: 1};
  for (const o of [{status: 5}, {name: rec}, {format: rec}, {startAt: 'x'}, {players: 'x'}, {players: [{...A, name: rec}]}]) await assertFails(setDoc(doc(as('u-a'), 'tournaments/K1'), {...t, ...o}));
  await assertSucceeds(setDoc(doc(as('u-a'), 'tournaments/K1'), t));
  for (const d of [{name: rec}, {name: 'Another'}, {status: 5}, {players: [A, B]}, {host: 'u-b'}, {rounds: ['x']}]) await assertFails(updateDoc(doc(as('u-a'), 'tournaments/K1'), d));
  await assertSucceeds(updateDoc(doc(as('u-a'), 'tournaments/K1'), {status: 'live', rounds: '[]', startedAt: 6, updatedAt: 6}));
});
test('reports: five a day under your own name, in the app\'s shape, and nobody reads one', async () => {
  const day = (t) => { const d = new Date(t); return d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate(); };
  const now = Date.now(), id = (n, t) => 'reports/u-a_' + day(t || now) + '_' + n;
  const rep = (o) => Object.assign({by: 'u-a', byName: 'A', who: 'u-b', whoName: 'B', why: 'words', code: 'G1', said: 'B: rude words', at: now, build: '#1', status: 'open'}, o || {});
  for (let n = 1; n <= 5; n++) await assertSucceeds(setDoc(doc(as('u-a'), id(n)), rep()));
  await assertFails(setDoc(doc(as('u-a'), id(6)), rep()));                                                   // the sixth
  await assertFails(setDoc(doc(as('u-a'), id(1)), rep({said: 'other words'})));                               // a number that is taken
  await assertFails(setDoc(doc(as('u-a'), id(1, now + 3 * 86400000)), rep()));                               // another day's
  await assertFails(getDoc(doc(as('u-a'), id(1))));
  await assertFails(getDoc(doc(as('u-b'), id(1))));
  await assertFails(deleteDoc(doc(as('u-a'), id(1))));
  await env.clearFirestore();
  for (const o of [{by: 'u-x'}, {who: 'u-a'}, {who: ''}, {why: 'words of my own'}, {said: 'x'.repeat(4001)}, {status: 'done'}, {at: 1}, {more: 1}]) await assertFails(setDoc(doc(as('u-a'), id(1)), rep(o)));
  await assertFails(setDoc(doc(as('u-x'), id(1)), rep({by: 'u-x'})));                                         // in the reporter's place
  await assertFails(setDoc(doc(as(null), id(1)), rep()));
  await assertSucceeds(setDoc(doc(as('u-a'), id(1)), rep({code: '', said: ''})));                            // from the Friends list: no game, no messages
});

test('an unknown collection is denied', async () => {
  await assertFails(setDoc(doc(as('u-a'), 'anything/x'), {a: 1}));
  await assertFails(getDoc(doc(as('u-a'), 'anything/x')));
});

// ── feedback (HM27, batch 18; jobs/his-list-of-the-players-notes-2026-12-24): the notes players send. Every one comes through our function sendNote, which these rules do not stop, so from the app nobody
// creates one; his account alone (users/{uid}.dev is true) reads them and sets one to done; nobody changes or deletes one.
const noteOf = (uid, o) => Object.assign({v: 2, id: 'abcdefghij0123456789', uid, kind: 'broken', note: 'the board jumped', ctx: 'build=#557 · screen=review', fen: '', ts: Date.now(), build: '#557', picture: null,
  reply: '', status: 'open'}, o || {});
const NOTE_ONE = 'feedback/abcdefghij0123456789', NOTE_OUT = 'feedback/zzzzzzzzzz0123456789', NOTE_554 = 'feedback/u-a-1-abc';
test('feedback: nobody writes one from the app, signed in or not, whatever it says', async () => {
  await seed((db) => setDoc(doc(db, 'users/u-him'), {dev: true}));
  for (const u of ['u-a', 'u-him', null]) {
    for (const uid of ['u-a', 'u-him', '', 'u-b']) await assertFails(setDoc(doc(as(u), NOTE_ONE), noteOf(uid)));
    await assertFails(setDoc(doc(as(u), 'feedback/' + (u || 'x') + '-1790000000000-abc'), {uid: u || '', note: 'n', ctx: 'c', ts: 1, build: '#554', picture: null, status: 'open'}));   // the shape of #554
    await assertFails(addDoc(collection(as(u), 'feedback'), noteOf(u || '')));
  }
});
test('feedback: his account alone reads the notes and sets one to done', async () => {
  await seed(async (db) => { await setDoc(doc(db, 'users/u-him'), {dev: true}); await setDoc(doc(db, 'users/u-a'), {theme: 1}); await setDoc(doc(db, 'users/u-text'), {dev: 'true'}); await setDoc(doc(db, 'users/u-one'), {dev: 1});
    await setDoc(doc(db, NOTE_ONE), noteOf('u-a')); await setDoc(doc(db, NOTE_OUT), noteOf('')); await setDoc(doc(db, NOTE_554), {uid: 'u-a', note: 'n', ctx: 'c', ts: 1, build: '#554', picture: null, status: 'open'}); });
  for (const p of [NOTE_ONE, NOTE_OUT, NOTE_554]) {
    await assertSucceeds(getDoc(doc(as('u-him'), p)));
    for (const u of ['u-a', 'u-b', 'u-text', 'u-one', null]) {                                                             // the sender, a player with no document, a mark that is a text or a 1, nobody
      await assertFails(getDoc(doc(as(u), p)));
      for (const d of [{status: 'done'}, {note: 'changed'}, {uid: u || ''}]) await assertFails(updateDoc(doc(as(u), p), d));
      await assertFails(deleteDoc(doc(as(u), p)));
    }
    await assertSucceeds(updateDoc(doc(as('u-him'), p), {status: 'done'}));
    await assertSucceeds(updateDoc(doc(as('u-him'), p), {status: 'open'}));
    for (const d of [{status: 'lost'}, {status: null}, {note: 'changed'}, {status: 'done', note: 'changed'}, {reply: 'x@example.com'}, {extra: 1}, {picture: deleteField()}]) if (p !== NOTE_554 || !d.picture) await assertFails(updateDoc(doc(as('u-him'), p), d));
    await assertFails(deleteDoc(doc(as('u-him'), p)));
  }
  await assertSucceeds(getDocs(collection(as('u-him'), 'feedback')));
  await assertSucceeds(getDocs(query(collection(as('u-him'), 'feedback'), where('status', '==', 'open'))));
  for (const u of ['u-a', 'u-b', 'u-text', 'u-one', null]) {
    await assertFails(getDocs(collection(as(u), 'feedback')));
    await assertFails(getDocs(query(collection(as(u), 'feedback'), where('uid', '==', u || ''))));
  }
});
test('feedback: a player cannot make himself the one who reads them', async () => {
  await assertFails(setDoc(doc(as('u-a'), 'users/u-a'), {dev: true}));
  await assertSucceeds(setDoc(doc(as('u-a'), 'users/u-a'), {theme: 1}));
  await assertFails(updateDoc(doc(as('u-a'), 'users/u-a'), {dev: true}));
  await seed((db) => setDoc(doc(db, NOTE_ONE), noteOf('u-b')));
  await assertFails(getDoc(doc(as('u-a'), NOTE_ONE)));
});

// ── reviewJobs (#555 B2, job 51; NOT LIVE): only the Cloud Functions write a job (admin rights); the owner may read his own, nobody else
// may read one, and no client may create, change or delete one. Written, not run here (no emulator); gate 998 checks the rules TEXT.
test('reviewJobs: owner reads only, no client writes', async () => {
  const job = {uid: 'u-a', pgn: '1. e4 e5', lv: 0, key: 'k', title: 'Game vs B', meta: {userColor: 'w', acctId: null, key: null},
    status: 'queued', progress: 0, part: {}, leg: 0, createdAt: 1, updatedAt: 1};
  await seed((db) => setDoc(doc(db, 'reviewJobs/j1'), job));
  await assertSucceeds(getDoc(doc(as('u-a'), 'reviewJobs/j1')));
  await assertFails(getDoc(doc(as('u-b'), 'reviewJobs/j1')));                                                 // another player
  await assertFails(getDoc(doc(as(null), 'reviewJobs/j1')));                                                  // signed out
  await assertSucceeds(getDocs(query(collection(as('u-a'), 'reviewJobs'), where('uid', '==', 'u-a'))));        // his own, by query
  await assertFails(getDocs(collection(as('u-a'), 'reviewJobs')));                                           // everyone's
  await assertFails(setDoc(doc(as('u-a'), 'reviewJobs/j2'), job));                                            // a free review past the checks
  await assertFails(addDoc(collection(as('u-a'), 'reviewJobs'), job));
  await assertFails(updateDoc(doc(as('u-a'), 'reviewJobs/j1'), {status: 'done', result: {entry: {}}}));      // a forged result
  await assertFails(updateDoc(doc(as('u-a'), 'reviewJobs/j1'), {status: 'stopped'}));                         // stopping is reviewStop's
  await assertFails(deleteDoc(doc(as('u-a'), 'reviewJobs/j1')));
});

// ── pushTokens (#555 B2, job 51): the owner's own document only, in the shape index.html writes ({tokens, at}, at most 10 tokens).
// Written, not run here (no emulator); gate 998 checks the rules TEXT.
test('pushTokens: owner only, the app\'s shape', async () => {
  const ok = {tokens: ['t1', 't2'], at: 1};
  await assertSucceeds(setDoc(doc(as('u-a'), 'pushTokens/u-a'), ok));
  await assertSucceeds(getDoc(doc(as('u-a'), 'pushTokens/u-a')));
  await assertFails(getDoc(doc(as('u-b'), 'pushTokens/u-a')));                                                // another player reads
  await assertFails(setDoc(doc(as('u-b'), 'pushTokens/u-a'), ok));                                            // or replaces them
  await assertFails(setDoc(doc(as(null), 'pushTokens/u-a'), ok));
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), Object.assign({}, ok, {extra: 1})));            // a key the app never sends
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), {tokens: 't1', at: 1}));                         // not a list
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), {tokens: Array.from({length: 11}, (_, i) => 't' + i), at: 1}));   // 11
  await assertFails(getDocs(collection(as('u-a'), 'pushTokens')));                                           // nobody lists them
  await assertFails(deleteDoc(doc(as('u-b'), 'pushTokens/u-a')));
  await assertSucceeds(deleteDoc(doc(as('u-a'), 'pushTokens/u-a')));
});
// ── pushTokens with the alert kinds (ON6, batch 18): the same document also says which of the account's phones want which alert - `move` and `ask`,
// each a list of at most 10 - and it is still the owner's alone. Written, not run here (no emulator); gate 582 TC-ON6-14 checks the rules TEXT and
// gate 582's stand-in store applies the same rules to the app's own writes.
test('pushTokens: the alert kinds are the owner\'s own, in the app\'s shape', async () => {
  const ok = {tokens: ['t1', 't2'], move: ['t1'], ask: ['t1', 't2'], at: 1};
  await assertSucceeds(setDoc(doc(as('u-a'), 'pushTokens/u-a'), ok));
  await assertSucceeds(setDoc(doc(as('u-a'), 'pushTokens/u-a'), {tokens: ['t1'], move: [], ask: [], at: 2}));    // a switch turned off
  await assertSucceeds(setDoc(doc(as('u-a'), 'pushTokens/u-a'), {tokens: ['t1'], at: 3}));                       // the review's own shape still passes
  await assertFails(setDoc(doc(as('u-b'), 'pushTokens/u-a'), ok));                                               // another player turns his alerts on, or off
  await assertFails(getDoc(doc(as('u-b'), 'pushTokens/u-a')));                                                   // or reads where they go
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), Object.assign({}, ok, {move: 't1'})));              // a kind that is not a list
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), Object.assign({}, ok, {ask: Array.from({length: 11}, (_, i) => 't' + i)})));   // 11
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), Object.assign({}, ok, {later: ['t1']})));           // a kind these rules do not know
});
// ── ON7 (batch 18): the third kind, `streak`, with `off` (his phone's clock, minutes east of UTC) and `here` (when the app was last in front of him). Written, not run here
// (no emulator); gate 583 TC-ON7-09 checks the rules TEXT and its stand-in store applies the same rules to the app's own writes.
test('pushTokens: the streak switch, his clock and the open app are the owner\'s own, in the app\'s shape', async () => {
  const ok = {tokens: ['t1', 't2'], move: [], ask: [], streak: ['t1'], off: -300, at: 1};
  await assertSucceeds(setDoc(doc(as('u-a'), 'pushTokens/u-a'), ok));
  await assertSucceeds(updateDoc(doc(as('u-a'), 'pushTokens/u-a'), {here: 1798060000000}));
  await assertSucceeds(setDoc(doc(as('u-a'), 'pushTokens/u-a'), {tokens: ['t1'], move: [], ask: [], streak: [], at: 2}));   // turned off: his clock goes with it
  await assertFails(setDoc(doc(as('u-b'), 'pushTokens/u-a'), ok));                                                          // another player turns it on for him
  await assertFails(updateDoc(doc(as('u-b'), 'pushTokens/u-a'), {here: 1798060000000}));                                    // or keeps his alert away
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), Object.assign({}, ok, {streak: 't1'})));                       // not a list
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), Object.assign({}, ok, {off: 900})));                           // no clock stands there
  await assertFails(setDoc(doc(as('u-a'), 'pushTokens/u-a'), Object.assign({}, ok, {off: 'America/New_York'})));
});
