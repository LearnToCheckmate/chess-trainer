// functions/leftovers.js - WHAT ONLY OUR SERVER KEEPS UNDER A PLAYER'S ID, AND ITS REMOVAL WHEN HE DELETES HIS ACCOUNT.
// AC23 (#557, batch 18; jobs/what-a-deleted-account-leaves-behind-goes-by-itself-2026-12-24, behind his answer 302 A of 23 Dec 2026: a deleted account leaves nothing behind).
// HM27 (the same batch; jobs/his-list-of-the-players-notes-2026-12-24): and the notes he sent with Report a problem, with their pictures, which no player may read or remove himself (./notes.js forget).
//
// The app's own deletion (index.html, C._deleteAccount) removes every document a player may write himself. These he may not: his daily counts, what the payments wrote about his
// subscription, and a note that gave him Pro. (And, since B44, what another player's app would not let go of him: takeOut below.) His answer named Firebase's tool "Delete User Data" for them. Google shuts the service such tools are installed and changed with on 31 March
// 2027 (firebase.google.com/docs/extensions/faq-and-troubleshooting, read 24 Dec 2026), and the paths written down for it missed five of the counts. So index.js has one small function of
// our own, accountLeftovers, and this file is what it does. No Firebase in here: gates 596 and 617 run it in plain Node.
"use strict";
const {forget} = require("./notes.js");

// THE ONE LIST OF COUNTS. A count is the document _limits/{his ID}{ending}. Every counter takes its document's name from countOf, so a count that is not on this list cannot be made, and
// what is on it goes with the account. Gate 617 is red for a counter that writes its ending by hand. An ending STAYS here when its counter leaves the code: its documents are still there.
const COUNTS = {
  relay: "",                    // feedbackRelay: notes and errors he sent (telemetry/logReport.js would count in the same document)
  scan: "_scan",                // scanBoard: photos he sent, while players could
  ask: "_ask",                  // askWhy: questions. Under personOf's code since SS3, not under his ID (below)
  alerts: "_alerts",            // alerts.js: alerts sent to him
  asks: "_asks",                // alerts.js: challenges and friend requests of his that somebody was alerted to
  streak: "_streak",            // alerts.js: the day of his last evening alert
  review: "_review",            // reviewjob.js: server reviews he started
  deepest: "_review_deepest",   // reviewjob.js: those of them at Deepest
};
const countOf = (kind, uid) => {
  if (!Object.prototype.hasOwnProperty.call(COUNTS, kind)) throw new Error("no count named \"" + kind + "\" on the list in functions/leftovers.js");
  return uid + COUNTS[kind];
};

// SS3 (batch 18, the final read; gate 617 TC-AC23t, u): WHO ASKS, FOR A LIMIT THAT COSTS MONEY. Our own ID is the account's, and who deletes it and signs in again gets a new one: so a changed app had twenty
// questions as often as it liked, and one person used up the two hundred of the whole app. Behind the sign-in stands his Google or Apple account, whose own number the service puts into every signed-in call
// (the token's firebase.identities) and which stays the same. The count's name is a code made from that number (SHA-256), so neither the number nor our ID stands in our database, and the count is
// gone within three days (index.js, nightly). A sign-in with neither (none is offered) counts under our ID.
const crypto = require("crypto");
const personOf = (auth) => {
  const ids = (((auth && auth.token) || {}).firebase || {}).identities || {};
  for (const by of ["google.com", "apple.com"]) {
    const no = Array.isArray(ids[by]) ? ids[by][0] : null;
    if (typeof no === "string" && no) return "p-" + crypto.createHash("sha256").update("day count|" + by + "|" + no).digest("hex").slice(0, 40);
  }
  return auth.uid;
};

