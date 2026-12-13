/* Raj Ghat Field Guide — service worker (offline cache, stale-while-revalidate) */
const CACHE = "raj-ghat-field-guide-v10";
const CORE = [
  "/",
  "/en/",
  "/privacy/",
  "/terms/",
  "/cookies/",
  "/manifest.webmanifest",
  "/assets/raj-ghat-garden.svg",
  "/assets/raj-ghat-flame.svg",
  "/assets/raj-ghat-path.svg",
  "/assets/raj-ghat-mark.svg",
  "/assets/raj-ghat-paper-texture.svg",
  "/assets/raj-ghat-ochre-pattern.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const fetched = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
