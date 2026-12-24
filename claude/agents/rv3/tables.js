#!/usr/bin/env node
// RV3 (job bench-blunder-drift-investigate): the tables behind claude/agents/RV3-blunder-drift-557.md.
//
//   node tables.js        reads readings.json and moves42.tsv beside this script, writes out/*.txt and out/pairs.tsv
//
// NO NAME AND NO chess.com NUMBER IS PRINTED: a game reads "game 7" (1 to 42 the saved reviews in the order of their chess.com
// numbers, as claude/agents/brilliant/br11/ids.js; 43 and up the others) and a player reads White or Black. The public repository
// keeps out/totals-*.txt only, the tables without their lines game by game; readings.json, moves42.tsv and the rest of out/ are
// lists of his games, so they are not in it (.gitignore) and are made again by the three scripts.
//
// readings.json is written by extract.js (every chess.com reading held of each game), moves42.tsv by moves42.js (the 42
// saved-review games move by move, chess.com's 10 Nov grade beside the app's Quick numbers). Runs in under a second;
// no engine, no browser, no tracker.
'use strict';
const fs = require('fs'), path = require('path');
const R = JSON.parse(fs.readFileSync(path.join(__dirname, 'readings.json'), 'utf8')), GR = R.grades;
const AB = { brilliant: 'Bri', great: 'Grt', best: 'Bst', excellent: 'Exc', good: 'God', book: 'Bok', inaccuracy: 'Inc', mistake: 'Mst', miss: 'Mis', blunder: 'Bln' };
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const G42 = Object.keys(R.games).filter(k => R.games[k].readings.some(r => /10 Nov/.test(r.label))).sort(), ORDER = G42.concat(Object.keys(R.games).filter(k => !G42.includes(k)).sort());
if (G42.length !== 42) throw new Error(G42.length + ' saved reviews in readings.json, not the 42 the numbers were given to');
const ID = n => ORDER[n - 1], anon = l => l.replace(/(?<![\d.])\d{9,12}(?!\d|\.\d)/g, m => ORDER.includes(m) ? 'game ' + (ORDER.indexOf(m) + 1) : m);
// \u0001 in a line: what follows is a list of games. The full file has it (without the mark), the kept totals- file does not
const put = (f, lines) => { fs.writeFileSync(path.join(OUT, f), lines.join('\n') + '\n'); console.log('wrote out/' + f + ' (' + lines.length + ' lines)'); };
const write = (f, lines) => { put(f, lines.map(l => anon(l.replace('\u0001', ''))));
  if (f === 'summary.txt' || f === 'moves.txt') put('totals-' + f, lines.filter(l => l[0] !== '\u0001').map(l => anon(l.split('\u0001')[0])).concat(['(totals only: the lines game by game are not kept in the public repository)'])); };
const pad = (s, n) => String(s).padEnd(n), lpad = (s, n) => String(s).padStart(n);
const day = w => w ? w.slice(0, 10) + ' ' + w.slice(11, 16) + 'Z' : 'no time';
const days = (a, b) => (new Date(b) - new Date(a)) / 864e5;
const vec = (r, s) => GR.map(g => r[s][g]);
const sum = a => a.reduce((n, x) => n + (x || 0), 0);
const games = Object.keys(R.games).sort().map(k => R.games[k]);
const who = (g, s) => s === 'w' ? 'White' : 'Black';

// ---------- A. every game with two or more readings: dates and the ten counts per side
{
  const L = ['Every game with two or more chess.com readings: the ten grade counts per side at each reading.',
    'Source: readings.json (extract.js). Columns are ' + GR.map(g => AB[g]).join(' ') + ' for White, then the same for Black;',
    'a * marks a count that differs from the previous complete reading of the same game. "partial" readings carry only some rows.',
    'acc = the review accuracy White/Black, rat = chess.com\'s game rating White/Black at that reading.', ''];
  let n = 0, nc = 0;
  for (const g of games) {
    if (g.readings.length < 2) continue; n++;
    const comp = g.readings.filter(r => r.complete); if (comp.length >= 2) nc++;
    L.push(g.gid + '  (he is ' + (g.kunalColour || '?') + ')' + (g.plies ? '  ' + g.plies + ' plies' : ''));
    let prev = null;
    for (const r of g.readings) {
      const cell = (s) => GR.map(x => { const v = r[s][x]; if (v == null) return '  .'; const ch = prev && r.complete && prev[s][x] !== v ? '*' : ' '; return lpad(v, 2) + ch; }).join('');
      L.push('  ' + pad(day(r.when), 18) + ' W ' + cell('w') + ' | B ' + cell('b') + ' | acc ' + pad(r.acc.map(v => v == null ? '.' : v).join('/'), 10) + ' rat ' + pad(r.rating.map(v => v == null ? '.' : v).join('/'), 10) + ' ' + (r.complete ? '' : 'partial; ') + r.label + (r.perMove ? ' [move by move]' : ''));
      if (r.complete) prev = r;
    }
    L.push('');
  }
  L.push('games with two or more readings: ' + n + '; with two or more complete readings (all twenty counts): ' + nc);
  write('games.txt', L);
}

