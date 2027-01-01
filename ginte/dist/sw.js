// Offline play: the core is cached on install, big music files the first time they are heard.
const V = 'ginte-ce327a8b48', FILES = ["./","app.js","data/cast.bin","data/cast.json","fonts/dela.woff2","fonts/dot.woff2","fonts/mk.woff2","fonts/zen.woff2","manifest.webmanifest","style.css","tex/crowd.webp","tex/face.webp","tex/group.svg","tex/idol.webp","tex/logo.svg"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('ginte-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async (c) => { const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit; const r = await fetch(e.request); if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }));
});
