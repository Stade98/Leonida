// Leonida: funziona anche senza rete. Aggiorna il numero di versione a ogni pubblicazione.
const V = 'leonida-v18';
const CORE = ['./', 'index.html', 'styles.css', 'glyphs.js', 'core.js', 'sky.js', 'intro.js', 'f/leonida.woff2', 'f/familjen.woff2', 'f/kit.m4a', 'f/open.m4a', 'sound.js', 'motion.js', 'cars.js', 'who.js', 'tiles.js', 'map.js', 'views.js', 'app.js', 'data.js', 'sync.js', 'map.json', 'mappa/0.json', 'mappa/nomi.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('leonida-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin && u.pathname.startsWith(new URL(self.registration.scope).pathname)) {
    // caratteri, suoni e pezzi di mappa cambiano solo con la versione: prima la copia salvata
    if (u.pathname.includes('/mappa/')) { e.respondWith(caches.open(V).then(x => x.match(e.request).then(m => m || fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) x.put(e.request, r.clone()); return r; })))); return; }
    if (u.pathname.includes('/f/')) { e.respondWith(caches.match(u.pathname, { ignoreSearch: true }).then(m => m || fetch(e.request.url))); return; }
    // prima la rete per il codice (così gli aggiornamenti arrivano subito), poi la copia salvata
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
  }
});
