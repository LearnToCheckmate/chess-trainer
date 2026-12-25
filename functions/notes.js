// functions/notes.js - THE NOTES PLAYERS SEND ("Report a problem"): what one is, how many may come in, what his list is handed, and when they go.
// HM27 (#557, batch 18; jobs/his-list-of-the-players-notes-2026-12-24, beside HM26, the button and the sheet; his answer A to question 327 on the Desk, 6:23pm ET Thu 24 Dec 2026).
// NOT LIVE AND NOT DEPLOYED BY ANY BUILD RUN: README.md, "The notes players send".
//
// ONE DOOR FOR EVERY NOTE, signed in or not (the orchestrator, 6:42pm ET the same day): index.js's sendNote. Nothing else writes into feedback/ and nothing else puts a picture into Storage:
// firestore.rules and storage.rules refuse everybody. WHAT A NOTE IS stands in ./note-shape.json and nowhere else: its twelve fields, their lengths, the kinds, the picture's sizes. The app makes a note by
// it and readNote below takes nothing else. Gate 628.
// This file talks to the cloud through a STORE the caller hands in (index.js gives it Firestore and Storage; gate 628 a stand-in), so nothing here needs Firebase:
//   store.get(id)                 the note feedback/{id}, or null
//   store.book()                  the day's book (below), or null
//   store.write(id, doc, decide)  in ONE step: {there: true} when the note is there already; else what decide(book) answers: {next, n}, and the book and the note are written, or {wait}, and neither is
//   store.keep(path, bytes, type) puts a picture into Storage;  store.drop(path) takes one out (one that is not there is no error);  store.read(path) its bytes
//   store.notesOf(uid)            [{id, picture}] of one account;  store.older(ms, n) the same, at most n notes written before that moment
//   store.gone(id)                removes one note;  store.dropAll(prefix) every picture under it;  store.oldPictures(ms) the paths of the pictures that came before that moment
//   store.endDay(day)             removes the book unless it is this day's
"use strict";
const crypto = require("crypto");
const NOTE = require("./note-shape.json");

const DAY = 86400000;
const KEEP_MS = 365 * DAY;      // a note and its picture go twelve months after they were sent
const WAITED_MS = 60 * DAY;     // a note may have waited on a phone without a connection, but none is taken for older than this when it comes: a phone whose clock is years behind would lose it the first night
const ADDRESS_PER_DAY = 20;     // signed out, from one internet address: a family, a school or a phone company's customers share one
const ALL_PER_HOUR = 200;       // from everybody
const OUT_PER_HOUR = 150;       // of them from players who are signed out, so that a stranger cannot shut the door on those who have an account
const OUT = "out";              // the folder of the pictures that came without an account
const RE = {id: new RegExp(NOTE.id), fen: new RegExp(NOTE.fen), reply: new RegExp(NOTE.reply)};
const GIVEN = NOTE.keys.filter((k) => k !== "uid" && k !== "status").sort().join();   // what the app sends: whose note it is and where it stands are ours to write
const B64_MAX = Math.ceil(NOTE.picture.bytes / 3) * 4;
const PNG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const pathOf = (uid, id, type) => "feedback/" + (uid || OUT) + "/" + id + "." + NOTE.picture.types[type];

const text = (v, n) => typeof v === "string" && v.length <= n;
// The app draws its own picture (chess.jsx ctCaptureScreen): a PNG, or an SVG that begins with its svg element and holds no script and no document type. Whatever is not that is no picture of the
// app's, so it is neither kept nor handed out; the note goes without it. (His list shows one as an image and never as a page, where a script would not run anyway.)
function isPicture(bytes, type) {
  if (!Buffer.isBuffer(bytes) || !bytes.length || bytes.length > NOTE.picture.bytes) return false;
  if (type === "image/png") return bytes.subarray(0, 8).equals(PNG);
  if (type !== "image/svg+xml") return false;
  const s = bytes.toString("utf8");
  return /^<svg\s/.test(s) && !/<!DOCTYPE|<!ENTITY|<\?|<[\w:]*script\b/i.test(s);
}

