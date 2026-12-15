const CACHE_NAME = "novena-aguinaldos-2026-v18";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/pesebre_espera.jpg",
  "./assets/anunciacion_maria.jpg",
  "./assets/visitacion_isabel.jpg",
  "./assets/san_jose_sueno.jpg",
  "./assets/camino_belen.jpg",
  "./assets/paz_belen.jpg",
  "./assets/humildad_belen.jpg",
  "./assets/pastores_noche.jpg",
  "./assets/sagrada_familia.jpg",
  "./assets/nino_jesus.jpg",
  "./assets/gozos_familia.jpg",
  "./assets/lema_luz.jpg",
  "./assets/signo_vela.jpg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/videos/dia1.vtt"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const req = event.request;
  // Nunca interceptar peticiones Range ni archivos multimedia/PDF (requieren HTTP 206 nativo del servidor)
  if (req.headers.has("range") || req.destination === "video" || req.destination === "audio") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\.(mp4|webm|m4a|mp3|wav|ogg|pdf)$/i.test(url.pathname)) return;

  const isFreshDoc =
    req.mode === "navigate" ||
    req.destination === "document" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("index.html") ||
    url.pathname.endsWith("manifest.json");

  if (isFreshDoc) {
    event.respondWith(
      fetch(new Request(req.url, { cache: "no-store" }))
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return resp;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
