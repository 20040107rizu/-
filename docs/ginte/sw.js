// Offline play: the core is cached on install, big music files the first time they are heard.
const V = 'ginte-a34f9316e9', FILES = ["./","app.js","audio/after_full.mp3","audio/enc.mp3","audio/menu_full.mp3","audio/meta.json","audio/sfx.mp3","audio/title_full.mp3","audio/u1.mp3","audio/u2.mp3","audio/u3.mp3","audio/u4.mp3","audio/u5.mp3","audio/u6.mp3","audio/u7.mp3","audio/voice.mp3","data/cast.bin","data/cast.json","data/v-arena.webp","data/v-chika.webp","data/v-dome.webp","data/v-fes.webp","data/v-hall.webp","data/v-house.webp","data/v-space.webp","fonts/dela.woff2","fonts/dot.woff2","fonts/mk.woff2","fonts/zen.woff2","icons/favicon-32.png","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","manifest.webmanifest","style.css","tex/crowd.webp","tex/face.webp","tex/group.svg","tex/idol.webp","tex/logo.svg"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('ginte-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async (c) => { const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit; const r = await fetch(e.request); if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }));
});
