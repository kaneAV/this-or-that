// Offline support: app files are cached on install and refreshed whenever the phone is online.
const CACHE = "tot-1.9.0-mx0zmpit";
const SHELL = ["./","app.js","covers.js","data.js","deeper.js","icon-180.png","icon-192.png","icon-512.png","index.html","love-deep.js","love-more.js","love-romance.js","manifest.webmanifest","more-media.js","more-questions.js","more-style-life.js","more-takes.js","new-categories.js","olivia-gaming.js","outside.js","personality.js","phone.js","styles.css","tests.js","whatif-fun.js","whatif-heavy.js","whatif-people.js","whatif-worlds.js","x3-big.js","x3-claude.js","x3-fun.js","x3-heavy.js","x3-love1.js","x3-love2.js","x3-people.js","x3-personality.js","x3-pools-design.js","x3-pools-last.js","x3-pools-love.js","x3-pools-media.js","x3-pools-pics1.js","x3-pools-pics2.js","x3-pools-text.js","x3-takes.js","x3-tests.js","x3-who.js","x3-worlds.js","x3-zz-dedupe.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return; // covers stream straight from the web
  e.respondWith(fetch(req).then((res) => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })));
});
