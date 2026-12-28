// 電波がなくても開けるように、アプリ本体だけを端末に控えておく(本はここでは扱わない)
const CACHE = 'epub-reader-10';
const FILES = ['./', 'unrar-worker.js', 'manifest.webmanifest', 'icon6-180.png', 'icon6-192.png', 'icon6-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('epub-reader-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  // 新しい版があればそちらを使い、つながらない・遅いときは控えを使う
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(key);
    // ブラウザに残った古い写しを使わず、公開先に新しい版がないか毎回たずねる
    const net = (e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request)).then(r => { if (r.ok) cache.put(key, r.clone()); return r; });
    if (!saved) return net;
    net.catch(() => {});
    return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(ok, 3000, saved))]);
  })());
});
