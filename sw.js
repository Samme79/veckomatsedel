const CACHE = "veckomatsedel-v8";
const FILER = ["./", "index.html", "style.css", "app.js", "recept.js", "naring.js", "plan.js", "manifest.json", "icon.svg"];

self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILER))));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => e.respondWith(
  fetch(e.request).then(r => r.ok ? r : caches.match(e.request).then(c => c || r))
    .catch(() => caches.match(e.request))));
