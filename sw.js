// Luqma service worker: caches the app shell so it opens instantly and offline.
const CACHE = 'luqma-v15';
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/apple-touch-icon.png',
  '/onest-latin-wght-normal.woff2', '/aref-ruqaa-arabic-400-normal.woff2', '/aref-ruqaa-arabic-700-normal.woff2', '/zxing.min.js', '/foods.js', '/tajawal-arabic-400-normal.woff2', '/tajawal-arabic-500-normal.woff2', '/tajawal-arabic-700-normal.woff2', '/tajawal-arabic-800-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  // network first for the page, so updates arrive; cache as fallback
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(m => m || caches.match('/index.html')))
  );
});
