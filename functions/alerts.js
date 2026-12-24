// functions/alerts.js - ALERTS WHEN A FRIEND MOVES, CHALLENGES YOU OR SENDS A REQUEST, AND ONE IN THE EVENING THAT KEEPS YOUR STREAK: who is sent one, and its words.
// ON6 and ON7 (#557, batch 18; jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23 and jobs/an-evening-alert-that-keeps-your-streak-2026-12-23; his answer A to question 279 on the
// Desk, 3:43pm ET Wed 23 Dec 2026, with its picture). NOT LIVE AND NOT DEPLOYED BY ANY BUILD RUN: functions/index.js calls this only with its ALERTS parameter 'on', which he sets at his
// deploy (functions/README.md, "Alerts"); anything else is off and nothing is read or sent.
//
// This file is the rules only. It talks to the cloud through a STORE the caller hands in (index.js gives it Firestore and FCM; gates 582 and 583 give it
// stand-ins, so no test ever asks a real push service):
//   store.tokens(uid)            the account's pushTokens document, or null: {tokens, move, ask, streak, note} - each but the first is the phones (FCM tokens)
//                                that turned that kind ON; a phone is in a list only by its own switch (index.html alertsSet)
//   store.evening(off)           [{uid, d}] - every account whose pushTokens document says `off` is that many minutes east of UTC. The page writes `off` only
//                                while the account has the streak switch on at a phone, so this reads nobody else's document
//   store.streak(uid)            {date, streak} - the account's day streak as its phones sent it (ct_daily: the last day that counted, by his own calendar, and
//                                the number Home shows) - or null
//   store.once(key, day)         true the first time it is asked for that key and day, false ever after
//   store.send(tokens, msg)      sends msg to each token; answers the tokens the push service refuses for good (a phone that was reset, an app removed)
//   store.drop(uid, tokens)      takes those tokens out of every list of the account
//   store.underLimit(key, max)   true, and one more counted, while the day's count under `key` is below max
//   store.here(code, uid)        {n} - how many moves of game `code` that player's OPEN screen has shown (games/{code}/call/here_<uid>, written by the app
//                                while the game's board is in front of him) - or null when no screen of his has it open
//   store.friends(a, b)          true when a friendship document holds both
//   store.owner()                the owner's account ID, or '' (HM27)
//
// WHO GETS ONE
//   "Your move"            the OTHER player of a game over days (tc.kind 'corr') whose move list just grew; never the mover; never a live game or a game
//                          without a clock (he is at the board, or nothing is waiting on him); never a write that adds no move (chat, a draw offer, a call).
//   "<name> challenges you" the friend a new game was made FOR (the game's `invite`, written by the Friends list's Challenge) - only when the two ARE friends,
//                          so a stranger who learned an account ID cannot send one.
//   a friend request        the account a new request is addressed to.
//   "Keep your streak"     (ON7) ONE IN THE EVENING, IF TODAY IS EMPTY: at half past seven by his own clock, an account whose day streak of two days or more ends
//                          tonight, that is, whose last day that counted was yesterday. "Day 12. One puzzle keeps it going." - the number Home shows. Never twice in
//                          one of his days, and never at nine or later: a run that comes late sends nothing, and the push service gives an undelivered one up at
//                          nine. His clock is the offset his phone wrote when he last opened the app; a streak that ends tonight means he opened it yesterday, so
//                          it is never older than that (on the one evening after the clocks change it can be an hour off: half past six or half past eight).
//                          A day played with no connection is not known here until his phone is online again: that evening an alert can come for a day that counted.
//   "A player sent a note" (HM27) ONE ACCOUNT'S ONLY, the owner's (store.owner: the one whose users/{uid} carries dev exactly true): a new note in feedback, one an hour at most, whoever sent it.
//                          It says the kind the player chose and nothing he wrote: a stranger's words do not go onto a lock screen.
//   Each only to the phones whose switch for that kind is on, at most one a game on a phone (the tag, and the push service's Topic: a newer one replaces
//   the one still waiting), and NOTHING FOR A SCREEN THAT IS OPEN IN FRONT OF HIM: an open game's screen answers a move with the count it now shows
//   (store.here). The answer is waited for only when a screen of his has the game open at all; a screen that was closed without saying so costs that wait
//   and the alert is sent - it is never lost. It is decided HERE and not on the phone, because a push that shows nothing costs an iPhone its permission
//   (Apple: "Safari doesn't support invisible push notifications ... If you don't, Safari revokes the push notification permission for your site").
// THE CAPS (his job's "a daily cap in the function"): one account is sent at most PER_DAY alerts a day and causes at most ASK_PER_DAY challenges and
//   requests a day; the whole project sends at most ALL_PER_DAY. Over a cap nothing is sent and nothing is said.
"use strict";
const {countOf} = require("./leftovers.js");   // AC23: the names of his counts, from the one list that goes with a deleted account

