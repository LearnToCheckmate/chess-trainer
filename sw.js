// The app's service worker
// THE APP IS ONE SET, AND IT IS HANDED OUT AS ONE (#557 WB12, batch 18, B12, the lead's order of 23 Dec 2026; story US-R326, gate 161). The page, app.js and lessons.js of a
// build belong together. Each used to be decided for itself - the new one if it came in 3 s, else the kept one - so on a slow line every landing could put a new page beside the
// old app, or the reverse. Now the opening of the app decides once, for all three:
//   nothing new                              the kept set, as soon as the server has said so (one question for each file, all at once);
//   a new build, whole within FRESH_WAIT_MS  the new set, now, so an update still lands at the next open (#323);
//   not whole by then, or no network         the kept set, whole. The new one comes in behind it and is handed out at the next open.
// A set is a cache of its own (SETS and a number). WHOLE is written into it last, so a set the line broke off, or the phone stopped, is never handed out. Two whole ones stand side by
// side only from the moment a newer one is in until the next open; the older is the one in use until then, so what a page asks for later is of its own build.
// static assets (icons, wasm, manifest): cache-first (fast, and the 7MB engine isn't re-downloaded).
// IMPORTANT: only same-origin GETs are handled. Cross-origin requests (Firestore realtime,
// Firebase SDK on gstatic, Lichess/Chess.com APIs) pass straight to the network untouched —
// intercepting them breaks Firestore's live connection and forces slow polling.
const CACHE = 'chess-trainer-v5';   // #550 ERR-03: v5 keeps the engine
const SETS = 'app-set-', SET = ['./index.html', './app.js', './lessons.js'], WHOLE = './whole';
const FRESH_WAIT_MS = 3000;   // #550 ERR-09, #557 SP4: how long the app may take to arrive WHOLE before the kept one is handed out
// #557 WB12 (jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23): THE APP IS KEPT FIRST, THE REST BEHIND IT. The install was one step with the 7 MB engine in it,
// so a first visit cut short on a slow line kept nothing at all. It now stores, all or nothing, what the app needs to open: Home, the lessons, the puzzles and the drills. What
// comes behind it is stored file by file (keepRest), asked for by the page at every open (a message, kind 'keep'; index.html) and by every page this worker hands out. What is
// there is not asked for again, what did not arrive is asked for at the next open, and a file that fails stops nothing.
// WB14 (#557 batch 18, B54): of the icon the install keeps the one size the app uses by itself (an alert, the foot of a shared picture) and the alert's small sign. The large ones and the Home
// Screen's are his picture now and weigh 200 KB together; a phone asks for them only when the app is put on a Home Screen, which needs a connection anyway.
// THEY ARE ASKED FOR AGAIN BEHIND A NEW BUILD, like the pages of text (batch 18, SS4 of the final read; gate 161 TC-WB1r). The manifest is the name a phone takes for its Home Screen, and a phone that had
// opened the app once kept the old one for good, for this worker does not change with it. (A picture that changes has another address besides: the mark behind it, WB14.)
const ASSETS = ['./manifest.webmanifest','./icon-192.png','./badge-96.png'];
// #550 ERR-02/ERR-03 (errors-offline check, 12 Nov): the Stockfish engine is kept after the first visit too, or a review with no network is graded without it.
// An engine under the same name is not asked for again: a new one needs a new name, or CACHE a new number.
const ENGINE = ['./stockfish-18-lite-single.js','./stockfish-18-lite-single.wasm'];
// #557 WB3 (batch 18, B15) and HM15 (jobs/legal-links-open-with-no-network-2026-12-23): the pages of text open with no network. Behind a new build they are
// asked for again (keepPages), so a kept page is no older than the app beside it but for the moment that takes.
const PAGES = ['./support.html','./privacy.html','./terms.html','./refund.html','./delete-account.html','./licenses.html'];
// #557 LS45 (batch 18, B25): the great games are a file of their own, which the app asks for when their page is opened (chess.jsx, greatLoad). It is kept like the pages of text:
// behind the app, so the page opens with no network, and asked for again behind a new build, as they are.
const GAMES = './great-games.js';
// #557 HM28 (batch 18, B53; story US-R448, gate 632): his carved icons are files of their own (chess.jsx, CARVED, names the same ones; the gate holds the two lists and the folder together). They are kept like the
// engine: behind the app and before the engine, so they are there with no connection, and never asked for again under the same name. A picture that changes gets a new number at the end of its name.
const ICONS = ['home-discover-1', 'home-puzzles-1', 'home-review-1', 'home-play-1', 'home-coach-1', 'home-streak-1', 'learn-openings-1', 'learn-gambits-1', 'learn-endgames-1', 'learn-tactics-1', 'learn-first-steps-1', 'learn-notation-1', 'learn2-great-games-1', 'learn2-your-openings-1', 'train-mistakes-1', 'train-brilliant-1', 'train-trouble-spots-1', 'train-look-twice-1', 'train-in-your-head-1', 'train-three-minutes-1', 'train-your-week-1', 'train-one-opponent-1', 'ranks-novice-1', 'ranks-apprentice-1', 'ranks-student-1', 'ranks-adept-1', 'ranks-skilled-1', 'ranks-expert-1', 'ranks-master-1', 'ranks-grandmaster-1', 'badges-first-solve-1', 'badges-sharp-eye-1', 'badges-tactician-1', 'badges-on-a-roll-1', 'badges-habit-forming-1', 'badges-student-1', 'badges-theorist-1', 'badges-self-aware-1', 'badges-analyst-1', 'badges-brilliant-1', 'bots-pip-1', 'bots-rosa-1', 'bots-milo-1', 'bots-astrid-1', 'bots-viktor-1', 'bots-computer-1', 'home-large-discover-1', 'home-large-puzzles-1', 'home-large-review-1', 'home-large-play-1', 'learn-large-openings-1', 'learn-large-gambits-1', 'learn-large-endgames-1', 'learn-large-tactics-1', 'coach-elephant-1', 'coach-professor-1', 'coach-teacher-1', 'coach-trainer-1', 'coach-owl-1', 'coach-no-photo-1', 'newgame-online-1', 'newgame-computer-1', 'newgame-pass-and-play-1', 'newgame-friends-1', 'newgame-nearby-1', 'newgame-tournaments-1', 'start-elephant-1', 'start-stands-1', 'small-house-1', 'small-person-1', 'small-flame-1', 'small-star-1', 'small-calendar-1', 'small-bolt-1', 'small-link-1', 'small-refresh-1', 'small-bubble-1', 'small-handshake-1', 'small-flag-1', 'small-plus-1', 'small-pin-1', 'small-camera-1', 'small-picture-1', 'small-stopwatch-1', 'small-pawn-up-1', 'small-glasses-1', 'small-bulb-1', 'small-eye-1', 'small-laurel-1', 'small-book-1', 'small-screen-1', 'small-hand-1', 'small-thumb-up-1', 'small-thumb-down-1', 'small-spark-1', 'small-die-1', 'small-check-1', 'small-medal-1', 'small-lock-1', 'small-unlock-1', 'small-palette-1', 'small-masks-1', 'small-gear-1', 'small-cloud-check-1', 'small-clipboard-1', 'small-magnifier-1', 'small-key-1', 'small-trophy-1', 'small-party-popper-1', 'small-crown-1', 'small-wave-1', 'small-two-people-1', 'small-globe-1', 'small-hourglass-1', 'small-mountain-flag-1', 'small-books-1'].map((n) => './icons/' + n + '.webp');
// #557 HM29 (batch 18, B57; story US-R451, gate 635): A CARVED SET OF LOOK AND FEEL is thirteen pictures beside the app (chess.jsx, CSETS). Only the set that is on is fetched, so there is no list of them here: the page
// names its files once they are in (a message of kind 'keep' with sets), and they are kept like the engine, so they are there with no connection and never asked for again under the same name. What this worker
// hands to the page it keeps by itself (the fetch handler's last part); the message is for the first visit, whose pictures came before it was in charge. The chips' small pictures are one file, kept for everybody.
const CHIPS = './sets/chips-1.webp', SET_FILE = /^\.\/sets\/[\w-]+\.webp$/;
// WB15 (batch 18, B29; story US-R431, gate 614): A HOST MAY SEND ./index.html ON TO ./ AND ./privacy.html ON TO ./privacy. Cloudflare does (GitHub does not). fetch goes along, and the answer remembers that it
// came by such a road; a browser opens no page from an answer like that. So a copy that remembers nothing is what is kept (plain), or from the second opening on the app would not open at such a host. The copy
// has a mark of ours: only at a host that did this is a page looked for without its ending, below. An answer that was not sent on is kept as it came, so at GitHub this worker does what it did.
const ROAD = 'x-sent-on';
// the same answer with other words at its head, its body the very stream; null in a browser that refuses a stream, or takes it for a text (an old Safari). A throw leaves r whole: making an answer only points at the
// stream, and nothing takes hold of it before the new answer's own body is read. So nothing is cloned: fresh hands r out as it is kept, and what plain cannot copy is not kept at all.
const again = (r, headers) => { try { const n = new Response(r.body, { status: r.status, statusText: r.statusText, headers }); return n.body === r.body ? n : null; } catch (x) { return null; } };
const plain = (r) => (r && r.redirected) ? again(r, [...r.headers, [ROAD, '1']]) : r;
// THE BROWSER ASKS FOR THE SET AT EVERY OPENING (batch 18, B29, 24 Dec 2026; the orchestrator found it in Chromium, and the way out; story US-R326, gate 161 TC-WB12t to w). GitHub lets a browser keep a file for
// ten minutes (max-age=600), and what is kept here carries that word too. So when the app was opened again in the same tab, the page came from here and app.js out of the browser's own memory, which asks nobody:
// for ten minutes the page of a new build stood beside the app of the one before. What is handed out says no-cache instead (fresh); the body goes on as it comes, unread.
// ONLY WHILE THE BROWSER COULD TAKE IT FOR FRESH (young, the browser's own sum: max-age against the time since the file's Date). After that it goes out just as it is kept, for Chromium has the compiled app at hand
// only for an answer out of the store itself (claude/agents/wb15/the-browsers-own-memory.js: Home at 0.17 s with it, at 0.30 without). Part of a file (206), an error, and an answer that hides what it is are never touched.
const AGE = 'cache-control', ASK = 'no-cache';
const young = (h) => { const c = h.get(AGE) || '', max = /max-age=(\d+)/.exec(c); return !/no-cache|no-store|max-age=0\b/.test(c) && !(max && Date.now() - Date.parse(h.get('date')) > max[1] * 1000); };
const fresh = (r) => (r && r.status === 200 && r.body && young(r.headers)) ? again(r, [...r.headers].filter((h) => h[0] !== AGE).concat([[AGE, ASK]])) || r : r;
// A PAGE IS NOT A FILE (SC5, batch 18, B35, 24 Dec 2026; gates 28 TC-SC-062 and 161 TC-WB12aa). A network that answers every address with a page of its own, or a host that shows one for what it has not got, may
// say 200 all the same. Such a page was kept under the file's name, and what is kept there is not asked for again: on that phone the photo reader, or the engine, was gone for good. So a page is kept, and
// handed out from here, only under the name of a page; and an app of which one file is a page did not arrive.
const fits = (r, u) => /(\/|\.html)$/.test(new URL(u, self.location).pathname) || !/^\s*text\/html/i.test(r.headers.get('content-type') || '');
const keep = (c, u) => fetch(u, { cache: 'no-cache' }).then((r) => (r && r.ok && fits(r, u)) ? c.put(u, plain(r)).then(() => true) : false).catch(() => false);
// Where the line went while they came in, the old ones stayed beside the new app until another build came (batch 18, the final read; gate 161 TC-WB12s). So LATE stands in the store until each is in, with the number
// of openings that have asked for them; the fifth is the last, for a phone with no room, or a page that is gone.
const LATE = './pages-late';
const keepPages = (n) => caches.open(CACHE).then((c) => c.put(LATE, new Response(String(n))).then(() => Promise.all(PAGES.concat(GAMES, ASSETS).map((u) => keep(c, u)))).then((all) => all.every(Boolean) ? c.delete(LATE) : null)).catch(() => {});
const latePages = () => caches.match(LATE).then((r) => r ? r.text() : '').then((n) => +n > 0 && +n < 5 ? keepPages(+n + 1) : null).catch(() => {});
let resting = null;   // one round at a time
const keepRest = () => resting || (resting = caches.open(CACHE).then((c) => Promise.all(PAGES.concat(GAMES, ICONS, CHIPS, ENGINE).map((u) => c.match(u).then((hit) => hit && fits(hit, u) ? null : keep(c, u)).catch(() => {}))))
  .catch(() => {}).then(() => { resting = null; }));
