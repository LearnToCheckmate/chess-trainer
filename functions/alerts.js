// functions/alerts.js - ALERTS WHEN A FRIEND MOVES, CHALLENGES YOU OR SENDS A REQUEST: who is sent one, and its words.
// ON6 (#557, batch 18; jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23; his answer A to question 279 on the Desk, 3:43pm ET Wed 23 Dec 2026,
// with its picture). NOT LIVE AND NOT DEPLOYED BY ANY BUILD RUN: functions/index.js calls this only with its ALERTS parameter 'on', which he sets at his
// deploy (functions/README.md, "Alerts"); anything else is off and nothing is read or sent.
//
// This file is the rules only. It talks to the cloud through a STORE the caller hands in (index.js gives it Firestore and FCM; gate 582 gives it stand-ins,
// so no test ever asks a real push service):
//   store.tokens(uid)            the account's pushTokens document, or null: {tokens, move, ask} - `move` and `ask` are the phones (FCM tokens) that turned
//                                that kind ON; a phone is in a list only by its own switch (index.html alertsSet)
//   store.send(tokens, msg)      sends msg to each token; answers the tokens the push service refuses for good (a phone that was reset, an app removed)
//   store.drop(uid, tokens)      takes those tokens out of every list of the account
//   store.underLimit(key, max)   true, and one more counted, while the day's count under `key` is below max
//   store.here(code, uid)        {n} - how many moves of game `code` that player's OPEN screen has shown (games/{code}/call/here_<uid>, written by the app
//                                while the game's board is in front of him) - or null when no screen of his has it open
//   store.friends(a, b)          true when a friendship document holds both
//
// WHO GETS ONE
//   "Your move"            the OTHER player of a game over days (tc.kind 'corr') whose move list just grew; never the mover; never a live game or a game
//                          without a clock (he is at the board, or nothing is waiting on him); never a write that adds no move (chat, a draw offer, a call).
//   "<name> challenges you" the friend a new game was made FOR (the game's `invite`, written by the Friends list's Challenge) - only when the two ARE friends,
//                          so a stranger who learned an account ID cannot send one.
//   a friend request        the account a new request is addressed to.
//   Each only to the phones whose switch for that kind is on, at most one a game on a phone (the tag, and the push service's Topic: a newer one replaces
//   the one still waiting), and NOTHING FOR A SCREEN THAT IS OPEN IN FRONT OF HIM: an open game's screen answers a move with the count it now shows
//   (store.here). The answer is waited for only when a screen of his has the game open at all; a screen that was closed without saying so costs that wait
//   and the alert is sent - it is never lost. It is decided HERE and not on the phone, because a push that shows nothing costs an iPhone its permission
//   (Apple: "Safari doesn't support invisible push notifications ... If you don't, Safari revokes the push notification permission for your site").
// THE CAPS (his job's "a daily cap in the function"): one account is sent at most PER_DAY alerts a day and causes at most ASK_PER_DAY challenges and
//   requests a day; the whole project sends at most ALL_PER_DAY. Over a cap nothing is sent and nothing is said.
"use strict";

const PER_DAY = 60;        // alerts SENT TO one account in a day (every kind together)
const ASK_PER_DAY = 20;    // challenges and friend requests one account may CAUSE an alert for in a day
const ALL_PER_DAY = 20000; // every alert of the project in a day
const SEEN_WAIT_MS = 6000; // how long an open screen has to answer a move before the alert is sent after all
const NAME_MAX = 24, FULL_MAX = 40;

const isOn = (v) => String(v == null ? "" : v).trim().toLowerCase() === "on";
// one line of plain text: a name is the other player's own client's word, so it is flattened and cut before it is put on a lock screen
const line = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, n);
const firstName = (v) => { const s = line(v, 80).split(" ")[0] || ""; return s.slice(0, NAME_MAX); };
const seat = (g, s) => (g && g[s] && typeof g[s] === "object") ? g[s] : null;
const seatUid = (g, s) => { const x = seat(g, s); return (x && typeof x.uid === "string") ? x.uid : ""; };
const movesOf = (g) => (g && Array.isArray(g.moves)) ? g.moves : [];
const list = (d, k) => (d && Array.isArray(d[k])) ? [...new Set(d[k].filter((t) => typeof t === "string" && t))].slice(0, 10) : [];
const days = (n) => n + (n === 1 ? " day" : " days");

// "14...Nf6" for Black's fourteenth move, "14.Nf3" for White's: the move list starts at move 1 with White (every online game starts from the first position)
function moveText(moves) {
  const n = moves.length; if (!n) return "";
  const san = line(moves[n - 1], 12); const no = Math.floor((n - 1) / 2) + 1;
  return no + (n % 2 === 1 ? "." : "...") + san;
}
// the clock in words, as the New game sheet names it
function clockText(tc) {
  if (tc && tc.kind === "corr" && tc.days > 0) return "A game with " + days(Math.round(tc.days)) + " a move.";
  if (tc && tc.label) return "A " + line(tc.label, 16) + " game.";
  return "A game with no clock.";
}

