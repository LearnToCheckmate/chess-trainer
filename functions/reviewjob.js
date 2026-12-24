// functions/reviewjob.js - THE SERVER REVIEW'S RULES, WITH NO FIREBASE IN THEM (#555 B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-
// feature-with-a-ready-notification-2026-11-22; Kunal's Desk card 71 of 23 Nov, "build-as-shown": the review start sheet offers "review
// here" (free, keep the app open) and "review on the server" (Pro, you can close the app, a "Your review is ready" notification); and his
// word of 23 Nov 7:30pm: a review's waiting screen has a close (X) that asks once, Stop review or Keep going, and stopping a server review
// cancels the server job so it costs nothing more).
//
// index.js wires these to three functions - reviewQueue (callable: start one), reviewStop (callable: stop one) and reviewRun (runs a job
// whenever its document is set to 'queued') - and hands them a small store adapter; the gate hands them an in-memory one, so everything
// that decides who may start a review, what it costs, how it resumes and when it stops is checked in plain Node.
//
// NOTHING HERE IS LIVE. The server review is OFF until Kunal turns it on (the SERVER_REVIEW parameter, default 'off', checked on every
// call: off, nothing is queued and nothing runs) and he has agreed the costs and the cap (claude/agents/555-long-reviews-server-cost.md).
//
// THE JOB DOCUMENT, reviewJobs/{id}: {uid, pgn, lv, key, title, meta: {userColor, acctId, key}, status, progress, part, leg, createdAt, updatedAt, result?, error?}
//   expireAt: set on finish, stop or failure to that change + 30 days (JOB_TTL_MS), the Firestore TTL policy's field (his q35 A); null again
//             when a stopped or failed job is queued again
//   status: 'queued' (waiting for a run, or for the next leg of one), 'running', 'done', 'stopped', 'failed'.
//   part:   the groups of positions already searched ({index: result}), kept as they finish - a run that ends (its time limit, a crash,
//           a stop) leaves them, and the next leg, or the same game queued again, reads them back instead of searching them again.
//   result: {entry, grades, counts, plies, lv, key} - entry is the app's own review-cache entry for this game (review-run.js).
"use strict";
const RUN = require("./review-run.js");
const {countOf} = require("./leftovers.js");   // AC23: the names of his counts, from the one list that goes with a deleted account

const REVIEW_PER_DAY = 10;            // server reviews one account may START a day (his q33 A, 12:55pm EST Thu 10 Dec 2026)
const REVIEW_DEEPEST_PER_DAY = 3;     // of those, at most three at Deepest (lv 3) - his q33 A; its own counter key beside the daily one
const JOB_TTL_MS = 30 * 86400000;     // a finished, stopped or failed job carries expireAt = its last change + 30 days, the field the Firestore TTL policy
                                      // on reviewJobs deletes by (his q35 A; he sets the policy himself after the landing - functions/README.md)
const REVIEW_MAX_PGN = 20000;         // characters of PGN accepted
const REVIEW_MAX_PLIES = 400;         // half-moves reviewed (a 200-move game); longer games are refused with a sentence
const LEG_BUDGET_MS = 480000;         // a leg stops starting new searches after 8 minutes, under the function's 540 s, and queues the next leg
const LEG_MAX = 6;                    // at most six legs (48 minutes of searching) for one review, so a stuck game cannot run for ever
const PROGRESS_EVERY = 0.04;          // progress rides on a group's write when it has moved 4 per cent (every write is a Firestore write and wakes reviewRun once)

// the TTL field: a Date, which the Admin SDK stores as a Firestore Timestamp (a TTL policy reads only a Timestamp)
const expireAt = (ms) => new Date(ms + JOB_TTL_MS);
const flat = (s, n) => String(s == null ? "" : s).replace(/\r/g, "").slice(0, n);

// is the server review switched on? (the SERVER_REVIEW parameter; anything but 'on' is off)
function serverOn(v) { return String(v || "").trim().toLowerCase() === "on"; }