// ---------- B. consecutive pairs of complete readings
const pairs = [];
for (const g of games) {
  const c = g.readings.filter(r => r.complete);
  for (let i = 1; i < c.length; i++) {
    const a = c[i - 1], b = c[i], dW = vec(b, 'w').map((v, k) => v - vec(a, 'w')[k]), dB = vec(b, 'b').map((v, k) => v - vec(a, 'b')[k]);
    pairs.push({ g, a, b, days: days(a.when, b.when), dW, dB, moved: dW.filter(Boolean).length + dB.filter(Boolean).length,
      accMoved: a.acc[0] !== b.acc[0] || a.acc[1] !== b.acc[1], sumOk: sum(vec(a, 'w')) === sum(vec(b, 'w')) && sum(vec(a, 'b')) === sum(vec(b, 'b')),
      with10Nov: /10 Nov/.test(a.label) || /10 Nov/.test(b.label) });
  }
}
{
  const L = [['gid', 'from', 'to', 'days', 'countsMoved(of 20)', 'accFrom', 'accTo', 'ratingFrom', 'ratingTo', 'blunderW', 'blunderB'].concat(GR.map(g => 'd' + AB[g] + 'W'), GR.map(g => 'd' + AB[g] + 'B')).join('\t')];
  for (const p of pairs) L.push([p.g.gid, day(p.a.when), day(p.b.when), p.days.toFixed(2), p.moved, p.a.acc.join('/'), p.b.acc.join('/'), p.a.rating.join('/'), p.b.rating.join('/'), p.a.w.blunder + '>' + p.b.w.blunder, p.a.b.blunder + '>' + p.b.b.blunder].concat(p.dW, p.dB).join('\t'));
  write('pairs.tsv', L);
}
const S = [];   // summary.txt
S.push('RV3 summary tables. Command: node tables.js (claude/agents/rv3). Inputs: readings.json, moves42.tsv.', '');
S.push('1. WHAT IS HELD');
S.push('   answer-key documents ' + R.counts.answerkeyDocs + '; saved reviews read move by move on 10 Nov ' + R.counts.savedReviews + '; games ' + R.counts.games + '; readings ' + R.counts.readings + ' (' + games.reduce((n, g) => n + g.readings.filter(r => r.complete).length, 0) + ' complete, i.e. all twenty counts).');
S.push('   games with two or more complete readings: ' + games.filter(g => g.readings.filter(r => r.complete).length >= 2).length + '; consecutive pairs of complete readings: ' + pairs.length + '.');
S.push('   games by number of complete readings: ' + [1, 2, 3, 4, 5, 6].map(k => k + ': ' + games.filter(g => g.readings.filter(r => r.complete).length === k).length).join(', ') + '.');
S.push('   the counts add up to the same number of moves per side at both ends of every pair: ' + pairs.filter(p => p.sumOk).length + ' of ' + pairs.length + ' pairs.');
{ const dist = (a, b, s, t) => GR.reduce((k, q) => k + Math.abs(a[s][q] - b[t][q]), 0); S.push('   pairs where swapping White and Black in one reading would bring the two readings closer (the mark of a column mix-up): ' + pairs.filter(p => dist(p.a, p.b, 'w', 'b') + dist(p.a, p.b, 'b', 'w') < dist(p.a, p.b, 'w', 'w') + dist(p.a, p.b, 'b', 'b')).length + ' of ' + pairs.length + '.'); }
S.push('   games with a move-by-move reading: ' + games.filter(g => g.readings.some(r => r.perMove)).length + '; with two move-by-move readings: ' + games.filter(g => g.readings.filter(r => r.perMove).length >= 2).map(g => g.gid).join(', ') + '.');
{ const mon = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], by = {};
  for (const g of games) for (const r of g.readings) if (r.complete) { const d = new Date(new Date(r.when) - 5 * 36e5), k = d.toISOString().slice(0, 10); (by[k] = by[k] || { n: 0, pm: 0, label: d.getUTCDate() + ' ' + mon[d.getUTCMonth() + 1] }).n++; if (r.perMove) by[k].pm++; }
  S.push('   complete readings by New York day: ' + Object.keys(by).sort().map(k => by[k].label + ' ' + by[k].n + (by[k].pm ? ' (' + by[k].pm + ' move by move)' : '')).join(', ') + '.'); }
S.push('');
S.push('2. HOW OFTEN A RE-READ DIFFERS, BY THE GAP BETWEEN THE TWO READINGS (consecutive complete readings of one game)');
S.push('   gap               pairs  identical(20 counts)  moved  accuracy moved  blunder moved (pairs)');
const buckets = [['same day (under 1 day)', p => p.days < 1], ['4 to 8 days', p => p.days >= 1 && p.days <= 8.5], ['9 to 21 days', p => p.days > 8.5 && p.days <= 21.5], ['22 to 60 days', p => p.days > 21.5]];
for (const [name, f] of buckets) { const s = pairs.filter(f); S.push('   ' + pad(name, 22) + lpad(s.length, 3) + lpad(s.filter(p => !p.moved).length, 12) + lpad(s.filter(p => p.moved).length, 16) + lpad(s.filter(p => p.accMoved).length, 12) + lpad(s.filter(p => p.dW[9] || p.dB[9]).length, 16)); }
S.push('   all' + ' '.repeat(19) + lpad(pairs.length, 3) + lpad(pairs.filter(p => !p.moved).length, 12) + lpad(pairs.filter(p => p.moved).length, 16) + lpad(pairs.filter(p => p.accMoved).length, 12) + lpad(pairs.filter(p => p.dW[9] || p.dB[9]).length, 16));
{ const idAcc = pairs.filter(p => !p.moved && p.accMoved); S.push('   pairs with all twenty counts identical but a different accuracy: ' + idAcc.length + (idAcc.length ? ' (' + idAcc.map(p => p.g.gid + ' ' + day(p.a.when).slice(0, 10) + '>' + day(p.b.when).slice(0, 10) + ' ' + p.a.acc.join('/') + '>' + p.b.acc.join('/')).join('; ') + ')' : '')); }
{ const s = pairs.filter(p => p.with10Nov); S.push('   pairs with the 10 Nov move-by-move reading at one end: ' + s.length + ', identical on all twenty counts: ' + s.filter(p => !p.moved).length + ' (so that reader and the weekly harvester agree when chess.com has not re-graded).'); }
S.push('');

// ---------- C. which grade moves, over the pairs that moved at all
const mp = pairs.filter(p => p.moved);
S.push('3. WHICH GRADE MOVES WHEN A REVIEW HAS BEEN RE-GRADED (the ' + mp.length + ' pairs that moved; each pair gives two sides = ' + mp.length * 2 + ' side-readings)');
S.push('   grade        sides where the count changed   total |change|   mean count   changed moves per 100 of that grade');
GR.forEach((g, k) => {
  let ch = 0, ab = 0, tot = 0;
  for (const p of mp) for (const s of ['w', 'b']) { const d = (s === 'w' ? p.dW : p.dB)[k]; if (d) ch++; ab += Math.abs(d); tot += (p.a[s][g] + p.b[s][g]) / 2; }
  S.push('   ' + pad(g, 12) + lpad(ch + ' of ' + mp.length * 2, 16) + lpad((100 * ch / (mp.length * 2)).toFixed(0) + '%', 6) + lpad(ab, 17) + lpad((tot / (mp.length * 2)).toFixed(2), 13) + lpad((100 * ab / tot).toFixed(0), 14));
});
S.push('   (a count that changes by 1 means at least one move left or joined that grade; moves that swap in and out cancel, so these are floors.)');
{ const m = mp.map(p => p.moved).sort((a, b) => a - b); S.push('   rows moved per re-graded pair (of 20): median ' + m[m.length >> 1] + ', fewest ' + m[0] + ', most ' + m[m.length - 1] + '. Pairs where a Blunder count moved and nothing else did: ' + pairs.filter(p => (p.dW[9] || p.dB[9]) && p.moved === [p.dW[9], p.dB[9]].filter(Boolean).length).length + '; where a Blunder count moved and the accuracy did not: ' + pairs.filter(p => (p.dW[9] || p.dB[9]) && !p.accMoved).length + '.'); }
S.push('');

