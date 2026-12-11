// Service worker: lưu toàn bộ tệp lần đầu mở, sau đó chạy offline.
const CACHE = "pibox-sanhop-v3.1.0-8222b6dc";
const FILES = ["./","index.html","app.js","styles.css","manifest.webmanifest","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/logo-96.png","icons/logo-mark.png","icons/maskable-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then((hit) => hit || fetch(r).then((res) => {
    const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); return res;
  }).catch(() => caches.match("index.html"))));
});
