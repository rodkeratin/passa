/* PASSA! service worker — house SW law:
   - NEVER intercept cross-origin or agent (PASSA door) traffic:
     the fetch handler returns early for anything not same-origin.
   - Documents: network-first. Static shell assets: cache-first
     with EXACT URL match (never ignoreSearch on data URLs —
     there are no data URLs here at all; the agent is another
     origin and is never touched).
   The shell precache makes PASSA! open offline from its own
   files. */
const CACHE = "passa-v121";
const SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=passa121",
  "./app.js?v=passa121",
  "./peerjs.min.js",
  "./qrcode.min.js",
  "./manifest.json?v=passa121",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* not ours: never intercept */
  if (e.request.method !== "GET") return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => caches.match("./index.html", { ignoreSearch: true })));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }))
  );
});