// ---------- D. every blunder change
const bl = [];
for (const p of pairs) for (const s of ['w', 'b']) { const d = s === 'w' ? p.dW : p.dB; if (d[9]) bl.push({ p, s, d }); }
S.push('4. THE BLUNDER COUNT: HOW FAR IT MOVES BETWEEN TWO chess.com READINGS OF ONE GAME');
{
  const sides = []; for (const p of mp) for (const s of ['w', 'b']) sides.push(Math.abs((s === 'w' ? p.dW : p.dB)[9]));
  const dist = k => sides.filter(v => v === k).length;
  S.push('   per side, over the ' + mp.length + ' re-graded pairs (' + sides.length + ' sides): unchanged ' + dist(0) + ', by 1 ' + dist(1) + ', by 2 ' + dist(2) + ', by 3 ' + dist(3) + ', by 4 or more ' + sides.filter(v => v >= 4).length + '.');
  const gm = mp.map(p => Math.abs(p.dW[9]) + Math.abs(p.dB[9]));
  S.push('   per game (both sides added): unchanged ' + gm.filter(v => v === 0).length + ', 1 ' + gm.filter(v => v === 1).length + ', 2 ' + gm.filter(v => v === 2).length + ', 3 ' + gm.filter(v => v === 3).length + ', 4 or more ' + gm.filter(v => v >= 4).length + ' of ' + gm.length + '.');
  const up = bl.filter(x => x.d[9] > 0).length, dn = bl.filter(x => x.d[9] < 0).length;
  S.push('   direction: ' + up + ' side-readings gained Blunders, ' + dn + ' lost them.');
  // spread over all readings of one game
  const sp = []; for (const g of games) { const c = g.readings.filter(r => r.complete); if (c.length < 2) continue; for (const s of ['w', 'b']) { const v = c.map(r => r[s].blunder); sp.push({ g, s, lo: Math.min(...v), hi: Math.max(...v), v }); } }
  S.push('   over ALL readings of a game (lowest to highest Blunder count seen for one side, ' + sp.length + ' sides of ' + sp.length / 2 + ' games): same every time ' + sp.filter(x => x.hi === x.lo).length + ', spread of 1 ' + sp.filter(x => x.hi - x.lo === 1).length + ', of 2 ' + sp.filter(x => x.hi - x.lo === 2).length + ', of 3 or more ' + sp.filter(x => x.hi - x.lo >= 3).length + '.');
  S.push('\u0001   the widest: ' + sp.filter(x => x.hi - x.lo >= 2).map(x => x.g.gid + ' ' + who(x.g, x.s) + ' ' + x.v.join('>')).join('; '));
}
S.push('');
S.push('5. EVERY CHANGE OF A BLUNDER COUNT, WITH WHAT ELSE CHANGED ON THAT SIDE IN THE SAME RE-GRADE (' + bl.length + ' side-readings)');
S.push('   game          side (player)            from              to                days  Blunder   the other nine rows that moved');
for (const x of bl) {
  const others = GR.map((g, k) => k < 9 && x.d[k] ? AB[g] + (x.d[k] > 0 ? '+' : '') + x.d[k] : null).filter(Boolean).join(' ');
  S.push('\u0001   ' + pad(x.p.g.gid, 13) + pad((x.s === 'w' ? 'W ' : 'B ') + who(x.p.g, x.s), 24) + ' ' + pad(day(x.p.a.when), 18) + pad(day(x.p.b.when), 18) + lpad(x.p.days.toFixed(1), 5) + '  ' + pad(x.p.a[x.s].blunder + ' > ' + x.p.b[x.s].blunder, 9) + ' ' + others);
}
{
  const avg = (sel) => GR.map((g, k) => (sel.reduce((n, x) => n + x.d[k], 0) / (sel.length || 1)));
  const dn = bl.filter(x => x.d[9] < 0), up = bl.filter(x => x.d[9] > 0);
  const fmt = a => GR.map((g, k) => AB[g] + ' ' + (a[k] >= 0 ? '+' : '') + a[k].toFixed(2)).join('  ');
  S.push('   mean change of each row where Blunder FELL (' + dn.length + ' sides): ' + fmt(avg(dn)));
  S.push('   mean change of each row where Blunder ROSE (' + up.length + ' sides): ' + fmt(avg(up)));
  // sign agreement: does Mistake / Miss / Inaccuracy move opposite to Blunder?
  for (const k of [7, 8, 6, 4, 3, 2]) { const opp = bl.filter(x => Math.sign(x.d[k]) === -Math.sign(x.d[9])).length, same = bl.filter(x => Math.sign(x.d[k]) === Math.sign(x.d[9])).length; S.push('   ' + pad(GR[k], 11) + ' moved the opposite way to Blunder on ' + opp + ', the same way on ' + same + ', did not move on ' + (bl.length - opp - same) + ' of ' + bl.length + '.'); }
  const clean = bl.filter(x => x.d.filter(Boolean).length === 2), by = {};
  for (const x of clean) { const k = x.d.findIndex((v, i) => v && i !== 9); by[GR[k]] = (by[GR[k]] || 0) + 1; }
  S.push('   clean swaps (only Blunder and one other row moved on that side, by the same amount): ' + clean.length + ' of ' + bl.length + ': ' + Object.keys(by).map(k => k + ' ' + by[k]).join(', ') + '.');
}
S.push('');