const keepSets = (l) => caches.open(CACHE).then((c) => Promise.all((Array.isArray(l) ? l : []).filter((u) => SET_FILE.test(u)).map((u) => c.match(u).then((hit) => hit && fits(hit, u) ? null : keep(c, u)).catch(() => {})))).catch(() => {});
// WITH NO NETWORK AND NOTHING KEPT: the app opens at the app's own address only. It used to be handed back for every address, so a legal link
// opened a second copy of the app. Any other page says there is no connection; a file that is not a page fails, as a file does.
const OWN = new URL('./', self.location).pathname;
const NO_NET = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>No connection</title><style>'
  + 'body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box;padding:24px 20px;background:#0f1217;color:#e7ecf3;text-align:center;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;-webkit-text-size-adjust:100%}'
  + 'h1{margin:0 0 6px;font-size:22px;color:#fff}p{margin:0 0 20px}a{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:220px;min-height:48px;margin:0 0 12px;padding:0 18px;border-radius:12px;font-weight:700;text-decoration:none;color:#fff;background:#2b65a8}a+a{background:rgba(255,255,255,.1)}'
  + '</style></head><body><h1>No connection</h1><p>This page needs the internet.</p><a href="">Try again</a><a href="' + OWN + '">Open the app</a></body></html>';
