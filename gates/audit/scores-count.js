#!/usr/bin/env node
/* gates/audit/scores-count.js - DOES EACH scores/<lane> DOCUMENT HOLD THE ROWS ITS OWN COUNT CLAIMS? Batch 17 OP2 (#556, seat B2);
 * jobs/scores-mean-claims-to-be-re-derived-from-an-array-that-holds-one-row-2026-09-30 (its `case`: per lane, the rows against the
 * document's own n, exact equality, reported per lane so one bad document cannot hide inside nine good ones).
 *
 * IT TAKES THE COLLECTION AS FILES, like gates/feature-ledger-diff.js: node has no credential for the tracker. Dump it first
 * (ArtifactData list, collection scores, out_dir) and pass the directory that holds the <lane>.json files.
 *
 *   node gates/audit/scores-count.js <dir>      node gates/audit/scores-count.js --selftest
 *
 * PER LANE: the CLAIM is the first of n, runsScored, or a numeric runs; the ROWS are the main array (history, runs or rows) and,
 * listed apart, every OTHER array or object-valued key whose name says it carries more rows (history_*, historyThisPass, runsNN,
 * rowsAppend*, *_append*) - the lanes that could not append to an array wrote those, and they are rows, not noise.
 * VERDICT: EQUAL (main array = claim), SIBLINGS (main + siblings = claim: the history is all there, in two places), FEWER, MORE, or
 * NOCOUNT (no claim to compare - a mean with no n cannot be checked). EXIT 0 all EQUAL; 1 any other verdict; 2 cannot tell.
 */
'use strict';
const fs = require('fs'), path = require('path');
const MAIN = ['history', 'runs', 'rows'];
const SIB = /^(history_|historyThisPass|runs\d+|rowsAppend|.*_append)/i;

function judge(lane, d) {
  if (d && d.data && typeof d.data === 'object') d = d.data;
  const claimKey = ['n', 'runsScored'].find(k => typeof d[k] === 'number') || (typeof d.runs === 'number' ? 'runs' : null);
  const claim = claimKey ? d[claimKey] : null;
  const mainKey = MAIN.find(k => Array.isArray(d[k]));
  const main = mainKey ? d[mainKey].length : 0;
  let sib = 0; const sibKeys = [];
  for (const k of Object.keys(d)) {
    if (k === mainKey || !SIB.test(k) || /note/i.test(k)) continue;
    const v = d[k];
    if (Array.isArray(v)) { sib += v.length; sibKeys.push(k + '[' + v.length + ']'); }
    else if (v && typeof v === 'object') { sib += 1; sibKeys.push(k); }
  }
  let verdict;
  if (claim == null) verdict = 'NOCOUNT';
  else if (main === claim) verdict = 'EQUAL';
  else if (main + sib === claim) verdict = 'SIBLINGS';
  else if (main + sib < claim) verdict = 'FEWER';
  else verdict = 'MORE';
  return { lane, claimKey, claim, mainKey, main, sib, sibKeys, verdict };
}

function main(argv) {
  if (argv[0] === '--selftest') return selftest();
  const dir = argv[0];
  if (!dir) { console.error('usage: node gates/audit/scores-count.js <dir of scores/<lane>.json> | --selftest'); return 2; }
  let files;
  try { files = fs.readdirSync(dir).filter(f => /\.json$/.test(f) && !/^_/.test(f)); } catch (e) { console.error('scores-count: NOT CHECKED - cannot read ' + dir); return 2; }
  if (!files.length) { console.error('scores-count: NOT CHECKED - no <lane>.json in ' + dir); return 2; }
  const rs = [];
  for (const f of files.sort()) {
    let d; try { d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { console.error('scores-count: NOT CHECKED - unreadable ' + f); return 2; }
    rs.push(judge(f.replace(/\.json$/, ''), d));
  }
  for (const r of rs) console.log(`  ${r.verdict.padEnd(8)} ${r.lane}: ${r.mainKey || 'no array'} ${r.main}` + (r.sib ? ` + ${r.sib} in ${r.sibKeys.length} sibling key(s) (${r.sibKeys.slice(0, 4).join(', ')}${r.sibKeys.length > 4 ? ', ...' : ''})` : '') + ` against ${r.claimKey ? r.claimKey + ' ' + r.claim : 'no count'}`);
  const by = {}; rs.forEach(r => { (by[r.verdict] = by[r.verdict] || []).push(r.lane); });
  const bad = rs.filter(r => r.verdict !== 'EQUAL');
  console.log(`SCORES-COUNT ${bad.length ? 'RED' : 'GREEN'}: ${rs.length} lanes - ` + Object.keys(by).sort().map(v => v + ' ' + by[v].length).join(', '));
  return bad.length ? 1 : 0;
}

function selftest() {
  const os = require('os'); const T = fs.mkdtempSync(path.join(os.tmpdir(), 'scc-'));
  let pass = 0, fail = 0; const say = (ok, id, m) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${m}`); ok ? pass++ : fail++; };
  const run = (docs) => { fs.rmSync(T, { recursive: true, force: true }); fs.mkdirSync(T);
    for (const [k, v] of Object.entries(docs)) fs.writeFileSync(path.join(T, k + '.json'), JSON.stringify(v));
    const r = require('child_process').spawnSync(process.execPath, [__filename, T], { encoding: 'utf8' }); return { code: r.status, out: r.stdout + r.stderr }; };
  try {
    let r = run({ a: { n: 2, history: [1, 2] }, b: { runsScored: 1, runs: [1] } });
    say(r.code === 0 && /GREEN: 2 lanes - EQUAL 2/.test(r.out), 'SCC-1', `every lane holds its count -> exit 0 (got ${r.code})`);
    r = run({ a: { n: 2, history: [1, 2] }, sit: { n: 11, runs: [1], runs14_appendNote: 'appended' } });
    say(r.code === 1 && /FEWER\s+sit: runs 1 against n 11/.test(r.out), 'SCC-2', 'one lane short is RED and named, the note key not counted as a row');
    r = run({ build: { n: 3, history: [1], history_append_439: { v: 1 }, history_append_441: { v: 2 } } });
    say(r.code === 1 && /SIBLINGS\s+build:/.test(r.out), 'SCC-3', 'rows kept in sibling keys are SIBLINGS (all present, two places), not EQUAL');
    r = run({ g: { runs: [1, 2] } });
    say(r.code === 1 && /NOCOUNT\s+g:/.test(r.out), 'SCC-4', 'a lane with no count is NOCOUNT, never a pass');
    r = run({ d: { runs: 3, history: [1, 2, 3] } });
    say(r.code === 0, 'SCC-5', `a numeric runs field is the claim (got ${r.code})`);
    r = run({});
    say(r.code === 2 && /NOT CHECKED/.test(r.out), 'SCC-6', `an empty directory is NOT CHECKED, exit 2 (got ${r.code})`);
  } finally { fs.rmSync(T, { recursive: true, force: true }); }
  console.log(`scores-count selftest: ${pass} pass, ${fail} fail`); return fail ? 1 : 0;
}
process.exitCode = main(process.argv.slice(2));