// ---------- G. the calendar of re-grades, the Brilliant row, accuracy, and the app against chess.com on Blunder
{
  S.push('6. RE-GRADES BY CALENDAR INTERVAL (pairs grouped by the dates of their two readings)');
  S.push('   from        to          pairs  identical  moved   games');
  const by = {};
  for (const p of pairs) { const k = day(p.a.when).slice(0, 10) + '  ' + day(p.b.when).slice(0, 10); (by[k] = by[k] || []).push(p); }
  for (const k of Object.keys(by).sort()) { const s = by[k]; S.push('   ' + k + lpad(s.length, 6) + lpad(s.filter(p => !p.moved && !p.accMoved).length, 10) + lpad(s.filter(p => p.moved || p.accMoved).length, 8) + '\u0001   ' + (s.length <= 4 ? s.map(p => p.g.gid).join(' ') : '')); }
  S.push('   (the two same-day pairs are one game, ' + ID(18) + ', on 18 Sep: 22:24Z to 23:00Z identical, 23:00Z to 01:05Z moved.)');
  S.push('');
  const acc = []; for (const p of mp) for (const k of [0, 1]) acc.push(Math.abs(p.b.acc[k] - p.a.acc[k]));
  acc.sort((a, b) => a - b);
  S.push('7. ACCURACY OVER THE ' + mp.length + ' RE-GRADED PAIRS (' + acc.length + ' sides): moved on ' + acc.filter(v => v > 0).length + '; median move ' + acc[acc.length >> 1].toFixed(1) + ' points, 90th percentile ' + acc[Math.floor(acc.length * 0.9)].toFixed(1) + ', largest ' + acc[acc.length - 1].toFixed(1) + '.');
  { // does the Blunder count follow the accuracy?
    let opp = 0, same = 0; for (const x of bl) { const k = x.s === 'w' ? 0 : 1, da = x.p.b.acc[k] - x.p.a.acc[k]; if (Math.sign(da) === -Math.sign(x.d[9])) opp++; else if (Math.sign(da) === Math.sign(x.d[9])) same++; }
    S.push('   where a side\'s Blunder count changed (' + bl.length + '), that side\'s accuracy moved the opposite way on ' + opp + ' and the same way on ' + same + '.');
  }
  S.push('');
  S.push('8. THE BRILLIANT ROW (the flags call it stable): changed on these sides');
  for (const p of pairs) for (const s of ['w', 'b']) { const d = (s === 'w' ? p.dW : p.dB)[0]; if (d) S.push('\u0001   ' + p.g.gid + ' ' + (s === 'w' ? 'W ' : 'B ') + pad(who(p.g, s), 18) + day(p.a.when).slice(0, 10) + ' > ' + day(p.b.when).slice(0, 10) + '  ' + p.a[s].brilliant + ' > ' + p.b[s].brilliant); }
  S.push('');
}
// ---------- E. the move-by-move evidence
const ML = fs.readFileSync(path.join(__dirname, 'moves42.tsv'), 'utf8').trim().split('\n'), MH = ML[0].split('\t');
const M = ML.slice(1).map(l => { const c = l.split('\t'), o = {}; MH.forEach((h, i) => o[h] = c[i]); ['ply', 'move', 'bestCp', 'playedCp', 'winBefore', 'winAfter', 'drop', 'prevDrop'].forEach(k => o[k] = o[k] === '' ? null : +o[k]); return o; });
const byG = {}; for (const r of M) (byG[r.gid] = byG[r.gid] || [])[r.ply] = r;
const NAME = { '!': 'Brilliant', G: 'Great', B: 'Best', e: 'Excellent', g: 'Good', k: 'Book', i: 'Inaccuracy', m: 'Mistake', x: 'Miss', b: 'Blunder', f: 'Forced' };
const mv = r => r.move + (r.side === 'w' ? '.' : '...') + r.san;
const E = [];
E.push('RV3 move-by-move evidence. Command: node tables.js. chess.com grades: readings.json; the app\'s numbers: moves42.tsv (Quick, depth 16, the app\'s own cadence).', '');
{ // E0 summary panel against the per-move grades, 10 Nov and 4 Nov
  let bad = 0, n = 0; const LET = { brilliant: '!', great: 'G', best: 'B', excellent: 'e', good: 'g', book: 'k', inaccuracy: 'i', mistake: 'm', miss: 'x', blunder: 'b' };
  for (const g of games) for (const r of g.readings) if (r.perMove) { n++; for (const s of ['w', 'b']) for (const x of GR) { const c = [...r.perMove].filter((ch, i) => ch === LET[x] && (i % 2 === 0) === (s === 'w')).length; if (c !== r[s][x]) bad++; } }
  const forced = games.reduce((k, g) => k + g.readings.filter(r => /10 Nov/.test(r.label)).reduce((q, r) => q + [...r.perMove].filter(ch => ch === 'f').length, 0), 0);
  E.push('E0. THE SUMMARY PANEL AGAINST THE MOVE-BY-MOVE GRADES OF THE SAME READING: ' + n + ' move-by-move readings, ' + n * 20 + ' counts compared, ' + bad + ' differ.');
  E.push('    Forced moves (' + forced + ' in the 42 games on 10 Nov) carry their own grade and are in none of the ten rows, which is why a panel can add up to fewer moves than the game has.', '');
}
{ // E1 the one game with two move-by-move readings
  const g = R.games[ID(30)], a = g.readings.find(r => /4 Nov/.test(r.label)), b = g.readings.find(r => /10 Nov/.test(r.label));
  E.push('E1. THE ONE GAME READ MOVE BY MOVE TWICE: ' + g.gid + ', 4 Nov (' + day(a.when) + ') against 10 Nov (' + day(b.when) + '), six days apart.');
  E.push('    panel 4 Nov:  ' + GR.map(x => AB[x] + ' ' + a.w[x] + '/' + a.b[x]).join('  ') + '  acc ' + a.acc.join('/'));
  E.push('    panel 10 Nov: ' + GR.map(x => AB[x] + ' ' + b.w[x] + '/' + b.b[x]).join('  ') + '  acc ' + b.acc.join('/'));
  let diff = 0; const n = Math.min(a.perMove.length, b.perMove.length);
  E.push('    plies ' + a.perMove.length + ' and ' + b.perMove.length + '. Moves whose grade differs:');
  for (let i = 0; i < n; i++) if (a.perMove[i] !== b.perMove[i]) { diff++; const r = byG[g.gid][i]; E.push('\u0001      ' + pad(mv(r), 12) + pad(NAME[a.perMove[i]], 11) + '> ' + pad(NAME[b.perMove[i]], 11) + ' chess.com eval after it on 4 Nov ' + pad(a.perMoveEval[i], 6) + ' | app: drop ' + r.drop + ' (win ' + r.winBefore + ' > ' + r.winAfter + ')'); }
  E.push('    ' + diff + ' of ' + n + ' moves changed grade. The Blunders (' + [...a.perMove].map((ch, i) => ch === 'b' ? mv(byG[g.gid][i]) : null).filter(Boolean).join(', ') + ' on 4 Nov; ' + [...b.perMove].map((ch, i) => ch === 'b' ? mv(byG[g.gid][i]) : null).filter(Boolean).join(', ') + ' on 10 Nov) ' + ([...a.perMove].map((ch, i) => ch === 'b' ? i : '').join() === [...b.perMove].map((ch, i) => ch === 'b' ? i : '').join() ? 'are the same moves.' : 'are NOT the same moves.'));
  const t = g.readings.filter(r => r.complete).map(r => day(r.when).slice(0, 10) + ' ' + r.w.blunder + '/' + r.b.blunder).join(', ');
  E.push('    Blunder count over this game\'s complete readings: ' + t + '.', '');
}
{ // E2 the Sept recording of game 20
  const gid = ID(20), calls = [['d4', 'book', '+0.28'], ['Bf5', 'excellent', '+0.73'], ['Nb3', 'good', '+1.49'], ['g3', 'miss', '-0.81'], ['e4', 'miss', '-1.04'], ['Bc7', 'good', '-0.85'], ['f4', 'inaccuracy', '-0.12'], ['Qd1', 'inaccuracy', '0.00'], ['Rxf2+', 'blunder', '0.00'], ['Kxg4', 'best', '+5.57'], ['c3', 'good', '+0.56'], ['c4', 'best', '+1.06']];
  E.push('E2. ' + gid + ': the twelve move cards seen in his screen recording of 22 Sep (answerkey field perMoveGradesSeenInTheRecording; side and ply were not recorded) against the 10 Nov grade of the same move.');
  let same = 0, diff = 0, amb = 0;
  for (const [san, grade, ev] of calls) {
    const hits = byG[gid].filter(r => r.san === san);
    if (hits.length !== 1) { amb++; E.push('\u0001      ' + pad(san, 12) + pad(grade, 11) + ' 22 Sep (eval ' + pad(ev, 6) + ') | ' + (hits.length ? hits.length + ' moves of that name in the game: ' + hits.map(r => mv(r) + ' ' + NAME[r.chesscom]).join(', ') : 'not a move played in this game (a card for a suggested move, or misread from the recording)')); continue; }
    const r = hits[0], now = NAME[r.chesscom].toLowerCase(); if (now === grade) same++; else diff++;
    E.push('\u0001      ' + pad(mv(r), 12) + pad(grade, 11) + ' 22 Sep (eval ' + pad(ev, 6) + ') | 10 Nov ' + pad(now, 11) + (now === grade ? '' : ' CHANGED') + ' | app: drop ' + r.drop + ' (win ' + r.winBefore + ' > ' + r.winAfter + ')');
  }
  E.push('    matched to one move: ' + (same + diff) + ' (same grade ' + same + ', changed ' + diff + '); not matched to one move: ' + amb + '.', '');
}
{ // E3 Brilliants on record
  E.push('E3. BRILLIANTS ON RECORD BEFORE 10 NOV, against the 10 Nov grade of the same move:');
  const named = [[ID(21), 43, '22...Qxc3', 'his screenshot 22 Sep (answerkey field theBrilliant)'], [ID(22), 48, '25.Bxg6', 'his recording 23 Sep (answerkey field theBrilliant)'], [ID(13), 32, '17.Bxh7+', 'on record as a chess.com Brilliant (saved-reviews doc, field caveats; panel Brilliant 1/0 on 18 and 27 Sep)'], [ID(30), 34, '18.Rxe4', 'move by move 4 Nov'], [ID(30), 59, '30...Qf1+', 'move by move 4 Nov'], [ID(34), 13, '7...Nf6', 'his word, about 21 Oct (answerkey field namedPly; not verified on the page)']];
  for (const [gid, ply, label, src] of named) { const r = byG[gid] && byG[gid][ply]; E.push('\u0001      ' + pad(gid, 13) + pad(label, 11) + (r ? pad(mv(r) === label ? '' : '(row is ' + mv(r) + ') ', 0) + '10 Nov: ' + pad(NAME[r.chesscom], 10) : 'not in the 42      ') + ' | ' + src); }
  const g = R.games[ID(13)]; E.push('    ' + g.gid + ' Brilliant row over its readings: ' + g.readings.filter(r => r.complete).map(r => day(r.when).slice(0, 10) + ' ' + r.w.brilliant + '/' + r.b.brilliant).join(', ') + '.');
  let bm = 0, bt = 0; for (const p of mp) for (const s of ['w', 'b']) { bt++; if ((s === 'w' ? p.dW : p.dB)[0]) bm++; }
  E.push('    Brilliant row over all re-graded pairs: changed on ' + bm + ' of ' + bt + ' sides.', '');
}
{ // E4 what a chess.com Blunder looks like in the app's numbers, 10 Nov
  const B = [0, 5, 10, 15, 20, 25, 30, 40, 60, 101];
  const hist = sel => B.slice(0, -1).map((lo, i) => sel.filter(r => r.drop >= lo && r.drop < B[i + 1]).length);
  E.push('E4. chess.com\'s 10 NOV GRADES AGAINST THE APP\'S OWN WIN-CHANCE DROP FOR THE SAME MOVE (42 games, ' + M.length + ' moves; drop in points of winning chance, the app\'s Quick numbers)');
  E.push('    grade        moves  ' + B.slice(0, -1).map((lo, i) => lpad(lo + '-' + (B[i + 1] === 101 ? '100' : B[i + 1]), 7)).join('') + '   median drop   win chance after (median)');
  const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
  for (const c of ['b', 'm', 'x', 'i', 'g', 'e', 'B']) { const s = M.filter(r => r.chesscom === c); E.push('    ' + pad(NAME[c], 12) + lpad(s.length, 5) + '  ' + hist(s).map(n => lpad(n, 7)).join('') + lpad(med(s.map(r => r.drop)), 12) + lpad(med(s.map(r => r.winAfter)), 18)); }
  const b = M.filter(r => r.chesscom === 'b'), m = M.filter(r => r.chesscom === 'm'), x = M.filter(r => r.chesscom === 'x');
  E.push('    Blunders with a drop under 20: ' + b.filter(r => r.drop < 20).length + ' of ' + b.length + '\u0001 (' + b.filter(r => r.drop < 20).map(r => r.gid + ' ' + mv(r) + ' ' + r.drop + (r.playedCp <= -90000 ? ' walks into mate' : '')).join('; ') + ').');
  E.push('    Mistakes with a drop of 20 or more: ' + m.filter(r => r.drop >= 20).length + ' of ' + m.length + '; Misses with a drop of 20 or more: ' + x.filter(r => r.drop >= 20).length + ' of ' + x.length + '.');
  const near = (lo, hi) => M.filter(r => 'bmx'.includes(r.chesscom) && r.drop >= lo && r.drop < hi);
  E.push('    moves graded Blunder, Mistake or Miss whose drop sits between 15 and 25: ' + near(15, 25).length + ' (' + ['b', 'm', 'x'].map(c => NAME[c] + ' ' + near(15, 25).filter(r => r.chesscom === c).length).join(', ') + ') over 84 sides = ' + (near(15, 25).length / 84).toFixed(1) + ' a side.');
  // what separates Blunder from Mistake/Miss at the same drop
  const big = M.filter(r => 'bmx'.includes(r.chesscom) && r.drop >= 20);
  const row = (name, f) => E.push('      ' + pad(name, 46) + ['b', 'm', 'x'].map(c => pad(NAME[c] + ' ' + big.filter(r => r.chesscom === c && f(r)).length, 12)).join(''));
  E.push('    the ' + big.length + ' moves with a drop of 20 or more, by where the mover stood before and after:');
  row('all', () => true);
  row('after the move the mover is under 30', r => r.winAfter < 30);
  row('after the move the mover is 30 or more', r => r.winAfter >= 30);
  row('the opponent\'s move just before was m, x or b', r => 'mxb'.includes(r.prevChesscom));
  row('the opponent\'s move just before was not', r => !'mxb'.includes(r.prevChesscom));
  row('before the move the mover was 70 or more', r => r.winBefore >= 70);
  const xs = M.filter(r => r.chesscom === 'x');
  E.push('    Miss: the opponent\'s move just before was graded Mistake, Miss or Blunder on ' + xs.filter(r => 'mxb'.includes(r.prevChesscom)).length + ' of ' + xs.length + '; for Blunder ' + b.filter(r => 'mxb'.includes(r.prevChesscom)).length + ' of ' + b.length + ', for Mistake ' + m.filter(r => 'mxb'.includes(r.prevChesscom)).length + ' of ' + m.length + '.', '');
}
{ // E5 the 10 Nov error moves of each side whose Blunder count differs at another reading
  E.push('E5. WHERE THE BLUNDER COUNT DIFFERS BETWEEN 10 NOV AND ANOTHER READING OF THE SAME GAME: that side\'s Blunders, Mistakes and Misses on 10 Nov with the app\'s drop, largest first.');
  E.push('    (chess.com showed which moves only on 10 Nov, so this lists the candidates; it cannot say which of them changed.)');
  for (const g of games) {
    const t = g.readings.find(r => /10 Nov/.test(r.label)); if (!t) continue;
    for (const s of ['w', 'b']) {
      const others = g.readings.filter(r => r.complete && r !== t && r[s].blunder !== t[s].blunder); if (!others.length) continue;
      const mine = byG[g.gid].filter(r => r.side === s && 'bmx'.includes(r.chesscom)).sort((p, q) => q.drop - p.drop);
      E.push('\u0001    ' + g.gid + ' ' + (s === 'w' ? 'W ' : 'B ') + who(g, s) + ': Blunder ' + g.readings.filter(r => r.complete).map(r => (r === t ? '[' : '') + day(r.when).slice(5, 10) + ' ' + r[s].blunder + (r === t ? ']' : '')).join(', '));
      E.push('\u0001       ' + mine.map(r => mv(r) + ' ' + NAME[r.chesscom] + ' ' + r.drop + (r.playedCp <= -90000 ? ' (mate)' : '')).join('; '));
    }
  }
  E.push('');
}

