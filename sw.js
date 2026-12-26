const C = 'nav-v2';
const L_URL = 'https://' + 'https://unpkg.com';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll([
    './',
    'index.html',
    'manifest.json',
    L_URL + 'leaflet.css',
    L_URL + 'leaflet.js'
  ])));
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.url.includes('openstreetmap')) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    const cl = res.clone();
    caches.open(C).then(c => c.put(e.request, cl));
    return res;
  }).catch(() => caches.match('index.html'))));
});