const PER_DAY = 60;        // alerts SENT TO one account in a day (every kind together)
const ASK_PER_DAY = 20;    // challenges and friend requests one account may CAUSE an alert for in a day
const ALL_PER_DAY = 20000; // every alert of the project in a day
const SEEN_WAIT_MS = 6000; // how long an open screen has to answer a move before the alert is sent after all
const EVENING = 19 * 60 + 30, EVENING_LAST = 21 * 60;   // ON7: half past seven, and nine, in minutes of his own day
const QUARTER = 15;        // ON7: the evening function runs every quarter of an hour, because every time zone is a whole number of quarters from UTC
const APP_OPEN_MS = 10 * 60000; // ON7: the app was in front of him this recently, so its Home card has just said it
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
async function deliver(store, to, kind, m, doc) {   // doc: the account's document, when the caller has just read it
  const d = doc || await store.tokens(to);
  const tokens = list(d, kind);
  if (!tokens.length) return {sent: 0, why: "off"};
  if (!(await store.underLimit(countOf("alerts", to), PER_DAY))) return {sent: 0, why: "cap"};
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
    if (!(await store.underLimit(countOf("asks", fromUid), ASK_PER_DAY))) return {sent: 0, why: "cap-from"};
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
  if (!(await store.underLimit(countOf("asks", from), ASK_PER_DAY))) return {sent: 0, why: "cap-from"};
  const w = requestWords(req);
  return deliver(store, to, "ask", {title: w.title, body: w.body, data: {kind: "request"}, tag: "req", ttl: 7 * 86400});
}

// ---- HM27: a player sent a note ----
const KINDS = {broken: "Something is broken", chess: "The chess is wrong", hard: "Hard to follow", idea: "An idea", error: "The app stopped with an error"};   // the words of his list (chess.jsx NOTE_KINDS)
function noteWords(note) { return {title: "A player sent a note", body: (KINDS[note && note.kind] || "Tap to read it") + "."}; }
// A NOTE WAS WRITTEN (sent, or set to done by him): before and after are its data, or null. One an hour: the hour is taken only when a phone of his is there to hear it
async function onNote(store, before, after, on, now) {
  if (!isOn(on) || before || !after) return {sent: 0, why: "off"};
  const to = await store.owner();
  if (!to) return {sent: 0, why: "no-owner"};
  if (after.uid === to) return {sent: 0, why: "his-own"};
  const d = await store.tokens(to);
  if (!list(d, "note").length) return {sent: 0, why: "off"};
  if (!(await store.once("all_notealert", new Date(now).toISOString().slice(0, 13)))) return {sent: 0, why: "said"};
  const w = noteWords(after);
  return deliver(store, to, "note", {title: w.title, body: w.body, data: {kind: "note"}, tag: "note", ttl: 86400}, d);
}

// ---- ON7: the evening alert that keeps a day streak ----
// where a clock reads half past seven in the evening at this quarter of an hour: minutes east of UTC. One answer, or two (the same hour on two sides of the date line)
function eveningOffsets(at) {
  const m = ((Math.round(at / 60000 / QUARTER) * QUARTER) % 1440 + 1440) % 1440;
  return [EVENING - m - 1440, EVENING - m, EVENING - m + 1440].filter((o) => o >= -720 && o <= 840);
}
const hisDay = (ms, off) => new Date(ms + off * 60000).toISOString().slice(0, 10);   // the date on his own calendar, as the app writes it (dstr)
const hisMinute = (ms, off) => { const m = Math.floor(ms / 60000) + off; return ((m % 1440) + 1440) % 1440; };
function streakWords(n) { return {title: "Keep your streak", body: "Day " + n + ". One puzzle keeps it going."}; }

// one account of this quarter: is its streak at stake tonight, and has nothing been said yet?
async function eveningOne(store, uid, d, off, now) {
  const left = EVENING_LAST - hisMinute(now, off);
  if (left <= 0 || left > EVENING_LAST - EVENING + QUARTER) return {sent: 0, why: "hour"};   // a run that comes too late (or a clock that is not his) says nothing
  if (!list(d, "streak").length) return {sent: 0, why: "off"};
  if (typeof d.here === "number" && now - d.here < APP_OPEN_MS) return {sent: 0, why: "open"};
  const s = await store.streak(uid);
  const today = hisDay(now, off), yesterday = hisDay(now - 86400000, off);
  const n = s ? Math.floor(Number(s.streak) || 0) : 0;
  if (!s || s.date !== yesterday || n < 2) return {sent: 0, why: s && s.date === today ? "done" : "none"};
  if (!(await store.once(countOf("streak", uid), today))) return {sent: 0, why: "said"};   // counted before it is sent: a run that is tried again never says it twice
  const w = streakWords(n);
  return deliver(store, uid, "streak", {title: w.title, body: w.body, data: {kind: "streak"}, tag: "alert-streak", ttl: left * 60}, d);
}
// EVERY QUARTER OF AN HOUR: at is the quarter this run is for, now the clock. Answers how many accounts were read and how many alerts went out, and why the others got none.
async function onEvening(store, at, now, on) {
  const out = {read: 0, sent: 0, why: {}};
  if (!isOn(on)) return out;
  for (const off of eveningOffsets(at)) for (const a of await store.evening(off)) {
    out.read++;
    let r; try { r = await eveningOne(store, a.uid, a.d || {}, off, now); } catch (e) { r = {sent: 0, why: "error"}; }   // one account that cannot be read does not stop the others
    out.sent += r.sent; if (!r.sent) out.why[r.why] = (out.why[r.why] || 0) + 1;
  }
  return out;
}

module.exports = {onGame, onRequest, onEvening, onNote, noteWords, KINDS, eveningOffsets, streakWords, moveWords, askWords, requestWords, moveText, clockText, firstName, list, isOn,
  PER_DAY, ASK_PER_DAY, ALL_PER_DAY, SEEN_WAIT_MS, EVENING, EVENING_LAST, QUARTER, APP_OPEN_MS};
