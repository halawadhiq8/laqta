/* لقطة: يخلي التطبيق يفتح بسرعة وحتى بدون نت.
   - الصفحة نفسها: نجيبها من النت، وإذا تأخر النت أكثر من ٢٫٥ ثانية نفتح النسخة المحفوظة على طول.
   - الملفات اللي فيها رقم نسخة (?v=): ما تتغير أبداً، فناخذها من الجهاز مباشرة.
   - باقي الملفات (خطوط، صور، خرائط): نعطي المحفوظة فوراً ونحدّثها من النت بالخلفية. */
const C = 'laqta-v57';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('laqta-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const put = (req, r) => { if(r && r.ok && r.type === 'basic'){ const c = r.clone(); caches.open(C).then(x => x.put(req, c)).catch(() => {}); } return r; };
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if(req.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/test/') || req.headers.has('range')) return;
  if(req.mode === 'navigate'){
    e.respondWith((async () => {
      const net = fetch(req, {cache:'no-cache'}).then(r => put(req, r));
      const cached = (await caches.match(req, {ignoreSearch:true})) || (await caches.match('./'));
      if(!cached) return net;
      e.waitUntil(net.catch(() => {}));
      return Promise.race([net.catch(() => cached), new Promise(ok => setTimeout(() => ok(cached), 2500))]);
    })());
    return;
  }
  if(/[?&]v=/.test(u.search)){
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(x => put(req, x))));
    return;
  }
  e.respondWith(caches.match(req).then(r => {
    const net = fetch(req, {cache:'no-cache'}).then(x => put(req, x));
    if(r){ e.waitUntil(net.catch(() => {})); return r; }
    return net;
  }));
});
