const CACHE_NAME = "criss-spa-v1";
const FILES = [
 "./",
 "./index.html",
 "./logo_criss_spa.png",
 "./manifest.json"
];

self.addEventListener("install", event => {
 event.waitUntil(
  caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
 );
});

self.addEventListener("fetch", event => {
 event.respondWith(
  caches.match(event.request).then(response => response || fetch(event.request))
 );
});