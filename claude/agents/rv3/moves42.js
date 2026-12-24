#!/usr/bin/env node
// RV3: one row per move of the 42 saved-review games, chess.com's 10 Nov grade beside the app's own Quick numbers.
//
//   RV3_GRADES=<path to app16-grades.json> node moves42.js      writes moves42.tsv beside this script
//
// app16-grades.json is what `node grade-app.js` writes in claude/agents/brilliant/br11 (BR11, this batch): the shipped
// sfGradePly (chess.jsx md5 90b6edc098ae) run over br11/out/app16.jsonl, the 2,906 positions of these 42 games searched
// at Quick (depth 16) the way a real review does (Hash 64, table cleared every 4 positions). It is git-ignored there
// because it is 2 MB; this is the 12-column extract RV3 needs. No engine runs here. moves42.tsv is every move of his games, so it
// is not kept in the public repository either (.gitignore).
'use strict';
const fs = require('fs'), path = require('path');
const P = process.env.RV3_GRADES || path.join(__dirname, '../brilliant/br11/out/app16-grades.json');
if (!fs.existsSync(P)) { console.error('no ' + P + ' (run node grade-app.js in claude/agents/brilliant/br11 through the run limiter, or set RV3_GRADES)'); process.exit(2); }
const A = JSON.parse(fs.readFileSync(P, 'utf8')), rows = A.rows;
const wp = cp => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);       // chess.jsx winPct
const f1 = v => v == null ? '' : (Math.round(v * 10) / 10).toFixed(1);
const byG = {}; for (const r of rows) (byG[r.gid] = byG[r.gid] || [])[r.i] = r;
const out = ['gid\tply\tmove\tside\tsan\tchesscom\tapp\tbestCp\tplayedCp\twinBefore\twinAfter\tdrop\tprevChesscom\tprevDrop'];
for (const gid of Object.keys(byG).sort()) byG[gid].forEach((r, i) => {
  const prev = i > 0 ? byG[gid][i - 1] : null;
  out.push([gid, i, Math.floor(i / 2) + 1, i % 2 ? 'b' : 'w', r.san, r.cc, r.label, r.bm, r.pm, f1(wp(r.bm)), f1(wp(r.pm)), f1(Math.max(0, wp(r.bm) - wp(r.pm))), prev ? prev.cc : '', prev ? f1(Math.max(0, wp(prev.bm) - wp(prev.pm))) : ''].join('\t'));
});
fs.writeFileSync(path.join(__dirname, 'moves42.tsv'), out.join('\n') + '\n');
console.log('moves42.tsv: ' + (out.length - 1) + ' moves of ' + Object.keys(byG).length + ' games; source chess.jsx md5 ' + A.chessJsxMd5);
