// The app's service worker
// app code (app.js, index.html, navigations): NETWORK-FIRST so updates land immediately when online.
// static assets (icons, wasm, manifest): cache-first (fast, and the 7MB engine isn't re-downloaded).
// IMPORTANT: only same-origin GETs are handled. Cross-origin requests (Firestore realtime,
// Firebase SDK on gstatic, Lichess/Chess.com APIs) pass straight to the network untouched —
// intercepting them breaks Firestore's live connection and forces slow polling.
const CACHE = 'chess-trainer-v5';   // #550 ERR-03: v5 keeps the engine
const FRESH_WAIT_MS = 3000;   // #550 ERR-09, #557 SP4: how long app code may take to arrive WHOLE before a cached copy is served
// #557 WB12 (batch 18, B12; jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23, story US-R326): THE APP IS KEPT FIRST, THE REST BEHIND IT. The
// install was one step with the 7 MB engine in it, so a first visit cut short on a slow line kept nothing at all. It now stores, all or nothing, what the app
// needs to open: Home, the lessons, the puzzles and the drills. What comes behind it is stored file by file (keepRest), asked for by the page at every open (a
// message, kind 'keep'; index.html) and by every page this worker hands out. What is there is not asked for again, what did not arrive is asked for at the next
// open, and a file that fails stops nothing.
const ASSETS = ['./','./index.html','./app.js','./lessons.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
// #550 ERR-02/ERR-03 (errors-offline check, 12 Nov): the Stockfish engine is kept after the first visit too, or a review with no network is graded without it.
// An engine under the same name is not asked for again: a new one needs a new name, or CACHE a new number.
const ENGINE = ['./stockfish-18-lite-single.js','./stockfish-18-lite-single.wasm'];
// #557 WB3 (batch 18, B15) and HM15 (jobs/legal-links-open-with-no-network-2026-12-23): the five pages of text open with no network. Behind a new build they are
// asked for again (keepPages), so a kept page is never older than the app beside it.
const PAGES = ['./support.html','./privacy.html','./terms.html','./refund.html','./delete-account.html'];
const keep = (c, u) => fetch(u, { cache: 'no-cache' }).then((r) => (r && r.ok) ? c.put(u, r) : null).catch(() => {});
const keepPages = () => caches.open(CACHE).then((c) => Promise.all(PAGES.map((u) => keep(c, u)))).catch(() => {});
let resting = null;   // one round at a time
const keepRest = () => resting || (resting = caches.open(CACHE).then((c) => Promise.all(PAGES.concat(ENGINE).map((u) => c.match(u).then((hit) => hit ? null : keep(c, u)).catch(() => {}))))
  .catch(() => {}).then(() => { resting = null; }));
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
  return (url.pathname === OWN || url.pathname === OWN + 'index.html') ? caches.match('./index.html').then((r) => r || say(), say) : say();
};

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('message', (e) => { if (e.data && e.data.kind === 'keep') e.waitUntil(keepRest()); });

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== ALERTS /* ON6: who turned alerts on at this phone */).map((k) => caches.delete(k))))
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
  if (e.request.mode === 'navigate') e.waitUntil(keepRest());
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
      const build = !!hit && url.pathname.endsWith('/app.js');   // another app.js than the one kept: a new build
      stored = caches.open(CACHE).then((c) => c.put(e.request, keep).then(() => build ? keepPages() : null)).catch(() => {});
      return { res, whole: last.blob() };
    });
    e.waitUntil(got.then((g) => g.whole).catch(() => {}).then(() => stored));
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
// ON6 (#557 batch 18, NOT LIVE; jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23, his answer A to question 279): THE ALERTS. The same
// road carries "Your move" (data.kind 'move', data.code the game), "<name> challenges you" ('ask', the game) and a friend request ('request').
//  - EVERY PUSH SHOWS SOMETHING. A push that shows nothing costs an iPhone its permission (Apple: "Safari doesn't support invisible push
//    notifications ... If you don't, Safari revokes the push notification permission for your site"), so whether an alert is wanted at all is decided
//    where it is sent (functions/alerts.js), never by dropping it here; a message this worker does not know is shown with the words it carries.
//  - AT MOST ONE A GAME: an alert's tag is its game, and the one still waiting for that game is closed before the newer one is shown (the tag alone
//    replaces it where the system honours tags; closing it does not rely on that).
//  - AN ALERT FOR AN ACCOUNT THAT IS NO LONGER SIGNED IN HERE IS NOT SHOWN. The page keeps who turned alerts on at this phone in the cache ALERTS
//    (index.html alertsOwner: the account's ID, or '' once it signed out). An alert addressed to somebody else says only that alerts are off here;
//    and when nobody is signed in, the phone takes itself off the push service, so nothing more is sent to it. With no record at all the alert is shown.
//  - A TAP opens the game (./?g=<code>, the invite link's own road: his seat if he has one, the free seat of a challenge) or Friends (./?friends=1).
//    An app that is open is told instead (a message of kind 'alert') and brought to the front.
const ALERTS = 'ct-alerts';   // not swept at activate (see there): it outlives every version of CACHE
const OWNER = './__alerts-owner';
const owner = () => caches.open(ALERTS).then((c) => c.match(OWNER)).then((r) => (r ? r.text() : null)).catch(() => null);
const ICON = './icon-192.png';
const tagOf = (data) => (data.kind === 'request' ? 'req' : (data.code ? 'g-' + data.code : 'alert-' + (data.kind || 'x')));
const showAlert = (n, data) => owner().then((own) => {
  if (data.to && own !== null && own !== data.to) {
    const off = () => self.registration.showNotification('Alerts are off on this phone', {body: 'Sign in and turn them on again under Menu, Alerts.', icon: ICON, tag: 'alerts-off', data: {kind: 'off'}});
    if (own !== '') return off();
    return self.registration.pushManager.getSubscription().then((s) => (s ? s.unsubscribe() : null)).catch(() => {}).then(off);
  }
  const tag = tagOf(data);
  return self.registration.getNotifications({tag}).then((old) => { old.forEach((o) => o.close()); }).catch(() => {})
    .then(() => self.registration.showNotification(n.title || data.title || 'Open the app', {body: n.body || data.body || '', icon: ICON, tag, renotify: true,
      data: {kind: data.kind || '', code: data.code || ''}}));
});
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  const n = d.notification || {}, data = d.data || {};
  if (data.kind === 'review-ready') { e.waitUntil(self.registration.showNotification(n.title || 'Your review is ready', {body: n.body || '', icon: ICON, tag: 'review-' + (data.jobId || ''), data: {jobId: data.jobId || ''}})); return; }
  e.waitUntil(showAlert(n, data));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const nd = e.notification.data || {};
  const alert = nd.kind !== undefined;   // an alert carries its kind; the review's notification carries its job
  const id = nd.jobId || '';
  const url = !alert ? './?review=' + encodeURIComponent(id)
    : ((nd.kind === 'move' || nd.kind === 'ask') && nd.code) ? './?g=' + encodeURIComponent(nd.code) : nd.kind === 'request' ? './?friends=1' : './';
  const msg = alert ? {kind: 'alert', open: nd.kind, code: nd.code || ''} : {kind: 'review-ready', jobId: id};
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then((cs) => {
    for (const c of cs) { if ('focus' in c) { c.postMessage(msg); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
