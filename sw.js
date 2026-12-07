const CACHE_NAME = "prime131-wines-v179";
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/data.js",
  "./js/training-calendar.js",
  "./js/training-2026-11-w2.js",
  "./js/training-2026-11-w3.js",
  "./js/training-2026-11-w4.js",
  "./js/training-2026-11.js",
  "./js/training-2026-12-w1.js",
  "./js/training-2026-12-w2.js",
  "./js/training-2026-12-w3.js",
  "./js/training-2026-12-w4.js",
  "./js/training-2026-12-w5.js",
  "./js/training-2026-12.js",
  "./js/training-2027-01-w1.js",
  "./js/training-2027-01-w2.js",
  "./js/training-2027-01-w3.js",
  "./js/training-2027-01-w4.js",
  "./js/training-2027-01.js",
  "./js/training-2027-02-w1.js",
  "./js/training-2027-02-w2.js",
  "./js/training-2027-02-w3.js",
  "./js/training-2027-02-w4.js",
  "./js/training-2027-02.js",
  "./js/training-2027-03-w1.js",
  "./js/training-2027-03-w2.js",
  "./js/training-2027-03-w3.js",
  "./js/training-2027-03-w4.js",
  "./js/training-2027-03.js",
  "./js/training-2027-04-w1.js",
  "./js/training-2027-04-w2.js",
  "./js/training-2027-04-w3.js",
  "./js/training-2027-04-w4.js",
  "./js/training-2027-04-w5.js",
  "./js/training-2027-04.js",
  "./js/training-2027-05-w1.js",
  "./js/training-2027-05-w2.js",
  "./js/training-2027-05-w3.js",
  "./js/training-2027-05-w4.js",
  "./js/training-2027-05.js",
  "./js/training-2027-06-w1.js",
  "./js/training-2027-06-w2.js",
  "./js/training-2027-06-w3.js",
  "./js/training-2027-06-w4.js",
  "./js/training-2027-06.js",
  "./js/service-enhancement.js",
  "./js/banquet-service.js",
  "./js/config.js",
  "./js/auth.js",
  "./js/app.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/learning/wagyu-melt.jpg",
  "./images/learning/wagyu-marbling.jpg",
  "./images/learning/wagyu-table.jpg",
  "./images/learning/wagyu-plate.jpg",
  "./fonts/oswald-latin-500-normal.woff2",
  "./fonts/oswald-latin-600-normal.woff2",
  "./fonts/oswald-latin-700-normal.woff2",
  "./fonts/inter-latin-400-normal.woff2",
  "./fonts/inter-latin-500-normal.woff2",
  "./fonts/inter-latin-600-normal.woff2",
  "./fonts/inter-latin-700-normal.woff2",
  "./fonts/jetbrains-mono-latin-400-normal.woff2",
  "./fonts/jetbrains-mono-latin-500-normal.woff2",
  "./fonts/jetbrains-mono-latin-700-normal.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Audio and other Range requests go straight to the network: the browser
  // seeks with partial (206) responses, which the cache can't store.
  if (event.request.headers.has("range")) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