const noNetwork = (req, url) => {
  if (req.mode !== 'navigate') return Response.error();
  const say = () => new Response(NO_NET, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  return (url.pathname === OWN || url.pathname === OWN + 'index.html') ? caches.match(SET[0]).then((r) => r || say(), say) : say();
};

// ── THE SET ──
const tag = (r) => String((r && r.headers && r.headers.get('etag')) || '').replace(/^W\//, '');
const drop = (r) => { try { if (r.body) r.body.cancel().catch(() => {}); } catch (x) {} };   // a file we have already is not downloaded a second time
const sets = async () => { const out = [];
  for (const k of (await caches.keys()).filter((k) => k.startsWith(SETS)).sort()) { const c = await caches.open(k); out.push({ k, c, whole: !!(await c.match(WHOLE)) }); }
  return out; };
let now = '';         // the set in use. A worker that was put to sleep has forgotten it: it is the oldest whole one
let held = null;      // a newer set this phone has no room to keep, handed out all the same: from here, while this worker is awake
let writing = '', asking = null;
// asks for the three. 'same': nothing new. 'new': another build is kept, whole. 'none': an error answer, or the line broke off. An object: another build is here, whole, and this
// phone has no room to keep it.
async function newer(use) {
  const kept = await Promise.all(SET.map((u) => use ? use.c.match(u) : null));
  const res = (await Promise.all(SET.map((u) => fetch(u, { cache: 'no-cache' })))).map(plain);   // past the browser's own cache (Pages sends max-age=600), revalidated by ETag
  if (res.some((r, i) => !r || !r.ok || !fits(r, SET[i]))) return 'none';
  const same = res.map((r, i) => !!kept[i] && tag(r) !== '' && tag(r) === tag(kept[i]));
  res.forEach((r, i) => { if (same[i]) drop(r); });
  if (same.every(Boolean)) return 'same';
  const all = res.map((r, i) => same[i] ? kept[i] : r), whole = Promise.all(all.map((r) => r.clone().blob()));
  whole.catch(() => {});
  // A NEW SET STANDS BEHIND EVERY OTHER, WHATEVER THE CLOCK SAYS (SS5 of batch 18's final read; TC-WB12y). Its name was the phone's time alone. Where that ran ahead when a build was stored, each later
  // one sorted before it, was taken for the older and deleted at the next opening: no build got in any more until the real time had passed that moment, and the app was downloaded at every opening for
  // nothing. (The random part: this worker and the one that takes over from it never write into one set.)
  const last = (await caches.keys()).filter((k) => k.startsWith(SETS)).reduce((m, k) => Math.max(m, +k.slice(SETS.length) || 0), 0);
  const name = writing = SETS + String(Math.max(Date.now(), last + 1 + Math.floor(Math.random() * 1000))).padStart(15, '0');
  const stored = Promise.all([caches.open(name), ...all.map((r) => r.clone())]).then(([c, ...r]) => Promise.all(SET.map((u, i) => c.put(u, r[i]))).then(() => c.put(WHOLE, new Response(''))));
  const stays = await stored.then(() => true, () => false);   // a file is stored when its last byte is in
  writing = '';
  if (stays) return 'new';
  await caches.delete(name).catch(() => {});
  try { await whole; } catch (x) { return 'none'; }                                    // the line broke off
  return Object.fromEntries(SET.map((u, i) => [u, all[i]]));
}
const ask = (use) => asking || (asking = newer(use).catch(() => 'none').then((r) => { asking = null; return r; }));   // one question at a time, also when two pages open together
// one file of the set in use; undefined where nothing whole is kept
async function fromSet(u) {
  if (held) return held[u].clone();
  if (!now) { const s = (await sets()).find((x) => x.whole); if (s) now = s.k; }
  return now ? caches.match(u, { cacheName: now }) : undefined;
}
// the app is opened: the one place where it is decided which set he gets
async function openApp(e) {
  const later = (p) => { try { e.waitUntil(p); } catch (x) {} };
  const all = await sets(), whole = all.filter((x) => x.whole), use = whole[whole.length - 1];
  held = null;
  await Promise.all(all.filter((x) => x !== use && x.k !== writing).map((x) => caches.delete(x.k)));
  now = use ? use.k : '';
  const got = ask(use);
  later(got);
  if (!use) return fetch(e.request, { cache: 'no-cache' });   // nothing whole is kept: what the network says, as it comes
  const r = await Promise.race([got, new Promise((ok) => setTimeout(ok, FRESH_WAIT_MS))]);
  if (r && typeof r === 'object') held = r;
  if (r === 'new') { const next = (await sets()).filter((x) => x.whole).pop(); if (next && next.k !== now) { await caches.delete(now); now = next.k; } }
  if (r === 'new' || whole.length > 1) later(keepPages(1)); else if (r === 'same') later(latePages());   // an opening with no connection is not one that has asked
  return fromSet(SET[0]);
}

self.addEventListener('install', (e) => {
  const app = sets().then((s) => newer(s.filter((x) => x.whole).pop())).then((r) => { if (r === 'none') throw new Error('the app did not arrive whole'); });
  e.waitUntil(Promise.all([app, caches.open(CACHE).then((c) => c.addAll(ASSETS))]).then(() => self.skipWaiting()));
});
self.addEventListener('message', (e) => { if (e.data && e.data.kind === 'keep') e.waitUntil(Promise.all([keepRest(), keepSets(e.data.sets)])); });

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== ALERTS /* ON6: who turned alerts on at this phone */ && !k.startsWith(SETS)).map((k) => caches.delete(k))))
      // What the worker before this one kept here of the app, file by file, and of the pages of text and the great games, is of an older build. The pages stayed (SS1 of batch 18's final read; TC-WB12s): with
      // no connection the new app showed the old privacy page, for as long as this build was the newest. They are asked for again at once, and nothing waits for that: until they are in, a page with no
      // connection says that it needs one, which is so. The page of the app asks for them too, as soon as this worker is its own (index.html).
      .then(() => caches.open(CACHE)).then((c) => Promise.all(['./'].concat(SET, PAGES, GAMES).map((u) => c.delete(u, { ignoreSearch: true }))))
      .catch(() => {}).then(() => self.clients.claim()).then(() => { keepRest(); })
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Only ever touch our own origin. Everything else (Firebase, Firestore, Lichess, Chess.com) → network.
  if (url.origin !== self.location.origin) return;
  const nav = e.request.mode === 'navigate', u = url.pathname === OWN ? SET[0] : SET.find((x) => url.pathname === OWN + x.slice(2));
  if (nav) e.waitUntil(keepRest());
  if (u) {
    const net = () => fetch(e.request, { cache: 'no-cache' });   // nothing kept, or a phone whose cache cannot be read
    e.respondWith((nav && u === SET[0] ? openApp(e).then((r) => r || net(), net) : fromSet(u).catch(() => null).then((r) => r || net())).catch(() => noNetwork(e.request, url)).then(fresh));
  } else if (nav) {
    // A PAGE OF TEXT: the network goes first and is waited for as long as the app is, whole; else the kept copy. The same page again (its ETag) is not downloaded again.
    // where the host shows it as ./privacy, that is the page kept as ./privacy.html (WB15)
    const cached = caches.match(e.request).then((hit) => hit || (/\.\w+$|\/$/.test(url.pathname) ? undefined : caches.match(url.pathname + '.html').then((h) => h && h.headers.get(ROAD) ? h : undefined))).catch(() => undefined);
    const got = Promise.all([fetch(e.request, { cache: 'no-cache' }), cached]).then(([res, hit]) => {
      if (!res || !res.ok) return { res };
      if (hit && tag(res) && tag(res) === tag(hit)) { drop(res); return { res: hit }; }
      const copy = res.clone(), last = res.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}));
      return { res, whole: last.blob() };
    });
    e.waitUntil(got.then((g) => g.whole).catch(() => {}));
    e.respondWith(cached.then((hit) => {
      if (!hit) return got.then((g) => g.res, () => noNetwork(e.request, url));
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(hit), FRESH_WAIT_MS);
        const give = (r) => { clearTimeout(timer); resolve(r); };
        got.then((g) => Promise.resolve(g.whole).then(() => give(g.res))).catch(() => give(hit));
      });
    }));
  } else {
    e.respondWith(
      caches.match(e.request).then((hit) => hit && fits(hit, e.request.url) ? hit : fetch(e.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic' && fits(res, e.request.url)) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })).then((r) => url.pathname === OWN + GAMES.slice(2) ? fresh(r) : r)   // the great games are of a build too, though they come later
    );
  }
});

