/* مونتاجي — أقسام: لوكيشن وأماكن، أوف رود وأوفرلاند، شعاري وصوري. */
(function () {
  function add(G) {
    const { clamp, E, hexA, F, rr, lines, T, rnd, star, check, cross, items } = G.H;
    const FONT = 'FONT', TAU = Math.PI * 2;
    const LOC = 'لوكيشن وأماكن', OFF = 'أوف رود وأوفرلاند', MINE = 'شعاري وصوري';
    G.IMG = G.IMG || {}; // صور يرفعها المستخدم: path → Image
    const ltr = (c, s, x, y, font, size, color, align) => { c.save(); c.direction = 'ltr'; c.font = F(font, size); c.fillStyle = color; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore(); };
    const panel = (c, x, y, w, h, col, a, r) => { c.fillStyle = hexA(col, a == null ? 0.65 : a); rr(c, x, y, w, h, r == null ? 28 : r); c.fill(); };
    const emo = (c, s, x, y, size) => { c.save(); c.font = `${size}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore(); };
    const pair = s => { const i = String(s).search(/[:：|]/); return i < 0 ? [String(s).trim(), ''] : [String(s).slice(0, i).trim(), String(s).slice(i + 1).trim()]; };
    const shadow = (c, b) => { c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = b || 30; c.shadowOffsetY = (b || 30) / 3; };
    const noShadow = c => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; };

    // ---------------------------------------------------------------- رسومات مساعدة
    function pin(c, x, y, s, col, inner) { c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath(); c.arc(0, -s * 1.05, s * .62, Math.PI * .82, Math.PI * .18); c.lineTo(0, 0); c.closePath(); c.fill(); c.fillStyle = inner || '#fff'; c.beginPath(); c.arc(0, -s * 1.05, s * .25, 0, TAU); c.fill(); c.restore(); }
    const THEMES = {
      light: { bg: '#E8EAED', block: '#F8F9FA', road: '#FFFFFF', main: '#FCD34D', water: '#AADAFF', park: '#C8E6C9', text: '#202124' },
      dark: { bg: '#1D2433', block: '#242C3D', road: '#3A4458', main: '#6B5B2E', water: '#0E2A47', park: '#1E3B2F', text: '#E8EAED' },
      sat: { bg: '#5B5A3E', block: '#6E6B49', road: '#C9C3A8', main: '#E3D6A4', water: '#2E4A5C', park: '#3F5B33', text: '#FFFFFF' },
      desert: { bg: '#E9C994', block: '#F1D7A9', road: '#FFF4DE', main: '#D9894A', water: '#7FB8D6', park: '#C9B27C', text: '#3B2A14' }
    };
    // خريطة مرسومة (طرق + ماي + حديقة) داخل مستطيل
    function mapBG(c, x, y, w, h, th, seed) {
      const t = THEMES[th] || THEMES.light; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      c.fillStyle = t.bg; c.fillRect(x, y, w, h);
      for (let i = 0; i < 30; i++) { c.fillStyle = t.block; const bx = x + rnd(seed + i) * w, by = y + rnd(seed + i + 50) * h; rr(c, bx, by, 60 + rnd(i + seed) * 120, 40 + rnd(i + 9 + seed) * 100, 8); c.fill(); }
      c.fillStyle = t.water; c.beginPath(); c.ellipse(x + w * .85, y + h * .2, w * .3, h * .22, .4, 0, TAU); c.fill();
      c.fillStyle = t.park; c.beginPath(); c.ellipse(x + w * .15, y + h * .75, w * .18, h * .14, -.3, 0, TAU); c.fill();
      c.strokeStyle = t.road; c.lineCap = 'round';
      for (let i = 0; i < 7; i++) { c.lineWidth = 10 + rnd(i + seed) * 8; c.beginPath(); const yy = y + h * (i + .5) / 7 + (rnd(i + seed + 3) - .5) * 40; c.moveTo(x, yy); c.bezierCurveTo(x + w * .3, yy - 40, x + w * .6, yy + 40, x + w, yy + (rnd(i) - .5) * 80); c.stroke(); }
      for (let i = 0; i < 5; i++) { c.lineWidth = 10; c.beginPath(); const xx = x + w * (i + .5) / 5; c.moveTo(xx, y); c.lineTo(xx + (rnd(i + seed + 7) - .5) * 160, y + h); c.stroke(); }
      c.strokeStyle = t.main; c.lineWidth = 22; c.beginPath(); c.moveTo(x, y + h * .55); c.bezierCurveTo(x + w * .35, y + h * .35, x + w * .65, y + h * .8, x + w, y + h * .45); c.stroke();
      c.restore(); return t;
    }
    function routePath(c, pts, q, col, w) {
      const P = [], N = 60; for (let i = 0; i <= N; i++) { const u = i / N, a = pts[0], b = pts[1], m = pts[2]; P.push([(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * m[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * m[1] + u * u * b[1]]); }
      const n = Math.max(1, Math.floor(N * q)); c.lineCap = 'round'; c.lineJoin = 'round';
      [[w + 8, '#FFFFFF'], [w, col]].forEach(([lw, cc]) => { c.strokeStyle = cc; c.lineWidth = lw; c.beginPath(); c.moveTo(...P[0]); for (let i = 1; i <= n; i++) c.lineTo(...P[i]); c.stroke(); });
      return P[n];
    }
    // سيارة دفع رباعي من الجنب (الأصل = نقطة الأرض بالنص). o: {body, glass, lift, tire, rack, snorkel, winch, spare, wheel}
    function suv(c, o) {
      const R = 70 * (o.tire || 1), L = (o.lift || 0) * 26, yb = -R * 1.25 - L, yt = yb - 130, yr = yt - 140, spin = o.wheel || 0;
      c.save(); c.lineJoin = 'round';
      // شاسيه + رفع
      c.fillStyle = '#222'; c.fillRect(-240, yb - 10, 470, 26 + L * .5);
      // البودي
      c.fillStyle = o.body || '#E8E2D0'; c.beginPath(); c.moveTo(-300, yb); c.lineTo(-300, yt + 20); c.quadraticCurveTo(-300, yt, -280, yt); c.lineTo(-270, yr + 10); c.quadraticCurveTo(-268, yr, -255, yr);
      c.lineTo(60, yr); c.lineTo(140, yt); c.lineTo(285, yt + 10); c.quadraticCurveTo(305, yt + 14, 305, yt + 34); c.lineTo(305, yb); c.closePath(); c.fill();
      // أقواس الكفرات
      c.fillStyle = '#1a1a1a'; [-185, 195].forEach(x => { c.beginPath(); c.arc(x, yb, R * 1.18, Math.PI, TAU); c.fill(); });
      // الزجاج
      c.fillStyle = o.glass || '#2B3A4A'; c.beginPath(); c.moveTo(-250, yt - 8); c.lineTo(-245, yr + 16); c.lineTo(-100, yr + 16); c.lineTo(-100, yt - 8); c.fill();
      c.beginPath(); c.moveTo(-85, yt - 8); c.lineTo(-85, yr + 16); c.lineTo(52, yr + 16); c.lineTo(120, yt - 8); c.fill();
      // خطوط ومقابض
      c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-92, yt); c.lineTo(-92, yb); c.moveTo(125, yt); c.lineTo(125, yb); c.stroke();
      c.fillStyle = '#FFD27A'; rr(c, 280, yt + 26, 22, 26, 6); c.fill(); c.fillStyle = '#C0392B'; c.fillRect(-304, yt + 30, 10, 30);
      // مصد + ونش
      c.fillStyle = '#2a2a2a'; rr(c, 290, yb - 40, 50, 46, 8); c.fill(); rr(c, -330, yb - 34, 40, 40, 8); c.fill();
      if (o.winch) { c.fillStyle = '#444'; rr(c, 318, yb - 66, 34, 28, 6); c.fill(); c.strokeStyle = '#888'; c.lineWidth = 3; c.beginPath(); c.moveTo(350, yb - 52); c.lineTo(372, yb - 40); c.stroke(); }
      if (o.rack) { c.fillStyle = '#333'; c.fillRect(-262, yr - 34, 310, 12); for (let i = 0; i < 5; i++) c.fillRect(-255 + i * 72, yr - 34, 8, 34); if (o.rack === 'tent') { c.fillStyle = '#4A5D3A'; rr(c, -250, yr - 80, 280, 46, 8); c.fill(); } }
      if (o.snorkel) { c.strokeStyle = '#222'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(150, yb - 30); c.lineTo(150, yt + 10); c.lineTo(80, yr - 5); c.lineTo(80, yr - 30); c.stroke(); }
      if (o.spare) { c.fillStyle = '#1a1a1a'; c.beginPath(); c.ellipse(-318, yt + 50, 18, 62, 0, 0, TAU); c.fill(); }
      // الكفرات
      [-185, 195].forEach(x => { c.save(); c.translate(x, -R); c.fillStyle = '#151515'; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
        c.strokeStyle = '#333'; c.lineWidth = 6; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + spin; c.beginPath(); c.moveTo(Math.cos(a) * R * .82, Math.sin(a) * R * .82); c.lineTo(Math.cos(a) * R, Math.sin(a) * R); c.stroke(); }
        c.fillStyle = '#8a8a8a'; c.beginPath(); c.arc(0, 0, R * .5, 0, TAU); c.fill(); c.fillStyle = '#555'; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + spin; c.beginPath(); c.arc(Math.cos(a) * R * .3, Math.sin(a) * R * .3, R * .07, 0, TAU); c.fill(); } c.restore(); });
      c.restore();
      return { R, yb, yt, yr };
    }
    // سيارة من فوق
    function suvTop(c, col) { c.fillStyle = '#151515'; [[-120, -190], [120, -190], [-120, 190], [120, 190]].forEach(([x, y]) => { rr(c, x - 28, y - 55, 56, 110, 14); c.fill(); });
      c.fillStyle = col; rr(c, -110, -290, 220, 580, 50); c.fill(); c.fillStyle = '#2B3A4A'; rr(c, -85, -150, 170, 80, 16); c.fill(); rr(c, -85, 120, 170, 60, 14); c.fill(); c.fillStyle = 'rgba(0,0,0,.15)'; rr(c, -85, -60, 170, 170, 12); c.fill(); }
    function callout(c, x0, y0, x1, y1, s, col, font, q) { // سهم شرح: نقطة على القطعة وخط للنص
      if (q <= 0) return; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(x0, y0, 10, 0, TAU); c.fill();
      const ex = x0 + (x1 - x0) * Math.min(1, q * 1.5), ey = y0 + (y1 - y0) * Math.min(1, q * 1.5); c.beginPath(); c.moveTo(x0, y0); c.lineTo(ex, ey); c.stroke();
      if (q > .6) { c.save(); c.globalAlpha *= (q - .6) / .4; c.font = F(font, 40); const w = c.measureText(s).width + 36; const bx = x1 < 0 ? x1 - 18 : x1 - w + 18; panel(c, bx, y1 - 32, w, 64, '#000', .75, 32); T(c, s, bx + w / 2, y1 + 2, { font, size: 40, color: '#fff' }); c.restore(); }
    }
    function sign(c, w, h, col, border) { c.fillStyle = col; c.strokeStyle = border || '#fff'; c.lineWidth = 8; rr(c, -w / 2, -h / 2, w, h, 22); c.fill(); rr(c, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 14); c.stroke(); }

    const N = {
      // ================================================================ لوكيشن وأماكن
      gmap: { name: 'خريطة قوقل مع مسار', cat: LOC, icon: '🗺️', y: 0.32, dur: 4.5, sfx: 'pop',
        fields: [['name', 'اسم المكان', 'text'], ['sub', 'الوصف', 'text'], ['rating', 'التقييم', 'num', 0, 5, 0.1], ['eta', 'الوقت والمسافة', 'text'], ['theme', 'شكل الخريطة', 'sel', { light: 'فاتح', dark: 'داكن', sat: 'قمر صناعي', desert: 'صحراوي' }], ['route', 'لون المسار', 'color'], ['pin', 'لون الدبوس', 'color'], ['font', 'الخط', FONT], ['seed', 'شكل الطرق', 'num', 1, 50, 1]],
        def: { name: 'جبل سلمى', sub: 'حائل، السعودية', rating: 4.8, eta: '٢ ساعة • ١٨٠ كم', theme: 'light', route: '#4285F4', pin: '#EA4335', font: 'Tajawal', seed: 3 },
        draw(c, p, k) {
          const W = 900, H = 760; shadow(c); panel(c, -W / 2, -H / 2, W, H, '#fff', 1, 36); noShadow(c);
          c.save(); rr(c, -W / 2, -H / 2, W, H - 230, 36); c.clip(); const t = mapBG(c, -W / 2, -H / 2, W, H - 200, p.theme, p.seed);
          const end = routePath(c, [[-330, 120], [260, -150], [-120, -260]], E.inOut((k.lt - .3) / 1.4), p.route, 14);
          c.fillStyle = p.route; c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(-330, 120, 16, 0, TAU); c.fill(); c.stroke();
          const pq = E.elastic(clamp((k.lt - 1.6) / .7, 0, 1)); if (pq > 0) { c.save(); c.translate(260, -150); c.scale(pq, pq); pin(c, 0, 0, 70, p.pin); c.restore(); }
          c.restore();
          const cq = E.out((k.lt - .2) / .5); c.save(); c.globalAlpha *= cq;
          T(c, p.name, W / 2 - 40, H / 2 - 170, { font: p.font, size: 60, color: '#202124', align: 'right' });
          T(c, p.sub, W / 2 - 40, H / 2 - 110, { font: p.font, size: 38, color: '#5F6368', align: 'right' });
          for (let i = 0; i < 5; i++) { c.save(); c.translate(W / 2 - 60 - (p.sub ? 0 : 0) - i * 42 - 120, H / 2 - 52); c.fillStyle = i < Math.round(p.rating) ? '#FBBC04' : '#DADCE0'; star(c, 5, 18, 8); c.fill(); c.restore(); }
          ltr(c, String(p.rating), W / 2 - 60, H / 2 - 52, 'Rubik', 38, '#202124', 'right');
          c.fillStyle = '#1A73E8'; rr(c, -W / 2 + 30, H / 2 - 150, 270, 80, 40); c.fill(); T(c, 'اتجاهات', -W / 2 + 165, H / 2 - 108, { font: p.font, size: 40, color: '#fff' });
          T(c, p.eta, -W / 2 + 165, H / 2 - 40, { font: p.font, size: 34, color: '#188038' }); c.restore();
        } },
      mappin: { name: 'دبوس مكان', cat: LOC, icon: '📍', y: 0.3, dur: 3.5, sfx: 'pop',
        fields: [['name', 'اسم المكان', 'text'], ['sub', 'تحت الاسم', 'text'], ['style', 'الشكل', 'sel', { google: 'قوقل أبيض', dark: 'داكن', glass: 'زجاجي', minimal: 'بسيط', bold: 'عريض ملوّن' }], ['pin', 'لون الدبوس', 'color'], ['accent', 'لون ثانوي', 'color'], ['font', 'الخط', FONT]],
        def: { name: 'شاطئ الخيران', sub: 'الكويت • ٤.٦ ⭐', style: 'google', pin: '#EA4335', accent: '#1A73E8', font: 'Tajawal' },
        draw(c, p, k) {
          const dq = E.elastic(clamp(k.lt / .8, 0, 1)); c.save(); c.translate(0, -(1 - dq) * 300); pin(c, 0, -40, 90, p.pin); c.restore();
          c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, -36, 34 * dq, 10 * dq, 0, 0, TAU); c.fill();
          const q = E.out((k.lt - .45) / .4); if (q <= 0) return; c.save(); c.globalAlpha *= q; c.translate(0, (1 - q) * 30);
          c.font = F(p.font, 60); const w = Math.max(c.measureText(p.name).width, p.sub ? c.measureText(p.sub).width * .65 : 0) + 90, h = p.sub ? 170 : 110;
          const bg = { google: '#FFFFFF', dark: '#202124', glass: 'rgba(255,255,255,.18)', minimal: 'rgba(0,0,0,0)', bold: p.pin }[p.style], fg = p.style === 'google' ? '#202124' : '#FFFFFF';
          if (p.style !== 'minimal') { shadow(c, 24); c.fillStyle = bg; rr(c, -w / 2, 10, w, h, 28); c.fill(); noShadow(c); if (p.style === 'glass') { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.stroke(); } }
          T(c, p.name, 0, 10 + (p.sub ? 58 : h / 2), { font: p.font, size: 60, color: fg, stroke: p.style === 'minimal' ? '#000' : null });
          if (p.sub) T(c, p.sub, 0, 128, { font: p.font, size: 38, color: p.style === 'google' ? '#5F6368' : hexA('#FFFFFF', .85), stroke: p.style === 'minimal' ? '#000' : null }); c.restore();
        } },
      route: { name: 'مسار من نقطة لنقطة', cat: LOC, icon: '🛣️', y: 0.3, dur: 4.5, sfx: 'whoosh',
        fields: [['from', 'من', 'text'], ['to', 'إلى', 'text'], ['info', 'المسافة/الوقت', 'text'], ['vehicle', 'الأيقونة المتحركة', 'text'], ['theme', 'شكل الخريطة', 'sel', { light: 'فاتح', dark: 'داكن', sat: 'قمر صناعي', desert: 'صحراوي' }], ['route', 'لون المسار', 'color'], ['font', 'الخط', FONT], ['seed', 'شكل الطرق', 'num', 1, 50, 1]],
        def: { from: 'الكويت', to: 'الرياض', info: '٦٥٠ كم • ٧ ساعات', vehicle: '🚙', theme: 'desert', route: '#FF7A1A', font: 'Tajawal', seed: 8 },
        draw(c, p, k) {
          const W = 900, H = 640; shadow(c); panel(c, -W / 2, -H / 2, W, H, '#fff', 1, 36); noShadow(c);
          c.save(); rr(c, -W / 2, -H / 2, W, H, 36); c.clip(); mapBG(c, -W / 2, -H / 2, W, H, p.theme, p.seed);
          const q = E.inOut((k.lt - .3) / 2), pos = routePath(c, [[330, -200], [-320, 190], [-260, -220]], q, p.route, 12); c.restore();
          [[330, -200, p.from, '#34A853'], [-320, 190, p.to, '#EA4335']].forEach(([x, y, s, col], i) => { if (i && q < .98) return; c.fillStyle = col; c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 22, 0, TAU); c.fill(); c.stroke();
            c.font = F(p.font, 42); const w = c.measureText(s).width + 40; panel(c, x - w / 2, y - 92, w, 60, '#000', .78, 30); T(c, s, x, y - 60, { font: p.font, size: 42, color: '#fff' }); });
          if (q > 0 && q < 1) emo(c, p.vehicle, pos[0], pos[1] - 20, 64);
          panel(c, -W / 2 + 30, H / 2 - 100, 420, 76, '#000', .78, 38); T(c, p.info, -W / 2 + 240, H / 2 - 60, { font: p.font, size: 38, color: '#fff' });
        } },
      distance: { name: 'شارة مسافة', cat: LOC, icon: '📏', y: 0.25, dur: 3, sfx: 'pop',
        fields: [['value', 'المسافة', 'text'], ['time', 'الوقت', 'text'], ['mode', 'الوسيلة', 'sel', { '🚙': 'سيارة', '✈️': 'طيارة', '🚶': 'مشي', '🚤': 'قارب', '🏍️': 'دباب', '🐪': 'جمل' }], ['font', 'الخط', FONT], ['bg', 'لون الخلفية', 'color'], ['color', 'لون النص', 'color'], ['accent', 'لون الخط', 'color']],
        def: { value: '١٨٠ كم', time: '٢ ساعة', mode: '🚙', font: 'Tajawal', bg: '#FFFFFF', color: '#111111', accent: '#1A73E8' },
        draw(c, p, k) { shadow(c, 20); panel(c, -360, -90, 720, 180, p.bg, .97, 90); noShadow(c); emo(c, p.mode, 270, 0, 90);
          T(c, p.value, 160, -22, { font: p.font, size: 64, color: p.color, align: 'right' }); T(c, p.time, 160, 44, { font: p.font, size: 40, color: hexA(p.color, .6), align: 'right' });
          c.strokeStyle = p.accent; c.lineWidth = 8; c.setLineDash([16, 14]); c.lineDashOffset = -k.lt * 60; c.beginPath(); c.moveTo(-60, 0); c.lineTo(-300, 0); c.stroke(); c.setLineDash([]); pin(c, -310, 30, 40, '#EA4335'); } },
      coords: { name: 'إحداثيات GPS', cat: LOC, icon: '🛰️', y: 0.22, dur: 3.5, sfx: 'click',
        fields: [['lat', 'خط العرض', 'text'], ['lng', 'خط الطول', 'text'], ['label', 'الوصف', 'text'], ['color', 'اللون', 'color'], ['font', 'الخط', FONT], ['speed', 'سرعة الكتابة', 'num', 4, 60, 1]],
        def: { lat: '27.6213° N', lng: '41.4925° E', label: 'جبل سلمى', color: '#34D399', font: 'Tajawal', speed: 24 },
        draw(c, p, k) { const s1 = p.lat.slice(0, Math.floor(k.lt * p.speed)), s2 = p.lng.slice(0, Math.max(0, Math.floor(k.lt * p.speed) - p.lat.length));
          c.strokeStyle = p.color; c.lineWidth = 4; const r = 70 + Math.sin(k.lt * 4) * 6; c.beginPath(); c.arc(-330, 0, r, 0, TAU); c.moveTo(-330 - r - 20, 0); c.lineTo(-330 + r + 20, 0); c.moveTo(-330, -r - 20); c.lineTo(-330, r + 20); c.stroke();
          ltr(c, s1, -220, -40, 'Rubik', 56, p.color, 'left'); ltr(c, s2, -220, 30, 'Rubik', 56, p.color, 'left'); if (p.label) T(c, p.label, -220, 110, { font: p.font, size: 44, color: '#fff', align: 'left', stroke: '#000' }); } },
      compass: { name: 'بوصلة', cat: LOC, icon: '🧭', y: 0.25, x: 0.78, dur: 3.5, sfx: 'swipe',
        fields: [['heading', 'الاتجاه (درجات)', 'num', 0, 359, 1], ['label', 'النص', 'text'], ['color', 'اللون', 'color'], ['needle', 'لون الإبرة', 'color'], ['font', 'الخط', FONT]],
        def: { heading: 315, label: 'شمال غرب', color: '#FFFFFF', needle: '#EA4335', font: 'Tajawal' },
        draw(c, p, k) { const R = 160, a = (p.heading * Math.PI / 180) * E.elastic(clamp(k.lt / 1.4, 0, 1)); c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.arc(0, 0, R + 20, 0, TAU); c.fill();
          c.strokeStyle = p.color; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke(); for (let i = 0; i < 36; i++) { const b = i / 36 * TAU, l = i % 9 === 0 ? 26 : 12; c.lineWidth = i % 9 ? 3 : 6; c.beginPath(); c.moveTo(Math.sin(b) * R, -Math.cos(b) * R); c.lineTo(Math.sin(b) * (R - l), -Math.cos(b) * (R - l)); c.stroke(); }
          [['N', 0], ['E', 90], ['S', 180], ['W', 270]].forEach(([s, d]) => { const b = d * Math.PI / 180; ltr(c, s, Math.sin(b) * (R - 52), -Math.cos(b) * (R - 52), 'Rubik', 34, s === 'N' ? p.needle : p.color); });
          c.save(); c.rotate(a); c.fillStyle = p.needle; c.beginPath(); c.moveTo(0, -R + 40); c.lineTo(18, 0); c.lineTo(-18, 0); c.fill(); c.fillStyle = p.color; c.beginPath(); c.moveTo(0, R - 40); c.lineTo(18, 0); c.lineTo(-18, 0); c.fill(); c.restore();
          if (p.label) T(c, p.label, 0, R + 70, { font: p.font, size: 46, color: p.color, stroke: '#000' }); } },
      placetitle: { name: 'اسم المكان سينمائي', cat: LOC, icon: '🎞️', y: 0.4, dur: 3.5, sfx: 'whoosh',
        fields: [['name', 'المكان', 'text'], ['country', 'الدولة/المنطقة', 'text'], ['style', 'الشكل', 'sel', { cinema: 'سينمائي', block: 'كتلة', line: 'بخطوط', serif: 'كلاسيكي' }], ['color', 'اللون', 'color'], ['accent', 'لون الخطوط', 'color'], ['font', 'الخط', FONT]],
        def: { name: 'العُلا', country: 'المملكة العربية السعودية', style: 'cinema', color: '#FFFFFF', accent: '#F2B33D', font: 'El Messiri' },
        draw(c, p, k) { const q = E.out(k.lt / .9), b = E.out((k.lt - .4) / .6);
          if (p.style === 'block') { c.font = F(p.font, 150); const w = c.measureText(p.name).width + 80; c.fillStyle = p.accent; c.fillRect(w / 2 - w * q, -110, w * q, 200); if (q > .9) T(c, p.name, 0, -6, { font: p.font, size: 150, color: '#111' }); c.save(); c.globalAlpha *= b; T(c, p.country, 0, 150, { font: p.font, size: 48, color: p.color, stroke: '#000' }); c.restore(); return; }
          c.save(); c.globalAlpha *= q; c.translate(0, (1 - q) * 30); T(c, p.name, 0, 0, { font: p.font, size: p.style === 'serif' ? 170 : 150, color: p.color, shadow: true }); c.restore();
          const lw = 260 * b; c.fillStyle = p.accent; if (p.style !== 'serif') { c.fillRect(-lw - 20, 120, lw, 4); c.fillRect(20, 120, lw, 4); } else { c.fillRect(-lw / 2, 110, lw, 3); }
          c.save(); c.globalAlpha *= b; T(c, p.country, 0, 175, { font: 'Tajawal', size: 44, color: p.accent, shadow: true }); c.restore(); if (p.style === 'line') { c.fillStyle = p.accent; c.fillRect(-lw, -120, lw * 2, 4); } } },
      loctag: { name: 'ستيكر لوكيشن إنستا', cat: LOC, icon: '🏷️', y: 0.3, dur: 3, sfx: 'pop',
        fields: [['text', 'المكان', 'text'], ['bg', 'لون الخلفية', 'color'], ['color', 'لون النص', 'color'], ['font', 'الخط', FONT]],
        def: { text: 'بحيرة الصبية', bg: '#FFFFFF', color: '#C13584', font: 'Tajawal' },
        draw(c, p) { c.font = F(p.font, 58); const w = c.measureText(p.text).width + 130; c.rotate(-.04); shadow(c, 16); c.fillStyle = p.bg; rr(c, -w / 2, -55, w, 110, 22); c.fill(); noShadow(c); pin(c, w / 2 - 50, 26, 34, p.color, p.bg); T(c, p.text.toUpperCase(), -26, 4, { font: p.font, size: 58, color: p.color }); } },
      weather: { name: 'بطاقة طقس', cat: LOC, icon: '⛅', y: 0.25, x: 0.7, dur: 3.5, sfx: 'pop',
        fields: [['city', 'المدينة', 'text'], ['temp', 'الحرارة', 'text'], ['icon', 'الأيقونة', 'text'], ['cond', 'الحالة', 'text'], ['hilo', 'أعلى/أقل', 'text'], ['bg1', 'لون ١', 'color'], ['bg2', 'لون ٢', 'color'], ['font', 'الخط', FONT]],
        def: { city: 'حائل', temp: '٣٤°', icon: '☀️', cond: 'مشمس', hilo: 'أعلى ٣٨° • أقل ٢٢°', bg1: '#2F80ED', bg2: '#56CCF2', font: 'Tajawal' },
        draw(c, p, k) { const g = c.createLinearGradient(0, -230, 0, 230); g.addColorStop(0, p.bg1); g.addColorStop(1, p.bg2); shadow(c); c.fillStyle = g; rr(c, -300, -230, 600, 460, 44); c.fill(); noShadow(c);
          T(c, p.city, 240, -160, { font: p.font, size: 52, color: '#fff', align: 'right' }); T(c, p.temp, 240, -40, { font: 'Rubik', size: 150, color: '#fff', align: 'right' });
          c.save(); c.translate(-150, -60); c.rotate(Math.sin(k.lt) * .1); emo(c, p.icon, 0, 0, 170); c.restore(); T(c, p.cond, 240, 100, { font: p.font, size: 46, color: '#fff', align: 'right' }); T(c, p.hilo, 240, 170, { font: p.font, size: 36, color: 'rgba(255,255,255,.85)', align: 'right' }); } },
      placeinfo: { name: 'بطاقة معلومات المكان', cat: LOC, icon: '🧾', y: 0.3, dur: 4.5, sfx: 'swipe',
        fields: [['title', 'المكان', 'text'], ['items', 'المعلومات (إيموجي|العنوان|القيمة)', 'area'], ['bg', 'لون البطاقة', 'color'], ['color', 'لون النص', 'color'], ['accent', 'لون العنوان', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين الأسطر', 'num', 0.05, 1.5, 0.05]],
        def: { title: 'وادي لجب', items: '📍|الموقع|جازان\n🚙|الطريق|يحتاج دفع رباعي\n💰|الدخول|مجاني\n⏰|أفضل وقت|الشتاء', bg: '#FFFFFF', color: '#222222', accent: '#1A73E8', font: 'Tajawal', gap: 0.3 },
        draw(c, p, k) { const it = items(p.items).map(r => r.split('|')), rowH = 100, H = it.length * rowH + 150; shadow(c); panel(c, -430, -H / 2, 860, H, p.bg, .97, 34); noShadow(c);
          T(c, p.title, 380, -H / 2 + 70, { font: p.font, size: 62, color: p.accent, align: 'right' });
          it.forEach(([e, a, v], i) => { const q = clamp((k.lt - .3 - i * p.gap) / .3, 0, 1); if (!q) return; const y = -H / 2 + 150 + i * rowH + rowH / 2; c.save(); c.globalAlpha *= q; c.translate((1 - q) * -40, 0);
            emo(c, e || '•', 350, y, 56); T(c, a || '', 300, y, { font: p.font, size: 44, color: hexA(p.color, .6), align: 'right' }); T(c, v || '', -380, y, { font: p.font, size: 46, color: p.color, align: 'left' });
            c.fillStyle = hexA(p.color, .08); c.fillRect(-390, y + rowH / 2 - 2, 780, 2); c.restore(); }); } },
      review: { name: 'تقييم قوقل', cat: LOC, icon: '⭐', y: 0.3, dur: 3.5, sfx: 'ding',
        fields: [['name', 'المكان', 'text'], ['rating', 'التقييم', 'num', 0, 5, 0.1], ['count', 'عدد التقييمات', 'text'], ['type', 'النوع', 'text'], ['font', 'الخط', FONT], ['bg', 'لون البطاقة', 'color']],
        def: { name: 'مطعم البحر', rating: 4.7, count: '(٢٬٣٤٠)', type: 'مطعم مأكولات بحرية', font: 'Tajawal', bg: '#FFFFFF' },
        draw(c, p, k) { shadow(c); panel(c, -420, -150, 840, 300, p.bg, .98, 30); noShadow(c); T(c, p.name, 380, -80, { font: p.font, size: 60, color: '#202124', align: 'right' });
          ltr(c, p.rating.toFixed(1), 380, -5, 'Rubik', 48, '#202124', 'right'); for (let i = 0; i < 5; i++) { const f = clamp(p.rating * E.out(k.lt / 1) - i, 0, 1); c.save(); c.translate(290 - i * 50, -5); c.fillStyle = '#DADCE0'; star(c, 5, 22, 10); c.fill(); if (f > 0) { c.beginPath(); c.rect(22 - 44 * f, -24, 44 * f, 48); c.clip(); c.fillStyle = '#FBBC04'; star(c, 5, 22, 10); c.fill(); } c.restore(); }
          ltr(c, p.count, 20, -5, 'Rubik', 36, '#70757A', 'right'); T(c, p.type, 380, 70, { font: p.font, size: 40, color: '#70757A', align: 'right' }); } },
      stamp: { name: 'ختم جواز', cat: LOC, icon: '🛂', y: 0.28, x: 0.68, dur: 3, sfx: 'impact',
        fields: [['place', 'المكان', 'text'], ['date', 'التاريخ', 'text'], ['shape', 'الشكل', 'sel', { round: 'دائري', rect: 'مستطيل', oval: 'بيضاوي' }], ['color', 'لون الحبر', 'color'], ['font', 'الخط', FONT]],
        def: { place: 'الربع الخالي', date: '23 OCT 2026', shape: 'round', color: '#C0392B', font: 'Reem Kufi' },
        draw(c, p, k) { const q = k.lt < .25 ? 1.6 - E.out(k.lt / .25) * .6 : 1; c.save(); c.scale(q, q); c.rotate(-.18); c.globalAlpha *= clamp(k.lt / .15, 0, 1) * .9; c.strokeStyle = p.color; c.fillStyle = p.color; c.lineWidth = 10;
          if (p.shape === 'round') { c.beginPath(); c.arc(0, 0, 210, 0, TAU); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 180, 0, TAU); c.stroke(); } else if (p.shape === 'oval') { c.beginPath(); c.ellipse(0, 0, 280, 170, 0, 0, TAU); c.stroke(); } else { rr(c, -280, -150, 560, 300, 18); c.stroke(); }
          T(c, p.place, 0, -20, { font: p.font, size: 70, color: p.color, maxW: 420 }); ltr(c, p.date, 0, 60, 'Rubik', 40, p.color); star(c, 5, 16, 7); c.save(); c.translate(0, -110); star(c, 5, 18, 8); c.fill(); c.restore();
          c.restore(); } },
      flag: { name: 'علم ودولة', cat: LOC, icon: '🏳️', y: 0.22, dur: 3, sfx: 'pop',
        fields: [['flag', 'العلم (إيموجي)', 'text'], ['name', 'الاسم', 'text'], ['font', 'الخط', FONT], ['bg', 'لون الخلفية', 'color'], ['color', 'لون النص', 'color']],
        def: { flag: '🇸🇦', name: 'السعودية', font: 'Tajawal', bg: '#FFFFFF', color: '#111111' },
        draw(c, p, k) { c.font = F(p.font, 60); const w = c.measureText(p.name).width + 190; shadow(c, 18); panel(c, -w / 2, -60, w, 120, p.bg, .97, 60); noShadow(c); c.save(); c.translate(w / 2 - 70, 0); c.rotate(Math.sin(k.lt * 3) * .08); emo(c, p.flag, 0, 0, 80); c.restore(); T(c, p.name, -50, 4, { font: p.font, size: 60, color: p.color }); } },
      elevation: { name: 'ارتفاع وتضاريس', cat: LOC, icon: '⛰️', y: 0.28, dur: 4, sfx: 'riser',
        fields: [['peak', 'أعلى ارتفاع', 'text'], ['label', 'الوصف', 'text'], ['profile', 'شكل الجبل (أرقام)', 'text'], ['color', 'لون الخط', 'color'], ['fill', 'لون التعبئة', 'color'], ['font', 'الخط', FONT]],
        def: { peak: '٢٬٠٨٠ م', label: 'قمة جبل السودة', profile: '10,30,25,60,45,90,70,40,55,20', color: '#FFFFFF', fill: '#34D399', font: 'Tajawal' },
        draw(c, p, k) { const v = String(p.profile).split(/[,،]/).map(Number).filter(x => !isNaN(x)); if (v.length < 2) return; const W = 860, H = 320, mx = Math.max(...v), q = E.inOut((k.lt - .1) / 1.5);
          const X = i => W / 2 - W * i / (v.length - 1), Y = x => H / 2 - x / mx * H; c.save(); c.beginPath(); c.rect(W / 2 - W * q, -H, W * q + 4, H * 2); c.clip();
          c.beginPath(); c.moveTo(X(0), H / 2); v.forEach((x, i) => c.lineTo(X(i), Y(x))); c.lineTo(X(v.length - 1), H / 2); c.closePath(); const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, hexA(p.fill, .7)); g.addColorStop(1, hexA(p.fill, .05)); c.fillStyle = g; c.fill();
          c.strokeStyle = p.color; c.lineWidth = 6; c.beginPath(); v.forEach((x, i) => i ? c.lineTo(X(i), Y(x)) : c.moveTo(X(i), Y(x))); c.stroke(); c.restore();
          const mi = v.indexOf(mx); if (q > (mi / (v.length - 1)) + .05) { emo(c, '🚩', X(mi), Y(mx) - 50, 60); panel(c, X(mi) - 150, Y(mx) - 170, 300, 80, '#000', .75, 40); T(c, p.peak, X(mi), Y(mx) - 130, { font: p.font, size: 46, color: '#fff' }); }
          if (p.label) T(c, p.label, 0, H / 2 + 70, { font: p.font, size: 50, color: '#fff', stroke: '#000' }); } },
      localtime: { name: 'الوقت المحلي', cat: LOC, icon: '🕰️', y: 0.22, x: 0.75, dur: 3.5, sfx: 'click',
        fields: [['time', 'الوقت', 'text'], ['city', 'المدينة', 'text'], ['hour', 'عقرب الساعات', 'num', 0, 12, 0.5], ['min', 'عقرب الدقائق', 'num', 0, 59, 1], ['color', 'اللون', 'color'], ['font', 'الخط', FONT]],
        def: { time: '٥:٤٠ م', city: 'وقت الغروب', hour: 5.6, min: 40, color: '#FFFFFF', font: 'Tajawal' },
        draw(c, p, k) { const R = 130; c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.arc(0, 0, R + 16, 0, TAU); c.fill(); c.strokeStyle = p.color; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke();
          for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.moveTo(Math.sin(a) * R * .85, -Math.cos(a) * R * .85); c.lineTo(Math.sin(a) * R, -Math.cos(a) * R); c.stroke(); }
          const sp = 1 - E.out(k.lt / 1.2), ha = (p.hour / 12) * TAU - sp * 6, ma = (p.min / 60) * TAU - sp * 18; c.lineCap = 'round'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ha) * R * .5, -Math.cos(ha) * R * .5); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ma) * R * .78, -Math.cos(ma) * R * .78); c.stroke();
          T(c, p.time, 0, R + 70, { font: p.font, size: 56, color: p.color, stroke: '#000' }); T(c, p.city, 0, R + 130, { font: p.font, size: 40, color: p.color, stroke: '#000' }); } },
      roadsign: { name: 'لوحة طريق', cat: LOC, icon: '🪧', y: 0.25, dur: 4, sfx: 'pop',
        fields: [['items', 'الوجهات (اسم|مسافة|اتجاه ← ↑ →)', 'area'], ['bg', 'لون اللوحة', 'color'], ['color', 'لون النص', 'color'], ['font', 'الخط', FONT]],
        def: { items: 'حائل|١٢٠ كم|↑\nجبل سلمى|٤٥ كم|←\nالمطار|١٢ كم|→', bg: '#0B6E3E', color: '#FFFFFF', font: 'Tajawal' },
        draw(c, p, k) { const it = items(p.items).map(r => r.split('|')), H = it.length * 110 + 60; c.fillStyle = '#9AA0A6'; c.fillRect(-200, H / 2, 20, 260); c.fillRect(180, H / 2, 20, 260); sign(c, 860, H, p.bg, p.color);
          it.forEach(([n, d, a], i) => { const q = clamp((k.lt - .2 - i * .25) / .3, 0, 1); if (!q) return; const y = -H / 2 + 85 + i * 110; c.save(); c.globalAlpha *= q;
            T(c, n || '', 330, y, { font: p.font, size: 58, color: p.color, align: 'right' }); T(c, d || '', -150, y, { font: p.font, size: 50, color: p.color }); ltr(c, ({ '←': '⬅', '→': '➡', '↑': '⬆', '↓': '⬇' })[(a || '').trim()] || (a || ''), -340, y, 'Rubik', 64, p.color); c.restore(); }); } },
      earthzoom: { name: 'زوم على الكرة الأرضية', cat: LOC, icon: '🌍', y: 0.33, dur: 4, sfx: 'riser',
        fields: [['country', 'الدولة', 'text'], ['city', 'المدينة', 'text'], ['place', 'المكان', 'text'], ['land', 'لون اليابسة', 'color'], ['sea', 'لون البحر', 'color'], ['pin', 'لون الدبوس', 'color'], ['font', 'الخط', FONT]],
        def: { country: 'السعودية', city: 'حائل', place: 'جبل سلمى', land: '#3E8E5E', sea: '#1E5A99', pin: '#EA4335', font: 'Tajawal' },
        draw(c, p, k) { const u = clamp(k.lt / (k.d - .5), 0, 1), R = 260, z = 1 + E.inOut(u) * 3;
          c.save(); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.clip(); c.fillStyle = p.sea; c.fillRect(-R, -R, R * 2, R * 2); c.save(); c.scale(z, z); c.translate(-30 * u, -20 * u); c.fillStyle = p.land;
            [[-80, -60, 140, 90], [60, 40, 120, 100], [-60, 120, 90, 60], [140, -120, 80, 60]].forEach(([x, y, a, b], i) => { c.beginPath(); c.ellipse(x, y, a, b, i, 0, TAU); c.fill(); }); c.restore();
          const g = c.createRadialGradient(-80, -80, 20, 0, 0, R); g.addColorStop(0, 'rgba(255,255,255,.25)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = g; c.fillRect(-R, -R, R * 2, R * 2); c.restore();
          c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke();
          const lvl = u < .33 ? p.country : u < .66 ? p.city : p.place; pin(c, 0, 10, 60 + u * 20, p.pin); panel(c, -200, R + 30, 400, 90, '#000', .75, 45); T(c, lvl, 0, R + 76, { font: p.font, size: 50, color: '#fff' }); } },
      hours: { name: 'أوقات الدوام', cat: LOC, icon: '🕘', y: 0.3, dur: 3.5, sfx: 'ding',
        fields: [['state', 'الحالة', 'text'], ['detail', 'التفاصيل', 'text'], ['open', 'مفتوح', 'bool'], ['font', 'الخط', FONT], ['bg', 'لون البطاقة', 'color']],
        def: { state: 'مفتوح الحين', detail: 'يسكر ١١:٠٠ م', open: true, font: 'Tajawal', bg: '#FFFFFF' },
        draw(c, p, k) { shadow(c, 20); panel(c, -360, -80, 720, 160, p.bg, .97, 80); noShadow(c); const col = p.open ? '#188038' : '#D93025'; c.fillStyle = col; c.globalAlpha *= .6 + .4 * Math.abs(Math.sin(k.lt * 3)); c.beginPath(); c.arc(300, 0, 18, 0, TAU); c.fill(); c.globalAlpha = 1;
          T(c, p.state, 260, -22, { font: p.font, size: 52, color: col, align: 'right' }); T(c, '• ' + p.detail, 260, 38, { font: p.font, size: 40, color: '#5F6368', align: 'right' }); emo(c, '🕘', -290, 0, 80); } },

      // ================================================================ أوف رود وأوفرلاند
      rig: { name: 'سيارة وشرح قطعها', cat: OFF, icon: '🚙', y: 0.33, dur: 6, sfx: 'pop',
        fields: [['body', 'لون السيارة', 'color'], ['lift', 'الرفع (إنش)', 'num', 0, 6, 0.5], ['tire', 'حجم الكفر', 'num', 0.8, 1.5, 0.05], ['rack', 'السقف', 'sel', { none: 'بدون', rack: 'رف سقف', tent: 'خيمة سقف' }], ['snorkel', 'سنوركل', 'bool'], ['winch', 'ونش', 'bool'], ['spare', 'كفر احتياط', 'bool'],
          ['labels', 'الشرح (القطعة: أقصى ٦ — ونش، سنوركل، رف، رفع، كفرات، مصد)', 'area'], ['gap', 'وقت بين الشروحات', 'num', 0.1, 2, 0.05], ['font', 'الخط', FONT], ['drive', 'تمشي', 'bool']],
        def: { body: '#E8E2D0', lift: 3, tire: 1.15, rack: 'rack', snorkel: true, winch: true, spare: true, labels: 'ونش ١٢٠٠٠ باوند\nسنوركل للخوض\nرف سقف\nرفع ٣ إنش\nكفرات ٣٣ إنش', gap: 0.5, font: 'Tajawal', drive: false },
        draw(c, p, k) {
          c.save(); c.translate(p.drive ? (1 - E.out(k.lt / 1)) * -700 : 0, 160); c.scale(.9, .9);
          const g = suv(c, { body: p.body, lift: p.lift, tire: p.tire, rack: p.rack === 'none' ? null : p.rack, snorkel: p.snorkel, winch: p.winch, spare: p.spare, wheel: p.drive ? -k.lt * 6 : 0 });
          const L = items(p.labels).slice(0, 6), map = { 'ونش': [345, g.yb - 52, 400, g.yr - 120], 'سنوركل': [110, g.yr - 10, 250, g.yr - 250], 'رف': [-100, g.yr - 30, -420, g.yr - 200], 'رفع': [-60, g.yb + 10, -440, 90], 'كفر': [195, -g.R, 380, 110], 'مصد': [-320, g.yb - 14, -440, g.yt - 60], 'خيمة': [-100, g.yr - 60, -420, g.yr - 200], 'كشاف': [290, g.yt + 40, 400, g.yt - 40] };
          const used = new Set(); const fallbacks = [[-20, g.yt, -60, g.yr - 300], [-185, -g.R, -420, 160]];
          c.restore(); c.save(); c.translate(p.drive ? (1 - E.out(k.lt / 1)) * -700 : 0, 160); c.scale(.9, .9);
          L.forEach((s, i) => { const key = Object.keys(map).find(kk => s.includes(kk) && !used.has(kk)); const pos = key ? map[key] : fallbacks[i % 2]; if (key) used.add(key);
            callout(c, pos[0], pos[1], pos[2], pos[3], s, '#FFD60A', p.font, clamp((k.lt - (p.drive ? 1 : .3) - i * p.gap) / .5, 0, 1)); });
          c.restore();
        } },
      tirepsi: { name: 'ضغط الكفرات', cat: OFF, icon: '🛞', y: 0.32, dur: 4.5, sfx: 'riser',
        fields: [['from', 'الضغط قبل', 'num', 5, 60, 1], ['to', 'الضغط بعد', 'num', 5, 60, 1], ['unit', 'الوحدة', 'text'], ['title', 'العنوان', 'text'], ['body', 'لون السيارة', 'color'], ['color', 'لون الأرقام', 'color'], ['font', 'الخط', FONT]],
        def: { from: 35, to: 15, unit: 'PSI', title: 'نزّل الهوا للرمل', body: '#E8E2D0', color: '#FFD60A', font: 'Tajawal' },
        draw(c, p, k) { c.save(); c.scale(.8, .8); suvTop(c, p.body); c.restore(); const v = p.from + (p.to - p.from) * E.inOut((k.lt - .6) / 1.6);
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { const x = sx * 300, y = sy * 152; panel(c, x - 110, y - 50, 220, 100, '#000', .75, 20); ltr(c, Math.round(v) + ' ' + p.unit, x, y + 2, 'Rubik', 46, v < 20 ? '#FF9F43' : p.color); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - sx * 110, y); c.lineTo(sx * 96, sy * 152); c.stroke(); });
          if (p.title) T(c, p.title, 0, -330, { font: p.font, size: 62, color: '#fff', stroke: '#000' }); } },
      incline: { name: 'مقياس الميلان', cat: OFF, icon: '📐', y: 0.3, dur: 4, sfx: 'click',
        fields: [['pitch', 'ميلان أمامي (درجة)', 'num', -45, 45, 1], ['roll', 'ميلان جانبي (درجة)', 'num', -45, 45, 1], ['body', 'لون السيارة', 'color'], ['color', 'لون المقياس', 'color'], ['danger', 'لون الخطر', 'color'], ['font', 'الخط', FONT]],
        def: { pitch: 28, roll: 12, body: '#E8E2D0', color: '#FFFFFF', danger: '#FF3B30', font: 'Tajawal' },
        draw(c, p, k) { const q = E.elastic(clamp((k.lt - .2) / 1.4, 0, 1)), wob = Math.sin(k.lt * 3) * 1.2;
          [[-230, p.pitch, 'أمامي'], [230, p.roll, 'جانبي']].forEach(([x, ang, lbl], i) => { const a = (ang * q + wob) * Math.PI / 180, R = 190, danger = Math.abs(ang) > 30;
            c.save(); c.translate(x, 0); c.fillStyle = 'rgba(0,0,0,.55)'; c.beginPath(); c.arc(0, 0, R + 20, 0, TAU); c.fill(); c.strokeStyle = p.color; c.lineWidth = 5;
            for (let d = -60; d <= 60; d += 10) { const b = d * Math.PI / 180 - Math.PI / 2; c.strokeStyle = Math.abs(d) > 30 ? p.danger : p.color; c.beginPath(); c.moveTo(Math.cos(b) * (R - 22), Math.sin(b) * (R - 22)); c.lineTo(Math.cos(b) * R, Math.sin(b) * R); c.stroke(); }
            c.save(); c.rotate(a); c.translate(0, 70); c.scale(i ? .26 : .34, .34); if (i) { c.fillStyle = p.body; rr(c, -230, -330, 460, 260, 40); c.fill(); c.fillStyle = '#2B3A4A'; rr(c, -180, -310, 360, 110, 20); c.fill(); c.fillStyle = '#151515'; rr(c, -250, -110, 110, 110, 20); c.fill(); rr(c, 140, -110, 110, 110, 20); c.fill(); } else suv(c, { body: p.body, tire: 1.1, lift: 2 }); c.restore();
            c.strokeStyle = 'rgba(255,255,255,.35)'; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(-R, 0); c.lineTo(R, 0); c.stroke(); c.setLineDash([]);
            ltr(c, Math.round(ang * q) + '°', 0, -R + 70, 'Rubik', 64, danger ? p.danger : p.color); T(c, lbl, 0, R + 60, { font: p.font, size: 46, color: '#fff', stroke: '#000' }); c.restore(); }); } },
      difflock: { name: 'قفل الدفرنس', cat: OFF, icon: '🔒', y: 0.3, dur: 4, sfx: 'click',
        fields: [['front', 'أمامي مقفول', 'bool'], ['center', 'وسط مقفول', 'bool'], ['rear', 'خلفي مقفول', 'bool'], ['on', 'لون المقفول', 'color'], ['off', 'لون المفتوح', 'color'], ['title', 'العنوان', 'text'], ['font', 'الخط', FONT]],
        def: { front: false, center: true, rear: true, on: '#FF9F0A', off: '#5F6368', title: 'قفل الدفرنس', font: 'Tajawal' },
        draw(c, p, k) { panel(c, -420, -260, 840, 520, '#000', .7, 40); T(c, p.title, 0, -200, { font: p.font, size: 58, color: '#fff' });
          c.strokeStyle = '#888'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, -120); c.lineTo(0, 140); c.moveTo(-200, -100); c.lineTo(200, -100); c.moveTo(-200, 120); c.lineTo(200, 120); c.stroke();
          [[-230, -100], [230, -100], [-230, 120], [230, 120]].forEach(([x, y]) => { c.fillStyle = '#222'; rr(c, x - 34, y - 60, 68, 120, 14); c.fill(); });
          [['front', 0, -100, 'أمامي'], ['center', 0, 10, 'وسط'], ['rear', 0, 120, 'خلفي']].forEach(([key, x, y, l], i) => { const on = p[key] && k.lt > .6 + i * .35; c.fillStyle = on ? p.on : p.off; c.beginPath(); c.arc(x, y, 46, 0, TAU); c.fill(); emo(c, on ? '🔒' : '🔓', x, y, 46); T(c, l, x + 130, y, { font: p.font, size: 38, color: on ? p.on : '#aaa' }); }); } },
      fourwd: { name: 'نقل الحركة 2H 4H 4L', cat: OFF, icon: '⚙️', y: 0.3, dur: 4, sfx: 'click',
        fields: [['mode', 'الوضع', 'sel', { '2H': '2H', '4H': '4H', '4L': '4L' }], ['desc', 'الشرح', 'text'], ['accent', 'لون المختار', 'color'], ['font', 'الخط', FONT]],
        def: { mode: '4L', desc: 'للطلعات القوية والرمل الناعم', accent: '#34D399', font: 'Tajawal' },
        draw(c, p, k) { panel(c, -400, -220, 800, 440, '#111', .85, 40); const modes = ['2H', '4H', '4L'], target = modes.indexOf(p.mode), cur = Math.min(target, Math.floor(k.lt / .6));
          modes.forEach((m, i) => { const x = 250 - i * 250, on = i === cur; c.fillStyle = on ? p.accent : '#2a2a2a'; c.beginPath(); c.arc(x, -40, 90, 0, TAU); c.fill(); ltr(c, m, x, -38, 'Rubik', 70, on ? '#111' : '#777'); });
          c.strokeStyle = '#555'; c.lineWidth = 8; c.beginPath(); c.moveTo(250, 80); c.lineTo(-250, 80); c.stroke(); c.fillStyle = p.accent; c.beginPath(); c.arc(250 - cur * 250, 80, 20, 0, TAU); c.fill();
          T(c, p.desc, 0, 160, { font: p.font, size: 44, color: '#fff', maxW: 740 }); } },
      angles: { name: 'زوايا الاقتراب والمغادرة', cat: OFF, icon: '📏', y: 0.33, dur: 5, sfx: 'swipe',
        fields: [['approach', 'زاوية الاقتراب', 'num', 10, 60, 1], ['breakover', 'زاوية العبور', 'num', 10, 40, 1], ['departure', 'زاوية المغادرة', 'num', 10, 60, 1], ['clearance', 'الارتفاع عن الأرض', 'text'], ['body', 'لون السيارة', 'color'], ['color', 'لون الخطوط', 'color'], ['font', 'الخط', FONT]],
        def: { approach: 36, breakover: 24, departure: 31, clearance: '٢٥ سم', body: '#E8E2D0', color: '#FFD60A', font: 'Tajawal' },
        draw(c, p, k) { c.save(); c.translate(0, 160); c.scale(.85, .85); const g = suv(c, { body: p.body, lift: 2, tire: 1.1 }); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-560, 0); c.lineTo(560, 0); c.stroke();
          const ln = (x0, y0, ang, len, dir, q, lbl) => { const a = ang * Math.PI / 180, x1 = x0 + dir * Math.cos(a) * len * q, y1 = y0 - Math.sin(a) * len * q; c.strokeStyle = p.color; c.lineWidth = 6; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); if (q > .9) { panel(c, x1 - 70 + dir * 40, y1 - 90, 140, 70, '#000', .8, 35); ltr(c, ang + '°', x1 + dir * 40, y1 - 54, 'Rubik', 42, p.color); T(c, lbl, x1 + dir * 40, y1 - 120, { font: p.font, size: 36, color: '#fff', stroke: '#000' }); } };
          ln(195 + g.R * .9, 0, p.approach, 190, 1, E.out((k.lt - .3) / .6), 'اقتراب'); ln(-185 - g.R * .9, 0, p.departure, 190, -1, E.out((k.lt - 1) / .6), 'مغادرة');
          const bq = E.out((k.lt - 1.7) / .6); if (bq > 0) { c.strokeStyle = p.color; c.lineWidth = 6; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(-185, 0); c.lineTo(5, g.yb * bq * .6); c.lineTo(195, 0); c.stroke(); c.setLineDash([]); if (bq > .9) { ltr(c, p.breakover + '°', 5, g.yb * .6 - 40, 'Rubik', 40, p.color); } }
          const cq = E.out((k.lt - 2.3) / .5); if (cq > 0) { c.globalAlpha *= cq; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(60, 0); c.lineTo(60, g.yb + 10); c.stroke(); T(c, '↕ ' + p.clearance, 60, 60, { font: p.font, size: 40, color: '#fff', stroke: '#000' }); } c.restore(); } },
      wading: { name: 'عمق الخوض بالماي', cat: OFF, icon: '🌊', y: 0.33, dur: 4.5, sfx: 'whoosh',
        fields: [['depth', 'عمق الماي (من ١)', 'num', 0.1, 1.2, 0.05], ['label', 'النص', 'text'], ['max', 'أقصى عمق', 'text'], ['body', 'لون السيارة', 'color'], ['water', 'لون الماي', 'color'], ['font', 'الخط', FONT], ['snorkel', 'سنوركل', 'bool']],
        def: { depth: 0.7, label: 'عمق الخوض ٧٠ سم', max: 'الحد الأقصى ٨٠ سم', body: '#E8E2D0', water: '#2E86DE', font: 'Tajawal', snorkel: true },
        draw(c, p, k) { c.save(); c.translate(0, 200); const g = suv(c, { body: p.body, lift: 2, tire: 1.1, snorkel: p.snorkel }); const H = -g.yr, wl = -H * p.depth * E.inOut((k.lt - .3) / 1.5);
          c.fillStyle = hexA(p.water, .55); c.beginPath(); c.moveTo(-480, 40); for (let x = -480; x <= 480; x += 20) c.lineTo(x, wl + Math.sin(x / 40 + k.lt * 4) * 8); c.lineTo(480, 40); c.closePath(); c.fill();
          c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(-420, wl); c.lineTo(-420, 0); c.stroke(); for (let i = 1; i <= 4; i++) { c.beginPath(); c.moveTo(-440, -H * i / 5); c.lineTo(-420, -H * i / 5); c.stroke(); }
          c.strokeStyle = '#FF3B30'; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(-480, -H * .8); c.lineTo(480, -H * .8); c.stroke(); c.setLineDash([]); T(c, p.max, 300, -H * .8 - 34, { font: p.font, size: 34, color: '#FF3B30', stroke: '#000' });
          T(c, p.label, 0, 110, { font: p.font, size: 56, color: '#fff', stroke: '#000' }); c.restore(); } },
      recovery: { name: 'عدة السحب والإنقاذ', cat: OFF, icon: '🪢', y: 0.3, dur: 5, sfx: 'pop',
        fields: [['title', 'العنوان', 'text'], ['items', 'العدة (إيموجي:اسم بكل سطر)', 'area'], ['bg', 'لون اللوحة', 'color'], ['accent', 'لون العنوان', 'color'], ['color', 'لون النص', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين العناصر', 'num', 0.05, 1.5, 0.05]],
        def: { title: 'عدة لازم تكون معك', items: '🪢:حبل سحب كاينتك\n⛓️:شاكل سوفت\n🛞:كمبروسر هوا\n🟧:ماكس تراكس\n🧤:قفازات\n🪛:عدة تصليح', bg: '#111111', accent: '#FF9F0A', color: '#FFFFFF', font: 'Tajawal', gap: 0.3 },
        draw(c, p, k) { const it = items(p.items).map(pair), cols = 2, rows = Math.ceil(it.length / cols), H = rows * 130 + 150; panel(c, -460, -H / 2, 920, H, p.bg, .85, 36); T(c, p.title, 0, -H / 2 + 70, { font: p.font, size: 58, color: p.accent });
          it.forEach(([e, s], i) => { const q = E.back(clamp((k.lt - .3 - i * p.gap) / .3, 0, 1)); if (q <= 0) return; const r = Math.floor(i / cols), col = i % cols, x = col ? -220 : 220, y = -H / 2 + 180 + r * 130;
            c.save(); c.translate(x, y); c.scale(q, q); panel(c, -210, -55, 420, 110, '#fff', .08, 24); emo(c, e, 150, 0, 60); T(c, s, 100, 2, { font: p.font, size: 42, color: p.color, align: 'right', maxW: 300 }); c.restore(); }); } },
      terrain: { name: 'نوع التضاريس', cat: OFF, icon: '🏜️', y: 0.3, dur: 4, sfx: 'click',
        fields: [['active', 'المختار', 'sel', { sand: 'رمل', rock: 'صخر', mud: 'طين', snow: 'ثلج', gravel: 'حصى' }], ['tip', 'النصيحة', 'text'], ['accent', 'لون المختار', 'color'], ['font', 'الخط', FONT]],
        def: { active: 'sand', tip: 'نزّل الهوا ١٥ PSI وخلك على سرعة ثابتة', accent: '#FF9F0A', font: 'Tajawal' },
        draw(c, p, k) { const T5 = [['sand', '🏜️', 'رمل'], ['rock', '🪨', 'صخر'], ['mud', '🟫', 'طين'], ['snow', '❄️', 'ثلج'], ['gravel', '⛰️', 'حصى']]; panel(c, -470, -200, 940, 400, '#000', .7, 36);
          T5.forEach(([key, e, l], i) => { const x = 376 - i * 188, on = key === p.active && k.lt > .6; c.fillStyle = on ? p.accent : 'rgba(255,255,255,.08)'; rr(c, x - 80, -160, 160, 180, 26); c.fill(); emo(c, e, x, -95, 64); T(c, l, x, -20, { font: p.font, size: 36, color: on ? '#111' : '#ccc' }); });
          T(c, p.tip, 0, 110, { font: p.font, size: 42, color: '#fff', maxW: 880 }); } },
      difficulty: { name: 'صعوبة الطريق', cat: OFF, icon: '📶', y: 0.25, dur: 3.5, sfx: 'riser',
        fields: [['level', 'المستوى (١-٥)', 'num', 1, 5, 1], ['name', 'اسم الطريق', 'text'], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['bg', 'لون البطاقة', 'color']],
        def: { level: 4, name: 'طريق وادي الديسة', label: 'صعب — يحتاج خبرة', font: 'Tajawal', bg: '#111111' },
        draw(c, p, k) { panel(c, -420, -150, 840, 300, p.bg, .82, 30); T(c, p.name, 380, -80, { font: p.font, size: 54, color: '#fff', align: 'right' }); const cols = ['#34D399', '#A3E635', '#FFD60A', '#FF9F0A', '#FF3B30'];
          for (let i = 0; i < 5; i++) { const on = i < p.level && k.lt > .3 + i * .2; c.fillStyle = on ? cols[p.level - 1] : 'rgba(255,255,255,.15)'; rr(c, 360 - i * 90 - 70, 40 - i * 18, 70, 60 + i * 18, 10); c.fill(); }
          T(c, p.label, -380, 70, { font: p.font, size: 42, color: cols[p.level - 1], align: 'left' }); } },
      buildsheet: { name: 'قائمة التعديلات', cat: OFF, icon: '🧰', y: 0.32, dur: 5, sfx: 'swipe',
        fields: [['title', 'العنوان', 'text'], ['items', 'التعديلات (اسم|السعر بكل سطر)', 'area'], ['total', 'المجموع', 'text'], ['bg', 'لون اللوحة', 'color'], ['accent', 'لون الأسعار', 'color'], ['color', 'لون النص', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين الأسطر', 'num', 0.05, 1.5, 0.05]],
        def: { title: 'تعديلات سيارتي', items: 'رفع ٣ إنش|٤٥٠ د.ك\nكفرات BFGoodrich KO2|٣٢٠ د.ك\nونش Warn 12K|٢٨٠ د.ك\nرف سقف|١٨٠ د.ك\nسنوركل|٩٠ د.ك', total: '١٬٣٢٠ د.ك', bg: '#111111', accent: '#FFD60A', color: '#FFFFFF', font: 'Tajawal', gap: 0.35 },
        draw(c, p, k) { const it = items(p.items).map(r => r.split('|')), rowH = 90, H = it.length * rowH + 260; panel(c, -450, -H / 2, 900, H, p.bg, .85, 32); T(c, p.title, 400, -H / 2 + 70, { font: p.font, size: 58, color: p.accent, align: 'right' });
          it.forEach(([n, pr], i) => { const q = clamp((k.lt - .3 - i * p.gap) / .3, 0, 1); if (!q) return; const y = -H / 2 + 160 + i * rowH; c.save(); c.globalAlpha *= q; check(c, 380, y, 36, '#34D399', q); T(c, n || '', 340, y, { font: p.font, size: 44, color: p.color, align: 'right', maxW: 480 }); T(c, pr || '', -400, y, { font: p.font, size: 44, color: p.accent, align: 'left' }); c.restore(); });
          const tq = clamp((k.lt - .4 - it.length * p.gap) / .4, 0, 1); if (tq && p.total) { c.save(); c.globalAlpha *= tq; c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-400, H / 2 - 120, 800, 3); T(c, 'المجموع', 380, H / 2 - 60, { font: p.font, size: 50, color: p.color, align: 'right' }); T(c, p.total, -400, H / 2 - 60, { font: p.font, size: 56, color: p.accent, align: 'left' }); c.restore(); } } },
      track: { name: 'مسار GPS على كنتور', cat: OFF, icon: '🧭', y: 0.32, dur: 5, sfx: 'whoosh',
        fields: [['name', 'اسم الرحلة', 'text'], ['stats', 'المسافة • الارتفاع', 'text'], ['line', 'لون المسار', 'color'], ['bg', 'لون الخريطة', 'color'], ['contour', 'لون الكنتور', 'color'], ['font', 'الخط', FONT], ['seed', 'شكل المسار', 'num', 1, 50, 1]],
        def: { name: 'رحلة النفود', stats: '٨٥ كم • ٤٢٠ م صعود', line: '#FF3B30', bg: '#F1E3C8', contour: '#C9A26B', font: 'Tajawal', seed: 5 },
        draw(c, p, k) { const W = 880, H = 680; shadow(c); panel(c, -W / 2, -H / 2, W, H, p.bg, 1, 30); noShadow(c); c.save(); rr(c, -W / 2, -H / 2, W, H, 30); c.clip();
          c.strokeStyle = hexA(p.contour, .6); c.lineWidth = 3; for (let j = 0; j < 9; j++) { c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = 60 + j * 45 + Math.sin(a * 3 + j + p.seed) * 18; const x = 120 + Math.cos(a) * r * 1.3, y = -60 + Math.sin(a) * r; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
          const pts = []; for (let i = 0; i <= 50; i++) { const u = i / 50; pts.push([360 - u * 720 + Math.sin(u * 9 + p.seed) * 60, 220 - u * 420 + Math.cos(u * 7 + p.seed) * 70]); }
          const n = Math.floor(50 * E.inOut((k.lt - .3) / 2.4)); c.strokeStyle = p.line; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(...pts[0]); for (let i = 1; i <= n; i++) c.lineTo(...pts[i]); c.stroke();
          c.fillStyle = '#34A853'; c.beginPath(); c.arc(...pts[0], 16, 0, TAU); c.fill(); if (n > 0) { emo(c, '🚙', pts[n][0], pts[n][1] - 10, 54); } if (n === 50) emo(c, '🏁', pts[50][0], pts[50][1] - 40, 60); c.restore();
          panel(c, -W / 2 + 20, H / 2 - 130, 520, 110, '#000', .78, 22); T(c, p.name, -W / 2 + 280, H / 2 - 100, { font: p.font, size: 44, color: '#fff' }); T(c, p.stats, -W / 2 + 280, H / 2 - 50, { font: p.font, size: 34, color: p.line }); } },
      fuel: { name: 'الوقود والمدى', cat: OFF, icon: '⛽', y: 0.28, dur: 3.5, sfx: 'riser',
        fields: [['level', 'مستوى الوقود %', 'num', 0, 100, 1], ['range', 'المدى', 'text'], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['color', 'اللون', 'color']],
        def: { level: 65, range: '٤٢٠ كم', label: 'مع جركل احتياط', font: 'Tajawal', color: '#FFFFFF' },
        draw(c, p, k) { const v = p.level / 100 * E.out((k.lt - .2) / 1.3), R = 220; c.lineWidth = 16; c.strokeStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.arc(0, 60, R, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
          const col = v < .2 ? '#FF3B30' : v < .4 ? '#FFD60A' : '#34D399'; c.strokeStyle = col; c.beginPath(); c.arc(0, 60, R, Math.PI * 1.1, Math.PI * (1.1 + .8 * v)); c.stroke();
          const a = Math.PI * (1.1 + .8 * v); c.strokeStyle = p.color; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 60); c.lineTo(Math.cos(a) * (R - 40), 60 + Math.sin(a) * (R - 40)); c.stroke();
          ltr(c, 'E', -R * .95, 0, 'Rubik', 40, '#FF3B30'); ltr(c, 'F', R * .95, 0, 'Rubik', 40, p.color); emo(c, '⛽', 0, -10, 60); T(c, p.range, 0, 120, { font: p.font, size: 70, color: p.color, stroke: '#000' }); T(c, p.label, 0, 190, { font: p.font, size: 40, color: p.color, stroke: '#000' }); } },
      tripstats: { name: 'إحصائيات الرحلة', cat: OFF, icon: '📊', y: 0.3, dur: 4.5, sfx: 'pop',
        fields: [['items', 'الإحصائيات (إيموجي|القيمة|الوصف)', 'area'], ['bg', 'لون البطاقات', 'color'], ['accent', 'لون الأرقام', 'color'], ['color', 'لون الوصف', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين البطاقات', 'num', 0.05, 1.5, 0.05]],
        def: { items: '🛣️|٣٢٠ كم|المسافة\n⏱️|٩ ساعات|المدة\n⛰️|١٬٢٠٠ م|أعلى نقطة\n⛽|٨٥ لتر|الوقود', bg: '#111111', accent: '#FFD60A', color: '#BBBBBB', font: 'Tajawal', gap: 0.25 },
        draw(c, p, k) { const it = items(p.items).map(r => r.split('|')); it.forEach(([e, v, l], i) => { const q = E.back(clamp((k.lt - i * p.gap) / .35, 0, 1)); if (q <= 0) return; const x = i % 2 ? -225 : 225, y = Math.floor(i / 2) * 260 - (Math.ceil(it.length / 2) - 1) * 130;
          c.save(); c.translate(x, y); c.scale(q, q); panel(c, -210, -115, 420, 230, p.bg, .85, 30); emo(c, e || '', 140, -60, 54); T(c, v || '', 0, 10, { font: p.font, size: 64, color: p.accent }); T(c, l || '', 0, 75, { font: p.font, size: 38, color: p.color }); c.restore(); }); } },
      winch: { name: 'ونش يسحب', cat: OFF, icon: '🪝', y: 0.32, dur: 4.5, sfx: 'riser',
        fields: [['rating', 'قوة الونش', 'text'], ['label', 'الوصف', 'text'], ['body', 'لون السيارة', 'color'], ['cable', 'لون الحبل', 'color'], ['font', 'الخط', FONT]],
        def: { rating: '12,000 lb', label: 'ونش سنثتك — أخف وأأمن من السلك', body: '#E8E2D0', cable: '#FF7A1A', font: 'Tajawal' },
        draw(c, p, k) { const pull = E.inOut(clamp((k.lt - .8) / 2.5, 0, 1)); c.save(); c.translate(-140 + pull * 120, 180); c.scale(.8, .8); const g = suv(c, { body: p.body, winch: true, lift: 2, tire: 1.1, wheel: -pull * 3 }); c.restore();
          const wx = -140 + pull * 120 + 350 * .8, wy = 180 + (g.yb - 52) * .8; c.fillStyle = '#5D4037'; rr(c, 360, -60, 60, 240, 10); c.fill(); c.fillStyle = '#3E7D32'; c.beginPath(); c.arc(390, -80, 110, 0, TAU); c.fill();
          c.strokeStyle = p.cable; c.lineWidth = 7; c.beginPath(); c.moveTo(wx, wy); c.quadraticCurveTo((wx + 360) / 2, wy + 40 * (1 - pull), 360, 60); c.stroke();
          panel(c, -300, -300, 600, 110, '#000', .78, 55); ltr(c, p.rating, 0, -244, 'Rubik', 60, '#FFD60A'); T(c, p.label, 0, 330, { font: p.font, size: 40, color: '#fff', stroke: '#000', maxW: 900 }); } },
      camp: { name: 'تجهيزات التخييم', cat: OFF, icon: '⛺', y: 0.3, dur: 5, sfx: 'pop',
        fields: [['title', 'العنوان', 'text'], ['items', 'التجهيزات (إيموجي:اسم)', 'area'], ['accent', 'لون العنوان', 'color'], ['bg', 'لون اللوحة', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين العناصر', 'num', 0.05, 1.5, 0.05]],
        def: { title: 'عدة الأوفرلاند', items: '⛺:خيمة سقف\n🧊:ثلاجة ١٢ فولت\n🔋:بطارية ليثيوم\n☀️:لوح شمسي\n💧:ماي ٤٠ لتر\n🔥:موقد', accent: '#34D399', bg: '#0F1A17', font: 'Tajawal', gap: 0.25 },
        draw(c, p, k) { const it = items(p.items).map(pair), cols = 3, rows = Math.ceil(it.length / cols), H = rows * 210 + 140; panel(c, -470, -H / 2, 940, H, p.bg, .88, 36); T(c, p.title, 0, -H / 2 + 65, { font: p.font, size: 58, color: p.accent });
          it.forEach(([e, s], i) => { const q = E.back(clamp((k.lt - .3 - i * p.gap) / .3, 0, 1)); if (q <= 0) return; const x = 300 - (i % cols) * 300, y = -H / 2 + 220 + Math.floor(i / cols) * 210; c.save(); c.translate(x, y); c.scale(q, q); emo(c, e, 0, -30, 90); T(c, s, 0, 60, { font: p.font, size: 38, color: '#fff', maxW: 280 }); c.restore(); }); } },
      lift: { name: 'مقارنة الرفع', cat: OFF, icon: '⬆️', y: 0.34, dur: 4.5, sfx: 'swipe',
        fields: [['before', 'قبل', 'text'], ['after', 'بعد', 'text'], ['lift', 'الرفع (إنش)', 'num', 1, 6, 0.5], ['tire', 'الكفر بعد', 'num', 1, 1.5, 0.05], ['body', 'لون السيارة', 'color'], ['accent', 'لون الأسهم', 'color'], ['font', 'الخط', FONT]],
        def: { before: 'وكالة', after: 'بعد الرفع', lift: 3, tire: 1.2, body: '#E8E2D0', accent: '#FFD60A', font: 'Tajawal' },
        draw(c, p, k) { const q = E.inOut((k.lt - .6) / 1.5); [[250, 0, 1, p.before], [-250, q, 1, p.after]].forEach(([x, qq, s, l], i) => { c.save(); c.translate(x, 180); c.scale(.62, .62); suv(c, { body: p.body, lift: i ? p.lift * qq : 0, tire: i ? 1 + (p.tire - 1) * qq : 1, rack: i && qq > .5 ? 'rack' : null }); c.restore(); T(c, l, x, 250, { font: p.font, size: 48, color: '#fff', stroke: '#000' }); });
          c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(-500, 180); c.lineTo(500, 180); c.stroke(); c.setLineDash([]);
          if (q > .2) { c.fillStyle = p.accent; ltr(c, '+' + (p.lift * q).toFixed(1) + '"', -250, -170, 'Rubik', 70, p.accent); } } },
      softsand: { name: 'لوحة رمل ناعم', cat: OFF, icon: '⚠️', y: 0.26, dur: 3, sfx: 'impact',
        fields: [['text', 'النص', 'text'], ['sub', 'تحت', 'text'], ['icon', 'الأيقونة', 'text'], ['bg', 'اللون', 'color'], ['font', 'الخط', FONT]],
        def: { text: 'رمل ناعم', sub: 'نزّل الهوا قبل لا تدخل', icon: '🚙', bg: '#FFC107', font: 'Lalezar' },
        draw(c, p, k) { c.save(); c.rotate(Math.PI / 4); c.fillStyle = p.bg; c.strokeStyle = '#111'; c.lineWidth = 14; rr(c, -170, -170, 340, 340, 24); c.fill(); c.stroke(); c.restore(); c.save(); c.rotate(Math.sin(k.lt * 4) * .08); emo(c, p.icon, 0, -40, 110); c.restore();
          c.fillStyle = '#111'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-60 + i * 40, 50, 10, 0, TAU); c.fill(); } T(c, p.text, 0, 300, { font: p.font, size: 90, color: p.bg, stroke: '#000' }); if (p.sub) T(c, p.sub, 0, 390, { font: 'Tajawal', size: 46, color: '#fff', stroke: '#000' }); } },
      tiresize: { name: 'مقاس الكفر', cat: OFF, icon: '🛞', y: 0.3, dur: 4.5, sfx: 'swipe',
        fields: [['size', 'المقاس', 'text'], ['w', 'شرح العرض', 'text'], ['r', 'شرح النسبة', 'text'], ['d', 'شرح الجنط', 'text'], ['accent', 'لون الشرح', 'color'], ['font', 'الخط', FONT]],
        def: { size: '285/70R17', w: 'العرض ٢٨٥ مم', r: 'ارتفاع الجدار ٧٠٪', d: 'جنط ١٧ إنش', accent: '#FFD60A', font: 'Tajawal' },
        draw(c, p, k) { c.save(); c.translate(0, -60); c.rotate(k.lt * .6); c.fillStyle = '#151515'; c.beginPath(); c.arc(0, 0, 220, 0, TAU); c.fill(); c.strokeStyle = '#333'; c.lineWidth = 14; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; c.beginPath(); c.moveTo(Math.cos(a) * 180, Math.sin(a) * 180); c.lineTo(Math.cos(a) * 220, Math.sin(a) * 220); c.stroke(); } c.fillStyle = '#9E9E9E'; c.beginPath(); c.arc(0, 0, 110, 0, TAU); c.fill(); c.restore();
          const m = /(\d+)\/(\d+)\s*R?\s*(\d+)/i.exec(p.size) || [p.size, p.size, '', '']; ltr(c, p.size, 0, 230, 'Rubik', 80, '#fff');
          [[m[1], p.w, 360], [m[2], p.r, 430], [m[3], p.d, 500]].forEach(([n, s, y], i) => { const q = clamp((k.lt - .6 - i * .5) / .4, 0, 1); if (!q) return; c.save(); c.globalAlpha *= q; panel(c, -400, y - 32, 800, 64, '#000', .7, 32); ltr(c, n, -340, y, 'Rubik', 42, p.accent); T(c, s, 360, y + 2, { font: p.font, size: 40, color: '#fff', align: 'right' }); c.restore(); }); } },
      gaugecluster: { name: 'عدادات الطبلون', cat: OFF, icon: '🎛️', y: 0.3, dur: 4, sfx: 'riser',
        fields: [['speed', 'السرعة', 'num', 0, 240, 1], ['rpm', 'الدورات (ألف)', 'num', 0, 8, 0.1], ['temp', 'حرارة الماكينة %', 'num', 0, 100, 1], ['accent', 'لون العدادات', 'color'], ['font', 'الخط', FONT]],
        def: { speed: 40, rpm: 3.2, temp: 70, accent: '#FF7A1A', font: 'Tajawal' },
        draw(c, p, k) { panel(c, -480, -220, 960, 440, '#050505', .9, 200); const q = E.out((k.lt - .2) / 1.2), dial = (x, R, v, mx, lbl, unit) => { c.save(); c.translate(x, 20); c.lineWidth = 10; c.strokeStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.arc(0, 0, R, Math.PI * .75, Math.PI * 2.25); c.stroke(); c.strokeStyle = p.accent; c.beginPath(); c.arc(0, 0, R, Math.PI * .75, Math.PI * (.75 + 1.5 * v / mx * q)); c.stroke();
            const a = Math.PI * (.75 + 1.5 * v / mx * q); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * R * .8, Math.sin(a) * R * .8); c.stroke(); ltr(c, unit === '' ? (v * q).toFixed(1) : Math.round(v * q) + unit, 0, R * .55, 'Rubik', R * .28, '#fff'); T(c, lbl, 0, R * .9, { font: p.font, size: 30, color: '#aaa' }); c.restore(); };
          dial(230, 170, p.speed, 240, 'السرعة', ''); dial(-230, 170, p.rpm, 8, 'الدورات ×١٠٠٠', ''); c.save(); c.translate(0, -60); c.fillStyle = 'rgba(255,255,255,.15)'; rr(c, -18, -60, 36, 160, 18); c.fill(); c.fillStyle = p.temp > 85 ? '#FF3B30' : '#34D399'; const h = 160 * p.temp / 100 * q; rr(c, -18, 100 - h, 36, h, 18); c.fill(); emo(c, '🌡️', 0, 140, 36); c.restore(); } }
    };

    // ================================================================ شعاري وصوري
    N.logo = { name: 'شعار أو صورة', cat: MINE, icon: '🖼️', y: 0.12, x: 0.5, dur: 4, sfx: 'pop',
      fields: [['image', 'الصورة / الشعار', 'image'], ['size', 'الحجم', 'num', 40, 1080, 5], ['opacity', 'الشفافية', 'num', 0.05, 1, 0.05], ['loop', 'حركة مستمرة', 'sel', { none: 'ثابت', float: 'يطفو', pulse: 'ينبض', spin: 'يلف', wiggle: 'يهتز', swing: 'يتمايل', shine: 'لمعة تعبر' }],
        ['plate', 'خلفية', 'sel', { none: 'بدون', circle: 'دائرة', rounded: 'مربع دائري', pill: 'كبسولة' }], ['plateColor', 'لون الخلفية', 'color'], ['outline', 'إطار أبيض (ستيكر)', 'bool'], ['shadow', 'ظل', 'bool'], ['radius', 'تدوير الزوايا', 'num', 0, 200, 2], ['label', 'نص تحت', 'text'], ['labelColor', 'لون النص', 'color'], ['font', 'الخط', FONT]],
      def: { image: '', size: 300, opacity: 1, loop: 'none', plate: 'none', plateColor: '#FFFFFF', outline: false, shadow: true, radius: 0, label: '', labelColor: '#FFFFFF', font: 'Tajawal' },
      draw(c, p, k) {
        const img = G.IMG[p.image]; c.globalAlpha *= p.opacity;
        if (p.loop === 'float') c.translate(0, Math.sin(k.lt * 2.2) * 14); if (p.loop === 'pulse') { const s = 1 + Math.sin(k.lt * 4) * .05; c.scale(s, s); }
        if (p.loop === 'spin') c.rotate(k.lt * 1.5); if (p.loop === 'wiggle') c.rotate(Math.sin(k.lt * 14) * .06); if (p.loop === 'swing') c.rotate(Math.sin(k.lt * 2.5) * .15);
        let w = p.size, h = p.size; if (img && img.width) { const r = img.width / img.height; if (r > 1) h = w / r; else w = h * r; }
        const pad = p.plate === 'none' ? 0 : p.size * .14;
        if (p.plate !== 'none') { if (p.shadow) shadow(c, 24); c.fillStyle = p.plateColor; if (p.plate === 'circle') { c.beginPath(); c.arc(0, 0, Math.max(w, h) / 2 + pad, 0, TAU); c.fill(); } else rr(c, -w / 2 - pad, -h / 2 - pad, w + pad * 2, h + pad * 2, p.plate === 'pill' ? 9999 : p.size * .18); c.fill(); noShadow(c); }
        if (!img || !img.width) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.setLineDash([14, 10]); c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 20); c.stroke(); c.setLineDash([]); T(c, 'ارفع صورتك', 0, 0, { font: 'Tajawal', size: Math.max(28, p.size * .1), color: '#fff', stroke: '#000' }); return; }
        if (p.outline) { const o = outlineOf(img); const sc = w / img.width, ow = o.width * sc, oh = o.height * sc; if (p.shadow && p.plate === 'none') shadow(c, 24); c.drawImage(o, -ow / 2, -oh / 2, ow, oh); noShadow(c); }
        else { if (p.shadow && p.plate === 'none') shadow(c, 24); c.save(); if (p.radius > 0) { rr(c, -w / 2, -h / 2, w, h, p.radius); c.clip(); } c.drawImage(img, -w / 2, -h / 2, w, h); c.restore(); noShadow(c); }
        if (p.loop === 'shine') { c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); const sx = -w - 200 + ((k.lt * 600) % (w * 2 + 400)); const g = c.createLinearGradient(sx - 60, 0, sx + 60, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.globalCompositeOperation = 'source-atop'; c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h); c.restore(); }
        if (p.label) T(c, p.label, 0, h / 2 + pad + p.size * .14 + 10, { font: p.font, size: Math.max(28, p.size * .14), color: p.labelColor, stroke: '#000' });
      } };
    N.logo.still = g => !g.p || !g.p.loop || g.p.loop === 'none';
    const OUT = new WeakMap();
    function outlineOf(img) { // إطار أبيض حول الصورة المفرّغة
      if (OUT.has(img)) return OUT.get(img); if (typeof document === 'undefined') return img;
      const pad = Math.round(Math.max(img.width, img.height) * .04), cv = document.createElement('canvas'); cv.width = img.width + pad * 2; cv.height = img.height + pad * 2; const x = cv.getContext('2d');
      for (let a = 0; a < 24; a++) { const r = a / 24 * TAU; x.drawImage(img, pad + Math.cos(r) * pad, pad + Math.sin(r) * pad); } x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.globalCompositeOperation = 'source-over'; x.drawImage(img, pad, pad); OUT.set(img, cv); return cv;
    }
    Object.assign(G.TYPES, N);

    // ================================================================ قوالب جاهزة
    const P = (id, base, icon, name, over, extra) => { const b = G.TYPES[base]; if (!b) return; G.TYPES[id] = Object.assign({}, b, { name, icon, def: Object.assign({}, b.def, over) }, extra || {}); };
    // لوكيشن
    [['gmap_dark', 'خريطة ليلية', { theme: 'dark', name: 'كورنيش الكويت', sub: 'مدينة الكويت', route: '#8AB4F8' }],
     ['gmap_sat', 'خريطة قمر صناعي', { theme: 'sat', name: 'وادي رم', sub: 'الأردن', route: '#FFD60A' }],
     ['gmap_desert', 'خريطة صحراوية', { theme: 'desert', name: 'الربع الخالي', sub: 'السعودية', route: '#FF3B30', eta: '٦ ساعات • ٣٠٠ كم' }],
     ['gmap_cafe', 'خريطة كافيه', { name: 'كافيه البحر', sub: 'مقهى • $$', rating: 4.6, eta: '١٥ دقيقة • ٨ كم', seed: 21 }],
     ['gmap_camp', 'خريطة مخيم', { theme: 'desert', name: 'مخيم الصبية', sub: 'مخيم شتوي', rating: 4.9, eta: '٥٠ دقيقة • ٦٠ كم', seed: 14 }]].forEach(([id, n, o]) => P(id, 'gmap', '🗺️', n, o));
    [['pin_dark', 'دبوس داكن', { style: 'dark', name: 'جزيرة فيلكا', sub: 'الكويت' }], ['pin_glass', 'دبوس زجاجي', { style: 'glass', name: 'جبل شمس', sub: 'عُمان' }],
     ['pin_min', 'دبوس بسيط', { style: 'minimal', name: 'الشاليه', sub: '' }], ['pin_bold', 'دبوس عريض', { style: 'bold', name: 'نقطة اللقاء', sub: 'الساعة ٤ العصر', pin: '#7C3AED' }],
     ['pin_green', 'دبوس أخضر', { style: 'google', pin: '#34A853', name: 'منتزه الخيران', sub: 'حديقة عامة • ٤.٤ ⭐' }], ['pin_food', 'دبوس مطعم', { style: 'google', pin: '#FF7A1A', name: 'مطعم شعبي', sub: 'مأكولات خليجية • ٤.٨ ⭐' }]].forEach(([id, n, o]) => P(id, 'mappin', '📍', n, o));
    [['route_dark', 'مسار ليلي', { theme: 'dark', from: 'البيت', to: 'المخيم', info: '٩٠ كم • ساعة', route: '#22D3EE' }], ['route_plane', 'رحلة طيران', { theme: 'light', from: 'الكويت', to: 'إسطنبول', info: '٣ ساعات طيران', vehicle: '✈️', route: '#7C3AED' }],
     ['route_boat', 'رحلة بحرية', { theme: 'sat', from: 'المرسى', to: 'الجزيرة', info: '٤٠ دقيقة', vehicle: '🚤', route: '#22D3EE' }], ['route_bike', 'رحلة دباب', { theme: 'desert', from: 'المخيم', to: 'الطعس', info: '١٢ كم', vehicle: '🏍️', route: '#FF7A1A' }]].forEach(([id, n, o]) => P(id, 'route', '🛣️', n, o));
    [['dist_plane', 'مسافة طيران', { mode: '✈️', value: '٢٬٤٠٠ كم', time: '٣ ساعات' }], ['dist_walk', 'مسافة مشي', { mode: '🚶', value: '٣ كم', time: '٤٠ دقيقة' }],
     ['dist_dark', 'مسافة داكنة', { bg: '#111111', color: '#FFFFFF', accent: '#FFD60A' }], ['dist_camel', 'مسافة بالجمل', { mode: '🐪', value: '٨ كم', time: 'ساعتين' }]].forEach(([id, n, o]) => P(id, 'distance', '📏', n, o));
    [['coords_gold', 'إحداثيات ذهبية', { color: '#F2B33D', label: 'العُلا' }], ['coords_red', 'إحداثيات حمراء', { color: '#FF3B30', lat: '19.2104° N', lng: '45.9341° E', label: 'الربع الخالي' }]].forEach(([id, n, o]) => P(id, 'coords', '🛰️', n, o));
    [['compass_gold', 'بوصلة ذهبية', { color: '#F2B33D', needle: '#FF3B30', heading: 45, label: 'شمال شرق' }]].forEach(([id, n, o]) => P(id, 'compass', '🧭', n, o));
    [['title_block', 'اسم المكان كتلة', { style: 'block', name: 'حائل', country: 'السعودية', accent: '#FFD60A', font: 'Lalezar' }], ['title_line', 'اسم المكان بخطوط', { style: 'line', name: 'صلالة', country: 'سلطنة عُمان', accent: '#34D399' }],
     ['title_serif', 'اسم المكان كلاسيكي', { style: 'serif', name: 'البتراء', country: 'الأردن', accent: '#E0915A', font: 'Reem Kufi' }], ['title_kw', 'اسم مكان كويتي', { name: 'الجهراء', country: 'دولة الكويت', accent: '#22D3EE' }],
     ['title_snow', 'اسم مكان بارد', { name: 'تبوك', country: 'جبل اللوز', accent: '#93C5FD', color: '#FFFFFF' }]].forEach(([id, n, o]) => P(id, 'placetitle', '🎞️', n, o));
    [['tag_white', 'ستيكر لوكيشن أبيض', { bg: '#FFFFFF', color: '#111111' }], ['tag_black', 'ستيكر لوكيشن أسود', { bg: '#111111', color: '#FFFFFF' }], ['tag_yellow', 'ستيكر لوكيشن أصفر', { bg: '#FFD60A', color: '#111111' }]].forEach(([id, n, o]) => P(id, 'loctag', '🏷️', n, o));
    [['weather_night', 'طقس ليلي', { bg1: '#141E30', bg2: '#243B55', icon: '🌙', temp: '١٨°', cond: 'صافي', city: 'النفود' }], ['weather_rain', 'طقس ممطر', { bg1: '#4B6CB7', bg2: '#182848', icon: '🌧️', temp: '٢١°', cond: 'أمطار', city: 'أبها' }],
     ['weather_dust', 'غبار', { bg1: '#C79A5B', bg2: '#8B6A3E', icon: '🌪️', temp: '٤٢°', cond: 'غبار', city: 'الكويت' }], ['weather_snow', 'ثلج', { bg1: '#83A4D4', bg2: '#B6FBFF', icon: '❄️', temp: '-٢°', cond: 'ثلج', city: 'جبل اللوز' }]].forEach(([id, n, o]) => P(id, 'weather', '⛅', n, o));
    [['info_dark', 'معلومات المكان داكن', { bg: '#111111', color: '#FFFFFF', accent: '#FFD60A' }], ['info_beach', 'معلومات شاطئ', { title: 'شاطئ العقير', items: '📍|الموقع|الأحساء\n🏖️|النوع|شاطئ رملي\n🚻|خدمات|متوفرة\n🌅|أحلى وقت|الغروب', accent: '#22D3EE' }],
     ['info_hike', 'معلومات هايكنق', { title: 'درب الجبل', items: '🥾|الطول|٧ كم\n⏱️|المدة|٤ ساعات\n📈|الصعوبة|متوسط\n💧|الماي|خذ ٣ لتر', accent: '#34D399' }]].forEach(([id, n, o]) => P(id, 'placeinfo', '🧾', n, o));
    [['review_hotel', 'تقييم فندق', { name: 'منتجع الصحراء', type: 'فندق ٥ نجوم', rating: 4.9, count: '(٨٧٠)' }], ['review_dark', 'تقييم داكن', { bg: '#202124' }]].forEach(([id, n, o]) => P(id, 'review', '⭐', n, o));
    [['stamp_rect', 'ختم مستطيل', { shape: 'rect', place: 'العُلا', color: '#1D4ED8' }], ['stamp_oval', 'ختم بيضاوي', { shape: 'oval', place: 'صلالة', color: '#15803D' }]].forEach(([id, n, o]) => P(id, 'stamp', '🛂', n, o));
    [['flag_kw', 'علم الكويت', { flag: '🇰🇼', name: 'الكويت' }], ['flag_om', 'علم عُمان', { flag: '🇴🇲', name: 'عُمان' }], ['flag_ae', 'علم الإمارات', { flag: '🇦🇪', name: 'الإمارات' }]].forEach(([id, n, o]) => P(id, 'flag', '🏳️', n, o));
    [['sign_blue', 'لوحة طريق زرقاء', { bg: '#1D4ED8', items: 'الكويت|٥٠ كم|↑\nالجهراء|١٥ كم|→' }], ['sign_brown', 'لوحة سياحية بنية', { bg: '#7C4A1E', items: 'موقع أثري|٥ كم|←\nمخيم|٢ كم|↑' }]].forEach(([id, n, o]) => P(id, 'roadsign', '🪧', n, o));
    P('hours_closed', 'hours', '🕘', 'مسكّر الحين', { state: 'مسكّر', detail: 'يفتح ٤:٠٠ م', open: false });
    // أوف رود
    [['rig_fj', 'إف جي بشروحات', { body: '#D4A017', labels: 'ونش\nسنوركل\nرف سقف\nرفع ٣ إنش\nكفرات ٣٣' }], ['rig_white', 'لاندكروزر أبيض', { body: '#F5F5F5', labels: 'ونش\nرف سقف\nكفرات A/T\nمصد حديد' }],
     ['rig_black', 'سيارة سوداء', { body: '#2B2B2B', labels: 'سنوركل\nرف سقف\nكشاف LED' }], ['rig_tent', 'سيارة بخيمة سقف', { rack: 'tent', body: '#5B6B4A', labels: 'خيمة سقف\nونش\nسنوركل\nكفرات M/T' }],
     ['rig_drive', 'سيارة تدخل وتشرح', { drive: true, body: '#B04A2E' }], ['rig_stock', 'سيارة وكالة', { lift: 0, tire: 1, rack: 'none', snorkel: false, winch: false, labels: 'وكالة بدون تعديل', body: '#C8CCD4' }],
     ['rig_red', 'جيب أحمر', { body: '#C0392B', labels: 'ونش\nرفع ٤ إنش\nكفرات ٣٥' , lift: 4, tire: 1.3 }], ['rig_sand', 'سيارة رملي', { body: '#D8C3A0', labels: 'رف سقف\nكفرات A/T' }]].forEach(([id, n, o]) => P(id, 'rig', '🚙', n, o));
    [['psi_rock', 'ضغط للصخر', { to: 20, title: 'للصخور نزّل لـ ٢٠' }], ['psi_up', 'نفخ بعد الطلعة', { from: 15, to: 35, title: 'رجّع الهوا قبل الخط' }], ['psi_bar', 'ضغط بالبار', { from: 2.4, to: 1.1, unit: 'bar', title: 'ضغط الرمل' }], ['psi_mud', 'ضغط للطين', { to: 22, title: 'للطين ٢٢ PSI' }]].forEach(([id, n, o]) => P(id, 'tirepsi', '🛞', n, o));
    [['incline_safe', 'ميلان آمن', { pitch: 18, roll: 8 }], ['incline_danger', 'ميلان خطر', { pitch: 38, roll: 34 }], ['incline_side', 'ميلان جانبي', { pitch: 5, roll: 28 }]].forEach(([id, n, o]) => P(id, 'incline', '📐', n, o));
    [['diff_all', 'كل القفول', { front: true, center: true, rear: true }], ['diff_rear', 'قفل خلفي فقط', { front: false, center: false, rear: true }], ['diff_center', 'قفل الوسط', { front: false, center: true, rear: false }]].forEach(([id, n, o]) => P(id, 'difflock', '🔒', n, o));
    [['4h', 'وضع 4H', { mode: '4H', desc: 'للطرق الترابية والرمل الصلب', accent: '#22D3EE' }], ['2h', 'وضع 2H', { mode: '2H', desc: 'للخط والأسفلت', accent: '#A3E635' }]].forEach(([id, n, o]) => P(id, 'fourwd', '⚙️', n, o));
    [['angles_stock', 'زوايا الوكالة', { approach: 30, breakover: 21, departure: 25, clearance: '٢١ سم' }], ['angles_built', 'زوايا بعد التعديل', { approach: 42, breakover: 28, departure: 36, clearance: '٣٠ سم', color: '#34D399' }]].forEach(([id, n, o]) => P(id, 'angles', '📏', n, o));
    [['wading_low', 'خوض خفيف', { depth: 0.35, label: 'عمق ٣٥ سم — آمن', snorkel: false }], ['wading_max', 'خوض أقصى', { depth: 0.85, label: 'وصلنا الحد!', water: '#5D4037' }]].forEach(([id, n, o]) => P(id, 'wading', '🌊', n, o));
    [['recovery_basic', 'عدة أساسية', { title: 'أقل شي لازم معك', items: '🪢:حبل سحب\n🛞:كمبروسر\n🧯:طفاية\n🪛:عدة' }], ['recovery_sand', 'عدة الرمل', { title: 'عدة الرمل', items: '🟧:ماكس تراكس\n⛏️:مجرفة\n🛞:مقياس ضغط\n🪢:حبل كاينتك', accent: '#FFD60A' }]].forEach(([id, n, o]) => P(id, 'recovery', '🪢', n, o));
    [['terrain_rock', 'تضاريس صخرية', { active: 'rock', tip: 'سرعة بطيئة وراقب الكفرات', accent: '#9E9E9E' }], ['terrain_mud', 'تضاريس طينية', { active: 'mud', tip: 'زخم ثابت ولا توقف بالنص', accent: '#8D6E63' }], ['terrain_snow', 'تضاريس ثلجية', { active: 'snow', tip: 'سلاسل وتسارع هادي', accent: '#93C5FD' }]].forEach(([id, n, o]) => P(id, 'terrain', '🏜️', n, o));
    [['diff_easy', 'طريق سهل', { level: 1, label: 'سهل — مناسب للمبتدئين', name: 'درب العائلة' }], ['diff_mid', 'طريق متوسط', { level: 3, label: 'متوسط', name: 'طريق الوادي' }], ['diff_extreme', 'طريق قاسي', { level: 5, label: 'خطر — للمحترفين فقط', name: 'الطلعة السوداء' }]].forEach(([id, n, o]) => P(id, 'difficulty', '📶', n, o));
    [['build_light', 'قائمة تعديلات فاتحة', { bg: '#FFFFFF', color: '#111111', accent: '#C0392B' }]].forEach(([id, n, o]) => P(id, 'buildsheet', '🧰', n, o));
    [['track_dark', 'مسار GPS داكن', { bg: '#1D2433', contour: '#4B5B7A', line: '#FFD60A', name: 'رحلة ليلية' }], ['track_green', 'مسار جبلي', { bg: '#E3EDD9', contour: '#7FA36B', line: '#C0392B', name: 'جبال الحجر', stats: '٤٠ كم • ١٬٨٠٠ م صعود' }]].forEach(([id, n, o]) => P(id, 'track', '🧭', n, o));
    P('fuel_low', 'fuel', '⛽', 'وقود منخفض', { level: 15, range: '٦٠ كم', label: 'دوّر محطة!' });
    P('trip_dark', 'tripstats', '📊', 'إحصائيات رحلة ٢', { items: '🌄|٣ أيام|المدة\n🏕️|٢ مخيم|التخييم\n🚙|٤ سيارات|القافلة\n📸|٤٠٠|صورة', accent: '#34D399' });
    P('camp_desert', 'camp', '⛺', 'تخييم صحراوي', { title: 'كشتة البر', items: '⛺:خيمة\n🔥:حطب\n☕:دلة\n🍖:شوّاية\n💡:إضاءة\n🧭:بوصلة', accent: '#FFD60A', bg: '#2A1D0F' });
    P('lift_big', 'lift', '⬆️', 'رفع كبير', { lift: 5, tire: 1.35, after: 'بعد رفع ٥ إنش' });
    P('sand_dune', 'softsand', '⚠️', 'منحدر رملي', { text: 'طعس قوي', sub: 'خلك على 4L', icon: '🏜️' });
    P('sand_water', 'softsand', '⚠️', 'تحذير ماي', { text: 'سيل', sub: 'لا تقطع الوادي وهو ماشي', icon: '🌊', bg: '#38BDF8' });
    P('tire_mt', 'tiresize', '🛞', 'مقاس كفر ٣٥', { size: '315/70R17', w: 'العرض ٣١٥ مم', d: 'جنط ١٧ — كفر ٣٥ إنش' });
    // شعاري
    P('watermark', 'logo', '💧', 'علامة مائية بالزاوية', { size: 180, opacity: 0.7, shadow: false }, { x: 0.86, y: 0.06, dur: 600, sfx: 'none' });
    P('logo_sticker', 'logo', '🏷️', 'شعار ستيكر', { outline: true, loop: 'wiggle', size: 360 }, { y: 0.25 });
    P('logo_circle', 'logo', '⚪', 'شعار بدائرة', { plate: 'circle', size: 240, loop: 'float' }, { y: 0.15 });
    P('logo_shine', 'logo', '✨', 'شعار يلمع', { loop: 'shine', size: 420 }, { y: 0.3 });
    P('logo_spin', 'logo', '🔄', 'شعار يلف', { loop: 'spin', size: 260 }, { y: 0.3 });
    P('logo_end', 'logo', '🎬', 'شعار كبير للنهاية', { size: 600, label: '@handle', loop: 'pulse' }, { y: 0.4, sfx: 'impact' });
    P('photo_card', 'logo', '🖼️', 'صورة ببطاقة', { plate: 'rounded', size: 560, radius: 30, loop: 'float' }, { y: 0.3 });
    P('photo_polaroid', 'logo', '📸', 'صورة بولارويد', { plate: 'rounded', plateColor: '#FFFFFF', size: 520, label: 'ذكرى', labelColor: '#111111' }, { y: 0.3, rot: -4 });

    G.CATS = (G.CATS || []).concat([LOC, OFF, MINE].filter(c => !(G.CATS || []).includes(c)));
  }
  if (typeof module === 'object' && module.exports) module.exports = add;
  else self.MontajiGFX.extend(add);
})();