// the start request, checked; {err} with the sentence the app shows when it cannot be used
function cleanStart(d) {
  d = d && typeof d === "object" ? d : {};
  const pgn = flat(d.pgn, REVIEW_MAX_PGN + 1);
  if (pgn.length > REVIEW_MAX_PGN) return {err: "This game is too long to review on the server. Review it here instead."};
  const lv = Math.round(Number(d.lv)); const L = lv >= 0 && lv <= 3 ? lv : 0;
  let res = null;
  try { const C = require("./review-core.gen.js"); const st = C.pgnStart(pgn); if (st.err) return {err: st.err}; const sans = C.parsePGN(pgn); res = sans.length ? C.loadSANs(sans, st.game) : null; if (res) res.fen = st.fen; } catch (e) { res = null; }
  if (!res || !res.plies || !res.plies.length) return {err: "No moves found in this game."};
  if (res.plies.length > REVIEW_MAX_PLIES) return {err: "This game is too long to review on the server. Review it here instead."};
  const C = require("./review-core.gen.js");
  // who the review is for, as the app opened it (#555 B2, job 51): the player's colour, the account and the app's game key, so a review opened
  // from the notification on any of his devices opens exactly as one started in the app (the board turned to his side, his account's game).
  // Anything else is dropped to null, not refused: an old app that sends none of them still queues.
  const uc = d.color === "w" || d.color === "b" ? d.color : null;
  const acct = typeof d.acct === "string" && /^[a-z]{1,8}:\S{1,64}$/.test(d.acct) ? d.acct : null;
  const gk = typeof d.gkey === "string" && d.gkey.length > 0 && d.gkey.length <= 300 ? d.gkey.replace(/[\r\n]/g, " ") : null;
  return {pgn, lv: L, plies: res.plies.length, key: C.revCacheKey(C.evalCacheKeyOf(res.plies, res.fen), L), title: flat(d.title, 80).replace(/\n/g, " "), meta: {userColor: uc, acctId: acct, key: gk}};
}

// Pro is a live subscription (the Stripe extension's customers/{uid}/subscriptions, active or trialing) or the owner's grant - the app's
// own rule (index.html proWatch). store.subs(uid) -> [{status}], store.grant(uid) -> {pro}
async function isPro(store, uid) {
  try { const g = await store.grant(uid); if (g && g.pro === true) return true; } catch (e) {}
  try { const s = await store.subs(uid); return Array.isArray(s) && s.some((x) => x && (x.status === "active" || x.status === "trialing")); } catch (e) { return false; }
}

// reviewQueue: {jobId, resumed} or throws {code, message} (the HttpsError the app shows). store: grant, subs, underLimit(uid, max),
// findJob(uid, key) -> {id, data} | null, addJob(data) -> id, setJob(id, patch). now() -> ms.
// the day's counters: a Deepest review also counts against its own three a day (his q33 A), asked first so a refused Deepest costs none of the ten
async function charge(store, auth, a) {
  if (a.lv === 3 && !(await store.underLimit(countOf("deepest", auth.uid), REVIEW_DEEPEST_PER_DAY))) throw {code: "resource-exhausted", message: "That is enough Deepest reviews on the server for today (3 a day). Pick Deeper, review it here, or try again tomorrow."};
  if (!(await store.underLimit(countOf("review", auth.uid), REVIEW_PER_DAY))) throw {code: "resource-exhausted", message: "That is enough server reviews for today. Review it here, or try again tomorrow."};
}

async function queue(store, auth, data, on, now) {
  if (!auth || !auth.uid) throw {code: "unauthenticated", message: "unauthenticated"};
  if (!serverOn(on)) throw {code: "failed-precondition", message: "Reviews on the server are not switched on yet. Review it here instead."};
  if (!(await isPro(store, auth.uid))) throw {code: "permission-denied", message: "Reviews on the server are part of Pro."};
  const a = cleanStart(data);
  if (a.err) throw {code: "invalid-argument", message: a.err};
  // the same game at the same level, not finished: pick it up again (its kept groups are in its part) rather than start a second one
  const old = await store.findJob(auth.uid, a.key);
  if (old && old.data && old.data.status !== "done") {
    if (old.data.status === "queued" || old.data.status === "running") return {jobId: old.id, resumed: true};
    // #555 B2 antagonist P1: a re-queue keeps the legs the job already used (they count against LEG_MAX), and a FAILED job is charged
    // against the day's counters like a new one, so no loop of fail and re-queue runs without limit. A STOPPED job (the player's own
    // stop, or the switch going off) resumes free: it only ever continues the same review, and its kept legs bound the total.
    if ((old.data.leg || 0) >= LEG_MAX) throw {code: "resource-exhausted", message: "That review has already used all its time on the server (" + LEG_MAX + " legs). Review it here instead."};
    if (old.data.status === "failed") await charge(store, auth, a);
    await store.setJob(old.id, {status: "queued", leg: old.data.leg || 0, error: null, expireAt: null, updatedAt: now()});
    return {jobId: old.id, resumed: true};
  }
  if (old && old.data && old.data.status === "done") return {jobId: old.id, resumed: true, done: true};
  await charge(store, auth, a);
  const id = await store.addJob({uid: auth.uid, pgn: a.pgn, lv: a.lv, key: a.key, plies: a.plies, title: a.title, meta: a.meta, status: "queued", progress: 0, part: {}, leg: 0, createdAt: now(), updatedAt: now()});
  return {jobId: id, resumed: false};
}

