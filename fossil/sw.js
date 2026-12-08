// ホーム画面のアプリ用: まずネットから新しいのを取り、つながらない時は前に取ったものを出す
const CACHE = 'kaseki-v2';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // ランキング（Google）は さわらない
  // 毎回 サーバーに 新しいか 聞く（変わっていなければ すぐ おわる）。古いまま 遊ばないように
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(cc => cc.put(req, c)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
});
