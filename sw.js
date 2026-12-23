// The app's service worker
// app code (app.js, index.html, navigations): NETWORK-FIRST so updates land immediately when online.
// static assets (icons, wasm, manifest): cache-first (fast, and the 7MB engine isn't re-downloaded).
// IMPORTANT: only same-origin GETs are handled. Cross-origin requests (Firestore realtime,
// Firebase SDK on gstatic, Lichess/Chess.com APIs) pass straight to the network untouched —
// intercepting them breaks Firestore's live connection and forces slow polling.
const CACHE = 'chess-trainer-v5';   // #550 ERR-03: v5 precaches the engine
const FRESH_WAIT_MS = 3000;   // #550 ERR-09, #557 SP4: how long app code may take to arrive WHOLE before a cached copy is served
// #550 ERR-02/ERR-03 (errors-offline check, 12 Nov): the Stockfish engine is in the first install, not only cached on a later visit
// the worker already controls - after one visit offline, Review was graded without Stockfish and said nothing.
const ASSETS = ['./','./index.html','./app.js','./lessons.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./stockfish-18-lite-single.js','./stockfish-18-lite-single.wasm'];
// #557 WB3 (batch 18, B15): THE FIVE PAGES OF TEXT OPEN WITH NO CONNECTION TOO. Offline, a page that had not been opened before on this device was
// answered with index.html: Privacy opened Home. They are stored after the app's own files, one by one and apart from ASSETS (addAll stores all or
// nothing), so a page that does not load never stops the install.
const PAGES = ['./support.html','./privacy.html','./terms.html','./refund.html','./delete-account.html'];
const keepPages = () => caches.open(CACHE).then((c) => Promise.all(PAGES.map((p) => c.add(p).catch(() => {})))).catch(() => {});

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(keepPages).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Only ever touch our own origin. Everything else (Firebase, Firestore, Lichess, Chess.com) → network.
  if (url.origin !== self.location.origin) return;
  const fresh = e.request.mode === 'navigate'
    || url.pathname.endsWith('/app.js')
    || url.pathname.endsWith('/lessons.js')
    || url.pathname.endsWith('/index.html')
    || url.pathname.endsWith('/');
  if (fresh) {
    // cache:'no-cache' bypasses the browser HTTP cache (Pages sends max-age=600) and revalidates by ETag,
    // so a new build shows on the very next open instead of up to 10 minutes later. (#323)
    // #550 ERR-09 (errors-offline check, 12 Nov): on a slow line a returning player waited the whole download of app.js with a copy already in
    // the cache. The network goes first, but if the new file is not in within FRESH_WAIT_MS and a cached copy exists, the cached copy is served;
    // the download carries on behind it and refreshes the cache, so the new build shows on the next open.
    // #557 SP4: THE WAIT COUNTS THE WHOLE FILE. fetch() answers at the first byte, and until now that answer ended the wait, so a line that
    // answered at once and then took ten seconds over app.js was waited for in full (measured at 0.4 Mbit/s: Home at 11.4 s with the copy in
    // the cache). The new file is handed over when its last byte is in; storing it is apart, so a phone with no room left still gets it.
    // NOTHING NEW (the answer's ETag is the cached copy's): the cached copy goes out at once, nothing is stored again, and a file the browser's own
    // cache had lost is not downloaded a second time. With nothing cached the network's answer is passed on as it comes, and an answer that is an
    // error (404, 500) at once, as before.
    const cached = caches.match(e.request).catch(() => undefined);   // a phone whose cache cannot be read still gets the network's answer
    const tag = (r) => String((r && r.headers && r.headers.get('etag')) || '').replace(/^W\//, '');
    let stored = null;
    const got = Promise.all([fetch(e.request, { cache: 'no-cache' }), cached]).then(([res, hit]) => {
      if (!res || !res.ok) return { res, whole: null };
      if (hit && tag(res) && tag(res) === tag(hit)) { try { if (res.body) res.body.cancel().catch(() => {}); } catch (x) {} return { res: hit, whole: null }; }
      const keep = res.clone(), last = res.clone();   // cloned before the page can start reading res
      stored = caches.open(CACHE).then((c) => c.put(e.request, keep)).catch(() => {});
      return { res, whole: last.blob() };
    });
    e.waitUntil(got.then((g) => g.whole).catch(() => {}).then(() => stored));
    e.respondWith(cached.then((hit) => {
      if (!hit) return got.then((g) => g.res, () => caches.match('./index.html'));
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(hit), FRESH_WAIT_MS);
        const give = (r) => { clearTimeout(timer); resolve(r); };
        got.then((g) => Promise.resolve(g.whole).then(() => give(g.res))).catch(() => give(hit));
      });
    }));
  } else {
    e.respondWith(
      caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }))
    );
  }
});

// #555 B2 (job 51, NOT LIVE): the "Your review is ready" notification of a server review. FCM delivers it as a push whose JSON carries
// notification {title, body} and data {kind, jobId}; it is shown here, and a tap opens the app at ?review=<jobId>, which opens that review.
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  const n = d.notification || {}, data = d.data || {};
  if (data.kind !== 'review-ready') return;
  e.waitUntil(self.registration.showNotification(n.title || 'Your review is ready', {body: n.body || '', icon: './icon-192.png', tag: 'review-' + (data.jobId || ''), data: {jobId: data.jobId || ''}}));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const id = (e.notification.data && e.notification.data.jobId) || '';
  const url = './?review=' + encodeURIComponent(id);
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then((cs) => {
    for (const c of cs) { if ('focus' in c) { c.postMessage({kind: 'review-ready', jobId: id}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