{ // E6 chess.com's own evaluation against the app's, same positions, one reading
  const g = R.games[ID(30)], a = g.readings.find(r => /4 Nov/.test(r.label)), d = [];
  for (let i = 0; i < a.perMove.length; i++) { const r = byG[g.gid][i], t = a.perMoveEval[i]; if (!/^[+-]?\d+\.\d+$/.test(t)) continue; const cc = +t, ours = (r.side === 'w' ? r.playedCp : -r.playedCp) / 100; if (Math.abs(ours) > 50) continue; d.push({ r, cc, ours, diff: Math.abs(cc - ours) }); }
  const sm = d.filter(x => Math.abs(x.cc) <= 2), s = d.map(x => x.diff).sort((p, q) => p - q), s2 = sm.map(x => x.diff).sort((p, q) => p - q);
  E.push('E6. chess.com\'S EVALUATION AFTER EACH MOVE (4 Nov, ' + g.gid + ') AGAINST THE APP\'S FOR THE SAME POSITION: ' + d.length + ' positions with a pawn score on both;');
  E.push('    median difference ' + s[s.length >> 1].toFixed(2) + ' pawns over all, ' + s2[s2.length >> 1].toFixed(2) + ' over the ' + sm.length + ' where chess.com reads within 2 pawns of level; largest ' + s[s.length - 1].toFixed(2) + ' (' + mv(d.sort((p, q) => q.diff - p.diff)[0].r) + ').');
  E.push('    So chess.com\'s review engine and the app\'s Quick search read these positions about a tenth of a pawn apart: the differences in grade below are about where the lines sit, not about a different engine picture.', '');
}
{ // E7 the app against chess.com on Blunder, move by move, 10 Nov
  const A = M.filter(r => r.app === 'Blunder'), C = M.filter(r => r.chesscom === 'b'), both = M.filter(r => r.app === 'Blunder' && r.chesscom === 'b');
  const cnt = (sel, f) => { const o = {}; for (const r of sel) { const k = f(r); o[k] = (o[k] || 0) + 1; } return Object.keys(o).sort((p, q) => o[q] - o[p]).map(k => k + ' ' + o[k]).join(', '); };
  E.push('E7. THE APP AGAINST chess.com ON BLUNDER, MOVE BY MOVE (10 Nov grades; the app at Quick on its own numbers): chess.com ' + C.length + ', the app ' + A.length + ', the same move ' + both.length + '.');
  E.push('    chess.com Blunders the app calls something else (' + (C.length - both.length) + '): ' + cnt(C.filter(r => r.app !== 'Blunder'), r => r.app) + '.');
  E.push('    the app\'s Blunders chess.com calls something else (' + (A.length - both.length) + '): ' + cnt(A.filter(r => r.chesscom !== 'b'), r => NAME[r.chesscom]) + '.');
  const oneStep = M.filter(r => (r.app === 'Blunder') !== (r.chesscom === 'b') && (r.app === 'Blunder' ? 'mx'.includes(r.chesscom) : ['Mistake', 'Miss'].includes(r.app)));
  E.push('    of those ' + (C.length + A.length - 2 * both.length) + ' disagreements, ' + oneStep.length + ' are Blunder against Mistake or Miss, the same exchange chess.com makes with itself between readings.');
  // per side: |app blunders - chess.com blunders|
  const sides = {}; for (const r of M) { const k = r.gid + r.side; sides[k] = sides[k] || { a: 0, c: 0 }; if (r.app === 'Blunder') sides[k].a++; if (r.chesscom === 'b') sides[k].c++; }
  const dd = Object.values(sides).map(x => Math.abs(x.a - x.c));
  E.push('    per side, the app\'s Blunder count against chess.com\'s 10 Nov count (' + dd.length + ' sides): equal ' + dd.filter(v => v === 0).length + ', off by 1 ' + dd.filter(v => v === 1).length + ', by 2 ' + dd.filter(v => v === 2).length + ', by 3 or more ' + dd.filter(v => v >= 3).length + '.', '');
}

