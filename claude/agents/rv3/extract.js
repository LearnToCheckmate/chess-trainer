#!/usr/bin/env node
// RV3 (job bench-blunder-drift-investigate): every chess.com reading we hold of each game, as one file.
//
//   RV3_RAW=<dir> node extract.js      writes readings.json beside this script
//
// <dir> is a read-only snapshot of the tracker (artifact 5326ERvZCZ5tEYRkPavPTF) as ArtifactData saves it with out_dir:
//   <dir>/answerkey/<gameId>.json                                   the whole `answerkey` collection (67 documents on 23 Dec 2026)
//   <dir>/docs/chesscom-saved-reviews-<his account>-2026-11-10.json     the 42 saved reviews read move by move on 10 Nov
//   <dir>/docs/chesscom-review-<gameId>-read-2026-11-04.json        one game read move by move on 4 Nov
// Nothing is written to the tracker and nothing here is an engine run. The snapshot itself is not committed (it carries
// browser and device notes this note has no use for), and neither is readings.json, the extract every table is made from: it is
// a list of his games with the players' names, so it stays out of the repository.
'use strict';
const fs = require('fs'), path = require('path');
const RAW = process.env.RV3_RAW;
if (!RAW || !fs.existsSync(path.join(RAW, 'answerkey'))) { console.error('set RV3_RAW to the tracker snapshot directory (see the header)'); process.exit(2); }
const GR = ['brilliant', 'great', 'best', 'excellent', 'good', 'book', 'inaccuracy', 'mistake', 'miss', 'blunder'];
const J = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const isNum = v => typeof v === 'number' && isFinite(v);
const iso = s => (typeof s === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?Z$/.test(s.trim())) ? s.trim() : null;
const norm = s => { const d = new Date(s.length === 17 ? s.replace('Z', ':00Z') : s); return d.toISOString().replace(/\.\d+Z$/, 'Z'); };

