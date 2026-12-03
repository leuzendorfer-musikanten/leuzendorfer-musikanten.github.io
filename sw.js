/* LdM Termintool – Service Worker der Startseite.
   Bewusst minimal: Seiten immer frisch aus dem Netz (kein Zwischenspeicher für index.html,
   damit neue Startseiten-Versionen sofort greifen). Nur ohne Netz kommt offline.html.
   Das eingebettete Apps Script (script.google.com) wird nicht angefasst. */
const CACHE = 'ldm-offline-v1';
const OFFLINE = ['offline.html', 'logo.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(OFFLINE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => caches.match('offline.html')));
});
