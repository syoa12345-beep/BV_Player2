// BV MV Player 서비스워커 — 폰/PC에서 "앱 설치"가 가능하게 하고, 오프라인에서도 켜지게 함
const C = 'bvmv-v1';
const CORE = ['./BV_MV_Player.html', './app/manifest.webmanifest', './app/icon-192.png', './app/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(CORE).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // 항상 최신 우선, 인터넷이 없으면 저장본
  e.respondWith(fetch(r).then(res => {
    if (res && res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match('./BV_MV_Player.html'))));
});