// #555 B2 (job 51, NOT LIVE): the "Your review is ready" notification of a server review. FCM delivers it as a push whose JSON carries
// notification {title, body} and data {kind, jobId}; it is shown here, and a tap opens the app at ?review=<jobId>, which opens that review.
// ON6 (#557 batch 18, NOT LIVE; jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23, his answer A to question 279): THE ALERTS. The same
// road carries "Your move" (data.kind 'move', data.code the game), "<name> challenges you" ('ask', the game) and a friend request ('request').
//  - EVERY PUSH SHOWS SOMETHING. A push that shows nothing costs an iPhone its permission (Apple: "Safari doesn't support invisible push
//    notifications ... If you don't, Safari revokes the push notification permission for your site"), so whether an alert is wanted at all is decided
//    where it is sent (functions/alerts.js), never by dropping it here; a message this worker does not know is shown with the words it carries.
//  - AT MOST ONE A GAME: an alert's tag is its game, and the one still waiting for that game is closed before the newer one is shown (the tag alone
//    replaces it where the system honours tags; closing it does not rely on that).
//  - AN ALERT FOR AN ACCOUNT THAT IS NO LONGER SIGNED IN HERE IS NOT SHOWN. The page keeps who turned alerts on at this phone in the cache ALERTS
//    (index.html alertsOwner: the account's ID, '' once it signed out, or 'off' once he has turned the last alert off, AC22). An alert addressed to somebody else
//    says only that alerts are off here; and with '' or 'off' the phone takes itself off the push service, so nothing more is sent to it. With no record at all
//    the alert is shown.
//  - A TAP opens the game (./?g=<code>, the invite link's own road: his seat if he has one, the free seat of a challenge), Friends (./?friends=1) or, HM27, his list of the players' notes (./?notes=1).
//    An app that is open is told instead (a message of kind 'alert') and brought to the front.
const ALERTS = 'ct-alerts';   // not swept at activate (see there): it outlives every version of CACHE
const OWNER = './__alerts-owner';
const owner = () => caches.open(ALERTS).then((c) => c.match(OWNER)).then((r) => (r ? r.text() : null)).catch(() => null);
const ICON = './icon-192.png', BADGE = './badge-96.png';   // WB14: the badge is what Android puts into the line at the top, in one colour; without one it is the browser's own
const tagOf = (data) => (data.kind === 'request' ? 'req' : (data.code ? 'g-' + data.code : 'alert-' + (data.kind || 'x')));
const showAlert = (n, data) => owner().then((own) => {
  if (data.to && own !== null && own !== data.to) {
    const body = own === 'off' ? 'You can turn them on again under Menu, Alerts.' : 'Sign in and turn them on again under Menu, Alerts.';
    const off = () => self.registration.showNotification('Alerts are off on this phone', {body, icon: ICON, badge: BADGE, tag: 'alerts-off', data: {kind: 'off'}});
    if (own !== '' && own !== 'off') return off();
    return self.registration.pushManager.getSubscription().then((s) => (s ? s.unsubscribe() : null)).catch(() => {}).then(off);
  }
  const tag = tagOf(data);
  return self.registration.getNotifications({tag}).then((old) => { old.forEach((o) => o.close()); }).catch(() => {})
    .then(() => self.registration.showNotification(n.title || data.title || 'Open the app', {body: n.body || data.body || '', icon: ICON, badge: BADGE, tag, renotify: true,
      data: {kind: data.kind || '', code: data.code || ''}}));
});
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  const n = d.notification || {}, data = d.data || {};
  if (data.kind === 'review-ready') { e.waitUntil(self.registration.showNotification(n.title || 'Your review is ready', {body: n.body || '', icon: ICON, badge: BADGE, tag: 'review-' + (data.jobId || ''), data: {jobId: data.jobId || ''}})); return; }
  e.waitUntil(showAlert(n, data));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const nd = e.notification.data || {};
  const alert = nd.kind !== undefined;   // an alert carries its kind; the review's notification carries its job
  const id = nd.jobId || '';
  const url = !alert ? './?review=' + encodeURIComponent(id)
    : ((nd.kind === 'move' || nd.kind === 'ask') && nd.code) ? './?g=' + encodeURIComponent(nd.code) : nd.kind === 'request' ? './?friends=1' : nd.kind === 'note' ? './?notes=1' : './';
  const msg = alert ? {kind: 'alert', open: nd.kind, code: nd.code || ''} : {kind: 'review-ready', jobId: id};
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then((cs) => {
    for (const c of cs) { if ('focus' in c) { c.postMessage(msg); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
