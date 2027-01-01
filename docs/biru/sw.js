// Offline play: the core is cached on install, big music files the first time they are heard.
const V = 'biru-928c7c7d2b', FILES = ["./","app.js","audio/a1_full.mp3","audio/a2_full.mp3","audio/a3_full.mp3","audio/a4_full.mp3","audio/a5_full.mp3","audio/a6_full.mp3","audio/aria_full.mp3","audio/meta.json","audio/record_full.mp3","audio/replay_full.mp3","audio/result_full.mp3","audio/sfx.mp3","audio/title_full.mp3","audio/voice.mp3","data/ao.bin","fonts/dela.woff2","fonts/dot.woff2","fonts/zen.woff2","icons/favicon-32.png","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","manifest.webmanifest","style.css","tex/crew.webp"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('biru-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async (c) => { const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit; const r = await fetch(e.request); if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }));
});
