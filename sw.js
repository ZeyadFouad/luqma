// Luqma service worker: caches the app shell so it opens instantly and offline.
const CACHE = 'luqma-v56', FILM = 'luqma-film', PICS = 'luqma-pics';
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/apple-touch-icon.png', '/mascot.js', '/film.js', '/face.js', '/w/face-1.webp', '/fraunces-latin-900-normal.woff2',
  '/ibm-plex-sans-latin-400-normal.woff2', '/ibm-plex-sans-latin-500-normal.woff2', '/ibm-plex-sans-latin-600-normal.woff2', '/ibm-plex-sans-latin-700-normal.woff2', '/gloock-latin-400-normal.woff2', '/zxing.min.js', '/supabase.min.js', '/foods.js', '/exercises.js', '/bodies/map.js', '/bodies/male-front-light.webp', '/bodies/male-back-light.webp', '/bodies/male-front-dark.webp', '/bodies/male-back-dark.webp', '/tajawal-arabic-400-normal.woff2', '/tajawal-arabic-500-normal.woff2', '/tajawal-arabic-700-normal.woff2', '/tajawal-arabic-800-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FILM && k !== PICS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname.endsWith('.mp4')) return; // the welcome film keeps its own copy (film.js)
  // Rumanah's pictures never change under the same name: once they are on the phone they come from there
  if (/^\/w\/.+\.(webp|jpg)$/.test(u.pathname)) {
    e.respondWith(caches.open(PICS).then(c => c.match(u.pathname).then(m => m || fetch(e.request).then(r => { if (r.ok) c.put(u.pathname, r.clone()); return r; }))).catch(() => caches.match(u.pathname)));
    return;
  }
  // network first for the page, so updates arrive; cache as fallback
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(m => m || caches.match('/index.html')))
  );
});

// ---- notifications ----
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Luqma', {
    body: d.body || '', tag: d.tag || 'luqma', icon: '/icon-192.png', badge: '/icon-192.png', data: { url: d.url || '/' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.navigate ? c.navigate(url).catch(() => {}) : 0; return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
