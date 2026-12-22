/* لقطة — باقة «ريفيو تقني»: تاقات بكسل، عنوان بزوايا، دائرة تركيز، معلومات صغيرة، رقم بدائرة، قائمة، جدول مواصفات، نهاية الفيديو.
   مستوحاة من ستايل ريلز مراجعات الأجهزة: خلفيات داكنة، حدود ملونة (ليموني ووردي)، وخط بكسل للإنجليزي. */
(function () {
  function add(G) {
    const K = G.K7, { box, drop, nod, ring, TAU, EN } = K, { clamp, E, hexA, rr } = G.H, { fam, corners } = G.K10, F = G.H.F;
    const CAT = 'نسخ ستايل ١';
    const PX = 'Handjet', AR = s => /[\u0600-\u06FF]/.test(String(s || ''));
    const wid = (c, s, font, z) => { c.save(); c.font = F(font, z); const w = c.measureText(String(s || '')).width; c.restore(); return w; };
    const txt = (c, s, x, y, z, col, font, o) => { s = String(s || ''); if (!s) return; o = o || {}; c.save(); c.font = F(font, z); c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.direction = /[\u0600-\u06FF]/.test(s) ? 'rtl' : 'ltr'; if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = z * .5; } c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
    // دخول فيه رمشة مثل الشاشات القديمة
    const flick = (U, k) => { const a = U.inn(0, .35); return k.lt < .35 ? (Math.floor(k.lt * 40) % 3 === 0 ? .25 : 1) * a : 1; };
    // أيقونات من مكتبة Lucide اللي داخل التطبيق
    const IC = [['camera', 'كاميرا', 'Camera'], ['smartphone', 'جوال', 'Phone'], ['laptop', 'لابتوب', 'Laptop'], ['headphones', 'سماعة', 'Headphones'], ['watch', 'ساعة', 'Watch'], ['mic', 'مايك', 'Mic'], ['video', 'فيديو', 'Video'], ['tv', 'شاشة', 'Screen'], ['zap', 'سرعة', 'Speed'], ['battery-charging', 'شحن', 'Charging'], ['bluetooth', 'بلوتوث', 'Bluetooth'], ['wifi', 'واي فاي', 'Wi-Fi'], ['cable', 'كيبل', 'Cable'], ['plug', 'فيش', 'Plug'], ['droplets', 'ماء', 'Water'], ['shield-check', 'حماية', 'Protection'], ['tag', 'سعر', 'Price'], ['gift', 'هدية', 'Gift'], ['shopping-bag', 'تسوق', 'Shopping'], ['map-pin', 'موقع', 'Location'], ['star', 'نجمة', 'Star'], ['crown', 'تاج', 'Crown'], ['sparkles', 'لمعة', 'Sparkles'], ['flame', 'نار', 'Flame'], ['award', 'جائزة', 'Award'], ['clock', 'وقت', 'Time'], ['car', 'سيارة', 'Car'], ['plane', 'طيارة', 'Plane'], ['heart', 'قلب', 'Heart'], ['thumbs-up', 'لايك', 'Like'], ['share-2', 'شير', 'Share'], ['user-plus', 'تابع', 'Follow'], ['bell', 'جرس', 'Bell'], ['check', 'صح', 'Check'], ['', 'بدون', 'None']];
    const ICSEL = {}; IC.forEach(([k, ar, en]) => { ICSEL[k] = ar; EN[ar] = en; }); EN['الأيقونة'] = 'Icon';
    const icF = d => ['ic', 'الأيقونة', 'sel', ICSEL];
    // يختار الأيقونة من الكلمة نفسها (سماعات ← سماعة، لابتوب ← لابتوب ...)
    const KW = [[/سماع|head|ear|airpod/i, 'headphones'], [/لابتوب|laptop|ماك|mac/i, 'laptop'], [/جوال|موبايل|ايفون|آيفون|phone/i, 'smartphone'], [/ساع|watch/i, 'watch'], [/كامير|camera|تصوير/i, 'camera'], [/مايك|mic|صوت/i, 'mic'], [/فيديو|video|4k|6k|fps/i, 'video'], [/شاش|tv|screen|display|amoled/i, 'tv'], [/جيم|العاب|ألعاب|game/i, 'tv'], [/اكسسوار|accessor|كيبل|cable/i, 'cable'], [/شحن|بطاري|charg|battery/i, 'battery-charging'], [/بلوتوث|bluetooth/i, 'bluetooth'], [/ماء|مقاوم|water/i, 'droplets'], [/سعر|خصم|price|sale|دينار|ريال/i, 'tag'], [/هدي|gift/i, 'gift'], [/سيار|car/i, 'car'], [/سرع|speed|gbps|fast/i, 'zap'], [/موقع|فرع|مول|mall|location/i, 'map-pin'], [/لايك|like/i, 'thumbs-up'], [/شير|share/i, 'share-2'], [/تابع|follow/i, 'user-plus'], [/حمي|حماي|protect/i, 'shield-check']];
    const kw = s => { for (const [r, n] of KW) if (r.test(s)) return n; return 'check'; };
    const icon = (c, n, x, y, z, col) => { if (n) K.ico(c, n, x, y, z, col, 2.2); };
    const PAL5 = [['#C6FF3D', '#FFFFFF', '#0B120A'], ['#FF4F9A', '#FFFFFF', '#140A10'], ['#FFD60A', '#FFFFFF', '#141206'], ['#3DE0FF', '#FFFFFF', '#06121A'], ['#FFFFFF', '#FFFFFF', '#101214']];
    const MODES = [['ليموني', 'Lime'], ['وردي', 'Pink'], ['أصفر', 'Yellow'], ['سماوي', 'Cyan'], ['أبيض', 'White']];

    const ENG = [
      // ١ تاق بكسل: عنوان إنجليزي بخط بكسل وتحته سطر صغير
      ['تاق بكسل', 'Pixel tag', MODES, { y: .62, dur: 3, pal: PAL5, f: [icF()], d: v => ({ ic: ['video', 'smartphone', 'zap', 'mic', 'camera'][v] }), t: { t1: ['العنوان', ['CAPTURE CARD', 'NO PHONE', '40 GBPS', 'AI COACH', '6K RAW']], t2: ['السطر الصغير', ['4K · 60 FPS', 'NEEDED', 'THUNDERBOLT 3', 'PERSONAL', 'CINEMA RAW LIGHT']] } }, (c, p, k, m, T, U) => {
        const z = 96, z2 = 32, iw = p.ic ? 96 : 0, w = Math.max(wid(c, p.t1, PX, z), wid(c, p.t2, PX, z2)) + 80 + iw, h = p.t2 ? 150 : 112, s = .6 + .4 * U.back(0, .4);
        c.globalAlpha *= flick(U, k) * U.out(); c.scale(s, s);
        drop(c, 30, .45); box(c, -w / 2, -h / 2, w, h, hexA(p.c3, .92), 16); nod(c);
        c.strokeStyle = p.c1; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 16); c.stroke();
        c.strokeStyle = hexA(p.c1, .25); c.lineWidth = 2; rr(c, -w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 10); c.stroke();
        if (iw) { box(c, -w / 2 + 22, -h / 2 + 22, iw - 10, h - 44, hexA(p.c1, .14), 12); icon(c, p.ic, -w / 2 + 22 + (iw - 10) / 2, 0, 56, p.c1); }
        txt(c, p.t1, iw / 2, p.t2 ? -18 : 2, z, p.c1, PX, { glow: hexA(p.c1, .6) });
        if (p.t2) txt(c, p.t2, iw / 2, 44, z2, hexA(p.c2, .8), PX);
      }],
      // ٢ عنوان بزوايا: كلمة صغيرة فوق، عنوان كبير، وسطر تحت، وزوايا ملونة
      ['عنوان بزوايا', 'Bracket title', [MODES[1], MODES[0], MODES[2], MODES[3], MODES[4]], { y: .3, dur: 4, pal: [['#FF4F9A', '#FFFFFF', '#140A10'], ['#C6FF3D', '#FFFFFF', '#0B120A'], ['#FFD60A', '#FFFFFF', '#141206'], ['#3DE0FF', '#FFFFFF', '#06121A'], ['#FFFFFF', '#FFFFFF', '#101214']], t: { t1: ['العنوان', 'اكسايت'], t2: ['تحت العنوان', 'جابر مول'], t3: ['فوق العنوان', 'افتتاح الفرع الجديد'] } }, (c, p, k, m, T, U) => {
        const z = 120, w = Math.max(wid(c, p.t1, p.font, z), wid(c, p.t2, p.font, 54)) + 160, h = 300, a = U.inn(0, .5), o = U.out();
        c.globalAlpha *= o; const g = 40 * (1 - E.back(clamp(k.lt / .5, 0, 1)));
        c.save(); c.globalAlpha *= a * .9; box(c, -w / 2, -h / 2, w, h, hexA(p.c3, .55), 18); c.restore();
        corners(c, -w / 2 - g, -h / 2 - g, w / 2 + g, h / 2 + g, 56, p.c1, 9);
        if (p.t3) { const pw = wid(c, p.t3, p.font, 30) + 44; c.globalAlpha *= U.inn(.2, .4); box(c, -pw / 2, -h / 2 + 22, pw, 48, hexA('#000000', .55), 24); c.strokeStyle = hexA('#FFFFFF', .2); c.lineWidth = 2; rr(c, -pw / 2, -h / 2 + 22, pw, 48, 24); c.stroke(); txt(c, p.t3, 0, -h / 2 + 47, 30, hexA(p.c2, .85), p.font); }
        txt(c, p.t1, 0, 4 + 20 * (1 - U.inn(.15, .5)), z, p.c1, p.font, { glow: hexA(p.c1, .35) });
        txt(c, p.t2, 0, 100, 54, p.c2, p.font);
      }],
      // ٣ دائرة تركيز: حلقة تنرسم حول شي بالصورة، وتحتها كلمة
      ['دائرة تركيز', 'Focus ring', [['ذهبي', 'Gold'], ['وردي', 'Pink'], ['ليموني', 'Lime'], ['أبيض', 'White'], ['هدف', 'Target']], { y: .45, dur: 3.5, pal: [['#F5B82E', '#FFFFFF', '#000000'], ['#FF4F9A', '#FFFFFF', '#000000'], ['#C6FF3D', '#FFFFFF', '#000000'], ['#FFFFFF', '#FFFFFF', '#000000'], ['#FF4F9A', '#FFFFFF', '#3DE0FF']], t: { t1: ['الكلمة', ['40 ملم', 'حلقة نحاس', '380 جرام', 'مايك مخفي', 'جابر مول']] } }, (c, p, k, m, T, U) => {
        const R = 150, q = E.out(clamp(k.lt / .7, 0, 1)), o = U.out(); c.globalAlpha *= o;
        if (m === 4) { const s = 1 + .25 * (1 - q); c.save(); c.scale(s, s); c.strokeStyle = p.c3; c.lineWidth = 6; const L = 46; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a * R, b * (R - L)); c.lineTo(a * R, b * R); c.lineTo(a * (R - L), b * R); c.stroke(); }); c.restore(); const pu = (T * .8) % 1; c.strokeStyle = hexA(p.c1, 1 - pu); c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 30 + pu * 90, 0, TAU); c.stroke(); c.fillStyle = p.c1; c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.fill(); }
        else { c.save(); c.shadowColor = hexA(p.c1, .8); c.shadowBlur = 24; c.strokeStyle = p.c1; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + TAU * q); c.stroke(); c.restore(); }
        const a = U.inn(.5, .4), lw = wid(c, p.t1, p.font, 40) + 50; c.globalAlpha *= a; box(c, -lw / 2, R + 34, lw, 64, 'rgba(10,10,14,.85)', 32); c.strokeStyle = hexA(p.c1, .6); c.lineWidth = 2; rr(c, -lw / 2, R + 34, lw, 64, 32); c.stroke(); txt(c, p.t1, 0, R + 67, 40, p.c2, p.font);
      }],
      // ٤ معلومة صغيرة: كبسولة داكنة فيها نقطة ملونة
      ['معلومة صغيرة', 'Info chip', [['داكن', 'Dark'], ['وردي', 'Pink'], ['ليموني', 'Lime'], ['زجاج', 'Glass'], ['فاتح', 'Light']], { y: .4, dur: 3, pal: [['#FF4F9A', '#FFFFFF', '#0C0C12'], ['#FF4F9A', '#FFFFFF', '#2A0D1C'], ['#C6FF3D', '#FFFFFF', '#0B120A'], ['#3DE0FF', '#FFFFFF', '#1C1C22'], ['#E99320', '#111111', '#F4F4F4']], f: [icF()], d: v => ({ ic: ['tag', 'battery-charging', 'droplets', 'bluetooth', 'sparkles'][v] }), t: { t1: ['الكلمة', ['380 جرام', 'شحن 40 ساعة', 'مقاوم للماء', 'بلوتوث 5.3', 'خفيفة']] } }, (c, p, k, m, T, U) => {
        const z = 44, w = wid(c, p.t1, p.font, z) + (p.ic ? 130 : 110), h = 84, s = U.back(0, .4); c.globalAlpha *= U.out(); c.scale(s, s);
        drop(c, 24, .4); box(c, -w / 2, -h / 2, w, h, m === 3 ? 'rgba(40,40,48,.6)' : hexA(p.c3, .9), h / 2); nod(c);
        c.strokeStyle = m === 0 || m === 3 ? 'rgba(255,255,255,.18)' : p.c1; c.lineWidth = m === 0 || m === 3 ? 2 : 4; rr(c, -w / 2, -h / 2, w, h, h / 2); c.stroke();
        const rtl = /[\u0600-\u06FF]/.test(p.t1), dx = rtl ? w / 2 - (p.ic ? 48 : 38) : -w / 2 + (p.ic ? 48 : 38);
        if (p.ic) icon(c, p.ic, dx, 0, 42 + Math.sin(T * 5) * 2, p.c1); else { c.fillStyle = p.c1; c.beginPath(); c.arc(dx, 0, 11 + Math.sin(T * 6) * 2, 0, TAU); c.fill(); }
        txt(c, p.t1, rtl ? -(p.ic ? 24 : 14) : (p.ic ? 24 : 14), 2, z, p.c2, p.font);
      }],
      // ٥ رقم بدائرة: الرقم يعد لين يوصل
      ['رقم بدائرة', 'Number ring', MODES, { y: .45, dur: 3.5, pal: [['#C6FF3D', '#FFFFFF', '#3DE0FF'], ['#FF4F9A', '#FFFFFF', '#3DE0FF'], ['#FFD60A', '#FFFFFF', '#FF4F9A'], ['#3DE0FF', '#FFFFFF', '#FF4F9A'], ['#FFFFFF', '#FFFFFF', '#E99320']], t: { t1: ['الرقم', ['397', '400', '70', '5G', '1.3']], t2: ['تحت الرقم', ['براند عالمي', 'منتج', 'ماركة', 'أسرع', 'إنش']] } }, (c, p, k, m, T, U) => {
        const R = 170, q = E.out(clamp(k.lt / 1.2, 0, 1)), o = U.out(); c.globalAlpha *= o;
        c.strokeStyle = hexA(p.c3, .25); c.lineWidth = 10; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke();
        c.save(); c.shadowColor = p.c3; c.shadowBlur = 20; c.strokeStyle = p.c3; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + TAU * q); c.stroke(); c.restore();
        const raw = String(p.t1 || ''), num = parseFloat(raw), dec = (raw.split('.')[1] || '').length, show = isFinite(num) && /^[\d.]+$/.test(raw) ? (num * q).toFixed(dec) : raw;
        txt(c, show, 0, -10, 130, p.c1, 'Rubik', { glow: hexA(p.c1, .4) }); c.globalAlpha *= U.inn(.6, .4); txt(c, p.t2, 0, 92, 40, p.c2, p.font);
      }],
      // ٦ قائمة: سطور تطلع وحدة وحدة
      ['قائمة تطلع', 'Stacked list', MODES, { y: .55, dur: 4.5, pal: PAL5, t: { t1: ['السطور (كل سطر بسطر)', 'سماعات\nلابتوبات\nاكسسوارات\nأجهزة الجيمز'] } }, (c, p, k, m, T, U) => {
        const L = String(p.t1 || '').split('\n').map(s => s.trim()).filter(Boolean), z = 40, h = 74, gap = 16, W0 = Math.max(...L.map(s => wid(c, s, p.font, z)), 100) + 150, y0 = -(L.length * (h + gap) - gap) / 2; c.globalAlpha *= U.out();
        L.forEach((s, i) => { const a = U.inn(.15 + i * .28, .35); if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(60 * (1 - a), y0 + i * (h + gap) + h / 2); drop(c, 18, .35); box(c, -W0 / 2, -h / 2, W0, h, hexA(p.c3, .9), 18); nod(c); c.strokeStyle = hexA(p.c1, .7); c.lineWidth = 3; rr(c, -W0 / 2, -h / 2, W0, h, 18); c.stroke();
          box(c, W0 / 2 - 72, -25, 50, 50, hexA(p.c1, .16), 12); icon(c, kw(s), W0 / 2 - 47, 0, 34, p.c1); txt(c, s, -26, 2, z, p.c2, p.font); c.restore(); });
      }],
      // ٧ جدول مواصفات: عنوان بخط بكسل وسطور فيها قيمتين
      ['جدول مواصفات', 'Spec table', MODES, { y: .5, dur: 5, pal: PAL5, t: { t1: ['العنوان', '3 RECORDING MODES'], t2: ['السطور (يسار | يمين)', '4K | 60 FPS\n2K | 144 FPS\nFULL HD | 240 FPS'] } }, (c, p, k, m, T, U) => {
        const R = String(p.t2 || '').split('\n').map(r => r.split('|').map(x => x.trim())).filter(r => r[0]), W0 = 720, rh = 92, hh = 96, Ht = hh + R.length * rh + 24, y0 = -Ht / 2, s = .85 + .15 * U.back(0, .45); c.globalAlpha *= U.inn(0, .3) * U.out(); c.scale(s, s);
        drop(c, 36, .5); box(c, -W0 / 2, y0, W0, Ht, hexA(p.c3, .94), 22); nod(c); c.strokeStyle = p.c1; c.lineWidth = 5; rr(c, -W0 / 2, y0, W0, Ht, 22); c.stroke();
        txt(c, p.t1, 0, y0 + hh / 2 + 6, 58, p.c1, PX, { glow: hexA(p.c1, .5) });
        R.forEach((r, i) => { const a = U.inn(.35 + i * .25, .3), y = y0 + hh + i * rh + rh / 2; c.save(); c.globalAlpha *= a; box(c, -W0 / 2 + 24, y - rh / 2 + 8, W0 - 48, rh - 16, hexA(p.c1, i % 2 ? .06 : .12), 12); txt(c, r[0], -W0 / 2 + 60, y + 2, 50, p.c2, PX, { align: 'left' }); txt(c, r[1] || '', W0 / 2 - 60, y + 2, 50, p.c1, PX, { align: 'right' }); c.restore(); });
      }],
      // ٨ نهاية الفيديو: لايك، شير، تابع
      ['نهاية: تابعني', 'Follow end card', [['وردي', 'Pink'], ['ليموني', 'Lime'], ['برتقالي', 'Orange'], ['سماوي', 'Cyan'], ['أبيض', 'White']], { y: .78, dur: 4, pal: [['#FF4F9A', '#FFFFFF', '#140A10'], ['#C6FF3D', '#FFFFFF', '#0B120A'], ['#E99320', '#FFFFFF', '#140D05'], ['#3DE0FF', '#FFFFFF', '#06121A'], ['#FFFFFF', '#111111', '#FFFFFF']], t: { t1: ['الحساب', '@laqta'], t2: ['الأزرار (فاصلة بينها)', 'لايك, شير, تابع'] } }, (c, p, k, m, T, U) => {
        const B = String(p.t2 || '').split(/[,،]/).map(s => s.trim()).filter(Boolean), bw = 250, bh = 92, gap = 20, tw = B.length * bw + (B.length - 1) * gap; c.globalAlpha *= U.out();
        txt(c, p.t1, 0, -110, 48, m === 4 ? '#FFFFFF' : p.c1, 'Rubik', { glow: hexA(p.c1, .3) });
        B.forEach((s, i) => { const a = U.back(.2 + i * .18, .4), x = (AR(p.t2) ? -1 : 1) * (-tw / 2 + i * (bw + gap) + bw / 2), last = i === B.length - 1, press = last && k.lt > 1.6 && k.lt < 1.9 ? .92 : 1; c.save(); c.translate(x, 0); c.scale(a * press, a * press); drop(c, 20, .4); box(c, -bw / 2, -bh / 2, bw, bh, last ? p.c1 : hexA(p.c3, .9), bh / 2); nod(c); if (!last) { c.strokeStyle = hexA(p.c1, .7); c.lineWidth = 3; rr(c, -bw / 2, -bh / 2, bw, bh, bh / 2); c.stroke(); } const tc = last ? '#111111' : p.c2, tw2 = wid(c, s, p.font, 40), ix = /[\u0600-\u06FF]/.test(s) ? tw2 / 2 + 8 : -tw2 / 2 - 8; icon(c, kw(s) === 'check' ? ['thumbs-up', 'share-2', 'user-plus'][i % 3] : kw(s), ix + (/[\u0600-\u06FF]/.test(s) ? 16 : -16), 0, 36, tc); txt(c, s, /[\u0600-\u06FF]/.test(s) ? -16 : 16, 2, 40, tc, p.font); c.restore(); });
      }]
      ,
      ['صف أيقونات', 'Icon row', MODES, { y: .5, dur: 4, pal: PAL5, t: { t1: ['الكلمات (فاصلة بينها)', ['جوال, لابتوب, سماعة, ساعة', 'كاميرا, مايك, شاشة', 'شحن, بلوتوث, مقاوم للماء', 'سيارة, موقع, هدية', 'لايك, شير, تابع']] } }, (c, p, k, m, T, U) => {
        const L = String(p.t1 || '').split(/[,،]/).map(s => s.trim()).filter(Boolean), n = L.length || 1, tw = 190, gap = 24, all = n * tw + (n - 1) * gap; c.globalAlpha *= U.out();
        L.forEach((s, i) => { const a = U.back(.1 + i * .16, .4); if (a <= 0) return; const x = (AR(s) || AR(p.t1) ? 1 : -1) * (all / 2 - tw / 2 - i * (tw + gap)); c.save(); c.translate(x, 0); c.scale(a, a);
          drop(c, 22, .4); box(c, -tw / 2, -tw / 2 - 30, tw, tw, hexA(p.c3, .92), 30); nod(c); c.strokeStyle = hexA(p.c1, .8); c.lineWidth = 4; rr(c, -tw / 2, -tw / 2 - 30, tw, tw, 30); c.stroke();
          icon(c, kw(s), 0, -30, 92, p.c1); txt(c, s, 0, tw / 2 + 24, 38, p.c2, p.font); c.restore(); });
      }]
    ];
    fam(CAT, 'Style copy 1', 'tech_', ENG, { font: 'IBM Plex Sans Arabic', pal: PAL5 });
    // الصوت المناسب لكل عنصر يطلع لحاله
    Object.keys(G.TYPES).forEach(id => { if (!id.startsWith('tech_')) return; G.TYPES[id].sc = 1; const n = +id.split('_')[1]; G.TYPES[id].sfx = [0, 6].includes(n) ? 'k_digital_glitch_subtle' : n === 7 ? 'k_click_button_soft' : n === 2 ? 'k_whoosh_fast_soft' : n === 4 ? 'k_digital_scan_subtle' : n === 1 ? 'k_digital_blip_clear' : 'k_pop_small_in'; });
  }
  if (typeof module === 'object' && module.exports) module.exports = add; else self.MontajiGFX.extend(add);
})();