{ // E8 the cleanest view of chess.com's lines: moves that walk into a forced mate, where the value after the move is exactly zero
  const walk = M.filter(r => r.playedCp <= -90000 && r.bestCp > -90000);
  E.push('E8. MOVES THAT WALK INTO A FORCED MATE (the best move did not): ' + walk.length + ' in the 42 games. After such a move the mover has nothing, so the loss is simply what the mover had before;');
  E.push('    chess.com\'s 10 Nov grade against the mover\'s winning chance before the move (the app\'s numbers) and the same in pawns:');
  for (const c of ['i', 'm', 'b']) { const s = walk.filter(r => r.chesscom === c).sort((p, q) => p.winBefore - q.winBefore); E.push('      ' + pad(NAME[c], 11) + lpad(s.length, 3) + '  win chance before: ' + s.map(r => r.winBefore).join(' ') ); }
  const others = walk.filter(r => !'imb'.includes(r.chesscom)); E.push('      other grades ' + others.length + '\u0001: ' + others.map(r => NAME[r.chesscom] + ' ' + r.winBefore + ' (' + r.gid + ' ' + mv(r) + ')').join('; '));
  const bMin = walk.filter(r => r.chesscom === 'b').sort((p, q) => p.winBefore - q.winBefore)[0], mS = walk.filter(r => r.chesscom === 'm').sort((p, q) => q.winBefore - p.winBefore), iMax = walk.filter(r => r.chesscom === 'i').sort((p, q) => q.winBefore - p.winBefore)[0];
  const mLow = mS.filter(r => r.winBefore > iMax.winBefore).slice(-1)[0];
  E.push('    Blunder starts between ' + mS[0].winBefore + ' and ' + bMin.winBefore + ' (pawns: ' + (mS[0].bestCp / 100).toFixed(2) + ' and ' + (bMin.bestCp / 100).toFixed(2) + '); Mistake starts between ' + iMax.winBefore + ' and ' + mLow.winBefore + ' (pawns: ' + (iMax.bestCp / 100).toFixed(2) + ' and ' + (mLow.bestCp / 100).toFixed(2) + '). Mistakes below that second line: ' + mS.filter(r => r.winBefore <= iMax.winBefore).length + '.');
  const app = c => walk.filter(r => r.chesscom === c).reduce((o, r) => { o[r.app] = (o[r.app] || 0) + 1; return o; }, {});
  E.push('    the app\'s grade for the same moves (chess.jsx mateLadder: Blunder from 7.00 pawns down or better, Mistake to 9.99 down, Inaccuracy below): where chess.com says Blunder ' + JSON.stringify(app('b')) + ', Mistake ' + JSON.stringify(app('m')) + ', Inaccuracy ' + JSON.stringify(app('i')) + '.');
  { const tw = walk.filter(r => r.chesscom === 'm' && r.app === 'Blunder'), cps = tw.map(r => r.bestCp).sort((p, q) => p - q); E.push('    the ' + tw.length + ' that chess.com calls Mistake and the app Blunder were played from ' + (cps[0] / 100).toFixed(2) + ' to ' + (cps[cps.length - 1] / 100).toFixed(2) + ' pawns.'); }
  // one curve for all moves: expected points 1/(1+exp(-k cp)), Blunder at a loss of 0.20
  const ep = (cp, k) => 1 / (1 + Math.exp(-k * cp)), bmS = M.filter(r => 'bm'.includes(r.chesscom));
  const mis = (k, T) => bmS.filter(r => (r.chesscom === 'b') !== (Math.max(0, ep(r.bestCp, k) - ep(r.playedCp, k)) >= T)).length;
  E.push('    One curve for every move: with winning chance = 1/(1+exp(-k x centipawns)) and Blunder at a loss of 0.20 (the cut on the chess.com help page, quoted from memory), the ' + bmS.length + ' moves chess.com graded Blunder or Mistake are split wrongly on');
  E.push('      ' + [0.0024, 0.0026, 0.0028, 0.0030, 0.0032, 0.00368208].map(k => 'k ' + k + ': ' + mis(k, 0.20)).join('; ') + ' (0.00368208 is the app\'s own curve; on it a line at 25 points, the app\'s, misses ' + mis(0.00368208, 0.25) + ').');
  E.push('');
}