// ---- the words ----
function moveWords(g, mover) {
  const who = firstName((seat(g, mover) || {}).name) || "Your opponent";
  const played = who + " played " + moveText(movesOf(g)) + ".";
  if (g.result || g.status === "over") {
    return {title: "Game over", body: played + (g.endBy === "mate" ? " Checkmate." : " The game is a draw.")};
  }
  const d = Math.max(1, Math.round(g.tc.days));
  return {title: "Your move", body: played + " You have " + days(d) + " left."};
}
function askWords(g, from, to) {
  const who = firstName((seat(g, from) || {}).name) || "A friend";
  return {title: who + " challenges you", body: clockText(g.tc) + " You play " + (to === "w" ? "White" : "Black") + "."};
}
function requestWords(req) {
  const who = line(req && req.fromName, FULL_MAX) || "A player";
  return {title: who + " sent you a friend request", body: "Tap to accept or decline."};
}

// ---- sending one ----
// to: the account; kind: which switch ('move' or 'ask'); m: {title, body, data, tag, ttl}. Answers how many phones it went to and why not, when none.
async function deliver(store, to, kind, m) {
  const d = await store.tokens(to);
  const tokens = list(d, kind);
  if (!tokens.length) return {sent: 0, why: "off"};
  if (!(await store.underLimit(to + "_alerts", PER_DAY))) return {sent: 0, why: "cap"};
  if (!(await store.underLimit("all_alerts", ALL_PER_DAY))) return {sent: 0, why: "cap-all"};
  const data = Object.assign({}, m.data, {to: to});   // `to` lets the phone tell an alert for an account that has since signed out there (sw.js)
  const dead = (await store.send(tokens, {title: m.title, body: m.body, data: data, tag: m.tag, ttl: m.ttl})) || [];
  if (dead.length) await store.drop(to, dead);
  return {sent: tokens.length - dead.length, why: ""};
}

// A GAME DOCUMENT WAS WRITTEN (created, changed or deleted): before and after are its data, or null.
async function onGame(store, code, before, after, on, wait) {
  if (!isOn(on) || !after) return {sent: 0, why: "off"};
  // a new game made for a friend: the challenge
  if (!before) {
    const to = typeof after.invite === "string" ? after.invite : "";
    if (!to || after.status !== "waiting") return {sent: 0, why: "no-invite"};
    const from = seatUid(after, "w") ? "w" : (seatUid(after, "b") ? "b" : "");
    const fromUid = from ? seatUid(after, from) : "";
    if (!fromUid || fromUid === to) return {sent: 0, why: "no-invite"};
    if (!(await store.friends(fromUid, to))) return {sent: 0, why: "not-friends"};
    if (!(await store.underLimit(fromUid + "_asks", ASK_PER_DAY))) return {sent: 0, why: "cap-from"};
    const w = askWords(after, from, from === "w" ? "b" : "w");
    return deliver(store, to, "ask", {title: w.title, body: w.body, data: {kind: "ask", code: code}, tag: "g-" + code, ttl: 3 * 86400});
  }
  // a move in a game over days
  const n0 = movesOf(before).length, n = movesOf(after).length;
  if (n <= n0) return {sent: 0, why: "no-move"};
  if (!after.tc || after.tc.kind !== "corr" || !(after.tc.days > 0)) return {sent: 0, why: "live"};
  const over = !!after.result || after.status === "over";
  if (!over && after.status !== "active") return {sent: 0, why: "not-active"};
  const mover = (n % 2 === 1) ? "w" : "b", other = mover === "w" ? "b" : "w";
  const to = seatUid(after, other);
  if (!to || to === seatUid(after, mover)) return {sent: 0, why: "no-opponent"};
  // his own screen has this game open: it answers with the count it shows; an answer that covers this move means he has seen it
  const h = await store.here(code, to);
  if (h) {
    if (!(h.n >= n)) { await wait(SEEN_WAIT_MS); }
    const h2 = (h.n >= n) ? h : await store.here(code, to);
    if (h2 && h2.n >= n) return {sent: 0, why: "seen"};
  }
  const w = moveWords(after, mover);
  const ttl = Math.min(7, Math.max(1, Math.round(after.tc.days))) * 86400;   // an alert older than the move's own time is of no use
  return deliver(store, to, "move", {title: w.title, body: w.body, data: {kind: "move", code: code, n: String(n)}, tag: "g-" + code, ttl: ttl});
}

// A FRIEND REQUEST WAS CREATED: req is its data
async function onRequest(store, id, req, on) {
  if (!isOn(on) || !req) return {sent: 0, why: "off"};
  const from = typeof req.from === "string" ? req.from : "", to = typeof req.to === "string" ? req.to : "";
  if (!from || !to || from === to || req.status !== "pending") return {sent: 0, why: "no-request"};
  if (!(await store.underLimit(from + "_asks", ASK_PER_DAY))) return {sent: 0, why: "cap-from"};
  const w = requestWords(req);
  return deliver(store, to, "ask", {title: w.title, body: w.body, data: {kind: "request"}, tag: "req", ttl: 7 * 86400});
}

module.exports = {onGame, onRequest, moveWords, askWords, requestWords, moveText, clockText, firstName, list, isOn,
  PER_DAY, ASK_PER_DAY, ALL_PER_DAY, SEEN_WAIT_MS};
