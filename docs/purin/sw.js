// Offline play: the core is cached on install, big music files the first time they are heard.
const V = 'purin-356849f726', FILES = ["./","app.js","audio/meta.json","audio/sfx.mp3","audio/voice.mp3","fonts/dela.woff2","fonts/dot.woff2","fonts/zen.woff2","icons/favicon-32.png","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","manifest.webmanifest","style.css"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('purin-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async (c) => { const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit; const r = await fetch(e.request); if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }));
});