{ // E9 do the sides whose Blunder count moves look different on the board?
  const rows = [];
  for (const g of games) { const c = g.readings.filter(r => r.complete); if (c.length < 2 || !byG[g.gid]) continue;
    for (const sd of ['w', 'b']) { const v = c.map(r => r[sd].blunder), mine = byG[g.gid].filter(r => r.side === sd);
      rows.push({ g, sd, v, readings: c.length, spread: Math.max(...v) - Math.min(...v), n: mine.length, lost: mine.filter(r => r.bestCp <= -350 && r.bestCp >= -600).length, near: mine.filter(r => 'bmx'.includes(r.chesscom) && r.drop >= 15 && r.drop < 25).length, mate: mine.filter(r => r.playedCp <= -90000 || r.bestCp <= -90000).length }); } }
  const mean = (sel, k) => (sel.reduce((n, r) => n + r[k], 0) / (sel.length || 1)).toFixed(1);
  E.push('E9. THE SIDES WHOSE BLUNDER COUNT MOVED AGAINST THOSE WHERE IT NEVER DID (' + rows.length + ' sides of the ' + rows.length / 2 + ' games that have both two complete readings and the 10 Nov moves):');
  E.push('    Blunder count over its readings   sides  readings  moves  made from 3.5 to 6 pawns down  errors with a drop of 15 to 25  moves with a forced mate in the score');
  for (const [name, f] of [['same every time', r => r.spread === 0], ['moved by 1', r => r.spread === 1], ['moved by 2 or more', r => r.spread >= 2]]) { const sel = rows.filter(f); E.push('    ' + pad(name, 34) + lpad(sel.length, 5) + lpad(mean(sel, 'readings'), 9) + lpad(mean(sel, 'n'), 8) + lpad(mean(sel, 'lost'), 18) + lpad(mean(sel, 'near'), 30) + lpad(mean(sel, 'mate'), 32)); }
  E.push('\u0001    the sides that moved by 2 or more: ' + rows.filter(r => r.spread >= 2).map(r => r.g.gid + ' ' + who(r.g, r.sd) + ' ' + r.v.join('>') + ' (' + r.lost + ' moves from 3.5 to 6 down, ' + r.near + ' near the line, ' + r.mate + ' with mate in the score)').join('; ') + '.');
  E.push('    (averages per side; games read more often have more chances to show a change, so read this as a lean, not a proof.)', '');
}
write('moves.txt', E);

