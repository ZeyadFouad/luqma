// Luqma service worker: the app opens from the phone, and only what really changed is downloaded.
// VER and LIST are written by tools/stamp.py.
const VER = '2f5257ab';
const LIST = ['/app.js?v=0c268a23', '/bodies/map.js?v=1b33fe9e', '/exercises.js?v=d933193f', '/face.js?v=b8a2537c', '/film.js?v=c7b30ba4', '/foods.js?v=cc396bbe', '/mascot.js?v=73802336', '/supabase.min.js?v=fda9d67f', '/zxing.min.js?v=d7cc8f69', '/fraunces-latin-900-normal.woff2', '/gloock-latin-400-normal.woff2', '/ibm-plex-sans-latin-400-normal.woff2', '/ibm-plex-sans-latin-500-normal.woff2', '/ibm-plex-sans-latin-600-normal.woff2', '/ibm-plex-sans-latin-700-normal.woff2', '/tajawal-arabic-400-normal.woff2', '/tajawal-arabic-500-normal.woff2', '/tajawal-arabic-700-normal.woff2', '/tajawal-arabic-800-normal.woff2', '/bodies/male-back-dark.webp', '/bodies/male-back-light.webp', '/bodies/male-front-dark.webp', '/bodies/male-front-light.webp'];
const PAGE = 'luqma-page-' + VER, FILES = 'luqma-files', FILM = 'luqma-film', PICS = 'luqma-pics', KEEP = [PAGE, FILES, FILM, PICS];
const path = r => { const u = new URL(r.url || r); return u.pathname + u.search; };

self.addEventListener('install', e => e.waitUntil((async () => {
  const f = await caches.open(FILES), have = new Set((await f.keys()).map(path));
  await Promise.all(LIST.filter(u => !have.has(u)).map(u => f.add(u)));                    // new and changed files only
  const p = await caches.open(PAGE);
  await p.addAll([new Request('/', { cache: 'reload' }), '/manifest.webmanifest', '/icon-192.png', '/apple-touch-icon.png']);
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (!KEEP.includes(k)) await caches.delete(k);
  const f = await caches.open(FILES), now = new Set(LIST);
  for (const r of await f.keys()) if (!now.has(path(r))) await f.delete(r);
  await self.clients.claim();
})()));

const kept = (name, key, q) => caches.open(name).then(async c => (await c.match(key)) || fetch(q).then(r => { if (r.ok) c.put(key, r.clone()); return r; }));
const within = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('slow')), ms))]);
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname.endsWith('.mp4')) return; // the welcome film keeps its own copy (film.js)
  // Rumanah's pictures, fonts and stamped files (?v=) never change under the same name: once they are on the phone they come from there
  if (/^\/w\/.+\.(webp|jpg)$/.test(u.pathname)) return e.respondWith(kept(PICS, u.pathname, q));
  if (u.searchParams.has('v') || /\.woff2$|^\/bodies\/.+\.webp$/.test(u.pathname)) return e.respondWith(kept(FILES, u.pathname + u.search, q));
  // the page: the newest one if it answers within a second and a half, otherwise the one on the phone. Small things like icons come
  // from the phone straight away. Either way the newest is kept for next time
  const page = q.mode === 'navigate', key = page ? '/' : u.pathname;
  const net = fetch(q).then(r => { if (r.ok && !r.redirected) { const copy = r.clone(); e.waitUntil(caches.open(PAGE).then(c => c.put(key, copy))); } return r; });
  const mine = () => caches.match(key, { ignoreSearch: true });
  e.respondWith(page ? within(net, 1500).catch(async () => (await mine()) || net) : mine().then(m => m || net));
  e.waitUntil(net.catch(() => {}));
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
