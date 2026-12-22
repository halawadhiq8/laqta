/* لقطة: يخلي الموقع يفتح حتى بدون نت. نجيب الجديد من النت أول، وإذا ما فيه نت ناخذ النسخة المحفوظة */
const C = 'laqta-v45';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('laqta-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if(e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/test/')) return;
  e.respondWith(fetch(e.request, {cache:'no-cache'}).then(r => { if(r.ok){ const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch:true})));
});
