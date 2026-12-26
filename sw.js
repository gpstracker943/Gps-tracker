const C = 'nav-v1';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll([
    './',
    'index.html',
        'https://unpkg.com',
    'https://unpkg.com'

  ])));
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.url.includes('tile.openstreetmap')) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    const cl = res.clone();
    caches.open(C).then(c => c.put(e.request, cl));
    return res;
  }).catch(() => caches.match('index.html'))));
});
