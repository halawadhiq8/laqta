/* لقطة — الدفعة ١٠: ١٠٠ زيادة لـ «نصوص وعناوين» و«أرقام وبيانات» و«قوائم ومقارنات» */
(function () {
  function add(G) {
    const K = G.K7, { box, drop, nod, at, disc, ring, lin, seg, poly, ico, over, mix, clipR, wid, TAU } = K, { clamp, E, hexA, rr, rnd } = G.H, { fam, rows, words, AR, pad, f1, sm, wob, corners, pill, glass } = G.K10, PI = Math.PI;
    const num = s => { const v = parseFloat(String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d.\-]/g, '')); return isNaN(v) ? 0 : v; }, fmt = (v, d) => (d ? v.toFixed(d) : Math.round(v).toLocaleString('en-US'));
    const grow = (k, a, d) => E.out(clamp((k.lt - (a || 0)) / (d || 1.4), 0, 1)), ease = (k, a, d) => E.inOut(clamp((k.lt - a) / d, 0, 1));
    const TPAL = [['#FFFFFF', '#E99320', '#0E1E25'], ['#FFF3DE', '#1FA3A8', '#16120C'], ['#FFFFFF', '#FF4FA3', '#22D3EE'], ['#111111', '#F2C14E', '#FFFFFF'], ['#F6E9CF', '#D6452B', '#2A1A0C']];

    // ================================================================ نصوص وعناوين
    const TT = 'نصوص وعناوين';
    const TTE = [
      ['كشف بقناع', 'Mask reveal', [['من تحت', 'From below'], ['من فوق', 'From above'], ['من النص', 'Split'], ['مسح جانبي', 'Side wipe'], ['كلمة كلمة', 'Word by word']], { t: { t1: ['العنوان', ['يوم في البر', 'الطريق للجبل', 'أول كشتة', 'خلف الكواليس', 'لحظات ما تنعاد']], t2: ['السطر الثاني', 'ديسمبر ٢٠٢٦'] }, font: ['Changa', 'Lalezar', 'Rubik', 'El Messiri', 'Cairo'] }, (c, p, k, m, T, U) => {
        const z = 130, q = ease(k, .1, .7), w = wid(c, p.t1, p.font, z) + 40;
        c.save(); c.beginPath(); c.rect(-w / 2 - 20, -z * .8, w + 40, z * 1.6); c.clip();
        if (m === 0 || m === 1) U.t(p.t1, 0, (1 - q) * z * 1.4 * (m ? -1 : 1), z, p.c1);
        else if (m === 2) { c.save(); c.beginPath(); c.rect(-w, -z, w * 2, z); c.clip(); U.t(p.t1, 0, (1 - q) * z, z, p.c1); c.restore(); c.save(); c.beginPath(); c.rect(-w, 0, w * 2, z); c.clip(); U.t(p.t1, 0, -(1 - q) * z, z, p.c1); c.restore(); }
        else if (m === 3) { const x = -w / 2 + w * q; c.save(); c.beginPath(); c.rect(-w / 2 - 20, -z, x + w / 2 + 20, z * 2); c.clip(); U.t(p.t1, 0, 0, z, p.c1); c.restore(); if (q < 1) box(c, x - 10, -z * .7, 20, z * 1.4, p.c2, 4); }
        else words(c, p.t1, p.font, z).forEach(o => { const qq = ease(k, .1 + o.i * .12, .5); U.t(o.w, o.x, (1 - qq) * z * 1.3, z, p.c1); });
        c.restore();
        const q2 = ease(k, .6, .5); seg(c, -w / 2 * q2, z * .85, w / 2 * q2, z * .85, p.c2, 6); c.globalAlpha = q2; U.t(p.t2, 0, z * .85 + 60, 44, hexA(p.c1, .8)); c.globalAlpha = 1;
      }],
      ['كلمة تبرز', 'Word pop', [['قفز', 'Pop'], ['انزلاق', 'Slide'], ['تكبير', 'Zoom'], ['تمييز الحالية', 'Current word'], ['آلة كاتبة', 'Typewriter']], { t: { t1: ['النص', ['كل شي يبدا بخطوة وحدة', 'السالفة مو بالوصول', 'خلك قريب من الطبيعة', 'قل لي وين نروح', 'الليلة بنخيم هني']] }, font: ['Cairo', 'Changa', 'Lalezar', 'Rubik', 'IBM Plex Sans Arabic'] }, (c, p, k, m, T, U) => {
        const z = 92, W0 = words(c, p.t1, p.font, z), n = W0.length, per = Math.min(.35, (k.d - 1.2) / Math.max(1, n));
        if (m === 4) { const s = U.type(p.t1, k.lt / (n * .3 + .4)); U.t(s, 0, 0, z, p.c1, { max: 980 }); if (Math.sin(T * 8) > 0) { const ww = wid(c, s, p.font, z); box(c, (AR.test(p.t1) ? -ww / 2 - 18 : ww / 2 + 8), -z * .5, 8, z, p.c2, 2); } return; }
        W0.forEach(o => { const a = .1 + o.i * per, q = clamp((k.lt - a) / .35, 0, 1), cur = k.lt >= a && k.lt < a + per;
          if (q <= 0) return; const e = m === 0 ? E.back(q) : E.out(q);
          at(c, o.x + (m === 1 ? (1 - e) * 80 : 0), 0, 0, m === 0 ? .4 + .6 * e : m === 2 ? 1 + (1 - e) * 1.2 : 1, () => { c.globalAlpha = clamp(q * 1.5, 0, 1); if (m === 3 && cur) box(c, -o.wd / 2 - 16, -z * .62, o.wd + 32, z * 1.24, p.c2, 18); U.t(o.w, 0, 0, z, m === 3 && cur ? over(p.c2) : p.c1); c.globalAlpha = 1; }); });
      }],
      ['قلم تحديد', 'Highlighter', [['ماركر', 'Marker'], ['خط تحت', 'Underline'], ['دائرة', 'Circle'], ['شطب', 'Strike'], ['مربع', 'Box']], { t: { t1: ['النص', ['أحلى مكان للتخييم', 'لا تنسى الحطب', 'هذا هو المكان', 'سهل؟ لا', 'أهم شي الأمان']], t2: ['العلامة', ['للتخييم', 'الحطب', 'المكان', 'سهل؟', 'الأمان']] }, font: ['Changa', 'Cairo', 'Lalezar', 'Rubik', 'Almarai'] }, (c, p, k, m, T, U) => {
        const z = 100, W0 = words(c, p.t1, p.font, z), key = String(p.t2).split(/\s+/), hit = W0.filter(o => key.includes(o.w)), q = ease(k, .5, .6);
        hit.forEach(o => { const x0 = o.x - o.wd / 2 - 14, w = o.wd + 28, rtl = AR.test(o.w);
          if (m === 0) { c.fillStyle = hexA(p.c2, .85); c.save(); c.translate(rtl ? x0 + w : x0, 0); c.scale(rtl ? -1 : 1, 1); c.beginPath(); c.moveTo(0, -z * .32); c.lineTo(w * q, -z * .38); c.lineTo(w * q, z * .42); c.lineTo(0, z * .36); c.fill(); c.restore(); }
          else if (m === 1) { c.strokeStyle = p.c2; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); for (let u = 0; u <= q; u += .02) c.lineTo(rtl ? x0 + w - u * w : x0 + u * w, z * .62 + Math.sin(u * 12) * 6); c.stroke(); }
          else if (m === 2) { c.strokeStyle = p.c2; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); for (let u = 0; u <= q * 1.08; u += .01) { const a = -PI / 2 + u * TAU; c.lineTo(o.x + Math.cos(a) * (w / 2 + 20 + u * 10), Math.sin(a) * (z * .75 + u * 8)); } c.stroke(); }
          else if (m === 4) { c.strokeStyle = p.c2; c.lineWidth = 8; c.setLineDash([2 * (w + z * 1.4) * q, 9999]); rr(c, x0, -z * .65, w, z * 1.3, 12); c.stroke(); c.setLineDash([]); } });
        W0.forEach(o => U.t(o.w, o.x, 0, z, hit.includes(o) && m === 0 ? over(p.c2) : p.c1));
        if (m === 3) hit.forEach(o => { seg(c, o.x - o.wd / 2 - 10, 0, o.x - o.wd / 2 - 10 + (o.wd + 20) * q, 0, p.c2, 10); });
      }],
      ['عنوان مجلة', 'Editorial title', [['كلمة فوق', 'Kicker'], ['فاصل', 'Rule'], ['رقم', 'Index'], ['عمود', 'Bar'], ['ختم', 'Boxed kicker']], { t: { t1: ['العنوان', ['دليل الكشتة', 'أفضل ١٠ أماكن', 'قصة الطريق', 'مطبخ البر', 'عدة الشتاء']], t2: ['السطر الثاني', ['الحلقة الأولى', 'لموسم ٢٠٢٦', 'الجزء الثاني', 'وصفات على الحطب', 'كل اللي تحتاجه']], n: ['الرقم', 1] }, font: ['El Messiri', 'Amiri', 'Reem Kufi', 'Changa', 'Rakkas'] }, (c, p, k, m, T, U) => {
        const q = ease(k, .1, .6), q2 = ease(k, .4, .6), z = 130;
        if (m === 2) { c.globalAlpha = q; U.n(pad(p.n), 0, -170, 150, hexA(p.c2, .9)); c.globalAlpha = 1; }
        if (m === 3) { box(c, 0, 0, 0, 0, p.c2); box(c, (AR.test(p.t1) ? 1 : -1) * (wid(c, p.t1, p.font, z) / 2 + 40) - 6, -z * .7 * q, 12, z * 1.4 * q, p.c2, 6); }
        c.globalAlpha = q2; if (m === 4) { const w = wid(c, p.t2, p.font, 40) + 60; box(c, -w / 2, -z - 40, w, 64, p.c2, 6); U.t(p.t2, 0, -z - 8, 40, over(p.c2)); } else if (m !== 3 && m !== 2) U.t(p.t2, 0, m === 1 ? z * .95 : -z * .9, 44, p.c2); c.globalAlpha = 1;
        at(c, 0, (1 - q) * 40, 0, null, () => { c.globalAlpha = q; U.t(p.t1, 0, 0, z, p.c1, { max: 960 }); c.globalAlpha = 1; });
        if (m === 1) seg(c, -200 * q2, z * .6, 200 * q2, z * .6, p.c1, 3);
        if (m === 2 || m === 3) { c.globalAlpha = q2; U.t(p.t2, 0, z * .9, 44, hexA(p.c1, .8)); c.globalAlpha = 1; }
      }],
      ['شريط اسم', 'Name strap', [['لوح', 'Slab'], ['لونين', 'Two-tone'], ['تدرج', 'Gradient'], ['إطار', 'Outline'], ['وسم', 'Tag']], { y: .78, t: { t1: ['الاسم', 'حمد العوضي'], t2: ['السطر الثاني', ['مصور ومستكشف', 'دليل الرحلة', 'صانع محتوى', 'من فريق الكشتة', 'السائق']] }, font: ['Changa', 'Cairo', 'Almarai', 'Rubik', 'Tajawal'] }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .55), q2 = ease(k, .25, .5), w = Math.max(wid(c, p.t1, p.font, 64), wid(c, p.t2, p.font, 38)) + 120, ww = w * q;
        if (m === 0) { box(c, -w / 2, -80, ww, 100, p.c2, 8); box(c, -w / 2, 26, ww * .7 * q2 / q || 0, 56, hexA(p.c3, .9), 6); }
        else if (m === 1) { box(c, -w / 2, -80, ww, 100, p.c1, 0); box(c, -w / 2 - 24, -80, 24, 100 * q, p.c2, 0); box(c, -w / 2, 20, ww * .75, 60, p.c2, 0); }
        else if (m === 2) { c.fillStyle = lin(c, -w / 2, 0, w / 2, 0, p.c2, hexA(p.c2, 0)); c.fillRect(-w / 2, -90, ww, 180); }
        else if (m === 3) { c.strokeStyle = p.c2; c.lineWidth = 5; rr(c, -w / 2, -90, ww, 180, 20); c.stroke(); }
        else { pill(c, -w / 2 + 70, -120, 140 * q2, 50, p.c2); c.globalAlpha = q2; U.t('ضيفنا', -w / 2 + 70, -120, 28, over(p.c2)); c.globalAlpha = 1; }
        c.save(); c.beginPath(); c.rect(-w / 2, -95, ww, 190); c.clip(); U.t(p.t1, 0, -30, 64, m === 1 ? over(p.c1) : m === 0 ? over(p.c2) : p.c1, { max: w - 60 }); c.globalAlpha = q2; U.t(p.t2, 0, 52, 38, m === 1 ? over(p.c2) : m === 0 ? over(p.c3) : hexA(p.c1, .8), { max: w - 60 }); c.restore();
      }],
      ['نص مجسم', 'Extruded text', [['عمق', 'Extrude'], ['ظل طويل', 'Long shadow'], ['صدى', 'Echo'], ['نسخة مزاحة', 'Offset'], ['ريترو', 'Retro stripes']], { t: { t1: ['النص', ['يلا بينا', 'سفرة', 'هلا والله', 'بر', 'كشتة']] }, font: ['Lalezar', 'Rakkas', 'Lemonada', 'Cairo', 'Blaka'] }, (c, p, k, m, T, U) => {
        const z = 220, q = E.back(clamp(k.lt / .6, 0, 1)), d = (m === 1 ? 40 : 18) * clamp(q, 0, 1);
        at(c, 0, 0, 0, .6 + .4 * clamp(q, 0, 1.1), () => {
          if (m === 0 || m === 1) for (let i = d; i > 0; i -= 1.5) U.t(p.t1, i * .8, i, z, m ? hexA(p.c3, .5) : mix(p.c2, '#000000', .35 * (1 - i / d)));
          if (m === 2) for (let i = 4; i > 0; i--) U.t(p.t1, 0, -i * 34 * clamp(q, 0, 1), z, hexA(p.c2, .25 * (5 - i) / 4 + .1));
          if (m === 3) { U.t(p.t1, 16, 16, z, p.c2); c.save(); c.globalCompositeOperation = 'source-over'; U.t(p.t1, -10, -10, z, hexA(p.c3, .9)); c.restore(); }
          if (m === 4) ['#E99320', '#D6452B', '#1FA3A8'].forEach((col, i) => U.t(p.t1, (3 - i) * 12, (3 - i) * 12, z, i ? col : p.c2));
          U.t(p.t1, 0, 0, z, p.c1); });
      }],
      ['نيون', 'Neon sign', [['خط مضيء', 'Single tube'], ['خطين', 'Double'], ['يولع', 'Flicker on'], ['لوحة', 'With frame'], ['نبض', 'Pulse']], { t: { t1: ['النص', ['مفتوح', 'سهرة البر', 'قهوة', 'حياكم', 'ليل']] }, font: ['Reem Kufi', 'Changa', 'Rubik', 'El Messiri', 'Lalezar'] }, (c, p, k, m, T, U) => {
        const z = 170, fl = m === 2 ? (k.lt < 1.2 ? (rnd(Math.floor(k.lt * 14)) > .45 ? 1 : .15) : 1) : m === 4 ? .65 + .35 * Math.sin(T * 3) : (rnd(Math.floor(T * 9)) > .03 ? 1 : .4), col = p.c2;
        c.globalAlpha = fl; if (m === 3) { c.shadowColor = p.c3; c.shadowBlur = 30; c.strokeStyle = p.c3; c.lineWidth = 8; const w = wid(c, p.t1, p.font, z) + 120; rr(c, -w / 2, -z * .8, w, z * 1.6, 40); c.stroke(); nod(c); }
        U.t(p.t1, 0, 0, z, col, { line: 10, glow: col }); U.t(p.t1, 0, 0, z, '#FFFFFF', { line: 3 });
        if (m === 1) { c.globalAlpha = fl * .8; U.t(p.t1, 0, 0, z * 1.08, hexA(p.c3, .8), { line: 3, glow: p.c3 }); }
        c.globalAlpha = 1;
      }],
      ['عنوان سينمائي', 'Cinematic title', [['تباعد', 'Tracking in'], ['تقارب', 'Tracking out'], ['مع خطوط', 'With lines'], ['مع وصف', 'With subtitle'], ['توهج', 'Glow']], { t: { t1: ['العنوان', ['THE ROAD', 'DESERT DAYS', 'NORTH', 'AL KHIRAN', 'WINTER']], t2: ['السطر الثاني', ['', '', '', 'A FILM BY HAMAD', '']] }, font: ['Rubik', 'Readex Pro', 'IBM Plex Sans Arabic', 'Rubik', 'Readex Pro'] }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, 1.6), sp = m === 0 ? 10 + 50 * q : m === 1 ? 60 - 40 * q : 30 + 10 * q, s = String(p.t1).toUpperCase(), z = 96; c.globalAlpha = clamp(k.lt / .8, 0, 1);
        c.save(); c.font = G.H.F(p.font, z); c.textAlign = 'center'; c.textBaseline = 'middle'; c.letterSpacing = sp + 'px'; c.fillStyle = p.c1; if (m === 4) { c.shadowColor = p.c2; c.shadowBlur = 40; } c.fillText(s, sp / 2, 0); const w = c.measureText(s).width; c.restore();
        if (m === 2) { seg(c, -w / 2 - 260 * q, 0, -w / 2 - 40, 0, hexA(p.c2, .9), 3); seg(c, w / 2 + 40, 0, w / 2 + 260 * q, 0, hexA(p.c2, .9), 3); }
        if (m === 3) { c.globalAlpha = ease(k, .8, .6); c.save(); c.font = G.H.F(p.font, 32); c.textAlign = 'center'; c.letterSpacing = '12px'; c.fillStyle = p.c2; c.fillText(p.t2, 6, 90); c.restore(); }
        c.globalAlpha = 1;
      }],
      ['كلمة تتبدل', 'Rotating word', [['لفوق', 'Slide up'], ['قلب', 'Flip'], ['كتابة', 'Retype'], ['تبديل لون', 'Colour swap'], ['تكبير', 'Zoom swap']], { t: { t1: ['النص', 'نروح'], t2: ['البنود', 'البر|البحر|الجبل|البر'] }, font: ['Changa', 'Cairo', 'Rubik', 'Lalezar', 'Almarai'] }, (c, p, k, m, T, U) => {
        const L = String(p.t2).split('|').map(s => s.trim()).filter(Boolean), n = L.length, per = (k.d - .3) / n, i = Math.min(n - 1, Math.floor(k.lt / per)), f = (k.lt % per) / per, z = 120, sw = clamp(f / .25, 0, 1), cur = L[i], prev = L[Math.max(0, i - 1)];
        const a = wid(c, p.t1, p.font, z), b = wid(c, cur, p.font, z), tot = a + b + 40, rtl = AR.test(p.t1), xA = rtl ? tot / 2 - a / 2 : -tot / 2 + a / 2, xB = rtl ? -tot / 2 + b / 2 : tot / 2 - b / 2;
        U.t(p.t1, xA, 0, z, p.c1); const w2 = b + 50;
        c.save(); c.beginPath(); c.rect(xB - w2 / 2 - 30, -z * .8, w2 + 60, z * 1.6); c.clip();
        const col = m === 3 ? [p.c2, p.c3, '#FFFFFF'][i % 3] : p.c2, e = sm(sw);
        if (m === 0 || i === 0) { if (i && sw < 1) U.t(prev, xB, -e * z * 1.4, z, col); U.t(cur, xB, i ? (1 - e) * z * 1.4 : 0, z, col); }
        else if (m === 1) at(c, xB, 0, 0, null, () => { c.scale(1, Math.abs(Math.cos(e * PI)) || .001); U.t(e < .5 ? prev : cur, 0, 0, z, col); });
        else if (m === 2) U.t(U.type(cur, f / .3), xB, 0, z, col);
        else if (m === 3) U.t(cur, xB, 0, z, col);
        else at(c, xB, 0, 0, .5 + .5 * e, () => { c.globalAlpha = e; U.t(cur, 0, 0, z, col); });
        c.restore(); seg(c, xB - b / 2, z * .7, xB + b / 2, z * .7, hexA(col, .7), 6);
      }],
      ['اقتباس', 'Quote', [['علامات كبيرة', 'Big marks'], ['خط جانبي', 'Side rule'], ['بطاقة', 'Card'], ['وسط', 'Centred'], ['توقيع', 'Signed']], { t: { t1: ['النص', ['اللي ما يعرف الصقر يشويه', 'الطريق الطويل يقصره الرفيق', 'ما ضاق وطن بأهله', 'الجار قبل الدار', 'البر يعلمك الصبر']], t2: ['الاسم', 'مثل كويتي'] }, font: ['Amiri', 'El Messiri', 'Aref Ruqaa', 'Reem Kufi', 'Amiri'] }, (c, p, k, m, T, U) => {
        const q = ease(k, .1, .7), q2 = ease(k, .6, .6);
        if (m === 2) { c.globalAlpha = q; glass(c, -460, -230, 920, 460, 40, .6); c.globalAlpha = 1; }
        if (m === 0 || m === 2) { c.globalAlpha = q; U.t('”', 330, -150, 300, hexA(p.c2, .9), { font: 'Amiri' }); c.globalAlpha = 1; }
        if (m === 1) box(c, 410, -160, 12, 320 * q, p.c2, 6);
        c.globalAlpha = q; const L = K.wrap(c, p.t1, p.font, 74, 780, 3); L.forEach((l, i) => U.t(l, m === 1 ? 380 : 0, (i - (L.length - 1) / 2) * 100 - 20, 74, p.c1, { align: m === 1 ? 'right' : 'center' }));
        c.globalAlpha = q2; if (m === 3) seg(c, -60, 150, 60, 150, p.c2, 4); U.t((m === 4 ? '' : '— ') + p.t2, m === 1 ? 380 : 0, m === 3 ? 210 : 170, m === 4 ? 70 : 40, m === 4 ? p.c2 : hexA(p.c1, .7), { align: m === 1 ? 'right' : 'center', font: m === 4 ? 'Aref Ruqaa' : p.font }); c.globalAlpha = 1;
      }],
      ['فقاعة كلام', 'Speech bubble', [['دائرية', 'Round'], ['كومك', 'Comic'], ['تفكير', 'Thought'], ['دردشة', 'Chat'], ['صراخ', 'Shout']], { t: { t1: ['النص', ['وين الحطب؟', 'شفت الغزال!', 'متى نوصل؟', 'جاهزين؟', 'يلااااا']] }, font: ['Playpen Sans Arabic', 'Lalezar', 'Cairo', 'Almarai', 'Lalezar'] }, (c, p, k, m, T, U) => {
        const q = E.back(clamp(k.lt / .5, 0, 1)), w = Math.max(320, wid(c, p.t1, p.font, 80) + 120), h = 220;
        at(c, 0, 0, m === 4 ? Math.sin(T * 20) * .02 : 0, clamp(q, 0, 1.15), () => {
          drop(c, 26, .3); c.fillStyle = p.c1; c.strokeStyle = p.c3; c.lineWidth = m === 1 || m === 4 ? 10 : 0; c.beginPath();
          if (m === 4) { for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, r = i % 2 ? .78 : 1; c.lineTo(Math.cos(a) * w * .62 * r, Math.sin(a) * h * .85 * r); } c.closePath(); }
          else if (m === 2) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; c.moveTo(Math.cos(a) * w * .42 + 70, Math.sin(a) * h * .38); c.arc(Math.cos(a) * w * .42, Math.sin(a) * h * .38, 70, 0, TAU); } c.ellipse(0, 0, w * .45, h * .42, 0, 0, TAU); }
          else { rr(c, -w / 2, -h / 2, w, h, m === 3 ? 40 : m === 1 ? 20 : h / 2); }
          c.fill(); nod(c); if (c.lineWidth) c.stroke();
          c.fillStyle = p.c1; c.beginPath(); if (m === 2) { disc(c, -w * .35, h * .7, 26, p.c1); disc(c, -w * .45, h * .95, 14, p.c1); } else if (m !== 4) { c.moveTo(-w * .25, h / 2 - 4); c.lineTo(-w * .35, h / 2 + 70); c.lineTo(-w * .08, h / 2 - 4); c.fill(); if (m === 1) { c.beginPath(); c.moveTo(-w * .25, h / 2); c.lineTo(-w * .35, h / 2 + 70); c.lineTo(-w * .08, h / 2); c.stroke(); } }
          U.t(p.t1, 0, 0, 80, over(p.c1), { max: w - 80 }); });
      }],
      ['ستيكر', 'Sticker', [['حواف بيضاء', 'White edge'], ['مايل', 'Tilted'], ['منقط', 'Dotted'], ['شريط', 'Ribbon'], ['دائري', 'Round']], { t: { t1: ['النص', ['جديد', 'لا يفوتك', 'تجربة', 'وصلنا', 'مضمون']] }, font: ['Lalezar', 'Rakkas', 'Lemonada', 'Changa', 'Blaka'] }, (c, p, k, m, T, U) => {
        const q = E.back(clamp(k.lt / .45, 0, 1)), z = 120, w = wid(c, p.t1, p.font, z) + 100, rot = [-.06, -.16, .05, -.04, 0][m] + Math.sin(T * 2) * .015;
        at(c, 0, 0, rot, clamp(q, 0, 1.2), () => { drop(c, 24, .35);
          if (m === 4) { disc(c, 0, 0, w * .55, '#FFFFFF'); nod(c); disc(c, 0, 0, w * .5, p.c2); for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; disc(c, Math.cos(a) * w * .46, Math.sin(a) * w * .46, 4, hexA(over(p.c2), .5)); } }
          else if (m === 3) { c.fillStyle = mix(p.c2, '#000000', .3); c.beginPath(); c.moveTo(-w / 2 - 60, -40); c.lineTo(-w / 2, -40); c.lineTo(-w / 2, 70); c.lineTo(-w / 2 - 60, 70); c.lineTo(-w / 2 - 30, 15); c.fill(); c.beginPath(); c.moveTo(w / 2 + 60, -40); c.lineTo(w / 2, -40); c.lineTo(w / 2, 70); c.lineTo(w / 2 + 60, 70); c.lineTo(w / 2 + 30, 15); c.fill(); box(c, -w / 2, -80, w, 140, p.c2, 4); nod(c); }
          else { box(c, -w / 2 - 16, -z * .7 - 16, w + 32, z * 1.4 + 32, '#FFFFFF', 34); nod(c); box(c, -w / 2, -z * .7, w, z * 1.4, p.c2, 24); if (m === 2) { c.setLineDash([4, 14]); c.strokeStyle = hexA(over(p.c2), .6); c.lineWidth = 5; c.lineCap = 'round'; rr(c, -w / 2 + 16, -z * .7 + 16, w - 32, z * 1.4 - 32, 16); c.stroke(); c.setLineDash([]); } }
          U.t(p.t1, 0, m === 3 ? -10 : 0, z, over(p.c2)); });
      }],
      ['نص متموج', 'Wavy text', [['موجة', 'Wave'], ['نطة', 'Bounce in'], ['رجفة', 'Jitter'], ['تجميع', 'Assemble'], ['دوران', 'Spin in']], { t: { t1: ['النص', ['يا هلا', 'وناسة', 'يمه', 'تعال', 'صح']] }, font: ['Lalezar', 'Lemonada', 'Changa', 'Rakkas', 'Cairo'] }, (c, p, k, m, T, U) => {
        const z = 170, W0 = words(c, p.t1, p.font, z); const all = W0.length > 1 ? W0 : (() => { const s = String(p.t1); if (AR.test(s)) return W0; const ch = [...s], L = ch.map(x => wid(c, x, p.font, z)), tot = L.reduce((a, b) => a + b, 0); let x = -tot / 2; return ch.map((w, i) => { const o = { w, x: x + L[i] / 2, wd: L[i], i, n: ch.length }; x += L[i]; return o; }); })();
        all.forEach(o => { let x = o.x, y = 0, r = 0, s = 1, a = 1; const q = clamp((k.lt - o.i * .08) / .5, 0, 1);
          if (m === 0) y = Math.sin(T * 4 - o.i * .8) * 30; else if (m === 1) { y = -Math.abs(Math.sin(q * PI * 2.2)) * 120 * (1 - q); a = q > 0 ? 1 : 0; } else if (m === 2) { x += (rnd(Math.floor(T * 12) + o.i) - .5) * 10; y = (rnd(Math.floor(T * 12) + o.i + 9) - .5) * 10; } else if (m === 3) { const e = E.out(q); x += (rnd(o.i) - .5) * 900 * (1 - e); y = (rnd(o.i + 4) - .5) * 900 * (1 - e); r = (rnd(o.i + 2) - .5) * 3 * (1 - e); a = q; } else { const e = E.back(q); r = (1 - clamp(e, 0, 1)) * PI * 2; s = clamp(e, 0, 1.2); }
          at(c, x, y, r, s, () => { c.globalAlpha = a; U.t(o.w, 0, 0, z, o.i % 2 && m === 0 ? p.c2 : p.c1, { sh: 1 }); c.globalAlpha = 1; }); });
      }],
      ['صندوق نص', 'Text box', [['يكبر', 'Grow'], ['زوايا', 'Corners'], ['ينفتح', 'Unfold'], ['ظل صلب', 'Hard shadow'], ['زجاج', 'Glass']], { t: { t1: ['النص', ['معلومة سريعة', 'نصيحة اليوم', 'هل تدري؟', 'خلك جاهز', 'ملاحظة']], t2: ['السطر الثاني', ['البنزين قبل الطلعة', 'خذ ماي زيادة', 'البر يبرد بالليل', 'شيك على الكفرات', 'لا تترك زبالة']] }, font: ['Almarai', 'Cairo', 'Changa', 'Rubik', 'Tajawal'] }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .6), q2 = ease(k, .4, .5), w = Math.max(wid(c, p.t1, p.font, 70), wid(c, p.t2, p.font, 46)) + 140, h = 260;
        if (m === 0) box(c, -w / 2 * q, -h / 2 * q, w * q, h * q, p.c3 === '#FFFFFF' ? '#0E1E25' : p.c3, 24);
        else if (m === 1) { box(c, -w / 2, -h / 2, w, h, hexA(p.c3, .75 * q), 4); corners(c, -w / 2, -h / 2, w / 2, h / 2, 50 * q, p.c2, 8); }
        else if (m === 2) { box(c, -w / 2, -h / 2 * q, w, h * q, p.c2, 10); }
        else if (m === 3) { box(c, -w / 2 + 18, -h / 2 + 18, w, h, '#000000', 6); box(c, -w / 2, -h / 2, w, h, p.c2, 6); c.strokeStyle = '#000'; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 6); c.stroke(); }
        else { c.globalAlpha = q; glass(c, -w / 2, -h / 2, w, h, 40, .55); c.globalAlpha = 1; }
        const ink = m === 2 || m === 3 ? over(p.c2) : p.c1; c.globalAlpha = q2; U.t(p.t1, 0, -40, 70, m === 1 || m === 0 ? p.c2 : ink, { max: w - 80 }); U.t(p.t2, 0, 50, 46, ink, { max: w - 80 }); c.globalAlpha = 1;
      }],
      ['كلمات تملا الشاشة', 'Full-screen words', [['مكدسة', 'Stacked'], ['مايلة', 'Diagonal'], ['تتكرر', 'Repeat'], ['مفرغة', 'Outline'], ['تتوسع', 'Scale up']], { full: 1, t: { t1: ['النص', ['يلا|نكشت|الليلة', 'البر|يناديك', 'برّ', 'مغامرة', 'الحين']] }, font: ['Lalezar', 'Rakkas', 'Blaka', 'Lalezar', 'Changa'] }, (c, p, k, m, T, U) => {
        const L = String(p.t1).split('|').map(s => s.trim()).filter(Boolean), W = 1080, H = 1920;
        if (m === 0) L.forEach((s, i) => { const q = ease(k, i * .2, .5), y = H / 2 + (i - (L.length - 1) / 2) * 330; c.save(); c.beginPath(); c.rect(0, y - 170, W, 340); c.clip(); U.t(s, W / 2, y + (1 - q) * 340, 320, i % 2 ? p.c2 : p.c1, { max: W - 80 }); c.restore(); });
        else if (m === 1) at(c, W / 2, H / 2, -.35, null, () => L.forEach((s, i) => { const q = ease(k, i * .2, .6); U.t(s, (1 - q) * (i % 2 ? 1200 : -1200), (i - (L.length - 1) / 2) * 300, 300, i % 2 ? p.c2 : p.c1); }));
        else if (m === 2) { for (let i = 0; i < 9; i++) { const y = 120 + i * 210, off = (T * 160 * (i % 2 ? 1 : -1)) % 900; c.globalAlpha = i === 4 ? 1 : .22; for (let j = -2; j < 3; j++) U.t(L[0], W / 2 + off + j * 900, y, 200, i === 4 ? p.c2 : p.c1); } c.globalAlpha = 1; }
        else if (m === 3) { const q = ease(k, 0, .8); U.t(L[0], W / 2, H / 2, 380, p.c1, { line: 6, max: W - 60 }); c.save(); c.beginPath(); c.rect(0, H / 2 + 200 - 400 * q, W, 400 * q); c.clip(); U.t(L[0], W / 2, H / 2, 380, p.c2, { max: W - 60 }); c.restore(); }
        else { const s = .3 + 1.2 * E.out(clamp(k.lt / (k.d * .8), 0, 1)); at(c, W / 2, H / 2, 0, s, () => U.t(L[0], 0, 0, 300, p.c1, { sh: 1 })); }
      }],
      ['نص دائري', 'Circular text', [['يلف', 'Spinning'], ['مع أيقونة', 'With icon'], ['ختم', 'Stamp'], ['حلقتين', 'Double ring'], ['نص دائرة', 'Half circle']], { t: { t1: ['النص', ['• تابعنا • تابعنا • تابعنا ', '• جديد كل أسبوع • جديد كل أسبوع ', '• مصنوع في الكويت • مصنوع في الكويت ', '• FOLLOW • SHARE • SAVE ', 'نكشت كل شتاء']] }, font: ['Changa', 'Cairo', 'Rubik', 'Rubik', 'El Messiri'] }, (c, p, k, m, T, U) => {
        const R = 190, s = String(p.t1), ch = AR.test(s) ? s.split(/(\s+)/) : [...s], sz = 46, q = E.back(clamp(k.lt / .5, 0, 1));
        at(c, 0, 0, 0, clamp(q, 0, 1.15), () => {
          if (m === 2) { ring(c, 0, 0, R + 50, p.c2, 8); ring(c, 0, 0, R - 50, p.c2, 4); }
          const draw = (rad, dir, rot0) => { c.save(); c.rotate(rot0); const tot = ch.reduce((a, x) => a + wid(c, x, p.font, sz), 0), span = m === 4 ? PI * .9 : Math.min(TAU, tot / rad); let a = -span / 2; ch.forEach(x => { const w = wid(c, x, p.font, sz), da = w / rad; at(c, Math.cos(a + da / 2 - PI / 2) * rad, Math.sin(a + da / 2 - PI / 2) * rad, a + da / 2, null, () => U.t(x, 0, 0, sz, p.c1, { dir: AR.test(s) ? 'rtl' : 'ltr' })); a += da * dir; }); c.restore(); };
          draw(R, 1, m === 4 ? 0 : T * .5); if (m === 3) { c.save(); c.scale(.7, .7); draw(R, 1, -T * .7); c.restore(); }
          if (m === 1) { disc(c, 0, 0, 90, p.c2); ico(c, 'arrow-down', 0, 0, 90, over(p.c2), 3); } else if (m !== 4) disc(c, 0, 0, 20, p.c2); });
      }],
      ['شريط متحرك', 'Marquee', [['شريط', 'Band'], ['شريطين', 'Crossed'], ['مايل', 'Angled'], ['أخبار', 'News ticker'], ['مفرغ', 'Outline']], { t: { t1: ['النص', 'كشتة الشتاء  •  عروض الويكند  •  تابعنا  •  '] }, font: ['Changa', 'Lalezar', 'Rubik', 'Cairo', 'Lalezar'] }, (c, p, k, m, T, U) => {
        const s = String(p.t1), z = 64, w = wid(c, s, p.font, z) + 20, band = (y, rot, col, ink, dir, line) => at(c, 0, y, rot, null, () => { box(c, -900, -56, 1800, 112, col, 0); c.save(); c.beginPath(); c.rect(-900, -56, 1800, 112); c.clip(); const off = ((T * 160 * dir) % w + w) % w; for (let x = -900 - w + off; x < 900 + w; x += w) U.t(s, x + w / 2, 0, z, ink, line ? { line: 3 } : {}); c.restore(); });
        if (m === 0) band(0, 0, p.c2, over(p.c2), 1);
        else if (m === 1) { band(0, .12, p.c3 === '#FFFFFF' ? '#111111' : p.c3, p.c1, -1); band(0, -.12, p.c2, over(p.c2), 1); }
        else if (m === 2) band(0, -.2, p.c2, over(p.c2), 1);
        else if (m === 3) { box(c, -540, -50, 1080, 100, 'rgba(0,0,0,.65)', 0); box(c, 300, -50, 240, 100, p.c2, 0); c.save(); c.beginPath(); c.rect(-540, -50, 840, 100); c.clip(); const off = (T * 140) % w; for (let x = -540 - w + off; x < 300 + w; x += w) U.t(s, x + w / 2, 0, 46, p.c1); c.restore(); U.t('عاجل', 420, 0, 46, over(p.c2)); }
        else band(0, 0, 'rgba(0,0,0,0)', p.c1, 1, 1);
      }],
      ['شريط لاصق', 'Tape label', [['ورق لاصق', 'Masking tape'], ['شريط تحذير', 'Hazard tape'], ['ملصق', 'Label maker'], ['قطعتين', 'Two strips'], ['ممزق', 'Torn']], { t: { t1: ['النص', ['عدة الكشتة', 'انتبه', 'ممنوع اللمس', 'هش', 'سري']] }, font: ['Rakkas', 'Lalezar', 'Rubik', 'Changa', 'Aref Ruqaa'] }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .5), z = 90, w = wid(c, p.t1, p.font, z) + 120;
        at(c, 0, 0, [-.05, .04, 0, -.03, .06][m], null, () => { c.save(); c.beginPath(); c.rect(-w / 2 - 10, -100, (w + 20) * q, 200); c.clip(); drop(c, 18, .3);
          if (m === 1) { box(c, -w / 2 - 100, -70, w + 200, 140, '#F2C200', 0); nod(c); c.save(); c.beginPath(); c.rect(-w / 2 - 100, -70, w + 200, 140); c.clip(); for (let x = -w; x < w; x += 80) { c.fillStyle = '#111'; c.beginPath(); c.moveTo(x, -70); c.lineTo(x + 40, -70); c.lineTo(x + 180, 70); c.lineTo(x + 140, 70); c.fill(); } c.restore(); pill(c, 0, 0, w, 90, '#F2C200'); U.t(p.t1, 0, 0, z * .8, '#111'); }
          else if (m === 2) { box(c, -w / 2, -60, w, 120, '#111111', 14); nod(c); U.t(p.t1.split('').join(''), 0, 0, z * .8, '#FFFFFF', { font: 'Rubik', line: 0 }); }
          else { c.fillStyle = m === 4 ? p.c1 : hexA(mix(p.c2, '#F2E6C9', .7), .95); c.beginPath(); for (let y = -65; y <= 65; y += 10) c.lineTo(-w / 2 + rnd(y) * 14, y); for (let y = 65; y >= -65; y -= 10) c.lineTo(w / 2 - rnd(y + 3) * 14, y); c.fill(); nod(c); if (m === 3) { at(c, 0, 0, .12, null, () => box(c, -w / 2 + 40, -40, w - 80, 20, hexA(p.c2, .6), 0)); } U.t(p.t1, 0, 0, z, m === 4 ? over(p.c1) : '#2A2620'); }
          c.restore(); });
      }],
      ['عنوان فصل', 'Chapter title', [['رقم كبير', 'Big number'], ['خط وسط', 'Centre rule'], ['جانبي', 'Side'], ['دائرة', 'Circle'], ['كتاب', 'Book']], { t: { n: ['الرقم', 1], t1: ['العنوان', ['الطريق', 'الوصول', 'المخيم', 'الليل', 'الرجعة']], t2: ['السطر الثاني', 'الفصل'] }, font: ['El Messiri', 'Amiri', 'Reem Kufi', 'Changa', 'Aref Ruqaa'] }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .7), q2 = ease(k, .4, .6), n = Math.round(+p.n || 1), ar = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'], nn = String(n).replace(/\d/g, d => ar[d]);
        c.globalAlpha = q;
        if (m === 0) { U.t(nn, 0, -140, 300, hexA(p.c2, .9)); U.t(p.t1, 0, 120, 110, p.c1); }
        else if (m === 1) { U.t(`${p.t2} ${nn}`, 0, -90, 46, p.c2); seg(c, -300 * q2, 0, 300 * q2, 0, p.c1, 3); U.t(p.t1, 0, 90, 120, p.c1); }
        else if (m === 2) { box(c, 330, -150, 10, 300, p.c2, 5); U.t(`${p.t2} ${nn}`, 300, -80, 44, p.c2, { align: 'right' }); U.t(p.t1, 300, 40, 130, p.c1, { align: 'right' }); }
        else if (m === 3) { ring(c, 0, -80, 120, p.c2, 6, -PI / 2, -PI / 2 + TAU * q); U.t(nn, 0, -80, 130, p.c1); U.t(p.t1, 0, 140, 90, p.c1); }
        else { seg(c, -90, -190, -20, -190, p.c2, 3); seg(c, 20, -190, 90, -190, p.c2, 3); at(c, 0, -190, PI / 4, null, () => box(c, -10, -10, 20, 20, p.c2, 2)); U.t(`${p.t2} ${nn}`, 0, -90, 48, hexA(p.c1, .75)); U.t(p.t1, 0, 40, 140, p.c1); seg(c, -120, 160, 120, 160, p.c2, 3); }
        c.globalAlpha = 1;
      }],
      ['لمعة', 'Shine sweep', [['لمعة', 'Shine'], ['تدرج ماشي', 'Moving gradient'], ['ذهبي', 'Gold'], ['كروم', 'Chrome'], ['قوس قزح', 'Rainbow']], { t: { t1: ['النص', ['حصري', 'جديد', 'VIP', 'مميز', 'يلا']] }, font: ['Lalezar', 'Changa', 'Rubik', 'Reem Kufi', 'Lemonada'] }, (c, p, k, m, T, U) => {
        const z = 220, w = wid(c, p.t1, p.font, z) + 40, x = -w + ((T * .6) % 1.4) * w * 1.6;
        const g = m === 2 ? lin(c, 0, -z / 2, 0, z / 2, '#FFF2B0', '#E2A93A', '#8A5A12', '#F6D77A') : m === 3 ? lin(c, 0, -z / 2, 0, z / 2, '#FFFFFF', '#9AA3A8', '#3B4247', '#DDE3E6') : m === 4 ? lin(c, -w / 2 + Math.sin(T) * 100, 0, w / 2 + Math.sin(T) * 100, 0, '#FF4D4D', '#FFC400', '#2EE6A6', '#22D3EE', '#A855F7') : m === 1 ? lin(c, -w / 2 + Math.sin(T * 1.5) * w / 2, 0, w / 2 + Math.sin(T * 1.5) * w / 2, 0, p.c2, p.c1, p.c2) : p.c1;
        c.save(); c.font = G.H.F(p.font, z); c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = AR.test(p.t1) ? 'rtl' : 'ltr'; c.fillStyle = g; drop(c, 20, .3); c.fillText(p.t1, 0, 0); nod(c);
        if (m !== 4) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = lin(c, x - 80, 0, x + 80, 0, 'rgba(255,255,255,0)', 'rgba(255,255,255,.85)', 'rgba(255,255,255,0)'); c.save(); c.transform(1, 0, -.4, 1, 0, 0); c.fillRect(x - 80, -z, 160, z * 2); c.restore(); }
        c.restore();
      }]
    ];
    fam(TT, 'Text & Titles', 'tt10_', TTE, { pal: TPAL, y: .45 });

    // ================================================================ أرقام وبيانات
    const DT = 'أرقام وبيانات', DPAL = [['#FFFFFF', '#E99320', '#1FA3A8'], ['#F6E9CF', '#D6452B', '#F2C14E'], ['#FFFFFF', '#22D3EE', '#FF4FA3'], ['#111111', '#2E8C93', '#E99320'], ['#FFFFFF', '#B9F227', '#5EE6FF']];
    const RW = 'السالمي|86\nالصبية|74\nكبد|61\nالعبدلي|49';
    const DTE = [
      ['عداد كبير', 'Big counter', [['بسيط', 'Plain'], ['حلقة', 'Ring'], ['بطاقة', 'Card'], ['عداد دوار', 'Odometer'], ['مع زائد', 'With plus']], { t: { n: ['الرقم', [1250, 87, 340, 2026, 50]], t1: ['الوحدة', ['كم', '%', 'كم قطعناها', '', 'ألف متابع']], t2: ['النص', ['قطعناها هالموسم', 'من الطريق رملي', 'المسافة', 'سنة', 'شكراً لكم']] } }, (c, p, k, m, T, U) => {
        const v = (+p.n || 0) * grow(k, .1, 1.6), s = fmt(v);
        if (m === 1) { ring(c, 0, 0, 260, hexA(p.c1, .15), 26); ring(c, 0, 0, 260, p.c2, 26, -PI / 2, -PI / 2 + TAU * Math.min(1, v / Math.max(100, +p.n || 1))); }
        if (m === 2) { glass(c, -400, -260, 800, 520, 40, .6); }
        if (m === 3) { const ds = String(Math.round(+p.n || 0)).padStart(4, '0').split(''), fr = grow(k, .1, 1.8); ds.forEach((d, i) => { const x = (i - (ds.length - 1) / 2) * 170, tgt = +d + (ds.length - i) * 10 * 0, r = tgt * fr; box(c, x - 75, -110, 150, 220, '#111111', 18); c.save(); c.beginPath(); c.rect(x - 75, -110, 150, 220); c.clip(); for (let j = -1; j <= 1; j++) { const dd = ((Math.floor(r) + j) % 10 + 10) % 10; U.n(String(dd), x, (j - (r % 1)) * 220, 170, '#FFFFFF'); } c.restore(); seg(c, x - 75, 0, x + 75, 0, 'rgba(0,0,0,.6)', 4); }); U.t(p.t2, 0, 200, 50, p.c2); return; }
        U.n((m === 4 ? '+' : '') + s, 0, -20, m === 1 ? 150 : 220, p.c1, { sh: 1 }); U.t(p.t1, 0, m === 1 ? 70 : 110, 54, p.c2); U.t(p.t2, 0, m === 1 ? 340 : 190, 44, hexA(p.c1, .75), { max: 760 });
      }],
      ['أعمدة', 'Column chart', [['كلاسيك', 'Classic'], ['مدورة', 'Rounded'], ['مع قيم', 'With values'], ['نقاط', 'Dot columns'], ['أفق', 'Skyline']], { t: { t1: ['البنود', RW, 'a'], t2: ['العنوان', 'أكثر أماكن الكشتة'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), mx = Math.max(...R.map(r => num(r[1])), 1), n = R.length, bw = 760 / n;
        U.t(p.t2, 0, -380, 56, p.c1, { max: 900 }); seg(c, -400, 260, 400, 260, hexA(p.c1, .4), 3);
        R.forEach((r, i) => { const x = 380 - (i + .5) * bw, q = ease(k, .2 + i * .12, .7), h = 520 * num(r[1]) / mx * q, col = i === 0 ? p.c2 : p.c3;
          if (m === 3) { const nd = Math.round(h / 40); for (let j = 0; j < nd; j++) disc(c, x, 240 - j * 40, 15, col); }
          else if (m === 4) { box(c, x - bw * .4, 260 - h, bw * .8, h, col, 0); for (let j = 0; j < h / 40 - 1; j++) for (let l = 0; l < 3; l++) box(c, x - bw * .3 + l * bw * .22, 280 - h + j * 40, bw * .12, 18, hexA('#FFF3B0', rnd(i * 50 + j * 3 + l) > .4 ? .7 : .1), 2); }
          else box(c, x - bw * .32, 260 - h, bw * .64, h, col, m === 1 ? bw * .32 : 6);
          U.t(r[0], x, 310, 38, p.c1, { max: bw - 10 }); if (m === 2 || m === 1) { c.globalAlpha = q; U.n(String(Math.round(num(r[1]) * q)), x, 230 - h, 44, p.c1); c.globalAlpha = 1; } });
      }],
      ['أشرطة أفقية', 'Bar race', [['أشرطة', 'Bars'], ['كبسولات', 'Pills'], ['خط رفيع', 'Thin'], ['مع أيقونة', 'With icon'], ['متدرجة', 'Gradient']], { t: { t1: ['البنود', 'بنزين|45\nأكل|30\nعدة|18\nحطب|7', 'a'], t2: ['العنوان', 'وين تروح الميزانية؟'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), mx = Math.max(...R.map(r => num(r[1])), 1), icons = ['fuel', 'utensils', 'wrench', 'flame', 'tent', 'car'];
        U.t(p.t2, 0, -320, 56, p.c1, { max: 900 });
        R.forEach((r, i) => { const y = -180 + i * 130, q = ease(k, .2 + i * .12, .8), w = 560 * num(r[1]) / mx * q, x0 = 280;
          U.t(r[0], x0 + 40 + (m === 3 ? 70 : 0), y, 42, p.c1, { align: 'left', dir: 'rtl', max: 220 }); if (m === 3) ico(c, icons[i % 6], x0 + 50, y, 50, p.c2, 2.4);
          const th = m === 2 ? 12 : 56, col = m === 4 ? lin(c, x0, 0, x0 - 560, 0, p.c2, p.c3) : i ? p.c3 : p.c2; c.fillStyle = col; rr(c, x0 - w, y - th / 2, w, th, m === 1 ? th / 2 : 6); c.fill(); if (m === 2) disc(c, x0 - w, y, 18, p.c2);
          c.globalAlpha = q; U.n(Math.round(num(r[1]) * q) + '%', x0 - w - 60, y, 40, p.c1); c.globalAlpha = 1; });
      }],
      ['دونات', 'Donut', [['حلقة', 'Ring'], ['قطع', 'Segments'], ['نص دائرة', 'Half'], ['مع شرح', 'Legend'], ['رقم بالنص', 'Centre value']], { t: { t1: ['البنود', 'بنزين|45\nأكل|30\nعدة|18\nحطب|7', 'a'], t2: ['العنوان', 'المصاريف'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), tot = R.reduce((a, r) => a + num(r[1]), 0) || 1, cols = [p.c2, p.c3, mix(p.c2, '#FFFFFF', .45), mix(p.c3, '#000000', .35), p.c1, mix(p.c2, p.c3, .5)], g = grow(k, .1, 1.4), span = m === 2 ? PI : TAU, a0 = m === 2 ? PI : -PI / 2, cy = m === 3 ? -120 : 0;
        let a = a0; R.forEach((r, i) => { const da = num(r[1]) / tot * span * g; ring(c, m === 3 ? 0 : 0, cy, 230, cols[i], m === 1 ? 70 : 54, a + (m === 1 ? .03 : 0), a + da - (m === 1 ? .03 : 0)); a += da; });
        if (m === 3) R.forEach((r, i) => { const y = 220 + i * 66; disc(c, 160, y, 16, cols[i]); U.t(`${r[0]}  ${r[1]}%`, 130, y, 38, p.c1, { align: 'right', dir: 'rtl' }); });
        else if (m === 4) { U.n(Math.round(num(R[0][1]) * g) + '%', 0, -10, 120, p.c1); U.t(R[0][0], 0, 80, 44, p.c2); }
        else U.t(p.t2, 0, m === 2 ? -60 : 0, 60, p.c1);
      }],
      ['خط بياني', 'Line chart', [['خط', 'Line'], ['منطقة', 'Area'], ['نقاط', 'Points'], ['درج', 'Steps'], ['مقارنة', 'Two lines']], { t: { t1: ['البنود', 'يناير|12\nفبراير|19\nمارس|15\nأبريل|28\nمايو|34\nيونيو|41', 'a'], t2: ['العنوان', 'المشاهدات (ألف)'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 8), n = R.length, mx = Math.max(...R.map(r => num(r[1])), 1), g = grow(k, .2, 1.8), P = R.map((r, i) => [380 - i * 760 / (n - 1 || 1), 240 - 460 * num(r[1]) / mx]);
        U.t(p.t2, 0, -340, 52, p.c1); for (let i = 0; i < 4; i++) seg(c, -400, 240 - i * 153, 400, 240 - i * 153, hexA(p.c1, .12), 2);
        const draw = (Q, col, wd) => { c.save(); c.beginPath(); c.rect(400 - 820 * g, -400, 820 * g + 10, 700); c.clip();
          if (m === 1) { c.fillStyle = lin(c, 0, -240, 0, 240, hexA(col, .6), hexA(col, 0)); c.beginPath(); c.moveTo(Q[0][0], 240); Q.forEach(q => c.lineTo(...q)); c.lineTo(Q[n - 1][0], 240); c.fill(); }
          c.strokeStyle = col; c.lineWidth = wd; c.lineJoin = 'round'; c.beginPath(); Q.forEach((q, i) => { if (m === 3 && i) c.lineTo(q[0], Q[i - 1][1]); c.lineTo(...q); }); c.stroke(); if (m === 2 || m === 0) Q.forEach(q => { disc(c, q[0], q[1], 14, col); disc(c, q[0], q[1], 7, '#FFFFFF'); }); c.restore(); };
        if (m === 4) draw(P.map(([x, y], i) => [x, y + 80 + Math.sin(i) * 30]), hexA(p.c3, .9), 6); draw(P, p.c2, 8);
        R.forEach((r, i) => U.t(r[0], P[i][0], 290, 28, hexA(p.c1, .7), { max: 760 / n }));
      }],
      ['شريط تقدم', 'Progress', [['شريط', 'Bar'], ['مقسم', 'Segmented'], ['دائري', 'Circle'], ['عمودي', 'Battery'], ['تحميل', 'Loading']], { t: { n: ['الرقم', [72, 60, 85, 40, 100]], t1: ['النص', ['اكتمل التجهيز', 'وصلنا لنص الطريق', 'هدف المتابعين', 'شحن البطارية', 'تحميل الفيديو']] } }, (c, p, k, m, T, U) => {
        const v = clamp(+p.n || 0, 0, 100) * grow(k, .1, 1.8);
        if (m === 0) { box(c, -420, -26, 840, 52, hexA(p.c1, .15), 26); box(c, -420, -26, 840 * v / 100, 52, p.c2, 26); U.n(Math.round(v) + '%', -420 + 840 * v / 100, -80, 48, p.c1); }
        else if (m === 1) { for (let i = 0; i < 20; i++) box(c, -420 + i * 42, -36, 34, 72, i < v / 5 ? p.c2 : hexA(p.c1, .12), 8); U.n(Math.round(v) + '%', 0, -110, 60, p.c1); }
        else if (m === 2) { ring(c, 0, 0, 200, hexA(p.c1, .12), 34); ring(c, 0, 0, 200, p.c2, 34, -PI / 2, -PI / 2 + TAU * v / 100); U.n(Math.round(v) + '%', 0, 0, 100, p.c1); }
        else if (m === 3) { c.strokeStyle = p.c1; c.lineWidth = 10; rr(c, -120, -260, 240, 480, 30); c.stroke(); box(c, -50, -290, 100, 30, p.c1, 8); box(c, -100, 200 - 440 * v / 100, 200, 440 * v / 100, v < 20 ? '#FF4D4D' : p.c2, 18); U.n(Math.round(v) + '%', 0, 0, 70, p.c1, { sh: 1 }); }
        else { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + T * 3; disc(c, Math.cos(a) * 110, Math.sin(a) * 110 - 60, 10 + (i / 12) * 8, hexA(p.c2, i / 12)); } box(c, -360, 140, 720, 16, hexA(p.c1, .15), 8); box(c, -360, 140, 720 * v / 100, 16, p.c2, 8); U.n(Math.round(v) + '%', 0, -60, 54, p.c1); }
        U.t(p.t1, 0, m === 3 ? 330 : m === 2 ? 290 : 240 - (m === 4 ? 0 : 100), 48, hexA(p.c1, .85), { max: 860 });
      }],
      ['بطاقات أرقام', 'Stat cards', [['صف', 'Row'], ['عمود', 'Column'], ['شبكة', 'Grid'], ['فواصل', 'Dividers'], ['أيقونات', 'Icons']], { t: { t1: ['البنود', '320|كم\n14|ساعة\n6|شباب', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 4), n = R.length, icons = ['route', 'clock', 'users', 'flame'];
        R.forEach((r, i) => { const q = E.back(clamp((k.lt - .1 - i * .15) / .5, 0, 1)), v = num(r[0]) * grow(k, .2 + i * .15, 1.2);
          let x = 0, y = 0, w = 300, h = 260; if (m === 0 || m === 3 || m === 4) x = ((n - 1) / 2 - i) * 330; else if (m === 1) { y = (i - (n - 1) / 2) * 230; w = 600; h = 200; } else { x = (i % 2 ? -1 : 1) * 170; y = (Math.floor(i / 2) - .5) * 290; }
          at(c, x, y, 0, clamp(q, 0, 1.1), () => { if (m !== 3) { glass(c, -w / 2, -h / 2, w, h, 30, .55); } else if (i) seg(c, 165, -100, 165, 100, hexA(p.c1, .3), 3);
            if (m === 4) ico(c, icons[i % 4], 0, -70, 60, p.c2, 2.4);
            U.n(fmt(v), m === 1 ? 120 : 0, m === 4 ? 20 : -20, 90, m === 3 ? p.c2 : p.c1); U.t(r[1], m === 1 ? -150 : 0, m === 1 ? -20 : m === 4 ? 90 : 70, 40, m === 3 ? p.c1 : p.c2, { max: w - 30 }); }); });
      }],
      ['مقارنة رقمين', 'Number versus', [['نص ونص', 'Split'], ['ميزان', 'Balance'], ['أعمدة', 'Columns'], ['دوائر', 'Circles'], ['قبل وبعد', 'Before/after']], { t: { t1: ['البنود', 'FJ|16\nباترول|19', 'a'], t2: ['العنوان', 'لتر لكل ١٠٠ كم'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 2), a = num((R[0] || [])[1]), b = num((R[1] || [])[1]), g = grow(k, .2, 1.4), mx = Math.max(a, b, 1);
        U.t(p.t2, 0, -360, 48, hexA(p.c1, .8));
        if (m === 0) { box(c, 0, -280, 4, 560, hexA(p.c1, .3), 2); [[230, R[0], a, p.c2], [-230, R[1], b, p.c3]].forEach(([x, r, v, col]) => { U.n(fmt(v * g), x, -20, 170, col); U.t((r || [])[0], x, 130, 54, p.c1); }); U.t('ضد', 0, -20, 44, p.c1); }
        else if (m === 1) { const tilt = (b - a) / mx * .25 * g; at(c, 0, 100, 0, null, () => { c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, -20); c.lineTo(-50, 160); c.lineTo(50, 160); c.fill(); at(c, 0, -20, tilt, null, () => { seg(c, -330, 0, 330, 0, p.c1, 10); [[260, R[0], a, p.c2], [-260, R[1], b, p.c3]].forEach(([x, r, v, col]) => { at(c, x, 0, -tilt, null, () => { seg(c, -60, 0, 0, 80, p.c1, 3); seg(c, 60, 0, 0, 80, p.c1, 3); box(c, -90, 80, 180, 18, col, 9); U.n(fmt(v * g), 0, 150, 60, col); U.t((r || [])[0], 0, 210, 40, p.c1); }); }); }); }); }
        else if (m === 2) { [[150, R[0], a, p.c2], [-150, R[1], b, p.c3]].forEach(([x, r, v, col]) => { const h = 460 * v / mx * g; box(c, x - 90, 240 - h, 180, h, col, 14); U.n(fmt(v * g), x, 200 - h, 70, p.c1); U.t((r || [])[0], x, 300, 46, p.c1); }); }
        else if (m === 3) { [[200, R[0], a, p.c2], [-200, R[1], b, p.c3]].forEach(([x, r, v, col]) => { const rr0 = 60 + 120 * Math.sqrt(v / mx) * g; disc(c, x, 0, rr0, hexA(col, .9)); U.n(fmt(v * g), x, 0, 70, over(col)); U.t((r || [])[0], x, 230, 46, p.c1); }); }
        else { [[1, R[0], a, p.c3, 'قبل'], [-1, R[1], b, p.c2, 'بعد']].forEach(([s, r, v, col, lb], i) => { const y = -120 + i * 260, q = ease(k, .2 + i * .4, .6); c.globalAlpha = q; pill(c, 300, y, 140, 60, col); U.t(lb, 300, y, 34, over(col)); U.t((r || [])[0], 80, y, 48, p.c1, { align: 'right' }); U.n(fmt(v * q), -260, y, 90, col); c.globalAlpha = 1; }); ico(c, 'arrow-down', 0, 15, 60, p.c1, 3); }
      }],
      ['تقييم', 'Rating', [['نجوم', 'Stars'], ['رقم كبير', 'Big score'], ['أشرطة', 'Breakdown'], ['شارة', 'Badge'], ['قلوب', 'Hearts']], { t: { n: ['الرقم', [4.8, 9.2, 4.6, 5, 4]], t1: ['النص', ['تقييم المخيم', 'من ١٠', '٢٣٠ تقييم', 'الأفضل', 'حبيناه']] } }, (c, p, k, m, T, U) => {
        const v = +p.n || 0, mx = m === 1 ? 10 : 5, g = grow(k, .1, 1.4);
        const star = (x, y, r, f) => { c.save(); c.translate(x, y); const pth = () => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, R = i % 2 ? r * .45 : r; c.lineTo(Math.cos(a) * R, Math.sin(a) * R); } c.closePath(); }; pth(); c.fillStyle = hexA(p.c1, .18); c.fill(); c.save(); pth(); c.clip(); c.fillStyle = p.c2; c.fillRect(-r, -r, 2 * r * f, 2 * r); c.restore(); c.restore(); };
        if (m === 0 || m === 4) { for (let i = 0; i < 5; i++) { const f = clamp(v * g - i, 0, 1), x = (i - 2) * 160; if (m === 0) star(x, 0, 70, f); else { c.save(); c.translate(x, 0); c.fillStyle = hexA(p.c1, .18); const hp = () => { c.beginPath(); c.moveTo(0, 50); c.bezierCurveTo(-90, -10, -40, -80, 0, -30); c.bezierCurveTo(40, -80, 90, -10, 0, 50); }; hp(); c.fill(); c.save(); hp(); c.clip(); c.fillStyle = p.c3; c.fillRect(-70, -70, 140 * f, 140); c.restore(); c.restore(); } } U.n(f1(v * g), 0, -170, 110, p.c1); U.t(p.t1, 0, 150, 48, hexA(p.c1, .8)); }
        else if (m === 1) { U.n(f1(v * g), 0, -30, 260, p.c2); U.t(p.t1, 0, 140, 56, p.c1); ring(c, 0, -30, 300, hexA(p.c2, .2), 10); ring(c, 0, -30, 300, p.c2, 10, -PI / 2, -PI / 2 + TAU * v / mx * g); }
        else if (m === 2) { [70, 20, 6, 3, 1].forEach((pc, i) => { const y = -160 + i * 80; U.n(String(5 - i), 330, y, 40, p.c1); star(270, y, 24, 1); box(c, -360, y - 14, 580, 28, hexA(p.c1, .12), 14); box(c, 220 - 580 * pc / 100 * g, y - 14, 580 * pc / 100 * g, 28, p.c2, 14); }); U.n(f1(v), 0, -300, 90, p.c1); U.t(p.t1, 0, 260, 44, hexA(p.c1, .8)); }
        else { const q = E.back(clamp(k.lt / .5, 0, 1)); at(c, 0, 0, 0, clamp(q, 0, 1.1), () => { for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; disc(c, Math.cos(a) * 200, Math.sin(a) * 200, 50, p.c2); } disc(c, 0, 0, 210, p.c2); ring(c, 0, 0, 170, over(p.c2), 4); U.n(f1(v), 0, -30, 120, over(p.c2)); U.t(p.t1, 0, 80, 44, over(p.c2)); }); }
      }],
      ['سعر', 'Price', [['بطاقة', 'Tag'], ['تخفيض', 'Price drop'], ['ختم', 'Stamp'], ['فاتورة', 'Receipt line'], ['كبير', 'Big']], { t: { n: ['الرقم', [12.5, 25, 9.9, 7.75, 99]], t1: ['الوحدة', 'د.ك'], t2: ['النص', ['خيمة ٤ أشخاص', 'بدل ٣٥', 'عرض الويكند', 'المجموع', 'فقط']] } }, (c, p, k, m, T, U) => {
        const v = (+p.n || 0), s = v % 1 ? v.toFixed(v * 100 % 10 ? 2 : 1) : String(v), q = E.back(clamp(k.lt / .5, 0, 1));
        if (m === 0) at(c, 0, 0, -.08 + Math.sin(T * 2) * .03, clamp(q, 0, 1.15), () => { drop(c, 30, .35); c.fillStyle = p.c2; c.beginPath(); c.moveTo(-300, -130); c.lineTo(220, -130); c.lineTo(330, 0); c.lineTo(220, 130); c.lineTo(-300, 130); c.closePath(); c.fill(); nod(c); disc(c, 230, 0, 22, 'rgba(0,0,0,.35)'); U.n(s, -60, -20, 120, over(p.c2)); U.t(p.t1, -60, 70, 40, over(p.c2)); });
        else if (m === 1) { const old = num(p.t2) || v * 1.5, g = grow(k, .2, .6); U.n(String(old), 0, -140, 80, hexA(p.c1, .6)); seg(c, -120, -140, -120 + 240 * g, -140, '#FF4D4D', 8); c.globalAlpha = ease(k, .7, .5); U.n(s, 0, 20, 200, p.c2); U.t(p.t1, 0, 160, 50, p.c1); c.globalAlpha = 1; }
        else if (m === 2) at(c, 0, 0, -.15, 2 - clamp(q, 0, 1), () => { c.globalAlpha = clamp(q, 0, 1); ring(c, 0, 0, 230, p.c2, 12); ring(c, 0, 0, 200, p.c2, 4); U.n(s, 0, -10, 130, p.c2); U.t(p.t2, 0, 110, 40, p.c2); U.t(p.t1, 0, -120, 40, p.c2); c.globalAlpha = 1; });
        else if (m === 3) { box(c, -400, -150, 800, 300, '#F6F2E8', 4); for (let x = -400; x < 400; x += 40) { c.fillStyle = '#F6F2E8'; c.beginPath(); c.moveTo(x, 150); c.lineTo(x + 20, 170); c.lineTo(x + 40, 150); c.fill(); } seg(c, -360, 0, 360, 0, 'rgba(0,0,0,.3)', 3, [10, 10]); U.t(p.t2, 330, -70, 52, '#222', { align: 'right' }); U.n(s + ' ' + p.t1, -330, 70, 72, '#111', { align: 'left', dir: 'rtl' }); }
        else { U.t(p.t2, 0, -200, 50, hexA(p.c1, .8)); U.n(s, 0, 0, 300, p.c2, { sh: 1 }); U.t(p.t1, 0, 190, 70, p.c1); }
      }],
      ['عداد سرعة', 'Gauge', [['عداد', 'Speedometer'], ['نص دائرة', 'Half dial'], ['شرائح', 'Segments'], ['رقمي', 'Digital'], ['حراري', 'Heat']], { t: { n: ['الرقم', [120, 75, 6000, 88, 42]], t1: ['الوحدة', ['كم/س', '%', 'RPM', 'كم/س', '°']], t2: ['النص', ['السرعة', 'الإنجاز', 'دورات المحرك', 'على الطريق', 'حرارة الرمل']] } }, (c, p, k, m, T, U) => {
        const v = (+p.n || 0), mx = v <= 100 ? 100 : Math.pow(10, Math.ceil(Math.log10(v))) / (v > 5000 ? 1 : 2) * (v > Math.pow(10, Math.ceil(Math.log10(v))) / 2 ? 2 : 1), f = clamp(v / mx, 0, 1) * grow(k, .1, 1.6) + Math.sin(T * 9) * .004, a0 = PI * .75, sp = PI * 1.5;
        if (m === 0 || m === 4) { ring(c, 0, 0, 250, hexA(p.c1, .12), 30, a0, a0 + sp); if (m === 4) { c.strokeStyle = lin(c, -250, 0, 250, 0, '#1FA3A8', '#F2C14E', '#FF4D4D'); c.lineWidth = 30; c.beginPath(); c.arc(0, 0, 250, a0, a0 + sp * f); c.stroke(); } else ring(c, 0, 0, 250, p.c2, 30, a0, a0 + sp * f); for (let i = 0; i <= 10; i++) { const a = a0 + sp * i / 10; seg(c, Math.cos(a) * 200, Math.sin(a) * 200, Math.cos(a) * 220, Math.sin(a) * 220, p.c1, 4); } const a = a0 + sp * f; seg(c, 0, 0, Math.cos(a) * 190, Math.sin(a) * 190, p.c3 === '#1FA3A8' ? p.c3 : p.c2, 8); disc(c, 0, 0, 20, p.c1); U.n(fmt(f * mx), 0, 120, 90, p.c1); U.t(p.t1, 0, 200, 40, p.c2); }
        else if (m === 1) { ring(c, 0, 100, 300, hexA(p.c1, .12), 50, PI, TAU); ring(c, 0, 100, 300, p.c2, 50, PI, PI + PI * f); U.n(fmt(f * mx), 0, 40, 120, p.c1); U.t(p.t1, 0, 130, 44, p.c2); }
        else if (m === 2) { for (let i = 0; i < 24; i++) { const a = a0 + sp * (i + .5) / 24, on_ = i / 24 < f; ring(c, 0, 0, 240, on_ ? (i > 18 ? '#FF4D4D' : p.c2) : hexA(p.c1, .12), 44, a - .05, a + .05); } U.n(fmt(f * mx), 0, 0, 110, p.c1); U.t(p.t1, 0, 90, 40, p.c2); }
        else { box(c, -330, -120, 660, 240, '#0B0F0E', 24); U.n(fmt(f * mx), 60, 0, 150, p.c2, { font: 'Handjet', glow: p.c2 }); U.t(p.t1, -230, 50, 40, hexA(p.c2, .8)); }
        U.t(p.t2, 0, m === 1 ? 220 : m === 3 ? 180 : 290, 46, hexA(p.c1, .8));
      }],
      ['خط زمني', 'Timeline', [['أفقي', 'Horizontal'], ['عمودي', 'Vertical'], ['متعرج', 'Zigzag'], ['دوائر', 'Milestones'], ['سنوات', 'Years']], { t: { t1: ['البنود', '٢٠١٨|أول رحلة\n٢٠٢٠|شرينا الـFJ\n٢٠٢٣|عبرنا الربع الخالي\n٢٠٢٦|القناة', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), n = R.length, g = grow(k, .1, 2);
        if (m === 1 || m === 3) { seg(c, 0, -360, 0, -360 + 720 * g, hexA(p.c1, .5), 5); R.forEach((r, i) => { const y = -300 + i * 600 / (n - 1 || 1), q = ease(k, .3 + i * .25, .5); disc(c, 0, y, m === 3 ? 40 * q : 18 * q, i === n - 1 ? p.c2 : p.c3); if (m === 3) U.n(String(i + 1), 0, y, 34 * q, over(p.c3)); c.globalAlpha = q; U.n(r[0], i % 2 || m === 3 ? -70 : 70, y - 20, 50, p.c2, { align: i % 2 || m === 3 ? 'right' : 'left' }); U.t(r[1], i % 2 || m === 3 ? -70 : 70, y + 34, 36, p.c1, { align: i % 2 || m === 3 ? 'right' : 'left', max: 400 }); c.globalAlpha = 1; }); }
        else if (m === 2) { c.strokeStyle = hexA(p.c1, .5); c.lineWidth = 5; c.beginPath(); R.forEach((r, i) => c.lineTo(380 - i * 760 / (n - 1 || 1), i % 2 ? 120 : -120)); c.stroke(); R.forEach((r, i) => { const x = 380 - i * 760 / (n - 1 || 1), y = i % 2 ? 120 : -120, q = ease(k, .3 + i * .25, .5); disc(c, x, y, 22 * q, p.c2); c.globalAlpha = q; U.n(r[0], x, y + (i % 2 ? 80 : -80), 44, p.c2); U.t(r[1], x, y + (i % 2 ? 136 : -136), 32, p.c1, { max: 260 }); c.globalAlpha = 1; }); }
        else { seg(c, 420, 0, 420 - 840 * g, 0, hexA(p.c1, .5), 5); R.forEach((r, i) => { const x = 360 - i * 720 / (n - 1 || 1), q = ease(k, .3 + i * .25, .5); disc(c, x, 0, 20 * q, p.c2); c.globalAlpha = q; if (m === 4) U.n(r[0], x, -110, 70, p.c2); else U.n(r[0], x, -70, 46, p.c2); U.t(r[1], x, 80, 34, p.c1, { max: 720 / n }); c.globalAlpha = 1; }); }
      }],
      ['فطيرة', 'Pie chart', [['فطيرة', 'Pie'], ['منفصلة', 'Exploded'], ['قطعة بارزة', 'Highlight slice'], ['مربعات', 'Waffle'], ['شريط مقسوم', 'Stacked bar']], { t: { t1: ['البنود', 'رمل|55\nصخور|25\nطين|20', 'a'], t2: ['العنوان', 'نوع الطريق'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), tot = R.reduce((a, r) => a + num(r[1]), 0) || 1, cols = [p.c2, p.c3, mix(p.c2, '#FFFFFF', .4), mix(p.c3, '#000000', .3), p.c1, mix(p.c2, p.c3, .5)], g = grow(k, .1, 1.4);
        U.t(p.t2, 0, -360, 52, p.c1);
        if (m === 3) { let idx = 0, acc = 0; for (let i = 0; i < 100; i++) { while (idx < R.length - 1 && i >= acc + num(R[idx][1]) / tot * 100) { acc += num(R[idx][1]) / tot * 100; idx++; } const q = clamp(g * 100 - i, 0, 1); box(c, 270 - (i % 10) * 60, -240 + Math.floor(i / 10) * 50, 50 * q, 40 * q, cols[idx], 6); } }
        else if (m === 4) { let x = 400; R.forEach((r, i) => { const w = 800 * num(r[1]) / tot * g; box(c, x - w, -50, w, 100, cols[i], 0); if (w > 90) U.n(Math.round(num(r[1]) / tot * 100) + '%', x - w / 2, 0, 40, over(cols[i])); x -= w; }); }
        else { let a = -PI / 2; R.forEach((r, i) => { const da = num(r[1]) / tot * TAU * g, mid = a + da / 2, off = m === 1 ? 20 : m === 2 && i === 0 ? 50 : 0; c.fillStyle = cols[i]; c.beginPath(); c.moveTo(Math.cos(mid) * off, Math.sin(mid) * off - 20); c.arc(Math.cos(mid) * off, Math.sin(mid) * off - 20, 240, a, a + da); c.fill(); if (g > .9) U.n(Math.round(num(r[1]) / tot * 100) + '%', Math.cos(mid) * (150 + off), Math.sin(mid) * (150 + off) - 20, 40, over(cols[i])); a += da; }); }
        R.forEach((r, i) => { const x = ((R.length - 1) / 2 - i) * 230, y = m === 4 ? 120 : 330; disc(c, x + 70, y, 14, cols[i]); U.t(r[0], x + 45, y, 36, p.c1, { align: 'right', dir: 'rtl' }); });
      }],
      ['أيقونات نسبة', 'Icon ratio', [['أشخاص', 'People'], ['سيارات', 'Cars'], ['خيام', 'Tents'], ['قلوب', 'Hearts'], ['نقاط', 'Dots']], { t: { n: ['الرقم', [7, 3, 6, 8, 64]], t1: ['النص', ['من ١٠ يفضلون البر بالشتاء', 'من ١٠ سيارات دفع رباعي', 'من ١٠ مخيمات مرخصة', 'من ١٠ رجعوا مرة ثانية', '% من الطريق رملي']] } }, (c, p, k, m, T, U) => {
        const tot = m === 4 ? 100 : 10, v = Math.round(+p.n || 0), icn = ['user', 'car', 'tent', 'heart', ''][m];
        for (let i = 0; i < tot; i++) { const cols = m === 4 ? 10 : 5, x = ((cols - 1) / 2 - (i % cols)) * (m === 4 ? 70 : 150), y = (Math.floor(i / cols) - (tot / cols - 1) / 2) * (m === 4 ? 56 : 170) - 60, q = ease(k, i * (m === 4 ? .015 : .08), .3), on_ = i < v; c.globalAlpha = q; if (m === 4) disc(c, x, y, 20, on_ ? p.c2 : hexA(p.c1, .15)); else ico(c, icn, x, y, 110, on_ ? p.c2 : hexA(p.c1, .25), 2.4); c.globalAlpha = 1; }
        U.n(String(Math.round(v * grow(k, .2, 1.2))) + (m === 4 ? '%' : '/10'), 0, m === 4 ? -400 : -300, 100, p.c2); U.t(p.t1, 0, m === 4 ? 360 : 260, 46, p.c1, { max: 900 });
      }],
      ['منصة ترتيب', 'Podium', [['منصة', 'Podium'], ['ميداليات', 'Medals'], ['كؤوس', 'Trophies'], ['أعمدة', 'Columns'], ['قائمة', 'List']], { t: { t1: ['البنود', 'جبل حفيت|1\nالسالمي|2\nالخيران|3', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 3), H0 = [360, 260, 190], X = [0, -270, 270], MC = ['#F2C14E', '#C9D1D6', '#C98A4A'];
        R.forEach((r, i) => { const q = E.back(clamp((k.lt - .2 - (2 - i) * .25) / .6, 0, 1)), h = H0[i] * clamp(q, 0, 1);
          if (m === 4) { const y = -160 + i * 170; c.globalAlpha = clamp(q, 0, 1); glass(c, -400, y - 70, 800, 140, 30, .55); disc(c, 300, y, 50, MC[i]); U.n(String(i + 1), 300, y, 50, '#111'); U.t(r[0], 200, y, 54, p.c1, { align: 'right' }); c.globalAlpha = 1; return; }
          if (m === 0 || m === 3) { box(c, X[i] - 120, 300 - h, 240, h, m === 3 ? MC[i] : i ? p.c3 : p.c2, m === 3 ? 20 : 4); U.n(String(i + 1), X[i], 300 - h + 70, 90, over(m === 3 ? MC[i] : i ? p.c3 : p.c2)); U.t(r[0], X[i], 240 - h, 44, p.c1, { max: 260 }); }
          else if (m === 1) at(c, X[i], -40 + i * 40, Math.sin(T * 2 + i) * .08, clamp(q, 0, 1.1), () => { seg(c, -30, -200, 0, -100, p.c2, 18); seg(c, 30, -200, 0, -100, p.c3, 18); disc(c, 0, 0, 100 - i * 10, MC[i]); ring(c, 0, 0, 80 - i * 10, 'rgba(0,0,0,.2)', 6); U.n(String(i + 1), 0, 0, 80, '#3A2A0A'); U.t(r[0], 0, 160, 44, p.c1, { max: 260 }); });
          else at(c, X[i], -20 + i * 50, 0, clamp(q, 0, 1.1) * (1 - i * .15), () => { ico(c, 'trophy', 0, 0, 200, MC[i], 2.2); U.t(r[0], 0, 160, 46, p.c1, { max: 300 }); }); });
      }],
      ['عد الأيام', 'Days countdown', [['بطاقات', 'Cards'], ['تقويم', 'Calendar'], ['كبير', 'Big'], ['حلقات', 'Rings'], ['شريط', 'Strip']], { t: { n: ['الرقم', [12, 3, 30, 7, 45]], t1: ['النص', ['يوم على الكشتة', 'أيام ونطلع', 'يوم على الموسم', 'أيام', 'يوم على الإجازة']] } }, (c, p, k, m, T, U) => {
        const d = Math.round(+p.n || 0), hh = 23 - Math.floor(k.lt * 2) % 24, mm = 59 - Math.floor(k.lt * 20) % 60, ss = 59 - Math.floor(k.lt) % 60;
        if (m === 0 || m === 4) { const L = [[d, 'يوم'], [hh, 'ساعة'], [mm, 'دقيقة'], [ss, 'ثانية']]; L.forEach(([v, l], i) => { const x = (1.5 - i) * 230, q = ease(k, i * .1, .5); c.globalAlpha = q; if (m === 0) box(c, x - 100, -130, 200, 220, 'rgba(0,0,0,.5)', 20); else if (i) U.n(':', x + 115, -30, 90, p.c2); U.n(pad(v), x, -30, 110, p.c1); U.t(l, x, m === 0 ? 130 : 70, 36, p.c2); c.globalAlpha = 1; }); U.t(p.t1, 0, 260, 48, hexA(p.c1, .85)); }
        else if (m === 1) { const q = E.back(clamp(k.lt / .5, 0, 1)); at(c, 0, 0, 0, clamp(q, 0, 1.1), () => { box(c, -230, -260, 460, 520, '#FFFFFF', 40); box(c, -230, -260, 460, 130, p.c2, 40); box(c, -230, -170, 460, 40, p.c2, 0); [-120, 120].forEach(x => box(c, x - 14, -300, 28, 80, '#333', 14)); U.t('باقي', 0, -195, 48, over(p.c2)); U.n(String(d), 0, 40, 220, '#111'); U.t(p.t1, 0, 190, 36, '#333', { max: 420 }); }); }
        else if (m === 2) { U.n(String(Math.round(d + (1 - grow(k, 0, 1.5)) * 30)), 0, -40, 380, p.c1, { sh: 1 }); U.t(p.t1, 0, 200, 60, p.c2); }
        else { [[d / 60, 'يوم', d], [hh / 24, 'ساعة', hh], [mm / 60, 'دقيقة', mm]].forEach(([f, l, v], i) => { const x = (1 - i) * 300; ring(c, x, 0, 120, hexA(p.c1, .12), 18); ring(c, x, 0, 120, p.c2, 18, -PI / 2, -PI / 2 + TAU * clamp(f, 0, 1)); U.n(pad(v), x, -10, 70, p.c1); U.t(l, x, 50, 30, p.c2); }); U.t(p.t1, 0, 230, 48, hexA(p.c1, .85)); }
      }],
      ['حرارة', 'Temperature', [['ميزان', 'Thermometer'], ['رقم وشمس', 'Sun & number'], ['أعلى وأقل', 'High & low'], ['أسبوع', 'Week'], ['تدرج', 'Gradient bar']], { t: { n: ['الرقم', [42, 24, 18, 21, 33]], t1: ['النص', ['حر الظهر', 'الجو اليوم', 'الكويت', 'هالأسبوع', 'الإحساس']] } }, (c, p, k, m, T, U) => {
        const v = +p.n || 0, g = grow(k, .1, 1.4);
        if (m === 0) { c.strokeStyle = p.c1; c.lineWidth = 10; rr(c, -50, -320, 100, 520, 50); c.stroke(); disc(c, 0, 220, 80, '#FF4D4D'); box(c, -26, 180 - 460 * clamp(v / 50, 0, 1) * g, 52, 460 * clamp(v / 50, 0, 1) * g + 40, '#FF4D4D', 26); for (let i = 0; i <= 5; i++) seg(c, 60, 180 - i * 92, 90, 180 - i * 92, p.c1, 4); U.n(Math.round(v * g) + '°', -190, -50, 110, p.c1); U.t(p.t1, -190, 60, 44, p.c2); }
        else if (m === 1) { at(c, 0, -160, T * .3, null, () => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; seg(c, Math.cos(a) * 130, Math.sin(a) * 130, Math.cos(a) * 180, Math.sin(a) * 180, p.c2, 10); } }); disc(c, 0, -160, 100, p.c2); U.n(Math.round(v * g) + '°', 0, 130, 170, p.c1); U.t(p.t1, 0, 260, 48, hexA(p.c1, .8)); }
        else if (m === 2) { U.t(p.t1, 0, -220, 56, p.c1); [[v + 9, 'arrow-up', '#FF4D4D'], [v - 8, 'arrow-down', '#5EB0FF']].forEach(([t, ic, col], i) => { const x = i ? -180 : 180; ico(c, ic, x, -60, 70, col, 3); U.n(Math.round(t * g) + '°', x, 70, 130, p.c1); }); }
        else if (m === 3) { const D = ['سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة']; D.forEach((d, i) => { const x = 390 - i * 130, t = v + Math.round(Math.sin(i * 1.3) * 5), q = ease(k, i * .08, .4); c.globalAlpha = q; U.t(d, x, -150, 30, hexA(p.c1, .7)); ico(c, i % 3 ? 'sun' : 'cloud', x, -60, 60, i % 3 ? p.c2 : p.c1, 2.2); U.n(t + '°', x, 40, 46, p.c1); box(c, x - 8, 160 - t * 4, 16, t * 4, p.c2, 8); c.globalAlpha = 1; }); U.t(p.t1, 0, 260, 44, p.c2); }
        else { c.fillStyle = lin(c, -400, 0, 400, 0, '#5EB0FF', '#8EE3C8', '#F2C14E', '#FF6B2C', '#D6452B'); rr(c, -400, -24, 800, 48, 24); c.fill(); const x = -400 + 800 * clamp(v / 50, 0, 1) * g; disc(c, x, 0, 40, '#FFFFFF'); ring(c, x, 0, 40, '#111', 5); U.n(Math.round(v * g) + '°', x, -100, 80, p.c1); U.t(p.t1, 0, 110, 46, p.c2); }
      }],
      ['مؤشر نمو', 'Growth KPI', [['سهم', 'Arrow'], ['شارة', 'Badge'], ['خط صغير', 'Sparkline'], ['قبل وبعد', 'Then/now'], ['نزول', 'Down']], { t: { n: ['الرقم', [38, 12, 240, 65, 15]], t1: ['النص', ['زيادة المشاهدات', 'هالشهر', 'متابع جديد', 'من ٢٠٢٥', 'استهلاك البنزين']] } }, (c, p, k, m, T, U) => {
        const v = (+p.n || 0) * grow(k, .1, 1.4), up = m !== 4, col = up ? '#2EE6A6' : '#FF4D4D';
        if (m === 0 || m === 4) { at(c, -260, 0, 0, null, () => { c.fillStyle = col; c.beginPath(); if (up) { c.moveTo(0, -130); c.lineTo(110, 10); c.lineTo(40, 10); c.lineTo(40, 130); c.lineTo(-40, 130); c.lineTo(-40, 10); c.lineTo(-110, 10); } else { c.moveTo(0, 130); c.lineTo(110, -10); c.lineTo(40, -10); c.lineTo(40, -130); c.lineTo(-40, -130); c.lineTo(-40, -10); c.lineTo(-110, -10); } c.fill(); }); U.n((up ? '+' : '-') + Math.round(v) + '%', 100, -30, 170, p.c1); U.t(p.t1, 100, 110, 46, p.c2); }
        else if (m === 1) { const q = E.back(clamp(k.lt / .5, 0, 1)); at(c, 0, 0, 0, clamp(q, 0, 1.1), () => { pill(c, 0, 0, 520, 160, hexA(col, .2)); c.strokeStyle = col; c.lineWidth = 5; rr(c, -260, -80, 520, 160, 80); c.stroke(); ico(c, 'trending-up', -170, 0, 80, col, 3); U.n('+' + Math.round(v) + '%', 60, 0, 90, col); }); U.t(p.t1, 0, 150, 46, p.c1); }
        else if (m === 2) { const g = grow(k, .1, 1.6); c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); for (let i = 0; i <= 30 * g; i++) { const x = -380 + i * 25, y = 60 - i * 5 - Math.sin(i * 1.3) * 18; c.lineTo(x, y); } c.stroke(); U.n('+' + Math.round(v), 0, -180, 120, p.c1); U.t(p.t1, 0, 200, 46, p.c2); }
        else { const a = Math.round(+p.n || 0); U.t('قبل', 250, -120, 40, hexA(p.c1, .7)); U.n(String(Math.round(a * .6)), 250, 0, 120, hexA(p.c1, .7)); ico(c, 'arrow-left', 0, 0, 90, col, 3); U.t('الحين', -250, -120, 40, col); U.n(String(Math.round(v)), -250, 0, 140, col); U.t(p.t1, 0, 160, 44, p.c2); }
      }],
      ['منحنى جبلي', 'Elevation profile', [['جبل', 'Mountain'], ['كثبان', 'Dunes'], ['خط مع نقطة', 'Marker'], ['طبقات', 'Layers'], ['شبكة', 'Grid']], { t: { n: ['الرقم', [1249, 85, 640, 1249, 320]], t1: ['الوحدة', 'م'], t2: ['النص', ['أعلى نقطة', 'ارتفاع الطعس', 'وصلنا', 'جبل حفيت', 'الصعود']] } }, (c, p, k, m, T, U) => {
        const g = grow(k, .1, 2), f = x => m === 1 ? Math.abs(Math.sin(x * 9)) * .5 + Math.sin(x * 3) * .2 + .2 : Math.exp(-Math.pow((x - .55) * 3.2, 2)) * .85 + Math.sin(x * 23) * .04 + .1, P = []; for (let i = 0; i <= 80; i++) P.push([400 - i * 10, 240 - f(i / 80) * 480]);
        if (m === 4) for (let i = 0; i < 6; i++) { seg(c, -400, 240 - i * 96, 400, 240 - i * 96, hexA(p.c1, .1), 2); seg(c, 400 - i * 160, -260, 400 - i * 160, 240, hexA(p.c1, .1), 2); }
        c.save(); c.beginPath(); c.rect(400 - 820 * g, -400, 830 * g, 700); c.clip();
        if (m === 3) [[.6, p.c3, 60], [.8, mix(p.c2, '#000', .3), 30], [1, p.c2, 0]].forEach(([s, col, o]) => { c.fillStyle = col; c.beginPath(); c.moveTo(400, 240); P.forEach(([x, y]) => c.lineTo(x, 240 - (240 - y) * s + o * 0)); c.lineTo(-400, 240); c.fill(); });
        else { c.fillStyle = lin(c, 0, -240, 0, 240, hexA(p.c2, .8), hexA(p.c2, .05)); c.beginPath(); c.moveTo(400, 240); P.forEach(q => c.lineTo(...q)); c.lineTo(-400, 240); c.fill(); c.strokeStyle = p.c1; c.lineWidth = 5; c.beginPath(); P.forEach(q => c.lineTo(...q)); c.stroke(); }
        c.restore(); const pk = P.reduce((a, b) => b[1] < a[1] ? b : a); if (g > .6 || m === 2) { const q = m === 2 ? P[Math.min(80, Math.floor(80 * g))] : pk; disc(c, q[0], q[1], 16, p.c1); seg(c, q[0], q[1] - 20, q[0], q[1] - 110, p.c1, 3); U.n(fmt((+p.n || 0) * (m === 2 ? (240 - q[1]) / (240 - pk[1]) : 1)) + ' ' + p.t1, q[0], q[1] - 150, 52, p.c1); }
        U.t(p.t2, 0, 320, 46, p.c2);
      }],
      ['نسبة كبيرة', 'Big ratio', [['كسر', 'Fraction'], ['واحد من', 'One in'], ['ضعف', 'Multiplier'], ['نص بالنص', 'Half'], ['دائرة جزء', 'Part circle']], { t: { t1: ['القيمة', ['1/3', '1 من 4', '×2', '50%', '3/4']], t2: ['النص', ['من الطريق بدون إشارة', 'سيارات تحتاج سحب', 'أسرع من العادي', 'رمل ونص صخر', 'من الخزان خلص']] } }, (c, p, k, m, T, U) => {
        const q = E.back(clamp(k.lt / .55, 0, 1)), s = String(p.t1), parts = s.split(/[\/]|من/).map(num), fr = parts.length > 1 && parts[1] ? parts[0] / parts[1] : num(s) / 100;
        at(c, 0, -40, 0, clamp(q, 0, 1.1), () => {
          if (m === 0) { const [a, b] = s.split('/'); U.n(a || '', 0, -120, 200, p.c2); seg(c, -130, 0, 130, 0, p.c1, 10); U.n(b || '', 0, 120, 200, p.c1); }
          else if (m === 4) { ring(c, 0, 0, 200, hexA(p.c1, .12), 60); ring(c, 0, 0, 200, p.c2, 60, -PI / 2, -PI / 2 + TAU * clamp(fr, 0, 1) * grow(k, .2, 1.2)); U.n(s, 0, 0, 90, p.c1); }
          else if (m === 3) { c.save(); c.beginPath(); c.arc(0, 0, 220, 0, TAU); c.clip(); box(c, -220, -220, 220, 440, p.c2, 0); box(c, 0, -220, 220, 440, p.c3, 0); c.restore(); U.n(s, 0, 0, 100, '#FFFFFF', { sh: 1 }); }
          else U.t(s, 0, 0, m === 2 ? 320 : 200, p.c2, { font: 'Rubik', dir: 'rtl' }); });
        c.globalAlpha = ease(k, .5, .5); U.t(p.t2, 0, 300, 50, p.c1, { max: 900 }); c.globalAlpha = 1;
      }]
    ];
    fam(DT, 'Numbers & Data', 'dt10_', DTE, { pal: DPAL, font: 'Cairo', y: .45 });

    // ================================================================ قوائم ومقارنات
    const LS = 'قوائم ومقارنات', LPAL = [['#FFFFFF', '#E99320', '#1FA3A8'], ['#FFF3DE', '#D6452B', '#F2C14E'], ['#FFFFFF', '#2EE6A6', '#FF4D4D'], ['#F6E9CF', '#2E8C93', '#C2257A'], ['#FFFFFF', '#5EE6FF', '#FF6B2C']];
    const LL = 'حطب\nماي\nكشاف\nبطانيات\nفحم';
    const card = (c, x, y, w, h, p, a) => { c.globalAlpha = a; drop(c, 24, .25); box(c, x - w / 2, y - h / 2, w, h, K.lumi(p.c1) < .5 ? 'rgba(255,255,255,.95)' : 'rgba(14,30,37,.72)', 24); nod(c); };
    const LSE = [
      ['قائمة صح', 'Checklist', [['دوائر', 'Circles'], ['مربعات', 'Boxes'], ['شطب', 'Cross off'], ['بطاقات', 'Cards'], ['أيقونات', 'Icons']], { t: { t1: ['البنود', LL, 'a'], t2: ['العنوان', 'جهزت؟'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 7), n = R.length, gap = 120, y0 = -(n - 1) * gap / 2 + 60;
        U.t(p.t2, 0, y0 - 160, 70, p.c2);
        R.forEach((r, i) => { const y = y0 + i * gap, q = ease(k, .2 + i * .15, .4), ck = clamp((k.lt - .5 - i * .2) / .3, 0, 1); c.globalAlpha = q;
          if (m === 3) card(c, 0, y, 700, 100, p, q);
          c.globalAlpha = q; const bx = 300;
          if (m === 1) { c.strokeStyle = p.c1; c.lineWidth = 5; rr(c, bx - 28, y - 28, 56, 56, 10); c.stroke(); } else if (m !== 4) ring(c, bx, y, 28, hexA(p.c1, .6), 5); else ico(c, ['flame', 'droplets', 'flashlight', 'bed', 'zap', 'package', 'utensils'][i % 7], bx, y, 56, p.c2, 2.4);
          if (ck > 0 && m !== 2) { if (m !== 4) { if (m === 1) box(c, bx - 28, y - 28, 56, 56, p.c2, 10); else disc(c, bx, y, 28, p.c2); } c.strokeStyle = m === 4 ? p.c2 : over(p.c2); c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); const P = [[-14, 0], [-4, 12], [16, -12]]; const L = ck * 2; c.moveTo(bx + P[0][0] + (m === 4 ? -70 : 0), y + P[0][1]); if (L > 0) c.lineTo(bx + (m === 4 ? -70 : 0) + P[0][0] + (P[1][0] - P[0][0]) * Math.min(1, L), y + P[0][1] + (P[1][1] - P[0][1]) * Math.min(1, L)); if (L > 1) c.lineTo(bx + (m === 4 ? -70 : 0) + P[1][0] + (P[2][0] - P[1][0]) * (L - 1), y + P[1][1] + (P[2][1] - P[1][1]) * (L - 1)); c.stroke(); }
          U.t(r[0], m === 4 ? 150 : 240, y, 54, m === 2 && ck ? hexA(p.c1, .5) : p.c1, { align: 'right', dir: 'rtl' });
          if (m === 2 && ck) { const w = wid(c, r[0], p.font, 54); seg(c, 240, y, 240 - w * ck, y, p.c2, 6); disc(c, bx, y, 28 * ck, p.c2); }
          c.globalAlpha = 1; });
      }],
      ['قائمة مرقمة', 'Numbered list', [['أرقام كبيرة', 'Big numbers'], ['دوائر', 'Circles'], ['خط', 'Rule'], ['بطاقات', 'Cards'], ['ترتيب تنازلي', 'Countdown']], { t: { t1: ['البنود', 'اختار المكان\nشيك على الطقس\nجهز السيارة\nبلغ أهلك\nانطلق', 'a'], t2: ['العنوان', 'خطوات الطلعة'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), n = R.length, gap = 130, y0 = -(n - 1) * gap / 2 + 60, ar = '٠١٢٣٤٥٦٧٨٩';
        U.t(p.t2, 0, y0 - 160, 66, p.c2);
        R.forEach((r, i) => { const idx = m === 4 ? n - i : i + 1, y = y0 + i * gap, q = ease(k, .2 + i * .15, .45), nn = String(idx).replace(/\d/g, d => ar[d]); c.globalAlpha = q;
          if (m === 3) card(c, 0, y, 760, 110, p, q); c.globalAlpha = q;
          if (m === 0) U.n(pad(idx), 320, y, 90, hexA(p.c2, .9)); else if (m === 1 || m === 3) { disc(c, 320, y, 40, p.c2); U.t(nn, 320, y, 46, over(p.c2)); } else if (m === 2) { U.t(nn, 320, y, 60, p.c2); seg(c, 280, y - 40, 280, y + 40, hexA(p.c1, .4), 3); } else { U.n('#' + idx, 320, y, 70, p.c2); }
          at(c, (1 - q) * -60, 0, 0, null, () => U.t(r[0], 240, y, 56, p.c1, { align: 'right', dir: 'rtl', max: 640 })); c.globalAlpha = 1; });
      }],
      ['مميزات وعيوب', 'Pros & cons', [['عمودين', 'Two columns'], ['بطاقتين', 'Two cards'], ['فوق وتحت', 'Stacked'], ['زائد وناقص', 'Plus/minus'], ['ميزان', 'Scale']], { t: { t1: ['البنود', 'هدوء\nنجوم\nجو حلو', 'a'], t2: ['السطر الثاني', 'برد\nرمل\nبعيد', 'a'], t3: ['العنوان', 'التخييم بالشتاء'] } }, (c, p, k, m, T, U) => {
        const A = rows(p.t1).slice(0, 4), B = rows(p.t2).slice(0, 4), good = '#2EE6A6', bad = '#FF4D4D';
        U.t(p.t3, 0, -420, 62, p.c1);
        const col = (L, x, y0, cl, lb, ic, dl, horiz) => { const q0 = ease(k, dl, .4); c.globalAlpha = q0; if (m === 1) card(c, x, y0 + 170, 420, 560, p, q0); c.globalAlpha = q0; U.t(lb, x, y0, 54, cl); L.forEach((r, i) => { const q = ease(k, dl + .2 + i * .12, .4), y = y0 + 110 + i * 100; c.globalAlpha = q; if (m === 3) U.n(ic === 'check' ? '+' : '−', x + 160, y, 60, cl); else ico(c, ic, x + 160, y, 46, cl, 3.4); U.t(r[0], x + 110, y, 46, p.c1, { align: 'right', dir: 'rtl', max: 280 }); c.globalAlpha = 1; }); };
        if (m === 2) { col(A, 0, -330, good, 'الحلو', 'check', .1); col(B, 0, 130, bad, 'المو حلو', 'x', .5); }
        else if (m === 4) { const tilt = (B.length - A.length) * .08; at(c, 0, -120, tilt, null, () => { seg(c, -360, 0, 360, 0, p.c1, 8); }); c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, -120); c.lineTo(-40, 0); c.lineTo(40, 0); c.fill(); col(A, 240, -40, good, 'الحلو', 'check', .1); col(B, -240, -40, bad, 'المو حلو', 'x', .3); }
        else { if (m === 0) seg(c, 0, -300, 0, 300, hexA(p.c1, .3), 3); col(A, 240, -300, good, 'الحلو', 'check', .1); col(B, -240, -300, bad, 'المو حلو', 'x', .3); }
      }],
      ['مقارنة ضد', 'Versus split', [['قطري', 'Diagonal'], ['أفقي', 'Horizontal'], ['عمودي', 'Vertical'], ['دوائر', 'Circles'], ['برق', 'Lightning']], { full: 1, t: { t1: ['الاسم', 'FJ'], t2: ['السطر الثاني', 'باترول'] }, font: ['Lalezar', 'Changa', 'Rubik', 'Cairo', 'Lalezar'] }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, q = E.inOut(clamp(k.lt / .8, 0, 1)), sp = E.back(clamp((k.lt - .5) / .5, 0, 1));
        c.globalAlpha = .9;
        if (m === 0 || m === 4) { c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, 0); c.lineTo(W * q, 0); c.lineTo(W * q - (m === 4 ? 0 : 300), H); c.lineTo(0, H); c.fill(); c.fillStyle = p.c3; c.beginPath(); c.moveTo(W, H); c.lineTo(W - W * q + 300, H); c.lineTo(W - W * q + 600, 0); c.lineTo(W, 0); c.globalAlpha = .9; c.fill(); }
        else if (m === 1) { box(c, 0, 0, W, H / 2 * q, p.c2, 0); box(c, 0, H - H / 2 * q, W, H / 2 * q, p.c3, 0); }
        else if (m === 2) { box(c, W / 2 - W / 2 * q, 0, W / 2 * q, H, p.c3, 0); box(c, W / 2, 0, W / 2 * q, H, p.c2, 0); }
        else { disc(c, W / 2, H / 2 - 420, 330 * q, p.c2); disc(c, W / 2, H / 2 + 420, 330 * q, p.c3); }
        c.globalAlpha = 1;
        const [ax, ay, bx, by] = m === 1 || m === 3 ? [W / 2, H / 2 - 420, W / 2, H / 2 + 420] : [W * .72, H / 2 - 200, W * .28, H / 2 + 200];
        c.globalAlpha = q; U.t(p.t1, ax, ay, 170, over(p.c2), { max: 480 }); U.t(p.t2, bx, by, 170, over(p.c3), { max: 480 }); c.globalAlpha = 1;
        at(c, W / 2, H / 2, 0, clamp(sp, 0, 1.2), () => { if (m === 4) { c.fillStyle = '#FFE14D'; c.beginPath(); c.moveTo(40, -240); c.lineTo(-90, 30); c.lineTo(10, 30); c.lineTo(-40, 240); c.lineTo(100, -40); c.lineTo(0, -40); c.closePath(); c.fill(); } disc(c, 0, 0, 110, '#111111'); ring(c, 0, 0, 110, '#FFFFFF', 8); U.n('VS', 0, 0, 90, '#FFFFFF'); });
      }],
      ['جدول مقارنة', 'Comparison table', [['جدول', 'Table'], ['صح وغلط', 'Ticks'], ['أشرطة', 'Bars'], ['بطاقات', 'Cards'], ['فائز', 'Winner']], { t: { t1: ['البنود', 'القوة|270|380\nالوزن|1.9|2.7\nالسعر|9|16\nالقطع|5|4', 'a'], t2: ['السطر الثاني', 'FJ|باترول'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), H2 = String(p.t2).split('|'), n = R.length, rh = 110, y0 = -(n - 1) * rh / 2 + 40;
        c.globalAlpha = ease(k, 0, .4); U.t(H2[0] || '', 40, y0 - 130, 56, p.c2); U.t(H2[1] || '', -260, y0 - 130, 56, p.c3); c.globalAlpha = 1;
        R.forEach((r, i) => { const y = y0 + i * rh, q = ease(k, .2 + i * .12, .4), a = num(r[1]), b = num(r[2]), aw = a >= b; c.globalAlpha = q;
          if (m === 0 || m === 4) { box(c, -420, y - rh / 2 + 4, 840, rh - 8, hexA(p.c1 === '#16120C' ? '#000000' : '#FFFFFF', i % 2 ? .06 : .12), 12); }
          if (m === 3) card(c, 0, y, 840, rh - 12, p, q); c.globalAlpha = q;
          U.t(r[0], 380, y, 44, p.c1, { align: 'right', dir: 'rtl', max: 220 });
          if (m === 1) { ico(c, aw ? 'check' : 'x', 40, y, 50, aw ? '#2EE6A6' : '#FF4D4D', 4); ico(c, aw ? 'x' : 'check', -260, y, 50, aw ? '#FF4D4D' : '#2EE6A6', 4); }
          else if (m === 2) { const mx = Math.max(a, b) || 1; box(c, 140 - 200 * a / mx * q, y - 16, 200 * a / mx * q, 32, p.c2, 16); box(c, -160 - 200 * b / mx * q, y - 16, 200 * b / mx * q, 32, p.c3, 16); U.n(r[1], 175, y - 36, 26, p.c1); U.n(r[2], -125, y - 36, 26, p.c1); }
          else { U.n(r[1], 40, y, 50, m === 4 && aw ? p.c2 : p.c1); U.n(r[2], -260, y, 50, m === 4 && !aw ? p.c3 : p.c1); if (m === 4) ico(c, 'crown', aw ? 130 : -170, y, 40, aw ? p.c2 : p.c3, 2.6); }
          c.globalAlpha = 1; });
      }],
      ['خطوات', 'Steps', [['دوائر وخط', 'Dots & line'], ['أسهم', 'Arrows'], ['درج', 'Stairs'], ['متعرج', 'Zigzag'], ['بطاقات', 'Cards']], { t: { t1: ['البنود', 'خطط\nجهز\nانطلق\nاستمتع', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 5), n = R.length, ar = '٠١٢٣٤٥٦٧٨٩';
        R.forEach((r, i) => { const q = E.back(clamp((k.lt - .2 - i * .3) / .5, 0, 1)), nn = String(i + 1).replace(/\d/g, d => ar[d]); let x = 0, y = 0;
          if (m === 0 || m === 4) { y = (i - (n - 1) / 2) * 200; } else if (m === 1) { y = (i - (n - 1) / 2) * 210; } else if (m === 2) { x = 300 - i * 600 / (n - 1 || 1); y = 200 - i * 400 / (n - 1 || 1); } else { y = (i - (n - 1) / 2) * 200; x = i % 2 ? -200 : 200; }
          if (i < n - 1) { const g = clamp((k.lt - .4 - i * .3) / .3, 0, 1), nx = m === 2 ? 300 - (i + 1) * 600 / (n - 1 || 1) : m === 3 ? ((i + 1) % 2 ? -200 : 200) : 0, ny = m === 2 ? 200 - (i + 1) * 400 / (n - 1 || 1) : y + (m === 1 ? 210 : 200); if (m === 1) { if (g > 0) ico(c, 'arrow-down', x, y + 105, 60 * g, p.c2, 3); } else seg(c, x, y, x + (nx - x) * g, y + (ny - y) * g, hexA(p.c1, .5), 5, m === 3 ? [12, 12] : null); }
          at(c, x, y, 0, clamp(q, 0, 1.15), () => { if (m === 4) { card(c, 0, 0, 520, 150, p, 1); c.globalAlpha = 1; disc(c, 200, 0, 46, p.c2); U.t(nn, 200, 0, 50, over(p.c2)); U.t(r[0], 120, 0, 56, p.c1, { align: 'right', dir: 'rtl' }); return; } if (m === 2) { box(c, -120, -12, 240, 24, p.c3, 12); } disc(c, 0, 0, 60, i === n - 1 ? p.c2 : p.c3); U.t(nn, 0, 0, 60, over(i === n - 1 ? p.c2 : p.c3)); U.t(r[0], m === 3 ? (i % 2 ? -100 : 100) : -100, m === 2 ? -100 : 0, 56, p.c1, { align: m === 3 ? (i % 2 ? 'right' : 'left') : m === 2 ? 'center' : 'right', dir: 'rtl' }); }); });
      }],
      ['أفضل ٥', 'Top 5', [['بطاقات', 'Cards'], ['أشرطة', 'Bars'], ['أرقام جانبية', 'Side numbers'], ['يكشف واحد واحد', 'Reveal one by one'], ['كبير وصغير', 'Big to small']], { t: { t1: ['البنود', 'الخيران\nجبل حفيت\nالوفرة\nالسالمي\nفيلكا', 'a'], t2: ['العنوان', 'أحلى ٥ أماكن'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 5), n = R.length, gap = 140, y0 = -(n - 1) * gap / 2 + 70;
        U.t(p.t2, 0, y0 - 170, 70, p.c2);
        R.forEach((r, i) => { const rank = n - i, y = y0 + i * gap, q = m === 3 ? ease(k, .3 + (n - 1 - i) * .45, .5) : ease(k, .2 + i * .12, .45), sz = m === 4 ? 70 - i * 7 : 56; c.globalAlpha = q;
          if (m === 0) card(c, 0, y, 760, 120, p, q); else if (m === 1) { c.globalAlpha = q; box(c, 380 - (760 - i * 90) * q, y - 50, (760 - i * 90) * q, 100, i ? hexA(p.c3, .85) : p.c2, 14); }
          c.globalAlpha = q; const nb = i + 1; U.n(String(nb), 320, y, m === 2 ? 90 : 60, m === 1 ? over(i ? p.c3 : p.c2) : p.c2); U.t(r[0], 240, y, sz, m === 1 ? over(i ? p.c3 : p.c2) : p.c1, { align: 'right', dir: 'rtl', max: 560 }); c.globalAlpha = 1; void rank; });
      }],
      ['قبل وبعد', 'Before & after', [['شق', 'Slider'], ['بطاقتين', 'Two cards'], ['سهم', 'Arrow'], ['قلب', 'Flip'], ['ملصقات', 'Labels']], { full: 1, t: { t1: ['النص', 'قبل'], t2: ['السطر الثاني', 'بعد'] }, font: ['Changa', 'Lalezar', 'Rubik', 'Cairo', 'Changa'] }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, x = W / 2 + Math.sin(T * 1.2) * 300 * clamp(k.lt / .8, 0, 1);
        if (m === 0) { seg(c, x, 0, x, H, '#FFFFFF', 8); disc(c, x, H / 2, 54, '#FFFFFF'); ico(c, 'arrow-left', x - 16, H / 2, 40, '#111', 3); ico(c, 'arrow-right', x + 16, H / 2, 40, '#111', 3); pill(c, 150, 160, 200, 80, 'rgba(0,0,0,.55)'); U.t(p.t1, 150, 160, 44, '#FFFFFF'); pill(c, W - 150, 160, 200, 80, p.c2); U.t(p.t2, W - 150, 160, 44, over(p.c2)); }
        else if (m === 1) { [[p.t1, 'rgba(0,0,0,.55)', '#FFFFFF', 520], [p.t2, p.c2, over(p.c2), 1400]].forEach(([s, bg, ink, y], i) => { const q = E.back(clamp((k.lt - i * .4) / .5, 0, 1)); at(c, W / 2, y, 0, clamp(q, 0, 1.1), () => { pill(c, 0, 0, 300, 100, bg); U.t(s, 0, 0, 56, ink); }); }); }
        else if (m === 2) { pill(c, W / 2 + 230, H / 2, 260, 110, 'rgba(0,0,0,.55)'); U.t(p.t1, W / 2 + 230, H / 2, 56, '#FFFFFF'); const g = clamp((k.lt - .3) / .5, 0, 1); ico(c, 'arrow-left', W / 2, H / 2, 100 * g, p.c2, 4); pill(c, W / 2 - 230, H / 2, 260, 110, p.c2); U.t(p.t2, W / 2 - 230, H / 2, 56, over(p.c2)); }
        else if (m === 3) { const f = (Math.sin(T * 1.2) + 1) / 2, s = Math.cos(f * PI); at(c, W / 2, H / 2, 0, null, () => { c.scale(Math.abs(s) || .01, 1); pill(c, 0, 0, 380, 140, s > 0 ? 'rgba(0,0,0,.55)' : p.c2); U.t(s > 0 ? p.t1 : p.t2, 0, 0, 72, s > 0 ? '#FFFFFF' : over(p.c2)); }); }
        else { [[p.t1, 200, 300, -.08], [p.t2, W - 200, H - 360, .06]].forEach(([s, x0, y0, r], i) => at(c, x0, y0, r, clamp(E.back(clamp((k.lt - i * .4) / .5, 0, 1)), 0, 1.1), () => { box(c, -150, -60, 300, 120, '#FFFFFF', 10); box(c, -138, -48, 276, 96, i ? p.c2 : '#111111', 6); U.t(s, 0, 0, 52, i ? over(p.c2) : '#FFFFFF'); })); }
      }],
      ['سوي ولا تسوي', 'Do & don\'t', [['جنب بعض', 'Side by side'], ['فوق وتحت', 'Stacked'], ['بطاقات', 'Cards'], ['إشارات', 'Signs'], ['يتبدل', 'Toggle']], { t: { t1: ['البنود', 'اطفي النار زين\nخذ زبالتك', 'a'], t2: ['السطر الثاني', 'تخيم بالوادي\nتطلع بروحك', 'a'] } }, (c, p, k, m, T, U) => {
        const A = rows(p.t1).slice(0, 3), B = rows(p.t2).slice(0, 3), G0 = '#2EE6A6', R0 = '#FF4D4D';
        const blk = (L, x, y, ok, dl) => { const q = ease(k, dl, .4); c.globalAlpha = q; if (m === 2) card(c, x, y + 90, 440, 420, p, q); c.globalAlpha = q; if (m === 3) { disc(c, x, y - 60, 70, ok ? G0 : R0); ico(c, ok ? 'check' : 'x', x, y - 60, 80, '#FFFFFF', 4); } else { pill(c, x, y - 60, 260, 80, ok ? G0 : R0); U.t(ok ? 'سوّها' : 'لا تسويها', x, y - 60, 40, '#111'); } L.forEach((r, i) => { const qq = ease(k, dl + .2 + i * .15, .4); c.globalAlpha = qq; U.t(r[0], x, y + 60 + i * 90, 44, p.c1, { max: 420 }); }); c.globalAlpha = 1; };
        if (m === 1) { blk(A, 0, -300, 1, .1); blk(B, 0, 200, 0, .5); }
        else if (m === 4) { const s = Math.floor(T / 1.6) % 2; blk(s ? B : A, 0, -60, !s, 0); }
        else { blk(A, 240, -100, 1, .1); blk(B, -240, -100, 0, .4); }
      }],
      ['تصنيف', 'Tier list', [['صفوف ملونة', 'Colour rows'], ['حروف', 'Letters'], ['نجوم', 'Stars'], ['ميداليات', 'Medals'], ['ميزان حرارة', 'Heat']], { t: { t1: ['البنود', 'S|الخيران\nA|الوفرة\nB|السالمي\nC|كبد', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), cols = ['#FF5A5F', '#FF9F43', '#FFD93D', '#6BCB77', '#4D96FF', '#9B5DE5'], n = R.length, gap = 150, y0 = -(n - 1) * gap / 2;
        R.forEach((r, i) => { const y = y0 + i * gap, q = ease(k, .15 + i * .15, .45), col = m === 4 ? mix('#FF4D4D', '#5EB0FF', i / Math.max(1, n - 1)) : cols[i % 6]; c.globalAlpha = q;
          box(c, 240, y - 65, 180, 130, col, 12); if (m === 2) { for (let s = 0; s < Math.max(1, 5 - i); s++) at(c, 330 - (Math.max(1, 5 - i) - 1) * 16 + s * 32, y, 0, null, () => { c.fillStyle = '#111'; c.beginPath(); for (let u = 0; u < 10; u++) { const an = -PI / 2 + u * PI / 5, R = u % 2 ? 7 : 16; c.lineTo(Math.cos(an) * R, Math.sin(an) * R); } c.fill(); }); } else if (m === 3) { disc(c, 330, y, 44, ['#F2C14E', '#C9D1D6', '#C98A4A', '#7A8A90'][i % 4]); U.n(String(i + 1), 330, y, 40, '#111'); } else U.n(r[0], 330, y, 80, '#111');
          box(c, -420, y - 65, 640 * q, 130, 'rgba(0,0,0,.4)', 12); U.t(r[1] || r[0], 190, y, 52, p.c1, { align: 'right', dir: 'rtl', max: 580 }); c.globalAlpha = 1; });
      }],
      ['جدول الرحلة', 'Itinerary', [['خط عمودي', 'Vertical line'], ['ساعات', 'Times'], ['أيقونات', 'Icons'], ['بطاقات', 'Cards'], ['أيام', 'Days']], { t: { t1: ['البنود', '٦:٠٠|الانطلاق\n٨:٣٠|فطور\n١١:٠٠|نوصل\n٤:٠٠|نصب الخيمة\n٧:٠٠|عشا', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), n = R.length, gap = 140, y0 = -(n - 1) * gap / 2, ics = ['car', 'coffee', 'map-pin', 'tent', 'utensils', 'moon'];
        if (m !== 3) seg(c, 160, y0, 160, y0 + (n - 1) * gap * grow(k, .1, 1.8), hexA(p.c1, .4), 5);
        R.forEach((r, i) => { const y = y0 + i * gap, q = ease(k, .2 + i * .2, .4); c.globalAlpha = q;
          if (m === 3) card(c, 0, y, 800, 118, p, q); c.globalAlpha = q;
          if (m === 2) { disc(c, 160, y, 44, p.c2); ico(c, ics[i % 6], 160, y, 48, over(p.c2), 2.4); } else if (m !== 3) disc(c, 160, y, 18, p.c2);
          U.n(m === 4 ? 'D' + (i + 1) : r[0], m === 3 ? 300 : 320, y, m === 1 ? 60 : 44, p.c2, { dir: 'rtl' });
          U.t(r[1] || '', 100, y, 50, p.c1, { align: 'right', dir: 'rtl', max: 480 }); c.globalAlpha = 1; });
      }],
      ['قائمة أغراض', 'Packing list', [['ورقة', 'Paper'], ['دفتر', 'Notebook'], ['سبورة', 'Chalkboard'], ['تطبيق', 'App'], ['ملاحظة لاصقة', 'Sticky note']], { t: { t1: ['البنود', 'خيمة\nحطب\nماي\nكشاف\nشاحن', 'a'], t2: ['العنوان', 'لا تنسى'] }, font: ['Aref Ruqaa', 'Playpen Sans Arabic', 'Rakkas', 'Almarai', 'Playpen Sans Arabic'] }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 6), n = R.length, h = 220 + n * 100, w = 640, bg = ['#F4EEDF', '#FFFFFF', '#1F2A24', '#1C1C1E', '#FFE873'][m], ink = ['#2A2620', '#1E2A3A', '#F1F1E8', '#FFFFFF', '#3A3000'][m], q = E.back(clamp(k.lt / .5, 0, 1));
        at(c, 0, 0, [-.03, .02, 0, 0, .05][m], clamp(q, 0, 1.05), () => { drop(c, 30, .35); box(c, -w / 2, -h / 2, w, h, bg, m === 3 ? 40 : m === 2 ? 10 : 4); nod(c);
          if (m === 1) { for (let y = -h / 2 + 200; y < h / 2; y += 100) seg(c, -w / 2, y + 45, w / 2, y + 45, 'rgba(60,120,200,.25)', 2); seg(c, w / 2 - 80, -h / 2, w / 2 - 80, h / 2, 'rgba(220,60,60,.4)', 3); }
          if (m === 2) { c.strokeStyle = '#6B4A2A'; c.lineWidth = 22; rr(c, -w / 2, -h / 2, w, h, 10); c.stroke(); }
          U.t(p.t2, 0, -h / 2 + 100, 66, m === 3 ? p.c2 : ink);
          R.forEach((r, i) => { const y = -h / 2 + 220 + i * 100, ck = clamp((k.lt - .6 - i * .25) / .25, 0, 1); c.globalAlpha = ease(k, .3 + i * .1, .3); c.strokeStyle = hexA(ink, .7); c.lineWidth = 4; rr(c, 200, y - 24, 48, 48, 8); c.stroke(); if (ck) { c.strokeStyle = m === 3 ? p.c2 : '#D6452B'; c.lineWidth = 7; c.beginPath(); c.moveTo(206, y); c.lineTo(222, y + 18 * ck); c.lineTo(222 + 34 * ck, y - 24 * ck); c.stroke(); } U.t(r[0], 160, y, 52, ink, { align: 'right', dir: 'rtl' }); c.globalAlpha = 1; }); });
      }],
      ['شبكة أيقونات', 'Icon grid', [['٢×٢', '2×2'], ['٣×٢', '3×2'], ['دائري', 'Circle'], ['صف', 'Row'], ['بطاقات', 'Tiles']], { t: { t1: ['البنود', 'tent|خيمة\nflame|نار\ncoffee|قهوة\nstar|نجوم\nmoon|سهرة\nmap|طريق', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, m === 0 ? 4 : 6), n = R.length;
        R.forEach((r, i) => { const q = E.back(clamp((k.lt - .1 - i * .1) / .45, 0, 1)); let x, y;
          if (m === 0) { x = (i % 2 ? -1 : 1) * 190; y = (Math.floor(i / 2) - .5) * 380; } else if (m === 1 || m === 4) { x = (1 - i % 3) * 300; y = (Math.floor(i / 3) - .5) * 360; } else if (m === 2) { const a = -PI / 2 + i / n * TAU; x = Math.cos(a) * 320; y = Math.sin(a) * 320; } else { x = ((n - 1) / 2 - i) * 170; y = 0; }
          at(c, x, y, 0, clamp(q, 0, 1.15), () => { const s = m === 3 ? 70 : 110; if (m === 4) card(c, 0, 0, 270, 320, p, 1); c.globalAlpha = 1; if (m !== 4) disc(c, 0, -30, s * .95, hexA(p.c2, .9)); ico(c, r[0], 0, -30, s, m === 4 ? p.c2 : over(p.c2), 2.4); U.t(r[1] || '', 0, s + 20, m === 3 ? 34 : 44, p.c1, { max: m === 3 ? 160 : 260 }); }); });
      }],
      ['تبويبات', 'Tabs', [['كبسولة', 'Pill'], ['خط تحت', 'Underline'], ['أزرار', 'Segmented'], ['عمودي', 'Vertical'], ['بطاقة', 'Card']], { t: { t1: ['البنود', 'البر|البحر|الجبل'], t2: ['السطر الثاني', 'خيام وسهرات|صيد وغوص|هايكنق ومناظر'] } }, (c, p, k, m, T, U) => {
        const L = String(p.t1).split('|'), D = String(p.t2).split('|'), n = L.length, cur = Math.floor(T / 1.4) % n, f = sm(clamp((T % 1.4) / .3, 0, 1)), prev = (cur - 1 + n) % n, pos = prev + ((cur - prev + n) % n === 1 ? 1 : -(prev - cur)) * f, tw = 260;
        const X = i => ((n - 1) / 2 - i) * tw;
        if (m === 3) { L.forEach((s, i) => { const y = (i - (n - 1) / 2) * 120; if (i === cur) box(c, 100, y - 50, 300, 100, p.c2, 16); U.t(s, 250, y, 50, i === cur ? over(p.c2) : p.c1); }); c.globalAlpha = f; U.t(D[cur] || '', -180, 0, 50, p.c1, { max: 500 }); c.globalAlpha = 1; return; }
        if (m === 4) card(c, 0, 60, 840, 400, p, 1); c.globalAlpha = 1;
        if (m === 0 || m === 4) pill(c, 0, -100, tw * n + 30, 110, 'rgba(0,0,0,.35)');
        const xx = X(0) + (X(1) - X(0)) * pos;
        if (m === 0 || m === 4) pill(c, xx, -100, tw - 20, 86, p.c2); else if (m === 1) seg(c, xx - 80, -40, xx + 80, -40, p.c2, 8); else box(c, xx - tw / 2 + 6, -150, tw - 12, 100, p.c2, 10);
        if (m === 2) { c.strokeStyle = hexA(p.c1, .5); c.lineWidth = 3; rr(c, X(0) + tw / 2, -150, -tw * n, 100, 10); c.stroke(); }
        L.forEach((s, i) => U.t(s, X(i), -100, 48, i === cur && m !== 1 ? over(p.c2) : i === cur ? p.c2 : hexA(p.c1, .7)));
        c.globalAlpha = f; U.t(D[cur] || '', 0, 100, 54, p.c1, { max: 760 }); c.globalAlpha = 1;
      }],
      ['ميزان', 'Weigh-up', [['كفتين', 'Two pans'], ['مرجيحة', 'See-saw'], ['شريط', 'Tug bar'], ['نسبة', 'Percent'], ['أسهم', 'Arrows']], { t: { t1: ['البنود', 'بر|65\nبحر|35', 'a'], t2: ['العنوان', 'وين نروح؟'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 2), a = num((R[0] || [])[1]), b = num((R[1] || [])[1]), tot = a + b || 1, g = grow(k, .2, 1.6), fa = a / tot;
        U.t(p.t2, 0, -380, 62, p.c1);
        if (m === 0 || m === 1) { const tilt = (b - a) / tot * .5 * g; c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, 0); c.lineTo(-60, 200); c.lineTo(60, 200); c.fill(); at(c, 0, 0, tilt, null, () => { seg(c, -380, 0, 380, 0, p.c1, 12); [[300, R[0], p.c2], [-300, R[1], p.c3]].forEach(([x, r, col]) => at(c, x, 0, -tilt, null, () => { if (m === 0) { seg(c, 0, 0, -70, 140, p.c1, 3); seg(c, 0, 0, 70, 140, p.c1, 3); c.fillStyle = col; c.beginPath(); c.ellipse(0, 150, 110, 30, 0, 0, PI); c.fill(); U.t((r || [])[0], 0, 230, 46, p.c1); } else { disc(c, 0, -70, 70, col); U.t((r || [])[0], 0, -70, 40, over(col)); } })); }); }
        else if (m === 2) { const x = 400 - 800 * fa * g - 800 * (1 - g) * .5; box(c, x, -40, 400 - x, 80, p.c2, 0); box(c, -400, -40, x + 400, 80, p.c3, 0); disc(c, x, 0, 50, '#FFFFFF'); U.t((R[0] || [])[0], 300, -110, 50, p.c2); U.t((R[1] || [])[0], -300, -110, 50, p.c3); U.n(Math.round(fa * 100 * g) + '%', 300, 110, 50, p.c1); U.n(Math.round((1 - fa) * 100 * g) + '%', -300, 110, 50, p.c1); }
        else if (m === 3) { [[200, R[0], fa, p.c2], [-200, R[1], 1 - fa, p.c3]].forEach(([x, r, f, col]) => { U.n(Math.round(f * 100 * g) + '%', x, -20, 150, col); U.t((r || [])[0], x, 120, 56, p.c1); }); seg(c, 0, -150, 0, 150, hexA(p.c1, .3), 3); }
        else { [[1, R[0], fa, p.c2], [-1, R[1], 1 - fa, p.c3]].forEach(([s, r, f, col]) => { const w = 360 * f * g; c.fillStyle = col; c.beginPath(); c.moveTo(0, s * 60); c.lineTo(s * w, s * 60); c.lineTo(s * (w + 60), s * 60 + s * 0); c.lineTo(s * w, s * 60 + 70 * s * 0 + 70); c.lineTo(0, s * 60 + 70); c.closePath(); box(c, s > 0 ? 0 : -w, s > 0 ? -90 : 20, w, 70, col, 35); U.t((r || [])[0] + ' ' + Math.round(f * 100 * g) + '%', s * (w + 140), s > 0 ? -55 : 55, 46, p.c1); }); }
      }],
      ['مصفوفة', 'Matrix', [['٤ مربعات', 'Four boxes'], ['محاور', 'Axes'], ['نقاط', 'Plotted dots'], ['ألوان', 'Coloured'], ['فائز', 'Sweet spot']], { t: { t1: ['البنود', 'سهل وحلو|الخيران\nصعب وحلو|حفيت\nسهل ومو حلو|الدوحة\nصعب ومو حلو|الصبية', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 4), cols = [p.c2, p.c3, mix(p.c2, '#FFFFFF', .4), mix(p.c3, '#000000', .3)], g = grow(k, .1, 1);
        if (m === 1 || m === 2 || m === 4) { seg(c, -400 * g, 0, 400 * g, 0, p.c1, 4); seg(c, 0, -400 * g, 0, 400 * g, p.c1, 4); U.t('أحلى', 0, -440, 36, p.c2); U.t('أسهل', 440, 0, 36, p.c2, { align: 'right' }); }
        R.forEach((r, i) => { const x = (i % 2 ? -1 : 1) * 200, y = (Math.floor(i / 2) ? 1 : -1) * 200, q = E.back(clamp((k.lt - .3 - i * .15) / .45, 0, 1)); at(c, x, y, 0, clamp(q, 0, 1.1), () => {
          if (m === 0 || m === 3) { box(c, -185, -185, 370, 370, m === 3 ? hexA(cols[i], .85) : 'rgba(0,0,0,.4)', 24); U.t(r[0], 0, -70, 36, m === 3 ? over(cols[i]) : p.c2, { max: 330 }); U.t(r[1] || '', 0, 30, 56, m === 3 ? over(cols[i]) : p.c1, { max: 330 }); }
          else { disc(c, 0, 0, m === 4 && i === 0 ? 70 + Math.sin(T * 4) * 6 : 40, cols[i]); U.t(r[1] || '', 0, 90, 44, p.c1, { max: 330 }); if (m === 4 && i === 0) ring(c, 0, 0, 100, p.c2, 4); } }); });
      }],
      ['فاتورة', 'Receipt', [['إيصال', 'Receipt'], ['قائمة أسعار', 'Price list'], ['تطبيق', 'App'], ['سبورة', 'Board'], ['مجموع كبير', 'Big total']], { t: { t1: ['البنود', 'حطب|3\nلحم|12\nماي|2\nبنزين|9', 'a'], t2: ['الوحدة', 'د.ك'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 7), n = R.length, tot = R.reduce((a, r) => a + num(r[1]), 0), h = 300 + n * 90, bg = ['#F6F2E8', '#FFFFFF', '#1C1C1E', '#1F2A24', '#0E1E25'][m], ink = ['#1E1E1E', '#1E1E1E', '#FFFFFF', '#F1F1E8', '#FFFFFF'][m], g = grow(k, 0, .8);
        c.save(); c.beginPath(); c.rect(-400, -h / 2, 800, h * g + 30); c.clip(); drop(c, 30, .3); box(c, -340, -h / 2, 680, h, bg, m === 2 ? 40 : 6); nod(c);
        if (m === 0) for (let x = -340; x < 340; x += 34) { c.fillStyle = bg; c.beginPath(); c.moveTo(x, h / 2); c.lineTo(x + 17, h / 2 + 18); c.lineTo(x + 34, h / 2); c.fill(); }
        R.forEach((r, i) => { const y = -h / 2 + 110 + i * 90, q = ease(k, .3 + i * .12, .3); c.globalAlpha = q; U.t(r[0], 280, y, 46, ink, { align: 'right', dir: 'rtl', font: m === 0 ? 'Rubik' : p.font }); U.n(r[1] + ' ' + p.t2, -280, y, 44, ink, { align: 'left', dir: 'rtl' }); if (m === 1) seg(c, -120, y + 20, 120, y + 20, hexA(ink, .2), 2, [4, 8]); c.globalAlpha = 1; });
        const yT = h / 2 - 110, q = ease(k, .4 + n * .12, .4); seg(c, -300, yT - 60, 300, yT - 60, hexA(ink, .5), 3, m === 0 ? [10, 8] : null); c.globalAlpha = q; U.t('المجموع', 280, yT, 52, m === 2 || m === 4 ? p.c2 : ink, { align: 'right', dir: 'rtl' }); U.n(fmt(tot * q) + ' ' + p.t2, -280, yT, m === 4 ? 70 : 56, m === 2 || m === 4 ? p.c2 : ink, { align: 'left', dir: 'rtl' }); c.globalAlpha = 1; c.restore();
      }],
      ['مخطط قرار', 'Decision flow', [['أسهم', 'Arrows'], ['شجرة', 'Tree'], ['نعم ولا', 'Yes/no'], ['دوائر', 'Bubbles'], ['مسار', 'Path']], { t: { t1: ['العنوان', 'الجو حلو؟'], t2: ['البنود', 'نطلع البر|نقعد بالبيت'] } }, (c, p, k, m, T, U) => {
        const [A, B] = String(p.t2).split('|'), q0 = E.back(clamp(k.lt / .45, 0, 1)), g = clamp((k.lt - .5) / .5, 0, 1), q1 = E.back(clamp((k.lt - 1) / .45, 0, 1));
        at(c, 0, -280, 0, clamp(q0, 0, 1.1), () => { if (m === 3) disc(c, 0, 0, 160, p.c2); else if (m === 1) { c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -130); c.lineTo(220, 0); c.lineTo(0, 130); c.lineTo(-220, 0); c.fill(); } else box(c, -260, -90, 520, 180, p.c2, 24); U.t(p.t1, 0, 0, 56, over(p.c2), { max: 420 }); });
        [[220, A, 'نعم', '#2EE6A6'], [-220, B, 'لا', '#FF4D4D']].forEach(([x, s, lb, col]) => { const y1 = -170, y2 = 150; c.strokeStyle = hexA(p.c1, .7); c.lineWidth = 6; c.beginPath(); if (m === 4) { c.moveTo(0, y1); c.bezierCurveTo(0, y1 + 160, x, y2 - 160, x * g, y1 + (y2 - y1) * g); } else { c.moveTo(0, y1); c.lineTo(x * g, y1 + (y2 - 60 - y1) * g); } c.stroke(); if (g > .1) { pill(c, x * .5, -30, 120, 60, col); U.t(lb, x * .5, -30, 34, '#111'); }
          at(c, x, y2 + 60, 0, clamp(q1, 0, 1.1), () => { if (m === 3) disc(c, 0, 0, 130, 'rgba(0,0,0,.45)'); else box(c, -200, -80, 400, 160, 'rgba(0,0,0,.45)', m === 2 ? 80 : 20); c.strokeStyle = col; c.lineWidth = 5; if (m !== 3) { rr(c, -200, -80, 400, 160, m === 2 ? 80 : 20); c.stroke(); } else ring(c, 0, 0, 130, col, 5); U.t(s || '', 0, 0, 48, p.c1, { max: 360 }); }); });
      }],
      ['سؤال وجواب', 'Q & A', [['دردشة', 'Chat'], ['أكورديون', 'Accordion'], ['بطاقتين', 'Two cards'], ['سؤال كبير', 'Big question'], ['اختيارات', 'Quiz']], { t: { t1: ['العنوان', 'وش أحسن وقت للكشتة؟'], t2: ['النص', ['نوفمبر لين مارس', 'من نوفمبر لين مارس، الجو بارد والسما صافية', 'الشتاء طبعاً', 'الشتاء', 'الصيف|الربيع|الشتاء']] } }, (c, p, k, m, T, U) => {
        const q1 = E.back(clamp(k.lt / .5, 0, 1)), q2 = E.back(clamp((k.lt - .9) / .5, 0, 1));
        if (m === 0) { at(c, 120, -120, 0, clamp(q1, 0, 1.1), () => { box(c, -360, -70, 720, 140, 'rgba(58,58,60,.9)', 50); U.t(p.t1, 0, 0, 46, '#FFFFFF', { max: 660 }); }); at(c, -120, 100, 0, clamp(q2, 0, 1.1), () => { box(c, -360, -70, 720, 140, p.c2, 50); U.t(p.t2, 0, 0, 46, over(p.c2), { max: 660 }); }); }
        else if (m === 1) { const op = sm(clamp((k.lt - .8) / .5, 0, 1)), h = 130 + 160 * op; card(c, 0, -60 + h / 2 - 65, 840, h, p, clamp(q1, 0, 1)); c.globalAlpha = 1; U.t(p.t1, 80, -60, 48, K.lumi(p.c1) < .5 ? '#111' : p.c1, { max: 640 }); at(c, -360, -60, op * PI, null, () => ico(c, 'arrow-down', 0, 0, 50, p.c2, 3)); c.globalAlpha = op; U.t(p.t2, 0, 100, 40, K.lumi(p.c1) < .5 ? '#333' : hexA(p.c1, .85), { max: 760 }); c.globalAlpha = 1; }
        else if (m === 2) { [[p.t1, -170, q1, 'س'], [p.t2, 170, q2, 'ج']].forEach(([s, y, q, l], i) => at(c, 0, y, 0, clamp(q, 0, 1.1), () => { card(c, 0, 0, 840, 280, p, 1); c.globalAlpha = 1; disc(c, 340, -70, 50, i ? p.c2 : p.c3); U.t(l, 340, -70, 50, '#111'); U.t(s, -20, 20, 50, K.lumi(p.c1) < .5 ? '#111' : p.c1, { max: 660 }); })); }
        else if (m === 3) { c.globalAlpha = clamp(q1, 0, 1); U.t('؟', 0, -300, 260, hexA(p.c2, .9)); U.t(p.t1, 0, -60, 70, p.c1, { max: 940 }); c.globalAlpha = clamp(q2, 0, 1); pill(c, 0, 120, Math.max(300, wid(c, p.t2, p.font, 56) + 100), 110, p.c2); U.t(p.t2, 0, 120, 56, over(p.c2)); c.globalAlpha = 1; }
        else { const O = String(p.t2).split('|'), ok = O.length - 1; U.t(p.t1, 0, -300, 60, p.c1, { max: 940 }); O.forEach((o, i) => { const y = -120 + i * 150, q = E.back(clamp((k.lt - .3 - i * .15) / .45, 0, 1)), rv = k.lt > 1.8, col = rv ? (i === ok ? '#2EE6A6' : 'rgba(255,255,255,.18)') : 'rgba(0,0,0,.45)'; at(c, 0, y, 0, clamp(q, 0, 1.1), () => { box(c, -380, -56, 760, 112, col, 56); U.t(o, 0, 0, 48, rv && i === ok ? '#111' : p.c1); if (rv && i === ok) ico(c, 'check', -310, 0, 50, '#111', 4); }); }); }
      }],
      ['تصويت', 'Poll', [['أشرطة', 'Bars'], ['كبسولات', 'Pills'], ['دوائر', 'Circles'], ['ستوري', 'Story poll'], ['منزلق', 'Heart slider']], { t: { t1: ['العنوان', 'وين الكشتة الجاية؟'], t2: ['البنود', ['الخيران|48\nالوفرة|32\nالسالمي|20', 'بر|60\nبحر|40', 'جبل|55\nوادي|45', 'إي|70\nلا|30', 'كم تحب البر؟|85']] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t2).slice(0, 4), g = grow(k, .5, 1.4), cols = [p.c2, p.c3, mix(p.c2, '#FFFFFF', .4), mix(p.c3, '#000', .3)];
        U.t(m === 4 ? R[0][0] : p.t1, 0, -300, 62, p.c1, { max: 940 });
        if (m === 0 || m === 1) R.forEach((r, i) => { const y = -140 + i * 140, v = num(r[1]); box(c, -400, y - 52, 800, 104, 'rgba(0,0,0,.4)', m ? 52 : 14); box(c, 400 - 800 * v / 100 * g, y - 52, 800 * v / 100 * g, 104, hexA(cols[i], .9), m ? 52 : 14); U.t(r[0], 360, y, 46, p.c1, { align: 'right', dir: 'rtl' }); U.n(Math.round(v * g) + '%', -340, y, 44, p.c1); });
        else if (m === 2) R.forEach((r, i) => { const n = R.length, x = ((n - 1) / 2 - i) * 300, v = num(r[1]) * g; ring(c, x, 0, 110, hexA(p.c1, .15), 20); ring(c, x, 0, 110, cols[i], 20, -PI / 2, -PI / 2 + TAU * v / 100); U.n(Math.round(v) + '%', x, 0, 54, p.c1); U.t(r[0], x, 170, 44, p.c1); });
        else if (m === 3) { box(c, -420, -200, 840, 360, '#FFFFFF', 40); U.t(p.t1, 0, -130, 48, '#111', { max: 760 }); R.slice(0, 2).forEach((r, i) => { const x = i ? -200 : 200, v = num(r[1]) * g; box(c, x - 180, -40, 360, 160, '#F0F0F0', 24); U.t(r[0], x, 10, 50, '#111'); U.n(Math.round(v) + '%', x, 80, 40, i ? '#8E8E93' : p.c2); }); }
        else { const v = num(R[0][1]) / 100 * g; c.fillStyle = lin(c, 400, 0, -400, 0, '#5EB0FF', p.c2, '#FF4FA3'); rr(c, -400, -20, 800, 40, 20); c.fill(); const x = 400 - 800 * v; disc(c, x, 0, 70, '#FFFFFF'); ico(c, 'heart', x, 0, 50 + 40 * v, '#FF4FA3', 4); U.n(Math.round(v * 100) + '%', x, -130, 54, p.c1); }
      }]
    ];
    fam(LS, 'Lists & Compare', 'ls10_', LSE, { pal: LPAL, font: 'Cairo', y: .45 });
  }
  if (typeof module === 'object' && module.exports) module.exports = add; else self.MontajiGFX.extend(add);
})();
