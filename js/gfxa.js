/* لقطة — الدفعة ١٠: أدوات مشتركة (fam) + قسم «تصوير ايفون».
   كل محرك له ٥ أنماط مختلفة، وكل نمط تصميم بروحه بالقائمة. الألوان والنصوص والخط والسرعة كلها تتعدل. */
(function () {
  function add(G) {
    const K = G.K7, { on, fit, box, drop, nod, fade, at, disc, ring, lin, seg, poly, ico, over, mix, clipR, T2, N, EN, TAU } = K, { clamp, E, hexA, rr, rnd } = G.H, { t: TX, n: TN, co: CO } = T2, PI = Math.PI, W = 1080, H = 1920;
    const PALS = [['#E99320', '#1FA3A8', '#FFFFFF'], ['#FFD27A', '#D6452B', '#FFF6E6'], ['#5EE6FF', '#1B2150', '#FFFFFF'], ['#B9F227', '#1D2A12', '#FFFFFF'], ['#FF4FA3', '#22D3EE', '#FFFFFF'], ['#F2C14E', '#2E8C93', '#FFF8EC'], ['#FFFFFF', '#111111', '#E99320'], ['#FF6B2C', '#5A1408', '#FFE2C2'], ['#8EE3C8', '#17405E', '#FFFFFF'], ['#D9A864', '#7B4B2A', '#FFF3DE']];
    Object.assign(EN, { 'النمط': 'Pattern', 'السرعة': 'Speed', 'الخط': 'Font', 'لون ١': 'Colour 1', 'لون ٢': 'Colour 2', 'لون ٣': 'Colour 3', 'النص': 'Text', 'العنوان': 'Title', 'السطر الثاني': 'Second line', 'الرقم': 'Number', 'القيمة': 'Value', 'الوحدة': 'Unit', 'المكان': 'Place', 'التاريخ': 'Date', 'الوقت': 'Time', 'التطبيق': 'App', 'الاسم': 'Name', 'البنود': 'Items', 'الزر': 'Button', 'الحساب': 'Account', 'الإحداثيات': 'Coordinates', 'الارتفاع': 'Altitude', 'المسافة': 'Distance', 'السرعة الأفقية': 'Speed', 'الاتجاه': 'Heading', 'العدسة': 'Lens', 'السعر': 'Price', 'العلامة': 'Label' });
    const pad = (n, l) => String(Math.max(0, Math.floor(n))).padStart(l || 2, '0'), f1 = n => (Math.round(n * 10) / 10).toFixed(1);
    const sm = x => x * x * (3 - 2 * x), wob = (T, s) => Math.sin(T * 1.3 + s) * .6 + Math.sin(T * .7 + s * 2) * .4;
    // أدوات الرسم داخل كل تصميم
    function mkU(c, p, k) {
      const inn = (a, d) => E.out(clamp((k.lt - a) / (d || .5), 0, 1)), out = q => clamp((k.d - k.lt) / (q || .45), 0, 1);
      return { inn, out, life: (a, d) => Math.min(inn(a || 0, d), out()), back: (a, d) => E.back(clamp((k.lt - a) / (d || .45), 0, 1)),
        t: (s, x, y, z, col, o) => fit(c, s, x, y, Object.assign({ size: z, font: p.font, color: col }, o)),
        n: (s, x, y, z, col, o) => fit(c, s, x, y, Object.assign({ size: z, font: 'Rubik', color: col, dir: 'ltr' }, o)),
        type: (s, q) => { s = String(s || ''); return s.slice(0, Math.round(s.length * clamp(q, 0, 1))); } };
    }
    function fam(cat, en, pre, L, o) {
      o = o || {}; EN[cat] = en;
      L.forEach((e, i) => { const [ar, enN, st, q, draw] = e, ms = {}; EN[ar] = enN; st.forEach((s, j) => { ms[j] = s[0]; EN[s[0]] = s[1]; });
        const tf = Object.entries(q.t || {});
        st.forEach((s, v) => { const nm = `${ar} · ${s[0]}`, id = pre + i + '_' + v; EN[nm] = `${enN} · ${s[1]}`;
          const P = (q.pal && (q.pal[v] || q.pal[0])) || (o.pal && (o.pal[v] || o.pal[0])) || PALS[(i * 3 + v * 2 + (o.sh || 0)) % PALS.length];
          N[id] = G.TYPES[id] = { name: nm, vi: v * 3 + .5, cat, icon: '', full: !!q.full, x: .5, y: q.y != null ? q.y : (o.y != null ? o.y : .42), dur: q.dur || o.dur || 5, sfx: 'none', anim: q.full ? undefined : (q.anim || o.anim || 'fade'),
            fields: [['m', 'النمط', 'sel', ms], ...tf.map(([key, [lab, , kd]]) => key === 'n' ? TN('n', lab, 0, 99999, .1) : kd === 'a' ? T2.ar(key, lab) : TX(key, lab)), ...(q.f || []), ['font', 'الخط', 'FONT'], TN('v', 'السرعة', 0, 3, .1), CO('c1', 'لون ١'), CO('c2', 'لون ٢'), CO('c3', 'لون ٣')],
            def: Object.assign({ m: String(v), v: 1, font: (Array.isArray(q.font) ? q.font[v] : q.font) || o.font || 'Rubik', c1: P[0], c2: P[1], c3: P[2] }, Object.fromEntries(tf.map(([key, [, d]]) => [key, Array.isArray(d) ? (d[v] != null ? d[v] : d[0]) : d])), typeof q.d === 'function' ? q.d(v) : (q.d || {})),
            draw(c, p, k) { c.save(); draw(c, p, k, +p.m || 0, k.lt * (p.v == null ? 1 : p.v), mkU(c, p, k)); c.restore(); } };
          G.NEW7.push(id); }); });
    }
    // عناصر متكررة
    const corners = (c, x0, y0, x1, y1, l, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]].forEach(([x, y, a, b]) => { c.beginPath(); c.moveTo(x + a * l, y); c.lineTo(x, y); c.lineTo(x, y + b * l); c.stroke(); }); };
    const pill = (c, x, y, w, h, col) => box(c, x - w / 2, y - h / 2, w, h, col, h / 2);
    const glass = (c, x, y, w, h, r, a) => { drop(c, 40, .35); box(c, x, y, w, h, `rgba(28,28,30,${a == null ? .72 : a})`, r); nod(c); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; rr(c, x + 1, y + 1, w - 2, h - 2, r); c.stroke(); };
    const aperture = (c, r, open, col, rot) => { c.save(); c.rotate(rot || 0); c.strokeStyle = col; c.lineWidth = r * .08; ring(c, 0, 0, r, col, r * .08); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; c.beginPath(); c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a + 2.2) * r * open, Math.sin(a + 2.2) * r * open); c.stroke(); } c.restore(); };
    const bars = (c, x, y, n, on_, s, col, dim) => { for (let i = 0; i < n; i++) box(c, x + i * s * .55, y - s * (i + 1) / n, s * .38, s * (i + 1) / n, i < on_ ? col : dim, s * .08); };
    const batt = (c, x, y, w, h, q, col, dim) => { c.strokeStyle = dim; c.lineWidth = h * .12; rr(c, x, y, w, h, h * .28); c.stroke(); box(c, x + w + h * .08, y + h * .3, h * .14, h * .4, dim, 2); box(c, x + h * .16, y + h * .16, Math.max(0, (w - h * .32) * q), h * .68, col, h * .16); };
    const rows = s => String(s || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r[0]);
    const AR = /[\u0600-\u06FF]/, words = (c, s, font, z) => { const ws = String(s || '').split(/\s+/).filter(Boolean), g = z * .28, L = ws.map(w => K.wid(c, w, font, z)), tot = L.reduce((a, b) => a + b, 0) + g * (ws.length - 1), rtl = AR.test(s); let x = rtl ? tot / 2 : -tot / 2; return ws.map((w, i) => { const cx = rtl ? x - L[i] / 2 : x + L[i] / 2; x += (rtl ? -1 : 1) * (L[i] + g); return { w, x: cx, wd: L[i], i, n: ws.length }; }); };
    G.K10 = { rows, words, AR, fam, mkU, PALS, pad, f1, sm, wob, corners, pill, glass, aperture, bars, batt, W, H };

    // ================================================================ تصوير ايفون
    const IP = 'تصوير ايفون', IPAL = [['#FFD60A', '#FFFFFF', '#FF3B30'], ['#FFFFFF', '#FFFFFF', '#FF3B30'], ['#E99320', '#FFFFFF', '#1FA3A8'], ['#5EE6FF', '#FFFFFF', '#FF4FA3'], ['#B9F227', '#FFFFFF', '#FF6B2C']];
    const IPE = [
      ['إطار التصوير', 'Viewfinder', [['زوايا', 'Corners'], ['شبكة', 'Grid'], ['سينمائي', 'Cinematic'], ['لوق', 'Log'], ['ليلي', 'Night']], { full: 1, t: { t1: ['النص', ['4K · 60', 'HD · 30', 'Cinematic · 4K 24', 'Apple Log · ProRes', 'Night · 3s']] } }, (c, p, k, m, T, U) => {
        const a = U.inn(0, .6), top = m === 2 ? 380 : 170, bot = m === 2 ? H - 380 : H - 280, X0 = 64, X1 = W - 64;
        if (m === 2) { c.fillStyle = `rgba(0,0,0,${.92 * a})`; c.fillRect(0, 0, W, 330 * a); c.fillRect(0, H - 330 * a, W, 330 * a); }
        if (m === 1) { c.strokeStyle = hexA(p.c2, .45 * a); c.lineWidth = 2; [1, 2].forEach(i => { seg(c, X0 + (X1 - X0) * i / 3, top, X0 + (X1 - X0) * i / 3, bot, hexA(p.c2, .45 * a), 2); seg(c, X0, top + (bot - top) * i / 3, X1, top + (bot - top) * i / 3, hexA(p.c2, .45 * a), 2); }); }
        corners(c, X0, top, X1, bot, 120 * a, hexA(p.c2, .95), 7);
        const sec = k.lt, tc = `${pad(sec / 3600)}:${pad(sec / 60 % 60)}:${pad(sec % 60)}`, blink = Math.sin(T * 6) > -.2;
        pill(c, W / 2, top - 70, 300, 70, hexA(p.c3, .95 * a)); U.n(tc, W / 2, top - 70, 40, '#FFFFFF');
        if (blink) disc(c, X0 + 30, top - 70, 13, p.c3);
        if (m === 3) { ['LOG', 'ProRes', 'HDR'].forEach((s, i) => { const q = U.inn(.2 + i * .12, .4), x = X1 - 90, y = top + 70 + i * 80; c.globalAlpha = q; c.strokeStyle = p.c1; c.lineWidth = 4; rr(c, x - 70, y - 30, 140, 60, 14); c.stroke(); U.n(s, x, y, 30, p.c1); c.globalAlpha = 1; }); }
        if (m === 4) { c.globalAlpha = a; pill(c, X0 + 140, top - 70, 150, 64, p.c1); ico(c, 'moon', X0 + 100, top - 70, 38, '#111', 3); U.n('3s', X0 + 170, top - 70, 34, '#111'); c.globalAlpha = 1; }
        if (m === 0 || m === 1) { c.globalAlpha = a; [[0, 'battery-charging'], [1, 'wifi']].forEach(([i, n]) => ico(c, n, X1 - 40 - i * 70, top - 70, 44, p.c2, 2.4)); c.globalAlpha = 1; }
        U.t(p.t1, W / 2, bot + 90, 42, hexA(p.c1, a), { dir: 'ltr' });
      }],
      ['مربع التركيز', 'Focus box', [['قفل', 'AE/AF lock'], ['مع الشمس', 'With exposure'], ['دائري', 'Round'], ['وجه', 'Face'], ['نقرة', 'Tap']], { y: .45, t: { t1: ['النص', ['AE/AF LOCK', '', 'TRACKING', '', '']] } }, (c, p, k, m, T, U) => {
        const s0 = 1.45 - .45 * E.back(clamp(k.lt / .45, 0, 1)), S = 190 * s0, pulse = k.lt > .5 && k.lt < 1.2 ? .4 + .6 * Math.abs(Math.cos((k.lt - .5) * 9)) : 1;
        c.globalAlpha = pulse; c.strokeStyle = p.c1; c.lineWidth = 5;
        if (m === 2) { ring(c, 0, 0, S * .8, p.c1, 5); ring(c, 0, 0, S * .14, p.c1, 4); }
        else if (m === 3) { corners(c, -S * .8, -S, S * .8, S, 60, p.c1, 6); }
        else { rr(c, -S, -S, S * 2, S * 2, 6); c.stroke(); [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([x, y]) => seg(c, x * S, y * S, x * (S - 26), y * (S - 26), p.c1, 5)); }
        c.globalAlpha = 1;
        if (m === 1) { const y = Math.sin(T * 1.3) * 120; seg(c, S + 60, -S, S + 60, y - 40, p.c1, 4); seg(c, S + 60, y + 40, S + 60, S, p.c1, 4); ico(c, 'sun', S + 60, y, 62, p.c1, 2.2); }
        if (m === 4) { for (let i = 0; i < 3; i++) { const u = (k.lt * .9 + i / 3) % 1; ring(c, 0, 0, 40 + u * 260, hexA(p.c2, (1 - u) * .7), 4); } disc(c, 0, 0, 22, hexA(p.c2, .9)); }
        if (p.t1) { const q = U.inn(.7, .35); pill(c, 0, -S - 70, 330, 64, hexA(p.c1, q)); U.n(p.t1, 0, -S - 70, 32, hexA('#111111', q)); }
      }],
      ['عجلة الزوم', 'Zoom wheel', [['أزرار', 'Buttons'], ['قوس', 'Arc dial'], ['مسطرة', 'Ruler'], ['رقم كبير', 'Big number'], ['عدسات', 'Lenses']], { y: .72, t: { t1: ['العدسة', ['0.5|1|2|5', '0.5|1|2|5', '13|24|48|120', '5', '0.5|1|5']] } }, (c, p, k, m, T, U) => {
        const L = String(p.t1).split('|').map(s => s.trim()).filter(Boolean), n = L.length || 1, cur = Math.floor(T / 1.1) % n, sw = clamp((T % 1.1) / .3, 0, 1);
        if (m === 0) { const w = 120 * n + 30; pill(c, 0, 0, w, 120, 'rgba(0,0,0,.45)'); L.forEach((s, i) => { const x = (i - (n - 1) / 2) * 120, onb = i === cur, r = onb ? 50 + 6 * sm(sw) : 38; disc(c, x, 0, r, onb ? 'rgba(20,20,20,.85)' : 'rgba(40,40,40,.6)'); U.n(onb ? s + '×' : s, x, 0, onb ? 34 : 28, onb ? p.c1 : p.c2); }); }
        else if (m === 1 || m === 2) { const zv = cur + sm(sw), span = 360; c.save(); if (m === 1) { c.beginPath(); c.arc(0, 600, 640, -PI * .78, -PI * .22); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 150; c.stroke(); } for (let i = -30; i <= 30 * n; i++) { const x = (i / 10 - zv) * span; if (Math.abs(x) > 470) continue; const al = 1 - Math.abs(x) / 470, big = i % 10 === 0, y = m === 1 ? 600 - Math.sqrt(Math.max(0, 640 * 640 - x * x)) : 0; seg(c, x, y - (big ? 34 : 18), x, y + (big ? 34 : 18), hexA(p.c2, al), big ? 5 : 2.5); if (big && L[i / 10]) U.n(L[i / 10], x, y + 70, 30, hexA(p.c2, al)); } disc(c, 0, (m === 1 ? 0 : 0) - 60, 10, p.c1); c.restore(); U.n(L[cur] + (m === 2 ? 'mm' : '×'), 0, -130, 64, p.c1); }
        else if (m === 3) { const v = (+L[0] || 5) * E.out(clamp(k.lt / 1.4, 0, 1)); U.n(f1(Math.max(.5, v)) + '×', 0, 0, 230, p.c1, { sh: 1 }); ring(c, 0, 0, 250, hexA(p.c2, .25), 6); ring(c, 0, 0, 250, p.c1, 8, -PI / 2, -PI / 2 + TAU * clamp(k.lt / 1.4, 0, 1)); }
        else { L.slice(0, 3).forEach((s, i) => { const a = -PI / 2 + i * TAU / 3, x = Math.cos(a) * 130, y = Math.sin(a) * 130 + 20; drop(c, 30, .5); disc(c, x, y, 105, '#1C1C1E'); nod(c); disc(c, x, y, 78, '#0B0B0C'); ring(c, x, y, 78, i === cur % 3 ? p.c1 : 'rgba(255,255,255,.25)', 6); disc(c, x - 22, y - 22, 14, 'rgba(255,255,255,.35)'); U.n(s + '×', x + (i === 0 ? 0 : i === 1 ? 70 : -70), y + (i ? 140 : -140), 34, i === cur % 3 ? p.c1 : p.c2); }); }
      }],
      ['زر التصوير', 'Shutter', [['فيديو', 'Video'], ['صورة', 'Photo'], ['مؤقت', 'Timer'], ['تتابع', 'Burst'], ['بطيء', 'Slow-mo']], { y: .8, t: { t1: ['النص', ['', '', '', '24', '240 fps']] } }, (c, p, k, m, T, U) => {
        const pr = clamp((k.lt - .6) / .35, 0, 1), sq = sm(pr); ring(c, 0, 0, 104, p.c2, 12);
        if (m === 0) { const s = 82 - 38 * sq, r = 82 - 64 * sq; c.fillStyle = p.c3; rr(c, -s, -s, s * 2, s * 2, r); c.fill(); }
        else if (m === 1) { const pr2 = Math.abs(Math.sin(clamp((k.lt - .6) / .3, 0, 1) * PI)); disc(c, 0, 0, 84 - 10 * pr2, p.c2); if (pr2 > .1) { c.fillStyle = hexA('#FFFFFF', pr2 * .35); c.fillRect(-W, -H, W * 2, H * 2); } }
        else if (m === 2) { disc(c, 0, 0, 84, p.c2); ring(c, 0, 0, 128, hexA(p.c1, .3), 8); ring(c, 0, 0, 128, p.c1, 8, -PI / 2, -PI / 2 + TAU * clamp(k.lt / (k.d - .5), 0, 1)); U.n(String(Math.max(0, Math.ceil(3 - k.lt))), 0, -220, 90, p.c1); }
        else if (m === 3) { const n = Math.min(+p.t1 || 24, Math.floor(clamp(k.lt - .5, 0, 9) * 18)); disc(c, 0, 0, 84 - 6 * (Math.sin(T * 40) > 0), p.c2); if (n) { pill(c, 0, -190, 150, 76, p.c1); U.n(String(n), 0, -190, 44, '#111'); } }
        else { disc(c, 0, 0, 84, p.c3); for (let i = 0; i < 60; i++) { const a = i / 60 * TAU + T * .6, l = i % 5 ? 10 : 22; seg(c, Math.cos(a) * 128, Math.sin(a) * 128, Math.cos(a) * (128 + l), Math.sin(a) * (128 + l), hexA(p.c2, .7), 3); } U.n(p.t1, 0, -220, 40, p.c1); }
      }],
      ['شريط الأوضاع', 'Mode strip', [['أفقي', 'Horizontal'], ['عمودي', 'Vertical'], ['كبسولة', 'Capsule'], ['نقاط', 'Dots'], ['أسطوانة', 'Drum']], { y: .78, t: { t1: ['البنود', 'TIME-LAPSE|SLO-MO|CINEMATIC|VIDEO|PHOTO|PORTRAIT|PANO'] } }, (c, p, k, m, T, U) => {
        const L = String(p.t1).split('|').map(s => s.trim()).filter(Boolean), n = L.length, st = Math.floor(T / 1.2), u = sm(clamp((T % 1.2) / .35, 0, 1)), pos = (st % n) + u, gap = m === 1 ? 92 : 250;
        c.save(); c.beginPath(); c.rect(-540, -480, 1080, 960); c.clip();
        for (let j = -n; j < 2 * n; j++) { const s = L[((j % n) + n) % n], d = j - pos, x = m === 1 ? 0 : d * gap, y = m === 1 ? d * gap : 0, ad = Math.abs(d); if (ad > 3.3) continue; const sel = ad < .5, al = Math.max(0, 1 - ad / 3.3);
          if (m === 4) { at(c, Math.sin(d * .45) * 470, 0, 0, null, () => { c.scale(Math.cos(Math.min(1.4, ad * .45)), 1); U.n(s, 0, 0, 40, sel ? p.c1 : hexA(p.c2, al), { font: 'Rubik' }); }); continue; }
          if (sel && m === 2) pill(c, x, y, Math.max(150, s.length * 26 + 70), 76, 'rgba(255,255,255,.16)');
          U.n(s, x, y, sel ? 40 : 34, sel ? p.c1 : hexA(p.c2, al * .8)); }
        if (m === 3) disc(c, 0, 50, 9, p.c1); if (m === 0) seg(c, -40, 52, 40, 52, p.c1, 5);
        c.restore();
      }],
      ['شريط الإضاءة', 'Exposure', [['مسطرة', 'Ruler'], ['عمودي', 'Vertical'], ['قرص', 'Dial'], ['فتحة', 'Aperture'], ['حرارة اللون', 'White balance']], { y: .5, t: { t1: ['القيمة', ['+0.7', '-1.0', '+1.3', 'ƒ1.8', '5600K']] } }, (c, p, k, m, T, U) => {
        const g = U.inn(0, .6), sw = Math.sin(T * .9) * .5;
        if (m === 0 || m === 1) { const vert = m === 1; c.save(); if (vert) c.rotate(-PI / 2); for (let i = -20; i <= 20; i++) { const x = (i / 20) * 420 * g + sw * 90, big = i % 5 === 0, al = 1 - Math.abs(x) / 470; if (al <= 0) continue; seg(c, x, -(big ? 30 : 16), x, big ? 30 : 16, hexA(p.c2, al), big ? 4 : 2); } seg(c, 0, -60, 0, 60, p.c1, 6); c.restore(); ico(c, 'sun', vert ? 120 : 0, vert ? 0 : -130, 66, p.c1, 2.2); U.n(p.t1, vert ? 240 : 0, vert ? 0 : 120, 54, p.c1); }
        else if (m === 2) { ring(c, 0, 0, 230, 'rgba(0,0,0,.35)', 70); for (let i = 0; i < 48; i++) { const a = i / 48 * TAU + sw, big = i % 4 === 0; seg(c, Math.cos(a) * 205, Math.sin(a) * 205, Math.cos(a) * (big ? 255 : 235), Math.sin(a) * (big ? 255 : 235), hexA(p.c2, .8), big ? 4 : 2); } seg(c, 0, -290, 0, -190, p.c1, 6); U.n(p.t1, 0, 0, 110, p.c1); }
        else if (m === 3) { aperture(c, 210, .35 + .45 * (.5 + sw), p.c2, T * .3); U.n(p.t1, 0, 330, 90, p.c1); }
        else { const w = 820 * g; c.fillStyle = lin(c, -w / 2, 0, w / 2, 0, '#FF9A3D', '#FFF4E0', '#7CC4FF'); rr(c, -w / 2, -18, w, 36, 18); c.fill(); const x = sw * w * .8; disc(c, x, 0, 34, '#FFFFFF'); ring(c, x, 0, 34, p.c1, 6); U.n(p.t1, 0, -110, 70, p.c1); U.n('WB', -w / 2 + 40, 90, 32, hexA(p.c2, .7)); }
      }],
      ['قياس الصورة', 'Scopes', [['هستوقرام', 'Histogram'], ['ويفورم', 'Waveform'], ['دائرة الألوان', 'Vectorscope'], ['عداد الصوت', 'Audio meter'], ['خطوط زيبرا', 'Zebra']], { y: .3 }, (c, p, k, m, T, U) => {
        const w = 520, h = 260, g = U.inn(0, .5); glass(c, -w / 2 - 20, -h / 2 - 20, w + 40, h + 40, 26, .55);
        if (m === 0) { [[p.c3, 0], ['#34C759', 1.7], ['#0A84FF', 3.4]].forEach(([col, s]) => { c.fillStyle = hexA(col, .55); c.beginPath(); c.moveTo(-w / 2, h / 2); for (let x = 0; x <= 64; x++) { const u = x / 64, v = Math.exp(-Math.pow((u - .45 - .12 * Math.sin(T + s)) * 3.2, 2)) * .8 + .15 * Math.abs(Math.sin(u * 19 + T * 2 + s)); c.lineTo(-w / 2 + u * w, h / 2 - v * h * g); } c.lineTo(w / 2, h / 2); c.fill(); }); }
        else if (m === 1) { for (let x = 0; x < 140; x++) for (let j = 0; j < 7; j++) { const u = x / 140, v = .5 + .3 * Math.sin(u * 6 + T + j) * Math.cos(u * 3 - T * .5) + (rnd(x * 7 + j) - .5) * .25; disc(c, -w / 2 + u * w, h / 2 - clamp(v, 0, 1) * h * g, 2.2, hexA(p.c1, .55)); } }
        else if (m === 2) { ring(c, 0, 0, 120, hexA(p.c2, .3), 2); seg(c, -130, 0, 130, 0, hexA(p.c2, .2), 2); seg(c, 0, -130, 0, 130, hexA(p.c2, .2), 2); for (let i = 0; i < 220; i++) { const a = rnd(i) * TAU * .3 + .6 + Math.sin(T * .7) * .3, r = Math.pow(rnd(i + 9), 2) * 110 * g; disc(c, Math.cos(a) * r, -Math.sin(a) * r, 2.4, hexA(p.c1, .6)); } }
        else if (m === 3) { [0, 1].forEach(ch => { const lv = clamp(.55 + .35 * Math.sin(T * 7 + ch) * Math.sin(T * 2.3 + ch * 2), 0, 1) * g, y = -50 + ch * 100; for (let i = 0; i < 30; i++) { const u = i / 30; box(c, -w / 2 + u * w, y - 22, w / 30 - 5, 44, u < lv ? (u > .85 ? p.c3 : u > .65 ? p.c1 : '#34C759') : 'rgba(255,255,255,.08)', 4); } U.n(ch ? 'R' : 'L', -w / 2 - 40, y, 28, p.c2); }); }
        else { c.save(); clipR(c, -w / 2, -h / 2, w, h, 14); c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(-w / 2, -h / 2, w, h); c.beginPath(); c.ellipse(Math.sin(T) * 60, 0, 170, 90, 0, 0, TAU); c.clip(); c.strokeStyle = hexA(p.c2, .85); c.lineWidth = 8; for (let x = -w; x < w; x += 30) { const o = (T * 60) % 30; seg(c, x + o, -h, x + o + h * 2, h, hexA(p.c2, .85), 8); } c.restore(); U.n('ZEBRA 100%', 0, h / 2 + 60, 30, p.c1); }
      }],
      ['تايم كود', 'Timecode', [['بسيط', 'Plain'], ['أحمر', 'Red pill'], ['كلاكيت', 'Slate'], ['شريط حالة', 'Status strip'], ['فريمات', 'Frames']], { y: .12, t: { t1: ['النص', ['', 'REC', 'A001 · C014', '4K · 30', '30 fps']] } }, (c, p, k, m, T, U) => {
        const fps = 30, tt = k.lt, tc = `${pad(tt / 3600)}:${pad(tt / 60 % 60)}:${pad(tt % 60)}:${pad(tt * fps % fps)}`, bl = Math.sin(T * 6) > -.2;
        if (m === 0) U.n(tc, 0, 0, 72, p.c2, { sh: 1 });
        else if (m === 1) { pill(c, 0, 0, 470, 96, p.c3); if (bl) disc(c, -180, 0, 14, '#FFFFFF'); U.n(tc, 20, 0, 52, '#FFFFFF'); U.n(p.t1, 0, -90, 30, p.c3); }
        else if (m === 2) { box(c, -330, -130, 660, 260, '#111111', 18); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? p.c2 : '#111'; c.beginPath(); c.moveTo(-330 + i * 82.5, -130); c.lineTo(-330 + (i + 1) * 82.5, -130); c.lineTo(-330 + (i + .6) * 82.5, -190); c.lineTo(-330 + (i - .4) * 82.5, -190); c.fill(); } U.n(p.t1, 0, -60, 40, hexA('#FFFFFF', .8)); U.n(tc, 0, 40, 72, p.c1); }
        else if (m === 3) { glass(c, -460, -56, 920, 112, 56, .6); U.n(tc, -150, 0, 44, p.c2); U.n(p.t1, 170, 0, 34, p.c1); batt(c, 300, -16, 80, 32, .3 + .5 * (1 - tt / 60), '#34C759', hexA(p.c2, .7)); if (bl) disc(c, -410, 0, 13, p.c3); }
        else { const fr = Math.floor(tt * fps); U.n(String(fr).padStart(5, '0'), 0, 0, 130, p.c1); U.n(p.t1, 0, 110, 34, hexA(p.c2, .7)); for (let i = 0; i < 30; i++) box(c, -300 + i * 20, -110, 12, 22, i <= fr % 30 ? p.c1 : 'rgba(255,255,255,.15)', 3); }
      }],
      ['الجزيرة', 'Island', [['تسجيل', 'Recording'], ['مؤقت', 'Timer'], ['إرسال', 'Sending'], ['موسيقى', 'Music'], ['شحن', 'Charging']], { y: .07, anim: 'down', t: { t1: ['النص', ['Recording', '00:45', 'Sending video', 'Now playing', '87%']] } }, (c, p, k, m, T, U) => {
        const g = E.out(clamp(k.lt / .55, 0, 1)), w = 250 + 520 * g, h = 76 + 34 * g; box(c, -w / 2, -h / 2, w, h, '#000000', h / 2); const al = clamp((g - .6) * 2.5, 0, 1); c.globalAlpha = al;
        const L = -w / 2 + 60, R = w / 2 - 60;
        if (m === 0) { disc(c, L, 0, 16, Math.sin(T * 6) > 0 ? p.c3 : hexA(p.c3, .4)); for (let i = 0; i < 9; i++) box(c, R - 100 + i * 13, -(6 + 22 * Math.abs(Math.sin(T * 8 + i))) , 7, 2 * (6 + 22 * Math.abs(Math.sin(T * 8 + i))), p.c3, 3); }
        else if (m === 1) { ico(c, 'timer', L, 0, 46, p.c1, 2.4); }
        else if (m === 2) { ring(c, R, 0, 26, 'rgba(255,255,255,.2)', 6); ring(c, R, 0, 26, '#0A84FF', 6, -PI / 2, -PI / 2 + TAU * clamp(k.lt / (k.d - .6), 0, 1)); ico(c, 'send', L, 0, 40, '#0A84FF', 2.4); }
        else if (m === 3) { box(c, L - 26, -26, 52, 52, p.c1, 12); for (let i = 0; i < 4; i++) box(c, R - 60 + i * 16, -(8 + 18 * Math.abs(Math.sin(T * 5 + i * 1.7))), 9, 2 * (8 + 18 * Math.abs(Math.sin(T * 5 + i * 1.7))), p.c1, 4); }
        else { batt(c, R - 70, -18, 76, 36, .87, '#34C759', 'rgba(255,255,255,.6)'); ico(c, 'zap', L, 0, 40, '#34C759', 2.4); }
        U.t(p.t1, (m === 1 ? R - 60 : 0), 0, 38, p.c2, { max: w - 200 }); c.globalAlpha = 1;
      }],
      ['إشعار', 'Notification', [['بانر', 'Banner'], ['ثلاثة', 'Stack'], ['شاشة القفل', 'Lock screen'], ['رسالة', 'Message'], ['تنبيه', 'Alert']], { y: .2, anim: 'down', t: { t1: ['العنوان', ['لقطة', 'لقطة', '9:41', 'سعود', 'المساحة شبه ممتلئة']], t2: ['النص', ['انحفظ الفيديو بالمعرض', '٣ فيديوهات جديدة', 'الخميس ٢٢ ديسمبر', 'وين صرتوا؟ الشمس بتغيب', 'باقي ٢ قيقا للتصوير']] } }, (c, p, k, m, T, U) => {
        const g = (a) => E.back(clamp((k.lt - a) / .5, 0, 1)), card = (y, a, s) => { const q = g(a); if (q <= 0) return; at(c, 0, y - (1 - q) * 80, 0, .94 + .06 * q * (s || 1), () => { c.globalAlpha = clamp(q, 0, 1); glass(c, -480, -95, 960, 190, 44, .78); box(c, -440, -45, 90, 90, p.c1, 22); ico(c, 'camera', -395, 0, 50, over(p.c1), 2.4); U.t(p.t1, 0, -30, 40, p.c2, { align: 'right', max: 600, dir: 'rtl' }); U.t(p.t2, 0, 32, 32, hexA(p.c2, .7), { align: 'right', max: 600, dir: 'rtl' }); c.globalAlpha = 1; }); };
        c.save(); c.translate(80, 0); c.restore();
        if (m === 0) at(c, 0, 0, 0, 1, () => { c.translate(0, 0); card(0, 0); });
        else if (m === 1) { card(110, .45, .92); card(55, .25, .96); card(0, 0); }
        else if (m === 2) { U.n(p.t1, 0, -250, 220, hexA(p.c2, g(0)), { font: 'Rubik' }); U.t(p.t2, 0, -100, 42, hexA(p.c2, .8 * clamp(g(.1), 0, 1))); c.translate(0, 180); card(0, .5); }
        else if (m === 3) { const q = clamp(g(0), 0, 1); c.globalAlpha = q; U.t(p.t1, 300, -120, 30, hexA(p.c2, .7), { align: 'right' }); const lw = 620; box(c, 360 - lw, -80, lw, 120, '#0A84FF', 50); U.t(p.t2, 330, -20, 38, '#FFFFFF', { align: 'right', max: lw - 70 }); const ty = clamp(g(.9), 0, 1); if (ty > 0) { box(c, -360, 80, 170, 90, '#3A3A3C', 45); for (let i = 0; i < 3; i++) disc(c, -320 + i * 40, 125, 11, hexA('#FFFFFF', .4 + .5 * Math.max(0, Math.sin(T * 6 - i)))); } c.globalAlpha = 1; }
        else { const q = clamp(g(0), 0, 1); at(c, 0, 0, 0, .8 + .2 * q, () => { c.globalAlpha = q; glass(c, -360, -190, 720, 380, 40, .85); U.t(p.t1, 0, -110, 42, p.c2, { max: 620 }); U.t(p.t2, 0, -40, 32, hexA(p.c2, .7), { max: 620 }); seg(c, -360, 40, 360, 40, 'rgba(255,255,255,.15)', 2); seg(c, 0, 40, 0, 190, 'rgba(255,255,255,.15)', 2); U.t('إلغاء', -180, 115, 38, '#0A84FF'); U.t('إدارة', 180, 115, 38, p.c1); c.globalAlpha = 1; }); }
      }],
      ['إعدادات التصوير', 'Capture specs', [['كبسولات', 'Chips'], ['قائمة', 'List'], ['أزرار دائرية', 'Round buttons'], ['جدول', 'Spec sheet'], ['شارات', 'Badges']], { y: .5, t: { t1: ['البنود', '4K|60 fps|HDR|ProRes|Apple Log'] } }, (c, p, k, m, T, U) => {
        const L = String(p.t1).split('|').map(s => s.trim()).filter(Boolean), n = L.length;
        if (m === 0) { let tw = 0; const ws = L.map(s => s.length * 24 + 60); tw = ws.reduce((a, b) => a + b + 18, -18); let x = -tw / 2; L.forEach((s, i) => { const q = U.back(.15 + i * .12, .45), w = ws[i]; at(c, x + w / 2, 0, 0, clamp(q, 0, 1.2), () => { c.strokeStyle = i ? hexA(p.c2, .8) : p.c1; c.lineWidth = 4; rr(c, -w / 2, -36, w, 72, 16); c.stroke(); if (!i) box(c, -w / 2, -36, w, 72, hexA(p.c1, .2), 16); U.n(s, 0, 0, 34, i ? p.c2 : p.c1); }); x += w + 18; }); }
        else if (m === 1) { glass(c, -420, -n * 50 - 20, 840, n * 100 + 40, 30, .7); L.forEach((s, i) => { const y = -n * 50 + i * 100 + 50, q = U.inn(.1 + i * .1, .4); c.globalAlpha = q; U.n(s, -360, y, 36, p.c2, { align: 'left' }); const onn = k.lt > .6 + i * .15; pill(c, 300, y, 110, 62, onn ? '#34C759' : 'rgba(255,255,255,.2)'); disc(c, onn ? 330 : 270, y, 26, '#FFFFFF'); if (i < n - 1) seg(c, -380, y + 50, 380, y + 50, 'rgba(255,255,255,.1)', 2); c.globalAlpha = 1; }); }
        else if (m === 2) { L.forEach((s, i) => { const a = (i - (n - 1) / 2) * 190, q = U.back(.1 + i * .1, .45); at(c, a, 0, 0, clamp(q, 0, 1.2), () => { disc(c, 0, 0, 80, i === Math.floor(T / .9) % n ? p.c1 : 'rgba(30,30,32,.8)'); U.n(s, 0, 0, s.length > 4 ? 26 : 34, i === Math.floor(T / .9) % n ? '#111' : p.c2, { max: 140 }); }); }); }
        else if (m === 3) { L.forEach((s, i) => { const y = (i - (n - 1) / 2) * 86, q = U.inn(.1 + i * .12, .5); c.globalAlpha = q; U.n(['RESOLUTION', 'FRAME RATE', 'RANGE', 'CODEC', 'PROFILE', 'LENS', 'ISO'][i % 7], -40, y, 28, hexA(p.c2, .55), { align: 'right' }); U.n(s, 0 + (1 - q) * 40, y, 40, p.c1, { align: 'left' }); c.globalAlpha = 1; }); seg(c, -15, -(n * 43), -15, n * 43, hexA(p.c1, .6), 3); }
        else { L.forEach((s, i) => { const y = (i - (n - 1) / 2) * 92, q = U.inn(.1 + i * .1, .4), w = s.length * 26 + 80; at(c, (1 - q) * -200, y, 0, null, () => { c.globalAlpha = q; box(c, -w / 2, -36, w, 72, i % 2 ? p.c2 : p.c1, 8); U.n(s, 0, 0, 36, over(i % 2 ? p.c2 : p.c1)); c.globalAlpha = 1; }); }); }
      }],
      ['توقيع اللقطة', 'Shot signature', [['بسيط', 'Simple'], ['عدسة', 'Lens info'], ['بيانات', 'EXIF strip'], ['ختم تاريخ', 'Date stamp'], ['إطار', 'Frame border']], { y: .88, t: { t1: ['النص', ['Shot on iPhone', 'Shot on iPhone 15 Pro Max', 'ISO 80 · 1/120 · ƒ1.78 · 24mm', "'26 12 22", 'Shot on iPhone']], t2: ['السطر الثاني', ['', '24mm ƒ1.78', '', '', 'Kuwait · 2026']] } }, (c, p, k, m, T, U) => {
        const q = U.inn(.1, .6);
        if (m === 0) { U.n(U.type(p.t1, k.lt * 1.4), 0, 0, 42, p.c2, { sh: 1 }); }
        else if (m === 1) { ico(c, 'camera', -300, 0, 60, p.c1, 2); c.globalAlpha = q; U.n(p.t1, 40, -22, 38, p.c2, { max: 600 }); U.n(p.t2, 40, 28, 30, hexA(p.c2, .65)); seg(c, -250, 0, -250 + 0 * q, 0, p.c1, 3); c.globalAlpha = 1; }
        else if (m === 2) { const w = 900 * q; box(c, -w / 2, -40, w, 80, 'rgba(0,0,0,.5)', 40); c.globalAlpha = clamp(q * 2 - 1, 0, 1); U.n(p.t1, 0, 0, 32, p.c2, { max: 840 }); c.globalAlpha = 1; }
        else if (m === 3) { c.globalAlpha = q; U.n(p.t1, 260, 0, 60, '#FF8A1E', { font: 'Handjet', glow: '#FF5A00' }); c.globalAlpha = 1; }
        else { c.strokeStyle = hexA(p.c2, .9); c.lineWidth = 3; const w = 760 * q; rr(c, -w / 2, -80, w, 160, 8); c.stroke(); c.globalAlpha = clamp(q * 2 - 1, 0, 1); U.n(p.t1, 0, -22, 40, p.c2); U.n(p.t2, 0, 32, 28, hexA(p.c1, .9)); c.globalAlpha = 1; }
      }],
      ['عنوان الذكريات', 'Memories title', [['كلاسيك', 'Classic'], ['خط تحت', 'Underline'], ['حرف حرف', 'Letter by letter'], ['مكان وتاريخ', 'Place & date'], ['السنة', 'Year']], { y: .5, font: 'El Messiri', t: { t1: ['العنوان', ['كشتة الشتاء', 'رحلة الجبل', 'أيام البر', 'الخيران', '٢٠٢٦']], t2: ['السطر الثاني', ['ديسمبر ٢٠٢٦', 'مع الشباب', 'أحلى أيام السنة', '٢٢ ديسمبر', 'سنة كاملة من اللقطات']] } }, (c, p, k, m, T, U) => {
        const q = U.inn(.1, .9), q2 = U.inn(.6, .7);
        if (m === 2) { const s = String(p.t1), n = [...s].length; c.globalAlpha = 1; U.t(s.slice(0, Math.ceil(n * clamp(k.lt / 1.4, 0, 1))), 0, 0, 120, p.c2, { sh: 1 }); }
        else if (m === 4) { const y = +String(p.t1).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)) || 2026; U.n(String(Math.round(y - 9 + 9 * E.out(clamp(k.lt / 1.6, 0, 1)))), 0, -20, 220, p.c2, { sh: 1 }); }
        else at(c, 0, (1 - q) * 30, 0, null, () => { c.globalAlpha = q; U.t(p.t1, 0, m === 3 ? -40 : -30, m === 3 ? 100 : 120, p.c2, { sh: 1, max: 960 }); c.globalAlpha = 1; });
        c.globalAlpha = q2; if (m === 1) seg(c, -260 * q2, 60, 260 * q2, 60, p.c1, 5); if (m === 3) ico(c, 'map-pin', 0, -170, 60, p.c1, 2.4);
        U.t(p.t2, 0, m === 1 ? 120 : m === 4 ? 130 : m === 2 ? 120 : 70, 44, hexA(p.c2, .85), { max: 900 }); c.globalAlpha = 1;
      }],
      ['خطوط التكوين', 'Composition guides', [['الأثلاث', 'Thirds'], ['الحلزون الذهبي', 'Golden spiral'], ['المنتصف', 'Centre cross'], ['قطري', 'Diagonals'], ['منطقة الريلز', 'Reels safe zone']], { full: 1 }, (c, p, k, m, T, U) => {
        const g = U.inn(0, .9), col = hexA(p.c2, .7), lw = 3;
        if (m === 0) { [1, 2].forEach(i => { seg(c, W * i / 3, 0, W * i / 3, H * g, col, lw); seg(c, 0, H * i / 3, W * g, H * i / 3, col, lw); }); [1, 2].forEach(a => [1, 2].forEach(b => { const s = .5 + .5 * Math.sin(T * 3 + a + b); ring(c, W * a / 3, H * b / 3, 22 + 8 * s, hexA(p.c1, g), 4); })); }
        else if (m === 1) { c.strokeStyle = hexA(p.c1, .85); c.lineWidth = 4; const cx = W * .618, cy = H * .618, b = Math.log(1.618) / (PI / 2), th = 7 * PI * g; c.beginPath(); for (let a = 0; a <= th; a += .04) { const r = 1250 * Math.exp(-b * a); c.lineTo(cx + Math.cos(a + PI * .75) * r, cy + Math.sin(a + PI * .75) * r); } c.stroke(); disc(c, cx, cy, 10, p.c1); [W * .382, W * .618].forEach(x => seg(c, x, 0, x, H * g, hexA(p.c2, .35), 2)); [H * .382, H * .618].forEach(y => seg(c, 0, y, W * g, y, hexA(p.c2, .35), 2)); }
        else if (m === 2) { seg(c, W / 2, 0, W / 2, H * g, col, lw); seg(c, 0, H / 2, W * g, H / 2, col, lw); ring(c, W / 2, H / 2, 70, p.c1, 4); disc(c, W / 2, H / 2, 8, p.c1); }
        else if (m === 3) { seg(c, 0, 0, W * g, H * g, col, lw); seg(c, W, 0, W - W * g, H * g, col, lw); seg(c, 0, H, W * g, H - H * g, hexA(p.c2, .3), lw); }
        else { c.fillStyle = hexA(p.c3, .28 * g); c.fillRect(0, 0, W, 220); c.fillRect(0, H - 420, W, 420); c.fillRect(W - 150, 700, 150, H - 1120); c.setLineDash([18, 14]); c.strokeStyle = p.c1; c.lineWidth = 4; c.strokeRect(60, 220, W - 210, H - 640); c.setLineDash([]); U.n('SAFE ZONE', W / 2 - 50, 280, 34, p.c1); }
      }],
      ['ميزان الأفق', 'Horizon level', [['خطين', 'Two lines'], ['فقاعة', 'Bubble'], ['أفق صناعي', 'Artificial horizon'], ['درجات', 'Degrees'], ['قوس', 'Tilt arc']], { y: .5 }, (c, p, k, m, T, U) => {
        const ang = Math.exp(-k.lt * 1.4) * .35 * Math.cos(k.lt * 4), ok = Math.abs(ang) < .01, col = ok ? p.c1 : p.c2;
        if (m === 0) { seg(c, -330, 0, -80, 0, col, 5); seg(c, 80, 0, 330, 0, col, 5); at(c, 0, 0, ang, null, () => seg(c, -70, 0, 70, 0, col, 5)); }
        else if (m === 1) { ring(c, 0, 0, 150, hexA(p.c2, .6), 4); seg(c, -170, 0, 170, 0, hexA(p.c2, .3), 2); seg(c, 0, -170, 0, 170, hexA(p.c2, .3), 2); ring(c, ang * 400, Math.sin(k.lt * 3) * ang * 300, 40, col, 6); if (ok) disc(c, 0, 0, 12, p.c1); }
        else if (m === 2) { c.save(); c.beginPath(); c.arc(0, 0, 220, 0, TAU); c.clip(); c.rotate(ang); c.fillStyle = hexA('#3A8BD8', .55); c.fillRect(-300, -300, 600, 300); c.fillStyle = hexA('#8A5A2B', .55); c.fillRect(-300, 0, 600, 300); seg(c, -300, 0, 300, 0, '#FFFFFF', 4); for (let i = -3; i <= 3; i++) if (i) seg(c, -50 - Math.abs(i) * 8, i * 40, 50 + Math.abs(i) * 8, i * 40, hexA('#FFFFFF', .7), 2); c.restore(); ring(c, 0, 0, 220, p.c2, 6); seg(c, -90, 0, -30, 0, p.c1, 8); seg(c, 30, 0, 90, 0, p.c1, 8); disc(c, 0, 0, 8, p.c1); }
        else if (m === 3) { U.n((ang >= 0 ? '' : '-') + Math.abs(ang * 180 / PI).toFixed(1) + '°', 0, 0, 150, col); seg(c, -260, 110, 260, 110, hexA(p.c2, .4), 3); }
        else { ring(c, 0, 0, 300, hexA(p.c2, .3), 4, -PI * .85, -PI * .15); for (let i = -6; i <= 6; i++) { const a = -PI / 2 + i * .09; seg(c, Math.cos(a) * 300, Math.sin(a) * 300, Math.cos(a) * (i % 3 ? 320 : 340), Math.sin(a) * (i % 3 ? 320 : 340), hexA(p.c2, .7), 3); } at(c, 0, 0, ang, null, () => { seg(c, 0, -280, 0, -350, col, 7); disc(c, 0, -360, 12, col); }); }
      }],
      ['عد تنازلي', 'Countdown', [['أرقام', 'Numbers'], ['حلقة', 'Ring'], ['نقاط', 'Dots'], ['فلاش', 'Flash'], ['قلب', 'Flip']], { y: .45, dur: 4, t: { n: ['الرقم', 3] } }, (c, p, k, m, T, U) => {
        const N0 = Math.max(1, Math.round(+p.n || 3)), u = clamp(k.lt / (k.d - .6), 0, 1) * N0, cur = Math.max(1, N0 - Math.floor(u)), fr = u % 1, done = u >= N0;
        if (done) { if (m === 3) { c.fillStyle = hexA('#FFFFFF', clamp(1 - (k.lt - (k.d - .6)) * 3, 0, 1)); c.fillRect(-W, -H, W * 2, H * 2); } return; }
        if (m === 0) { at(c, 0, 0, 0, 1.3 - .3 * E.out(clamp(fr * 3, 0, 1)), () => { c.globalAlpha = 1 - clamp((fr - .7) * 3.3, 0, 1); U.n(String(cur), 0, 0, 420, p.c2, { sh: 1 }); c.globalAlpha = 1; }); }
        else if (m === 1) { ring(c, 0, 0, 240, hexA(p.c2, .2), 18); ring(c, 0, 0, 240, p.c1, 18, -PI / 2, -PI / 2 + TAU * (1 - fr)); U.n(String(cur), 0, 0, 260, p.c2); }
        else if (m === 2) { for (let i = 0; i < N0; i++) disc(c, (i - (N0 - 1) / 2) * 120, 240, 30, i < N0 - cur + 1 ? p.c1 : hexA(p.c2, .25)); U.n(String(cur), 0, -20, 300, p.c2); }
        else if (m === 3) { U.n(String(cur), 0, 0, 340, p.c1, { glow: p.c1 }); if (fr < .12) { c.fillStyle = hexA('#FFFFFF', .25 * (1 - fr / .12)); c.fillRect(-W, -H, W * 2, H * 2); } }
        else { const s = Math.cos(clamp(fr * 4, 0, 1) * PI); box(c, -200, -260, 400, 520, '#1C1C1E', 30); at(c, 0, 0, 0, null, () => { c.scale(1, Math.abs(s) || .001); U.n(String(fr < .25 ? Math.min(N0, cur + 1) : cur), 0, 0, 380, p.c1); }); seg(c, -200, 0, 200, 0, '#000', 6); }
      }],
      ['الصورة الأخيرة', 'Last shot', [['مصغرة', 'Thumbnail'], ['بولارويد', 'Polaroid'], ['كومة', 'Stack'], ['شبكة', 'Grid'], ['شريط فيلم', 'Film strip']], { y: .5, t: { t1: ['النص', ['', 'كشتة ٢٠٢٦', '', '', '']] } }, (c, p, k, m, T, U) => {
        const ph = (x, y, w, h, s) => { c.fillStyle = lin(c, x, y, x + w, y + h, mix(p.c1, '#000000', .1 + rnd(s) * .3), mix(p.c3, '#000000', .2), mix(p.c1, '#FFFFFF', .2)); c.fillRect(x, y, w, h); disc(c, x + w * .7, y + h * .3, Math.min(w, h) * .12, hexA('#FFFFFF', .7)); c.fillStyle = hexA('#000000', .35); c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w * .35, y + h * .55); c.lineTo(x + w * .6, y + h * .8); c.lineTo(x + w * .8, y + h * .6); c.lineTo(x + w, y + h); c.fill(); };
        if (m === 0) { const q = E.inOut(clamp((k.lt - .5) / .7, 0, 1)), w = 600 - 440 * q, h = w * 1.3, x = -420 * q, y = 520 * q; drop(c, 30); box(c, x - w / 2 - 8, y - h / 2 - 8, w + 16, h + 16, '#FFFFFF', 18 - 8 * q); nod(c); ph(x - w / 2, y - h / 2, w, h, 1); }
        else if (m === 1) { const q = E.back(clamp(k.lt / .7, 0, 1)); at(c, 0, (1 - q) * -500, -.06 + Math.sin(T) * .02, null, () => { drop(c, 40); box(c, -280, -330, 560, 680, '#F7F4EC', 6); nod(c); ph(-245, -295, 490, 490, 2); c.globalAlpha = clamp((k.lt - .8) / 1.2, 0, 1); U.t(p.t1, 0, 270, 52, '#2A2620', { font: 'Aref Ruqaa' }); c.globalAlpha = 1; }); }
        else if (m === 2) { for (let i = 0; i < 4; i++) { const q = E.back(clamp((k.lt - i * .25) / .5, 0, 1)); if (q <= 0) continue; at(c, (i - 1.5) * 30, (1 - q) * 300, (rnd(i) - .5) * .3, null, () => { c.globalAlpha = clamp(q, 0, 1); drop(c, 30); box(c, -250, -320, 500, 640, '#FFFFFF', 10); nod(c); ph(-230, -300, 460, 600, i + 3); c.globalAlpha = 1; }); } }
        else if (m === 3) { for (let i = 0; i < 9; i++) { const q = E.out(clamp((k.lt - i * .1) / .4, 0, 1)), x = (i % 3 - 1) * 300, y = (Math.floor(i / 3) - 1) * 300; at(c, x, y, 0, q, () => ph(-145, -145, 290, 290, i + 7)); } }
        else { c.save(); c.translate(-((T * 120) % 380), 0); for (let i = -2; i < 5; i++) { const x = i * 380; box(c, x - 190, -260, 380, 520, '#111111', 0); ph(x - 165, -200, 330, 400, i + 20); for (let j = 0; j < 6; j++) { box(c, x - 180 + j * 62, -245, 30, 26, 'rgba(255,255,255,.75)', 5); box(c, x - 180 + j * 62, 219, 30, 26, 'rgba(255,255,255,.75)', 5); } } c.restore(); }
      }],
      ['شريط الحالة', 'Status bar', [['سطر', 'Row'], ['بطارية', 'Battery'], ['المساحة', 'Storage'], ['المتبقي', 'Time left'], ['حرارة', 'Thermal']], { y: .06, t: { t1: ['النص', ['9:41', '87%', '128 GB', '2h 14m', 'iPhone needs to cool down']] } }, (c, p, k, m, T, U) => {
        const q = U.inn(0, .5); c.globalAlpha = q;
        if (m === 0) { U.n(p.t1, -380, 0, 44, p.c2); bars(c, 210, 18, 4, 4, 40, p.c2, hexA(p.c2, .3)); ico(c, 'wifi', 300, 0, 44, p.c2, 2.6); batt(c, 345, -17, 70, 34, .8, p.c2, hexA(p.c2, .5)); }
        else if (m === 1) { const v = +String(p.t1).replace(/\D/g, '') || 87, x = v / 100 * E.out(clamp(k.lt / 1.2, 0, 1)); batt(c, -260, -90, 500, 180, x, x < .2 ? p.c3 : '#34C759', hexA(p.c2, .7)); U.n(Math.round(x * 100) + '%', -10, 0, 90, '#FFFFFF', { sh: 1 }); }
        else if (m === 2) { const x = .72 * E.out(clamp(k.lt / 1.2, 0, 1)); ring(c, 0, 0, 170, hexA(p.c2, .2), 28); ring(c, 0, 0, 170, p.c1, 28, -PI / 2, -PI / 2 + TAU * x); U.n(p.t1, 0, -10, 56, p.c2); U.n(Math.round(x * 100) + '% used', 0, 50, 30, hexA(p.c2, .65)); }
        else if (m === 3) { glass(c, -300, -70, 600, 140, 70, .6); ico(c, 'video', -210, 0, 56, p.c3, 2.4); U.n(p.t1, 40, 0, 56, p.c2); }
        else { glass(c, -470, -110, 940, 220, 40, .8); ico(c, 'thermometer-sun', -380, 0, 80, p.c3, 2.4); U.t(p.t1, 50, 0, 40, p.c2, { max: 720 }); }
        c.globalAlpha = 1;
      }],
      ['وضع سينمائي', 'Cinematic mode', [['تبديل تركيز', 'Rack focus'], ['عمق', 'Depth ring'], ['إضاءة بورتريه', 'Portrait light'], ['ماكرو', 'Macro'], ['لايف', 'Live']], { y: .45, t: { t1: ['القيمة', ['ƒ2.8', 'ƒ4.5', 'Studio Light', 'MACRO', 'LIVE']] } }, (c, p, k, m, T, U) => {
        if (m === 0) { const s = sm(clamp((Math.sin(T * .9) + 1) / 2, 0, 1)), A = [-240, -120], B = [230, 160]; [[A, 1 - s], [B, s]].forEach(([q, on_]) => { c.globalAlpha = .4 + .6 * on_; c.strokeStyle = on_ > .5 ? p.c1 : p.c2; c.lineWidth = 5; rr(c, q[0] - 110, q[1] - 140, 220, 280, 10); c.stroke(); c.globalAlpha = 1; }); pill(c, 0, 380, 180, 70, hexA(p.c1, .95)); U.n(p.t1, 0, 380, 36, '#111'); }
        else if (m === 1) { for (let i = 0; i < 5; i++) ring(c, 0, 0, 80 + i * 55, hexA(p.c1, .7 - i * .12), 4 + (4 - i)); seg(c, 0, 0, Math.cos(T) * 330, Math.sin(T) * 330, hexA(p.c2, .5), 3); U.n(p.t1, 0, 0, 60, p.c2); }
        else if (m === 2) { const L = ['Natural Light', 'Studio Light', 'Contour Light', 'Stage Light', 'Stage Mono'], cur = Math.floor(T / 1.2) % 5; for (let i = 0; i < 5; i++) { const a = PI / 2 + (i - cur) * .36 - sm(clamp((T % 1.2) / .3, 0, 1)) * .36 * 0, x = Math.cos(a - PI) * 0 + (i - cur) * 140; disc(c, x, 0, i === cur ? 60 : 44, i === cur ? p.c1 : 'rgba(255,255,255,.18)'); ico(c, ['sun', 'lightbulb', 'sparkles', 'zap', 'moon'][i], x, 0, i === cur ? 54 : 40, i === cur ? '#111' : p.c2, 2.4); } pill(c, 0, -120, 330, 64, 'rgba(0,0,0,.45)'); U.n(L[cur], 0, -120, 32, p.c1); }
        else if (m === 3) { const q = U.back(.1, .45); at(c, 0, 0, 0, clamp(q, 0, 1.2), () => { disc(c, 0, 0, 90, 'rgba(0,0,0,.5)'); ico(c, 'flower', 0, 0, 100, p.c1, 2.2); }); U.n(p.t1, 0, 150, 34, p.c1); }
        else { for (let i = 0; i < 3; i++) ring(c, 0, 0, 40 + i * 32, hexA(p.c2, .9), 4); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + T * .3; disc(c, Math.cos(a) * 150, Math.sin(a) * 150, 4, hexA(p.c2, .9)); } const q = U.inn(.2, .4); pill(c, 0, 230, 140, 56, hexA('#000', .5 * q)); U.n(p.t1, 0, 230, 30, hexA(p.c1, q)); }
      }],
      ['ويدجت', 'Widget', [['ساعة', 'Clock'], ['تاريخ', 'Date'], ['طقس', 'Weather'], ['خطوات', 'Steps'], ['منبه', 'Alarm']], { y: .3, t: { t1: ['العنوان', ['9:41', 'الخميس', '24°', '12,480', '5:30']], t2: ['النص', ['الكويت', '٢٢ ديسمبر', 'صافي · الخيران', 'خطوة اليوم', 'الفجر']] } }, (c, p, k, m, T, U) => {
        const q = U.back(0, .5); at(c, 0, 0, 0, .7 + .3 * clamp(q, 0, 1.1), () => { c.globalAlpha = clamp(q, 0, 1); glass(c, -330, -330, 660, 660, 80, .55);
          if (m === 0) { const a = T * .5; ring(c, 0, -20, 200, hexA(p.c2, .25), 6); for (let i = 0; i < 12; i++) { const b = i / 12 * TAU; seg(c, Math.cos(b) * 170, -20 + Math.sin(b) * 170, Math.cos(b) * 190, -20 + Math.sin(b) * 190, p.c2, 5); } seg(c, 0, -20, Math.cos(a) * 110, -20 + Math.sin(a) * 110, p.c2, 10); seg(c, 0, -20, Math.cos(a * 12) * 160, -20 + Math.sin(a * 12) * 160, p.c1, 4); disc(c, 0, -20, 12, p.c1); U.t(p.t2, 0, 250, 40, hexA(p.c2, .8)); }
          else if (m === 1) { U.t(p.t1, 0, -170, 60, p.c3 === '#FF3B30' ? p.c3 : p.c1); U.n(String(new Date(2026, 11, 22).getDate()), 0, 10, 260, p.c2); U.t(p.t2, 0, 210, 40, hexA(p.c2, .75)); }
          else if (m === 2) { ico(c, 'sun', -150, -150, 130, p.c1, 2.4); U.n(p.t1, 120, -150, 140, p.c2); U.t(p.t2, 0, 120, 46, hexA(p.c2, .85), { max: 560 }); for (let i = 0; i < 5; i++) { U.n(String(22 + i), -220 + i * 110, 230, 30, hexA(p.c2, .6)); } }
          else if (m === 3) { const x = E.out(clamp(k.lt / 1.6, 0, 1)) * .78; ring(c, 0, -30, 190, hexA(p.c1, .2), 36); ring(c, 0, -30, 190, p.c1, 36, -PI / 2, -PI / 2 + TAU * x); ico(c, 'footprints', 0, -30, 110, p.c2, 2.2); U.n(p.t1, 0, 230, 70, p.c2); }
          else { ico(c, 'alarm-clock', 0, -150, 140, p.c1, 2.2); U.n(p.t1, 0, 60, 150, p.c2); U.t(p.t2, 0, 210, 44, hexA(p.c2, .8)); }
          c.globalAlpha = 1; });
      }]
    ];
    fam(IP, 'iPhone shots', 'ip10_', IPE, { pal: IPAL, font: 'Rubik' });
  }
  if (typeof module === 'object' && module.exports) module.exports = add; else self.MontajiGFX.extend(add);
})();