// reviewStop: the owner's job goes to 'stopped'; a running leg sees it before its next search and ends. Its kept groups stay.
async function stop(store, auth, data, now) {
  if (!auth || !auth.uid) throw {code: "unauthenticated", message: "unauthenticated"};
  const id = String((data && data.jobId) || "");
  const j = id ? await store.getJob(id) : null;
  if (!j || j.uid !== auth.uid) throw {code: "not-found", message: "That review is not running."};
  if (j.status === "queued" || j.status === "running") { const t = now(); await store.setJob(id, {status: "stopped", updatedAt: t, expireAt: expireAt(t)}); }
  return {ok: true};
}

// reviewRun: one leg of a queued job. store: getJob, setJob, push(uid, msg). openEngine() -> engine (sfnode.js). clock() -> ms.
// Returns what it did: 'done' | 'stopped' | 'next-leg' | 'failed' | 'skipped'.
async function runLeg(store, id, openEngine, clock, on) {
  const j = await store.getJob(id);
  if (!j || j.status !== "queued") return "skipped";
  if (!serverOn(on)) { const t = clock(); await store.setJob(id, {status: "stopped", error: "off", updatedAt: t, expireAt: expireAt(t)}); return "stopped"; }
  if ((j.leg || 0) >= LEG_MAX) { const t = clock(); await store.setJob(id, {status: "failed", error: "too-long", updatedAt: t, expireAt: expireAt(t)}); return "failed"; }
  await store.setJob(id, {status: "running", leg: (j.leg || 0) + 1, updatedAt: clock()});
  const t0 = clock();
  let stopFlag = false, outOfTime = false, lastP = j.progress || 0;
  const watch = store.watchJob ? store.watchJob(id, (d) => { if (d && d.status === "stopped") stopFlag = true; }) : null;
  const part = Object.assign({}, j.part || {});
  const eng = await openEngine();
  try {
    const out = await RUN.runReview(eng, j.pgn, j.lv, {
      part,
      stopped: () => { if (stopFlag) return true; if (clock() - t0 > LEG_BUDGET_MS) { outOfTime = true; return true; } return false; },
      // one write per finished group: its results (kept for a resume) and the progress the waiting screen shows, together
      onGroup: async (g, rs) => { const p = {}; rs.forEach((r, k) => { part[g + k] = r; p["part." + (g + k)] = r; });
        const f = Math.min(1, (g + rs.length) / ((j.plies || 0) + 1)); if (f - lastP >= PROGRESS_EVERY) { lastP = f; p.progress = Math.round(f * 1000) / 1000; p.updatedAt = clock(); }
        await store.setJob(id, p); },
    });
    await store.setJob(id, {status: "done", progress: 1, part: {}, result: {entry: out.entry, grades: out.grades, counts: out.counts, plies: out.plies, lv: out.lv, key: out.key, gradeVer: out.gradeVer, coreMd5: out.coreMd5}, ...(() => { const t = clock(); return {updatedAt: t, expireAt: expireAt(t)}; })()});
    try { await store.push(j.uid, {title: "Your review is ready", body: (j.title ? j.title + ": " : "") + "open it to see your moves graded.", jobId: id}); } catch (e) {}
    return "done";
  } catch (e) {
    if (e && e.stopped) {
      if (stopFlag) { try { const t = clock(); await store.setJob(id, {expireAt: expireAt(t)}); } catch (e2) {} return "stopped"; }   // the document already says stopped (its expireAt from reviewStop; set again here); its kept groups stay for a restart
      if (outOfTime) { await store.setJob(id, {status: "queued", updatedAt: clock()}); return "next-leg"; }
    }
    { const t = clock(); await store.setJob(id, {status: "failed", error: String((e && e.message) || e).slice(0, 200), updatedAt: t, expireAt: expireAt(t)}); }
    return "failed";
  } finally {
    try { eng.quit(); } catch (e) {}
    try { watch && watch(); } catch (e) {}
  }
}

module.exports = {REVIEW_PER_DAY, REVIEW_DEEPEST_PER_DAY, JOB_TTL_MS, REVIEW_MAX_PGN, REVIEW_MAX_PLIES, LEG_BUDGET_MS, LEG_MAX, PROGRESS_EVERY, serverOn, cleanStart, isPro, queue, stop, runLeg};
