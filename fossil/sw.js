// ホーム画面のアプリ用: まずネットから新しいのを取り、つながらない時は前に取ったものを出す
const CACHE = 'kaseki-v3';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.startsWith('kaseki-')).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // ランキング（Google）は さわらない
  const u = new URL(req.url);
  if (/\/w\//.test(u.pathname) && u.searchParams.has('v')) { // 番号つきの 絵：中身が かわると 番号も かわるので、とってあれば 聞かずに 出す
    e.respondWith(caches.open(CACHE).then(async cc => {
      const hit = await cc.match(req); if (hit) return hit;
      const res = await fetch(req); if (res.ok) { const c = res.clone(); e.waitUntil(cc.delete(req, { ignoreSearch: true }).then(() => cc.put(req, c)).catch(() => {})); }
      return res;
    }));
    return;
  }
  // 毎回 サーバーに 新しいか 聞く（変わっていなければ すぐ おわる）。古いまま 遊ばないように
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(cc => cc.put(req, c)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
});