// what the app sends -> {note, bytes, type}, or {err}: which part is wrong (for a test; it is never logged)
function readNote(d, now) {
  const no = (err) => ({err});
  if (!d || typeof d !== "object" || Array.isArray(d) || Object.keys(d).sort().join() !== GIVEN) return no("keys");
  if (d.v !== NOTE.v) return no("v");
  if (typeof d.id !== "string" || !RE.id.test(d.id)) return no("id");
  if (typeof d.kind !== "string" || !NOTE.kinds.includes(d.kind)) return no("kind");
  if (!text(d.note, NOTE.max.note)) return no("note");
  if (!text(d.ctx, NOTE.max.ctx) || !d.ctx) return no("ctx");
  if (!text(d.fen, NOTE.max.fen) || (d.fen && !RE.fen.test(d.fen))) return no("fen");
  if (typeof d.ts !== "number" || !(d.ts > 0 && d.ts < now + DAY)) return no("ts");   // it may have waited for weeks, but the twelve months count from it, so it cannot come from the future
  if (!text(d.build, NOTE.max.build) || !d.build) return no("build");
  if (!text(d.reply, NOTE.max.reply) || (d.reply && !RE.reply.test(d.reply))) return no("reply");
  let bytes = null, type = "";
  if (d.picture !== null) {
    const p = d.picture;
    if (!p || typeof p !== "object" || Object.keys(p).sort().join() !== "data,type") return no("picture");
    if (typeof p.type !== "string" || !Object.keys(NOTE.picture.types).includes(p.type)) return no("picture");
    if (typeof p.data !== "string" || p.data.length > B64_MAX || !/^[A-Za-z0-9+/]+={0,2}$/.test(p.data)) return no("picture");
    bytes = Buffer.from(p.data, "base64"); type = p.type;
    if (bytes.length > NOTE.picture.bytes) return no("picture");
    if (!isPicture(bytes, type)) bytes = null;   // his words are not lost for it
  }
  if (!d.note && !d.kind && !bytes) return no("empty");
  return {note: {v: NOTE.v, id: d.id, uid: "", kind: d.kind, note: d.note, ctx: d.ctx, fen: d.fen, ts: Math.max(d.ts, now - WAITED_MS), build: d.build, picture: null, reply: d.reply, status: NOTE.status[0]}, bytes, type};
}

// ---- how many ----
// WHO SENDS. Signed in: the account of the sign-in token, and for the count the person behind it (leftovers.js personOf). Signed out: the LAST address in X-Forwarded-For, which Google's own front door
// writes; whatever stands before it came with the request and can be made up. And the line every browser sends about itself.
function caller(raw) {
  const h = (raw && raw.headers) || {}, f = String(h["x-forwarded-for"] || "").split(",").map((s) => s.trim()).filter(Boolean);
  return {ip: f.length ? f[f.length - 1] : String((raw && raw.ip) || ""), line: String(h["user-agent"] || "").slice(0, 400), hops: f.length};
}
// the part of an address that stays the same for one phone: the whole of a short one (IPv4), the first half of a long one (IPv6), whose second half a phone changes by itself
function net(ip) {
  const s = String(ip || "").toLowerCase().replace(/%.*$/, ""), short = /^(?:::ffff:)?(\d{1,3}(?:\.\d{1,3}){3})$/.exec(s);
  if (short) return short[1];
  if (!s.includes(":")) return s;
  const [a, b] = s.split("::"), left = a ? a.split(":") : [], right = b ? b.split(":") : [];
  const all = b === undefined ? left : left.concat(Array(Math.max(0, 8 - left.length - right.length)).fill("0"), right);
  return all.slice(0, 4).map((x) => (parseInt(x, 16) || 0).toString(16)).join(":");
}
// THE DAY'S BOOK, one document for everybody (_limits/all_notes): {day, hour, n, out, salt, seen}. A sender stands in it as twelve letters made from his account, or from his address and his browser's line,
// and a secret of that day (salt), so nobody can read an account or an address out of it; and the book is thrown away when the day (UTC) is over, by the next day's first note or by `nightly`.
//   signed in: five a day for one player (NOTE.perDay);
//   signed out: five a day from one device, that is one address with one browser's line, and twenty from one address, whatever browser it says it is;
//   two hundred an hour from everybody, a hundred and fifty of them signed out.
// who: {uid, person, ip, line} -> {next: the book with this note in it, n: how many this hour} or {wait: "day" | "hour"}
function count(was, who, now) {
  const iso = new Date(now).toISOString(), day = iso.slice(0, 10), hour = iso.slice(0, 13), today = !!was && was.day === day, thisHour = today && was.hour === hour;
  const salt = today ? was.salt : crypto.randomBytes(16).toString("hex"), seen = today ? JSON.parse(was.seen) : {}, n = thisHour ? was.n : 0, out = thisHour ? was.out : 0;
  const mark = (s) => crypto.createHmac("sha256", salt).update(s).digest("base64url").slice(0, 12), at = net(who.ip);
  const marks = who.uid ? [[mark("player " + who.person), NOTE.perDay]] : [[mark("device " + at + " " + who.line), NOTE.perDay], [mark("address " + at), ADDRESS_PER_DAY]];
  if (marks.some(([k, max]) => (seen[k] || 0) >= max)) return {wait: "day"};
  if (n >= ALL_PER_HOUR || (!who.uid && out >= OUT_PER_HOUR)) return {wait: "hour"};
  marks.forEach(([k]) => { seen[k] = (seen[k] || 0) + 1; });
  return {next: {day, hour, n: n + 1, out: out + (who.uid ? 0 : 1), salt, seen: JSON.stringify(seen)}, n: n + 1};
}

