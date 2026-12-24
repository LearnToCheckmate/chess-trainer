'use strict';
// rules-test/firestore.rules.test.js - EMULATOR TESTS FOR ../firestore.rules. #550 SEC-03..09 and SEC-16
// [docs/security-privacy-2026-11-12; Kunal "All 20, serious first"]. Batch 18 ON4 added the two 'usernames: ...' cases (not run here either).
//
// NOT RUN IN THE BUILD SANDBOX, SAID PLAINLY: the Firestore emulator is a Java download from Google's servers, which the build container
// does not have and may not fetch, so these cases were written and reasoned through but never executed. Run them before publishing the
// rules (Java 11+ and network for the first npm install):
//   cd rules-test && npm install
//   npx firebase emulators:exec --only firestore --project demo-ct "node --test firestore.rules.test.js"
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
  await assertFails(addDoc(collection(as('u-x'), 'tournaments'), {name: 'T', host: 'u-a', players: []}));
  await assertSucceeds(addDoc(collection(as('u-x'), 'tournaments'), {name: 'T', host: 'u-x', players: [{uid: 'u-x', name: 'X'}]}));
  await assertFails(updateDoc(doc(as('u-x'), 'tournaments/T1'), {status: 'live'}));
  await assertFails(updateDoc(doc(as('u-x'), 'tournaments/T1'), {players: arrayUnion({uid: 'u-b', name: 'B'})}));
  await assertSucceeds(updateDoc(doc(as('u-x'), 'tournaments/T1'), {players: arrayUnion({uid: 'u-x', name: 'X', photo: ''}), updatedAt: 2}));
  await assertFails(updateDoc(doc(as('u-x'), 'tournaments/T1'), {players: arrayRemove(A)}));
  await assertSucceeds(updateDoc(doc(as('u-x'), 'tournaments/T1'), {players: arrayRemove({uid: 'u-x', name: 'X', photo: ''}), updatedAt: 3}));
  await assertSucceeds(updateDoc(doc(as('u-a'), 'tournaments/T1'), {status: 'live', schedule: []}));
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

test('an unknown collection is denied', async () => {
  await assertFails(setDoc(doc(as('u-a'), 'anything/x'), {a: 1}));
  await assertFails(getDoc(doc(as('u-a'), 'anything/x')));
});

// ── feedback (#554 item 99, jobs/feedback-relay-to-a-dead-file): a signed-in player may only CREATE a note, under their own uid, in the
// shape index.html's CTCloud.fbDoc builds; nobody reads, lists, changes or deletes one from the app. Written, not run here (no emulator).
test('feedback: create only, own uid, the app\'s shape', async () => {
  const ok = {uid: 'u-a', note: 'the board jumped', ctx: 'build=#554 · screen=home', ts: 1, build: '#554', picture: null, status: 'open'};
  await assertSucceeds(setDoc(doc(as('u-a'), 'feedback/u-a-1-abc'), ok));
  await assertSucceeds(setDoc(doc(as('u-a'), 'feedback/u-a-2-abc'), Object.assign({}, ok, {picture: 'feedback/u-a/u-a-2-abc.png'})));
  await assertFails(setDoc(doc(as(null), 'feedback/x-1'), ok));                                              // signed out
  await assertFails(setDoc(doc(as('u-b'), 'feedback/u-b-1-abc'), ok));                                       // another player's uid
  await assertFails(setDoc(doc(as('u-a'), 'feedback/u-b-1-abc'), ok));                                       // an id that is not the writer's
  await assertFails(setDoc(doc(as('u-a'), 'feedback/u-a-3-abc'), Object.assign({}, ok, {extra: 1})));        // a key the app never sends
  await assertFails(setDoc(doc(as('u-a'), 'feedback/u-a-4-abc'), Object.assign({}, ok, {note: ''})));         // an empty note
  await assertFails(setDoc(doc(as('u-a'), 'feedback/u-a-5-abc'), Object.assign({}, ok, {picture: 'feedback/u-b/x.png'})));   // another's folder
  await seed((db) => setDoc(doc(db, 'feedback/u-a-9-abc'), ok));
  await assertFails(getDoc(doc(as('u-a'), 'feedback/u-a-9-abc')));
  await assertFails(getDocs(collection(as('u-a'), 'feedback')));
  await assertFails(updateDoc(doc(as('u-a'), 'feedback/u-a-9-abc'), {note: 'changed'}));
  await assertFails(deleteDoc(doc(as('u-a'), 'feedback/u-a-9-abc')));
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
