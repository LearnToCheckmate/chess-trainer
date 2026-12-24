// functions/review-run.js - ONE GAME REVIEW, RUN THE WAY THE APP RUNS IT (#555 B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-
// with-a-ready-notification-2026-11-22). The Cloud Function (index.js, reviewRun) calls runReview with an engine from ./sfnode.js; the gate
// calls it with the same engine in plain Node. No Firebase here.
//
// THE SAME REVIEW, NOT A SIMILAR ONE. Everything that decides a number comes from ./review-core.gen.js, which is generated from chess.jsx
// (functions/gen-review-core.js): the engine's options (REV_UCI_SETUP), the commands of a search (revGoCmds: depth REV_DCAP plus the level's
// extra plies), how an info line is read (uciScoreOf) and folded (revFold), how a result is stored (revStoreOf), the table cleared at each
// group of REV_TBLK positions (#377: so the answer does not depend on how many engines searched), the positions searched again from a
// cleared table (revMateFixes), and the grade (sfGradePly with gradeHist). What is written here is only the ORDER of importGame's steps,
// for one engine: (1) every position, group by group, each group from a cleared table, a group that does not finish searched again twice;
// (2) the moves that allow a mate, again from a cleared table; (3) for each slip, the null-move threat after the reply; (4) for each
// Mistake or Blunder whose best line wins material, the line after the best move FX_D2 plies deeper. Steps (3) and (4) only add the
// explanation's lines; the grades come from (1) and (2).
//
// WHAT IT RETURNS: {key, lv, entry, grades, counts, plies}. `entry` is exactly what the app keeps in its review cache for this game
// (ct_evalcache under `key`: evW, ev2W, bU, aU, pvU, thU, d2U, det 1), so the app opens a server review by putting the entry in its
// cache and running its own review over it - the cached path, graded on the phone by the phone's own code. `grades` and `counts` are
// the server's reading of the same entry with the same grader, for the 'Your review is ready' message.
// STOPPING: opts.stopped() is asked before every search; when it says true the run throws {stopped:true}. opts.part (from an earlier
// run of the same game and level) is read back group by group, whole groups only, and opts.onGroup(i0, results) is told each group as it
// finishes, so a stopped or restarted review resumes where it stopped (the app's own rule for its kept groups, #553).
"use strict";
const C = require("./review-core.gen.js");
const FX_D2 = 4;   // importGame's FX_D2: the deeper look at a winning line

function stopErr() { const e = new Error("review-stopped"); e.stopped = true; return e; }

// one search on the engine, as sfEvalOn runs it on a pool worker
function searcher(eng) {
  let cb = null;
  eng.onLine((msg) => {
    if (!cb) return;
    if (msg.startsWith("info") && msg.indexOf(" score ") !== -1) { const sc = C.uciScoreOf(msg); if (sc) cb.score(sc); }
    else if (msg.startsWith("bestmove")) cb.best(msg.split(" ")[1]);
  });
  return (fen, fresh, dx, nodes) => new Promise((resolve) => {
    const sign = (fen.split(" ")[1] || "w") === "w" ? 1 : -1;
    const a = C.revFoldNew();
    // the second look (nodes) reads the best line alone; the two lines are put back before the next search (importGame's sfEvalOn does the same)
    cb = {score: (sc) => C.revFold(a, sc, sign), best: (bm) => { cb = null; if (nodes > 0) eng.send(C.REV_TWO_LINES); resolve(C.revResult(a, bm, true)); }};
    for (const c of C.revGoCmds(fen, fresh, dx, nodes)) eng.send(c);
  });
}

async function setup(eng) {
  await new Promise((resolve) => {
    eng.onLine((l) => { if (/^readyok/.test(l)) resolve(); });
    for (const c of C.REV_UCI_SETUP) eng.send(c);
    eng.send("isready");
  });
}

const W = (r) => (r.mate != null ? (r.mate > 0 ? (100000 - r.mate * 100) : (-100000 - r.mate * 100)) : r.cp);

