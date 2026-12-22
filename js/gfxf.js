/* لقطة — الدفعة ١٠: ١٠٠ زيادة لـ «أوف رود وأوفرلاند» و«شعاري وصوري» و«سيارتي» */
(function () {
  function add(G) {
    const K = G.K7, { box, drop, nod, at, disc, ring, lin, seg, poly, ico, over, mix, wid, lumi, TAU, T2 } = K, { clamp, E, hexA, rr, rnd } = G.H, { fam, rows, AR, pad, sm, corners, pill, glass } = G.K10, PI = Math.PI, W = 1080, H = 1920;
    const ease = (k, a, d) => E.inOut(clamp((k.lt - a) / d, 0, 1)), bk = (k, a, d) => clamp(E.back(clamp((k.lt - a) / d, 0, 1)), 0, 1.15), grow = (k, a, d) => E.out(clamp((k.lt - (a || 0)) / (d || 1), 0, 1));
    const IMG = p => { const i = G.IMG && G.IMG[p.pic]; return i && i.width ? i : null; };
    const pic = (c, p, x, y, w, h, fx) => { const i = IMG(p); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); if (i) { const s = Math.max(w / i.width, h / i.height) * (fx || 1); c.drawImage(i, x + w / 2 - i.width * s / 2, y + h / 2 - i.height * s / 2, i.width * s, i.height * s); } else { c.fillStyle = lin(c, x, y, x + w, y + h, mix(p.c2, '#000', .1), mix(p.c3 || p.c2, '#000', .45)); c.fillRect(x, y, w, h); c.fillStyle = hexA('#000', .22); c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + w * .35, y + h * .55); c.lineTo(x + w * .55, y + h * .75); c.lineTo(x + w * .75, y + h * .45); c.lineTo(x + w, y + h * .8); c.lineTo(x + w, y + h); c.fill(); disc(c, x + w * .72, y + h * .28, Math.min(w, h) * .08, hexA('#FFF', .7)); ico(c, 'image', x + w / 2, y + h / 2, Math.min(w, h) * .2, hexA('#FFF', .55), 2); } c.restore(); };
    const PF = [T2.pic('pic', 'الصورة')];

    // ================================================================ أوف رود وأوفرلاند
    const OR = 'أوف رود وأوفرلاند', OPAL = [['#FFFFFF', '#E99320', '#1B1A17'], ['#F6E9CF', '#C1502E', '#2A1A0C'], ['#FFFFFF', '#B9F227', '#0F1A0A'], ['#FFFFFF', '#1FA3A8', '#0B2B2E'], ['#111111', '#F2C200', '#FFFFFF']];
    const ORE = [
      ['هوا الكفرات', 'Tyre pressure', [['ساعة', 'Gauge'], ['أربع كفرات', 'Four tyres'], ['تنزيل هوا', 'Airing down'], ['رقمي', 'Digital'], ['بطاقة', 'Card']], { t: { n: ['الضغط', [18, 16, 15, 20, 14]], t1: ['النص', ['ضغط الرمل', 'PSI', 'نزّلنا الهوا', 'PSI', 'للطعوس']] } }, (c, p, k, m, T, U) => {
        const v = (+p.n || 0), from = m === 2 ? 35 : 0, cur = from + (v - from) * grow(k, .2, 1.8);
        if (m === 1) { [[-170, -230], [170, -230], [-170, 230], [170, 230]].forEach(([x, y], i) => { const vv = Math.round(cur + (i % 2 ? -1 : 0)); box(c, x - 50, y - 90, 100, 180, '#1A1A1A', 30); c.strokeStyle = '#555'; c.lineWidth = 4; for (let j = -70; j <= 70; j += 20) seg(c, x - 46, y + j, x + 46, y + j, '#333', 6); U.n(String(vv), x + (x > 0 ? 130 : -130), y, 70, p.c2, { sh: 1 }); }); c.strokeStyle = hexA(p.c1, .5); c.lineWidth = 8; rr(c, -120, -330, 240, 660, 100); c.stroke(); U.t(p.t1, 0, 0, 44, p.c1, { sh: 1 }); return; }
        if (m === 3) { box(c, -320, -140, 640, 280, '#0B0F0E', 30); U.n(cur.toFixed(1), 60, 0, 170, p.c2, { font: 'Handjet', glow: p.c2 }); U.t(p.t1, -220, 50, 44, hexA(p.c2, .8)); return; }
        if (m === 4) { glass(c, -330, -230, 660, 460, 40, .6); ico(c, 'gauge', 0, -120, 90, p.c2, 2.4); U.n(Math.round(cur) + ' PSI', 0, 20, 110, p.c1); U.t(p.t1, 0, 130, 46, p.c2); return; }
        const a0 = PI * .75, sp = PI * 1.5, f = clamp(cur / 50, 0, 1); disc(c, 0, 0, 240, '#151515'); ring(c, 0, 0, 240, '#9AA3A8', 16); for (let i = 0; i <= 50; i += 5) { const a = a0 + sp * i / 50; seg(c, Math.cos(a) * 205, Math.sin(a) * 205, Math.cos(a) * (i % 10 ? 190 : 175), Math.sin(a) * (i % 10 ? 190 : 175), '#FFF', i % 10 ? 3 : 6); if (i % 10 === 0) U.n(String(i), Math.cos(a) * 145, Math.sin(a) * 145, 34, '#FFF'); }
        ring(c, 0, 0, 205, hexA(p.c2, .8), 10, a0 + sp * 12 / 50, a0 + sp * 20 / 50); const a = a0 + sp * f; seg(c, 0, 0, Math.cos(a) * 180, Math.sin(a) * 180, '#FF3B30', 8); disc(c, 0, 0, 20, '#FF3B30');
        U.n(Math.round(cur) + ' PSI', 0, 120, 50, '#FFF'); U.t(p.t1, 0, 310, 54, p.c1, { sh: 1 });
      }],
      ['ميلان السيارة', 'Inclinometer', [['جانبي وأمامي', 'Pitch & roll'], ['أفق', 'Horizon'], ['فقاعة', 'Bubble level'], ['رقمي', 'Digital'], ['تحذير ميلان', 'Tilt warning']], { t: { n: ['الزاوية', [18, 24, 12, 30, 35]] } }, (c, p, k, m, T, U) => {
        const v = (+p.n || 0) * grow(k, .2, 1.4) + Math.sin(T * 2) * 1.5, r = v * PI / 180, warn = Math.abs(v) > 28;
        if (m === 1) { c.save(); c.beginPath(); c.arc(0, 0, 230, 0, TAU); c.clip(); c.rotate(r); box(c, -400, -400, 800, 400, '#3A7BD5', 0); box(c, -400, 0, 800, 400, '#8A5A2B', 0); seg(c, -400, 0, 400, 0, '#FFF', 4); c.restore(); ring(c, 0, 0, 230, p.c1, 10); seg(c, -120, 0, -40, 0, p.c2, 10); seg(c, 40, 0, 120, 0, p.c2, 10); U.n(Math.round(v) + '°', 0, 300, 70, p.c1, { sh: 1 }); return; }
        if (m === 2) { box(c, -360, -70, 720, 140, '#1A1A1A', 70); c.save(); c.beginPath(); rr(c, -340, -50, 680, 100, 50); c.clip(); c.fillStyle = 'rgba(160,230,90,.5)'; c.fillRect(-340, -50, 680, 100); disc(c, clamp(v * 9, -280, 280), 0, 40, 'rgba(255,255,255,.75)'); c.restore(); seg(c, -60, -50, -60, 50, '#111', 4); seg(c, 60, -50, 60, 50, '#111', 4); U.n(Math.round(v) + '°', 0, 140, 70, p.c1, { sh: 1 }); return; }
        if (m === 3) { box(c, -360, -160, 720, 320, '#0B0F0E', 30); U.t('ميلان', 180, -90, 36, hexA(p.c2, .8)); U.t('انحدار', -180, -90, 36, hexA(p.c2, .8)); U.n(Math.round(v) + '°', 180, 30, 110, p.c2, { font: 'Handjet', glow: p.c2 }); U.n(Math.round(v * .6) + '°', -180, 30, 110, p.c2, { font: 'Handjet', glow: p.c2 }); return; }
        [[-200, r, 'front', 'ميلان جانبي'], [200, r * .6, 'side', 'صعود']].forEach(([x, rr0, vw, lb], i) => { if (m === 0 || m === 4) { disc(c, x, 0, 170, 'rgba(0,0,0,.55)'); ring(c, x, 0, 170, warn && m === 4 ? (Math.sin(T * 10) > 0 ? '#FF3B30' : p.c1) : p.c1, 6); at(c, x, 20, rr0, null, () => G.KIT.car(c, vw, 0, 0, vw === 'side' ? 240 : 170, { plain: 1 })); seg(c, x - 150, 90, x + 150, 90, hexA(p.c1, .3), 3); U.n(Math.round(v * (i ? .6 : 1)) + '°', x, 220, 60, p.c1, { sh: 1 }); U.t(lb, x, 280, 34, p.c2, { sh: 1 }); } });
        if (m === 4 && warn) { U.t('انتبه ميلان عالي', 0, -250, 56, '#FF3B30', { sh: 1 }); }
      }],
      ['ناقل الحركة', '4WD selector', [['أزرار', 'Buttons'], ['قير', 'Lever'], ['رقمي', 'Digital'], ['دائري', 'Dial'], ['مع شرح', 'Explained']], { t: { t1: ['الوضع', ['4L', '4H', '4L', '4H', '4L']] } }, (c, p, k, m, T, U) => {
        const L = ['2H', '4H', '4L'], tgt = Math.max(0, L.indexOf(String(p.t1).toUpperCase())), cur = k.lt < .9 ? 0 : k.lt < 1.5 ? Math.min(1, tgt) : tgt, q = bk(k, 0, .45);
        at(c, 0, 0, 0, q, () => {
          if (m === 1) { box(c, -200, -320, 400, 640, '#1A1A1A', 40); seg(c, 0, -240, 0, 240, '#333', 30); L.forEach((s, i) => U.n(s, -110, -200 + i * 200, 60, i === cur ? p.c2 : '#777')); const y = -200 + 200 * (cur + (k.lt > .9 && k.lt < 1.1 ? 0 : 0)); at(c, 0, y, 0, null, () => { disc(c, 0, 0, 60, '#2A2A2A'); ring(c, 0, 0, 60, '#555', 6); disc(c, 0, 0, 24, p.c2); }); return; }
          if (m === 2) { box(c, -330, -140, 660, 280, '#0B0F0E', 30); U.n(L[cur], 60, 0, 170, p.c2, { font: 'Handjet', glow: p.c2 }); ico(c, 'settings', -200, 0, 90, hexA(p.c2, .8), 2.4); return; }
          if (m === 3) { disc(c, 0, 0, 220, '#1A1A1A'); ring(c, 0, 0, 220, '#666', 10); L.forEach((s, i) => { const a = -PI / 2 + (i - 1) * .9; U.n(s, Math.cos(a) * 160, Math.sin(a) * 160, 48, i === cur ? p.c2 : '#888'); }); const a = -PI / 2 + (cur - 1) * .9; at(c, 0, 0, a + PI / 2, null, () => { box(c, -18, -110, 36, 130, '#DDD', 18); disc(c, 0, 0, 50, '#333'); }); return; }
          L.forEach((s, i) => { const x = (1 - i) * 230, on_ = i === cur; box(c, x - 100, -90, 200, 180, on_ ? p.c2 : '#1A1A1A', 30); ring(c, x, -50, 0, '#000', 1); U.n(s, x, 0, 80, on_ ? over(p.c2) : '#888'); if (on_) { c.shadowColor = p.c2; c.shadowBlur = 40; box(c, x - 100, -90, 200, 180, 'rgba(0,0,0,0)', 30); nod(c); } });
          if (m === 4) U.t(['دفع ثنائي للطرق العادية', 'دفع رباعي سريع للرمل', 'دفع رباعي قوي للطعوس والصخور'][cur], 0, 180, 46, p.c1, { sh: 1, max: 900 }); });
      }],
      ['قفل الدفرنس', 'Diff lock', [['أيقونة', 'Icon'], ['أمامي وخلفي', 'Front & rear'], ['مفتاح', 'Switch'], ['لمبة', 'Dash lamp'], ['رسم', 'Diagram']], { t: { t1: ['النص', ['قفلنا الدفرنس', 'الخلفي مقفول', 'قفل الدفرنس', 'DIFF LOCK', 'الدفرنس']] } }, (c, p, k, m, T, U) => {
        const on_ = k.lt > .8, col = on_ ? '#FFB000' : '#555', blink = on_ && k.lt < 1.6 ? (Math.sin(T * 14) > 0) : on_;
        const diff = (x, y, s, cl) => { ring(c, x, y, s * .35, cl, s * .08); seg(c, x - s, y, x - s * .35, y, cl, s * .1); seg(c, x + s * .35, y, x + s, y, cl, s * .1); box(c, x - s - s * .1, y - s * .35, s * .16, s * .7, cl, 6); box(c, x + s - s * .06, y - s * .35, s * .16, s * .7, cl, 6); if (on_) { c.strokeStyle = cl; c.lineWidth = s * .06; c.beginPath(); c.arc(x, y, s * .15, PI, TAU); c.stroke(); } };
        if (m === 2) { box(c, -110, -200, 220, 400, '#1A1A1A', 30); box(c, -80, on_ ? -170 : 10, 160, 160, on_ ? p.c2 : '#3A3A3A', 20); U.n(on_ ? 'ON' : 'OFF', 0, on_ ? -90 : 90, 50, on_ ? over(p.c2) : '#AAA'); U.t(p.t1, 0, 290, 54, p.c1, { sh: 1 }); return; }
        if (m === 3) { disc(c, 0, 0, 160, '#0B0B0B'); if (blink) { c.shadowColor = '#FFB000'; c.shadowBlur = 60; } diff(0, 0, 110, blink ? '#FFB000' : '#3A3A3A'); nod(c); U.t(p.t1, 0, 250, 54, p.c1, { sh: 1 }); return; }
        if (m === 1) { [[-200, 'أمامي', k.lt > 1.4], [200, 'خلفي', on_]].forEach(([x, lb, o]) => { diff(x, 0, 110, o ? '#FFB000' : '#555'); U.t(lb, x, 140, 44, p.c1, { sh: 1 }); }); U.t(p.t1, 0, -200, 56, p.c1, { sh: 1 }); return; }
        if (m === 4) { box(c, -400, -12, 800, 24, '#777', 12); [-1, 1].forEach(s => { box(c, s * 400 - 40, -140, 80, 280, '#222', 20); }); diff(0, 0, 130, col); U.t(p.t1, 0, 230, 54, p.c1, { sh: 1 }); return; }
        disc(c, 0, -40, 170, on_ ? hexA('#FFB000', .2) : 'rgba(0,0,0,.4)'); diff(0, -40, 120, blink ? '#FFB000' : col); U.t(p.t1, 0, 200, 60, p.c1, { sh: 1 });
      }],
      ['نوع الطريق', 'Terrain mode', [['قرص', 'Dial'], ['أيقونات', 'Icons'], ['شريط', 'Strip'], ['شاشة', 'Screen'], ['بطاقة', 'Card']], { t: { t1: ['الوضع', ['رمل', 'طين', 'صخر', 'رمل', 'ثلج']] } }, (c, p, k, m, T, U) => {
        const L = [['رمل', 'sun'], ['طين', 'droplets'], ['صخر', 'mountain'], ['ثلج', 'snowflake'], ['عادي', 'car']], tgt = Math.max(0, L.findIndex(x => x[0] === p.t1)), spin = k.lt < 1.2 ? Math.floor(k.lt * 6) % 5 : tgt, cur = spin, q = bk(k, 0, .45);
        at(c, 0, 0, 0, q, () => {
          if (m === 0) { disc(c, 0, 0, 240, '#1A1A1A'); ring(c, 0, 0, 240, '#777', 10); L.forEach(([s, ic], i) => { const a = -PI / 2 + (i - 2) * .55; ico(c, ic, Math.cos(a) * 180, Math.sin(a) * 180, 54, i === cur ? p.c2 : '#888', 2.4); }); const a = -PI / 2 + (cur - 2) * .55; at(c, 0, 0, a + PI / 2, null, () => { disc(c, 0, 0, 110, '#2A2A2A'); box(c, -10, -100, 20, 50, p.c2, 6); }); U.t(L[cur][0], 0, 320, 64, p.c1, { sh: 1 }); }
          else if (m === 1 || m === 4) { if (m === 4) glass(c, -470, -200, 940, 400, 40, .6); L.forEach(([s, ic], i) => { const x = (2 - i) * 180, on_ = i === cur; at(c, x, -20, 0, on_ ? 1.15 : .9, () => { disc(c, 0, 0, 70, on_ ? p.c2 : 'rgba(0,0,0,.45)'); ico(c, ic, 0, 0, 64, on_ ? over(p.c2) : '#AAA', 2.4); }); U.t(s, x, 100, 36, on_ ? p.c2 : hexA(p.c1, .6), { sh: m === 1 }); }); }
          else if (m === 2) { box(c, -500, -60, 1000, 120, 'rgba(0,0,0,.6)', 60); L.forEach(([s, ic], i) => { const x = (2 - i) * 190, on_ = i === cur; if (on_) box(c, x - 90, -50, 180, 100, p.c2, 50); U.t(s, x, 0, 44, on_ ? over(p.c2) : '#AAA'); }); }
          else { box(c, -380, -260, 760, 520, '#0B0F0E', 30); ico(c, L[cur][1], 0, -80, 160, p.c2, 2); U.t(L[cur][0], 0, 100, 90, p.c2, { glow: p.c2 }); U.n('TERRAIN', 0, -220, 34, hexA(p.c2, .6)); } });
      }],
      ['عدة السحب', 'Recovery kit', [['شبكة', 'Grid'], ['قائمة', 'List'], ['دائري', 'Ring'], ['أرقام', 'Numbered'], ['حقيبة', 'Bag']], { t: { t1: ['البنود', 'wrench|شوكل\nlink|حبل سحب\npackage|مجرفة\ngauge|ساعة هوا\nbox|بورد رمل\nzap|كيبل', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), n = R.length, icn = s => G.ICO[s] ? s : 'wrench';
        if (m === 4) { box(c, -330, -240, 660, 520, '#3A3A2A', 40); box(c, -120, -300, 240, 80, '#2A2A1A', 30); U.t('عدة السحب', 0, -170, 54, '#F2E6C9'); }
        R.forEach((r, i) => { const q = bk(k, .1 + i * .12, .4); let x, y;
          if (m === 0 || m === 4) { x = (1 - i % 3) * 200; y = (Math.floor(i / 3) - .5) * 220 + (m === 4 ? 40 : 0); } else if (m === 1 || m === 3) { x = 0; y = (i - (n - 1) / 2) * 120; } else { const a = -PI / 2 + i / n * TAU; x = Math.cos(a) * 280; y = Math.sin(a) * 280; }
          at(c, x, y, 0, q, () => { if (m === 1 || m === 3) { box(c, -360, -50, 720, 100, 'rgba(0,0,0,.5)', 20); if (m === 3) U.n(String(i + 1), 300, 0, 50, p.c2); else ico(c, icn(r[0]), 300, 0, 50, p.c2, 2.4); U.t(r[1] || r[0], 220, 0, 44, p.c1, { align: 'right', dir: 'rtl' }); return; } disc(c, 0, -20, 70, m === 4 ? '#F2E6C9' : p.c2); ico(c, icn(r[0]), 0, -20, 70, m === 4 ? '#3A3A2A' : over(p.c2), 2.4); U.t(r[1] || '', 0, 80, 36, m === 4 ? '#F2E6C9' : p.c1, { sh: m !== 4, max: 190 }); }); });
        if (m === 2) U.t('عدة السحب', 0, 0, 56, p.c1, { sh: 1 });
      }],
      ['ارتفاع الطعس', 'Dune height', [['طعس', 'Dune'], ['مسطرة', 'Ruler'], ['أرقام', 'Counter'], ['سيارة على الطعس', 'Car on dune'], ['مقارنة', 'Compare']], { t: { n: ['الارتفاع', [85, 120, 60, 95, 150]], t1: ['النص', ['ارتفاع الطعس', 'طعس الخيران', 'أعلى نقطة', 'طلعنا', 'أعلى طعس']] } }, (c, p, k, m, T, U) => {
        const v = Math.round((+p.n || 0) * grow(k, .2, 1.5)), g = grow(k, 0, 1);
        const dune = (s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(-500, 250); c.quadraticCurveTo(-150, 250 - 400 * s, 60, 250 - 420 * s); c.quadraticCurveTo(160, 250 - 300 * s, 500, 250); c.fill(); };
        if (m === 2) { U.n(v + ' m', 0, -40, 200, p.c1, { sh: 1 }); U.t(p.t1, 0, 110, 56, p.c2, { sh: 1 }); dune(.3, hexA('#E2A65A', .6)); return; }
        if (m === 4) { [['طعس', v, '#E2A65A'], ['برج', 40, '#9AA3A8'], ['نخلة', 20, '#4CAF50']].forEach(([s, h0, col], i) => { const x = (1 - i) * 280, h = h0 * 4 * g; box(c, x - 80, 250 - h, 160, h, col, 12); U.n(h0 + 'm', x, 220 - h, 50, p.c1, { sh: 1 }); U.t(s, x, 300, 42, p.c1, { sh: 1 }); }); return; }
        dune(g, '#E2A65A'); dune(g * .6, '#C98A3E');
        if (m === 3) { const t = clamp(k.lt / 2.5, 0, 1), x = -400 + 460 * t, y = 250 - 420 * g * Math.sin(t * PI / 2) - 40; at(c, x, y, -.35 * (1 - t), null, () => G.KIT.car(c, 'side', 0, 0, 220, { plain: 1 })); }
        seg(c, 60, 250 - 420 * g, 60, 250, '#FFF', 4, [12, 10]); if (m === 1) for (let i = 0; i <= 8; i++) seg(c, 60, 250 - i * 52 * g, 90, 250 - i * 52 * g, '#FFF', 3);
        U.n(v + ' m', 200, 250 - 420 * g, 70, p.c1, { sh: 1 }); U.t(p.t1, 0, 340, 54, p.c1, { sh: 1 });
      }],
      ['قناة اللاسلكي', 'CB radio', [['جهاز', 'Handset'], ['شاشة', 'Display'], ['موجات', 'Waves'], ['القافلة', 'Convoy call'], ['بطاقة', 'Card']], { t: { t1: ['القناة', ['16', '9', '19', '16', '22']], t2: ['النص', ['قناة القافلة', 'طوارئ', 'القافلة', 'الكل يسمعني؟', 'كلنا على ٢٢']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45);
        at(c, 0, 0, 0, q, () => {
          if (m === 0) { box(c, -150, -280, 300, 520, '#1A1A1A', 50); box(c, -16, -380, 32, 120, '#333', 10); box(c, -110, -230, 220, 130, '#7FBF4A', 14); U.n('CH ' + p.t1, 0, -165, 64, '#1C2A12', { font: 'Handjet' }); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) disc(c, (j - 1) * 70, -20 + i * 60, 22, '#333'); if (Math.sin(T * 4) > 0) disc(c, 100, -260, 12, '#FF3B30'); U.t(p.t2, 0, 330, 54, p.c1, { sh: 1 }); }
          else if (m === 1) { box(c, -360, -150, 720, 300, '#0B0F0E', 30); U.n('CH', -180, -40, 60, hexA(p.c2, .7), { font: 'Handjet' }); U.n(pad(+p.t1 || 0), 60, 0, 190, p.c2, { font: 'Handjet', glow: p.c2 }); for (let i = 0; i < 6; i++) box(c, -300 + i * 30, 60 - i * 10, 20, 30 + i * 10, i < 2 + Math.floor((Math.sin(T * 3) + 1) * 2) ? p.c2 : '#222', 3); }
          else if (m === 2) { ico(c, 'radio', 0, -40, 140, p.c2, 2.4); for (let i = 0; i < 3; i++) { const f = (T * .8 + i / 3) % 1; [-1, 1].forEach(s => { c.strokeStyle = hexA(p.c2, 1 - f); c.lineWidth = 8; c.beginPath(); c.arc(0, -40, 100 + f * 160, s > 0 ? -.6 : PI - .6, s > 0 ? .6 : PI + .6); c.stroke(); }); } U.n('CH ' + p.t1, 0, 150, 80, p.c1, { sh: 1 }); U.t(p.t2, 0, 240, 48, p.c2, { sh: 1 }); }
          else if (m === 3) { [0, 1, 2, 3].forEach(i => { const x = (1.5 - i) * 230; at(c, x, 0, 0, .9, () => G.KIT.car(c, 'side', 0, 0, 200, { plain: 1 })); if (Math.sin(T * 3 - i) > .3) ring(c, x, -110, 30, p.c2, 4); }); box(c, -340, -300, 680, 110, 'rgba(0,0,0,.6)', 55); U.t(p.t2, 0, -245, 48, p.c1); U.n('CH ' + p.t1, 0, 170, 70, p.c2, { sh: 1 }); }
          else { glass(c, -330, -200, 660, 400, 40, .6); ico(c, 'radio', -190, -40, 110, p.c2, 2.4); U.n(p.t1, 120, -60, 150, p.c1); U.t(p.t2, 0, 130, 46, p.c2); } });
      }],
      ['مسافة البنزين', 'Fuel range', [['ساعة', 'Gauge'], ['خزان', 'Tank'], ['كم باقي', 'Km left'], ['جراكن', 'Jerry cans'], ['تحذير', 'Low fuel']], { t: { n: ['النسبة', [62, 45, 70, 80, 12]], t1: ['النص', ['باقي ٤٢٠ كم', 'الخزان', 'كم باقي', 'احتياط ٤٠ لتر', 'البنزين قليل']] } }, (c, p, k, m, T, U) => {
        const f = clamp((+p.n || 0) / 100, 0, 1) * grow(k, .2, 1.4), low = f < .2;
        if (m === 0) { ring(c, 0, 40, 220, hexA(p.c1, .15), 26, PI * 1.15, PI * 1.85); ring(c, 0, 40, 220, low ? '#FF3B30' : p.c2, 26, PI * 1.15, PI * (1.15 + .7 * f)); U.t('E', -200, -20, 44, p.c1, { font: 'Rubik' }); U.t('F', 200, -20, 44, p.c1, { font: 'Rubik' }); const a = PI * (1.15 + .7 * f); seg(c, 0, 40, Math.cos(a) * 180, 40 + Math.sin(a) * 180, '#FF3B30', 8); disc(c, 0, 40, 18, '#FFF'); ico(c, 'fuel', 0, -40, 60, p.c1, 2.4); U.t(p.t1, 0, 160, 54, p.c1, { sh: 1 }); }
        else if (m === 1 || m === 4) { const bl = low && Math.sin(T * 8) > 0; box(c, -150, -250, 300, 460, 'rgba(0,0,0,.45)', 40); c.strokeStyle = bl ? '#FF3B30' : p.c1; c.lineWidth = 10; rr(c, -150, -250, 300, 460, 40); c.stroke(); c.save(); c.beginPath(); rr(c, -140, -240, 280, 440, 32); c.clip(); const lv = 200 - 440 * f; c.fillStyle = low ? '#FF3B30' : p.c2; c.beginPath(); c.moveTo(-140, 200); for (let x = -140; x <= 140; x += 10) c.lineTo(x, lv + Math.sin(x * .05 + T * 4) * 8); c.lineTo(140, 200); c.fill(); c.restore(); U.n(Math.round(f * 100) + '%', 0, -20, 80, '#FFF', { sh: 1 }); U.t(p.t1, 0, 300, 56, bl ? '#FF3B30' : p.c1, { sh: 1 }); }
        else if (m === 2) { ico(c, 'fuel', 0, -200, 100, p.c2, 2.4); U.n(Math.round(680 * f) + ' km', 0, -20, 150, p.c1, { sh: 1 }); box(c, -360, 110, 720, 24, hexA(p.c1, .2), 12); box(c, -360, 110, 720 * f, 24, p.c2, 12); U.t(p.t1, 0, 200, 48, p.c2, { sh: 1 }); }
        else { [0, 1, 2].forEach(i => { const x = (1 - i) * 220, full = i < Math.ceil(f * 3), q = bk(k, i * .15, .4); at(c, x, 0, 0, q, () => { box(c, -80, -130, 160, 260, full ? p.c2 : 'rgba(0,0,0,.45)', 16); box(c, -50, -170, 60, 50, full ? p.c2 : '#555', 10); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 8; c.beginPath(); c.moveTo(-60, -100); c.lineTo(60, 100); c.moveTo(60, -100); c.lineTo(-60, 100); c.stroke(); }); }); U.t(p.t1, 0, 230, 54, p.c1, { sh: 1 }); }
      }],
      ['قوة الونش', 'Winch pull', [['حبل يسحب', 'Line pull'], ['ساعة', 'Gauge'], ['بكرة', 'Drum'], ['رقم', 'Rating'], ['تحذير', 'Safety']], { t: { n: ['القوة', [12000, 9500, 10000, 12000, 12000]], t1: ['النص', ['ونش ١٢ ألف باوند', 'الونش', 'حبل ٣٠ متر', 'قوة السحب', 'ابعد عن الحبل']] } }, (c, p, k, m, T, U) => {
        const g = grow(k, .2, 1.8), v = Math.round((+p.n || 0) * g);
        if (m === 0) { seg(c, 400, 0, 400 - 700 * (1 - g * .6), 0, '#9AA3A8', 8, [18, 6]); at(c, 400 - 700 * (1 - g * .6) - 60, 0, 0, null, () => { ico(c, 'link', 0, 0, 80, p.c2, 3); }); box(c, 380, -60, 120, 120, '#222', 16); U.n(v.toLocaleString('en-US') + ' lb', 0, -140, 70, p.c1, { sh: 1 }); U.t(p.t1, 0, 140, 50, p.c2, { sh: 1 }); }
        else if (m === 1) { ring(c, 0, 0, 220, hexA(p.c1, .15), 24, PI * .75, PI * 2.25); ring(c, 0, 0, 220, p.c2, 24, PI * .75, PI * (.75 + 1.5 * g)); U.n(v.toLocaleString('en-US'), 0, -10, 100, p.c1); U.t('باوند', 0, 70, 40, p.c2); U.t(p.t1, 0, 300, 50, p.c1, { sh: 1 }); }
        else if (m === 2) { at(c, 0, -40, 0, null, () => { box(c, -220, -120, 440, 240, '#2A2A2A', 30); for (let i = 0; i < 12; i++) { const x = -190 + i * 34 + (T * 40) % 34; seg(c, x, -100, x + 20, 100, '#9AA3A8', 10); } box(c, -260, -150, 50, 300, '#111', 14); box(c, 210, -150, 50, 300, '#111', 14); }); U.n(v.toLocaleString('en-US') + ' lb', 0, 170, 70, p.c1, { sh: 1 }); U.t(p.t1, 0, 250, 46, p.c2, { sh: 1 }); }
        else if (m === 3) { U.n(Math.round(v / 1000) + 'K', 0, -40, 280, p.c2, { sh: 1 }); U.t(p.t1, 0, 170, 60, p.c1, { sh: 1 }); }
        else { const bl = Math.sin(T * 6) > 0; c.fillStyle = '#F2C200'; c.beginPath(); c.moveTo(0, -240); c.lineTo(220, 140); c.lineTo(-220, 140); c.closePath(); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 12; c.stroke(); ico(c, 'link', 0, 10, 140, '#111', 3); U.t(p.t1, 0, 250, 60, bl ? '#FF3B30' : p.c1, { sh: 1 }); }
      }],
      ['عمق الماي', 'Water crossing', [['مسطرة', 'Depth gauge'], ['سيارة بالماي', 'Car wading'], ['موجات', 'Waves'], ['حد الأمان', 'Safe limit'], ['رقم', 'Number']], { t: { n: ['العمق سم', [50, 60, 40, 70, 45]], t1: ['النص', ['عمق الماي', 'عبرنا الوادي', 'انتبه للعمق', 'حد الأمان ٧٠ سم', 'عمق']] } }, (c, p, k, m, T, U) => {
        const v = Math.round((+p.n || 0) * grow(k, .2, 1.4)), lvl = 260 - v * 4;
        const water = (y0) => { c.fillStyle = 'rgba(40,140,200,.55)'; c.beginPath(); c.moveTo(-540, 400); for (let x = -540; x <= 540; x += 20) c.lineTo(x, y0 + Math.sin(x * .02 + T * 3) * 10); c.lineTo(540, 400); c.fill(); };
        if (m === 1) { G.KIT.car(c, 'side', 0, 60, 640, { plain: 1 }); water(lvl); U.n(v + ' cm', 0, -250, 80, p.c1, { sh: 1 }); U.t(p.t1, 0, -170, 48, p.c2, { sh: 1 }); return; }
        if (m === 4) { U.n(String(v), 0, -40, 260, '#5EC8FF', { sh: 1 }); U.t('سم ' + p.t1, 0, 140, 56, p.c1, { sh: 1 }); return; }
        if (m === 2) { for (let j = 0; j < 4; j++) { c.strokeStyle = hexA('#5EC8FF', .8 - j * .15); c.lineWidth = 10; c.beginPath(); for (let x = -450; x <= 450; x += 10) c.lineTo(x, j * 50 + Math.sin(x * .02 + T * 3 + j) * 20); c.stroke(); } U.n(v + ' cm', 0, -150, 110, p.c1, { sh: 1 }); U.t(p.t1, 0, 300, 50, p.c2, { sh: 1 }); return; }
        box(c, -40, -200, 80, 460, '#F2F2F2', 10); for (let i = 0; i <= 10; i++) { seg(c, -40, 260 - i * 40, i % 2 ? -10 : 10, 260 - i * 40, '#111', 4); if (i % 2 === 0) U.n(String(i * 10), 80, 260 - i * 40, 30, p.c1, { sh: 1 }); } water(lvl);
        if (m === 3) { seg(c, -300, 260 - 280, 300, 260 - 280, '#FF3B30', 6, [16, 10]); U.t('حد الأمان', -200, 260 - 320, 36, '#FF3B30', { sh: 1 }); }
        U.n(v + ' cm', -230, lvl - 40, 60, p.c1, { sh: 1 }); U.t(p.t1, 0, 340, 50, p.c1, { sh: 1 });
      }],
      ['صعوبة الطريق', 'Trail rating', [['ألوان', 'Colour scale'], ['نجوم', 'Stars'], ['شارة', 'Badge'], ['عداد', 'Meter'], ['أشكال', 'Ski-style']], { t: { n: ['الصعوبة ١-٥', [4, 3, 5, 4, 3]], t1: ['النص', ['طريق صعب', 'متوسط', 'خبراء فقط', 'صعوبة', 'طريق الجبل']] } }, (c, p, k, m, T, U) => {
        const v = clamp(Math.round(+p.n || 1), 1, 5), cols = ['#2EE6A6', '#9BE15D', '#F2C200', '#FF8A00', '#FF3B30'], g = grow(k, .2, 1.2);
        if (m === 0) { cols.forEach((col, i) => { const on_ = i < v * g + .01; box(c, 400 - (i + 1) * 160, -40, 150, 80, on_ ? col : 'rgba(255,255,255,.15)', 12); }); U.n(v + '/5', 0, -140, 90, cols[v - 1], { sh: 1 }); U.t(p.t1, 0, 130, 56, p.c1, { sh: 1 }); }
        else if (m === 1) { for (let i = 0; i < 5; i++) { const on_ = i < v * g; at(c, (2 - i) * 150, 0, 0, null, () => { c.fillStyle = on_ ? cols[v - 1] : 'rgba(255,255,255,.2)'; c.beginPath(); for (let j = 0; j < 10; j++) { const a = -PI / 2 + j * PI / 5, r = j % 2 ? 26 : 60; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); }); } U.t(p.t1, 0, 140, 56, p.c1, { sh: 1 }); }
        else if (m === 2) { const q = bk(k, 0, .5); at(c, 0, 0, 0, q, () => { c.fillStyle = cols[v - 1]; poly(c, 6, 220, 0); c.fill(); c.strokeStyle = '#FFF'; c.lineWidth = 10; poly(c, 6, 190, 0); c.stroke(); ico(c, 'mountain', 0, -60, 100, '#111', 2.6); U.n(String(v), 0, 70, 110, '#111'); }); U.t(p.t1, 0, 300, 56, p.c1, { sh: 1 }); }
        else if (m === 3) { cols.forEach((col, i) => ring(c, 0, 60, 230, col, 40, PI + i * PI / 5 + .02, PI + (i + 1) * PI / 5 - .02)); const a = PI + (v - .5) / 5 * PI * g; seg(c, 0, 60, Math.cos(a) * 190, 60 + Math.sin(a) * 190, '#FFF', 10); disc(c, 0, 60, 24, '#FFF'); U.t(p.t1, 0, 170, 56, p.c1, { sh: 1 }); }
        else { const sh = [[ 'circle', '#2EE6A6'], ['square', '#3B82F6'], ['diamond', '#111111'], ['diamond2', '#111111'], ['diamond2', '#FF3B30']][v - 1], q = bk(k, 0, .5); at(c, 0, -40, 0, q, () => { disc(c, 0, 0, 160, '#FFF'); c.fillStyle = sh[1]; if (sh[0] === 'circle') { c.beginPath(); c.arc(0, 0, 100, 0, TAU); c.fill(); } else if (sh[0] === 'square') c.fillRect(-90, -90, 180, 180); else { const n0 = sh[0] === 'diamond2' ? 2 : 1; for (let i = 0; i < n0; i++) { c.save(); c.translate((i - (n0 - 1) / 2) * 110, 0); c.rotate(PI / 4); c.fillRect(-55, -55, 110, 110); c.restore(); } } }); U.t(p.t1, 0, 200, 56, p.c1, { sh: 1 }); }
      }],
      ['نقطة GPS', 'GPS waypoint', [['علم', 'Flag'], ['رقم', 'Numbered'], ['مع مسافة', 'With distance'], ['شاشة', 'Device'], ['مسار', 'Track']], { t: { t1: ['الاسم', ['WP-07', 'نقطة ٣', 'البئر', 'المخيم', 'المخرج']], t2: ['السطر الثاني', '28.6385N 48.3870E'] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45);
        at(c, 0, 0, 0, q, () => {
          if (m === 3) { box(c, -260, -380, 520, 760, '#1C1F1E', 50); box(c, -220, -320, 440, 520, '#B9C9A8', 14); for (let i = 0; i < 8; i++) seg(c, -220 + i * 60, -320, -220 + i * 60, 200, 'rgba(0,0,0,.08)', 2); c.strokeStyle = '#333'; c.lineWidth = 6; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(-160, 150); c.quadraticCurveTo(-40, -40, 120, -200); c.stroke(); c.setLineDash([]); disc(c, 120, -200, 16, '#C8102E'); U.n(p.t1, 0, 260, 46, '#B9C9A8', { font: 'Handjet' }); U.n(p.t2, 0, 320, 30, '#888', { font: 'Handjet' }); return; }
          if (m === 4) { c.strokeStyle = p.c2; c.lineWidth = 8; c.setLineDash([2, 22]); c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 40 * grow(k, .1, 1.5); i++) c.lineTo(-380 + i * 19, 150 + Math.sin(i * .4) * 80 - i * 6); c.stroke(); c.setLineDash([]); [0, 1, 2].forEach(i => { const x = -380 + i * 380, y = 150 + Math.sin(i * 8) * 80 - i * 120; disc(c, x, y, 26, p.c2); U.n(String(i + 1), x, y, 30, over(p.c2)); }); U.t(p.t1, 0, -260, 56, p.c1, { sh: 1 }); return; }
          seg(c, 0, 100, 0, -220, p.c1, 8); c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -220); c.lineTo(180 + Math.sin(T * 5) * 8, -170); c.lineTo(0, -120); c.fill(); disc(c, 0, 100, 18, p.c1); ring(c, 0, 100, 40 + (T * 40) % 40, hexA(p.c2, 1 - ((T * 40) % 40) / 40), 4);
          if (m === 1) U.n('07', 80, -170, 40, over(p.c2));
          U.t(p.t1, 0, 200, 60, p.c1, { sh: 1 }); U.n(m === 2 ? '3.4 km  NW' : p.t2, 0, 270, 40, p.c2, { sh: 1 }); });
      }],
      ['غروب الشمس', 'Sunset timer', [['شمس تنزل', 'Setting sun'], ['عد تنازلي', 'Countdown'], ['ساعة ذهبية', 'Golden hour'], ['أفق', 'Horizon arc'], ['تنبيه', 'Reminder']], { t: { t1: ['النص', ['باقي على الغروب', 'الغروب بعد', 'الساعة الذهبية', 'الغروب ٥:١٢', 'رجعوا قبل الظلام']], n: ['الدقائق', [42, 38, 25, 60, 30]] } }, (c, p, k, m, T, U) => {
        const mins = Math.max(0, (+p.n || 0) - k.lt / 2), hh = Math.floor(mins / 60), mm = Math.floor(mins % 60), str = `${hh}:${pad(mm)}`;
        if (m === 0 || m === 3) { const f = clamp(k.lt / k.d, 0, 1), a = PI + PI * (.55 + .4 * f); if (m === 3) ring(c, 0, 120, 300, hexA(p.c1, .35), 4, PI, TAU); const x = m === 3 ? Math.cos(a) * 300 : 0, y = m === 3 ? 120 + Math.sin(a) * 300 : -60 + f * 140; c.fillStyle = (() => { const r = c.createRadialGradient(x, y, 0, x, y, 260); r.addColorStop(0, 'rgba(255,170,60,.7)'); r.addColorStop(1, 'rgba(255,120,40,0)'); return r; })(); c.fillRect(x - 260, y - 260, 520, 520); c.save(); c.beginPath(); c.rect(-540, -400, 1080, 520); c.clip(); disc(c, x, y, 110, '#FF9A3C'); c.restore(); seg(c, -460, 120, 460, 120, p.c1, 4); U.n(str, 0, 220, 90, p.c1, { sh: 1 }); U.t(p.t1, 0, 310, 46, p.c2, { sh: 1 }); }
        else if (m === 1) { ico(c, 'sunset', 0, -170, 130, '#FF9A3C', 2.2); U.n(str, 0, 20, 170, p.c1, { sh: 1, font: 'Handjet' }); U.t(p.t1, 0, 150, 50, p.c2, { sh: 1 }); }
        else if (m === 2) { c.fillStyle = 'rgba(255,170,60,.18)'; c.fillRect(-540, -500, 1080, 1000); glass(c, -330, -180, 660, 360, 40, .5); ico(c, 'sun', -200, 0, 110, '#FFC24D', 2.2); U.t(p.t1, 80, -50, 54, '#FFC24D'); U.n(str, 80, 50, 80, p.c1); }
        else { const bl = Math.sin(T * 5) > 0; box(c, -440, -90, 880, 180, 'rgba(20,20,22,.9)', 50); ico(c, 'sunset', 360, 0, 80, bl ? '#FF9A3C' : '#AA6A2C', 2.4); U.t(p.t1, 280, -25, 44, '#FFF', { align: 'right', dir: 'rtl' }); U.n(str, 280, 35, 40, '#FF9A3C', { align: 'right' }); }
      }],
      ['سجل الرحلة', 'Trip log', [['ثلاث أرقام', 'Three stats'], ['دفتر', 'Logbook'], ['شريط', 'Strip'], ['أيام', 'Day by day'], ['شارة', 'Badge']], { t: { t1: ['البنود', '٥|أيام\n١٢٠٠|كم\n٤|ليالي', 'a'], t2: ['العنوان', 'رحلة الربع الخالي'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 4), n = R.length, icn = ['calendar', 'route', 'moon', 'tent'];
        if (m === 1) { box(c, -360, -300, 720, 600, '#E9DDBF', 10); seg(c, -300, -300, -300, 300, 'rgba(200,60,60,.5)', 3); for (let i = 0; i < 8; i++) seg(c, -360, -200 + i * 60, 360, -200 + i * 60, 'rgba(60,90,140,.2)', 2); U.t(p.t2, 0, -240, 50, '#2A1A0C', { font: 'Aref Ruqaa' }); R.forEach((r, i) => { const q = ease(k, .3 + i * .25, .3); c.globalAlpha = q; U.t(`${r[0]} ${r[1] || ''}`, 250, -130 + i * 90, 50, '#1E3A5F', { align: 'right', dir: 'rtl', font: 'Aref Ruqaa' }); c.globalAlpha = 1; }); return; }
        if (m === 2) { box(c, -540, -70, 1080, 140, 'rgba(0,0,0,.6)', 0); R.forEach((r, i) => { const x = ((n - 1) / 2 - i) * 300; U.n(r[0], x + 50, 0, 64, p.c2); U.t(r[1] || '', x - 60, 0, 36, p.c1); }); return; }
        if (m === 4) { const q = bk(k, 0, .5); at(c, 0, 0, 0, q, () => { disc(c, 0, 0, 260, p.c2); ring(c, 0, 0, 230, over(p.c2), 4); U.t(p.t2, 0, -130, 40, over(p.c2), { max: 380 }); R.slice(0, 3).forEach((r, i) => { const x = (1 - i) * 140; U.n(r[0], x, 10, 64, over(p.c2)); U.t(r[1] || '', x, 70, 30, over(p.c2)); }); }); return; }
        U.t(p.t2, 0, -280, 60, p.c1, { sh: 1 });
        R.forEach((r, i) => { const q = bk(k, .2 + i * .15, .4); let x = ((n - 1) / 2 - i) * 300, y = 0; if (m === 3) { x = 0; y = -140 + i * 130; }
          at(c, x, y, 0, q, () => { if (m === 3) { box(c, -380, -55, 760, 110, 'rgba(0,0,0,.5)', 20); ico(c, icn[i % 4], 320, 0, 50, p.c2, 2.4); U.t(r[1] || '', 250, 0, 44, p.c1, { align: 'right', dir: 'rtl' }); U.n(r[0], -280, 0, 60, p.c2); return; } glass(c, -130, -140, 260, 280, 30, .55); ico(c, icn[i % 4], 0, -70, 60, p.c2, 2.4); U.n(r[0], 0, 20, 70, p.c1); U.t(r[1] || '', 0, 90, 38, p.c2); }); });
      }],
      ['آثار الكفرات', 'Tyre tracks', [['خطين', 'Twin tracks'], ['منحنية', 'Curved'], ['تنرسم', 'Draws on'], ['مع سيارة', 'With car'], ['دوائر', 'Donuts']], { full: 1 }, (c, p, k, m, T, U) => {
        const g = m === 2 || m === 3 ? grow(k, 0, 2) : 1, P = []; for (let i = 0; i <= 100; i++) { const u = i / 100; if (m === 4) { const a = u * TAU * 2; P.push([W / 2 + Math.cos(a) * 280, H / 2 + Math.sin(a) * 360]); } else P.push([W / 2 + (m === 0 ? 0 : Math.sin(u * PI * 2) * 260), H + 100 - u * (H + 200)]); }
        const n = Math.max(2, Math.floor(P.length * g)); c.globalAlpha = .55;
        [-60, 60].forEach(off => { for (let i = 1; i < n; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * off, ny = Math.cos(a) * off; for (let j = 0; j < 3; j++) { const t = j / 3; at(c, x0 + (x1 - x0) * t + nx, y0 + (y1 - y0) * t + ny, a + PI / 2, null, () => { box(c, -28, -6, 22, 12, '#3A2A18', 3); box(c, 6, -6, 22, 12, '#3A2A18', 3); }); } } });
        c.globalAlpha = 1;
        if (m === 3) { const [x1, y1] = P[n - 1], [x0, y0] = P[Math.max(0, n - 3)]; at(c, x1, y1, Math.atan2(y1 - y0, x1 - x0) + PI / 2, null, () => G.KIT.car(c, 'top', 0, 0, 380, { plain: 1 })); }
      }],
      ['مخيم الليلة', 'Campsite card', [['خيمة', 'Tent'], ['نار', 'Campfire'], ['نجوم', 'Stars'], ['بطاقة', 'Card'], ['سقف خيمة', 'Roof tent']], { t: { t1: ['الاسم', ['مخيم الصبية', 'ليلة البر', 'مخيم النجوم', 'المخيم', 'نومة السطح']], t2: ['السطر الثاني', ['الليلة الأولى', '١٢° بالليل', 'سماء صافية', 'ديسمبر', 'فوق السيارة']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5);
        at(c, 0, 0, 0, q, () => {
          if (m === 2) for (let i = 0; i < 40; i++) { const tw = (Math.sin(T * 2 + i * 3) + 1) / 2; disc(c, (rnd(i) - .5) * 900, (rnd(i + 1) - .5) * 500 - 150, 2 + tw * 4, hexA('#FFF', .4 + tw * .6)); }
          if (m === 3) glass(c, -360, -300, 720, 600, 40, .6);
          if (m === 4) { G.KIT.car(c, 'side', 0, 80, 620, { plain: 1 }); c.fillStyle = p.c2; c.beginPath(); c.moveTo(-200, -60); c.lineTo(200, -60); c.lineTo(140, -230); c.lineTo(-140, -230); c.fill(); seg(c, -200, -60, -260, 150, p.c2, 6); }
          else if (m === 1) { for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * .3; seg(c, Math.cos(a + PI) * 120, 120 + Math.sin(a + PI) * 20, Math.cos(a) * 120, 120 + Math.sin(a) * 20, '#6B4A2A', 22); } for (let i = 0; i < 3; i++) { const h = 160 + Math.sin(T * 8 + i) * 30, w = 110 - i * 30; c.fillStyle = ['#FF6A00', '#FFB000', '#FFF2A8'][i]; c.beginPath(); c.moveTo(-w, 100); c.quadraticCurveTo(-w, 100 - h * .6, 0, 100 - h); c.quadraticCurveTo(w, 100 - h * .6, w, 100); c.fill(); } c.fillStyle = (() => { const r = c.createRadialGradient(0, 40, 0, 0, 40, 400); r.addColorStop(0, 'rgba(255,150,50,.35)'); r.addColorStop(1, 'rgba(255,150,50,0)'); return r; })(); c.fillRect(-400, -360, 800, 800); }
          else { c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -200); c.lineTo(230, 120); c.lineTo(-230, 120); c.fill(); c.fillStyle = mix(p.c2, '#000', .35); c.beginPath(); c.moveTo(0, -200); c.lineTo(50, 120); c.lineTo(-50, 120); c.fill(); seg(c, 0, -200, 0, -250, p.c1, 6); }
          U.t(p.t1, 0, 220, 64, p.c1, { sh: m !== 3 }); U.t(p.t2, 0, 290, 42, p.c2, { sh: m !== 3 }); });
      }],
      ['قافلة', 'Convoy', [['سيارات', 'Vehicles'], ['ترتيب', 'Order'], ['خط سير', 'Route'], ['عدد', 'Count'], ['أدوار', 'Roles']], { t: { t1: ['البنود', 'القائد\nحمد\nعبدالله\nالأخير', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 5), n = R.length;
        if (m === 3) { ico(c, 'car', 0, -150, 140, p.c2, 2.4); U.n(String(n), 0, 30, 220, p.c1, { sh: 1 }); U.t('سيارات بالقافلة', 0, 180, 54, p.c2, { sh: 1 }); return; }
        if (m === 2) { c.strokeStyle = hexA(p.c1, .5); c.lineWidth = 8; c.setLineDash([2, 22]); c.lineCap = 'round'; c.beginPath(); for (let x = -480; x <= 480; x += 10) c.lineTo(x, Math.sin(x * .006) * 120); c.stroke(); c.setLineDash([]); R.forEach((r, i) => { const x = 380 - i * 200 - ((T * 60) % 200) * 0, y = Math.sin(x * .006) * 120; at(c, x, y, Math.cos(x * .006) * .7 * .7, null, () => { disc(c, 0, 0, 36, i === 0 ? p.c2 : '#FFF'); U.n(String(i + 1), 0, 0, 40, i === 0 ? over(p.c2) : '#111'); }); U.t(r[0], x, y + 80, 32, p.c1, { sh: 1 }); }); return; }
        R.forEach((r, i) => { const q = bk(k, .1 + i * .15, .4); const x = m === 0 ? ((n - 1) / 2 - i) * 210 : 0, y = m === 0 ? 0 : (i - (n - 1) / 2) * 140;
          at(c, x, y, 0, q, () => { if (m === 0) { G.KIT.car(c, 'side', 0, 0, 190, { plain: 1 }); U.t(r[0], 0, 100, 34, p.c1, { sh: 1 }); if (i === 0) { pill(c, 0, -100, 100, 44, p.c2); U.n('1', 0, -100, 30, over(p.c2)); } }
            else { box(c, -380, -55, 760, 110, 'rgba(0,0,0,.5)', 20); disc(c, 320, 0, 38, i === 0 ? p.c2 : i === n - 1 ? '#FF3B30' : '#FFF'); U.n(String(i + 1), 320, 0, 40, '#111'); U.t(r[0], 250, 0, 46, p.c1, { align: 'right', dir: 'rtl' }); if (m === 4) U.t(i === 0 ? 'يقود' : i === n - 1 ? 'يغلق القافلة' : 'يتبع', -260, 0, 34, p.c2); ico(c, 'car', -340, 0, 44, p.c2, 2.4); } }); });
      }],
      ['منسوب الطريق', 'Slope grade', [['منحدر', 'Ramp'], ['نسبة', 'Percent'], ['صعود', 'Climb'], ['نزول', 'Descent'], ['زاوية', 'Angle']], { t: { n: ['الميل %', [32, 25, 40, 30, 35]] } }, (c, p, k, m, T, U) => {
        const v = Math.round((+p.n || 0) * grow(k, .2, 1.4)), a = Math.atan(v / 100) * (m === 3 ? 1 : -1);
        c.save(); c.fillStyle = 'rgba(200,150,80,.85)'; c.beginPath(); c.moveTo(-460, 220); c.lineTo(460, 220); c.lineTo(m === 3 ? -460 : 460, 220 + Math.tan(a) * 920); c.closePath(); c.fill(); c.restore();
        if (m === 2 || m === 3) at(c, 0, 220 + Math.tan(a) * 460 - 70, a, null, () => G.KIT.car(c, 'side', 0, 0, 300, { plain: 1 }));
        if (m === 4) { c.strokeStyle = p.c2; c.lineWidth = 6; c.beginPath(); c.arc(-460, 220, 200, a < 0 ? a : 0, a < 0 ? 0 : a, a < 0); c.stroke(); U.n(Math.abs(Math.round(a * 180 / PI)) + '°', -160, 160, 70, p.c2, { sh: 1 }); }
        U.n((m === 3 ? '-' : '') + v + '%', 0, -200, 160, p.c1, { sh: 1 }); U.t(m === 3 ? 'نزول' : 'صعود', 0, -80, 50, p.c2, { sh: 1 });
      }],
      ['طقم السيارة', 'Build list', [['قائمة', 'List'], ['مع أسعار', 'With prices'], ['أيقونات', 'Icons'], ['قبل وبعد', 'Stock vs built'], ['بطاقة', 'Spec card']], { t: { t1: ['البنود', 'رفع ٣ إنش|OME\nكفرات ٣٣|BFG KO2\nونش|Warn 12K\nسقف|Front Runner', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), n = R.length, icn = ['arrow-up', 'disc-3', 'link', 'package', 'lightbulb', 'shield'];
        if (m === 4) glass(c, -440, -100 - n * 60, 880, 200 + n * 120, 40, .6);
        if (m === 3) { U.t('الأصلي', 220, -n * 60 - 60, 44, hexA(p.c1, .6), { sh: 1 }); U.t('بعد التعديل', -200, -n * 60 - 60, 44, p.c2, { sh: 1 }); }
        R.forEach((r, i) => { const y = (i - (n - 1) / 2) * 120, q = ease(k, .2 + i * .15, .4); c.globalAlpha = q;
          if (m === 3) { U.t('—', 220, y, 44, hexA(p.c1, .5)); U.t(r[0], -200, y, 44, p.c1, { sh: 1 }); c.globalAlpha = 1; return; }
          if (m === 2 || m === 4) { disc(c, 360, y, 40, p.c2); ico(c, icn[i % 6], 360, y, 44, over(p.c2), 2.4); } else disc(c, 360, y, 12, p.c2);
          U.t(r[0], 300, y - (m === 1 ? 0 : 18), 46, p.c1, { align: 'right', dir: 'rtl', sh: m !== 4 }); if (m === 1) U.n(String(150 + i * 230) + ' KD', -360, y, 44, p.c2, { align: 'left', sh: 1 }); else U.t(r[1] || '', 300, y + 30, 32, p.c2, { align: 'right', dir: 'ltr', sh: m !== 4 }); c.globalAlpha = 1; });
      }]
    ];
    fam(OR, 'Off-road & Overland', 'or10_', ORE, { pal: OPAL, font: 'Changa', y: .45 });

    // ================================================================ شعاري وصوري
    const LG = 'شعاري وصوري', GPAL = [['#FFFFFF', '#E99320', '#0E1E25'], ['#111111', '#F6E9CF', '#C1502E'], ['#FFFFFF', '#1FA3A8', '#0B2B2E'], ['#FFFFFF', '#FF4FA3', '#22D3EE'], ['#FFFFFF', '#B9F227', '#111111']];
    const LGE = [
      ['صورة بولارويد', 'Polaroid', [['وحدة', 'Single'], ['مايلة', 'Tilted'], ['مع شريط', 'Taped'], ['تطيح', 'Drop in'], ['تتحمض', 'Developing']], { t: { t1: ['النص', ['أول كشتة', 'ديسمبر ٢٠٢٦', 'ذكريات', 'الشباب', 'لحظة']] }, f: PF, d: { pic: '' }, font: 'Playpen Sans Arabic' }, (c, p, k, m, T, U) => {
        const q = m === 3 ? clamp(k.lt / .6, 0, 1) : bk(k, 0, .5), w = 560, h = 680, rot = [-.04, -.12, .05, .08, -.03][m];
        at(c, 0, m === 3 ? -800 * (1 - E.out(q)) : 0, rot + (m === 3 ? (1 - q) * .8 : 0), m === 3 ? 1 : q, () => { drop(c, 40, .4); box(c, -w / 2, -h / 2, w, h, '#FAFAF5', 6); nod(c); pic(c, p, -w / 2 + 34, -h / 2 + 34, w - 68, w - 68);
          if (m === 4) { const dv = clamp((k.lt - .3) / 2, 0, 1); c.globalAlpha = 1 - dv; box(c, -w / 2 + 34, -h / 2 + 34, w - 68, w - 68, '#2A2620', 0); c.globalAlpha = 1; }
          U.t(p.t1, 0, h / 2 - 70, 48, '#2A2620');
          if (m === 2) { at(c, 0, -h / 2, .05, null, () => box(c, -100, -30, 200, 60, 'rgba(240,225,170,.85)', 2)); } });
      }],
      ['كومة صور', 'Photo stack', [['مروحة', 'Fan'], ['كومة', 'Pile'], ['تتقلب', 'Shuffle'], ['شبكة', 'Grid'], ['شريط', 'Strip']], { t: { t1: ['النص', ['أحلى اللقطات', 'الرحلة بالصور', 'ألبوم', 'من الأرشيف', 'لقطات']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const N0 = m === 3 ? 4 : 4, w = 380, h = 460;
        for (let i = 0; i < N0; i++) { const q = bk(k, i * .15, .45); let x = 0, y = -40, r = 0;
          if (m === 0) { r = (i - 1.5) * .22; x = (i - 1.5) * 60; } else if (m === 1) { r = (rnd(i) - .5) * .5; x = (rnd(i + 1) - .5) * 80; y = -40 + (rnd(i + 2) - .5) * 60; } else if (m === 2) { const s = (Math.floor(T / 1.2) + i) % N0; x = (s - 1.5) * 30; y = -40 - s * 10; r = (s - 1.5) * .08; } else if (m === 3) { x = (i % 2 ? -1 : 1) * 210; y = (Math.floor(i / 2) - .5) * 520 - 40; } else { x = (1.5 - i) * 250; y = -40; r = 0; }
          const ww = m === 3 || m === 4 ? w * .62 : w, hh = m === 3 || m === 4 ? h * .62 : h;
          at(c, x, y, r, q, () => { drop(c, 24, .35); box(c, -ww / 2, -hh / 2, ww, hh, '#FFFFFF', 8); nod(c); pic(c, p, -ww / 2 + 16, -hh / 2 + 16, ww - 32, hh - 70, 1 + i * .15); }); }
        U.t(p.t1, 0, m === 3 ? 600 : 330, 56, p.c1, { sh: 1 });
      }],
      ['ظهور الشعار', 'Logo reveal', [['تكبير', 'Scale'], ['مسح', 'Wipe'], ['دائرة', 'Circle'], ['توهج', 'Glow'], ['قطع', 'Slices']], { t: { t1: ['الاسم', 'لقطة'], t2: ['السطر الثاني', 'STUDIO'] }, f: PF, d: { pic: '' }, font: 'Lalezar' }, (c, p, k, m, T, U) => {
        const i0 = IMG(p), q = ease(k, 0, .8), S = 300;
        const logo = () => { if (i0) { const s = Math.min(S * 2 / i0.width, S * 2 / i0.height); c.drawImage(i0, -i0.width * s / 2, -i0.height * s / 2, i0.width * s, i0.height * s); } else { disc(c, 0, 0, 160, p.c2); U.t(p.t1, 0, 0, 120, over(p.c2)); } };
        if (m === 0) at(c, 0, -60, 0, .3 + .7 * E.back(clamp(k.lt / .7, 0, 1)), () => { c.globalAlpha = q; logo(); c.globalAlpha = 1; });
        else if (m === 1) { c.save(); c.beginPath(); c.rect(-S, -S - 60, 2 * S * q, 2 * S); c.clip(); at(c, 0, -60, 0, null, logo); c.restore(); if (q < 1) box(c, -S + 2 * S * q - 6, -S - 60, 12, 2 * S, p.c2, 0); }
        else if (m === 2) { c.save(); c.beginPath(); c.arc(0, -60, S * 1.2 * q, 0, TAU); c.clip(); at(c, 0, -60, 0, null, logo); c.restore(); ring(c, 0, -60, S * 1.2 * q, hexA(p.c2, 1 - q), 8); }
        else if (m === 3) { c.shadowColor = p.c2; c.shadowBlur = 80 * (1 - q) + 20 + Math.sin(T * 3) * 10; c.globalAlpha = q; at(c, 0, -60, 0, null, logo); nod(c); c.globalAlpha = 1; }
        else { for (let j = 0; j < 6; j++) { const qq = E.out(clamp((k.lt - j * .08) / .5, 0, 1)); c.save(); c.beginPath(); c.rect(-S, -S - 60 + j * S / 3, 2 * S, S / 3); c.clip(); at(c, (j % 2 ? 1 : -1) * 600 * (1 - qq), -60, 0, null, logo); c.restore(); } }
        c.globalAlpha = ease(k, .6, .5); c.save(); c.font = G.H.F('Rubik', 40); c.textAlign = 'center'; c.letterSpacing = '16px'; c.fillStyle = p.c1; c.fillText(String(p.t2).toUpperCase(), 8, 320); c.restore(); c.globalAlpha = 1;
      }],
      ['شعار يلف', 'Logo spin', [['يلف', 'Spin'], ['عملة', 'Coin flip'], ['مدار', 'Orbit ring'], ['ختم', 'Stamp'], ['نبض', 'Pulse']], { t: { t1: ['الاسم', 'لقطة'] }, f: PF, d: { pic: '' }, font: 'Lalezar' }, (c, p, k, m, T, U) => {
        const i0 = IMG(p), S = 220, q = bk(k, 0, .5);
        const logo = () => { c.save(); c.beginPath(); c.arc(0, 0, S, 0, TAU); c.clip(); if (i0) { const s = Math.max(2 * S / i0.width, 2 * S / i0.height); c.drawImage(i0, -i0.width * s / 2, -i0.height * s / 2, i0.width * s, i0.height * s); } else { disc(c, 0, 0, S, p.c2); U.t(p.t1, 0, 0, 110, over(p.c2)); } c.restore(); };
        at(c, 0, 0, m === 0 ? T * 1.5 : m === 3 ? -.2 : 0, q, () => {
          if (m === 1) { c.scale(Math.cos(T * 2) || .01, 1); logo(); ring(c, 0, 0, S, '#FFF', 8); return; }
          if (m === 2) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + T; disc(c, Math.cos(a) * (S + 60), Math.sin(a) * (S + 60), 10, p.c2); } logo(); return; }
          if (m === 3) { ring(c, 0, 0, S + 40, p.c2, 10); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; disc(c, Math.cos(a) * (S + 20), Math.sin(a) * (S + 20), 4, p.c2); } logo(); return; }
          if (m === 4) { const pu = 1 + Math.max(0, Math.sin(T * 6)) * .05; c.scale(pu, pu); for (let i = 0; i < 2; i++) { const f = (T * .8 + i * .5) % 1; ring(c, 0, 0, S + f * 120, hexA(p.c2, 1 - f), 6); } }
          logo(); ring(c, 0, 0, S, '#FFF', 8); });
      }],
      ['علامة مائية', 'Watermark', [['زاوية', 'Corner'], ['شفافة بالنص', 'Centre faint'], ['تتكرر', 'Tiled'], ['مع معرف', 'With handle'], ['دائرية', 'Round']], { full: 1, t: { t1: ['الاسم', '@hamad.trips'] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const i0 = IMG(p), dl = (x, y, s, a) => { c.globalAlpha = a; if (i0) { const sc = s / Math.max(i0.width, i0.height); c.drawImage(i0, x - i0.width * sc / 2, y - i0.height * sc / 2, i0.width * sc, i0.height * sc); } else { disc(c, x, y, s / 2, hexA('#FFF', .9)); ico(c, 'camera', x, y, s * .5, '#111', 2.4); } c.globalAlpha = 1; };
        if (m === 0) dl(W - 120, 140, 130, .85);
        else if (m === 1) dl(W / 2, H / 2, 520, .14);
        else if (m === 2) { c.save(); c.translate(W / 2, H / 2); c.rotate(-.4); for (let x = -900; x < 900; x += 320) for (let y = -1300; y < 1300; y += 260) { c.globalAlpha = .1; U.t(p.t1, x, y, 40, '#FFF', { dir: 'ltr' }); } c.restore(); c.globalAlpha = 1; }
        else if (m === 3) { dl(130, H - 150, 90, .9); U.t(p.t1, 200, H - 150, 40, '#FFF', { align: 'left', dir: 'ltr', sh: 1 }); }
        else { c.globalAlpha = .9; disc(c, W - 130, H - 170, 80, 'rgba(0,0,0,.4)'); c.save(); c.beginPath(); c.arc(W - 130, H - 170, 70, 0, TAU); c.clip(); dl(W - 130, H - 170, 140, 1); c.restore(); ring(c, W - 130, H - 170, 70, '#FFF', 4); c.globalAlpha = 1; }
      }],
      ['صورة مع تعليق', 'Captioned photo', [['شريط لاصق', 'Taped'], ['إطار أبيض', 'White border'], ['مجلة', 'Magazine'], ['زاوية', 'Corner caption'], ['ظل', 'Shadow card']], { t: { t1: ['النص', ['هني بدينا', 'المنظر من فوق', 'الصبح بدري', 'الطريق الطويل', 'نهاية اليوم']], t2: ['السطر الثاني', ['', '١٢٤٩ م', '٦:٠٢ الصبح', '', 'الخيران']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), w = 760, h = 900;
        at(c, 0, -60, [-.03, 0, 0, .02, 0][m], q, () => {
          if (m === 4) { box(c, -w / 2 + 30, -h / 2 + 30, w, h, 'rgba(0,0,0,.5)', 30); }
          if (m === 1 || m === 0) { drop(c, 30, .35); box(c, -w / 2 - 24, -h / 2 - 24, w + 48, h + 140, '#FFF', 8); nod(c); }
          pic(c, p, -w / 2, -h / 2, w, h);
          if (m === 0) { at(c, -w / 2 + 40, -h / 2 - 10, -.6, null, () => box(c, -80, -24, 160, 48, 'rgba(240,225,170,.85)', 2)); at(c, w / 2 - 40, -h / 2 - 10, .6, null, () => box(c, -80, -24, 160, 48, 'rgba(240,225,170,.85)', 2)); }
          if (m === 0 || m === 1) { U.t(p.t1, 0, h / 2 + 60, 50, '#222', { font: m === 0 ? 'Playpen Sans Arabic' : p.font }); return; }
          if (m === 2) { c.fillStyle = lin(c, 0, h / 2 - 300, 0, h / 2, 'rgba(0,0,0,0)', 'rgba(0,0,0,.75)'); c.fillRect(-w / 2, h / 2 - 300, w, 300); U.t(p.t1, w / 2 - 40, h / 2 - 110, 70, '#FFF', { align: 'right', dir: 'rtl' }); U.t(p.t2, w / 2 - 40, h / 2 - 40, 40, p.c2, { align: 'right', dir: 'rtl' }); box(c, w / 2 - 40 - 80, h / 2 - 180, 80, 8, p.c2, 4); return; }
          const tw = wid(c, p.t1, p.font, 44) + 60; box(c, w / 2 - tw - 30, h / 2 - 110, tw, 80, m === 4 ? p.c2 : 'rgba(0,0,0,.65)', m === 4 ? 40 : 10); U.t(p.t1, w / 2 - 30 - tw / 2, h / 2 - 70, 44, m === 4 ? over(p.c2) : '#FFF'); });
      }],
      ['صورة دائرية', 'Circle photo', [['حلقة', 'Ring'], ['حلقة ستوري', 'Story ring'], ['مع اسم', 'Name'], ['نابضة', 'Pulse'], ['منقطة', 'Dotted ring']], { t: { t1: ['الاسم', 'حمد العوضي'], t2: ['السطر الثاني', ['مصور', '@hamad.trips', 'صانع محتوى', 'مباشر', 'المستكشف']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), R = 220;
        at(c, 0, -80, 0, q, () => {
          if (m === 1) { c.strokeStyle = lin(c, -R, R, R, -R, '#FFC400', '#FF2E4D', '#A855F7'); c.lineWidth = 16; c.beginPath(); c.arc(0, 0, R + 24, 0, TAU); c.stroke(); }
          else if (m === 3) for (let i = 0; i < 2; i++) { const f = (T * .7 + i * .5) % 1; ring(c, 0, 0, R + f * 140, hexA(p.c2, 1 - f), 8); }
          else if (m === 4) for (let i = 0; i < 40; i++) { const a = i / 40 * TAU + T * .3; disc(c, Math.cos(a) * (R + 30), Math.sin(a) * (R + 30), 7, p.c2); }
          else ring(c, 0, 0, R + 16, p.c2, 14);
          c.save(); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.clip(); pic(c, p, -R, -R, 2 * R, 2 * R); c.restore();
          if (m === 3) { pill(c, 0, R + 10, 160, 56, '#FF2E4D'); U.n('LIVE', 0, R + 10, 34, '#FFF'); } });
        c.globalAlpha = ease(k, .4, .5); U.t(p.t1, 0, 270, 64, p.c1, { sh: 1 }); U.t(p.t2, 0, 340, 40, p.c2, { sh: 1, dir: AR.test(p.t2) ? 'rtl' : 'ltr' }); c.globalAlpha = 1;
      }],
      ['شريط فيلم', 'Film strip', [['أفقي', 'Horizontal'], ['عمودي', 'Vertical'], ['مايل', 'Angled'], ['يتحرك', 'Scrolling'], ['كادر واحد', 'Single frame']], { t: { t1: ['النص', ['لقطات من الرحلة', 'خلف الكواليس', 'الفيلم', 'لحظات', 'لقطة']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .6), fw = 300, fh = 220, n = m === 4 ? 1 : 5, off = m === 3 ? (T * 120) % (fw + 30) : 0;
        at(c, 0, -40, m === 2 ? -.25 : m === 1 ? PI / 2 : 0, null, () => { c.globalAlpha = q; const L = n * (fw + 30) + 60; c.save(); c.beginPath(); c.rect(-L / 2 - (m === 3 ? 400 : 0), -fh / 2 - 60, L + (m === 3 ? 800 : 0), fh + 120); c.clip(); const L2 = m === 3 ? L + 800 : L; box(c, -L2 / 2, -fh / 2 - 60, L2, fh + 120, '#111', 0); for (let x = -L2 / 2 + 20 - off; x < L2 / 2; x += 50) { box(c, x, -fh / 2 - 45, 26, 20, '#EEE', 4); box(c, x, fh / 2 + 25, 26, 20, '#EEE', 4); }
          for (let i = -(m === 3 ? 2 : 0); i < n + (m === 3 ? 2 : 0); i++) { const x = -L / 2 + 30 + i * (fw + 30) + off; c.save(); if (m === 1) { c.translate(x + fw / 2, 0); c.rotate(-PI / 2); c.translate(-(x + fw / 2), 0); } pic(c, p, x, -fh / 2, fw, fh, 1 + ((i + 5) % 3) * .2); c.restore(); } c.restore(); c.globalAlpha = 1; });
        U.t(p.t1, 0, m === 1 ? 640 : 260, 56, p.c1, { sh: 1 });
      }],
      ['صورة مقسومة', 'Split photo', [['نصين', 'Halves'], ['ثلاث', 'Thirds'], ['شرائح', 'Strips'], ['مايل', 'Diagonal'], ['مربعات', 'Tiles']], { full: 1, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const n = m === 0 ? 2 : m === 1 ? 3 : m === 2 ? 6 : 1;
        if (m === 4) { for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { const q = E.out(clamp((k.lt - (i + j) * .07) / .5, 0, 1)), w = W / 3, h = H / 5; c.save(); c.globalAlpha = q; c.beginPath(); c.rect(i * w + 6, j * h + 6, w - 12, h - 12); c.clip(); c.translate(0, (1 - q) * 80); pic(c, p, 0, 0, W, H); c.restore(); } c.globalAlpha = 1; return; }
        if (m === 3) { [0, 1].forEach(s => { const q = E.out(clamp((k.lt - s * .2) / .7, 0, 1)); c.save(); c.beginPath(); if (s) { c.moveTo(W, 0); c.lineTo(W, H); c.lineTo(0, H); } else { c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(0, H); } c.closePath(); c.clip(); c.translate((s ? 1 : -1) * (1 - q) * W, 0); pic(c, p, 0, 0, W, H); c.restore(); }); seg(c, W, 0, 0, H, '#FFF', 10); return; }
        for (let i = 0; i < n; i++) { const q = E.out(clamp((k.lt - i * .1) / .6, 0, 1)), w = W / n; c.save(); c.beginPath(); c.rect(i * w + 4, 0, w - 8, H); c.clip(); c.translate(0, (i % 2 ? 1 : -1) * (1 - q) * H); pic(c, p, 0, 0, W, H); c.restore(); }
      }],
      ['تكبير بطيء', 'Ken Burns frame', [['زوم داخل', 'Zoom in'], ['زوم برا', 'Zoom out'], ['تحريك', 'Pan'], ['مع إطار', 'Framed'], ['مع عنوان', 'Titled']], { full: 1, t: { t1: ['النص', ['', '', '', '', 'الطريق']] }, f: PF, d: { pic: '' }, font: 'El Messiri' }, (c, p, k, m, T, U) => {
        const u = clamp(k.lt / k.d, 0, 1), s = m === 0 || m === 3 || m === 4 ? 1 + u * .25 : m === 1 ? 1.25 - u * .25 : 1.2, dx = m === 2 ? (u - .5) * 160 : 0;
        c.save(); c.translate(W / 2 + dx, H / 2); c.scale(s, s); pic(c, p, -W / 2, -H / 2, W, H); c.restore();
        if (m === 3) { c.strokeStyle = '#FFF'; c.lineWidth = 40; c.strokeRect(20, 20, W - 40, H - 40); }
        if (m === 4) { c.fillStyle = lin(c, 0, H - 600, 0, H, 'rgba(0,0,0,0)', 'rgba(0,0,0,.7)'); c.fillRect(0, H - 600, W, 600); c.globalAlpha = ease(k, .4, .6); U.t(p.t1, W / 2, H - 240, 120, '#FFF'); c.globalAlpha = 1; }
      }],
      ['صورة بالجوال', 'Phone mockup', [['جوال', 'Phone'], ['مايل', 'Tilted'], ['مع يد', 'Floating'], ['ستوري', 'Story UI'], ['وضع أفقي', 'Landscape']], { t: { t1: ['النص', ['شوفوا', 'جديد', 'المحتوى', 'ستوري اليوم', 'شاهد']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), land = m === 4, w = land ? 820 : 420, h = land ? 420 : 860;
        at(c, 0, -40 + (m === 2 ? Math.sin(T * 2) * 20 : 0), m === 1 ? -.15 : 0, q, () => { drop(c, 50, .45); box(c, -w / 2 - 20, -h / 2 - 20, w + 40, h + 40, '#111', 70); nod(c); c.save(); c.beginPath(); rr(c, -w / 2, -h / 2, w, h, 54); c.clip(); pic(c, p, -w / 2, -h / 2, w, h);
          if (m === 3) { for (let i = 0; i < 4; i++) box(c, -w / 2 + 20 + i * (w - 40) / 4, -h / 2 + 30, (w - 40) / 4 - 8, 6, i < 2 ? '#FFF' : 'rgba(255,255,255,.4)', 3); disc(c, -w / 2 + 50, -h / 2 + 80, 26, '#FFF'); U.t(p.t1, 0, h / 2 - 80, 40, '#FFF', { sh: 1 }); }
          c.restore(); if (!land) box(c, -60, -h / 2 + 14, 120, 30, '#111', 15); });
        if (m !== 3) U.t(p.t1, 0, land ? 320 : 520, 56, p.c1, { sh: 1 });
      }],
      ['صورة بالتلفزيون', 'Retro TV', [['تلفزيون', 'TV'], ['شاشة قديمة', 'CRT'], ['لابتوب', 'Laptop'], ['شاشة سينما', 'Cinema'], ['إطار لوحة', 'Gallery frame']], { f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5);
        at(c, 0, 0, 0, q, () => {
          if (m === 0 || m === 1) { box(c, -420, -320, 840, 600, m ? '#6B4A2A' : '#2A2A2A', 50); c.save(); c.beginPath(); rr(c, -380, -280, 600, 520, 60); c.clip(); pic(c, p, -380, -280, 600, 520); for (let y = -280; y < 240; y += 6) { c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(-380, y, 600, 2); } c.restore(); disc(c, 320, -160, 40, '#111'); disc(c, 320, -40, 40, '#111'); for (let i = 0; i < 5; i++) seg(c, 280, 80 + i * 24, 360, 80 + i * 24, '#111', 6); seg(c, -100, -320, -220, -480, '#777', 6); seg(c, 100, -320, 220, -480, '#777', 6); }
          else if (m === 2) { box(c, -440, -300, 880, 540, '#222', 30); pic(c, p, -410, -270, 820, 480); c.fillStyle = '#BBB'; c.beginPath(); c.moveTo(-520, 260); c.lineTo(520, 260); c.lineTo(480, 300); c.lineTo(-480, 300); c.fill(); }
          else if (m === 3) { box(c, -540, -400, 1080, 800, '#1A0A0A', 0); c.fillStyle = '#7A1020'; for (let i = 0; i < 2; i++) { c.beginPath(); c.moveTo(i ? 540 : -540, -400); c.quadraticCurveTo(i ? 420 : -420, 0, i ? 540 : -540, 400); c.lineTo(i ? 540 : -540, 400); c.fill(); } pic(c, p, -420, -250, 840, 440); for (let i = 0; i < 8; i++) disc(c, -400 + i * 115, 300, 40, '#111'); }
          else { box(c, -400, -500, 800, 1000, '#C9A24A', 10); box(c, -360, -460, 720, 920, '#8A6A2A', 6); box(c, -330, -430, 660, 860, '#F6F0E0', 0); pic(c, p, -290, -390, 580, 780); } });
      }],
      ['شعار مع شعار نصي', 'Logo & tagline', [['تحت بعض', 'Stacked'], ['جنب بعض', 'Side by side'], ['مع خط', 'Divider'], ['شارة', 'Badge'], ['تباعد', 'Tracked']], { t: { t1: ['الاسم', 'لقطة'], t2: ['الشعار', 'صوّر · عدّل · انشر'] }, f: PF, d: { pic: '' }, font: 'Lalezar' }, (c, p, k, m, T, U) => {
        const i0 = IMG(p), q = bk(k, 0, .5), q2 = ease(k, .4, .5), logo = (x, y, S) => { if (i0) { const s = Math.min(S / i0.width, S / i0.height); c.drawImage(i0, x - i0.width * s / 2, y - i0.height * s / 2, i0.width * s, i0.height * s); } else { box(c, x - S / 2, y - S / 2, S, S, p.c2, S * .25); ico(c, 'camera', x, y, S * .55, over(p.c2), 2.4); } };
        if (m === 1) { at(c, 200, 0, 0, q, () => logo(0, 0, 220)); c.globalAlpha = q2; U.t(p.t1, -80, -40, 110, p.c1, { sh: 1 }); U.t(p.t2, -80, 60, 36, p.c2, { sh: 1 }); c.globalAlpha = 1; return; }
        if (m === 3) { at(c, 0, 0, 0, q, () => { box(c, -340, -260, 680, 520, hexA(p.c3, .9), 50); logo(0, -90, 200); U.t(p.t1, 0, 80, 90, p.c1); U.t(p.t2, 0, 170, 34, p.c2); }); return; }
        at(c, 0, -130, 0, q, () => logo(0, 0, 260)); c.globalAlpha = q2;
        if (m === 4) { c.save(); c.font = G.H.F('Rubik', 70); c.textAlign = 'center'; c.textBaseline = 'middle'; c.letterSpacing = 10 + 20 * q2 + 'px'; c.fillStyle = p.c1; c.fillText(p.t1, 0, 90); c.restore(); }
        else U.t(p.t1, 0, 90, 110, p.c1, { sh: 1 });
        if (m === 2) seg(c, -200 * q2, 170, 200 * q2, 170, p.c2, 4); U.t(p.t2, 0, m === 2 ? 220 : 180, 40, p.c2, { sh: 1 }); c.globalAlpha = 1;
      }],
      ['صورة ممزقة', 'Torn photo', [['حافة ممزقة', 'Torn edge'], ['نصين', 'Ripped apart'], ['قصاصة', 'Scrap'], ['ورق جريدة', 'Newsprint'], ['مع شريط', 'Taped scrap']], { t: { t1: ['النص', ['', 'قبل وبعد', 'ذكرى', 'خبر اليوم', 'من الأرشيف']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), w = 700, h = 800, edge = (x0, y0, x1, y1, seed) => { for (let i = 0; i <= 30; i++) { const t = i / 30; c.lineTo(x0 + (x1 - x0) * t + (rnd(seed + i) - .5) * 24 * (x0 === x1 ? 1 : 0), y0 + (y1 - y0) * t + (rnd(seed + i * 2) - .5) * 24 * (y0 === y1 ? 1 : 0)); } };
        if (m === 1) { const g = E.out(clamp((k.lt - .3) / .8, 0, 1)) * 60; [-1, 1].forEach((s, j) => at(c, s * g, -40, s * .04 * g / 60, null, () => { c.save(); c.beginPath(); if (s < 0) { c.moveTo(-w / 2, -h / 2); c.lineTo(0, -h / 2); edge(0, -h / 2, 0, h / 2, 7); c.lineTo(-w / 2, h / 2); } else { c.moveTo(w / 2, -h / 2); c.lineTo(0, -h / 2); edge(0, -h / 2, 0, h / 2, 7); c.lineTo(w / 2, h / 2); } c.closePath(); c.clip(); pic(c, p, -w / 2, -h / 2, w, h); if (j) { c.fillStyle = 'rgba(120,120,120,.5)'; c.fillRect(-w / 2, -h / 2, w, h); } c.restore(); })); U.t(p.t1, 0, 480, 56, p.c1, { sh: 1 }); return; }
        at(c, 0, -40, [-.03, 0, .06, -.02, .04][m], q, () => { drop(c, 30, .35); c.save(); c.beginPath(); edge(-w / 2, -h / 2, w / 2, -h / 2, 1); edge(w / 2, -h / 2, w / 2, h / 2, 2); edge(w / 2, h / 2, -w / 2, h / 2, 3); edge(-w / 2, h / 2, -w / 2, -h / 2, 4); c.closePath(); c.fillStyle = m === 3 ? '#EDE7D9' : '#FFF'; c.fill(); nod(c); c.clip(); pic(c, p, -w / 2 + 20, -h / 2 + 20, w - 40, h - (m === 3 ? 160 : 40)); if (m === 3) { c.globalCompositeOperation = 'multiply'; c.fillStyle = '#C8C0B0'; c.fillRect(-w / 2, -h / 2, w, h); c.globalCompositeOperation = 'source-over'; U.t(p.t1, 0, h / 2 - 70, 54, '#222', { font: 'Amiri' }); } c.restore(); if (m === 4) { at(c, 0, -h / 2, .04, null, () => box(c, -120, -30, 240, 60, 'rgba(240,225,170,.85)', 2)); U.t(p.t1, 0, h / 2 + 60, 48, p.c1, { sh: 1 }); } if (m === 2) U.t(p.t1, 0, h / 2 + 60, 48, p.c1, { sh: 1 }); });
      }],
      ['كولاج', 'Collage', [['شبكة ٢×٢', '2×2 grid'], ['ثلاث', 'Three'], ['ماسونري', 'Masonry'], ['دوائر', 'Circles'], ['مايل', 'Scattered']], { full: 1, t: { t1: ['النص', ['', 'أحلى اللحظات', '', '', 'ذكرياتنا']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const G0 = 16, cells = m === 0 ? [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]] : m === 1 ? [[0, 0, 1, .5], [0, .5, .5, .5], [.5, .5, .5, .5]] : m === 2 ? [[0, 0, .5, .6], [.5, 0, .5, .35], [.5, .35, .5, .65], [0, .6, .5, .4]] : null;
        if (cells) { cells.forEach(([x, y, w, h], i) => { const q = E.out(clamp((k.lt - i * .12) / .5, 0, 1)); c.save(); c.globalAlpha = q; c.beginPath(); c.rect(x * W + G0, y * H + G0, w * W - 2 * G0, h * H - 2 * G0); c.clip(); c.translate(0, (1 - q) * 60); pic(c, p, x * W, y * H, w * W, h * H, 1.2 + i * .25); c.restore(); }); c.globalAlpha = 1; if (p.t1) { box(c, W / 2 - 300, H / 2 - 60, 600, 120, 'rgba(0,0,0,.7)', 60); U.t(p.t1, W / 2, H / 2, 56, '#FFF'); } return; }
        const pos = m === 3 ? [[W * .3, H * .3, 260], [W * .7, H * .45, 220], [W * .35, H * .65, 200], [W * .7, H * .78, 170]] : [[W * .32, H * .3, 0], [W * .68, H * .45, 0], [W * .4, H * .68, 0]];
        pos.forEach(([x, y, r], i) => { const q = bk(k, i * .15, .45); at(c, x, y, m === 4 ? (rnd(i) - .5) * .4 : 0, q, () => { drop(c, 30, .35); if (m === 3) { disc(c, 0, 0, r + 10, '#FFF'); nod(c); c.save(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip(); pic(c, p, -r, -r, 2 * r, 2 * r, 1 + i * .3); c.restore(); } else { box(c, -230, -280, 460, 560, '#FFF', 6); nod(c); pic(c, p, -210, -260, 420, 460, 1 + i * .3); } }); });
        if (p.t1) U.t(p.t1, W / 2, H * .9, 70, p.c1, { sh: 1 });
      }],
      ['غلاف مجلة', 'Magazine cover', [['كلاسيك', 'Classic'], ['بسيط', 'Minimal'], ['رحلات', 'Travel'], ['جريء', 'Bold'], ['عدد خاص', 'Special issue']], { full: 1, t: { t1: ['اسم المجلة', ['لقطة', 'LAQTA', 'برّ', 'لقطة', 'لقطة']], t2: ['العنوان', ['أسرار الكشتة', 'شتاء ٢٠٢٦', 'دليل الطعوس', 'المغامرة', 'العدد ١٠٠']] }, f: PF, d: { pic: '' }, font: ['El Messiri', 'Rubik', 'Lalezar', 'Lalezar', 'El Messiri'] }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .6), q2 = ease(k, .4, .6); pic(c, p, 0, 0, W, H);
        c.globalAlpha = q; if (m === 3) { box(c, 0, 0, W, 360, p.c2, 0); U.t(p.t1, W / 2, 190, 260, over(p.c2), { max: W - 60 }); } else if (m === 1) { c.save(); c.font = G.H.F(p.font, 150); c.textAlign = 'center'; c.letterSpacing = '30px'; c.fillStyle = '#FFF'; c.fillText(String(p.t1), W / 2 + 15, 230); c.restore(); } else U.t(p.t1, W / 2, 200, 240, m === 2 ? p.c2 : '#FFF', { sh: 1, max: W - 60 });
        c.globalAlpha = q2; c.fillStyle = lin(c, 0, H - 700, 0, H, 'rgba(0,0,0,0)', 'rgba(0,0,0,.7)'); c.fillRect(0, H - 700, W, 700);
        U.t(p.t2, W - 80, H - 360, 100, '#FFF', { align: 'right', dir: 'rtl', max: W - 160 }); U.t('ديسمبر ٢٠٢٦', W - 80, H - 250, 40, p.c2, { align: 'right', dir: 'rtl' }); for (let i = 0; i < 3; i++) U.t(['١٠ أماكن للتخييم', 'دليل العدة', 'قصص من البر'][i], W - 80, 480 + i * 80, 40, '#FFF', { align: 'right', dir: 'rtl', sh: 1 });
        if (m === 4) at(c, 180, 560, -.2, 1 + Math.sin(T * 3) * .04, () => { c.fillStyle = '#FF3B30'; c.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, r = i % 2 ? 110 : 140; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); U.t('خاص', 0, 0, 60, '#FFF'); });
        U.n('No.' + (m === 4 ? '100' : '10'), 80, H - 100, 34, '#FFF', { align: 'left' }); c.globalAlpha = 1;
      }],
      ['صورة مع موقع', 'Photo with place', [['دبوس', 'Pin'], ['شريط', 'Strip'], ['ختم', 'Stamp'], ['إحداثيات', 'Coordinates'], ['بطاقة', 'Card']], { t: { t1: ['المكان', ['الخيران', 'حايل', 'العلا', 'جبل حفيت', 'الوفرة']], t2: ['السطر الثاني', '28.63°N 48.38°E'] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), w = 720, h = 860;
        at(c, 0, -60, m === 2 ? .03 : 0, q, () => { drop(c, 40, .35); box(c, -w / 2 - 16, -h / 2 - 16, w + 32, h + 32, '#FFF', 24); nod(c); c.save(); c.beginPath(); rr(c, -w / 2, -h / 2, w, h, 14); c.clip(); pic(c, p, -w / 2, -h / 2, w, h); c.restore();
          if (m === 0) { const tw = wid(c, p.t1, p.font, 44) + 110; box(c, w / 2 - tw - 24, h / 2 - 104, tw, 80, 'rgba(255,255,255,.95)', 40); c.fillStyle = p.c2; c.beginPath(); c.arc(w / 2 - 70, h / 2 - 72, 20, PI * .82, PI * .18); c.lineTo(w / 2 - 70, h / 2 - 40); c.fill(); U.t(p.t1, w / 2 - 110, h / 2 - 64, 44, '#111', { align: 'right', dir: 'rtl' }); }
          else if (m === 1) { box(c, -w / 2, h / 2 - 120, w, 120, 'rgba(0,0,0,.65)', 0); U.t(p.t1, w / 2 - 40, h / 2 - 60, 54, '#FFF', { align: 'right', dir: 'rtl' }); ico(c, 'map-pin', -w / 2 + 60, h / 2 - 60, 50, p.c2, 2.6); }
          else if (m === 2) at(c, w / 2 - 170, h / 2 - 170, -.2, null, () => { c.globalAlpha = .9; ring(c, 0, 0, 130, p.c2, 10); ring(c, 0, 0, 105, p.c2, 3); U.t(p.t1, 0, 0, 50, p.c2); c.globalAlpha = 1; });
          else if (m === 3) { U.n(p.t2, 0, h / 2 - 60, 40, '#FFF', { sh: 1, font: 'Handjet' }); corners(c, -w / 2 + 30, -h / 2 + 30, w / 2 - 30, h / 2 - 30, 60, '#FFF', 6); }
          else { U.t(p.t1, 0, h / 2 + 90, 60, p.c1, { sh: 1 }); U.n(p.t2, 0, h / 2 + 160, 34, p.c2, { sh: 1 }); } });
      }],
      ['قبل وبعد صورة', 'Photo before/after', [['شق', 'Slider'], ['أبيض وأسود', 'B&W to colour'], ['باهت', 'Faded to vivid'], ['جنب بعض', 'Side by side'], ['دائرة', 'Circle reveal']], { full: 1, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const x = W / 2 + Math.sin(T * 1.1) * 320 * clamp(k.lt / .8, 0, 1);
        pic(c, p, 0, 0, W, H);
        const before = (clip) => { c.save(); clip(); c.clip(); c.filter = m === 2 ? 'saturate(.3) brightness(1.15) contrast(.8)' : 'grayscale(1)'; pic(c, p, 0, 0, W, H); c.filter = 'none'; c.restore(); };
        if (m === 3) { c.save(); c.beginPath(); c.rect(0, 0, W, H / 2); c.clip(); c.filter = 'grayscale(1)'; pic(c, p, 0, 0, W, H); c.filter = 'none'; c.restore(); seg(c, 0, H / 2, W, H / 2, '#FFF', 8); pill(c, 140, 80, 180, 70, 'rgba(0,0,0,.6)'); U.t('قبل', 140, 80, 38, '#FFF'); pill(c, 140, H / 2 + 80, 180, 70, p.c2); U.t('بعد', 140, H / 2 + 80, 38, over(p.c2)); return; }
        if (m === 4) { const r = 200 + (Math.sin(T) + 1) * 300; before(() => { c.beginPath(); c.rect(0, 0, W, H); c.arc(W / 2, H / 2, r, 0, TAU, true); }); ring(c, W / 2, H / 2, r, '#FFF', 8); return; }
        before(() => { c.beginPath(); c.rect(0, 0, x, H); });
        seg(c, x, 0, x, H, '#FFF', 8); disc(c, x, H / 2, 54, '#FFF'); ico(c, 'arrow-left', x - 16, H / 2, 36, '#111', 3); ico(c, 'arrow-right', x + 16, H / 2, 36, '#111', 3);
        pill(c, 140, 140, 180, 70, 'rgba(0,0,0,.6)'); U.t('قبل', 140, 140, 38, '#FFF'); pill(c, W - 140, 140, 180, 70, p.c2); U.t('بعد', W - 140, 140, 38, over(p.c2));
      }],
      ['صورة تنقلب', 'Flip card photo', [['قلب أفقي', 'Horizontal flip'], ['قلب عمودي', 'Vertical flip'], ['مع نص خلفي', 'Text on back'], ['دوران', 'Spin'], ['بطاقة لعب', 'Playing card']], { t: { t1: ['النص الخلفي', ['', '', 'المكان: الخيران', '', 'A']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const w = 560, h = 760, ph = m === 3 ? T * 1.6 : (Math.sin(T * 1.2) + 1) / 2 * PI, s = Math.cos(ph), back = s < 0;
        at(c, 0, -40, 0, null, () => { if (m === 1) c.scale(1, Math.abs(s) || .01); else c.scale(Math.abs(s) || .01, 1); drop(c, 40, .35);
          if (back) { box(c, -w / 2, -h / 2, w, h, p.c2, 30); nod(c); if (m === 4) { c.strokeStyle = over(p.c2); c.lineWidth = 6; rr(c, -w / 2 + 30, -h / 2 + 30, w - 60, h - 60, 20); c.stroke(); for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) disc(c, -w / 2 + 80 + i * 80, -h / 2 + 90 + j * 85, 10, hexA(over(p.c2), .4)); } else U.t(p.t1 || ' ', 0, 0, 56, over(p.c2), { max: w - 60 }); }
          else { box(c, -w / 2, -h / 2, w, h, '#FFF', 30); nod(c); c.save(); c.beginPath(); rr(c, -w / 2 + 20, -h / 2 + 20, w - 40, h - 40, 20); c.clip(); pic(c, p, -w / 2 + 20, -h / 2 + 20, w - 40, h - 40); c.restore(); if (m === 4) { U.t(p.t1, -w / 2 + 60, -h / 2 + 70, 60, '#C8102E', { font: 'Rubik' }); U.t(p.t1, w / 2 - 60, h / 2 - 70, 60, '#C8102E', { font: 'Rubik' }); } } });
      }],
      ['صورة بشكل', 'Shaped photo', [['قلب', 'Heart'], ['سداسي', 'Hexagon'], ['نجمة', 'Star'], ['قوس', 'Arch'], ['فقاعة', 'Blob']], { t: { t1: ['النص', ['أحبها', 'المغامرة', 'نجم الرحلة', 'البوابة', 'لحظة']] }, f: PF, d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), R = 330;
        const path = () => { c.beginPath(); if (m === 0) { c.moveTo(0, R * .9); c.bezierCurveTo(-R * 1.4, -R * .1, -R * .6, -R * 1.1, 0, -R * .45); c.bezierCurveTo(R * .6, -R * 1.1, R * 1.4, -R * .1, 0, R * .9); } else if (m === 1) poly(c, 6, R, 0); else if (m === 2) { for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? R * .5 : R; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); } else if (m === 3) { c.moveTo(-R * .8, R); c.lineTo(-R * .8, -R * .2); c.arc(0, -R * .2, R * .8, PI, TAU); c.lineTo(R * .8, R); c.closePath(); } else { for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = R * (1 + .08 * Math.sin(a * 3 + T * 2) + .05 * Math.cos(a * 5 - T)); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); } };
        at(c, 0, -60, 0, q, () => { c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 40; path(); c.fillStyle = '#FFF'; c.fill(); c.restore(); c.save(); path(); c.clip(); pic(c, p, -R * 1.2, -R * 1.2, R * 2.4, R * 2.4); c.restore(); path(); c.strokeStyle = p.c2; c.lineWidth = 14; c.stroke(); });
        c.globalAlpha = ease(k, .4, .5); U.t(p.t1, 0, 390, 64, p.c1, { sh: 1 }); c.globalAlpha = 1;
      }],
    ];
    fam(LG, 'My logo & photos', 'lg10_', LGE, { pal: GPAL, font: 'Changa', y: .45 });

    // ================================================================ سيارتي
    const CR = 'سيارتي', CPAL = [['#FFFFFF', '#E99320', '#0E1E25'], ['#FFFFFF', '#1FA3A8', '#0B2B2E'], ['#111111', '#F2C200', '#FFFFFF'], ['#F6E9CF', '#C1502E', '#2A1A0C'], ['#FFFFFF', '#B9F227', '#111111']];
    const VW = ['view', 'الصورة', 'sel', { side: 'من الجنب', front: 'من قدام', top: 'من فوق' }], VF = { f: [VW] }, vd = vs => v => ({ view: vs[v] || vs[0] });
    const car = (c, p, x, y, s, o) => G.KIT.car(c, p.view || 'side', x, y, p.view === 'top' ? s * .8 : p.view === 'front' ? s * .7 : s, o);
    const CRE = [
      ['خطوط سرعة', 'Speed streaks', [['خطوط', 'Streaks'], ['غبار', 'Dust'], ['ضبابية', 'Motion blur'], ['شرار', 'Sparks'], ['ريح', 'Wind lines']], Object.assign({ d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const bob = Math.sin(T * 30) * 3;
        if (m === 1) for (let i = 0; i < 30; i++) { const f = ((T * 1.5 + rnd(i)) % 1), x = 250 + f * 500, y = 80 - f * 100 * rnd(i + 1); c.fillStyle = rad(x, y, 60 + f * 160); c.fillRect(x - 220, y - 220, 440, 440); }
        else if (m === 3) for (let i = 0; i < 40; i++) { const f = (T * 2 + rnd(i)) % 1; seg(c, 300 + f * 400, 110 + (rnd(i) - .5) * 30, 330 + f * 400, 100 + (rnd(i) - .5) * 30, ['#FFB000', '#FF6A00'][i % 2], 4); }
        else for (let i = 0; i < 18; i++) { const y = -140 + rnd(i) * 280, L = 200 + rnd(i + 1) * 400, x = -800 + ((T * 1400 + rnd(i + 2) * 1600) % 1600); c.strokeStyle = hexA(m === 4 ? '#FFF' : p.c2, m === 4 ? .4 : .7); c.lineWidth = m === 4 ? 3 : 4 + rnd(i) * 8; c.lineCap = 'round'; c.beginPath(); if (m === 4) { c.moveTo(x, y); c.bezierCurveTo(x + L * .3, y - 20, x + L * .6, y + 20, x + L, y); } else { c.moveTo(x, y); c.lineTo(x + L, y); } c.stroke(); }
        if (m === 2) { c.globalAlpha = .25; for (let i = 1; i <= 4; i++) car(c, p, i * 40, bob, 700); c.globalAlpha = 1; }
        car(c, p, 0, bob, 700);
        function rad(x, y, r) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(210,170,110,.35)'); g.addColorStop(1, 'rgba(210,170,110,0)'); return g; }
      }],
      ['معرض', 'Showroom', [['سبوت لايت', 'Spotlight'], ['قاعدة تدور', 'Turntable'], ['أرضية لامعة', 'Reflection'], ['ستديو', 'Studio sweep'], ['نيون', 'Neon floor']], Object.assign({ d: vd(['side', 'side', 'side', 'front', 'side']) }, VF), (c, p, k, m, T, U) => {
        if (m === 0) { c.fillStyle = (() => { const g = c.createRadialGradient(0, 100, 0, 0, 100, 600); g.addColorStop(0, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); return g; })(); c.beginPath(); c.moveTo(-60, -700); c.lineTo(60, -700); c.lineTo(500, 200); c.lineTo(-500, 200); c.fill(); }
        if (m === 1) { c.fillStyle = '#222'; c.beginPath(); c.ellipse(0, 170, 460, 70, 0, 0, TAU); c.fill(); c.strokeStyle = p.c2; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 170, 460, 70, 0, 0, TAU); c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + T; disc(c, Math.cos(a) * 420, 170 + Math.sin(a) * 60, 6, p.c2); } }
        if (m === 2 || m === 4) { c.save(); c.translate(0, 340); c.scale(1, -1); c.globalAlpha = .25; car(c, p, 0, 0, 720); c.restore(); c.globalAlpha = 1; c.fillStyle = lin(c, 0, 170, 0, 500, 'rgba(0,0,0,0)', 'rgba(0,0,0,.8)'); c.fillRect(-540, 170, 1080, 400); if (m === 4) { seg(c, -500, 175, 500, 175, p.c2, 6); c.shadowColor = p.c2; c.shadowBlur = 40; seg(c, -500, 175, 500, 175, p.c2, 2); nod(c); } }
        if (m === 3) { c.fillStyle = lin(c, 0, -500, 0, 400, '#E8E8E8', '#BDBDBD'); c.fillRect(-540, -500, 1080, 900); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0, 220, 360, 40, 0, 0, TAU); c.fill(); }
        car(c, p, 0, 0, 720);
      }],
      ['بطاقة مواصفات', 'Spec card', [['جانبية', 'Side panel'], ['تحت', 'Below'], ['شبكة', 'Grid'], ['تقنية', 'Technical'], ['زجاج', 'Glass']], Object.assign({ t: { t1: ['الاسم', 'FJ Cruiser'], t2: ['البنود', 'المحرك|4.0L V6\nالقوة|260 hp\nالرفع|3 inch\nالكفرات|33"', 'a'] }, d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const R = rows(p.t2).slice(0, 4), q = ease(k, .2, .6);
        car(c, p, 0, m === 1 || m === 2 ? -220 : -300, 640);
        c.globalAlpha = q; U.n(p.t1, 0, m === 1 || m === 2 ? -20 : -40, 70, p.c1, { sh: 1 });
        R.forEach((r, i) => { const qq = ease(k, .4 + i * .12, .4); c.globalAlpha = qq; let x, y; if (m === 2) { x = (i % 2 ? -1 : 1) * 210; y = 120 + Math.floor(i / 2) * 170; } else { x = 0; y = 80 + i * 100; }
          if (m === 2) { glass(c, x - 190, y - 70, 380, 140, 24, .55); U.t(r[0], x, y - 30, 32, p.c2); U.n(r[1] || '', x, y + 22, 48, p.c1); }
          else { if (m === 4) glass(c, -400, y - 44, 800, 88, 20, .5); else if (m === 3) seg(c, -380, y + 44, 380, y + 44, hexA(p.c2, .5), 2, [6, 6]); U.t(r[0], 360, y, 40, p.c2, { align: 'right', dir: 'rtl', sh: m < 3 }); U.n(r[1] || '', -360, y, 44, p.c1, { align: 'left', sh: m < 3, font: m === 3 ? 'Handjet' : 'Rubik' }); } });
        c.globalAlpha = 1;
      }],
      ['اسم خلف السيارة', 'Name behind car', [['كبير', 'Giant'], ['مفرغ', 'Outline'], ['يتحرك', 'Scrolling'], ['ملون', 'Gradient'], ['ظل', 'Shadowed']], Object.assign({ t: { t1: ['الاسم', ['FJ', 'CRUISER', 'OVERLAND', 'FJ CRUISER', 'BEAST']] }, d: vd(['side']), font: 'Rubik' }, VF), (c, p, k, m, T, U) => {
        const q = ease(k, 0, .8), s = String(p.t1).toUpperCase();
        c.save(); c.font = G.H.F('Rubik', 360); c.textAlign = 'center'; c.textBaseline = 'middle';
        if (m === 2) { const w = c.measureText(s + '  ').width; c.fillStyle = hexA(p.c2, .9); for (let x = -((T * 200) % w) - w; x < 1100; x += w) c.fillText(s, x + w / 2 - 540 + 540, -60); }
        else { const g = m === 3 ? lin(c, -500, 0, 500, 0, p.c2, p.c1) : p.c2; c.globalAlpha = q; c.translate(0, (1 - q) * 100); if (m === 1) { c.strokeStyle = p.c2; c.lineWidth = 6; c.strokeText(s, 0, -60, 1040); } else { if (m === 4) { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillText(s, 20, -40, 1040); } c.fillStyle = g; c.fillText(s, 0, -60, 1040); } }
        c.restore(); car(c, p, 0, 40, 760);
      }],
      ['السيارة على الطريق', 'Car on road', [['طريق', 'Highway'], ['رمل', 'Sand'], ['جبل', 'Mountain'], ['ليل', 'Night'], ['غروب', 'Sunset']], Object.assign({ d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const sky = [['#7FC8F8', '#D6EFFF'], ['#F7C873', '#F9E2B0'], ['#8EC5FC', '#E0C3FC'], ['#0B1026', '#2B3A67'], ['#FF7E5F', '#FEB47B']][m], gr = ['#555', '#E2A65A', '#6B7A55', '#1A1A1A', '#4A3A30'][m];
        c.save(); c.beginPath(); rr(c, -480, -360, 960, 720, 40); c.clip(); c.fillStyle = lin(c, 0, -360, 0, 140, sky[0], sky[1]); c.fillRect(-480, -360, 960, 500);
        if (m === 3) for (let i = 0; i < 40; i++) disc(c, (rnd(i) - .5) * 960, -360 + rnd(i + 1) * 400, 2, '#FFF'); if (m === 4 || m === 1) disc(c, 200, 40, 90, m === 4 ? '#FFD27A' : '#FFF6D0');
        c.fillStyle = mix(gr, '#000', .2); c.beginPath(); c.moveTo(-480, 140); for (let x = -480; x <= 480; x += 40) c.lineTo(x, 140 - (m === 2 ? 160 : 40) * Math.abs(Math.sin(x * .006 + 2)) - ((x - T * 60) % 0)); c.lineTo(480, 140); c.fill();
        box(c, -480, 140, 960, 220, gr, 0); if (m === 0 || m === 3) for (let x = -480 - ((T * 600) % 160); x < 480; x += 160) box(c, x, 240, 80, 12, '#FFF', 4);
        car(c, p, 0, 70 + Math.sin(T * 25) * 2, 560); if (m === 3) { c.fillStyle = lin(c, -300, 0, -600, 0, 'rgba(255,240,180,.6)', 'rgba(255,240,180,0)'); c.beginPath(); c.moveTo(-250, 70); c.lineTo(-600, 20); c.lineTo(-600, 180); c.fill(); }
        c.restore(); c.strokeStyle = '#FFF'; c.lineWidth = 8; rr(c, -480, -360, 960, 720, 40); c.stroke();
      }],
      ['قطع التعديل', 'Mod callouts', [['خطوط', 'Leaders'], ['أرقام', 'Numbered'], ['بطاقات', 'Cards'], ['دوائر', 'Rings'], ['مخطط', 'Blueprint']], Object.assign({ t: { t1: ['البنود', 'سقف|-120|-150\nونش|330|30\nكفرات|200|120\nكشافات|-30|-130', 'a'] }, d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 5);
        if (m === 4) { c.fillStyle = '#123A6B'; c.fillRect(-540, -500, 1080, 1000); for (let i = -10; i <= 10; i++) { seg(c, i * 54, -500, i * 54, 500, 'rgba(255,255,255,.1)', 1); seg(c, -540, i * 54, 540, i * 54, 'rgba(255,255,255,.1)', 1); } c.globalAlpha = .9; car(c, p, 0, 0, 760); c.globalAlpha = 1; }
        else car(c, p, 0, 0, 760);
        R.forEach((r, i) => { const x = +r[1] || 0, y = +r[2] || 0, q = ease(k, .3 + i * .2, .4), ly = y < 0 ? -330 + i * 0 : 300, lx = x * 1.1; c.globalAlpha = q;
          if (m === 3) { ring(c, x, y, 40, p.c2, 6); ring(c, x, y, 40 + ((T * 40) % 30), hexA(p.c2, 1 - ((T * 40) % 30) / 30), 3); }
          else disc(c, x, y, 12, m === 4 ? '#FFF' : p.c2);
          seg(c, x, y, lx, ly, m === 4 ? '#FFF' : p.c1, 3);
          if (m === 2) { const w = wid(c, r[0], p.font, 38) + 50; box(c, lx - w / 2, ly - 34 + (y < 0 ? -40 : 40), w, 68, hexA(p.c3, .9), 14); U.t(r[0], lx, ly + (y < 0 ? -40 : 40), 38, p.c1); }
          else if (m === 1) { disc(c, lx, ly + (y < 0 ? -40 : 40), 34, p.c2); U.n(String(i + 1), lx, ly + (y < 0 ? -40 : 40), 38, over(p.c2)); U.t(r[0], lx, ly + (y < 0 ? -110 : 110), 34, p.c1, { sh: 1 }); }
          else U.t(r[0], lx, ly + (y < 0 ? -36 : 36), 42, m === 4 ? '#FFF' : p.c1, { sh: m !== 4 }); c.globalAlpha = 1; });
      }],
      ['كشف من الكراج', 'Garage reveal', [['باب يطلع', 'Roller door'], ['ستارة', 'Cover pull'], ['أنوار', 'Lights on'], ['دخان', 'Smoke'], ['شق نور', 'Light slit']], Object.assign({ d: vd(['front', 'side', 'front', 'front', 'front']) }, VF), (c, p, k, m, T, U) => {
        const f = E.inOut(clamp((k.lt - .3) / 1.4, 0, 1));
        if (m === 2) { const on_ = k.lt > .5 ? (k.lt < 1 ? (Math.floor(k.lt * 12) % 2) : 1) : 0; c.fillStyle = `rgba(0,0,0,${.85 - on_ * .85})`; car(c, p, 0, 60, 640); c.fillRect(-540, -500, 1080, 1000); if (on_) { [-1, 1].forEach(s => { c.fillStyle = (() => { const g = c.createRadialGradient(s * 160, 60, 0, s * 160, 60, 200); g.addColorStop(0, 'rgba(255,250,220,.9)'); g.addColorStop(1, 'rgba(255,250,220,0)'); return g; })(); c.fillRect(s * 160 - 200, -140, 400, 400); }); } return; }
        car(c, p, 0, 60, 640);
        if (m === 0) { box(c, -420, -360, 840, 720 * (1 - f), '#5A5F63', 0); for (let y = -360; y < -360 + 720 * (1 - f); y += 40) seg(c, -420, y, 420, y, 'rgba(0,0,0,.35)', 4); c.strokeStyle = '#333'; c.lineWidth = 30; c.strokeRect(-435, -375, 870, 750); }
        else if (m === 1) { c.fillStyle = '#3A3F44'; c.beginPath(); c.moveTo(-460 + 920 * f, -300); c.quadraticCurveTo(-200 + 920 * f, -340, 460, -320); c.lineTo(460, 340); c.quadraticCurveTo(0 + 920 * f * .5, 300, -460 + 920 * f, 340); c.fill(); }
        else if (m === 3) { for (let i = 0; i < 20; i++) { const x = (rnd(i) - .5) * 1000, y = 100 + (rnd(i + 1) - .5) * 400, r = 300 * (1 - f * .8); c.fillStyle = (() => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(220,220,220,${.5 * (1 - f)})`); g.addColorStop(1, 'rgba(220,220,220,0)'); return g; })(); c.fillRect(x - r, y - r, 2 * r, 2 * r); } }
        else { c.fillStyle = '#000'; c.fillRect(-540, -500, 1080, 500 - 400 * f); c.fillRect(-540, 400 * f, 1080, 600); c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(-540, -100 - 400 * f * .0, 1080, 4); }
      }],
      ['مخطط هندسي', 'Blueprint', [['أزرق', 'Blue'], ['أبيض', 'White'], ['خطوط', 'Lines only'], ['مع أبعاد', 'Dimensions'], ['يمسح', 'Scan']], Object.assign({ t: { t1: ['الاسم', 'FJ CRUISER'], t2: ['الطول', '4.67 m'], t3: ['الارتفاع', '1.83 m'] }, d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const bg = m === 1 ? '#F4F1EA' : '#123A6B', ink = m === 1 ? '#123A6B' : '#FFFFFF';
        if (m !== 2) { box(c, -480, -440, 960, 880, bg, 10); for (let i = -9; i <= 9; i++) { seg(c, i * 50, -440, i * 50, 440, hexA(ink, .12), 1); seg(c, -480, i * 48, 480, i * 48, hexA(ink, .12), 1); } }
        c.save(); if (m === 4) { const y = -440 + ((T * 300) % 880); c.beginPath(); c.rect(-480, -440, 960, y + 440); c.clip(); }
        c.globalAlpha = .85; car(c, p, 0, -20, 720); c.restore(); c.globalAlpha = 1;
        if (m === 4) { const y = -440 + ((T * 300) % 880); seg(c, -480, y, 480, y, p.c2, 4); }
        const g = grow(k, .3, 1); seg(c, -360, 220, -360 + 720 * g, 220, ink, 3); seg(c, -360, 200, -360, 240, ink, 3); seg(c, 360, 200, 360, 240, ink, 3); U.n(p.t2, 0, 260, 34, ink);
        if (m === 3 || m === 0) { seg(c, 420, -200, 420, -200 + 380 * g, ink, 3); U.n(p.t3, 420, -240, 30, ink); }
        U.n(p.t1, -300, -380, 40, ink, { align: 'left' }); box(c, 200, 330, 260, 90, 'rgba(0,0,0,0)', 0); c.strokeStyle = ink; c.lineWidth = 3; c.strokeRect(200, 330, 260, 90); U.n('SCALE 1:20', 330, 375, 28, ink);
      }],
      ['للبيع', 'For sale', [['ملصق', 'Sticker'], ['سعر', 'Price'], ['بطاقة', 'Listing card'], ['تم البيع', 'Sold'], ['مزاد', 'Auction']], Object.assign({ t: { t1: ['السعر', ['للبيع', '6,500 KD', 'FJ 2020', 'تم البيع', 'المزايدة تبدا']], t2: ['السطر الثاني', ['اتصل', 'قابل للتفاوض', '120,000 km', '', '4,000 KD']] }, d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        car(c, p, 0, -60, 720); const q = bk(k, .3, .5);
        if (m === 2) { at(c, 0, 280, 0, q, () => { glass(c, -420, -110, 840, 220, 30, .65); U.t(p.t1, 360, -40, 56, p.c1, { align: 'right', dir: 'ltr' }); U.n(p.t2, 360, 40, 40, p.c2, { align: 'right' }); box(c, -380, -50, 220, 100, p.c2, 50); U.t('تفاصيل', -270, 0, 40, over(p.c2)); }); return; }
        if (m === 3) { at(c, 0, -60, -.25, 2 - clamp(q, 0, 1), () => { c.globalAlpha = clamp(q, 0, 1); c.strokeStyle = '#FF3B30'; c.lineWidth = 16; rr(c, -300, -100, 600, 200, 20); c.stroke(); U.t(p.t1, 0, 0, 110, '#FF3B30'); c.globalAlpha = 1; }); return; }
        if (m === 4) { at(c, 0, 260, 0, q, () => { box(c, -360, -100, 720, 200, '#111', 20); U.t(p.t1, 0, -40, 44, '#FFF'); U.n(p.t2, 0, 40, 70, p.c2); }); ico(c, 'hammer', 330, -300, 90, p.c2, 2.4); return; }
        at(c, m === 0 ? 280 : 0, m === 0 ? -260 : 260, m === 0 ? .15 : 0, q, () => { if (m === 0) { box(c, -170, -90, 340, 180, '#F2C200', 16); c.strokeStyle = '#111'; c.lineWidth = 6; rr(c, -155, -75, 310, 150, 10); c.stroke(); U.t(p.t1, 0, -20, 64, '#111'); U.t(p.t2, 0, 40, 32, '#111'); } else { U.n(p.t1, 0, 0, 120, p.c1, { sh: 1 }); U.t(p.t2, 0, 90, 44, p.c2, { sh: 1 }); } });
      }],
      ['أنوار السيارة', 'Headlights', [['أنوار', 'Low beam'], ['عالي', 'High beam'], ['كشافات', 'Light bar'], ['فلاش', 'Flash'], ['ضباب', 'Fog']], Object.assign({ d: vd(['front']) }, VF), (c, p, k, m, T, U) => {
        const on_ = m === 3 ? (Math.sin(T * 8) > 0 ? 1 : 0) : clamp((k.lt - .3) / .4, 0, 1);
        c.fillStyle = `rgba(0,0,0,${.55})`; c.fillRect(-540, -500, 1080, 1000);
        car(c, p, 0, 0, 640);
        if (m === 4) { c.globalAlpha = .5 * on_; for (let i = 0; i < 10; i++) { const x = (rnd(i) - .5) * 900, y = 100 + rnd(i + 1) * 200, r = 260; c.fillStyle = (() => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,245,210,.4)'); g.addColorStop(1, 'rgba(255,245,210,0)'); return g; })(); c.fillRect(x - r, y - r, 2 * r, 2 * r); } c.globalAlpha = 1; }
        c.globalCompositeOperation = 'screen'; c.globalAlpha = on_;
        const pts = m === 2 ? [[-180, -190], [-90, -190], [0, -190], [90, -190], [180, -190]] : p.view === 'side' ? [[-300, -10]] : [[-170, 0], [170, 0]];
        pts.forEach(([x, y]) => { const r = m === 1 ? 360 : m === 2 ? 180 : 240; c.fillStyle = (() => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(.25, 'rgba(255,250,220,.7)'); g.addColorStop(1, 'rgba(255,250,220,0)'); return g; })(); c.fillRect(x - r, y - r, 2 * r, 2 * r); if (m === 1) { c.fillStyle = lin(c, x, y, x, y + 600, 'rgba(255,250,220,.35)', 'rgba(255,250,220,0)'); c.beginPath(); c.moveTo(x - 30, y); c.lineTo(x + 30, y); c.lineTo(x * 2.4 + 200, y + 600); c.lineTo(x * 2.4 - 200, y + 600); c.fill(); } });
        c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
      }],
      ['مسار من فوق', 'Top-down route', [['منقط', 'Dotted'], ['خط ملون', 'Line'], ['منعطف', 'Turn'], ['دوران', 'Roundabout'], ['ركن', 'Parking']], Object.assign({ d: vd(['top']) }, VF), (c, p, k, m, T, U) => {
        const t = clamp(k.lt / (k.d - .3), 0, 1), P = u => m === 2 ? (u < .5 ? [0, 400 - u * 2 * 400] : [(u - .5) * 2 * 400, 0]) : m === 3 ? [Math.cos(u * PI * 1.5 + PI / 2) * 250, Math.sin(u * PI * 1.5 + PI / 2) * 250] : m === 4 ? [u < .7 ? 0 : (u - .7) / .3 * 200, 400 - Math.min(u, .7) / .7 * 450] : [Math.sin(u * 4) * 120, 420 - u * 840];
        if (m === 3) { ring(c, 0, 0, 250, '#555', 140); disc(c, 0, 0, 160, '#4CAF50'); } else if (m === 4) { for (let i = 0; i < 4; i++) { seg(c, 120 + i * 0, -300 + i * 180, 400, -300 + i * 180, '#FFF', 6); } }
        c.strokeStyle = p.c2; c.lineWidth = m === 1 ? 14 : 8; c.lineCap = 'round'; if (m === 0) c.setLineDash([2, 26]); c.beginPath(); for (let u = 0; u <= t; u += .01) c.lineTo(...P(u)); c.stroke(); c.setLineDash([]);
        const [x, y] = P(t), [x0, y0] = P(Math.max(0, t - .01)); at(c, x, y, Math.atan2(y - y0, x - x0) + PI / 2, null, () => G.KIT.car(c, 'top', 0, 0, 260, { plain: 0 }));
      }],
      ['عداد سرعة سيارتي', 'My car speedo', [['عداد', 'Dial'], ['رقمي', 'Digital'], ['شريط', 'Bar'], ['تسارع ٠-١٠٠', '0-100 timer'], ['مع السيارة', 'With car']], Object.assign({ t: { n: ['السرعة', [120, 140, 100, 100, 90]] }, d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const v = (+p.n || 0) * grow(k, .2, m === 3 ? 2 : 1.6) + Math.sin(T * 9) * .6;
        if (m === 4) car(c, p, 0, -220, 560);
        const cy = m === 4 ? 200 : 0;
        if (m === 1) { box(c, -330, cy - 140, 660, 280, '#0B0F0E', 30); U.n(String(Math.round(v)), 60, cy, 190, p.c2, { font: 'Handjet', glow: p.c2 }); U.t('كم/س', -220, cy + 50, 40, hexA(p.c2, .8)); return; }
        if (m === 2) { for (let i = 0; i < 24; i++) box(c, -440 + i * 37, cy - 40, 30, 80, i / 24 < v / 200 ? (i > 18 ? '#FF3B30' : p.c2) : 'rgba(255,255,255,.15)', 6); U.n(Math.round(v) + ' km/h', 0, cy - 120, 70, p.c1, { sh: 1 }); return; }
        if (m === 3) { const tt = Math.min(k.lt * 2.2, 9.9); U.n(tt.toFixed(1) + 's', 0, cy - 60, 170, p.c1, { sh: 1, font: 'Handjet' }); U.t('من ٠ إلى ١٠٠', 0, cy + 70, 48, p.c2, { sh: 1 }); box(c, -380, cy + 140, 760, 20, 'rgba(255,255,255,.2)', 10); box(c, -380, cy + 140, 760 * Math.min(1, v / 100), 20, p.c2, 10); return; }
        const a0 = PI * .75, sp = PI * 1.5, f = clamp(v / 220, 0, 1); disc(c, 0, cy, 250, 'rgba(0,0,0,.6)'); ring(c, 0, cy, 230, hexA(p.c1, .2), 16, a0, a0 + sp); ring(c, 0, cy, 230, p.c2, 16, a0, a0 + sp * f); for (let i = 0; i <= 11; i++) { const a = a0 + sp * i / 11; seg(c, Math.cos(a) * 200, cy + Math.sin(a) * 200, Math.cos(a) * 180, cy + Math.sin(a) * 180, '#FFF', 4); U.n(String(i * 20), Math.cos(a) * 150, cy + Math.sin(a) * 150, 28, '#FFF'); } const a = a0 + sp * f; seg(c, 0, cy, Math.cos(a) * 190, cy + Math.sin(a) * 190, '#FF3B30', 8); disc(c, 0, cy, 18, '#FFF'); U.n(String(Math.round(v)), 0, cy + 120, 70, '#FFF');
      }],
      ['ظل السيارة', 'Silhouette fill', [['يمتلي', 'Fill up'], ['خط', 'Outline'], ['لون', 'Colour fill'], ['نيون', 'Neon edge'], ['ظل', 'Shadow']], Object.assign({ d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const f = E.inOut(clamp((k.lt - .2) / 1.4, 0, 1)), S = 760;
        if (m === 4) { c.save(); c.filter = 'brightness(0)'; c.globalAlpha = .6; c.translate(30, 30); car(c, p, 0, 0, S); c.restore(); car(c, p, 0, 0, S); return; }
        c.save(); c.filter = 'brightness(0) invert(1)'; c.globalAlpha = m === 1 || m === 3 ? .25 : .2; car(c, p, 0, 0, S); c.restore();
        if (m === 3) { c.save(); c.shadowColor = p.c2; c.shadowBlur = 30; c.filter = 'brightness(0) invert(1)'; c.globalAlpha = .5 + .5 * Math.sin(T * 3); car(c, p, 0, 0, S); c.restore(); }
        c.save(); c.beginPath(); c.rect(-540, 300 - 600 * f, 1080, 600 * f + 10); c.clip(); if (m === 2) { car(c, p, 0, 0, S); c.globalCompositeOperation = 'source-atop'; c.fillStyle = hexA(p.c2, .55); c.fillRect(-540, -400, 1080, 800); } else car(c, p, 0, 0, S); c.restore();
        if (m === 0 || m === 2) seg(c, -480, 300 - 600 * f, 480, 300 - 600 * f, p.c2, 4);
      }],
      ['السيارة تلف', 'Car turntable', [['من الجنب لقدام', 'Side to front'], ['قدام لفوق', 'Front to top'], ['ثلاث صور', 'Three views'], ['قلب', 'Flip'], ['شبكة', 'Grid of views']], Object.assign({ d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const views = m === 1 ? ['front', 'top'] : m === 2 || m === 4 ? ['side', 'front', 'top'] : ['side', 'front'];
        if (m === 4) { views.forEach((v, i) => { const q = bk(k, i * .2, .45); at(c, 0, (i - 1) * 380, 0, q, () => { glass(c, -360, -170, 720, 340, 30, .45); G.KIT.car(c, v, 0, 0, v === 'side' ? 560 : v === 'top' ? 300 : 300); }); }); return; }
        const per = 1.4, i = Math.floor(T / per) % views.length, f = (T % per) / per, sx = f > .8 ? Math.cos((f - .8) / .2 * PI / 2) : f < .2 && T > per ? Math.sin(f / .2 * PI / 2) : 1;
        if (m === 2) { views.forEach((v, j) => { c.globalAlpha = j === i ? 1 : .3; G.KIT.car(c, v, (1 - j) * 330, 330, 260); }); c.globalAlpha = 1; }
        at(c, 0, m === 2 ? -120 : 0, 0, null, () => { c.scale(Math.max(.02, sx), m === 3 ? Math.max(.02, sx) : 1); const v = views[i]; G.KIT.car(c, v, 0, 0, v === 'side' ? 760 : v === 'top' ? 420 : 520); });
      }],
      ['عد تنازلي للبناء', 'Build countdown', [['أيام', 'Days'], ['نسبة', 'Percent'], ['مراحل', 'Stages'], ['قريباً', 'Coming soon'], ['قطع', 'Parts']], Object.assign({ t: { n: ['الرقم', [14, 75, 3, 7, 12]], t1: ['النص', ['يوم على التسليم', 'اكتمل البناء', 'المرحلة', 'قريباً', 'قطعة باقية']] }, d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const v = +p.n || 0; c.save(); c.filter = m === 3 ? 'brightness(.25)' : 'none'; car(c, p, 0, -200, 640); c.restore();
        if (m === 1) { const f = clamp(v / 100, 0, 1) * grow(k, .2, 1.4); box(c, -400, 120, 800, 40, 'rgba(255,255,255,.2)', 20); box(c, -400, 120, 800 * f, 40, p.c2, 20); U.n(Math.round(f * 100) + '%', 0, 240, 100, p.c1, { sh: 1 }); U.t(p.t1, 0, 330, 46, p.c2, { sh: 1 }); return; }
        if (m === 2) { ['تفكيك', 'رفع', 'كفرات', 'كهرباء', 'تسليم'].forEach((s, i) => { const x = 400 - i * 200, on_ = i < v; disc(c, x, 160, 34, on_ ? p.c2 : 'rgba(255,255,255,.2)'); if (on_) ico(c, 'check', x, 160, 34, over(p.c2), 4); U.t(s, x, 230, 34, on_ ? p.c1 : hexA(p.c1, .5), { sh: 1 }); if (i < 4) seg(c, x - 34, 160, x - 166, 160, on_ && i < v - 1 ? p.c2 : 'rgba(255,255,255,.2)', 6); }); return; }
        if (m === 3) { c.save(); c.font = G.H.F('Rubik', 60); c.textAlign = 'center'; c.letterSpacing = '24px'; c.fillStyle = p.c2; c.fillText('COMING SOON', 12, 160); c.restore(); U.t(p.t1, 0, 260, 70, p.c1, { sh: 1 }); return; }
        U.n(String(Math.max(0, Math.round(v + (1 - grow(k, .1, 1.2)) * 20))), 0, 180, 220, p.c1, { sh: 1 }); U.t(p.t1, 0, 330, 54, p.c2, { sh: 1 }); if (m === 4) ico(c, 'wrench', -260, 180, 90, p.c2, 2.4);
      }],
      ['غبار خلف السيارة', 'Dust trail', [['غبار', 'Dust cloud'], ['رمل يطير', 'Sand spray'], ['دخان', 'Smoke'], ['ماي', 'Water splash'], ['طين', 'Mud']], Object.assign({ d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const col = [[210, 170, 110], [226, 166, 90], [200, 200, 200], [120, 190, 230], [110, 80, 50]][m];
        for (let i = 0; i < 40; i++) { const f = (T * (m === 1 || m === 3 ? 1.8 : 1) + rnd(i)) % 1, x = 260 + f * (m === 3 ? 400 : 700), y = 120 - f * (m === 3 ? 260 * Math.sin(f * PI) : 140) * rnd(i + 1) - (m === 3 ? 0 : f * 60), r = m === 1 || m === 3 || m === 4 ? 8 + rnd(i) * 14 : 40 + f * 200;
          if (m === 1 || m === 3 || m === 4) disc(c, x, y, r * (1 - f * .5), `rgba(${col},${(1 - f) * .9})`); else { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${.5 * (1 - f)})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } }
        car(c, p, 0, Math.sin(T * 28) * 3, 720);
      }],
      ['لوحة السيارة', 'Number plate', [['كويتية', 'Kuwait style'], ['أوروبية', 'Euro style'], ['مع اسم', 'Custom text'], ['تكبير', 'Zoom on plate'], ['قديمة', 'Vintage']], Object.assign({ t: { t1: ['الرقم', ['12 / 34567', 'FJ 2020', 'OVERLAND', '7 / 777', 'K 1966']] }, d: vd(['front']) }, VF), (c, p, k, m, T, U) => {
        const q = bk(k, .3, .5);
        if (m !== 3) car(c, p, 0, -200, 560);
        at(c, 0, m === 3 ? 0 : 200, 0, m === 3 ? 1 + q * .6 : q, () => { const w = 520, h = 140; drop(c, 20, .35);
          if (m === 1) { box(c, -w / 2, -h / 2, w, h, '#F6D200', 14); box(c, -w / 2, -h / 2, 70, h, '#1A3FA0', 14); U.n(p.t1, 30, 4, 80, '#111', { font: 'Rubik' }); }
          else if (m === 4) { box(c, -w / 2, -h / 2, w, h, '#111', 14); c.strokeStyle = '#DDD'; c.lineWidth = 6; rr(c, -w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 10); c.stroke(); U.n(p.t1, 0, 4, 76, '#EEE', { font: 'Rubik' }); }
          else { box(c, -w / 2, -h / 2, w, h, '#FFFFFF', 14); c.strokeStyle = '#111'; c.lineWidth = 6; rr(c, -w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 10); c.stroke(); box(c, w / 2 - 110, -h / 2 + 8, 102, h - 16, m === 2 ? p.c2 : '#C8102E', 8); U.t(m === 2 ? 'FJ' : 'الكويت', w / 2 - 59, 0, 32, '#FFF'); U.n(p.t1, -50, 4, 72, '#111', { font: 'Rubik' }); } nod(c); });
      }],
      ['بطاقة سيارتي', 'My car card', [['حساب', 'Profile'], ['بطاقة لاعب', 'Trading card'], ['ID', 'ID card'], ['ملصق', 'Sticker'], ['شهادة', 'Certificate']], Object.assign({ t: { t1: ['الاسم', 'الوحش'], t2: ['السطر الثاني', 'FJ Cruiser 2020'] }, d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5);
        at(c, 0, 0, m === 3 ? -.06 : 0, q, () => {
          if (m === 1) { box(c, -330, -460, 660, 920, '#C9A24A', 30); box(c, -300, -430, 600, 860, mix(p.c2, '#000', .3), 20); box(c, -270, -340, 540, 360, 'rgba(255,255,255,.15)', 10); car(c, p, 0, -160, 480); U.t(p.t1, 0, 100, 70, '#FFF'); U.n(p.t2, 0, 170, 32, '#FFE29A'); [['قوة', 92], ['رمل', 88], ['صخر', 80]].forEach(([s, v], i) => { U.t(s, 180, 250 + i * 60, 32, '#FFF', { align: 'right', dir: 'rtl' }); box(c, -220, 236 + i * 60, 300, 24, 'rgba(255,255,255,.2)', 12); box(c, -220, 236 + i * 60, 3 * v * grow(k, .4, 1), 24, '#FFE29A', 12); }); U.n('92', -230, -400, 70, '#FFE29A'); return; }
          if (m === 2) { box(c, -460, -280, 920, 560, '#F4F1EA', 30); box(c, -460, -280, 920, 90, p.c2, 30); box(c, -460, -220, 920, 30, p.c2, 0); U.n('VEHICLE ID', 0, -235, 40, over(p.c2)); box(c, 60, -140, 360, 260, '#DDD', 10); car(c, p, 240, -10, 330); U.t(p.t1, 0, -80, 56, '#111', { align: 'right', dir: 'rtl' }); U.n(p.t2, 0, -10, 32, '#555', { align: 'right' }); for (let i = 0; i < 26; i++) box(c, -420 + i * 15, 170, rnd(i) > .5 ? 8 : 4, 70, '#111', 0); return; }
          if (m === 4) { box(c, -460, -320, 920, 640, '#FBF6E8', 10); c.strokeStyle = '#C9A24A'; c.lineWidth = 10; rr(c, -440, -300, 880, 600, 6); c.stroke(); U.t('شهادة', 0, -230, 60, '#7A5A1A', { font: 'Aref Ruqaa' }); car(c, p, 0, -40, 420); U.t(p.t1, 0, 140, 66, '#2A1A0C', { font: 'Aref Ruqaa' }); U.n(p.t2, 0, 210, 32, '#7A5A1A'); ring(c, 320, 220, 60, '#C8102E', 10); return; }
          if (m === 3) { box(c, -400, -280, 800, 560, '#FFF', 60); box(c, -380, -260, 760, 520, p.c2, 50); car(c, p, 0, -40, 600); U.t(p.t1, 0, 190, 70, over(p.c2)); return; }
          glass(c, -420, -320, 840, 640, 40, .6); car(c, p, 0, -100, 600); U.t(p.t1, 0, 130, 70, p.c1); U.n(p.t2, 0, 200, 36, p.c2); box(c, -160, 240, 320, 70, p.c2, 35); U.t('تابع الرحلة', 0, 275, 34, over(p.c2)); });
      }],
      ['قياس الأبعاد', 'Size check', [['ارتفاع', 'Height'], ['عرض', 'Width'], ['طول', 'Length'], ['تحت السيارة', 'Ground clearance'], ['كلها', 'All']], Object.assign({ t: { t1: ['القيمة', ['1.83 m', '1.90 m', '4.67 m', '24 cm', '']] }, d: v => ({ view: ['side', 'front', 'side', 'front', 'side'][v] }) }, VF), (c, p, k, m, T, U) => {
        const g = grow(k, .3, .9); car(c, p, 0, 0, 700);
        const dim = (x0, y0, x1, y1, txt, ox, oy) => { const x = x0 + (x1 - x0) * g, y = y0 + (y1 - y0) * g; seg(c, x0, y0, x, y, p.c2, 5); const a = Math.atan2(y1 - y0, x1 - x0); [[x0, y0, a + PI], [x, y, a]].forEach(([px, py, an]) => { c.fillStyle = p.c2; c.beginPath(); c.moveTo(px + Math.cos(an) * 20, py + Math.sin(an) * 20); c.lineTo(px + Math.cos(an + 2.5) * 20, py + Math.sin(an + 2.5) * 20); c.lineTo(px + Math.cos(an - 2.5) * 20, py + Math.sin(an - 2.5) * 20); c.fill(); }); c.globalAlpha = g; const w = wid(c, txt, 'Rubik', 40) + 40; box(c, (x0 + x1) / 2 + ox - w / 2, (y0 + y1) / 2 + oy - 32, w, 64, hexA(p.c3, .85), 12); U.n(txt, (x0 + x1) / 2 + ox, (y0 + y1) / 2 + oy, 40, p.c1); c.globalAlpha = 1; };
        if (m === 0 || m === 4) dim(400, 170, 400, -180, m === 4 ? '1.83 m' : p.t1, 90, 0);
        if (m === 1) dim(-260, 240, 260, 240, p.t1, 0, 60);
        if (m === 2 || m === 4) dim(-360, 240, 360, 240, m === 4 ? '4.67 m' : p.t1, 0, 60);
        if (m === 3) { seg(c, -360, 170, 360, 170, hexA(p.c1, .5), 3, [10, 10]); dim(0, 170, 0, 90, p.t1, 140, 0); }
      }],
      ['السيارة بإطار', 'Car badge frame', [['دائرة', 'Circle'], ['سداسي', 'Hexagon'], ['قوس', 'Arch'], ['تذكرة', 'Ticket'], ['ختم', 'Stamp']], Object.assign({ t: { t1: ['الاسم', ['FJ CRUISER', 'OVERLAND', 'الوحش', 'TRIP 2026', 'EST. 2020']] }, d: vd(['side']) }, VF), (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), R = 360;
        const path = () => { c.beginPath(); if (m === 0 || m === 4) c.arc(0, 0, R, 0, TAU); else if (m === 1) poly(c, 6, R, PI / 6); else if (m === 2) { c.moveTo(-R * .85, R * .8); c.lineTo(-R * .85, -R * .1); c.arc(0, -R * .1, R * .85, PI, TAU); c.lineTo(R * .85, R * .8); c.closePath(); } else { rr(c, -R * 1.2, -R * .7, R * 2.4, R * 1.4, 40); } };
        at(c, 0, 0, m === 4 ? -.08 : 0, q, () => {
          c.save(); path(); c.fillStyle = hexA(p.c3, .85); c.fill(); c.clip(); c.fillStyle = lin(c, 0, -R, 0, R, hexA(p.c2, .35), hexA(p.c2, 0)); c.fillRect(-R * 1.3, -R, R * 2.6, R * 2); c.restore();
          path(); c.strokeStyle = p.c2; c.lineWidth = 14; c.stroke();
          if (m === 4) { ring(c, 0, 0, R - 34, p.c2, 4); for (let i = 0; i < 48; i++) { const a = i / 48 * TAU; disc(c, Math.cos(a) * (R + 26), Math.sin(a) * (R + 26), 6, p.c2); } }
          if (m === 3) { [-1, 1].forEach(s => ring(c, s * R * 1.2, 0, 40, p.c2, 10, s > 0 ? PI / 2 : -PI / 2, s > 0 ? PI * 1.5 : PI / 2)); seg(c, -R * .9, R * .45, R * .9, R * .45, hexA(p.c1, .4), 4, [14, 10]); }
          car(c, p, 0, m === 3 ? -40 : -20, m === 3 ? 640 : 560);
          U.n(String(p.t1), 0, m === 3 ? R * .58 : R * .55, 54, p.c1, { font: AR.test(p.t1) ? p.font : 'Rubik' }); });
      }],
    ];
    fam(CR, 'My car', 'cr10_', CRE, { pal: CPAL, font: 'Changa', y: .5 });
  }
  if (typeof module === 'object' && module.exports) module.exports = add; else self.MontajiGFX.extend(add);
})();
