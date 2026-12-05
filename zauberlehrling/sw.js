// Offline-Unterstützung für den Zauberlehrling (eigener Bereich im Unterordner)
const C = 'zauberlehrling-v5';
const F = ['./', 'index.html', 'style.css?v=5', 'story.js?v=5', 'english.js?v=5', 'subjects.js?v=5', 'app.js?v=5', 'worldmap.js?v=5', 'book.js?v=5', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(F))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('zauberlehrling-') && x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