async function runReview(eng, pgn, lv, opts) {
  opts = opts || {};
  const stopped = opts.stopped || (() => false);
  const prog = opts.onProgress || (() => {});
  const st = C.pgnStart(pgn);
  if (st.err) throw new Error(st.err);
  const sans = C.parsePGN(pgn);
  if (!sans.length) throw new Error("No moves found.");
  const res = C.loadSANs(sans, st.game);
  const N = res.plies.length;
  if (!N) throw new Error(res.error || "Could not read any moves.");
  const L = C.revLevel(lv), dx = C.REV_DEPTHS[L].dx;
  const key = C.revCacheKey(C.evalCacheKeyOf(res.plies, st.fen), L);
  await setup(eng);
  const search = searcher(eng);
  const fen = (i) => C.toFEN(res.positions[i]);
  const evW = new Array(N + 1), ev2W = new Array(N + 1), bU = new Array(N), aU = new Array(N), pvU = new Array(N + 1);
  const thU = {}, d2U = {};
  const store = (i, r) => { const v = C.revStoreOf(res.positions[i], r); evW[i] = v.cpW; ev2W[i] = v.cp2W; if (i < N) { bU[i] = v.bm; aU[i] = v.alt; } pvU[i] = v.pv; };
  const one = async (f, fresh, d, nodes) => { if (stopped()) throw stopErr(); return search(f, fresh, d, nodes); };
  // (1) every position, by groups from a cleared table
  const part = opts.part || {};
  let done = 0;
  for (let g = 0; g <= N; g += C.REV_TBLK) {
    const g1 = Math.min(N, g + C.REV_TBLK - 1);
    let rs = null;
    let whole = true; for (let i = g; i <= g1; i++) if (!part[i] || !part[i].ok) whole = false;
    if (whole) rs = Array.from({length: g1 - g + 1}, (_, j) => part[g + j]);
    for (let a = 0; !rs && a < 3; a++) {
      const got = [];
      for (let i = g; i <= g1; i++) { const r = await one(fen(i), i === g, dx); if (!r.ok) break; got.push(r); }
      if (got.length === g1 - g + 1) rs = got;
    }
    if (!rs) throw new Error("engine-stopped");
    for (let i = g; i <= g1; i++) { store(i, rs[i - g]); done++; }
    if (!whole && opts.onGroup) await opts.onGroup(g, rs);
    await prog(done / (N + 1));
  }
  // (2) the moves that allow a mate, from a cleared table
  for (const i of C.revMateFixes(evW, N)) { const r2 = await one(fen(i), true, dx); if (r2.ok && (r2.mate != null || r2.cp != null)) store(i, r2); }
  // (2b) BR10: a deeper review's candidate Brilliants are graded on their Quick (depth 16) numbers too. The app reads its stored Quick review
  // first; the server holds none, so it searches them as importGame does when the cache has none (revQ16Fill: each candidate's table group
  // from its cleared start at the Quick depth) and keeps them with the entry (q16), where the app reads them.
  // (2a) RV52: a forced reply's score is carried back, and a doubtful score beside a big slip is searched once more, for its best line, C.REV_AGAIN_DX plies deeper
  // and C.REV_AGAIN_NODES positions at the most, from a cleared table (importGame's step 2, C.revLookAgain; opts.again === false leaves it out)
  const q16 = {}; let qOn = false, ag = null, X = null;
  const prs = () => X || (X = C.revPairs(res, {evW, ev2W, bU, aU}, ag));
  const grade = (i) => { try { return C.revGradePly(res, prs(), i, C.MISSED_BRIL, qOn ? {quick: null, kept: q16} : null); } catch (e) { return null; } };
  if (opts.again !== false) {
    const look = async (ps, slips, own) => { const got = {}; for (const k of ps) got[k] = await one(C.revAt(res, k).fen, true, own ? dx : dx + C.REV_AGAIN_DX[L], own ? undefined : C.REV_AGAIN_NODES[L]); return got; };
    const z = await C.revEndLook(res, prs(), look);   // RV73: a game's last position with one legal move is read past it, at the review's own depth
    if (z) { ag = {i: [], p: {}, e: z}; X = null; }
    const r = await C.revLookAgain(res, prs(), grade, null, look, 16 + dx);
    ag = r.ag; X = null;
  }
  const postL = (i) => { const q = prs(), x = q.P[i]; return x.pv1 !== undefined ? x.pv1 : C.revLineAt(res, q, pvU, i + 1); };
  const preL = (i) => { const q = prs(), x = q.P[i]; return x.pv !== undefined ? x.pv : x.held ? [x.b].concat(postL(i) || []) : C.revLineAt(res, q, pvU, i); };
  const repU = (i) => { const q = prs(), x = q.P[i]; return x.pv1 !== undefined ? (x.pv1[0] || null) : q.F[i + 1] ? C._moveU(res.plies[i + 1].move) : bU[i + 1]; };
  if (L > 0) {
    const want = C.revQ16Want(N, grade);
    if (want.length) await C.revQ16Fill(res, want, q16, async (g0, g1) => { const rs = []; for (let i = g0; i <= g1; i++) rs.push(await one(fen(i), i === g0, 0)); return rs; });
    qOn = true;
  }
  // (3) each slip's threat: the replying side to move again after the reply
  for (let i = 0; i < N; i++) {
    if (thU[i] || !preL(i) || !postL(i)) continue;
    const g = grade(i); const lab = g && g.cls && g.cls.label;
    if (!/^(Inaccuracy|Mistake|Blunder|Miss)$/.test(lab || "")) continue;
    const post = res.positions[i + 1];
    const rp = (repU(i) && C.uciToMove(post, repU(i))) || (res.plies[i + 1] && res.plies[i + 1].move) || null;
    if (!rp) continue;
    const g3 = C.makeMove(post, rp); const Ot = post.turn, M = Ot === "w" ? "b" : "w";
    if (C.isInCheck(g3.board, M)) continue;
    const r3 = await one(C.toFEN({...g3, turn: Ot, ep: null}), true, dx);
    if (r3.ok && Array.isArray(r3.pv) && (r3.mate != null || r3.cp != null)) thU[i] = {rep: C.fxU(rp), pv: r3.pv.slice(0, 16), cpW: W(r3)};
  }
  // (4) a winning line looked at FX_D2 plies deeper
  for (let i = 0; i < N; i++) {
    if (!Array.isArray(pvU[i]) || !pvU[i][0]) continue;
    const g = grade(i);
    const lab = (g && (C.GRADES2 ? (g.cls && g.cls.label) : (g.sel || (g.cls && g.cls.label)))) || "";
    if (!/^(Mistake|Blunder)$/.test(lab)) continue;
    if (prs().P[i].da) continue;   // RV52: the position before it was searched deeper already
    const L1 = C.fxLine(res.positions[i], pvU[i]);
    if (L1.mate || Math.abs(evW[i]) >= 90000 || !(L1.net >= 1)) continue;
    const pos = res.positions[i]; const bm = C.uciToMove(pos, pvU[i][0]); if (!bm) continue;
    const r = await one(C.toFEN(C.makeMove(pos, bm)), true, dx + FX_D2);
    if (r.ok && Array.isArray(r.pv)) d2U[i] = [pvU[i][0], ...r.pv.slice(0, 15)];
  }
  await prog(1);
  const grades = [], counts = {w: {}, b: {}};
  for (let i = 0; i < N; i++) {
    const g = grade(i); const lab = (g && g.cls && g.cls.label) || "";
    grades.push(lab);
    const s = res.positions[i].turn; counts[s][lab] = (counts[s][lab] || 0) + 1;
  }
  const entry = {evW, ev2W, bU, aU, pvU: Array.from({length: N + 1}, (_, i) => pvU[i] || null), thU, det: 1};
  if (Object.keys(d2U).length) entry.d2U = d2U;
  if (Object.keys(q16).length) entry.q16 = q16;
  if (ag) entry.ag = ag;
  return {key, lv: L, entry, grades, counts, plies: N, gradeVer: C.GRADE_VER, coreMd5: C.SOURCE_MD5};
}

module.exports = {runReview, searcher, setup};