// ---- sendNote ----
// {ask: "on"} is the app's short question whether notes can be sent (once a day at most): nobody's sign-in is looked at, nothing is counted and nothing is written.
const isAsk = (d) => !!d && typeof d === "object" && d.ask === "on" && Object.keys(d).length === 1;
// THE SAME NOTE TWICE IS ONE NOTE, with the same yes: its name is the number the device gave it when he pressed Send. The picture goes in first, so that a note never names one that is not there; one
// that cannot be stored does not hold the note up. Nothing is counted unless the note is written, and nothing of a refused note stays. -> {out, n: how many this hour (0: it was there already), picture}
const SAY = {bad: "That note could not be read.", day: "That is enough notes for today. Try again tomorrow.", hour: "Too many notes are coming in. Try again in an hour."};
async function send(store, data, who, now) {
  const a = readNote(data, now);
  if (a.err) throw {code: "invalid-argument", message: SAY.bad};
  const id = a.note.id, uid = who.uid || "", full = (w) => ({code: "resource-exhausted", message: SAY[w], details: {wait: w}}), there = await store.get(id);
  if (there) return {out: !there.uid, n: 0, picture: false};
  const first = count(await store.book(), who, now);
  if (first.wait) throw full(first.wait);
  let picture = null;
  if (a.bytes) { const p = pathOf(uid, id, a.type); try { await store.keep(p, a.bytes, a.type); picture = p; } catch (e) { picture = null; } }
  let r = null;
  try { r = await store.write(id, Object.assign(a.note, {uid, picture}), (book) => count(book, who, now)); } catch (e) { if (picture) await store.drop(picture).catch(() => {}); throw e; }
  if (r.wait) { if (picture) await store.drop(picture).catch(() => {}); throw full(r.wait); }
  return {out: !uid, n: r.there ? 0 : r.n, picture: !!picture};   // there: the same note came twice at once, and its picture has the same name
}

// ---- notePicture: one picture, for his list ----
// index.js has asked who he is (isOwner) before this. path is the note's own `picture`.
const PATH = /^feedback\/[A-Za-z0-9_-]{1,128}\/[A-Za-z0-9_-]{1,200}[.](png|svg)$/;
async function picture(store, data) {
  const p = data && typeof data === "object" ? data.path : null;
  if (typeof p !== "string" || !PATH.test(p)) throw {code: "invalid-argument", message: "That is no picture of a note."};
  let bytes = null;
  try { bytes = await store.read(p); } catch (e) { bytes = null; }
  const type = /png$/.test(p) ? "image/png" : "image/svg+xml";
  if (!isPicture(bytes, type)) throw {code: "not-found", message: "The picture is not there."};
  return {type, data: bytes.toString("base64")};
}

// ---- when they go ----
const all = async (jobs) => { const bad = (await Promise.allSettled(jobs)).filter((x) => x.status === "rejected"); if (bad.length) throw bad[0].reason; };
const goes = async (store, x) => { if (x.picture && PATH.test(x.picture)) await store.drop(x.picture); await store.gone(x.id); };
// WITH A DELETED ACCOUNT (./leftovers.js asks for it): every note that came with his sign-in, its picture, and whatever else lies in his folder. And the notes he sent while he was signed out, as far as they
// can be known to be his: nothing in such a note says whose it is, so the phone names them itself (ids, the numbers it kept of what it sent so: ct_notes_out, the newest fifty). A number is 20 letters and
// digits made up on that phone, so nobody can name a note he did not send; and a note that has an account goes with that account only. NOT KNOWN, and so they stay their twelve months: a note he sent
// signed out from another phone, or from this one before he signed out of the app there or its data were cleared.
async function forget(store, uid, ids) {
  const mine = await store.notesOf(uid), out = [...new Set((Array.isArray(ids) ? ids : []).filter((x) => typeof x === "string" && RE.id.test(x)))].slice(0, 50);
  await all([store.dropAll("feedback/" + uid + "/"), ...mine.map((x) => goes(store, x)), ...out.map(async (id) => { const n = await store.get(id); if (n && n.uid === "") await goes(store, {id, picture: n.picture}); })]);
}
// AFTER TWELVE MONTHS, every night (index.js nightly): the notes written before then with their pictures, every picture that came before then and has no note, and the book of a day that is over.
async function old(store, now) {
  const before = now - KEEP_MS;
  let notes = 0, pictures = 0;
  await store.endDay(new Date(now).toISOString().slice(0, 10));
  for (let i = 0; i < 40; i++) {
    const some = await store.older(before, 300);
    if (!some.length) break;
    await all(some.map((x) => goes(store, x)));
    notes += some.length;
  }
  for (const p of await store.oldPictures(before)) { await store.drop(p); pictures++; }
  return {notes, pictures};
}

module.exports = {NOTE, readNote, isPicture, isAsk, caller, net, count, send, picture, forget, old, KEEP_MS, ADDRESS_PER_DAY, ALL_PER_HOUR, OUT_PER_HOUR, PATH};