// ---------- F. the repo's transcription of the panels, checked against the tracker's readings
{
  const fx = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../../gates/fixtures/chesscom-panels.json'), 'utf8'));
  const L = ['gates/fixtures/chesscom-panels.json (' + fx.rows.length + ' rows, transcribed ' + fx.transcribedAt + ') against readings.json: which reading each row\'s twenty counts are, and whether the row\'s readAt is that reading\'s time.', ''];
  let ok = 0, wrongTime = 0, nomatch = 0;
  for (const row of fx.rows) {
    const g = R.games[row.gameId], k = GR.map(x => row.white[x] + '/' + row.black[x]).join(' ');
    const hit = g ? g.readings.filter(r => r.complete && GR.map(x => r.w[x] + '/' + r.b[x]).join(' ') === k) : [];
    if (!hit.length) { nomatch++; L.push(row.gameId + '  readAt ' + row.readAt + '  NO READING IN THE TRACKER HAS THESE COUNTS'); continue; }
    const t = new Date(row.readAt.length === 17 ? row.readAt.replace('Z', ':00Z') : row.readAt), best = hit.slice().sort((a, b) => Math.abs(new Date(a.when) - t) - Math.abs(new Date(b.when) - t))[0], off = Math.abs(new Date(best.when) - t) / 36e5;
    if (off <= 1) ok++; else wrongTime++;
    L.push(row.gameId + '  readAt ' + pad(row.readAt, 21) + ' counts are the reading of ' + pad(day(best.when), 18) + (off <= 1 ? 'ok' : 'READAT IS ' + (off / 24).toFixed(1) + ' DAYS OFF (' + best.label + ')'));
  }
  L.push('', 'rows whose readAt is the time of the reading they carry (within an hour): ' + ok + '; rows whose readAt is another reading\'s time: ' + wrongTime + '; rows matching no reading: ' + nomatch + '.');
  write('fixture-check.txt', L);
  S.push('9. THE REPO\'S COPY OF THE PANELS (gates/fixtures/chesscom-panels.json, ' + fx.rows.length + ' rows): readAt is the time of the counts it carries on ' + ok + ' rows, another reading\'s time on ' + wrongTime + ', no match ' + nomatch + ' (out/fixture-check.txt).');
}

{ // the short table for the note: every game with two or more complete readings, Blunder White/Black at each
  const L = ['| game | readings |', '|---|---|'];
  const mon = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const et = w => { const d = new Date(new Date(w) - 5 * 36e5); return d.getUTCDate() + ' ' + mon[d.getUTCMonth() + 1]; };   // the calendar day in New York (UTC-5; the September and October readings were UTC-4, which moves none of these days)
  for (const g of games) { const c = g.readings.filter(r => r.complete); if (c.length < 2) continue; const moved = new Set(c.map(r => r.w.blunder + '/' + r.b.blunder)).size > 1;
    const clock = w => { const d = new Date(new Date(w) - 4 * 36e5), h = d.getUTCHours(), m = d.getUTCMinutes(); return ' ' + ((h + 11) % 12 + 1) + ':' + String(m).padStart(2, '0') + (h < 12 ? 'am' : 'pm'); };   // September is UTC-4 in New York; only the founding game has two readings on one day
    const dup = c.map(r => et(r.when)).filter((d, i, a) => a.indexOf(d) !== i);
    L.push('| ' + g.gid + ' | ' + c.map(r => et(r.when) + (dup.includes(et(r.when)) ? clock(r.when) : '') + ' ' + r.w.blunder + '/' + r.b.blunder).join(', ') + (moved ? ' **moved**' : '') + ' |'); }
  write('appendix-games.txt', L);
}

{ // which games the settling reading should take: latest complete reading against the 10 Nov one
  const L = []; let sides = 0, later = 0;
  for (const g of games) { const c = g.readings.filter(r => r.complete), t = c.find(r => /10 Nov/.test(r.label)); if (!t || c[c.length - 1] === t) continue; later++; const last = c[c.length - 1], n = ['w', 'b'].filter(sd => last[sd].blunder !== t[sd].blunder).length; if (n) { sides += n; L.push(g.gid + ' (' + t.w.blunder + '/' + t.b.blunder + ' on 10 Nov, ' + last.w.blunder + '/' + last.b.blunder + ' at ' + day(last.when).slice(0, 10) + ')'); } }
  S.push('10. GAMES WHOSE LATEST PANEL SHOWS A BLUNDER COUNT DIFFERENT FROM THE 10 NOV MOVE-BY-MOVE READING: ' + L.length + ' of the ' + later + ' read again since, ' + sides + ' sides\u0001: ' + L.join('; ') + '.');
}
write('summary.txt', S);
