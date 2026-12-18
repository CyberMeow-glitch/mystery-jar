// The Mystery Jar service worker: keeps the app working offline.
// Change VERSION whenever you update any file, so phones fetch the new copy.
const VERSION = "mystery-jar-v2.4";
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./fonts/fonts.css",
  "./fonts/DMSerifDisplay.woff2",
  "./fonts/PlusJakartaSans.woff2",
  "./fonts/NotoKufiArabic.woff2",
  "./css/app.css",
  "./js/data.js",
  "./js/i18n.js",
  "./js/app.js",
  "./icons/icon.svg",
  "./icons/qr.png",
  "./privacy.html",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // Pages: try the network first so updates arrive, fall back to the saved copy offline.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put("./index.html", copy)); return res; })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  // Everything else: use the saved copy, fetch it if missing.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