function counts(o) {            // the 20 flat fields -> {w:{..},b:{..}}; null where the reading does not carry the field
  const w = {}, b = {}; let n = 0;
  for (const g of GR) { const a = o[g + 'White'], c = o[g + 'Black']; w[g] = isNum(a) ? a : null; b[g] = isNum(c) ? c : null; if (isNum(a)) n++; if (isNum(c)) n++; }
  return { w, b, n };
}
function whenOf(o) {
  for (const k of ['readAt', 'readAtBrowserClock', 'capturedAt', 'harvestedAt', 'harvestRunSandboxClock']) { const v = iso(o[k]); if (v) return { when: norm(v), from: k }; }
  return { when: null, from: null };
}
function reading(gid, label, src, o, extra) {
  const c = counts(o), t = whenOf(o);
  const prose = (typeof o.readAtBrowserClock === 'string' && !iso(o.readAtBrowserClock)) ? o.readAtBrowserClock : null;
  return Object.assign({
    gid, label, src, when: t.when, whenFrom: t.from, whenText: prose,
    surface: o.surface || null, by: o.by || o.harvestedBy || o.run || o.writtenBy || null,
    complete: c.n === 20, fields: c.n, w: c.w, b: c.b,
    acc: [isNum(o.accuracyWhite) ? o.accuracyWhite : null, isNum(o.accuracyBlack) ? o.accuracyBlack : null],
    rating: [isNum(o.gameRatingWhite) ? o.gameRatingWhite : null, isNum(o.gameRatingBlack) ? o.gameRatingBlack : null],
    tricky: (isNum(o.trickyWhite) || isNum(o.trickyBlack)) ? [o.trickyWhite, o.trickyBlack] : null,
    perMove: null
  }, extra || {});
}
function parsePairs(text) {      // "Brilliant 0/1. Great 1/1. ... Game Rating 300/500." -> flat fields
  const o = {}; const re = /(Accuracy|Brilliant|Great|Book|Best|Excellent|Good|Inaccuracy|Mistake|Miss|Blunder|Game ?Rating)\s+(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/gi; let m;
  while ((m = re.exec(text))) {
    const k = m[1].toLowerCase().replace(/\s/g, ''), a = +m[2], b = +m[3];
    if (k === 'accuracy') { o.accuracyWhite = a; o.accuracyBlack = b; } else if (k === 'gamerating') { o.gameRatingWhite = a; o.gameRatingBlack = b; } else { o[k + 'White'] = a; o[k + 'Black'] = b; }
  }
  return o;
}

const out = { what: 'every chess.com reading held of each game, extracted by claude/agents/rv3/extract.js from a read-only tracker snapshot', grades: GR, games: {} };
const game = (gid, meta) => { const g = out.games[gid] || (out.games[gid] = { gid, white: null, black: null, kunalColour: null, whiteRating: null, blackRating: null, readings: [] }); if (meta) for (const k of Object.keys(meta)) if (meta[k] != null && g[k] == null) g[k] = meta[k]; return g; };

// ---- 1. the answerkey collection
const akDir = path.join(RAW, 'answerkey'); const akFiles = fs.readdirSync(akDir).filter(f => f.endsWith('.json')).sort();
for (const f of akFiles) {
  const gid = f.slice(0, -5), d = J(path.join(akDir, f));
  const g = game(gid, { white: d.white, black: d.black, kunalColour: d.kunalColour, whiteRating: d.whiteRating, blackRating: d.blackRating, timeControl: d.timeControl || d.timeClass || d.gameType || null });
  g.readings.push(reading(gid, 'top-level', 'answerkey/' + gid + ' flat fields', d));
  for (const k of Object.keys(d)) {
    const v = d[k];
    if (v && typeof v === 'object' && !Array.isArray(v) && GR.some(x => (x + 'White') in v || (x + 'Black') in v)) g.readings.push(reading(gid, k, 'answerkey/' + gid + ' field ' + k, v));
    else if (typeof v === 'string' && /^fifthReading_/.test(k)) {
      const o = parsePairs(v); o.readAt = k.replace('fifthReading_', ''); o.surface = 'review-page'; o.by = 'orchestrator, live in his Chrome';
      g.readings.push(reading(gid, k, 'answerkey/' + gid + ' field ' + k + ' (prose, parsed)', o));
    }
  }
}
// ---- 2. readings that exist only as prose on the founding game (transcribed by hand from the two fields named)
{
  const gid = akFiles.map(f => f.slice(0, -5)).find(k => 'earlierReadingsOfThisSameRow' in J(path.join(akDir, k + '.json')));   // the founding game is the one whose document carries this field
  if (!gid) throw new Error('no answerkey document has earlierReadingsOfThisSameRow'); const g = game(gid);
  const P = (label, when, text, src) => { const o = parsePairs(text); o.readAt = when; o.surface = 'review-page'; g.readings.push(reading(gid, label, src, o)); };
  P('18 Sep 20:14Z (partial)', '2026-09-18T20:14Z', 'Accuracy 60.2/66.6 Best 8/16 Mistake 4/5 Excellent 10/7 GameRating 400/650', 'flags/bench-chesscom-review-page-drifts-across-time-2026-09-18 field theThreeReadings; answerkey/' + gid + ' field earlierReadingsOfThisSameRow');
  P('18 Sep 22:24Z', '2026-09-18T22:24Z', 'Brilliant 0/1, Great 1/1, Book 1/1, Best 8/12, Excellent 8/9, Good 7/4, Inaccuracy 7/4, Mistake 3/7, Miss 4/3, Blunder 2/0, Accuracy 54.5/60.6, Game Rating 200/400', 'flags/bench-chesscom-review-page-drifts-across-time-2026-09-18 field theThreeReadings ("Full third reading")');
  const o = parsePairs('Accuracy 57.9/64.5 Best 8/13 Mistake 4/6 GameRating 300/550'); o.readAt = '2026-09-18T06:06Z'; o.surface = 'his own screenshot (02:06 his clock); the flag calls it the archive list in one field and the review panel in another';
  g.readings.push(reading(gid, '18 Sep 02:06 his screenshot (partial)', 'flags/bench-chesscom-review-page-drifts-across-time-2026-09-18 field theThreeReadings', o));
}
// ---- 3. the 42 saved reviews read move by move on 10 Nov
const SVF = fs.readdirSync(path.join(RAW, 'docs')).find(f => /^chesscom-saved-reviews-.+-2026-11-10\.json$/.test(f)); if (!SVF) throw new Error('the document of the 42 saved reviews is not in docs/');
const sv = J(path.join(RAW, 'docs', SVF)), SVD = 'docs/' + SVF.replace(/\.json$/, '');
// he is the one player who is in all of them
const HIS = (() => { const a = Object.values(sv.games), n = a.length; return [a[0].white, a[0].black].find(p => a.filter(g => g.white === p || g.black === p).length === n); })(); if (!HIS) throw new Error('no player is in every saved review');
for (const gid of Object.keys(sv.games)) {
  const x = sv.games[gid], t = x.chesscomTotalsWhiteSlashBlack.split(' ').map(p => p.split('/').map(Number));
  const o = { readAt: sv.readAt, surface: 'review-page (saved review): one grade per ply off the eval graph, totals off the summary panel', by: sv.by };
  GR.forEach((gname, i) => { o[gname + 'White'] = t[i][0]; o[gname + 'Black'] = t[i][1]; });
  const ar = x.reviewAccuracyAndRating.split(',').map(Number); o.accuracyWhite = ar[0]; o.accuracyBlack = ar[1]; o.gameRatingWhite = ar[2]; o.gameRatingBlack = ar[3];
  const g = game(gid, { white: x.white, black: x.black, kunalColour: x.white === HIS ? 'white' : 'black', timeControl: x.type });
  g.plies = x.plies; g.date = x.date;
  g.readings.push(reading(gid, '10 Nov saved review', SVD + ' games.' + gid, o, { perMove: x.grades }));
}
// ---- 4. one game read move by move on 4 Nov
{
  const F4 = fs.readdirSync(path.join(RAW, 'docs')).find(f => /^chesscom-review-\d+-read-2026-11-04\.json$/.test(f)), gid = /\d+/.exec(F4)[0], D4 = 'docs/' + F4.replace(/\.json$/, '');
  const d = J(path.join(RAW, 'docs', F4)), p = d.panel;
  const L = { Brilliant: '!', Great: 'G', Best: 'B', Excellent: 'e', Good: 'g', Book: 'k', Inaccuracy: 'i', Mistake: 'm', Miss: 'x', Blunder: 'b', Forced: 'f' };
  const txt = GR.map(gname => gname + ' ' + String(p[gname]).replace(/\s*\(.*$/, '')).join(', ') + ', Accuracy ' + p.accuracy + ', Game Rating ' + p.gameRating;
  const o = parsePairs(txt); o.readAt = '2026-11-04T22:41Z'; o.surface = 'review-page, stepped through move by move (opening it re-ran the review, the document says)'; o.by = d.createdBy;
  const letters = d.perPly.map(s => L[s.split(' ')[3]] || '?').join('');
  const evals = d.perPly.map(s => s.split(' ')[4]);
  game(gid).readings.push(reading(gid, '4 Nov read move by move', D4 + ' (panel, perPly)', o, { perMove: letters, perMoveEval: evals, perMoveSan: d.perPly.map(s => s.split(' ')[2]) }));
  const o2 = parsePairs('Accuracy 80.0/80.3 Best 11/7 Excellent 8/14 Good 3/2 Book 3/2 Inaccuracy 0/1 Mistake 0/2'); o2.readAt = '2026-10-11T23:00Z'; o2.surface = 'his screenshots of Sun 11 Oct (Miss and Blunder cut off; the hour is not recorded)';
  game(gid).readings.push(reading(gid, '11 Oct his screenshots (partial)', D4 + ' field otherReadingsOfTheSameGame', o2));
}
// ---- order, and fold exact repeats (same minute, same 20 counts) into one reading
const key = r => GR.map(g => r.w[g] + '/' + r.b[g]).join(' ');
let folded = 0;
for (const gid of Object.keys(out.games)) {
  const g = out.games[gid];
  g.readings.sort((a, b) => (a.when || '9').localeCompare(b.when || '9'));
  const keep = [];
  for (const r of g.readings) {
    const same = keep.find(k => k.when && r.when && k.when.slice(0, 16) === r.when.slice(0, 16) && key(k) === key(r));
    if (same) { same.src += ' = ' + r.src; if (same.label === 'top-level') same.label = r.label; folded++; } else keep.push(r);
  }
  g.readings = keep;
}
out.counts = { answerkeyDocs: akFiles.length, savedReviews: Object.keys(sv.games).length, games: Object.keys(out.games).length, readings: Object.values(out.games).reduce((n, g) => n + g.readings.length, 0), foldedRepeats: folded };
fs.writeFileSync(path.join(__dirname, 'readings.json'), JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out.counts));
