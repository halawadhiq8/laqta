/* لقطة — قسم «خرائط»: ١٠٠ موشن خرائط حقيقية (السعودية ومناطقها الـ١٣ ومحافظاتها الـ١٤٧ + الكويت ومحافظاتها الست)
   منها ٢٠ سينمائي على تضاريس 3D حقيقية. البيانات بمجلد maps/ وتشتغل بدون نت:
   geo.json حدود (geoBoundaries + Natural Earth) · sat.jpg قمر صناعي (NASA Blue Marble) · relief.jpg و height.png تضاريس (AWS Terrain Tiles). */
(function () {
  const SRC = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || '';
  const NAMES = {"reg":[["المنطقة الشرقية","Eastern"],["نجران","Najran"],["الحدود الشمالية","Northern Borders"],["حائل","Hayel"],["الرياض","Riyadh"],["عسير","Asir"],["مكة المكرمة","Makkah"],["تبوك","Tabuk"],["المدينة المنورة","Al Madinah"],["القصيم","Al-Qassim"],["الباحة","Al Bahah"],["جازان","Jazan"],["الجوف","Al Jawf"]],"kwt":[["الأحمدي","Ahmadi"],["العاصمة","Al Asimah"],["الفروانية","Farwaniya"],["حولي","Hawalli"],["الجهراء","Jahra"],["مبارك الكبير","Mubarak Al-Kabeer"]],"gov":[["الخبر","Al Khubar"],["بقيق","Abqaiq"],["الأحساء","Al Ahsa"],["العديد","Al Udayd"],["النعيرية","Al Nuayriyah"],["القطيف","Al Qatif"],["رأس تنورة","Ras Tannurah"],["الجبيل","Al Jubayl"],["الخفجي","Al Khafji"],["حفر الباطن","Hafar Al Batin"],["قرية العليا","Qaryah Al Ulya"],["عيون الجواء","Uyun Al Jiwa"],["المذنب","Al Midhnab"],["الأسياح","Al Asyah"],["رياض الخبراء","Riyadh Al Khabra"],["عنيزة","Unayzah"],["عقلة الصقور","Uqlat As Suqur"],["النبهانية","An Nabhaniyah"],["البدائع","Al Badai"],["البكيرية","Al Bukayriyah"],["ضرية","Dariyah"],["بريدة","Buraydah"],["الرس","Ar Rass"],["الشماسية","Ash Shimasiyah"],["موقق","Mawqaq"],["بقعاء","Baqa"],["حائل","Hail"],["الشنان","Ash Shinan"],["السليمي","As Sulaymi"],["الحائط","Al Hait"],["سميراء","Simira"],["الشملي","Ash Shamli"],["الغزالة","Al Ghazalah"],["رفحاء","Rafha"],["عرعر","Arar"],["طريف","Turayf"],["العويقيلة","Al Uwayqilah"],["سكاكا","Sakaka"],["القريات","Al Qurayyat"],["طبرجل","Tubarjal"],["دومة الجندل","Dawamat Al Jandal"],["أملج","Umluj"],["تيماء","Tayma"],["الوجه","Al Wajh"],["ضباء","Duba"],["البدع","Al Bad"],["تبوك","Tabuk"],["حقل","Haqil"],["مرات","Marat"],["وادي الدواسر","Wadi Ad Dawasir"],["ثادق","Thadiq"],["الدرعية","Ad Diriyah"],["الدلم","Ad Dilam"],["ضرما","Duruma"],["الغاط","Al Ghat"],["السليل","As Sulayyil"],["حوطة بني تميم","Hawtat Bani Tamim"],["المزاحمية","Al Muzahimiyah"],["حريملاء","Huraymila"],["القويعية","Al Quwayiyah"],["الأفلاج","Al Aflaj"],["الزلفي","Az Zulfi"],["المجمعة","Al Majmaah"],["الخرج","Al Kharj"],["شقراء","Shaqra"],["الحريق","Al Hariq"],["الرياض","Riyadh"],["الدوادمي","Ad Duwadimi"],["الرين","Ar Rayn"],["رماح","Rumah"],["عفيف","Afif"],["خباش","Khubash"],["ثار","Thar"],["نجران","Najran"],["يدمة","Yadamah"],["شرورة","Sharurah"],["بدر الجنوب","Badr Al Janub"],["حبونا","Hubuna"],["المدينة المنورة","Al Madinah Al Munawwarah"],["المهد","Al Mahd"],["ينبع","Yanbu"],["الحناكية","Al Hinakiyah"],["خيبر","Khaybar"],["العلا","Al Ula"],["العيص","Al Is"],["وادي الفرع","Wadi Al Fara"],["بدر","Badr"],["الكامل","Al Kamil"],["مكة المكرمة","Makkah Al Mukarramah"],["القنفذة","Al Qunfudhah"],["جدة","Jiddah"],["خليص","Khulays"],["تربة","Turubah"],["الجموم","Al Jumum"],["رابغ","Rabigh"],["الليث","Al Lith"],["رنية","Ranyah"],["الخرمة","Al Khurmah"],["بحرة","Bahrah"],["ميسان","Maysan"],["العرضيات","Al Ardiyat"],["أضم","Adam"],["بلجرشي","Biljurashi"],["الحجرة","Al Hajrah"],["المخواة","Al Mukhwah"],["قلوة","Qilwah"],["العقيق","Al Aqiq"],["القرى","Al Qara"],["بني حسن","Bani Hasan"],["المندق","Al Mandaq"],["الباحة","Al Bahah"],["فرعة غامد الزناد","Farat Ghamid Az Zinad"],["الحرث","Al Harth"],["ضمد","Damad"],["فيفاء","Fayfa"],["صامطة","Samtah"],["فرسان","Farasan"],["الدرب","Ad Darb"],["صبيا","Sabya"],["أحد المسارحة","Ahad Al Masarihah"],["العيدابي","Al Aydabi"],["الريث","Ar Rayth"],["الطوال","At Tuwal"],["جازان","Jazan"],["هروب","Harub"],["الدائر","Ad Dair"],["العارضة","Al Aridah"],["أبو عريش","Abu Arish"],["بيش","Baysh"],["ظهران الجنوب","Zahran Al Janub"],["أحد رفيدة","Ahad Rufaydah"],["تثليث","Tathlith"],["أبها","Abha"],["طريب","Tarib"],["بيشة","Bishah"],["محايل","Muhayil"],["البرك","Al Birk"],["الحرجة","Al Harjah"],["بلقرن","Balqarn"],["بارق","Bariq"],["المجاردة","Al Majardah"],["النماص","An Namas"],["سراة عبيدة","Sarat Abidah"],["رجال ألمع","Rijal Al Ma"],["تنومة","Tanumah"],["خميس مشيط","Khamis Mushayt"],["الطائف","Al Taif"]]};
  function add(G) {
    const K = G.K7, { box, drop, nod, at, disc, ring, lin, seg, ico, over, mix, wid, TAU, EN } = K, { clamp, E, hexA, rr, rnd } = G.H, { fam, rows, AR, pad, pill, glass, corners } = G.K10, PI = Math.PI, W = 1080, H = 1920;
    const BASE = SRC ? new URL('../maps/', SRC).href : 'maps/';
    const KX = Math.cos(24 * PI / 180), LON0 = 28, LAT1 = 42, MW = 36 * KX, MH = 38;
    const P = (lon, lat) => [(lon - LON0) * KX, LAT1 - lat];
    const RF = { x: 0, y: 0, w: W, h: H };

    // ---------------------------------------------------------------- تحميل البيانات (مرة وحدة)
    const M = { ok: false, ing: null, img: {}, idx: new Map() };
    const norm = s => String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064B-\u0652]/g, '').replace(/^(محافظه|منطقه|مدينه)\s+/, '').replace(/^ال/, '').replace(/[-_'’]/g, ' ').replace(/\s+/g, ' ').trim();
    const path2 = f => { if (f.P2) return f.P2; const p = new Path2D(); f.p.forEach(r => { for (let i = 0; i < r.length; i += 2) { const [x, y] = P(r[i] / 1000, r[i + 1] / 1000); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); }); return (f.P2 = p); };
    M.load = () => M.ing || (M.ing = (async () => {
      const im = f => new Promise(res => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => { M.img[f] = i; res(); }; i.onerror = () => res(); i.src = BASE + f; });
      const [g] = await Promise.all([fetch(BASE + 'geo.json').then(r => r.json()), im('sat.jpg'), im('relief.jpg'), im('height.png')]);
      M.geo = g; const put = (k, o) => { k = norm(k); if (k && !M.idx.has(k)) M.idx.set(k, o); };
      g.city.forEach(([ar, en, lon, lat, kd]) => { const o = { ar, en, lon, lat, kd }; put(ar, o); put(en, o); });
      g.kwt.forEach(f => { const o = { ar: f.ar, en: f.en, lon: f.c[0], lat: f.c[1], f }; put(f.ar, o); put(f.en, o); });
      g.gov.forEach(f => { const o = { ar: f.ar, en: f.en, lon: f.c[0], lat: f.c[1], f }; put(f.ar, o); put(f.en, o); });
      g.reg.forEach(f => { const o = { ar: f.ar, en: f.en, lon: f.c[0], lat: f.c[1], f }; put(f.ar, o); put(f.en, o); put('منطقه ' + f.ar, o); });
      g.nb.forEach(f => { const o = { ar: f.ar, en: f.en, lon: f.c[0], lat: f.c[1], f }; put(f.ar, o); put(f.en, o); });
      const h = M.img['height.png']; if (h) { const cv = document.createElement('canvas'); cv.width = h.width; cv.height = h.height; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(h, 0, 0); const d = x.getImageData(0, 0, h.width, h.height).data, a = new Float32Array(h.width * h.height); for (let i = 0; i < a.length; i++) { const v = d[i * 4]; a[i] = v ? Math.pow((v - 1) / 254, 2) * 3000 : -40; } M.hm = { w: h.width, h: h.height, a, r: .03 }; }
      M.ok = true;
    })().catch(e => { M.ing = null; throw e; }));
    G.MAPS = { load: M.load, get ready() { return M.ok; }, find: s => find(s) };
    if (typeof window !== 'undefined') setTimeout(() => M.load().catch(() => {}), 2500);
    const ready = () => M.ok || (M.load().catch(() => {}), false);
    const wait = (c, full) => { const x = full ? W / 2 : 0, y = full ? H / 2 : 0, a = (Date.now() / 260) % TAU; ring(c, x, y, 46, 'rgba(255,255,255,.18)', 9); ring(c, x, y, 46, '#FFFFFF', 9, a, a + 1.6); };

    // متر فوق سطح البحر عند نقطة (درجات)
    const elev = (lon, lat) => { const h = M.hm; if (!h) return 0; const fx = (lon - LON0) / h.r - .5, fy = (LAT1 - lat) / h.r - .5, x = clamp(Math.floor(fx), 0, h.w - 2), y = clamp(Math.floor(fy), 0, h.h - 2), u = clamp(fx - x, 0, 1), v = clamp(fy - y, 0, 1), A = h.a; return A[y * h.w + x] * (1 - u) * (1 - v) + A[y * h.w + x + 1] * u * (1 - v) + A[(y + 1) * h.w + x] * (1 - u) * v + A[(y + 1) * h.w + x + 1] * u * v; };

    // ---------------------------------------------------------------- البحث عن مكان بالاسم أو بالإحداثيات
    function find(s) {
      s = String(s || '').trim(); if (!s || !M.ok) return null;
      const m = s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/،/g, ',').match(/^(-?\d+(?:\.\d+)?)\s*[°NnSsEe]?\s*[, ]\s*(-?\d+(?:\.\d+)?)/);
      if (m) { let a = +m[1], b = +m[2]; if (a > b) [a, b] = [b, a]; return { ar: s, en: s, lat: a, lon: b, n: s }; }
      const k = norm(s); let o = M.idx.get(k);
      if (!o && k.length >= 3) for (const [kk, v] of M.idx) if (kk.startsWith(k) || k.startsWith(kk) && kk.length >= 3) { o = v; break; }
      return o ? Object.assign({}, o, { n: s }) : null;
    }
    const stops = s => String(s || '').split(/\n|→|←|-{2,}|>/).map(x => find(x)).filter(Boolean);
    const nm = (o, p) => !o ? '' : p.lb === 'en' ? (o.en || o.n) : (o.n && AR.test(o.n) ? o.n : o.ar || o.n);
    const km = (a, b) => { const r = PI / 180, d1 = (b.lat - a.lat) * r, d2 = (b.lon - a.lon) * r, q = Math.sin(d1 / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(d2 / 2) ** 2; return 6371 * 2 * Math.atan2(Math.sqrt(q), Math.sqrt(1 - q)); };
    const fmt = n => Math.round(n).toLocaleString('en-US');

    // ---------------------------------------------------------------- مناطق للاختيار
    const AREAS = {}; const AREN = {};
    if (NAMES) { NAMES.reg.forEach(([ar, en], i) => { const l = /^المنطقة/.test(ar) ? ar : 'منطقة ' + ar; AREAS['r' + i] = l; EN[l] = en + ' Region'; }); NAMES.kwt.forEach(([ar, en], i) => { const l = 'الكويت · ' + ar; AREAS['k' + i] = l; EN[l] = 'Kuwait · ' + en; }); NAMES.gov.forEach(([ar, en], i) => { const l = 'محافظة ' + ar; AREAS['g' + i] = l; EN[l] = en + ' Governorate'; }); }
    const areaF = key => { if (!M.ok) return null; const t = String(key || 'r4'), i = +t.slice(1); const L = t[0] === 'g' ? M.geo.gov : t[0] === 'k' ? M.geo.kwt : M.geo.reg; return L[i] || M.geo.reg[4]; };
    const areaByName = s => { const o = find(s); return o && o.f ? o.f : null; };

    // ---------------------------------------------------------------- رسم الخريطة ٢D
    const STY = {
      sat: { img: 'sat.jpg', sea: '#0A2D52', bd: 'rgba(255,255,255,.42)', nbB: 'rgba(255,255,255,.25)', ink: '#FFFFFF', dark: 1 },
      rel: { img: 'relief.jpg', sea: '#1C4862', bd: 'rgba(70,40,20,.55)', nbB: 'rgba(70,40,20,.35)', ink: '#FFFFFF', dark: 1 },
      dark: { sea: '#071014', nb: '#111B1F', land: '#1A2A30', bd: 'rgba(130,180,190,.42)', nbB: 'rgba(130,180,190,.2)', ink: '#FFFFFF', dark: 1 },
      light: { sea: '#CBE1E9', nb: '#E9E3D6', land: '#F8F5EE', bd: '#B5AA95', nbB: '#CFC5B2', ink: '#1B1A17' },
      paper: { sea: '#C9BA90', nb: '#E3D2A8', land: '#EFE0BA', bd: '#8B6B43', nbB: 'rgba(139,107,67,.55)', ink: '#3A2A16', paper: 1 },
      blue: { sea: '#0F3463', nb: '#14427A', land: '#1A4E8C', bd: 'rgba(255,255,255,.75)', nbB: 'rgba(255,255,255,.35)', ink: '#FFFFFF', dark: 1, grid: 1 },
      night: { sea: '#02060C', nb: '#070E16', land: '#0C1622', bd: 'rgba(94,200,255,.35)', nbB: 'rgba(94,200,255,.15)', ink: '#FFFFFF', dark: 1 } };
    const sty = s => STY[s] || STY.sat;
    let NOISE = null; const noise = () => { if (NOISE) return NOISE; const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = 120 + Math.random() * 110; d.data[i] = v; d.data[i + 1] = v * .92; d.data[i + 2] = v * .78; d.data[i + 3] = 60; } x.putImageData(d, 0, 0); return (NOISE = cv); };
    const sp = (v, R, X, Y) => [R.x + R.w / 2 + (X - v.x) * v.s, R.y + R.h / 2 + (Y - v.y) * v.s];
    const spo = (v, R, o) => { const [X, Y] = P(o.lon, o.lat); return sp(v, R, X, Y); };
    function base(c, st, v, R, o) {
      o = o || {}; const S = sty(st);
      c.save(); c.beginPath(); c.rect(R.x, R.y, R.w, R.h); c.clip(); c.fillStyle = S.sea; c.fillRect(R.x, R.y, R.w, R.h);
      c.translate(R.x + R.w / 2 - v.x * v.s, R.y + R.h / 2 - v.y * v.s); c.scale(v.s, v.s); const px = 1 / v.s;
      const im = S.img && M.img[S.img];
      if (im) c.drawImage(im, 0, 0, MW, MH);
      else { c.fillStyle = S.nb; M.geo.nb.forEach(f => c.fill(path2(f))); c.fillStyle = S.land; M.geo.reg.forEach(f => c.fill(path2(f))); M.geo.kwt.forEach(f => c.fill(path2(f))); }
      if (S.grid) { c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = px * 1.5; for (let l = 34; l <= 57; l++) { c.beginPath(); c.moveTo((l - LON0) * KX, 0); c.lineTo((l - LON0) * KX, MH); c.stroke(); } for (let l = 16; l <= 32; l++) { c.beginPath(); c.moveTo(0, LAT1 - l); c.lineTo(MW, LAT1 - l); c.stroke(); } }
      c.lineJoin = 'round'; c.strokeStyle = S.nbB; c.lineWidth = px * 2; M.geo.nb.forEach(f => c.stroke(path2(f)));
      if (o.gov) { c.strokeStyle = hexA(S.ink === '#FFFFFF' ? '#FFFFFF' : '#3A2A16', .16); c.lineWidth = px * 1.2; M.geo.gov.forEach(f => c.stroke(path2(f))); }
      if (o.reg !== false) { c.strokeStyle = S.bd; c.lineWidth = px * (o.bw || 2.2); M.geo.reg.forEach(f => c.stroke(path2(f))); M.geo.kwt.forEach(f => c.stroke(path2(f))); }
      if (o.under) o.under(c, px);
      c.restore();
      if (S.paper) { c.save(); c.beginPath(); c.rect(R.x, R.y, R.w, R.h); c.clip(); c.globalCompositeOperation = 'multiply'; c.fillStyle = c.createPattern(noise(), 'repeat'); c.fillRect(R.x, R.y, R.w, R.h); c.restore(); }
      if (o.vig !== false) { const g = c.createRadialGradient(R.x + R.w / 2, R.y + R.h / 2, Math.min(R.w, R.h) * .35, R.x + R.w / 2, R.y + R.h / 2, Math.max(R.w, R.h) * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, S.paper ? 'rgba(90,60,20,.45)' : 'rgba(0,0,0,.5)'); c.fillStyle = g; c.fillRect(R.x, R.y, R.w, R.h); }
    }
    // يرسم شكل منطقة بإحداثيات الشاشة
    const areaPath = (c, f, v, R) => { c.save(); c.translate(R.x + R.w / 2 - v.x * v.s, R.y + R.h / 2 - v.y * v.s); c.scale(v.s, v.s); const p = path2(f); c.restore(); const m = new DOMMatrix([v.s, 0, 0, v.s, R.x + R.w / 2 - v.x * v.s, R.y + R.h / 2 - v.y * v.s]); const q = new Path2D(); q.addPath(p, m); return q; };
    const fitB = (b, R, padd, min) => { const [x0, y0] = P(b[0], b[3]), [x1, y1] = P(b[2], b[1]), dx = Math.max(x1 - x0, min || .3), dy = Math.max(y1 - y0, min || .3); return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, s: Math.min((R.w - 2 * padd) / dx, (R.h - 2 * padd) / dy) }; };
    const fitS = (S, R, padd, min) => { const lo = S.map(o => o.lon), la = S.map(o => o.lat); return fitB([Math.min(...lo), Math.min(...la), Math.max(...lo), Math.max(...la)], R, padd, min); };
    const lerpV = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, s: Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * t) });
    const KSA = R => fitB([34.4, 16.2, 56.2, 32.3], R, 60);
    const KWT = R => fitB([46.5, 28.5, 48.45, 30.12], R, 70);
    // مسار كثيف بين المحطات (خطوط أو أقواس)
    function dense(S, curved) { const pts = [], at_ = [0]; for (let i = 0; i < S.length - 1; i++) { const [x0, y0] = P(S[i].lon, S[i].lat), [x1, y1] = P(S[i + 1].lon, S[i + 1].lat), L = Math.hypot(x1 - x0, y1 - y0), n = 40, cx = (x0 + x1) / 2 + (curved ? (y1 - y0) * .22 : 0), cy = (y0 + y1) / 2 - (curved ? (x1 - x0) * .22 : 0); for (let j = i ? 1 : 0; j <= n; j++) { const t = j / n; pts.push(curved ? [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1] : [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]); } at_.push(pts.length - 1); void L; } return { pts, at: at_ }; }
    const cumL = q => { const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); return L; };
    // يرسم جزء من المسار وترجع راس الخط واتجاهه
    function line(c, q, f, st, col, w, col2) {
      const L = cumL(q), tot = L[L.length - 1] || 1, end = tot * clamp(f, 0, 1); let hx = q[0][0], hy = q[0][1], ang = 0;
      c.beginPath(); c.moveTo(q[0][0], q[0][1]);
      for (let i = 1; i < q.length; i++) { if (L[i] <= end) { c.lineTo(q[i][0], q[i][1]); hx = q[i][0]; hy = q[i][1]; ang = Math.atan2(q[i][1] - q[i - 1][1], q[i][0] - q[i - 1][0]); } else { const t = (end - L[i - 1]) / ((L[i] - L[i - 1]) || 1); hx = q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t; hy = q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t; ang = Math.atan2(q[i][1] - q[i - 1][1], q[i][0] - q[i - 1][0]); c.lineTo(hx, hy); break; } }
      c.lineCap = 'round'; c.lineJoin = 'round';
      if (st === 'glow') { c.save(); c.shadowColor = col; c.shadowBlur = w * 2.2; c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.restore(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = w * .32; c.stroke(); }
      else if (st === 'dash') { c.save(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = w * 1.5; c.stroke(); c.setLineDash([w * 2.6, w * 1.7]); c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.restore(); }
      else if (st === 'dot') { c.save(); c.setLineDash([.1, w * 2.3]); c.strokeStyle = col; c.lineWidth = w * 1.25; c.stroke(); c.restore(); }
      else if (st === 'road') { c.strokeStyle = '#1C1C1C'; c.lineWidth = w * 1.9; c.stroke(); c.strokeStyle = col; c.lineWidth = w * 1.2; c.stroke(); c.save(); c.setLineDash([w * 1.2, w * 1.2]); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = w * .18; c.stroke(); c.restore(); }
      else if (st === 'ink') { c.save(); c.setLineDash([w * 1.6, w * 1.1]); c.strokeStyle = col; c.lineWidth = w * .7; c.stroke(); c.restore(); }
      else if (st === 'grad') { const g = c.createLinearGradient(q[0][0], q[0][1], hx, hy); g.addColorStop(0, col2 || col); g.addColorStop(1, col); c.strokeStyle = g; c.lineWidth = w; c.stroke(); }
      else { c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
      return { x: hx, y: hy, a: ang, L, tot, end };
    }
    // دبوس
    const pin = (c, x, y, s, col, dot) => { c.save(); c.translate(x, y); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = s * .5; c.shadowOffsetY = s * .12; c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-s * .2, -s * .55, -s * .62, -s * .8, -s * .62, -s * 1.25); c.arc(0, -s * 1.25, s * .62, PI, 0); c.bezierCurveTo(s * .62, -s * .8, s * .2, -s * .55, 0, 0); c.fill(); c.restore(); disc(c, x, y - s * 1.25, s * .26, dot || '#FFFFFF'); };
    const ringPulse = (c, x, y, r, col, T, n) => { for (let i = 0; i < (n || 2); i++) { const f = (T * .7 + i / (n || 2)) % 1; ring(c, x, y, r * (1 + f * 2.2), hexA(col, (1 - f) * .9), 5 * (1 - f) + 1); } };
    const chip = (c, U, s, x, y, z, bg, col, o) => { if (!s) return; if (/rgba\((8|10|12),/.test(bg) && K.lumi && K.lumi(col) < .45) col = '#FFFFFF'; const w = wid(c, s, (o && o.font) || 'Changa', z) + z * 1.3; box(c, x - w / 2, y - z * .85, w, z * 1.7, bg, z * .85); U.t(s, x, y + z * .04, z, col, Object.assign({ max: 980 }, o || {})); };
    const label = (c, U, p, s, x, y, z, S, o) => { if (!s || p.lb === 'no') return; U.t(s, x, y, z, S.ink, Object.assign({ sh: !!S.dark, max: 520 }, o || {})); };
    const prog = (T, a, b, k) => E.inOut(clamp((T - a) / Math.max(.3, k.d - a - b), 0, 1));
    const lt = (k, a, d) => E.out(clamp((k.lt - a) / (d || .5), 0, 1));
    const cityList = s => rows(s).map(r => find(r[0])).filter(Boolean);

    // ---------------------------------------------------------------- محرك التضاريس 3D (WebGL)
    const T3 = { gl: undefined };
    const v3 = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } };
    const persp = (f, a, n, fa) => { const t = 1 / Math.tan(f / 2); return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]; };
    const look = (e, t) => { const z = v3.norm(v3.sub(e, t)), x = v3.norm(v3.cross([0, 1, 0], z)), y = v3.cross(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -v3.dot(x, e), -v3.dot(y, e), -v3.dot(z, e), 1]; };
    const mul = (a, b) => { const o = new Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let q = 0; q < 4; q++) s += a[q * 4 + j] * b[i * 4 + q]; o[i * 4 + j] = s; } return o; };
    const OVW = 1200, OVH = 1267; let OV = null;
    function t3init() {
      if (T3.gl !== undefined) return T3.gl; T3.gl = null; if (!M.hm) return null;
      const cv = document.createElement('canvas'), opt = { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true };
      let gl = cv.getContext('webgl2', opt); if (!gl) { gl = cv.getContext('webgl', opt) || cv.getContext('experimental-webgl', opt); if (gl && !gl.getExtension('OES_element_index_uint')) gl = null; }
      if (!gl) return null;
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      const pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 aP;uniform mat4 uM;uniform float uEx;uniform vec2 uWH;varying vec2 vUv;varying float vD;void main(){vec4 p=vec4(aP.x,aP.y*uEx,aP.z,1.0);gl_Position=uM*p;vUv=vec2(aP.x/uWH.x,aP.z/uWH.y);vD=gl_Position.w;}'));
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;uniform sampler2D uB;uniform sampler2D uO;uniform vec3 uF;uniform vec2 uFR;uniform float uE;uniform float uDim;varying vec2 vUv;varying float vD;void main(){vec3 c=texture2D(uB,vUv).rgb*uDim;vec4 o=texture2D(uO,vUv);c=mix(c,o.rgb,o.a);float f=smoothstep(uFR.x,uFR.y,vD);c=mix(c,uF,f);float e=uE>0.0?smoothstep(0.0,uE,vUv.x)*smoothstep(1.0,1.0-uE,vUv.x)*smoothstep(0.0,uE,vUv.y)*smoothstep(1.0,1.0-uE,vUv.y):1.0;gl_FragColor=vec4(c*e,e);}'));
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
      const h = M.hm, st = 2, i0 = Math.round((33 - LON0) / h.r), i1 = Math.round((59.5 - LON0) / h.r), j0 = Math.round((LAT1 - 34) / h.r), j1 = Math.round((LAT1 - 12) / h.r), nx = Math.floor((i1 - i0) / st) + 1, ny = Math.floor((j1 - j0) / st) + 1, pos = new Float32Array(nx * ny * 3), idx = new Uint32Array((nx - 1) * (ny - 1) * 6);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const o = (j * nx + i) * 3, gx = i0 + i * st, gy = j0 + j * st; pos[o] = (gx + .5) * h.r * KX; pos[o + 1] = h.a[gy * h.w + gx] / 111000; pos[o + 2] = (gy + .5) * h.r; }
      let q = 0; for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c2 = a + nx, d = c2 + 1; idx[q++] = a; idx[q++] = c2; idx[q++] = b; idx[q++] = b; idx[q++] = c2; idx[q++] = d; }
      const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW); const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
      const aP = gl.getAttribLocation(pr, 'aP'); gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
      const tex = (src) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return t; };
      OV = document.createElement('canvas'); OV.width = OVW; OV.height = OVH;
      T3.u = n => gl.getUniformLocation(pr, n);
      Object.assign(T3, { gl, cv, pr, n: idx.length, tb: { sat: tex(M.img['sat.jpg']), rel: tex(M.img['relief.jpg']) }, to: tex(OV), ovKey: '' });
      gl.uniform1i(T3.u('uB'), 0); gl.uniform1i(T3.u('uO'), 1); gl.uniform2f(T3.u('uWH'), (h.w * h.r) * KX, h.h * h.r);
      return gl;
    }
    // يرسم التضاريس داخل مستطيل R. cam = {x,y (وحدات الخريطة), d, pitch, yaw (درجات), ex}
    function terrain(c, R, cam, o) {
      o = o || {}; const gl = t3init();
      if (!gl) { const v = { x: cam.x, y: cam.y, s: R.h / (cam.d * 1.4) }; base(c, cam.ms === 'rel' ? 'rel' : 'sat', v, R); return { proj: (X, Y) => sp(v, R, X, Y).concat([1]), flat: 1 }; }
      const tf = c.getTransform ? c.getTransform() : { a: 1 }, sc = clamp(Math.hypot(tf.a, tf.b) || 1, .2, 1.5), pw = Math.max(2, Math.round(R.w * sc)), ph = Math.max(2, Math.round(R.h * sc));
      if (T3.cv.width !== pw || T3.cv.height !== ph) { T3.cv.width = pw; T3.cv.height = ph; }
      const ex = cam.ex || 7, th = (elev(cam.x / KX + LON0, LAT1 - cam.y) / 111000) * ex, tg = [cam.x, th, cam.y], p = clamp(cam.pitch, 3, 88.5) * PI / 180, y = cam.yaw * PI / 180;
      const eye = [tg[0] + cam.d * Math.cos(p) * Math.sin(y), tg[1] + cam.d * Math.sin(p), tg[2] + cam.d * Math.cos(p) * Math.cos(y)];
      const Mx = mul(persp(38 * PI / 180, pw / ph, cam.d * .02, cam.d * 30), look(eye, tg));
      if (o.ov) { const key = o.key || String(Math.random()); if (key !== T3.ovKey) { const x = OV.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, OVW, OVH); x.setTransform(OVW / MW, 0, 0, OVH / MH, 0, 0); o.ov(x, MW / OVW); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T3.to); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, OV); T3.ovKey = key; } }
      else if (T3.ovKey !== '') { const x = OV.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, OVW, OVH); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T3.to); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, OV); T3.ovKey = ''; }
      gl.viewport(0, 0, pw, ph); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T3.tb[cam.ms === 'rel' ? 'rel' : 'sat']); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T3.to);
      gl.uniformMatrix4fv(T3.u('uM'), false, new Float32Array(Mx)); gl.uniform1f(T3.u('uEx'), ex); const fc = o.fog || [.62, .7, .74]; gl.uniform3f(T3.u('uF'), fc[0], fc[1], fc[2]); gl.uniform2f(T3.u('uFR'), cam.d * (o.fn || 1.3), cam.d * (o.ff || 5)); gl.uniform1f(T3.u('uE'), o.edge || 0); gl.uniform1f(T3.u('uDim'), o.dim || 1);
      gl.drawElements(gl.TRIANGLES, T3.n, gl.UNSIGNED_INT, 0);
      c.drawImage(T3.cv, R.x, R.y, R.w, R.h);
      const proj = (X, Y, lift) => { const hh = (elev(X / KX + LON0, LAT1 - Y) / 111000) * ex + (lift || 0), v = [X, hh, Y, 1], r = [0, 0, 0, 0]; for (let j = 0; j < 4; j++) for (let q = 0; q < 4; q++) r[j] += Mx[q * 4 + j] * v[q]; if (r[3] <= 0) return [0, 0, 0]; return [R.x + (r[0] / r[3] * .5 + .5) * R.w, R.y + (.5 - r[1] / r[3] * .5) * R.h, 1]; };
      return { proj, eye, ex };
    }
    // خطوط حادة فوق التضاريس (تترسم على الشاشة مو على الخريطة)
    function line3(c, r, pts, f, col, w, o) {
      o = o || {}; const L = cumL(pts), end = L[L.length - 1] * clamp(f, 0, 1), path = new Path2D(); let pen = false, head = null;
      for (let i = 0; i < pts.length; i++) { let [X, Y] = pts[i], last = false; if (i && L[i] > end) { const t = (end - L[i - 1]) / ((L[i] - L[i - 1]) || 1); X = pts[i - 1][0] + (X - pts[i - 1][0]) * t; Y = pts[i - 1][1] + (Y - pts[i - 1][1]) * t; last = true; }
        const [x, y, v] = r.proj(X, Y, o.lift == null ? .004 : o.lift); if (!v) { pen = false; if (last) break; continue; } pen ? path.lineTo(x, y) : path.moveTo(x, y); pen = true; head = [x, y]; if (last) break; }
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; if (o.glow !== false) { c.shadowColor = col; c.shadowBlur = w * 2.2; } c.strokeStyle = col; c.lineWidth = w; c.stroke(path); c.shadowBlur = 0; if (o.core !== false) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = w * .3; c.stroke(path); } c.restore(); return head; }
    const ringPts = f => f.p.map(r => { const q = []; for (let i = 0; i < r.length; i += 2) q.push(P(r[i] / 1000, r[i + 1] / 1000)); return q; });
    const sky = (c, R, top, hor, a) => { const g = c.createLinearGradient(0, R.y, 0, R.y + R.h * (a || .55)); g.addColorStop(0, top); g.addColorStop(1, hor); c.fillStyle = g; c.fillRect(R.x, R.y, R.w, R.h); };
    const hex3 = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
    const bars = (c, q) => { const b = 210 * q; c.fillStyle = '#000'; c.fillRect(0, 0, W, b); c.fillRect(0, H - b, W, b); };
    const grain = (c, T, a) => { c.save(); c.globalAlpha = a || .08; c.globalCompositeOperation = 'overlay'; const n = noise(); c.fillStyle = c.createPattern(n, 'repeat'); c.translate((T * 997) % 256, (T * 619) % 256); c.fillRect(-256, -256, W + 512, H + 512); c.restore(); };
    const cineTitle = (c, U, p, k, y, a) => { const q = lt(k, a, .9); if (q <= 0) return; c.save(); c.globalAlpha = q; U.t(p.t1, W / 2, y + (1 - q) * 30, 104, p.c1, { sh: 1, max: 960 }); if (p.t2) { c.globalAlpha = lt(k, a + .4, .8); U.t(p.t2, W / 2, y + 92, 42, p.c2, { sh: 1, max: 900 }); } c.restore(); seg(c, W / 2 - 150 * q, y - 92, W / 2 + 150 * q, y - 92, hexA(p.c2, .9), 4); };

    // ---------------------------------------------------------------- الحقول
    const FMS = ['ms', 'شكل الخريطة', 'sel', { sat: 'قمر صناعي', rel: 'تضاريس', dark: 'داكن', light: 'فاتح', paper: 'ورقي' }];
    const FMS3 = ['ms', 'شكل الخريطة', 'sel', { sat: 'قمر صناعي', rel: 'تضاريس' }];
    const FLB = ['lb', 'أسماء الأماكن', 'sel', { ar: 'عربي', en: 'English', no: 'بدون' }];
    const FRT = ['route', 'المسار (كل سطر مكان)', 'area'];
    const FAR = ['area', 'المنطقة', 'sel', AREAS];
    const FKW = ['area', 'المحافظة', 'sel', Object.fromEntries(Object.entries(AREAS).filter(([k]) => k[0] === 'k').concat([['no', 'الكل']]))];
    const PIC = K.T2.pic('pic', 'الصورة');
    Object.assign(EN, { 'خرائط': 'Maps', 'شكل الخريطة': 'Map style', 'قمر صناعي': 'Satellite', 'تضاريس': 'Terrain', 'داكن': 'Dark', 'فاتح': 'Light', 'ورقي': 'Paper', 'أسماء الأماكن': 'Place names', 'عربي': 'Arabic', 'بدون': 'None', 'المسار (كل سطر مكان)': 'Route (one place per line)', 'المنطقة': 'Area', 'المحافظة': 'Governorate', 'الكل': 'All', 'من': 'From', 'إلى': 'To', 'المدن (كل سطر مدينة)': 'Cities (one per line)', 'المناطق اللي زرتها': 'Regions you visited', 'المكان': 'Place', 'الصورة': 'Image', 'معلومة': 'Info' });
    const R1 = ['الكويت\nحفر الباطن\nحائل\nالعلا', 'الكويت\nرفحاء\nعرعر\nطريف\nالقريات', 'الكويت\nالرياض\nبيشة\nأبها', 'الكويت\nبريدة\nحائل', 'الكويت\nالرياض\nالطائف\nجدة'];
    const CAT = 'خرائط';

    const ENG = [
      // ===== ١ خط سير الرحلة
      ['خط سير الرحلة', 'Trip route', [['متوهج', 'Glow'], ['متقطع', 'Dashed'], ['نقاط', 'Dotted'], ['مع سيارة', 'With car'], ['طيران', 'Flight']], { full: 1, dur: 7, t: { t1: ['العنوان', ['رحلتنا إلى العلا', 'طريق الشمال', 'من الكويت إلى أبها', 'كشتة حائل', 'رحلة جدة']] }, f: [FRT, FMS, FLB], d: v => ({ route: R1[v], ms: ['sat', 'dark', 'rel', 'sat', 'light'][v], lb: 'ar' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const S = stops(p.route), Sx = sty(p.ms);
        const v1 = S.length > 1 ? fitS(S, RF, 230, 1) : KSA(RF), v = lerpV(Object.assign({}, v1, { s: v1.s * .62 }), v1, E.inOut(clamp(T / 1.8, 0, 1))); v.s *= 1 + .04 * clamp((T - 1.8) / 6, 0, 1);
        base(c, p.ms, v, RF);
        if (S.length < 2) return label(c, U, p, 'اكتب مكانين على الأقل', W / 2, H / 2, 54, Sx);
        const D = dense(S, m === 4), q = D.pts.map(([X, Y]) => sp(v, RF, X, Y)), f = prog(T, .9, 1.3, k);
        const hd = line(c, q, f, ['glow', 'dash', 'dot', 'road', 'dash'][m], p.c2, [16, 13, 15, 12, 10][m]);
        S.forEach((o, i) => { const [x, y] = q[D.at[i]], on_ = hd.end + 1 >= hd.L[D.at[i]]; if (!on_) return; const qq = clamp((hd.end - hd.L[D.at[i]]) / 60 + .4, 0, 1), last = i === S.length - 1, first = i === 0;
          if (first || last) { at(c, x, y, 0, E.back(qq), () => pin(c, 0, 0, 44, last ? p.c2 : p.c3, '#FFF')); label(c, U, p, nm(o, p), x, y - 130, 46, Sx); }
          else { disc(c, x, y, 15, '#FFFFFF'); disc(c, x, y, 9, p.c2); label(c, U, p, nm(o, p), x, y - 44, 36, Sx); } });
        if (m === 3 && f > 0 && f < 1) at(c, hd.x, hd.y, hd.a + PI / 2, null, () => { disc(c, 0, 0, 74, hexA('#FFFFFF', .9)); ring(c, 0, 0, 74, p.c2, 6); G.KIT.car(c, 'top', 0, 0, 118, { plain: 1 }); });
        if (m === 4 && f > 0 && f < 1) at(c, hd.x, hd.y, hd.a + PI / 2, null, () => { disc(c, 0, 0, 44, p.c2); ico(c, 'plane', 0, 0, 52, over(p.c2), 2.4); });
        if (m === 0 && f > 0 && f < 1) { disc(c, hd.x, hd.y, 13, '#FFF'); ringPulse(c, hd.x, hd.y, 18, p.c2, T); }
        c.globalAlpha = lt(k, .3, .6); chip(c, U, p.t1, W / 2, 250, 58, 'rgba(10,16,20,.78)', p.c1); c.globalAlpha = 1;
      }],
      // ===== ٢ محطات الرحلة
      ['محطات الرحلة', 'Trip stops', [['دبابيس', 'Pins'], ['دوائر مرقمة', 'Numbered'], ['أعلام', 'Flags'], ['بطاقات', 'Cards'], ['خط زمني', 'Timeline']], { full: 1, dur: 8, t: { t1: ['العنوان', ['محطاتنا', 'خط السير', 'الرحلة', 'يوم بيوم', 'مسار الرحلة']] }, f: [FRT, FMS, FLB], d: v => ({ route: 'الكويت\nحفر الباطن\nبريدة\nحائل\nالعلا\nتبوك', ms: ['rel', 'dark', 'sat', 'light', 'dark'][v], lb: 'ar' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const S = stops(p.route), Sx = sty(p.ms), R = m === 4 ? { x: 0, y: 0, w: W, h: H - 420 } : RF;
        const v = S.length > 1 ? fitS(S, R, 200, 1) : KSA(R); base(c, p.ms, v, R); if (S.length < 2) return;
        const D = dense(S, 0), q = D.pts.map(([X, Y]) => sp(v, R, X, Y)), f = prog(T, .6, 1.4, k), hd = line(c, q, f, m === 2 ? 'dash' : 'solid', hexA(p.c2, .95), 9);
        S.forEach((o, i) => { const [x, y] = q[D.at[i]], r = hd.end + 1 >= hd.L[D.at[i]], s = r ? E.back(clamp((hd.end - hd.L[D.at[i]]) / 80 + .35, 0, 1)) : 0; if (s <= 0) return;
          at(c, x, y, 0, s, () => {
            if (m === 0) { pin(c, 0, 0, 40, i === S.length - 1 ? p.c2 : p.c3); label(c, U, p, nm(o, p), 0, -118, 40, Sx); }
            else if (m === 1 || m === 4) { disc(c, 0, 0, 36, p.c2); ring(c, 0, 0, 36, '#FFF', 5); U.n(String(i + 1), 0, 2, 38, over(p.c2)); if (m === 1) label(c, U, p, nm(o, p), 0, -70, 38, Sx); }
            else if (m === 2) { seg(c, 0, 0, 0, -110, '#FFF', 5); c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -110); c.lineTo(80, -90); c.lineTo(0, -68); c.fill(); disc(c, 0, 0, 9, '#FFF'); label(c, U, p, nm(o, p), 0, -150, 38, Sx); }
            else { const s2 = nm(o, p) || '', w = Math.max(150, wid(c, s2, p.font, 36) + 90); glass(c, -w / 2, -150, w, 92, 22, .82); U.n(String(i + 1), -w / 2 + 40, -104, 32, p.c2); U.t(s2, 18, -102, 36, '#FFF', { max: w - 90 }); seg(c, 0, -58, 0, -10, '#FFF', 4); disc(c, 0, 0, 12, p.c2); } }); });
        if (m === 4) { box(c, 0, H - 420, W, 420, '#0B1216', 0); const n = S.length; seg(c, 120, H - 250, W - 120, H - 250, 'rgba(255,255,255,.2)', 6); seg(c, W - 120, H - 250, W - 120 - (W - 240) * f, H - 250, p.c2, 6);
          S.forEach((o, i) => { const x = W - 120 - (W - 240) * i / Math.max(1, n - 1), r = f >= i / Math.max(1, n - 1) - .001; disc(c, x, H - 250, 22, r ? p.c2 : '#33434A'); U.n(String(i + 1), x, H - 249, 24, r ? over(p.c2) : '#AAB'); U.t(nm(o, p), x, H - 175, 32, r ? '#FFF' : '#8A9AA0', { max: 200 }); }); }
        c.globalAlpha = lt(k, .2, .6); chip(c, U, p.t1, W / 2, 230, 56, 'rgba(10,16,20,.78)', p.c1); c.globalAlpha = 1;
      }],
      // ===== ٣ تحديد منطقة
      ['تحديد منطقة', 'Region highlight', [['توهج', 'Glow edge'], ['تعتيم الباقي', 'Dim others'], ['نبض', 'Pulse'], ['بارز', 'Raised'], ['بطاقة', 'Label card']], { full: 1, dur: 6, t: { t1: ['العنوان', ''] }, f: [FAR, FMS, FLB], d: v => ({ area: ['r4', 'r6', 'r5', 'r3', 'r7'][v], ms: ['sat', 'dark', 'rel', 'light', 'sat'][v], lb: 'ar' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const f = areaF(p.area), Sx = sty(p.ms), v0 = KSA(RF), v1 = fitB(f.b, RF, 170, .25), v = lerpV(v0, v1, E.inOut(clamp((T - .4) / 1.6, 0, 1)));
        base(c, p.ms, v, RF, { gov: p.area[0] === 'g' });
        const A = areaPath(c, f, v, RF), q = lt(k, .5, 1);
        if (m === 1) { c.save(); c.fillStyle = `rgba(0,0,0,${.6 * q})`; c.beginPath(); c.rect(0, 0, W, H); c.fill(); c.restore(); c.save(); c.clip(A); base(c, p.ms, v, RF, { vig: false }); c.restore(); }
        if (m === 3) { for (let i = 6; i > 0; i--) { c.save(); c.translate(0, i * 5 * q); c.fillStyle = hexA(mix(p.c2, '#000', .55), .9); c.fill(A); c.restore(); } c.save(); c.clip(A); base(c, p.ms, v, RF, { vig: false }); c.restore(); }
        c.save(); c.fillStyle = hexA(p.c2, m === 1 || m === 3 ? 0 : .28 * q); c.fill(A); c.shadowColor = p.c2; c.shadowBlur = m === 0 ? 40 : 14; c.strokeStyle = p.c2; c.lineWidth = m === 0 ? 9 : 6; c.globalAlpha = q; c.stroke(A); c.restore();
        if (m === 0) { c.save(); c.globalAlpha = q; c.strokeStyle = '#FFF'; c.lineWidth = 2.5; c.stroke(A); c.restore(); }
        if (m === 2) { const pl = (Math.sin(T * 3) + 1) / 2; c.save(); c.globalAlpha = .25 + .35 * pl; c.fillStyle = p.c2; c.fill(A); c.restore(); }
        const [cx, cy] = spo(v, RF, { lon: f.c[0], lat: f.c[1] }), title = p.t1 || (p.lb === 'en' ? f.en : f.ar);
        c.globalAlpha = lt(k, 1.4, .6);
        if (m === 4) { const w = Math.min(900, wid(c, title, p.font, 64) + 120); glass(c, W / 2 - w / 2, H - 470, w, 150, 34, .85); U.t(title, W / 2, H - 405, 64, '#FFF', { max: w - 60 }); box(c, W / 2 - 50, H - 345, 100, 6, p.c2, 3); }
        else U.t(title, cx, cy, 68, Sx.ink, { sh: !!Sx.dark, max: 760 });
        c.globalAlpha = 1;
      }],
      // ===== ٤ خريطة الكويت
      ['خريطة الكويت', 'Kuwait map', [['ملونة', 'Coloured'], ['خطوط', 'Outline'], ['داكنة', 'Dark'], ['قمر صناعي', 'Satellite'], ['ورقية', 'Paper']], { full: 1, dur: 6, t: { t1: ['العنوان', 'الكويت'] }, f: [FKW, FLB], d: v => ({ area: ['k4', 'no', 'k0', 'no', 'k1'][v], lb: 'ar' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const st = ['light', 'dark', 'night', 'sat', 'paper'][m], Sx = sty(st), v1 = KWT(RF), v = lerpV(Object.assign({}, v1, { s: v1.s * .35 }), v1, E.inOut(clamp(T / 1.6, 0, 1)));
        base(c, st, v, RF, { reg: m === 3 });
        const sel = p.area && p.area[0] === 'k' ? +p.area.slice(1) : -1, pal = [p.c2, p.c3, mix(p.c2, p.c3, .5), mix(p.c2, '#FFF', .35), mix(p.c3, '#000', .25), mix(p.c3, '#FFF', .35)];
        M.geo.kwt.forEach((f, i) => { const A = areaPath(c, f, v, RF), q = clamp((T - .8 - i * .15) / .5, 0, 1); c.save(); c.globalAlpha = q;
          if (m === 0) { c.fillStyle = pal[i]; c.fill(A); c.strokeStyle = '#FFF'; c.lineWidth = 5; c.stroke(A); }
          else if (m === 1 || m === 2) { c.shadowColor = p.c2; c.shadowBlur = i === sel ? 30 : 0; c.strokeStyle = i === sel ? p.c2 : hexA(m === 2 ? p.c3 : '#FFFFFF', .8); c.lineWidth = i === sel ? 8 : 4; c.stroke(A); if (i === sel) { c.fillStyle = hexA(p.c2, .25); c.fill(A); } }
          else { c.strokeStyle = m === 4 ? '#8B6B43' : 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.stroke(A); if (i === sel) { c.fillStyle = hexA(p.c2, .45); c.fill(A); } }
          if (sel >= 0 && i !== sel && m === 0) { c.fillStyle = 'rgba(255,255,255,.55)'; c.fill(A); }
          c.restore(); const [x, y] = spo(v, RF, { lon: f.c[0], lat: f.c[1] }); c.globalAlpha = q; label(c, U, p, p.lb === 'en' ? f.en : f.ar, x, y, i === sel ? 46 : 36, m === 0 ? { ink: '#FFFFFF', dark: 1 } : Sx); c.globalAlpha = 1; });
        c.globalAlpha = lt(k, .3, .6); U.t(p.t1, W / 2, 300, 110, Sx.ink, { sh: !!Sx.dark }); c.globalAlpha = 1;
      }],
      // ===== ٥ دبوس موقع
      ['دبوس موقع', 'Location pin', [['دبوس', 'Pin'], ['رادار', 'Radar'], ['علم', 'Flag'], ['صورة', 'Photo pin'], ['بطاقة', 'Card']], { full: 1, dur: 6, t: { t1: ['المكان', ['العلا', 'حائل', 'الخيران', 'أبها', 'جبل اللوز']], t2: ['السطر الثاني', ['منطقة المدينة المنورة', 'شمال السعودية', 'جنوب الكويت', 'جبال السروات', 'تبوك']] }, f: [FMS, PIC], d: v => ({ ms: ['sat', 'dark', 'rel', 'sat', 'light'][v], pic: '' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const o = find(p.t1) || { lon: 46.7, lat: 24.7 }, Sx = sty(p.ms), [X, Y] = P(o.lon, o.lat), v0 = KSA(RF), zoom = /الكويت|kuwait/i.test(p.t1) || (o.lon > 46.5 && o.lat > 28.5) ? 900 : 340, v = lerpV(v0, { x: X, y: Y + 30 / zoom, s: zoom }, E.inOut(clamp((T - .2) / 2, 0, 1)));
        base(c, p.ms, v, RF, { gov: 1 }); const [x, y] = sp(v, RF, X, Y), q = clamp((T - 1.9) / .5, 0, 1);
        if (q <= 0) return;
        if (m === 1) { ringPulse(c, x, y, 40, p.c2, T, 3); disc(c, x, y, 18, p.c2); ring(c, x, y, 18, '#FFF', 5); }
        else if (m === 2) at(c, x, y, 0, E.back(q), () => { seg(c, 0, 0, 0, -190, '#FFF', 7); c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -190); c.quadraticCurveTo(70, -175 + Math.sin(T * 6) * 10, 140, -160); c.lineTo(0, -118); c.fill(); disc(c, 0, 0, 12, '#FFF'); });
        else if (m === 3) at(c, x, y, 0, E.back(q), () => { pin(c, 0, 0, 150, p.c2); c.save(); c.beginPath(); c.arc(0, -188, 80, 0, TAU); c.clip(); const im = G.IMG[p.pic]; if (im && im.width) { const s = Math.max(160 / im.width, 160 / im.height); c.drawImage(im, -im.width * s / 2, -188 - im.height * s / 2, im.width * s, im.height * s); } else { disc(c, 0, -188, 80, '#FFF'); ico(c, 'camera', 0, -188, 70, p.c2, 2.4); } c.restore(); });
        else at(c, x, y, 0, E.back(q), () => pin(c, 0, 0, 70, p.c2));
        const ty = m === 3 ? y - 380 : m === 2 ? y - 260 : y - 160; c.globalAlpha = lt(k, 2.3, .5);
        if (m === 4) { glass(c, W / 2 - 400, H - 520, 800, 220, 40, .88); U.t(p.t1, W / 2, H - 450, 70, '#FFF', { max: 720 }); U.t(p.t2, W / 2, H - 370, 38, p.c2, { max: 720 }); U.n(`${o.lat.toFixed(3)}°N  ${o.lon.toFixed(3)}°E`, W / 2, H - 260, 30, 'rgba(255,255,255,.8)'); }
        else { U.t(p.t1, x, ty, 76, Sx.ink, { sh: !!Sx.dark, max: 900 }); U.t(p.t2, x, ty + 72, 38, Sx.dark ? p.c2 : mix(p.c2, '#000', .3), { sh: !!Sx.dark, max: 900 }); }
        c.globalAlpha = 1;
      }],
      // ===== ٦ المسافة بين مكانين
      ['المسافة بين مكانين', 'Distance', [['خط', 'Line'], ['قوس', 'Arc'], ['مسطرة', 'Ruler'], ['عداد', 'Counter'], ['بطاقة', 'Card']], { full: 1, dur: 6, t: { t1: ['من', ['الكويت', 'الكويت', 'الرياض', 'الكويت', 'جدة']], t2: ['إلى', ['العلا', 'أبها', 'الدمام', 'حائل', 'أبها']], t3: ['الوحدة', 'كم'] }, f: [FMS, FLB], d: v => ({ ms: ['sat', 'dark', 'light', 'rel', 'sat'][v], lb: 'ar' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const a = find(p.t1), b = find(p.t2), Sx = sty(p.ms); if (!a || !b) { base(c, p.ms, KSA(RF), RF); return; }
        const v = fitS([a, b], RF, 260, 1); base(c, p.ms, v, RF); const D = dense([a, b], m === 1), q = D.pts.map(([X, Y]) => sp(v, RF, X, Y)), f = prog(T, .5, 2, k), d = km(a, b);
        const hd = line(c, q, f, m === 2 ? 'dash' : m === 1 ? 'glow' : 'solid', p.c2, 10);
        if (m === 2) { const L = hd.L, tot = hd.tot; for (let i = 1; i < 10; i++) { const e = tot * i / 10; if (e > hd.end) break; let j = L.findIndex(x => x >= e); j = Math.max(1, j); const [x0, y0] = q[j - 1], [x1, y1] = q[j], an = Math.atan2(y1 - y0, x1 - x0) + PI / 2; seg(c, x0 - Math.cos(an) * 18, y0 - Math.sin(an) * 18, x0 + Math.cos(an) * 18, y0 + Math.sin(an) * 18, '#FFF', 4); } }
        [a, b].forEach((o, i) => { const [x, y] = q[i ? q.length - 1 : 0]; if (i && f < 1) return; disc(c, x, y, 20, i ? p.c2 : p.c3); ring(c, x, y, 20, '#FFF', 5); label(c, U, p, nm(o, p), x, y - 60, 46, Sx); });
        const [mx, my] = q[Math.floor(q.length / 2)], n = fmt(d * f), cap = `${n} ${p.t3}`;
        c.globalAlpha = lt(k, .8, .5);
        if (m === 3) { box(c, W / 2 - 300, H - 520, 600, 220, 'rgba(8,12,14,.85)', 40); U.n(n, W / 2, H - 430, 110, p.c2, { font: 'Handjet' }); U.t(p.t3 + ' · خط مستقيم', W / 2, H - 340, 36, '#FFF'); }
        else if (m === 4) { glass(c, W / 2 - 380, H - 560, 760, 260, 40, .88); U.t(`${nm(a, p)}  ←  ${nm(b, p)}`, W / 2, H - 480, 48, '#FFF', { max: 700 }); U.n(cap, W / 2, H - 380, 90, p.c2); }
        else chip(c, U, cap, mx, my - 70, 48, 'rgba(10,14,16,.85)', '#FFF', { font: 'Rubik' });
        c.globalAlpha = 1;
      }],
      // ===== ٧ خريطة قديمة
      ['خريطة قديمة', 'Vintage map', [['رق', 'Parchment'], ['كنز', 'Treasure'], ['رصاص', 'Sketch'], ['مخطط', 'Blueprint'], ['حبر', 'Ink']], { full: 1, dur: 7, t: { t1: ['العنوان', ['رحلة الشمال', 'الكنز هني', 'خط السير', 'مخطط الرحلة', 'دفتر الرحلة']] }, f: [FRT, FLB], d: v => ({ route: R1[[0, 3, 2, 4, 1][v]], lb: 'ar' }), font: ['Aref Ruqaa', 'Aref Ruqaa', 'Playpen Sans Arabic', 'Rubik', 'Amiri'] }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const st = m === 3 ? 'blue' : 'paper', Sx = sty(st), S = stops(p.route), v = S.length > 1 ? fitS(S, RF, 240, 1.5) : KSA(RF);
        if (m === 2) { base(c, 'light', v, RF, { bw: 3 }); c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = '#888'; c.fillRect(0, 0, W, H); c.restore(); c.fillStyle = 'rgba(250,248,240,.45)'; c.fillRect(0, 0, W, H); }
        else base(c, st, v, RF, { bw: m === 4 ? 3.5 : 2.5 });
        const ink = m === 3 ? '#FFFFFF' : m === 2 ? '#3B3B3B' : m === 4 ? '#1E2A4A' : '#5A2C14';
        // بوصلة
        at(c, W - 170, 330, 0, lt(k, .2, .8), () => { c.strokeStyle = ink; c.lineWidth = 3; ring(c, 0, 0, 90, ink, 3); ring(c, 0, 0, 72, ink, 1.5); for (let i = 0; i < 8; i++) { const a = i * PI / 4, r = i % 2 ? 50 : 100; c.fillStyle = i % 2 ? hexA(ink, .5) : ink; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a - .15) * 18, Math.sin(a - .15) * 18); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a + .15) * 18, Math.sin(a + .15) * 18); c.fill(); } U.n('N', 0, -125, 34, ink, { font: 'Amiri' }); });
        if (S.length > 1) { const D = dense(S, 1), q = D.pts.map(([X, Y]) => sp(v, RF, X, Y)), f = prog(T, .8, 1.4, k), hd = line(c, q, f, m === 2 ? 'solid' : 'ink', m === 1 ? '#B3261E' : ink, m === 2 ? 4 : 10);
          S.forEach((o, i) => { const [x, y] = q[D.at[i]]; if (hd.end + 1 < hd.L[D.at[i]]) return; ring(c, x, y, 14, ink, 4); label(c, U, p, nm(o, p), x, y - 52, 42, { ink, dark: 0 }, { font: p.font }); });
          if (m === 1 && f >= 1) { const [x, y] = q[q.length - 1], s = E.back(clamp((T - (k.d - 1.4)) / .5, 0, 1)) * 46; seg(c, x - s, y - s, x + s, y + s, '#B3261E', 14); seg(c, x - s, y + s, x + s, y - s, '#B3261E', 14); }
          if (m === 0 && f > 0 && f < 1) disc(c, hd.x, hd.y, 10, '#5A2C14'); }
        c.globalAlpha = lt(k, .3, .8); U.t(p.t1, W / 2, 250, 96, ink, { font: p.font, max: 820 }); seg(c, W / 2 - 260, 330, W / 2 + 260, 330, hexA(ink, .6), 3); c.globalAlpha = 1;
        if (m !== 3) { c.strokeStyle = hexA(ink, .7); c.lineWidth = 6; c.strokeRect(40, 40, W - 80, H - 80); c.lineWidth = 2; c.strokeRect(58, 58, W - 116, H - 116); }
      }],
      // ===== ٨ تنقل بين مكانين
      ['تنقل بين مكانين', 'Fly between', [['قمر صناعي', 'Satellite'], ['تضاريس', 'Terrain'], ['داكن', 'Dark'], ['فاتح', 'Light'], ['ورقي', 'Paper']], { full: 1, dur: 7, t: { t1: ['من', ['الكويت', 'الرياض', 'الكويت', 'جدة', 'حائل']], t2: ['إلى', ['جدة', 'أبها', 'تبوك', 'العلا', 'الكويت']] }, f: [FLB], d: { lb: 'ar' } }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const st = ['sat', 'rel', 'dark', 'light', 'paper'][m], Sx = sty(st), a = find(p.t1), b = find(p.t2); if (!a || !b) { base(c, st, KSA(RF), RF); return; }
        const [ax, ay] = P(a.lon, a.lat), [bx, by] = P(b.lon, b.lat), zs = 420, t = E.inOut(clamp((T - .7) / (k.d - 2), 0, 1)), dist = Math.hypot(bx - ax, by - ay), bump = 1 / (1 + Math.sin(t * PI) * dist * zs / 600);
        const v = { x: ax + (bx - ax) * t, y: ay + (by - ay) * t, s: zs * bump }; base(c, st, v, RF, { gov: 1 });
        const q = dense([a, b], 0).pts.map(([X, Y]) => sp(v, RF, X, Y)); const hd = line(c, q, t, 'glow', p.c2, 10);
        [[a, ax, ay, 1], [b, bx, by, t >= .98]].forEach(([o, X, Y, sh]) => { if (!sh) return; const [x, y] = sp(v, RF, X, Y); pin(c, x, y, 48, p.c2); label(c, U, p, nm(o, p), x, y - 140, 60, Sx); });
        disc(c, hd.x, hd.y, 14, '#FFF'); ringPulse(c, hd.x, hd.y, 20, p.c2, T);
      }],
      // ===== ٩ خريطة مصغرة (تتحرك وتتكبر)
      ['خريطة مصغرة', 'Mini map', [['دائرية', 'Round'], ['مربعة', 'Square'], ['جوال', 'Phone'], ['زجاج', 'Glass'], ['رادار', 'Radar']], { y: .2, dur: 8, anim: 'pop', t: { t1: ['العنوان', ['', 'الطريق', 'الملاحة', 'الموقع الحالي', '']] }, f: [FRT, FMS], d: v => ({ route: R1[v], ms: ['sat', 'dark', 'light', 'rel', 'night'][v] }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 0); const S = stops(p.route), w = m === 2 ? 420 : 460, h = m === 2 ? 760 : 460, R = { x: -w / 2, y: -h / 2, w, h }, f = prog(T, .3, .6, k);
        const D = S.length > 1 ? dense(S, 0) : null, v0 = S.length > 1 ? fitS(S, R, 50, 1) : KSA(R);
        let v = v0; if (D) { const L = cumL(D.pts), e = L[L.length - 1] * f; let j = L.findIndex(x => x >= e); j = j < 0 ? D.pts.length - 1 : j; const [hx, hy] = D.pts[j]; v = { x: hx, y: hy, s: v0.s * 2.2 }; }
        drop(c, 40, .4);
        c.save(); c.beginPath(); if (m === 0 || m === 4) c.arc(0, 0, w / 2, 0, TAU); else rr(c, R.x, R.y, w, h, m === 2 ? 60 : 36); c.fillStyle = '#000'; c.fill(); nod(c); c.clip();
        base(c, m === 4 ? 'night' : p.ms, v, R, { gov: 1, vig: false });
        if (D) { const q = D.pts.map(([X, Y]) => sp(v, R, X, Y)); line(c, q, 1, 'solid', 'rgba(255,255,255,.35)', 10); line(c, q, f, 'solid', p.c2, 10); }
        if (m === 4) { for (let i = 1; i < 4; i++) ring(c, 0, 0, w / 2 * i / 4, 'rgba(94,200,255,.3)', 2); const a = T * 2; c.fillStyle = 'rgba(94,200,255,.18)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, w / 2, a, a + .7); c.fill(); }
        c.restore();
        c.save(); c.translate(0, 0); disc(c, 0, 0, 22, '#FFFFFF'); disc(c, 0, 0, 15, p.c2); ringPulse(c, 0, 0, 22, p.c2, T); c.restore();
        c.strokeStyle = m === 3 ? 'rgba(255,255,255,.4)' : '#FFFFFF'; c.lineWidth = m === 2 ? 18 : 10; c.beginPath(); if (m === 0 || m === 4) c.arc(0, 0, w / 2, 0, TAU); else rr(c, R.x, R.y, w, h, m === 2 ? 60 : 36); c.stroke();
        if (m === 2) box(c, -70, R.y + 18, 140, 30, '#111', 15);
        if (p.t1) chip(c, U, p.t1, 0, h / 2 + 50, 34, 'rgba(10,14,16,.85)', '#FFF');
      }],
      // ===== ١٠ المدن الرئيسية
      ['المدن الرئيسية', 'Main cities', [['نقاط', 'Dots'], ['كبسولات', 'Pills'], ['دبابيس', 'Pins'], ['أرقام', 'Numbered'], ['توهج', 'Glow']], { full: 1, dur: 7, t: { t1: ['العنوان', ['السعودية', 'مدن المملكة', 'وين رحنا', 'أهم المدن', 'المملكة بالليل']], t2: ['المدن (كل سطر مدينة)', 'الرياض\nجدة\nمكة المكرمة\nالمدينة المنورة\nالدمام\nأبها\nتبوك\nحائل\nالعلا', 'a'] }, f: [FMS, FLB], d: v => ({ ms: ['dark', 'light', 'sat', 'rel', 'dark'][v], lb: 'ar' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const Sx = sty(m === 4 ? 'night' : p.ms), v0 = KSA(RF), v = Object.assign({}, v0, { s: v0.s * (1.06 + .05 * clamp(T / k.d, 0, 1)) }); base(c, m === 4 ? 'night' : p.ms, v, RF);
        const L = cityList(p.t2);
        L.forEach((o, i) => { const [x, y] = spo(v, RF, o), q = clamp((T - .6 - i * .28) / .4, 0, 1); if (q <= 0) return; const s = E.back(q), nmx = nm(o, p);
          at(c, x, y, 0, s, () => {
            if (m === 0) { disc(c, 0, 0, 14, p.c2); ring(c, 0, 0, 14, '#FFF', 4); label(c, U, p, nmx, 0, -42, 38, Sx); }
            else if (m === 1) { disc(c, 0, 0, 10, p.c2); if (p.lb !== 'no') { const ww = wid(c, nmx, p.font, 32) + 44; box(c, -ww / 2, -86, ww, 56, p.c2, 28); U.t(nmx, 0, -57, 32, over(p.c2)); } }
            else if (m === 2) { pin(c, 0, 0, 34, p.c2); label(c, U, p, nmx, 0, -100, 36, Sx); }
            else if (m === 3) { disc(c, 0, 0, 30, p.c2); U.n(String(i + 1), 0, 2, 30, over(p.c2)); label(c, U, p, nmx, 0, -58, 34, Sx); }
            else { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, 0, 0, 0, 0, 90); g.addColorStop(0, hexA('#FFD27A', .95)); g.addColorStop(1, hexA('#FFD27A', 0)); c.fillStyle = g; c.fillRect(-90, -90, 180, 180); c.restore(); disc(c, 0, 0, 7, '#FFF6DA'); label(c, U, p, nmx, 0, -50, 34, Sx); } }); });
        c.globalAlpha = lt(k, .2, .6); U.t(p.t1, W / 2, 260, 100, Sx.ink, { sh: !!Sx.dark }); c.globalAlpha = 1;
      }],
      // ===== ١١ المناطق الملونة
      ['المناطق الملونة', 'Coloured regions', [['ألوان', 'Colours'], ['زرناها', 'Visited'], ['توهج', 'Glow'], ['تدرج', 'Gradient'], ['خطوط', 'Outline']], { full: 1, dur: 7, t: { t1: ['العنوان', ['مناطق المملكة', 'زرنا ٥ مناطق', 'المناطق', '١٣ منطقة', 'الخريطة الإدارية']], t2: ['المناطق اللي زرتها', 'الرياض\nحائل\nالقصيم\nالمدينة المنورة\nتبوك', 'a'] }, f: [FLB], d: { lb: 'ar' } }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const st = ['light', 'dark', 'night', 'light', 'dark'][m], Sx = sty(st), v = KSA(RF); base(c, st, v, RF, { reg: false });
        const vis = new Set(rows(p.t2).map(r => { const a = areaByName(r[0]); return a; }).filter(Boolean));
        M.geo.reg.forEach((f, i) => { const A = areaPath(c, f, v, RF), q = clamp((T - .4 - i * .12) / .45, 0, 1), hit = vis.has(f); c.save(); c.globalAlpha = q;
          if (m === 0) { c.fillStyle = mix(i % 2 ? p.c2 : p.c3, '#FFFFFF', (i * 37 % 13) / 22); c.fill(A); c.strokeStyle = '#FFF'; c.lineWidth = 4; c.stroke(A); }
          else if (m === 1) { c.fillStyle = hit ? p.c2 : '#26363C'; c.fill(A); c.strokeStyle = '#0B1216'; c.lineWidth = 4; c.stroke(A); }
          else if (m === 2) { if (hit) { c.shadowColor = p.c2; c.shadowBlur = 30; c.fillStyle = hexA(p.c2, .35); c.fill(A); } c.strokeStyle = hit ? p.c2 : 'rgba(94,200,255,.4)'; c.lineWidth = hit ? 6 : 3; c.stroke(A); }
          else if (m === 3) { c.fillStyle = mix(p.c3, p.c2, i / 12); c.fill(A); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 3; c.stroke(A); }
          else { c.setLineDash(hit ? [] : [10, 10]); c.strokeStyle = hit ? p.c2 : 'rgba(255,255,255,.55)'; c.lineWidth = hit ? 7 : 3; c.stroke(A); }
          c.restore(); const [x, y] = spo(v, RF, { lon: f.c[0], lat: f.c[1] }); c.globalAlpha = q; label(c, U, p, p.lb === 'en' ? f.en : f.ar, x, y, 30, m === 0 || m === 3 ? { ink: '#1B1A17' } : Sx, { max: 260 }); c.globalAlpha = 1; });
        c.globalAlpha = lt(k, .2, .6); U.t(p.t1, W / 2, 250, 96, Sx.ink, { sh: !!Sx.dark }); if (m === 1 || m === 2) U.n(`${vis.size} / 13`, W / 2, 350, 60, p.c2); c.globalAlpha = 1;
      }],
      // ===== ١٢ خط طيران
      ['خط طيران', 'Flight path', [['قوس', 'Arc'], ['متقطع', 'Dashed'], ['بوردنق', 'Boarding'], ['ليلي', 'Night'], ['ظل', 'Shadow']], { full: 1, dur: 6, t: { t1: ['من', 'الكويت'], t2: ['إلى', ['جدة', 'أبها', 'تبوك', 'الرياض', 'العلا']] }, f: [FMS, FLB], d: v => ({ ms: ['sat', 'light', 'dark', 'dark', 'rel'][v], lb: 'ar' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const st = m === 3 ? 'night' : p.ms, Sx = sty(st), a = find(p.t1), b = find(p.t2); if (!a || !b) { base(c, st, KSA(RF), RF); return; }
        const v = fitS([a, b], RF, 300, 2); base(c, st, v, RF); const q = dense([a, b], 1).pts.map(([X, Y]) => sp(v, RF, X, Y)), f = prog(T, .5, 1, k);
        if (m === 4) { const sh = dense([a, b], 0).pts.map(([X, Y]) => sp(v, RF, X, Y)); line(c, sh, f, 'dash', 'rgba(0,0,0,.45)', 8); }
        line(c, q, 1, m === 1 ? 'dot' : 'solid', 'rgba(255,255,255,.25)', 6); const hd = line(c, q, f, m === 1 ? 'dash' : 'glow', p.c2, 8);
        [a, b].forEach((o, i) => { const [x, y] = q[i ? q.length - 1 : 0]; disc(c, x, y, 16, '#FFF'); disc(c, x, y, 10, p.c2); label(c, U, p, nm(o, p), x, y + 60, 50, Sx); });
        if (f > 0 && f < 1) at(c, hd.x, hd.y, hd.a + PI / 2, 1, () => { if (m === 4) { c.save(); c.translate(30, 50); ico(c, 'plane', 0, 0, 80, 'rgba(0,0,0,.4)', 3); c.restore(); } ico(c, 'plane', 0, 0, 84, '#FFFFFF', 3.2); });
        if (m === 2) { c.globalAlpha = lt(k, .3, .6); glass(c, W / 2 - 420, 180, 840, 240, 36, .9); U.n((nm(a, { lb: 'en' }) || '').slice(0, 3).toUpperCase(), W / 2 + 250, 280, 96, '#FFF'); U.n((nm(b, { lb: 'en' }) || '').slice(0, 3).toUpperCase(), W / 2 - 250, 280, 96, '#FFF'); ico(c, 'plane', W / 2, 280, 70, p.c2, 3); U.n(fmt(km(a, b)) + ' km', W / 2, 375, 34, p.c2); c.globalAlpha = 1; }
      }],
      // ===== ١٣ تضاريس وقمم
      ['تضاريس وقمم', 'Peaks & terrain', [['قمم', 'Peaks'], ['ألوان الارتفاع', 'Height key'], ['مقطع الطريق', 'Elevation profile'], ['ظلال', 'Hillshade'], ['أعلى نقطة', 'Highest point']], { full: 1, dur: 7, t: { t1: ['العنوان', ['جبال السروات', 'الارتفاعات', 'صعود ونزول', 'تضاريس المملكة', 'أعلى قمة']] }, f: [FAR, FRT, FLB], d: v => ({ area: ['r5', 'r12', 'r4', 'r6', 'r5'][v], route: 'الطائف\nالباحة\nالنماص\nأبها', lb: 'ar' }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const f = areaF(p.area), Sx = sty('rel'), R = m === 2 ? { x: 0, y: 0, w: W, h: H - 520 } : RF;
        const S = m === 2 ? stops(p.route) : [], v1 = m === 2 && S.length > 1 ? fitS(S, R, 160, 1) : m === 3 ? KSA(R) : fitB(f.b, R, 120, 1), v = lerpV(Object.assign({}, v1, { s: v1.s * .8 }), v1, E.inOut(clamp(T / 2, 0, 1)));
        base(c, 'rel', v, R);
        if (m === 3) { c.save(); c.globalCompositeOperation = 'luminosity'; c.globalAlpha = .55; base(c, 'rel', v, R, { vig: false }); c.restore(); }
        const pk = peaks(f.b, m === 4 ? 1 : 6);
        if (m === 0 || m === 4) pk.forEach((o, i) => { const [x, y] = spo(v, R, o), q = clamp((T - 1 - i * .25) / .4, 0, 1); if (q <= 0) return; at(c, x, y, 0, E.back(q), () => { c.fillStyle = m === 4 ? p.c2 : '#FFFFFF'; c.beginPath(); c.moveTo(0, -46); c.lineTo(26, 0); c.lineTo(-26, 0); c.fill(); }); U.n(fmt(o.e) + ' m', x, y + 34, m === 4 ? 56 : 32, '#FFF', { sh: 1 }); if (m === 4) U.t(o.n || '', x, y - 90, 50, '#FFF', { sh: 1 }); });
        if (m === 1) { const g = c.createLinearGradient(160, 0, W - 160, 0); [[0, '#E2C496'], [.25, '#BE8E60'], [.5, '#A07452'], [.75, '#80644F'], [1, '#ECE8E2']].forEach(([o, cc]) => g.addColorStop(o, cc)); c.globalAlpha = lt(k, .6, .6); box(c, 160, H - 330, W - 320, 36, g, 18); ['0', '750', '1500', '2250', '3000 m'].forEach((s, i) => U.n(s, W - 160 - (W - 320) * i / 4, H - 260, 30, '#FFF', { sh: 1 })); c.globalAlpha = 1; }
        if (m === 2 && S.length > 1) { const D = dense(S, 0), q = D.pts.map(([X, Y]) => sp(v, R, X, Y)), fr = prog(T, .6, 1, k); line(c, q, fr, 'glow', p.c2, 9); box(c, 0, H - 520, W, 520, '#0B1216', 0);
          const n = D.pts.length, hs = D.pts.map(([X, Y]) => elev(X / KX + LON0, LAT1 - Y)), mx = Math.max(500, ...hs), gx = i => W - 90 - (W - 180) * i / (n - 1), gy = e => H - 110 - (e / mx) * 300, upto = Math.floor((n - 1) * fr);
          c.beginPath(); c.moveTo(gx(0), H - 110); for (let i = 0; i <= upto; i++) c.lineTo(gx(i), gy(hs[i])); c.lineTo(gx(upto), H - 110); c.closePath(); c.fillStyle = hexA(p.c2, .35); c.fill(); c.beginPath(); for (let i = 0; i <= upto; i++) i ? c.lineTo(gx(i), gy(hs[i])) : c.moveTo(gx(i), gy(hs[i])); c.strokeStyle = p.c2; c.lineWidth = 5; c.stroke();
          U.n(fmt(hs[upto] || 0) + ' m', gx(upto), gy(hs[upto] || 0) - 40, 34, '#FFF'); S.forEach((o, i) => { const j = D.at[i]; U.t(nm(o, p), gx(j), H - 70, 28, '#9FB', { max: 220 }); }); }
        c.globalAlpha = lt(k, .2, .6); U.t(p.t1, W / 2, 250, 96, '#FFF', { sh: 1 }); c.globalAlpha = 1;
      }],
      // ===== ١٤ إطار الخريطة (HUD)
      ['إطار الخريطة', 'Map HUD', [['تكتيكي', 'Tactical'], ['جهاز GPS', 'GPS unit'], ['نظيف', 'Clean'], ['ملاحة', 'Navigation'], ['كلاسيك', 'Classic']], { full: 1, dur: 7, t: { t1: ['المكان', ['الخيران', 'حائل', 'العلا', 'الرياض', 'تبوك']] }, f: [FMS], d: v => ({ ms: ['dark', 'rel', 'sat', 'light', 'paper'][v] }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const o = find(p.t1) || { lon: 46.7, lat: 24.7 }, [X, Y] = P(o.lon, o.lat), kw = o.lon > 46.5 && o.lat > 28.5, s = (kw ? 700 : 260) * (1 + .15 * clamp(T / k.d, 0, 1)), v = { x: X + Math.sin(T * .3) * .05, y: Y, s }, ink = m === 4 ? '#3A2A16' : m === 3 ? '#1B1A17' : m === 1 ? '#B9F227' : m === 0 ? '#5EE6A8' : '#FFFFFF';
        base(c, p.ms, v, RF, { gov: 1 }); const [x, y] = sp(v, RF, X, Y);
        if (m === 0) { c.strokeStyle = hexA(ink, .2); c.lineWidth = 1.5; for (let gx = 0; gx < W; gx += 90) seg(c, gx, 0, gx, H, hexA(ink, .14), 1.5); for (let gy = 0; gy < H; gy += 90) seg(c, 0, gy, W, gy, hexA(ink, .14), 1.5); corners(c, 60, 160, W - 60, H - 160, 70, ink, 6); ring(c, x, y, 70, ink, 3); seg(c, x - 110, y, x - 40, y, ink, 3); seg(c, x + 40, y, x + 110, y, ink, 3); seg(c, x, y - 110, x, y - 40, ink, 3); seg(c, x, y + 40, x, y + 110, ink, 3); }
        else if (m === 1) { c.lineWidth = 60; c.strokeStyle = '#1E2422'; c.strokeRect(0, 0, W, H); box(c, 30, 30, W - 60, 120, 'rgba(10,14,12,.85)', 16); U.n('GPS   3D FIX', 300, 90, 34, ink, { font: 'Handjet', align: 'left' }); if (T % 1 > .5) disc(c, 330, 90, 10, ink); disc(c, x, y, 16, '#FF3B30'); ring(c, x, y, 16, '#FFF', 4); }
        else if (m === 3) { box(c, 40, 80, W - 80, 180, 'rgba(255,255,255,.95)', 30); ico(c, 'navigation', W - 140, 170, 80, '#1A73E8', 2.6); U.t(p.t1, W - 220, 145, 56, '#111', { align: 'right' }); U.n(fmt(12 + Math.floor(T)) + ' km', W - 220, 210, 34, '#1A73E8', { align: 'right' }); at(c, x, y, -PI / 4, 1, () => { c.fillStyle = '#1A73E8'; c.beginPath(); c.moveTo(0, -36); c.lineTo(26, 30); c.lineTo(0, 16); c.lineTo(-26, 30); c.fill(); }); }
        else { disc(c, x, y, 18, p.c2); ring(c, x, y, 18, '#FFF', 5); ringPulse(c, x, y, 20, p.c2, T); }
        // بوصلة + مقياس
        at(c, W - 130, H - 330, -Math.sin(T * .3) * .1, 1, () => { disc(c, 0, 0, 64, m === 4 ? 'rgba(240,226,190,.9)' : 'rgba(0,0,0,.55)'); ring(c, 0, 0, 64, ink, 3); c.fillStyle = '#FF3B30'; c.beginPath(); c.moveTo(0, -48); c.lineTo(12, 0); c.lineTo(-12, 0); c.fill(); c.fillStyle = ink; c.beginPath(); c.moveTo(0, 48); c.lineTo(12, 0); c.lineTo(-12, 0); c.fill(); U.n('N', 0, -88, 28, ink, { sh: m !== 4 && m !== 3 }); });
        const kmPx = s / 111, bar = Math.pow(10, Math.floor(Math.log10(300 / kmPx))), bw = bar * kmPx; box(c, 70, H - 300, bw, 14, ink, 0); box(c, 70, H - 300, bw / 2, 14, m === 4 ? '#EFE0BA' : '#000', 0); U.n(fmt(bar) + ' km', 70 + bw / 2, H - 255, 28, ink, { sh: m !== 4 && m !== 3 });
        U.n(`${o.lat.toFixed(4)}°N   ${o.lon.toFixed(4)}°E`, W / 2, H - 190, 36, ink, { font: m === 0 || m === 1 ? 'Handjet' : 'Rubik', sh: m !== 4 && m !== 3 });
        if (m !== 3) U.t(p.t1, W / 2, m === 1 ? 260 : 220, 70, ink, { sh: m !== 4 });
      }],
      // ===== ١٥ بطاقة مكان
      ['بطاقة مكان', 'Place card', [['أفقية', 'Horizontal'], ['عمودية', 'Vertical'], ['دائرية', 'Round'], ['زجاج', 'Glass'], ['تذكرة', 'Ticket']], { y: .72, dur: 6, anim: 'pop', t: { t1: ['المكان', ['العلا', 'حائل', 'الخيران', 'أبها', 'تبوك']], t2: ['السطر الثاني', ['منطقة المدينة المنورة', 'شمال السعودية', 'جنوب الكويت', 'منطقة عسير', 'شمال غرب المملكة']] }, f: [FMS], d: v => ({ ms: ['sat', 'rel', 'dark', 'sat', 'light'][v] }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 0); const o = find(p.t1) || { lon: 46.7, lat: 24.7 }, [X, Y] = P(o.lon, o.lat), kw = o.lon > 46.5 && o.lat > 28.5, zoom = (kw ? 600 : 220) * (1 + .1 * clamp(T / k.d, 0, 1));
        const card = (R, rad) => { drop(c, 40, .45); c.save(); c.beginPath(); rad === 'c' ? c.arc(R.x + R.w / 2, R.y + R.h / 2, R.w / 2, 0, TAU) : rr(c, R.x, R.y, R.w, R.h, rad); c.fillStyle = '#000'; c.fill(); nod(c); c.clip(); base(c, p.ms, { x: X, y: Y, s: zoom }, R, { gov: 1 }); const cx = R.x + R.w / 2, cy = R.y + R.h / 2; pin(c, cx, cy + 20, 40, p.c2); c.restore(); };
        const coords = `${o.lat.toFixed(3)}°N ${o.lon.toFixed(3)}°E`;
        if (m === 0) { box(c, -470, -150, 940, 300, 'rgba(12,16,18,.92)', 36); card({ x: 150, y: -130, w: 300, h: 260 }, 26); U.t(p.t1, 110, -50, 66, '#FFF', { align: 'right', max: 520 }); U.t(p.t2, 110, 20, 34, p.c2, { align: 'right', max: 520 }); U.n(coords, 110, 80, 26, 'rgba(255,255,255,.7)', { align: 'right' }); }
        else if (m === 1) { box(c, -260, -340, 520, 680, '#FFFFFF', 40); card({ x: -230, y: -310, w: 460, h: 420 }, 28); U.t(p.t1, 0, 170, 62, '#111', { max: 460 }); U.t(p.t2, 0, 235, 32, mix(p.c2, '#000', .25), { max: 460 }); U.n(coords, 0, 290, 24, '#666'); }
        else if (m === 2) { card({ x: -200, y: -260, w: 400, h: 400 }, 'c'); ring(c, 0, -60, 200, '#FFF', 12); U.t(p.t1, 0, 210, 66, '#FFF', { sh: 1 }); U.t(p.t2, 0, 275, 34, p.c2, { sh: 1 }); }
        else if (m === 3) { glass(c, -450, -190, 900, 380, 44, .7); card({ x: -420, y: -160, w: 320, h: 320 }, 30); U.t(p.t1, 380, -60, 64, '#FFF', { align: 'right', max: 440 }); U.t(p.t2, 380, 10, 34, p.c2, { align: 'right', max: 440 }); U.n(coords, 380, 80, 26, 'rgba(255,255,255,.75)', { align: 'right' }); }
        else { box(c, -460, -170, 920, 340, '#F4EEDF', 26); c.setLineDash([10, 10]); seg(c, -130, -150, -130, 150, '#B9AE94', 3); c.setLineDash([]); disc(c, -130, -170, 26, 'rgba(0,0,0,0)'); card({ x: -440, y: -150, w: 290, h: 300 }, 18); U.t(p.t1, 400, -50, 64, '#2A1A0C', { align: 'right', max: 480, font: 'Aref Ruqaa' }); U.t(p.t2, 400, 20, 32, '#8B6B43', { align: 'right', max: 480 }); U.n(coords, 400, 90, 26, '#8B6B43', { align: 'right' }); }
      }],
      // ===== ١٦ شريط الرحلة
      ['شريط الرحلة', 'Trip bar', [['شريط', 'Bar'], ['مع خريطة', 'With map'], ['سطرين', 'Two-line'], ['ملاحة', 'Navigation'], ['أسفل الشاشة', 'Lower third']], { y: .82, dur: 7, anim: 'pop', t: { t1: ['من', 'الكويت'], t2: ['إلى', ['العلا', 'حائل', 'أبها', 'تبوك', 'الخيران']], t3: ['معلومة', ['١٢٠٠ كم', 'اليوم الأول', '٩ ساعات', 'المرحلة ٢', 'كشتة']] }, f: [FMS], d: v => ({ ms: ['dark', 'sat', 'light', 'dark', 'rel'][v] }) }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 0); const a = find(p.t1), b = find(p.t2), f = prog(T, .4, 1, k);
        if (m === 1 && a && b) { const R = { x: -470, y: -330, w: 940, h: 420 }; drop(c, 40, .4); c.save(); c.beginPath(); rr(c, R.x, R.y, R.w, R.h, 30); c.fillStyle = '#000'; c.fill(); nod(c); c.clip(); const v = fitS([a, b], R, 70, 1); base(c, p.ms, v, R, { vig: false }); const q = dense([a, b], 1).pts.map(([X, Y]) => sp(v, R, X, Y)); const hd = line(c, q, f, 'glow', p.c2, 8); disc(c, hd.x, hd.y, 12, '#FFF'); c.restore(); }
        const y0 = m === 1 ? 140 : 0, w = 940;
        if (m === 4) { box(c, -540, y0 - 110, 1080, 220, 'rgba(8,12,14,.86)', 0); box(c, -540, y0 - 110, 1080 * f, 6, p.c2, 0); }
        else if (m === 3) { box(c, -w / 2, y0 - 120, w, 240, '#FFFFFF', 40); ico(c, 'navigation', -w / 2 + 90, y0, 70, '#1A73E8', 2.6); }
        else box(c, -w / 2, y0 - 110, w, 220, 'rgba(12,16,18,.9)', 40);
        const ink = m === 3 ? '#111' : '#FFF', sub = m === 3 ? '#1A73E8' : p.c2;
        U.t(p.t1, w / 2 - 60, y0 - 35, 50, ink, { align: 'right', max: 300 }); U.t(p.t2, -w / 2 + (m === 3 ? 160 : 60), y0 - 35, 50, ink, { align: 'left', max: 300 });
        const x0 = w / 2 - 70, x1 = -w / 2 + (m === 3 ? 170 : 70); seg(c, x0, y0 + 40, x1, y0 + 40, hexA(ink, .2), 8); seg(c, x0, y0 + 40, x0 + (x1 - x0) * f, y0 + 40, sub, 8); disc(c, x0 + (x1 - x0) * f, y0 + 40, 16, sub);
        if (m === 0 || m === 4) { at(c, x0 + (x1 - x0) * f, y0 + 40, -PI / 2, 1, () => G.KIT.car(c, 'top', 0, 0, 60, { plain: 1 })); }
        chip(c, U, p.t3, 0, y0 - 35, 34, hexA(sub, .2), sub);
      }],
      // ===================================================== سينمائي ١: طيران فوق التضاريس
      ['طيران فوق التضاريس · سينمائي', 'Terrain flyover · Cinematic', [['مدار', 'Orbit'], ['اقتراب', 'Dolly in'], ['فوق الجبال', 'Low pass'], ['من الشمال', 'North sweep'], ['كشف الأفق', 'Horizon reveal']], { full: 1, dur: 8, t: { t1: ['المكان', ['أبها', 'العلا', 'جبل اللوز', 'حائل', 'الطائف']], t2: ['السطر الثاني', ['جبال السروات', 'المدينة القديمة', 'تبوك', 'جبال أجا وسلمى', 'مصيف المملكة']] }, f: [FMS3], d: v => ({ ms: ['sat', 'sat', 'rel', 'sat', 'rel'][v] }), pal: [['#FFFFFF', '#FFC46B', '#0E1E25']] }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const o = find(p.t1) || { lon: 42.5, lat: 18.2 }, [X, Y] = P(o.lon, o.lat), u = clamp(T / k.d, 0, 1), e = E.inOut(u);
        const cam = [{ x: X, y: Y, d: 1.9, pitch: 26, yaw: -30 + T * 9 }, { x: X, y: Y, d: 5 - 3.4 * e, pitch: 50 - 26 * e, yaw: 10 }, { x: X, y: Y + .9 - 1.6 * u, d: 1.1, pitch: 13, yaw: 0 }, { x: X - .8 + 1.6 * e, y: Y, d: 1.7, pitch: 20, yaw: 180 }, { x: X, y: Y, d: 2.4, pitch: 86 - 72 * e, yaw: -15 }][m];
        cam.ms = p.ms; cam.ex = 8; sky(c, RF, '#3D6E8C', '#F2C38B', .5);
        const r = terrain(c, RF, cam, { fog: hex3('#E8C9A0'), fn: 1.2, ff: 6 });
        const [x, y, vis] = r.proj(X, Y, .02); if (vis && u > .45) { const q = clamp((u - .45) / .1, 0, 1); c.globalAlpha = q; seg(c, x, y, x, y - 120, '#FFF', 3); disc(c, x, y - 120, 10, p.c2); c.globalAlpha = 1; }
        grain(c, T, .07); bars(c, lt(k, 0, 1)); cineTitle(c, U, p, k, H - 420, 1.4);
      }],
      // ===================================================== سينمائي ٢: مسار ثلاثي الأبعاد
      ['مسار ثلاثي الأبعاد · سينمائي', '3D route · Cinematic', [['متابعة', 'Follow'], ['مدار عالي', 'High orbit'], ['جانبي', 'Side'], ['مطاردة', 'Chase'], ['نظرة شاملة', 'Overview']], { full: 1, dur: 9, t: { t1: ['العنوان', ['الطريق إلى العلا', 'رحلة الجنوب', 'طريق الشمال', 'كشتة حائل', 'رحلتنا']] }, f: [FRT, FMS3, FLB], d: v => ({ route: R1[[0, 2, 1, 3, 4][v]], ms: ['sat', 'rel', 'sat', 'sat', 'rel'][v], lb: 'ar' }), pal: [['#FFFFFF', '#FF8A2A', '#1FA3A8']] }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const S = stops(p.route); if (S.length < 2) { sky(c, RF, '#1C3440', '#C9A57A'); return; }
        const D = dense(S, 0), L = cumL(D.pts), tot = L[L.length - 1], f = prog(T, .8, 1.4, k), at_ = e => { let j = L.findIndex(x => x >= e); j = j < 0 ? D.pts.length - 1 : Math.max(1, j); const t = (e - L[j - 1]) / ((L[j] - L[j - 1]) || 1); return [D.pts[j - 1][0] + (D.pts[j][0] - D.pts[j - 1][0]) * t, D.pts[j - 1][1] + (D.pts[j][1] - D.pts[j - 1][1]) * t]; };
        const h = at_(tot * f), a = at_(Math.min(tot, tot * f + tot * .06)), b = at_(Math.max(0, tot * f - tot * .06)), tx = a[0] - b[0], ty = a[1] - b[1], yaw = Math.atan2(-tx, -ty) * 180 / PI;
        const lo = D.pts.map(q => q[0]), la = D.pts.map(q => q[1]), cx = (Math.min(...lo) + Math.max(...lo)) / 2, cy = (Math.min(...la) + Math.max(...la)) / 2, span = Math.max(Math.max(...lo) - Math.min(...lo), Math.max(...la) - Math.min(...la), 1);
        const cam = [{ x: h[0], y: h[1], d: 1.6, pitch: 24, yaw }, { x: cx, y: cy, d: span * 1.5, pitch: 50, yaw: -20 + T * 4 }, { x: h[0], y: h[1], d: 2, pitch: 22, yaw: yaw + 90 }, { x: h[0], y: h[1], d: .8, pitch: 12, yaw }, { x: cx + (h[0] - cx) * E.inOut(clamp((T - 3) / 4, 0, 1)), y: cy + (h[1] - cy) * E.inOut(clamp((T - 3) / 4, 0, 1)), d: span * 1.4 - (span * 1.4 - 1.4) * E.inOut(clamp((T - 3) / 4, 0, 1)), pitch: 60 - 35 * E.inOut(clamp((T - 3) / 4, 0, 1)), yaw: 0 }][m];
        cam.ms = p.ms; cam.ex = 7; sky(c, RF, '#2B5872', '#F0C08A', .5);
        const r = terrain(c, RF, cam, { fog: hex3('#E9C79A'), fn: 1.4, ff: 6 }), fine = D.pts.flatMap((q, i) => i ? Array.from({ length: 4 }, (_, j) => [D.pts[i - 1][0] + (q[0] - D.pts[i - 1][0]) * (j + 1) / 4, D.pts[i - 1][1] + (q[1] - D.pts[i - 1][1]) * (j + 1) / 4]) : [q]);
        line3(c, r, fine, 1, 'rgba(255,255,255,.45)', 6, { glow: false, core: false }); line3(c, r, fine, f, p.c2, 13);
        S.forEach((o, i) => { const [X, Y] = P(o.lon, o.lat), [x, y, vis] = r.proj(X, Y, .03); if (!vis || x < -100 || x > W + 100 || y < 0 || y > H) return; const reached = L[D.at[i]] <= tot * f + 1e-6; c.globalAlpha = reached ? 1 : .6; seg(c, x, y + 0, x, y - 90, '#FFF', 3); disc(c, x, y - 90, 12, reached ? p.c2 : '#FFF'); label(c, U, p, nm(o, p), x, y - 140, 44, { ink: '#FFF', dark: 1 }); c.globalAlpha = 1; });
        const [hx, hy, hv] = r.proj(h[0], h[1], .01); if (hv) { disc(c, hx, hy, 12, '#FFF'); ringPulse(c, hx, hy, 16, p.c2, T); }
        grain(c, T, .06); bars(c, lt(k, 0, 1)); c.globalAlpha = lt(k, .6, .8) * (1 - lt(k, 3.2, .8)); U.t(p.t1, W / 2, H - 360, 92, p.c1, { sh: 1 }); c.globalAlpha = 1;
      }],
      // ===================================================== سينمائي ٣: زوم من الفضاء
      ['زوم من الفضاء · سينمائي', 'Zoom from space · Cinematic', [['دبوس', 'Pin'], ['عنوان', 'Title'], ['إحداثيات', 'Coordinates'], ['حدود المنطقة', 'Region outline'], ['مع مسار', 'With route']], { full: 1, dur: 8, t: { t1: ['المكان', ['الخيران', 'العلا', 'أبها', 'الرياض', 'حائل']], t2: ['السطر الثاني', ['الكويت', 'السعودية', 'عسير', 'قلب المملكة', 'من الكويت']] }, f: [FRT, FMS3], d: v => ({ route: 'الكويت\nحفر الباطن\nحائل', ms: 'sat' }), pal: [['#FFFFFF', '#5EE6FF', '#E99320']] }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const o = find(p.t1) || { lon: 46.7, lat: 24.7 }, [X, Y] = P(o.lon, o.lat), u = E.inOut(clamp((T - .3) / (k.d - 2.6), 0, 1)), d = Math.exp(Math.log(24) + (Math.log(1.6) - Math.log(24)) * u), cx = MW / 2 + (X - MW / 2) * Math.min(1, u * 1.6), cy = MH / 2 + (Y - MH / 2) * Math.min(1, u * 1.6);
        c.fillStyle = '#02040A'; c.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) disc(c, rnd(i) * W, rnd(i + 99) * H, rnd(i + 7) * 2.2 + .4, `rgba(255,255,255,${.3 + rnd(i + 3) * .6})`);
        const fl = clamp((u - .55) / .45, 0, 1); if (fl > 0) { c.globalAlpha = fl; sky(c, RF, '#24465C', '#E9C79A', .5); c.globalAlpha = 1; }
        const area = m === 3 ? (o.f || areaByName(p.t2)) : null, S = m === 4 ? stops(p.route) : [];
        const r = terrain(c, RF, { x: cx, y: cy, d, pitch: 88 - 58 * clamp((u - .45) / .55, 0, 1), yaw: -12 * u, ms: p.ms, ex: 7 }, { edge: .06 * (1 - fl), fog: hex3('#E9C79A'), fn: 1.6, ff: 6 + 20 * (1 - fl), key: (area ? 'a' + area.ar : '') + p.c2, ov: area ? (x) => { x.fillStyle = hexA(p.c2, .22); x.fill(path2(area)); } : null });
        if (area) ringPts(area).forEach(q => line3(c, r, q, 1, p.c2, 6, { core: false }));
        if (S.length > 1) line3(c, r, dense(S, 0).pts, clamp((u - .6) / .4, 0, 1), p.c2, 10);
        const [x, y, vis] = r.proj(X, Y, .01), q = clamp((T - (k.d - 2.4)) / .6, 0, 1);
        if (vis && q > 0) { if (m === 0 || m === 4) at(c, x, y, 0, E.back(q), () => pin(c, 0, 0, 56, p.c3)); else { disc(c, x, y, 12, p.c2); ringPulse(c, x, y, 16, p.c2, T); } }
        c.globalAlpha = q;
        if (m === 2) { U.n(`${o.lat.toFixed(4)}° N`, W / 2, H - 470, 64, '#FFF', { font: 'Handjet', sh: 1 }); U.n(`${o.lon.toFixed(4)}° E`, W / 2, H - 390, 64, '#FFF', { font: 'Handjet', sh: 1 }); U.t(p.t1, W / 2, H - 290, 54, p.c2, { sh: 1 }); }
        else if (m === 1) { c.save(); c.font = G.H.F(p.font, 120); c.restore(); U.t(p.t1, W / 2, H / 2 - 260, 140, '#FFF', { sh: 1 }); U.t(p.t2, W / 2, H / 2 - 150, 46, p.c2, { sh: 1 }); }
        else { U.t(p.t1, W / 2, H - 380, 92, '#FFF', { sh: 1 }); U.t(p.t2, W / 2, H - 295, 40, p.c2, { sh: 1 }); }
        c.globalAlpha = 1; grain(c, T, .06);
      }],
      // ===================================================== سينمائي ٤: كشف المنطقة 3D
      ['كشف المنطقة 3D · سينمائي', '3D region reveal · Cinematic', [['حافة مضيئة', 'Glowing edge'], ['ذهبي', 'Golden'], ['تعتيم', 'Dimmed'], ['ضوء يمر', 'Light sweep'], ['اسم كبير', 'Big title']], { full: 1, dur: 8, t: { t1: ['العنوان', ''] }, f: [FAR, FMS3, FLB], d: v => ({ area: ['r5', 'r3', 'r7', 'r8', 'r6'][v], ms: ['sat', 'rel', 'sat', 'sat', 'rel'][v], lb: 'ar' }), pal: [['#FFFFFF', '#FFB347', '#5EE6FF']] }, (c, p, k, m, T, U) => {
        if (!ready()) return wait(c, 1); const f = areaF(p.area), [X0, Y0] = P(f.b[0], f.b[3]), [X1, Y1] = P(f.b[2], f.b[1]), span = Math.max(X1 - X0, Y1 - Y0, .4), [X, Y] = P(f.c[0], f.c[1]), e = E.inOut(clamp(T / k.d, 0, 1)), col = m === 1 ? '#FFC75A' : p.c2;
        sky(c, RF, '#1E3A4C', '#E8B98A', .5);
        const q = lt(k, .8, 1.4), sw = (T * .35) % 1;
        const r = terrain(c, RF, { x: X, y: Y, d: span * (2.1 - .5 * e), pitch: 46 - 14 * e, yaw: -35 + 50 * e, ms: p.ms, ex: 7 }, { dim: m === 2 ? 1 - .45 * q : 1, fog: hex3('#E8C29A'), fn: 1.3, ff: 5, key: f.ar + q.toFixed(2) + col + m + (m === 3 ? sw.toFixed(2) : ''), ov: (x, px) => { x.lineJoin = 'round'; const A = path2(f);
          if (m === 2) { x.save(); x.fillStyle = `rgba(0,0,0,${.0})`; x.restore(); x.save(); x.fillStyle = hexA(col, .12 * q); x.fill(A); x.restore(); }
          if (m === 3) { x.save(); x.clip(A); const gx = X0 + (X1 - X0) * (sw * 1.6 - .3), g = x.createLinearGradient(gx - span * .2, 0, gx + span * .2, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,240,200,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(X0 - 1, Y0 - 1, X1 - X0 + 2, Y1 - Y0 + 2); x.restore(); }
          x.globalAlpha = q * .5; x.strokeStyle = hexA(col, .5); x.lineWidth = px * 10; x.stroke(A); x.globalAlpha = 1; } });
        c.globalAlpha = q; ringPts(f).forEach(rg => line3(c, r, rg, 1, col, 8)); c.globalAlpha = 1;
        const [x, y, vis] = r.proj(X, Y, .05), title = p.t1 || (p.lb === 'en' ? f.en : f.ar);
        c.globalAlpha = lt(k, 1.8, .9);
        if (m === 4) { U.t(title, W / 2, 470, 170, '#FFF', { sh: 1, max: 980 }); seg(c, W / 2 - 200, 580, W / 2 + 200, 580, col, 5); }
        else if (vis) { seg(c, x, y, x, y - 160, '#FFF', 3); U.t(title, x, y - 220, 84, '#FFF', { sh: 1, max: 900 }); }
        c.globalAlpha = 1; grain(c, T, .06); bars(c, lt(k, 0, 1));
      }]
    ];

    // أعلى القمم داخل مربع (للتصاميم اللي تعرض القمم)
    const PK = new Map();
    function peaks(b, n) { const key = b.join() + n; if (PK.has(key)) return PK.get(key); const h = M.hm, out = []; if (!h) return out; const step = .25; for (let lo = b[0]; lo < b[2]; lo += step) for (let la = b[1]; la < b[3]; la += step) { let best = null; for (let x = lo; x < lo + step; x += h.r) for (let y = la; y < la + step; y += h.r) { const e = elev(x, y); if (!best || e > best.e) best = { lon: x, lat: y, e }; } if (best && best.e > 400) out.push(best); }
      out.sort((a, c2) => c2.e - a.e); const pick = []; for (const o of out) { if (pick.every(q => Math.hypot(q.lon - o.lon, q.lat - o.lat) > .6)) pick.push(o); if (pick.length >= n) break; }
      pick.forEach(o => { let bn = null, bd = .5; M.geo.city.forEach(([ar, en, lon, lat]) => { const d = Math.hypot(lon - o.lon, lat - o.lat); if (d < bd) { bd = d; bn = ar; } }); o.n = bn; o.e = Math.round(o.e); }); PK.set(key, pick); return pick; }

    fam(CAT, 'Maps', 'map_', ENG, { font: 'Changa', pal: [['#FFFFFF', '#E99320', '#1FA3A8'], ['#FFFFFF', '#FF6B2C', '#5EE6FF'], ['#FFFFFF', '#B9F227', '#1FA3A8'], ['#FFFFFF', '#D6452B', '#1FA3A8'], ['#FFFFFF', '#5EE6FF', '#E99320']] });
    Object.keys(G.TYPES).forEach(id => { if (id.startsWith('map_')) G.TYPES[id].tt = G.TYPES[id].dur * .72; });
  }
  if (typeof module === 'object' && module.exports) module.exports = add; else self.MontajiGFX.extend(add);
})();