// accountLeftovers. auth: who is signed in ({uid}), as Firebase has checked it. The store is index.js's:
//   store.inUse(uid)          true while his progress is still in the account (users/{uid})
//   store.remove(col, id)     removes one document; one that is not there is no error
//   store.removeAll(col, id)  removes one document with everything under it
//   store.removePast(id)      removes one count, unless it is of today
//   store.gamesOf(uid)        [{id, d}] - every game with his ID in a seat;  store.tournamentsOf(uid)  the same of the tournaments he is in, and of the older ones that have him as host or in their list
//   store.change(col, id, f)  in one transaction: f gets the document as it stands and answers what to write into it, or null for nothing
//   store.notes               the store of ./notes.js: his notes and their pictures
// FOR HIMSELF ONLY: the ID is the caller's own, and no other account can be named. One thing is read from what he sends: `notes`, the numbers of the notes this phone sent while nobody was signed in on
// it (HM27). Such a note says nothing about whose it is, and its number, 20 letters and digits, is known to the phone that made it up and to nobody else.
// ONLY ONCE HIS PROGRESS HAS LEFT THE ACCOUNT, which is the last step the app makes before it asks. That alone does not hold a changed app: it deleted his progress, called this, and wrote it again, and
// all his limits stood at nothing (SS3 of the final read: ten rounds, all of the day's questions). So THE COUNT OF THE DAY ITSELF STAYS; it goes by itself within three days (index.js, nightly), and the pages
// say so.
// Called twice it does no harm. When one removal fails the others are made all the same, and the answer is an error, so the app does not say that all is gone.
// Stripe's own customer is not touched: delete-account.html says what Stripe keeps.
//
// WHAT WOULD NOT LET GO OF HIM (batch 18 B44, the final read's AO-14). His seat in a game and his place in a tournament stand in documents that other players write too. The app takes him out with a player's
// rights, and a changed client could write such a document so that this is refused each time: the deletion never finished. The app goes on past it now, and takeOut does it with our own rights, wherever his ID
// still stands, also in a game somebody made with him without asking and in one where the rules of an earlier day kept the ID in the seat. The other player keeps the game, as delete-account.html says.
const GONE = {uid: "", name: "Deleted player", photo: ""};
const has = (x, uid) => !!x && typeof x === "object" && x.uid === uid;
function gameWithout(g, uid) {
  const up = {}; ["w", "b"].forEach((s) => { if (has(g && g[s], uid)) up[s] = Object.assign({}, GONE); });
  if (!Object.keys(up).length) return null;
  if (Array.isArray(g.chat)) up.chat = g.chat.filter((m) => !has(m, uid));
  return up;
}
// PL19 (batch 18): A TOURNAMENT WITHOUT HIM (one that this app made, v 2). Before its start he goes from the list, the next in it is the host when he was, and the last one takes it along (true: remove it). Once it
// runs, or is over, his place stays, with "Deleted player" in it, or the pairs of the others would no longer be theirs; what he had not played counts as lost from the round he left in (firestore.rules, forgets).
function tourWithout(t, uid) {
  const ids = Array.isArray(t.ids) ? t.ids : [], ps = Array.isArray(t.players) ? t.players : [], i = ids.indexOf(uid);
  if (i < 0) return null;
  if (t.status === "open") return ids.length < 2 ? true : Object.assign({ids: ids.filter((x) => x !== uid), players: ps.filter((p) => !has(p, uid))}, t.host === uid ? {host: ids.find((x) => x !== uid)} : {});
  const up = {ids: ids.map((x) => (x === uid ? "" : x)), players: ps.map((p) => (has(p, uid) ? Object.assign({}, GONE) : p))};
  if (t.host === uid) up.host = "";
  if (t.status === "live" && !(t.out && typeof t.out[i] === "number")) up["out." + i] = t.round;
  return up;
}
async function takeOut(store, uid) {
  const [games, tours] = await Promise.all([store.gamesOf(uid), store.tournamentsOf(uid)]);
  return Promise.allSettled([
    ...games.map((x) => (x.d.status === "waiting" ? store.removeAll("games", x.id) : store.change("games", x.id, (g) => gameWithout(g, uid)))),
    ...tours.map((x) => (x.d.v === 2 ? (tourWithout(x.d, uid) === true ? store.remove("tournaments", x.id) : store.change("tournaments", x.id, (t) => { const up = tourWithout(t, uid); return up === true ? null : up; }))
      : x.d.host === uid ? store.remove("tournaments", x.id)   // one of the older kind (it never got past its first list of pairs)
      : store.change("tournaments", x.id, (t) => ({players: (Array.isArray(t.players) ? t.players : []).filter((p) => !has(p, uid))})))),
  ]);
}
async function clear(store, auth, data) {
  if (!auth || !auth.uid) throw {code: "unauthenticated", message: "unauthenticated"};
  const uid = auth.uid;
  if (await store.inUse(uid)) throw {code: "failed-precondition", message: "This account is still in use."};
  const done = await Promise.allSettled([
    store.removeAll("customers", uid),
    store.remove("ownerGrants", uid),
    ...Object.keys(COUNTS).map((kind) => store.removePast(countOf(kind, uid))),
    store.removePast(countOf("ask", personOf(auth))),
    forget(store.notes, uid, data && typeof data === "object" ? data.notes : null),   // the notes he sent: ./notes.js
  ]);
  let out; try { out = await takeOut(store, uid); } catch (e) { out = [{status: "rejected", reason: e}]; }
  done.push(...out);
  const bad = done.filter((x) => x.status === "rejected");
  if (bad.length) throw {code: "internal", message: bad.length + " of " + done.length + " could not be removed.", why: bad.map((x) => String((x.reason && x.reason.code) || "no code"))};   // for our log: the codes alone, so that no ID stands in it
  return {ok: true};
}

module.exports = {COUNTS, countOf, personOf, clear, gameWithout, tourWithout};
