// functions/sfnode.js - THE APP'S OWN STOCKFISH, RUN IN NODE (#555 B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-
// notification-2026-11-22). The server review searches with the very engine the app ships - stockfish-18-lite-single.js and its .wasm, the
// files the app's review workers load - so a server review and a review on the phone are the same engine on the same commands. Single
// threaded, as in the app's workers. One engine answers one search at a time; review-run.js drives it.
//
// The .js file is the app's; in Node, when it is require()d rather than run, it exports its Emscripten factory, and the UCI command loop
// (which the file only wires up for a worker or for `node stockfish.js`) is the few lines below: 'go' and 'setoption' wait until the
// engine is not searching, as the file's own loop does, and a 'go' runs through asyncify so the search yields to the event loop.
// WHERE THE ENGINE FILES ARE: beside this file when deployed (the deploy note in README.md copies them in: the two files of the repo root);
// CT_SF_JS names another path (the gates use the repo root's).
"use strict";
const path = require("path");
const fs = require("fs");

function enginePath() {
  if (process.env.CT_SF_JS) return process.env.CT_SF_JS;
  const here = path.join(__dirname, "stockfish-18-lite-single.js");
  if (fs.existsSync(here)) return here;
  return path.join(__dirname, "..", "stockfish-18-lite-single.js");
}

// openEngine() -> Promise<{send(cmd), onLine(fn), quit()}>
async function openEngine(jsPath) {
  const p = jsPath || enginePath();
  const wasm = p.replace(/\.js$/, ".wasm");
  // the file registers process-wide uncaughtException/unhandledRejection handlers when loaded; keep the process's own
  const before = {u: process.listeners("uncaughtException").slice(), r: process.listeners("unhandledRejection").slice()};
  let listener = () => {};
  delete require.cache[require.resolve(p)];   // a fresh instance each time: the file keeps its module object between calls of one factory
  const factory = require(p);
  const mod = await factory()({locateFile: (f) => (f.indexOf(".wasm") > -1 ? wasm : f), listener: (l) => listener(String(l))});
  for (const ev of ["uncaughtException", "unhandledRejection"]) {
    const keep = ev === "uncaughtException" ? before.u : before.r;
    for (const fn of process.listeners(ev)) if (!keep.includes(fn)) process.removeListener(ev, fn);
  }
  const queue = [];
  const exec = (c) => mod.ccall("command", null, ["string"], [c], {async: /^go\b/.test(c)});
  const drain = () => { while (queue.length && !(mod._isSearching && mod._isSearching())) exec(queue.shift()); };
  mod.onDoneSearching = () => setTimeout(drain, 1);
  while (mod._isReady && !mod._isReady()) await new Promise((r) => setTimeout(r, 10));
  return {
    send(c) { c = String(c).trim(); if (/^go\b/.test(c) || /^setoption\b/.test(c)) queue.push(c); else exec(c); drain(); },
    onLine(fn) { listener = fn; },
    quit() { try { mod.terminate && mod.terminate(); } catch (e) {} },
  };
}

module.exports = {openEngine, enginePath};
