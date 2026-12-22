/* لقطة — الدفعة ١٠: ١٠٠ زيادة لـ «إشارات وتنبيه» و«تفاعل ودعوة» و«موشن قرافيكس» */
(function () {
  function add(G) {
    const K = G.K7, { box, drop, nod, at, disc, ring, lin, seg, poly, ico, over, mix, wid, lumi, TAU } = K, { clamp, E, hexA, rr, rnd } = G.H, { fam, rows, AR, pad, sm, corners, pill, glass } = G.K10, PI = Math.PI;
    const ease = (k, a, d) => E.inOut(clamp((k.lt - a) / d, 0, 1)), bk = (k, a, d) => clamp(E.back(clamp((k.lt - a) / d, 0, 1)), 0, 1.15), grow = (k, a, d) => E.out(clamp((k.lt - (a || 0)) / (d || 1), 0, 1));
    const arrowHead = (c, x, y, a, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x + Math.cos(a) * s, y + Math.sin(a) * s); c.lineTo(x + Math.cos(a + 2.5) * s, y + Math.sin(a + 2.5) * s); c.lineTo(x + Math.cos(a - 2.5) * s, y + Math.sin(a - 2.5) * s); c.fill(); };
    const path = (c, P, g, col, w, dash) => { const n = Math.max(2, Math.floor(P.length * g)); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(P[i][0], P[i][1]); c.stroke(); c.setLineDash([]); const a = P[n - 1], b = P[n - 2]; return [a[0], a[1], Math.atan2(a[1] - b[1], a[0] - b[0])]; };

    // ================================================================ إشارات وتنبيه
    const SG = 'إشارات وتنبيه', SPAL = [['#FFFFFF', '#E99320', '#0E1E25'], ['#FFFFFF', '#FF4D4D', '#111111'], ['#111111', '#F2C200', '#FFFFFF'], ['#FFFFFF', '#1FA3A8', '#0B2B2E'], ['#FFFFFF', '#B9F227', '#14210A']];
    const SGE = [
      ['سهم يأشر', 'Pointer arrow', [['منحني', 'Curved'], ['مرسوم باليد', 'Hand drawn'], ['مستقيم', 'Straight'], ['ينط', 'Bouncing'], ['متقطع', 'Dashed']], { t: { t1: ['النص', ['شوف هني', 'هذا هو', 'المدخل', 'انتبه', 'الطريق']] }, font: ['Playpen Sans Arabic', 'Aref Ruqaa', 'Changa', 'Lalezar', 'Cairo'] }, (c, p, k, m, T, U) => {
        const g = grow(k, .2, .9), P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; if (m === 2 || m === 3) P.push([-200 + u * 330, -120 + u * 200]); else P.push([-220 + u * 360 + (m === 1 ? Math.sin(u * 20) * 5 : 0), -140 + Math.sin(u * PI * .9) * -120 + u * 260]); }
        const by = m === 3 ? Math.abs(Math.sin(T * 5)) * -30 : 0; at(c, 0, by, 0, null, () => { const [x, y, a] = path(c, P, g, p.c2, m === 1 ? 9 : 12, m === 4 ? [26, 20] : null); arrowHead(c, x, y, a, 40, p.c2); });
        c.globalAlpha = ease(k, 0, .4); U.t(p.t1, -230, -230, 70, p.c1, { sh: 1 }); c.globalAlpha = 1;
      }],
      ['خط شرح', 'Leader callout', [['نقطة وخط', 'Dot & line'], ['كوع', 'Elbow'], ['دائرة', 'Ring'], ['مربع', 'Box tag'], ['زجاج', 'Glass']], { t: { t1: ['النص', ['ونش ١٢ ألف', 'كشاف LED', 'كفر ٣٣ إنش', 'سقف خيمة', 'خزان ماي']], t2: ['السطر الثاني', ['أمامي', 'على السقف', 'BFG KO2', 'سقفية', '٢٠ لتر']] } }, (c, p, k, m, T, U) => {
        const q0 = bk(k, 0, .4), g = grow(k, .3, .5), q2 = ease(k, .7, .4), ex = -40 + 260 * g, ey = -200 * g, kx = m === 1 ? ex : ex, P = m === 1 ? [[0, 0], [0, ey], [ex, ey]] : [[0, 0], [ex, ey]];
        if (m === 2) { ring(c, 0, 0, 60 * q0, p.c2, 6); ring(c, 0, 0, (60 + (T * 60) % 50) * q0, hexA(p.c2, 1 - ((T * 60) % 50) / 50), 3); } else { disc(c, 0, 0, 20 * q0, p.c2); disc(c, 0, 0, 9 * q0, '#FFFFFF'); }
        c.strokeStyle = p.c1; c.lineWidth = 5; c.beginPath(); P.forEach(q => c.lineTo(...q)); c.stroke(); void kx;
        c.globalAlpha = q2; const w = Math.max(wid(c, p.t1, p.font, 56), wid(c, p.t2, p.font, 36)) + 60, bx = ex + 20, by = ey;
        if (m === 3) { box(c, bx, by - 70, w, 140, p.c2, 10); U.t(p.t1, bx + w / 2, by - 22, 56, over(p.c2)); U.t(p.t2, bx + w / 2, by + 34, 36, over(p.c2)); }
        else if (m === 4) { glass(c, bx, by - 70, w, 140, 24, .55); U.t(p.t1, bx + w / 2, by - 22, 56, p.c1); U.t(p.t2, bx + w / 2, by + 34, 36, p.c2); }
        else { seg(c, ex, ey, ex + w, ey, p.c1, 5); U.t(p.t1, ex + w / 2, ey - 50, 56, p.c1, { sh: 1 }); U.t(p.t2, ex + w / 2, ey + 40, 36, p.c2, { sh: 1 }); }
        c.globalAlpha = 1;
      }],
      ['تحذير', 'Warning', [['مثلث', 'Triangle'], ['شريط', 'Banner'], ['يومض', 'Flashing'], ['دائرة', 'Round'], ['بطاقة', 'Card']], { t: { t1: ['النص', ['انتبه', 'منطقة رملية', 'خطر', 'منحدر', 'طريق مغلق']], t2: ['السطر الثاني', ['الطريق زلق', 'خفف السرعة', 'لا تقترب', 'انزل على الأول', 'ارجع']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), fl = m === 2 ? (Math.sin(T * 10) > 0 ? 1 : .35) : 1, Y = '#F2C200';
        if (m === 1) { at(c, 0, 0, 0, null, () => { c.save(); c.beginPath(); c.rect(-540 * q, -90, 1080 * q, 180); c.clip(); box(c, -540, -90, 1080, 180, Y, 0); for (let x = -600; x < 600; x += 80) { c.fillStyle = '#111'; c.beginPath(); c.moveTo(x + T * 40 % 80, -90); c.lineTo(x + 40 + T * 40 % 80, -90); c.lineTo(x + T * 40 % 80, 90); c.lineTo(x - 40 + T * 40 % 80, 90); c.fill(); } box(c, -380, -70, 760, 140, Y, 10); ico(c, 'triangle-alert', 290, 0, 90, '#111', 3); U.t(p.t1, -40, -18, 60, '#111'); U.t(p.t2, -40, 42, 34, '#333'); c.restore(); }); return; }
        at(c, 0, -60, 0, q, () => { c.globalAlpha = fl;
          if (m === 3) { disc(c, 0, 0, 170, '#FFFFFF'); ring(c, 0, 0, 150, '#D6452B', 30); U.t('!', 0, 10, 200, '#111', { font: 'Rubik' }); }
          else if (m === 4) { box(c, -380, -200, 760, 400, '#111111', 30); box(c, -380, -200, 760, 24, Y, 0); ico(c, 'triangle-alert', 0, -70, 130, Y, 2.6); U.t(p.t1, 0, 70, 70, '#FFFFFF'); U.t(p.t2, 0, 145, 40, hexA('#FFFFFF', .7)); }
          else { drop(c, 30, .3); c.fillStyle = Y; c.beginPath(); c.moveTo(0, -200); c.lineTo(220, 170); c.lineTo(-220, 170); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 40; c.strokeStyle = Y; c.stroke(); c.fill(); nod(c); c.strokeStyle = '#111'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, -150); c.lineTo(180, 145); c.lineTo(-180, 145); c.closePath(); c.stroke(); U.t('!', 0, 40, 180, '#111', { font: 'Rubik' }); }
          c.globalAlpha = 1; });
        if (m !== 4) { c.globalAlpha = ease(k, .4, .4); U.t(p.t1, 0, 230, 74, p.c1, { sh: 1 }); U.t(p.t2, 0, 310, 42, p.c2, { sh: 1 }); c.globalAlpha = 1; }
      }],
      ['معلومة', 'Info badge', [['دائرة i', 'Circle i'], ['كبسولة', 'Pill'], ['بطاقة', 'Card'], ['جانبي', 'Side tab'], ['زجاج', 'Glass']], { t: { t1: ['النص', ['تدري إن', 'معلومة', 'نصيحة', 'ملاحظة', 'حقيقة']], t2: ['السطر الثاني', ['الخيران فيها ٣ أنواع رمل', 'السرعة المناسبة على الرمل ٤٠', 'نزّل هوا الكفرات قبل الطعس', 'الشبكة تنقطع بعد ٢٠ كم', 'البر يبرد ١٥ درجة بالليل']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), q2 = ease(k, .4, .5), w = Math.min(900, wid(c, p.t2, p.font, 46) + 200);
        if (m === 0) { at(c, 0, -150, 0, q, () => { disc(c, 0, 0, 80, p.c2); U.t('i', 0, 6, 110, over(p.c2), { font: 'Amiri' }); }); c.globalAlpha = q2; U.t(p.t1, 0, -20, 60, p.c2, { sh: 1 }); U.t(p.t2, 0, 60, 46, p.c1, { sh: 1, max: 900 }); c.globalAlpha = 1; }
        else if (m === 1) at(c, 0, 0, 0, q, () => { pill(c, 0, 0, w, 120, hexA(p.c3, .9)); disc(c, w / 2 - 60, 0, 40, p.c2); U.t('i', w / 2 - 60, 4, 56, over(p.c2), { font: 'Amiri' }); U.t(p.t2, -30, 0, 44, p.c1, { max: w - 160 }); });
        else if (m === 2 || m === 4) at(c, 0, 0, 0, q, () => { if (m === 2) { drop(c, 30, .3); box(c, -w / 2, -130, w, 260, hexA(p.c3, .95), 30); nod(c); box(c, -w / 2, -130, w, 70, p.c2, 30); box(c, -w / 2, -90, w, 30, p.c2, 0); } else glass(c, -w / 2, -130, w, 260, 30, .55); ico(c, 'info', w / 2 - 60, m === 2 ? -95 : -80, 44, m === 2 ? over(p.c2) : p.c2, 3); U.t(p.t1, w / 2 - 110, m === 2 ? -95 : -80, 42, m === 2 ? over(p.c2) : p.c2, { align: 'right', dir: 'rtl' }); U.t(p.t2, 0, 40, 46, p.c1, { max: w - 60 }); });
        else { const x = 540 - (w + 40) * E.out(clamp(k.lt / .5, 0, 1)); box(c, x, -110, w + 60, 220, hexA(p.c3, .9), 24); box(c, x, -110, 16, 220, p.c2, 8); U.t(p.t1, x + w - 10, -50, 44, p.c2, { align: 'right', dir: 'rtl' }); U.t(p.t2, x + w - 10, 30, 42, p.c1, { align: 'right', dir: 'rtl', max: w - 40 }); }
      }],
      ['دائرة تركيز', 'Spotlight ring', [['حلقة نابضة', 'Pulse'], ['مرسومة', 'Hand-drawn'], ['منقطة', 'Dotted'], ['هدف', 'Target'], ['زوايا', 'Brackets']], { t: { t1: ['النص', ['هني بالضبط', 'شوف', 'المكان', 'الهدف', 'ركز']] } }, (c, p, k, m, T, U) => {
        const g = grow(k, 0, .7), R = 170;
        if (m === 0) { ring(c, 0, 0, R * g, p.c2, 10); for (let i = 0; i < 2; i++) { const f = ((T * .8 + i * .5) % 1); ring(c, 0, 0, R + f * 120, hexA(p.c2, 1 - f), 6); } }
        else if (m === 1) { c.strokeStyle = p.c2; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); for (let u = 0; u <= g * 1.12; u += .01) { const a = -PI * .6 + u * TAU; c.lineTo(Math.cos(a) * (R + u * 24 + Math.sin(u * 30) * 4), Math.sin(a) * (R * .85 + u * 14)); } c.stroke(); }
        else if (m === 2) { for (let i = 0; i < 36 * g; i++) { const a = i / 36 * TAU + T * .5; disc(c, Math.cos(a) * R, Math.sin(a) * R, 8, p.c2); } }
        else if (m === 3) { [R, R * .66, R * .33].forEach((r, i) => ring(c, 0, 0, r * g, i % 2 ? p.c1 : p.c2, 8)); seg(c, -R - 40, 0, -R + 30, 0, p.c2, 6); seg(c, R - 30, 0, R + 40, 0, p.c2, 6); seg(c, 0, -R - 40, 0, -R + 30, p.c2, 6); seg(c, 0, R - 30, 0, R + 40, p.c2, 6); }
        else { const s = R * (1.6 - .6 * g); corners(c, -s, -s, s, s, 60, p.c2, 10); disc(c, 0, 0, 10, p.c2); }
        c.globalAlpha = ease(k, .4, .4); U.t(p.t1, 0, R + 110, 64, p.c1, { sh: 1 }); c.globalAlpha = 1;
      }],
      ['دبوس موقع', 'Pin drop', [['ينزل', 'Drop'], ['نابض', 'Pulse'], ['مع اسم', 'Labelled'], ['علم', 'Flag'], ['دائري', 'Round']], { t: { t1: ['النص', ['المخيم', 'نقطة الالتقاء', 'هني نخيم', 'القمة', 'المدخل']] } }, (c, p, k, m, T, U) => {
        const q = clamp(k.lt / .5, 0, 1), y = m === 0 ? -300 * (1 - E.out(q)) - Math.abs(Math.sin(q * PI * 2)) * 30 * (1 - q) : -40 * (1 - bk(k, 0, .5));
        c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 10, 60 * (.5 + .5 * q), 16, 0, 0, TAU); c.fill();
        if (m === 1) for (let i = 0; i < 2; i++) { const f = (T * .8 + i * .5) % 1; c.strokeStyle = hexA(p.c2, 1 - f); c.lineWidth = 5; c.beginPath(); c.ellipse(0, 10, 60 + f * 140, 16 + f * 40, 0, 0, TAU); c.stroke(); }
        at(c, 0, y, 0, null, () => { if (m === 3) { seg(c, 0, 0, 0, -260, p.c1, 10); c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -260); c.lineTo(-170 + Math.sin(T * 6) * 10, -220); c.lineTo(0, -170); c.fill(); return; }
          if (m === 4) { disc(c, 0, -120, 90, p.c2); ring(c, 0, -120, 90, '#FFFFFF', 8); ico(c, 'tent', 0, -120, 80, over(p.c2), 2.6); seg(c, 0, -30, 0, 0, '#FFFFFF', 8); return; }
          drop(c, 20, .3); c.fillStyle = p.c2; c.beginPath(); c.arc(0, -170, 100, PI * .82, PI * .18); c.lineTo(0, 0); c.closePath(); c.fill(); nod(c); disc(c, 0, -170, 40, '#FFFFFF'); });
        c.globalAlpha = ease(k, .5, .4); if (m === 2) { const w = wid(c, p.t1, p.font, 52) + 60; box(c, -w / 2, -420, w, 90, hexA(p.c3, .9), 45); U.t(p.t1, 0, -375, 52, p.c1); } else U.t(p.t1, m === 3 ? -90 : 0, m === 3 ? -330 : 90, 58, p.c1, { sh: 1 }); c.globalAlpha = 1;
      }],
      ['صفارة إنذار', 'Siren', [['ضوء دوار', 'Beacon'], ['أحمر وأزرق', 'Red & blue'], ['فلاش', 'Strobe'], ['أيقونة', 'Icon'], ['شريط', 'Bar']], { t: { t1: ['النص', ['عاجل', 'تنبيه', 'طوارئ', 'انتبه', 'هام']] } }, (c, p, k, m, T, U) => {
        const ph = T * 6, on_ = Math.sin(ph) > 0;
        if (m === 0) { at(c, 0, -60, 0, null, () => { for (let i = 0; i < 2; i++) { const a = ph * .5 + i * PI; c.fillStyle = lin(c, 0, 0, Math.cos(a) * 400, Math.sin(a) * 120, hexA('#FF4D4D', .6), 'rgba(255,77,77,0)'); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 400, a - .3, a + .3); c.fill(); } box(c, -80, -60, 160, 110, '#FF4D4D', 60); box(c, -110, 40, 220, 40, '#333', 10); }); }
        else if (m === 1) { box(c, -300, -100, 300, 140, on_ ? '#FF2E2E' : hexA('#FF2E2E', .25), 20); box(c, 0, -100, 300, 140, on_ ? hexA('#2E6BFF', .25) : '#2E6BFF', 20); if (on_) { c.shadowColor = '#FF2E2E'; c.shadowBlur = 60; } box(c, -300, -100, 300, 140, 'rgba(0,0,0,0)', 20); nod(c); }
        else if (m === 2) { if (Math.sin(T * 14) > .6) { c.globalAlpha = .5; box(c, -540, -400, 1080, 800, '#FFFFFF', 0); c.globalAlpha = 1; } }
        else if (m === 3) { at(c, 0, -60, Math.sin(T * 12) * .08, 1 + Math.sin(T * 6) * .05, () => { disc(c, 0, 0, 120, '#FF4D4D'); ico(c, 'siren', 0, 0, 120, '#FFFFFF', 2.4); }); }
        else { box(c, -540, -60, 1080, 120, on_ ? '#FF2E2E' : '#2E6BFF', 0); }
        U.t(p.t1, 0, m === 4 ? 0 : 150, m === 4 ? 70 : 90, p.c1, { sh: 1, glow: m === 2 ? '#FFFFFF' : null });
      }],
      ['تم', 'Done check', [['دائرة', 'Circle'], ['ختم', 'Stamp'], ['تأكيد', 'Toast'], ['بطاقة', 'Card'], ['احتفال', 'Celebrate']], { t: { t1: ['النص', ['تم', 'جاهزين', 'وصلنا', 'تم الحجز', 'خلصنا']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), ck = clamp((k.lt - .3) / .35, 0, 1), G0 = '#2EE6A6', tick = (s, col) => { c.strokeStyle = col; c.lineWidth = s * .14; c.lineCap = c.lineJoin = 'round'; c.beginPath(); const P = [[-.35, 0], [-.1, .25], [.38, -.25]]; c.moveTo(P[0][0] * s, P[0][1] * s); const L = ck * 2; c.lineTo((P[0][0] + (P[1][0] - P[0][0]) * Math.min(1, L)) * s, (P[0][1] + (P[1][1] - P[0][1]) * Math.min(1, L)) * s); if (L > 1) c.lineTo((P[1][0] + (P[2][0] - P[1][0]) * (L - 1)) * s, (P[1][1] + (P[2][1] - P[1][1]) * (L - 1)) * s); c.stroke(); };
        if (m === 2) { at(c, 0, -40 * (1 - q), 0, null, () => { c.globalAlpha = clamp(q, 0, 1); const w = wid(c, p.t1, p.font, 50) + 200; pill(c, 0, 0, w, 120, 'rgba(30,30,30,.9)'); at(c, w / 2 - 70, 0, 0, null, () => { disc(c, 0, 0, 36, G0); tick(60, '#111'); }); U.t(p.t1, -30, 0, 50, '#FFFFFF'); c.globalAlpha = 1; }); return; }
        at(c, 0, -40, m === 1 ? -.15 : 0, m === 1 ? 2 - clamp(q, 0, 1) : q, () => {
          if (m === 1) { c.globalAlpha = clamp(q, 0, 1); ring(c, 0, 0, 200, G0, 14); ring(c, 0, 0, 170, G0, 5); tick(220, G0); c.globalAlpha = 1; }
          else if (m === 3) { box(c, -300, -220, 600, 440, '#FFFFFF', 40); disc(c, 0, -60, 90, G0); tick(120, '#FFFFFF'); U.t(p.t1, 0, 120, 70, '#111'); }
          else { disc(c, 0, 0, 170, G0); tick(220, '#FFFFFF'); }
          if (m === 4 && ck > 0) for (let i = 0; i < 30; i++) { const a = rnd(i) * TAU, d = 200 + ck * 260 * rnd(i + 5), col = ['#F2C14E', '#FF4FA3', '#22D3EE', '#2EE6A6'][i % 4]; at(c, Math.cos(a) * d, Math.sin(a) * d + ck * ck * 120, a + T * 4, null, () => box(c, -10, -5, 20, 10, hexA(col, 1 - ck * .6), 2)); }
        });
        if (m !== 3) { c.globalAlpha = ease(k, .5, .4); U.t(p.t1, 0, 250, 84, p.c1, { sh: 1 }); c.globalAlpha = 1; }
      }],
      ['خطأ', 'Error mark', [['دائرة X', 'Circle X'], ['ممنوع', 'No sign'], ['هزة', 'Shake'], ['شطب', 'Cross out'], ['بطاقة', 'Card']], { t: { t1: ['النص', ['لا', 'ممنوع', 'غلط', 'لا تسويها', 'خطأ']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), R0 = '#FF4D4D', sh = m === 2 ? Math.sin(k.lt * 40) * 20 * Math.max(0, 1 - k.lt / .8) : 0, ck = clamp((k.lt - .3) / .35, 0, 1);
        const X = (s, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(-s, -s); c.lineTo(-s + 2 * s * Math.min(1, ck * 2), -s + 2 * s * Math.min(1, ck * 2)); if (ck > .5) { c.moveTo(s, -s); c.lineTo(s - 2 * s * (ck * 2 - 1), -s + 2 * s * (ck * 2 - 1)); } c.stroke(); };
        at(c, sh, -40, 0, q, () => {
          if (m === 1) { ring(c, 0, 0, 170, R0, 36); c.save(); c.rotate(-PI / 4); box(c, -170 * ck, -18, 340 * ck, 36, R0, 0); c.restore(); }
          else if (m === 3) { U.t(p.t1, 0, 0, 160, p.c1); X(160, R0, 20); }
          else if (m === 4) { box(c, -300, -200, 600, 400, '#FFFFFF', 40); disc(c, 0, -60, 80, R0); X(36, '#FFFFFF', 16); U.t(p.t1, 0, 100, 70, '#111'); }
          else { disc(c, 0, 0, 170, R0); X(70, '#FFFFFF', 30); } });
        if (m !== 3 && m !== 4) { c.globalAlpha = ease(k, .5, .4); U.t(p.t1, 0, 250, 84, p.c1, { sh: 1 }); c.globalAlpha = 1; }
      }],
      ['إشعار منبثق', 'Toast alert', [['فوق', 'Top banner'], ['تحت', 'Bottom'], ['جانبي', 'Side'], ['داكن', 'Dark'], ['ملون', 'Accent']], { t: { t1: ['العنوان', ['تنبيه الطقس', 'رسالة جديدة', 'تذكير', 'البنزين', 'وصلت']], t2: ['النص', ['رياح شمالية غربية بعد العصر', 'الشباب وصلوا المخيم', 'لا تنسى الفحم', 'باقي ٨٠ كم', 'المسافة المقطوعة ٢٤٠ كم']] }, font: 'IBM Plex Sans Arabic' }, (c, p, k, m, T, U) => {
        const q = E.back(clamp(k.lt / .55, 0, 1)), w = 900, h = 170, dx = m === 2 ? (1 - q) * 1000 : 0, dy = m === 0 ? (1 - q) * -300 : m === 1 ? (1 - q) * 300 : 0, bg = m === 3 ? 'rgba(20,20,22,.92)' : m === 4 ? p.c2 : 'rgba(245,245,247,.94)', ink = m === 3 ? '#FFFFFF' : m === 4 ? over(p.c2) : '#111';
        at(c, dx, dy, 0, null, () => { drop(c, 40, .3); box(c, -w / 2, -h / 2, w, h, bg, 44); nod(c); box(c, w / 2 - 130, -45, 90, 90, m === 4 ? 'rgba(0,0,0,.2)' : p.c2, 22); ico(c, ['cloud', 'message-circle', 'bell', 'fuel', 'map-pin'][Math.min(4, Math.round(+p.m || 0))], w / 2 - 85, 0, 54, '#FFFFFF', 2.6); U.t(p.t1, w / 2 - 160, -32, 40, ink, { align: 'right', dir: 'rtl' }); U.t(p.t2, w / 2 - 160, 28, 34, hexA(ink, .75), { align: 'right', dir: 'rtl', max: w - 220 }); U.t('الحين', -w / 2 + 70, -32, 26, hexA(ink, .5)); });
      }],
      ['يد تضغط', 'Tap hand', [['ضغطة', 'Tap'], ['ضغطتين', 'Double tap'], ['سحب', 'Swipe'], ['ضغطة طويلة', 'Long press'], ['مؤشر', 'Cursor']], { t: { t1: ['النص', ['اضغط هني', 'دبل تاب', 'اسحب', 'اضغط مطولاً', 'اختار']] } }, (c, p, k, m, T, U) => {
        const t = T % 1.6, press = m === 1 ? (t < .15 || (t > .3 && t < .45)) : m === 3 ? t > .2 && t < 1.2 : t > .3 && t < .5, x = m === 2 ? 200 - 400 * sm(clamp((t - .2) / .9, 0, 1)) : 0;
        if (press || m === 3) { const f = m === 3 ? clamp((t - .2), 0, 1) : (t % .3) / .3; ring(c, x, 0, 50 + f * 80, hexA(p.c2, 1 - f * .7), 8); if (m === 3) ring(c, x, 0, 110, p.c2, 10, -PI / 2, -PI / 2 + TAU * f); }
        if (m === 2) { seg(c, 200, 0, x, 0, hexA(p.c2, .6), 14); }
        at(c, x + 40, 70 + (press ? 10 : 0), m === 4 ? -.3 : 0, press ? .92 : 1, () => { drop(c, 20, .35); ico(c, m === 4 ? 'mouse-pointer-click' : 'hand', 0, 0, 180, '#FFFFFF', 2.4); nod(c); });
        U.t(p.t1, 0, 300, 64, p.c1, { sh: 1 });
      }],
      ['مكبر', 'Magnifier', [['عدسة', 'Lens'], ['مكبر يتحرك', 'Scanning'], ['دائرة تكبير', 'Zoom circle'], ['بحث', 'Search'], ['فحص', 'Inspect']], { t: { t1: ['النص', ['تفاصيل', 'شوف عن قرب', 'تكبير', 'دوّر', 'فحص']] } }, (c, p, k, m, T, U) => {
        const x = m === 1 ? Math.sin(T * 1.4) * 200 : 0, q = bk(k, 0, .45);
        at(c, x, -30, 0, q, () => { if (m === 2) { ring(c, 0, 0, 180, p.c1, 8); U.t('×٢', 0, 0, 90, p.c2); seg(c, 120, 120, 300, 300, p.c1, 8, [16, 12]); return; } c.fillStyle = hexA(p.c1, .12); c.beginPath(); c.arc(0, 0, 150, 0, TAU); c.fill(); ring(c, 0, 0, 150, p.c1, 22); c.save(); c.rotate(PI / 4); box(c, 160, -24, 170, 48, p.c2, 24); c.restore(); c.globalAlpha = .5; c.strokeStyle = '#FFFFFF'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 110, PI * 1.1, PI * 1.4); c.stroke(); c.globalAlpha = 1; if (m === 4) { seg(c, -60, 0, 60, 0, p.c2, 6); seg(c, 0, -60, 0, 60, p.c2, 6); } if (m === 3) ico(c, 'search', 0, 0, 70, p.c2, 3); });
        U.t(p.t1, 0, 330, 64, p.c1, { sh: 1 });
      }],
      ['أقواس تحديد', 'Bracket frame', [['زوايا', 'Corners'], ['مستطيل', 'Rectangle'], ['متقطع', 'Dashed'], ['مع وسم', 'Tagged'], ['تتبع', 'Tracking']], { t: { t1: ['النص', ['غزال', 'ذيب', 'صقر', 'ضب', 'جربوع']], t2: ['السطر الثاني', '٩٨٪'] } }, (c, p, k, m, T, U) => {
        const g = grow(k, 0, .6), W2 = 280 * (1.4 - .4 * g) + (m === 4 ? Math.sin(T * 3) * 14 : 0), H2 = 220 * (1.4 - .4 * g), ox = m === 4 ? Math.sin(T * 1.3) * 40 : 0, oy = m === 4 ? Math.cos(T * 1.1) * 30 : 0;
        at(c, ox, oy, 0, null, () => { c.globalAlpha = g;
          if (m === 0 || m === 4) corners(c, -W2, -H2, W2, H2, 70, p.c2, 10);
          else if (m === 2) { c.strokeStyle = p.c2; c.lineWidth = 8; c.setLineDash([30, 20]); c.lineDashOffset = -T * 60; rr(c, -W2, -H2, 2 * W2, 2 * H2, 20); c.stroke(); c.setLineDash([]); }
          else { c.strokeStyle = p.c2; c.lineWidth = 8; rr(c, -W2, -H2, 2 * W2, 2 * H2, 12); c.stroke(); }
          const tw = wid(c, p.t1 + '  ' + p.t2, p.font, 44) + 50; box(c, -W2, -H2 - 80, tw, 76, p.c2, m === 3 ? 38 : 6); U.t(p.t1 + '  ' + p.t2, -W2 + tw / 2, -H2 - 42, 44, over(p.c2)); c.globalAlpha = 1; });
      }],
      ['أرقام ترتيب', 'Number markers', [['دوائر', 'Circles'], ['مربعات', 'Squares'], ['دبابيس', 'Pins'], ['حلقات', 'Rings'], ['خط يجمعهم', 'Connected']], { t: { t1: ['البنود', '١|المدخل\n٢|المخيم\n٣|القمة', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 5), n = R.length, P = R.map((r, i) => [((n - 1) / 2 - i) * 300, Math.sin(i * 1.7) * 160]);
        if (m === 4) { c.strokeStyle = hexA(p.c1, .7); c.lineWidth = 6; c.setLineDash([18, 14]); c.beginPath(); P.forEach((q, i) => { if (k.lt > .3 + i * .3) c.lineTo(...q); }); c.stroke(); c.setLineDash([]); }
        R.forEach((r, i) => { const q = bk(k, .2 + i * .3, .45), [x, y] = P[i]; at(c, x, y, 0, q, () => {
          if (m === 1) box(c, -55, -55, 110, 110, p.c2, 16); else if (m === 2) { c.fillStyle = p.c2; c.beginPath(); c.arc(0, -70, 60, PI * .8, PI * .2); c.lineTo(0, 0); c.fill(); } else if (m === 3) { ring(c, 0, 0, 55, p.c2, 10); disc(c, 0, 0, 44, hexA(p.c3, .8)); } else disc(c, 0, 0, 55, p.c2);
          U.t(r[0], 0, m === 2 ? -70 : 0, 60, m === 3 ? p.c1 : over(p.c2)); U.t(r[1] || '', 0, m === 2 ? 50 : 100, 42, p.c1, { sh: 1 }); }); });
      }],
      ['لوحة طريق', 'Road sign', [['معين', 'Diamond'], ['دائري', 'Round'], ['قف', 'Stop'], ['مستطيل أخضر', 'Guide sign'], ['بني سياحي', 'Tourist brown']], { t: { t1: ['النص', ['رمل', '٤٠', 'قف', 'الخيران ٣٥ كم', 'المخيم']], t2: ['السطر الثاني', ['', 'كم/س', '', 'الوفرة ٦٠ كم', '٥ كم']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), sw = Math.sin(T * 2) * .03 * (m < 3 ? 1 : 0);
        at(c, 0, -40, sw, q, () => { if (m < 3) { box(c, -14, 120, 28, 380, '#9AA3A8', 4); }
          drop(c, 30, .35);
          if (m === 0) { c.save(); c.rotate(PI / 4); box(c, -170, -170, 340, 340, '#F2C200', 30); nod(c); c.strokeStyle = '#111'; c.lineWidth = 12; rr(c, -150, -150, 300, 300, 20); c.stroke(); c.restore(); U.t(p.t1, 0, 0, 80, '#111'); }
          else if (m === 1) { disc(c, 0, 0, 200, '#FFFFFF'); nod(c); ring(c, 0, 0, 170, '#D6452B', 40); U.n(p.t1, 0, -10, 140, '#111'); U.t(p.t2, 0, 90, 34, '#111'); }
          else if (m === 2) { c.fillStyle = '#C8102E'; poly(c, 8, 210, PI / 8); c.fill(); nod(c); c.strokeStyle = '#FFFFFF'; c.lineWidth = 12; poly(c, 8, 185, PI / 8); c.stroke(); U.t(p.t1, 0, 0, 120, '#FFFFFF'); }
          else { const col = m === 3 ? '#006B3F' : '#7A4A22', w = Math.max(wid(c, p.t1, p.font, 64), wid(c, p.t2, p.font, 64)) + 140; box(c, -w / 2, -150, w, 300, col, 24); nod(c); c.strokeStyle = '#FFFFFF'; c.lineWidth = 8; rr(c, -w / 2 + 14, -136, w - 28, 272, 16); c.stroke(); if (m === 4) { ico(c, 'tent', w / 2 - 80, -50, 70, '#FFFFFF', 2.6); } U.t(p.t1, 0, -50, 64, '#FFFFFF'); U.t(p.t2, 0, 60, 64, '#FFFFFF'); ico(c, 'arrow-left', -w / 2 + 70, -50, 60, '#FFFFFF', 3.4); } });
      }],
      ['انفجار تنبيه', 'Alert burst', [['نجمة', 'Starburst'], ['كومك', 'Comic POW'], ['علامة تعجب', 'Exclamation'], ['خطوط حركة', 'Action lines'], ['ختم', 'Stamp']], { t: { t1: ['النص', ['واو', 'بوم', '!!', 'فجأة', 'جديد']] }, font: ['Lalezar', 'Lalezar', 'Rubik', 'Rakkas', 'Lalezar'] }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .4), wob = 1 + Math.sin(T * 8) * .03;
        at(c, 0, 0, m === 1 ? -.12 : 0, q * wob, () => {
          if (m === 3) { for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, r0 = 240 + rnd(i) * 60, f = (T * 2 + rnd(i)) % 1; seg(c, Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * (r0 + 80 + f * 100), Math.sin(a) * (r0 + 80 + f * 100), p.c1, 6); } U.t(p.t1, 0, 0, 160, p.c2, { sh: 1 }); return; }
          if (m === 4) { c.globalAlpha = clamp(q, 0, 1); c.strokeStyle = p.c2; c.lineWidth = 14; rr(c, -260, -110, 520, 220, 20); c.stroke(); U.t(p.t1, 0, 0, 130, p.c2); c.globalAlpha = 1; return; }
          drop(c, 30, .3); c.fillStyle = m === 1 ? '#FFE14D' : p.c2; c.beginPath(); const N0 = m === 1 ? 14 : 20; for (let i = 0; i < N0 * 2; i++) { const a = i / (N0 * 2) * TAU, r = i % 2 ? 170 + (m === 1 ? rnd(i) * 40 : 0) : 260; c.lineTo(Math.cos(a) * r, Math.sin(a) * r * .85); } c.closePath(); c.fill(); nod(c); if (m === 1) { c.strokeStyle = '#111'; c.lineWidth = 10; c.stroke(); }
          U.t(p.t1, 0, 0, m === 2 ? 240 : 140, m === 1 ? '#D6452B' : over(p.c2), { line: m === 1 ? 8 : 0 }); U.t(p.t1, 0, 0, m === 2 ? 240 : 140, m === 1 ? '#D6452B' : over(p.c2)); });
      }],
      ['وقت محدود', 'Limited time', [['ساعة رملية', 'Hourglass'], ['ساعة', 'Clock'], ['شريط وقت', 'Timer bar'], ['عداد', 'Countdown'], ['منبه', 'Alarm']], { t: { t1: ['النص', ['لفترة محدودة', 'باقي وقت قليل', 'آخر فرصة', 'ينتهي الليلة', 'لا تتأخر']], n: ['الرقم', 24] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45);
        at(c, 0, -80, m === 4 ? Math.sin(T * 30) * .06 : 0, q, () => {
          if (m === 0) { at(c, 0, 0, Math.floor(T / 2) % 2 ? 0 : 0, null, () => { ico(c, 'hourglass', 0, 0, 220, p.c2, 2.2); }); }
          else if (m === 1) { ring(c, 0, 0, 150, p.c1, 14); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; seg(c, Math.cos(a) * 120, Math.sin(a) * 120, Math.cos(a) * 135, Math.sin(a) * 135, p.c1, 6); } const a1 = T * 2 - PI / 2, a2 = T * .2 - PI / 2; seg(c, 0, 0, Math.cos(a1) * 110, Math.sin(a1) * 110, p.c2, 8); seg(c, 0, 0, Math.cos(a2) * 70, Math.sin(a2) * 70, p.c1, 12); disc(c, 0, 0, 14, p.c2); }
          else if (m === 2) { const f = 1 - clamp(k.lt / (k.d - .3), 0, 1); box(c, -400, -30, 800, 60, hexA(p.c1, .15), 30); box(c, -400, -30, 800 * f, 60, f < .3 ? '#FF4D4D' : p.c2, 30); ico(c, 'timer', 460, 0, 70, p.c1, 3); }
          else if (m === 3) { const s = Math.max(0, (+p.n || 24) * 3600 - k.lt * 1), h = Math.floor(s / 3600), mi = Math.floor(s / 60) % 60, se = Math.floor(s) % 60; U.n(`${pad(h)}:${pad(mi)}:${pad(se)}`, 0, 0, 150, p.c2, { font: 'Handjet' }); }
          else { ico(c, 'alarm-clock', 0, 0, 220, p.c2, 2.2); }
        });
        c.globalAlpha = ease(k, .3, .4); U.t(p.t1, 0, 170, 70, p.c1, { sh: 1 }); c.globalAlpha = 1;
      }],
      ['خط قياس', 'Dimension line', [['أفقي', 'Horizontal'], ['عمودي', 'Vertical'], ['مايل', 'Angled'], ['مسطرة', 'Ruler'], ['ارتفاع', 'Clearance']], { t: { t1: ['النص', ['١.٩ م', '٢.١ م', '٤.٧ م', '٣٠ سم', '٢٤ سم']] } }, (c, p, k, m, T, U) => {
        const g = grow(k, .1, .8), L = 380 * g, ang = [0, PI / 2, -.4, 0, PI / 2][m];
        at(c, 0, 0, ang, null, () => {
          if (m === 3) { box(c, -400, -50, 800, 100, '#F2C200', 6); for (let i = 0; i <= 40; i++) seg(c, -400 + i * 20, -50, -400 + i * 20, -50 + (i % 5 ? 25 : 45), '#111', 3); c.globalAlpha = g; box(c, -400, 60, 800 * g, 8, p.c2, 4); c.globalAlpha = 1; U.t(p.t1, 0, 20, 44, '#111'); return; }
          seg(c, -L, 0, L, 0, p.c2, 5); [-1, 1].forEach(s => { arrowHead(c, s * L, 0, s > 0 ? 0 : PI, 28, p.c2); seg(c, s * 400, -60, s * 400, 60, hexA(p.c1, .7), 4); });
          if (m === 4) { seg(c, -400, 60, 400, 60, p.c1, 6, [10, 10]); }
          at(c, 0, -60, -ang, null, () => { c.globalAlpha = g; const w = wid(c, p.t1, p.font, 56) + 50; box(c, -w / 2, -40, w, 80, hexA(p.c3, .85), 12); U.t(p.t1, 0, 0, 56, p.c1); c.globalAlpha = 1; }); });
      }],
      ['علامة استفهام', 'Question mark', [['كبيرة', 'Big'], ['دوائر', 'Bubbles'], ['تهتز', 'Wobble'], ['مع سؤال', 'With question'], ['ثلاث', 'Triple']], { t: { t1: ['النص', ['تعرف الجواب؟', 'وين هذا؟', 'ليش؟', 'شنو تتوقع؟', 'خمن']] }, font: ['Lalezar', 'Cairo', 'Changa', 'Cairo', 'Lalezar'] }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45);
        if (m === 4) { [-1, 0, 1].forEach((s, i) => { const qq = bk(k, i * .15, .4); at(c, s * 220, -80 + Math.sin(T * 3 + i) * 20, s * .2, qq * (i === 1 ? 1.2 : .8), () => U.t('؟', 0, 0, 260, i === 1 ? p.c2 : p.c1, { font: 'Rubik', sh: 1 })); }); }
        else at(c, 0, -80, m === 2 ? Math.sin(T * 5) * .15 : 0, q, () => { if (m === 1) { disc(c, 0, 0, 190, p.c2); disc(c, -170, 160, 40, p.c2); disc(c, -220, 220, 20, p.c2); } else if (m === 3) { ring(c, 0, 0, 160, p.c2, 10); } U.t('؟', 0, 0, m === 0 ? 400 : 260, m === 1 ? over(p.c2) : p.c2, { font: 'Rubik', sh: m !== 1 }); });
        c.globalAlpha = ease(k, .4, .4); U.t(p.t1, 0, 200, 72, p.c1, { sh: 1, max: 900 }); c.globalAlpha = 1;
      }],
      ['مربع وسم', 'Label box', [['إطار ووسم', 'Frame & tag'], ['ملون شفاف', 'Tinted'], ['وميض', 'Blink'], ['ظل', 'Shadowed'], ['سهم تحت', 'Pointer below']], { t: { t1: ['النص', ['الجديد', 'قبل', 'المشكلة', 'الحل', 'هنا']] } }, (c, p, k, m, T, U) => {
        const g = grow(k, 0, .5), w = 320 * g, h = 220 * g, vis = m === 2 ? (Math.sin(T * 6) > -.3 ? 1 : .3) : 1;
        c.globalAlpha = vis;
        if (m === 1) box(c, -w, -h, 2 * w, 2 * h, hexA(p.c2, .3), 16);
        if (m === 3) { box(c, -w + 14, -h + 14, 2 * w, 2 * h, 'rgba(0,0,0,.35)', 16); }
        c.strokeStyle = p.c2; c.lineWidth = 10; rr(c, -w, -h, 2 * w, 2 * h, 16); c.stroke();
        const tw = wid(c, p.t1, p.font, 50) + 60; if (m === 4) { box(c, -tw / 2, h + 60, tw, 90, p.c2, 45); arrowHead(c, 0, h + 20, -PI / 2, 40, p.c2); U.t(p.t1, 0, h + 105, 50, over(p.c2)); }
        else { box(c, w - tw, -h - 84, tw, 84, p.c2, 10); U.t(p.t1, w - tw / 2, -h - 42, 50, over(p.c2)); }
        c.globalAlpha = 1;
      }]
    ];
    fam(SG, 'Callouts & Alerts', 'sg10_', SGE, { pal: SPAL, font: 'Changa', y: .45 });

    // ================================================================ تفاعل ودعوة
    const CT = 'تفاعل ودعوة', CPAL = [['#FFFFFF', '#E99320', '#0E1E25'], ['#FFFFFF', '#FF2E4D', '#111111'], ['#111111', '#FFFFFF', '#E99320'], ['#FFFFFF', '#1FA3A8', '#0B2B2E'], ['#FFFFFF', '#A855F7', '#22D3EE']];
    const cursorTap = (c, x, y, t) => { const pr = t > .45 && t < .65; at(c, x, y + (pr ? 8 : 0), -.25, pr ? .9 : 1, () => { drop(c, 16, .35); ico(c, 'mouse-pointer-click', 0, 0, 110, '#FFFFFF', 2.4); nod(c); }); return pr; };
    const CTE = [
      ['زر اشتراك', 'Subscribe button', [['أحمر', 'Classic'], ['مع جرس', 'With bell'], ['كبسولة', 'Pill'], ['زجاج', 'Glass'], ['يتحول', 'Morph']], { t: { t1: ['النص', 'اشترك'], t2: ['السطر الثاني', 'مشترك'] } }, (c, p, k, m, T, U) => {
        const t = k.lt, q = bk(k, 0, .45), done = t > 1.1, w = 440, h = 130, col = done ? (m === 3 ? 'rgba(255,255,255,.25)' : '#3A3A3C') : p.c2;
        at(c, 0, 0, 0, q, () => { if (m === 3) glass(c, -w / 2, -h / 2, w, h, h / 2, .5); else { drop(c, 24, .3); box(c, -w / 2 * (m === 4 && done ? .6 : 1), -h / 2, w * (m === 4 && done ? .6 : 1), h, col, m === 0 ? 18 : h / 2); nod(c); }
          U.t(done ? p.t2 : p.t1, m === 1 ? 40 : 0, 0, 56, done ? '#FFFFFF' : (m === 3 ? p.c1 : over(p.c2)));
          if (m === 1 || done) { at(c, m === 1 ? -w / 2 + 70 : -w / 2 - 80, 0, done ? Math.sin(t * 20) * .3 * Math.max(0, 1 - (t - 1.1) * 1.5) : 0, null, () => ico(c, 'bell', 0, 0, 64, m === 1 ? (done ? '#FFFFFF' : over(p.c2)) : p.c1, 2.6)); } });
        if (t < 1.3) cursorTap(c, 90, 90, (t - .5) / .9 + .2);
      }],
      ['لايك', 'Like burst', [['قلب', 'Heart'], ['إبهام', 'Thumbs up'], ['قلوب طايرة', 'Floating hearts'], ['عداد', 'Counter'], ['دبل تاب', 'Double tap']], { t: { n: ['الرقم', [1, 1, 1, 12400, 1]] } }, (c, p, k, m, T, U) => {
        const t = k.lt, q = clamp(E.back(clamp((t - .3) / .4, 0, 1)), 0, 1.3), f = clamp((t - .3) / .7, 0, 1);
        if (m === 2) { for (let i = 0; i < 14; i++) { const ft = ((T * .5 + rnd(i)) % 1), x = Math.sin(ft * 8 + i) * 60 + (rnd(i + 3) - .5) * 260; c.globalAlpha = 1 - ft; ico(c, 'heart', x, 200 - ft * 600, 50 + rnd(i) * 50, [p.c2, '#FF4FA3', '#FFFFFF'][i % 3], 3); } c.globalAlpha = 1; return; }
        if (m === 4) { c.globalAlpha = clamp(1.6 - f * 1.4, 0, 1); at(c, 0, 0, -.15, q, () => { c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(0, 110); c.bezierCurveTo(-200, -20, -90, -170, 0, -60); c.bezierCurveTo(90, -170, 200, -20, 0, 110); c.fill(); }); c.globalAlpha = 1; return; }
        for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; c.globalAlpha = 1 - f; disc(c, Math.cos(a) * (100 + f * 120), Math.sin(a) * (100 + f * 120) - 30, 12 * (1 - f), i % 2 ? p.c2 : '#FFC400'); } c.globalAlpha = 1;
        ring(c, 0, -30, 80 + f * 70, hexA(p.c2, 1 - f), 6);
        at(c, 0, -30, 0, t < .3 ? 1 : q, () => { if (m === 1) { disc(c, 0, 0, 120, t > .3 ? p.c2 : 'rgba(255,255,255,.2)'); ico(c, 'thumbs-up', 0, 0, 120, '#FFFFFF', 2.4); } else { c.fillStyle = t > .3 ? p.c2 : 'rgba(255,255,255,0)'; c.strokeStyle = t > .3 ? p.c2 : p.c1; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 90); c.bezierCurveTo(-170, -20, -80, -150, 0, -50); c.bezierCurveTo(80, -150, 170, -20, 0, 90); c.fill(); c.stroke(); } });
        if (m === 3) { const v = (+p.n || 0) + (t > .5 ? 1 : 0); U.n(v.toLocaleString('en-US'), 0, 160, 80, p.c1, { sh: 1 }); }
      }],
      ['بطاقة متابعة', 'Follow card', [['صورة دائرية', 'Avatar'], ['أفقية', 'Horizontal'], ['داكنة', 'Dark'], ['حلقة ستوري', 'Story ring'], ['مع أرقام', 'With stats']], { t: { t1: ['الاسم', 'حمد العوضي'], t2: ['المعرف', '@hamad.trips'] }, f: [K.T2.pic('pic', 'الصورة')], d: { pic: '' } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), t = k.lt, fol = t > 1.3, img = G.IMG && G.IMG[p.pic], dark = m === 2, bg = dark ? '#16161A' : '#FFFFFF', ink = dark ? '#FFFFFF' : '#111', hor = m === 1, w = hor ? 860 : 620, h = hor ? 220 : m === 4 ? 620 : 520;
        const av = (x, y, r) => { if (m === 3) { c.strokeStyle = lin(c, x - r, y + r, x + r, y - r, '#FFC400', '#FF2E4D', '#A855F7'); c.lineWidth = 10; c.beginPath(); c.arc(x, y, r + 14, 0, TAU); c.stroke(); } c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); if (img) { const s = Math.max(2 * r / img.width, 2 * r / img.height); c.drawImage(img, x - img.width * s / 2, y - img.height * s / 2, img.width * s, img.height * s); } else { box(c, x - r, y - r, 2 * r, 2 * r, p.c2, 0); ico(c, 'user', x, y, r * 1.1, over(p.c2), 2.4); } c.restore(); };
        at(c, 0, 0, 0, q, () => { drop(c, 40, .3); box(c, -w / 2, -h / 2, w, h, bg, 40); nod(c);
          if (hor) { av(w / 2 - 110, 0, 75); U.t(p.t1, w / 2 - 220, -30, 50, ink, { align: 'right', dir: 'rtl' }); U.t(p.t2, w / 2 - 220, 30, 32, hexA(ink, .55), { align: 'right', dir: 'ltr' }); box(c, -w / 2 + 40, -45, 220, 90, fol ? '#3A3A3C' : p.c2, 45); U.t(fol ? 'تتابعه' : 'تابع', -w / 2 + 150, 0, 40, fol ? '#FFF' : over(p.c2)); if (t < 1.5) cursorTap(c, -w / 2 + 200, 60, (t - .4) / 1.1 + .2); return; }
          const ay = -h / 2 + 150; av(0, ay, 95); U.t(p.t1, 0, ay + 150, 54, ink); U.t(p.t2, 0, ay + 210, 34, hexA(ink, .55), { dir: 'ltr' });
          if (m === 4) [['٢٤٠','منشور'],['١٢.٤K','متابع'],['٣٨٠','يتابع']].forEach(([a, b], i) => { const x = (1 - i) * 180; U.n(a, x, ay + 290, 44, ink); U.t(b, x, ay + 335, 28, hexA(ink, .55)); });
          const by = h / 2 - 90; box(c, -200, by - 45, 400, 90, fol ? (dark ? '#3A3A3C' : '#E5E5EA') : p.c2, 24); U.t(fol ? 'تتابعه' : 'متابعة', 0, by, 40, fol ? ink : over(p.c2));
          if (t < 1.5) cursorTap(c, 60, by + 50, (t - .4) / 1.1 + .2); });
      }],
      ['اكتب تعليق', 'Comment prompt', [['فقاعة', 'Bubble'], ['خانة كتابة', 'Input box'], ['تعليقات طايرة', 'Floating'], ['سؤال', 'Question'], ['أيقونة', 'Icon']], { t: { t1: ['النص', ['قولوا رأيكم بالتعليقات', 'اكتب وين تبي نروح', 'شنو أحلى مكان؟', 'تتوقعون وصلنا؟', 'علّق']], t2: ['البنود', 'الخيران|حفيت|السالمي|الوفرة'] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45);
        if (m === 2) { const L = String(p.t2).split('|'); L.forEach((s, i) => { const ft = ((T * .35 + i / L.length) % 1), y = 300 - ft * 650; c.globalAlpha = Math.sin(ft * PI); const w = wid(c, s, p.font, 40) + 140; at(c, (i % 2 ? -1 : 1) * 140, y, 0, null, () => { box(c, -w / 2, -45, w, 90, 'rgba(255,255,255,.9)', 45); disc(c, w / 2 - 45, 0, 28, p.c2); U.t(s, -20, 0, 40, '#111'); }); }); c.globalAlpha = 1; U.t(p.t1, 0, -420, 60, p.c1, { sh: 1, max: 900 }); return; }
        at(c, 0, 0, 0, q, () => {
          if (m === 1) { box(c, -440, -60, 880, 120, 'rgba(255,255,255,.95)', 60); const s = U.type(p.t1, (k.lt - .4) / 1.6); U.t(s || 'أضف تعليق…', 60, 0, 40, s ? '#111' : '#999', { max: 640 }); disc(c, -370, 0, 40, p.c2); ico(c, 'send', -370, 0, 44, over(p.c2), 2.6); }
          else if (m === 4) { disc(c, 0, -60, 110, p.c2); ico(c, 'message-circle', 0, -60, 110, over(p.c2), 2.6); U.t(p.t1, 0, 110, 56, p.c1, { sh: 1, max: 900 }); }
          else { const w = Math.min(900, wid(c, p.t1, p.font, 56) + 120); drop(c, 30, .3); box(c, -w / 2, -90, w, 180, m === 3 ? p.c2 : '#FFFFFF', 50); nod(c); c.fillStyle = m === 3 ? p.c2 : '#FFFFFF'; c.beginPath(); c.moveTo(w / 2 - 120, 80); c.lineTo(w / 2 - 60, 150); c.lineTo(w / 2 - 50, 80); c.fill(); if (m === 3) U.t('؟', -w / 2 + 70, 0, 100, over(p.c2), { font: 'Rubik' }); U.t(p.t1, m === 3 ? 30 : 0, 0, 56, m === 3 ? over(p.c2) : '#111', { max: w - 140 }); } });
      }],
      ['شارك', 'Share', [['سهم', 'Arrow'], ['أرسل لصديق', 'Send to friend'], ['أيقونات', 'Icon row'], ['زر', 'Button'], ['طيارة ورق', 'Paper plane']], { t: { t1: ['النص', ['شاركه مع ربعك', 'ارسله للي يحب البر', 'شارك', 'انشر', 'ارسله']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), t = k.lt;
        if (m === 4) { const f = clamp((t - .3) / 1.2, 0, 1); seg(c, -300, 120, -300 + 600 * f, 120 - 260 * f + Math.sin(f * 9) * 30, hexA(p.c1, .5), 4, [12, 12]); at(c, -300 + 600 * f, 120 - 260 * f + Math.sin(f * 9) * 30, -.4, 1, () => ico(c, 'send', 0, 0, 120, p.c2, 2.4)); U.t(p.t1, 0, 260, 60, p.c1, { sh: 1 }); return; }
        at(c, 0, -40, 0, q, () => {
          if (m === 0) { disc(c, 0, 0, 120, p.c2); at(c, 0, 0, 0, 1 + Math.sin(T * 4) * .06, () => ico(c, 'share-2', 0, 0, 120, over(p.c2), 2.6)); }
          else if (m === 1) { [-1, 1].forEach(s => { disc(c, s * 220, 0, 80, s > 0 ? p.c2 : hexA(p.c1, .25)); ico(c, 'user', s * 220, 0, 80, s > 0 ? over(p.c2) : p.c1, 2.4); }); const f = (T * .6) % 1; at(c, 160 - 320 * f, -Math.sin(f * PI) * 120, 0, null, () => ico(c, 'send', 0, 0, 60, p.c2, 2.6)); }
          else if (m === 2) { ['message-circle', 'send', 'link', 'mail'].forEach((ic, i) => { const qq = bk(k, .1 + i * .1, .4); at(c, (1.5 - i) * 180, 0, 0, qq, () => { disc(c, 0, 0, 70, [p.c2, '#2EE6A6', '#22D3EE', '#FF4FA3'][i]); ico(c, ic, 0, 0, 70, '#FFFFFF', 2.4); }); }); }
          else { box(c, -240, -70, 480, 140, p.c2, 70); ico(c, 'share-2', 150, 0, 60, over(p.c2), 2.6); U.t('مشاركة', -30, 0, 52, over(p.c2)); if (t < 1.3) cursorTap(c, 60, 80, (t - .4) / .9 + .2); } });
        U.t(p.t1, 0, 200, 60, p.c1, { sh: 1, max: 900 });
      }],
      ['احفظ', 'Save', [['علامة', 'Bookmark'], ['تمتلي', 'Fill up'], ['مع نص', 'Labelled'], ['تذكير', 'Reminder'], ['ملف', 'Collection']], { t: { t1: ['النص', ['احفظه للكشتة الجاية', 'احفظ', 'ترجع له بعدين', 'لا يضيع منك', 'أضفه للمجموعة']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), f = clamp((k.lt - .4) / .5, 0, 1);
        const bm = (s, fill) => { c.beginPath(); c.moveTo(-s * .6, -s); c.lineTo(s * .6, -s); c.lineTo(s * .6, s); c.lineTo(0, s * .55); c.lineTo(-s * .6, s); c.closePath(); };
        at(c, 0, -60, 0, q * (1 + (f > 0 && f < 1 ? Math.sin(f * PI) * .15 : 0)), () => {
          if (m === 4) { box(c, -170, -120, 340, 240, hexA(p.c2, .9), 20); box(c, -170, -150, 140, 50, hexA(p.c2, .9), 14); U.t('+', 0, 10, 140, over(p.c2), { font: 'Rubik' }); return; }
          if (m === 3) { ring(c, 0, 0, 130, p.c1, 12); ico(c, 'bell', 0, 0, 120, p.c2, 2.6); return; }
          bm(130); c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = p.c1; c.stroke(); c.save(); bm(130); c.clip(); box(c, -100, 140 - 280 * (m === 1 ? f : f > 0 ? 1 : 0), 200, 300, p.c2, 0); c.restore(); if (f >= 1) { bm(130); c.strokeStyle = p.c2; c.stroke(); } });
        U.t(p.t1, 0, 180, 60, p.c1, { sh: 1, max: 900 });
      }],
      ['جرس التنبيهات', 'Notification bell', [['يرن', 'Ringing'], ['مع رقم', 'Badge'], ['فعّل', 'Turn on'], ['موجات', 'Waves'], ['خيارات', 'All / none']], { t: { t1: ['النص', ['فعّل التنبيهات', 'لا يفوتك جديد', 'فعّل الجرس', 'أول من يعرف', 'اختار الكل']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), r = Math.sin(T * 18) * .25 * (Math.floor(T / 1.2) % 2 ? 0 : 1);
        at(c, 0, -60, 0, q, () => {
          if (m === 2) { const on_ = k.lt > 1; box(c, -150, -70, 300, 140, on_ ? '#2EE6A6' : 'rgba(255,255,255,.25)', 70); disc(c, on_ ? 80 : -80, 0, 56, '#FFFFFF'); ico(c, 'bell', on_ ? 80 : -80, 0, 50, on_ ? '#2EE6A6' : '#777', 2.6); return; }
          if (m === 4) { ['الكل', 'مخصص', 'لا شي'].forEach((s, i) => { const y = (i - 1) * 110, sel = i === 0; box(c, -260, y - 44, 520, 88, sel ? p.c2 : 'rgba(0,0,0,.4)', 20); U.t(s, 60, y, 42, sel ? over(p.c2) : p.c1); ico(c, i === 2 ? 'bell' : 'bell', -190, y, 44, sel ? over(p.c2) : p.c1, 2.6); }); return; }
          at(c, 0, -80, r, null, () => { c.translate(0, 80); ico(c, 'bell', 0, 0, 220, p.c2, 2.2); });
          if (m === 1) { disc(c, 90, -90, 50, '#FF2E4D'); U.n('3', 90, -90, 56, '#FFFFFF'); }
          if (m === 3 || m === 0) for (let i = 0; i < 3; i++) { const f = (T * 1.2 + i / 3) % 1; [-1, 1].forEach(s => { c.strokeStyle = hexA(p.c2, 1 - f); c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 150 + f * 80, s > 0 ? -.5 : PI - .5, s > 0 ? .5 : PI + .5); if (m === 3) c.stroke(); }); } });
        if (m !== 4) U.t(p.t1, 0, 170, 60, p.c1, { sh: 1 }); else U.t(p.t1, 0, -280, 56, p.c1, { sh: 1 });
      }],
      ['اسحب لفوق', 'Swipe up', [['أسهم', 'Chevrons'], ['يد', 'Hand'], ['كبسولة', 'Pill'], ['رابط', 'Link sticker'], ['خط نابض', 'Pulse line']], { y: .8, t: { t1: ['النص', ['اسحب لفوق', 'شوف المزيد', 'التفاصيل', 'الرابط', 'كمّل']] } }, (c, p, k, m, T, U) => {
        const f = (T * 1.3) % 1;
        if (m === 0) for (let i = 0; i < 3; i++) { const a = Math.max(0, Math.sin((f - i * .2) * PI * 2)); c.globalAlpha = .3 + a * .7; c.strokeStyle = p.c1; c.lineWidth = 12; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-60, -60 - i * 50); c.lineTo(0, -110 - i * 50); c.lineTo(60, -60 - i * 50); c.stroke(); }
        else if (m === 1) { at(c, 0, 60 - sm(f) * 200, 0, null, () => { c.globalAlpha = Math.sin(f * PI); ico(c, 'hand', 0, 0, 140, '#FFFFFF', 2.4); }); }
        else if (m === 2) { pill(c, 0, -100, 160, 260, 'rgba(255,255,255,.2)'); disc(c, 0, 0 - sm(f) * 180, 56, p.c2); ico(c, 'arrow-up', 0, -sm(f) * 180, 56, over(p.c2), 3); }
        else if (m === 3) { const q = bk(k, 0, .45); at(c, 0, -100, -.04, q, () => { const w = wid(c, p.t1, p.font, 50) + 160; box(c, -w / 2, -60, w, 120, '#FFFFFF', 24); ico(c, 'link', w / 2 - 60, 0, 54, p.c2, 2.8); U.t(p.t1, -30, 0, 50, p.c2); }); }
        else { seg(c, 0, 0, 0, -260, hexA(p.c1, .3), 8); seg(c, 0, 0, 0, -260 * sm(f), p.c2, 8); disc(c, 0, -260 * sm(f), 18, p.c2); }
        c.globalAlpha = 1; if (m !== 3) U.t(p.t1, 0, 80, 54, p.c1, { sh: 1 });
      }],
      ['الجزء الثاني', 'Part two', [['بطاقة', 'Card'], ['رقم كبير', 'Big number'], ['شريط', 'Strip'], ['قريباً', 'Coming soon'], ['تابع', 'To be continued']], { t: { n: ['الرقم', 2], t1: ['النص', ['تابعونا', 'الجزء', 'الحلقة الجاية', 'قريباً', 'يتبع']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), n = Math.round(+p.n || 2), ar = String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
        at(c, 0, 0, 0, q, () => {
          if (m === 0) { drop(c, 30, .3); box(c, -300, -200, 600, 400, p.c2, 40); nod(c); U.t('الجزء', 0, -90, 60, over(p.c2)); U.t(ar, 0, 50, 180, over(p.c2)); }
          else if (m === 1) { U.t(ar, 0, -30, 420, p.c2, { sh: 1 }); U.t(p.t1, 0, 230, 64, p.c1); }
          else if (m === 2) { box(c, -540, -80, 1080, 160, p.c2, 0); U.t(`${p.t1} ${ar}`, 0, 0, 80, over(p.c2)); }
          else if (m === 3) { c.save(); c.font = G.H.F('Rubik', 46); c.textAlign = 'center'; c.letterSpacing = '20px'; c.fillStyle = p.c2; c.fillText('COMING SOON', 10, -110); c.restore(); U.t(p.t1, 0, 10, 120, p.c1, { sh: 1 }); seg(c, -260, 110, 260, 110, p.c2, 4); }
          else { at(c, 0, 0, -.06, null, () => { box(c, -380, -90, 760, 180, '#F2E3B8', 6); c.strokeStyle = '#3A2A12'; c.lineWidth = 6; rr(c, -360, -70, 720, 140, 4); c.stroke(); U.t(p.t1 + ' …', 0, 0, 80, '#3A2A12', { font: 'Aref Ruqaa' }); }); arrowHead(c, -440, 0, PI, 60, p.c2); } });
      }],
      ['الرابط بالبايو', 'Link in bio', [['سهم لفوق', 'Arrow up'], ['زر', 'Button'], ['بطاقة', 'Card'], ['ملصق', 'Sticker'], ['حلقة', 'Ring']], { t: { t1: ['النص', 'الرابط بالبايو'], t2: ['المعرف', '@hamad.trips'] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), bob = Math.sin(T * 4) * 14;
        at(c, 0, 0, m === 3 ? -.06 : 0, q, () => {
          if (m === 0) { at(c, 0, -170 + bob, 0, null, () => ico(c, 'arrow-up', 0, 0, 120, p.c2, 3.4)); U.t(p.t1, 0, 0, 74, p.c1, { sh: 1 }); U.t(p.t2, 0, 80, 40, p.c2, { dir: 'ltr', sh: 1 }); }
          else if (m === 1) { box(c, -330, -70, 660, 140, p.c2, 70); ico(c, 'link', 250, 0, 56, over(p.c2), 2.8); U.t(p.t1, -20, 0, 54, over(p.c2)); U.t(p.t2, 0, 130, 40, p.c1, { dir: 'ltr', sh: 1 }); }
          else if (m === 2) { glass(c, -360, -170, 720, 340, 40, .55); disc(c, 0, -80, 60, p.c2); ico(c, 'link', 0, -80, 60, over(p.c2), 2.8); U.t(p.t1, 0, 30, 60, p.c1); U.t(p.t2, 0, 110, 36, p.c2, { dir: 'ltr' }); }
          else if (m === 3) { box(c, -320, -90, 640, 180, '#FFFFFF', 30); ico(c, 'link', 240, 0, 60, p.c2, 2.8); U.t(p.t1, -30, 0, 56, '#111'); }
          else { ring(c, 0, -40, 160, p.c2, 10, -PI / 2 + T, -PI / 2 + T + PI * 1.5); ico(c, 'link', 0, -40, 120, p.c1, 2.6); U.t(p.t1, 0, 200, 60, p.c1, { sh: 1 }); } });
      }],
      ['مباشر', 'Live badge', [['LIVE أحمر', 'Red LIVE'], ['نقطة نابضة', 'Pulse dot'], ['مع مشاهدين', 'With viewers'], ['قريباً', 'Starting soon'], ['إطار', 'Frame']], { t: { t1: ['النص', ['مباشر', 'بث مباشر', 'مباشر', 'نبدأ بعد شوي', 'مباشر من البر']], n: ['الرقم', 1240] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .4), pu = (Math.sin(T * 5) + 1) / 2, R0 = '#FF2E4D';
        at(c, 0, 0, 0, q, () => {
          if (m === 0) { box(c, -170, -60, 340, 120, R0, 14); U.t('LIVE', 0, 0, 70, '#FFFFFF', { font: 'Rubik' }); }
          else if (m === 1) { disc(c, 160, 0, 26, R0); ring(c, 160, 0, 26 + pu * 30, hexA(R0, 1 - pu), 6); U.t(p.t1, -30, 0, 70, p.c1, { sh: 1 }); }
          else if (m === 2) { box(c, -300, -55, 200, 110, R0, 12); U.t('LIVE', -200, 0, 54, '#FFFFFF', { font: 'Rubik' }); box(c, -100, -55, 380, 110, 'rgba(0,0,0,.55)', 12); ico(c, 'eye', 220, 0, 50, '#FFFFFF', 2.6); U.n(Math.round((+p.n || 0) + T * 3).toLocaleString('en-US'), 50, 0, 50, '#FFFFFF'); }
          else if (m === 3) { U.t(p.t1, 0, -60, 70, p.c1, { sh: 1 }); for (let i = 0; i < 3; i++) disc(c, (i - 1) * 50, 60, 14, hexA(p.c2, (Math.sin(T * 5 - i) + 1) / 2)); }
          else { c.strokeStyle = R0; c.lineWidth = 8; rr(c, -440, -300, 880, 600, 30); c.stroke(); box(c, 260, -330, 180, 70, R0, 10); U.t('LIVE', 350, -295, 40, '#FFFFFF', { font: 'Rubik' }); disc(c, 290 - 10, -295, 0, R0); U.t(p.t1, 0, 230, 50, p.c1, { sh: 1 }); } });
      }],
      ['هاشتاق', 'Hashtag', [['كبسولة', 'Pill'], ['كبير', 'Big'], ['مجموعة', 'Cloud'], ['يكتب', 'Typing'], ['ملصق', 'Sticker']], { t: { t1: ['النص', ['#كشتة', '#بر_الكويت', '#كشتة|#بر|#تخييم|#شتاء|#اوفرود', '#رحلة_حايل', '#الخيران']] } }, (c, p, k, m, T, U) => {
        const L = String(p.t1).split('|');
        if (m === 2) { L.forEach((s, i) => { const q = bk(k, i * .12, .4), a = i * 2.4, r = i ? 150 + i * 30 : 0; at(c, Math.cos(a) * r, Math.sin(a) * r * .8, (rnd(i) - .5) * .3, q, () => { const w = wid(c, s, p.font, 50) + 60; box(c, -w / 2, -45, w, 90, i ? 'rgba(255,255,255,.9)' : p.c2, 45); U.t(s, 0, 0, 50, i ? '#111' : over(p.c2)); }); }); return; }
        const s = m === 3 ? U.type(L[0], (k.lt - .1) / 1) : L[0], q = bk(k, 0, .45), w = wid(c, L[0], p.font, m === 1 ? 140 : 70) + 80;
        at(c, 0, 0, m === 4 ? -.08 : 0, m === 3 ? 1 : q, () => { if (m === 0) box(c, -w / 2, -65, w, 130, p.c2, 65); if (m === 4) { box(c, -w / 2 - 12, -77, w + 24, 154, '#FFFFFF', 30); box(c, -w / 2, -65, w, 130, p.c2, 22); } U.t(s, 0, 0, m === 1 ? 140 : 70, m === 1 || m === 3 ? p.c1 : over(p.c2), { sh: m === 1 || m === 3 }); });
      }],
      ['معرف حساب', 'Handle tag', [['@ دائرة', 'At circle'], ['ملصق', 'Mention sticker'], ['شريط', 'Bar'], ['أيقونات', 'Platforms'], ['تحت', 'Lower']], { t: { t1: ['المعرف', '@hamad.trips'] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), w = wid(c, p.t1, 'Rubik', 56) + 160;
        at(c, 0, 0, 0, q, () => {
          if (m === 0) { disc(c, w / 2 - 50, 0, 60, p.c2); ico(c, 'at-sign', w / 2 - 50, 0, 60, over(p.c2), 2.8); U.t(p.t1, -40, 0, 56, p.c1, { dir: 'ltr', sh: 1 }); }
          else if (m === 1) { at(c, 0, 0, -.05, null, () => { box(c, -w / 2, -60, w, 120, '#FFFFFF', 24); c.fillStyle = lin(c, -w / 2, 0, w / 2, 0, '#A855F7', '#FF2E4D', '#FFC400'); c.save(); c.font = G.H.F('Rubik', 56); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.t1.toUpperCase(), 0, 4); c.restore(); }); }
          else if (m === 2) { box(c, -w / 2, -60, w, 120, 'rgba(0,0,0,.6)', 0); box(c, -w / 2, -60, 14, 120, p.c2, 0); U.t(p.t1, 10, 0, 52, p.c1, { dir: 'ltr' }); }
          else if (m === 3) { ['camera', 'video', 'music', 'tv'].forEach((ic, i) => { disc(c, (1.5 - i) * 120, -110, 46, p.c2); ico(c, ic, (1.5 - i) * 120, -110, 48, over(p.c2), 2.4); }); U.t(p.t1, 0, 30, 56, p.c1, { dir: 'ltr', sh: 1 }); }
          else { seg(c, -w / 2, 50, w / 2, 50, p.c2, 6); U.t(p.t1, 0, -10, 60, p.c1, { dir: 'ltr', sh: 1 }); } });
      }],
      ['كود خصم', 'Promo code', [['كوبون', 'Coupon'], ['تذكرة', 'Ticket'], ['انسخ', 'Copy'], ['مخفي يظهر', 'Scratch reveal'], ['نسبة', 'Percent']], { t: { t1: ['الكود', 'KASHTA10'], t2: ['النص', ['خصم ١٠٪', 'على كل العدة', 'استخدم الكود', 'اكشف الكود', '٢٠٪']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), w = 720, h = 280;
        at(c, 0, 0, m === 1 ? -.05 : 0, q, () => { drop(c, 30, .3);
          if (m === 4) { disc(c, 0, -60, 200, p.c2); nod(c); U.n(String(p.t2).replace(/[^\d٠-٩٪%]/g, '') || '%', 0, -60, 150, over(p.c2)); box(c, -260, 170, 520, 100, '#FFFFFF', 16); U.t(p.t1, 0, 220, 54, '#111', { font: 'Rubik', dir: 'ltr' }); return; }
          box(c, -w / 2, -h / 2, w, h, m === 1 ? '#F2E3B8' : '#FFFFFF', m === 1 ? 10 : 30); nod(c);
          if (m === 0 || m === 1) { [-1, 1].forEach(s => disc(c, s * w / 2, 0, 34, 'rgba(0,0,0,.0)')); c.save(); c.globalCompositeOperation = 'destination-out'; [-1, 1].forEach(s => disc(c, s * w / 2, 0, 34, '#000')); c.restore(); seg(c, 120, -h / 2 + 20, 120, h / 2 - 20, 'rgba(0,0,0,.3)', 4, [12, 10]); ico(c, m ? 'ticket' : 'percent', 230, 0, 100, p.c2, 2.4); U.t(p.t2, -100, -60, 44, '#333'); U.t(p.t1, -100, 40, 70, '#111', { font: 'Rubik', dir: 'ltr' }); }
          else if (m === 2) { U.t(p.t2, 0, -70, 44, '#333'); box(c, -300, -10, 600, 100, '#F2F2F7', 16); c.strokeStyle = p.c2; c.lineWidth = 4; c.setLineDash([12, 10]); rr(c, -300, -10, 600, 100, 16); c.stroke(); c.setLineDash([]); U.t(p.t1, 40, 40, 56, '#111', { font: 'Rubik', dir: 'ltr' }); const cp = k.lt > 1.2; box(c, -290, 5, 150, 70, cp ? '#2EE6A6' : p.c2, 14); U.t(cp ? 'تم' : 'نسخ', -215, 40, 34, '#111'); }
          else { U.t(p.t2, 0, -80, 48, '#333'); U.t(p.t1, 0, 40, 76, '#111', { font: 'Rubik', dir: 'ltr' }); const f = clamp((k.lt - .4) / 1.4, 0, 1); c.save(); c.beginPath(); c.rect(-300 + 600 * f, -30, 600 * (1 - f), 140); c.clip(); box(c, -300, -30, 600, 140, '#B8BCC2', 10); for (let i = 0; i < 40; i++) disc(c, -300 + rnd(i) * 600, -30 + rnd(i + 9) * 140, 3, '#9AA0A6'); c.restore(); if (f < 1) ico(c, 'gem', -300 + 600 * f, 40, 50, p.c2, 2.4); } });
      }],
      ['امسح الكود', 'Scan code', [['بطاقة', 'Card'], ['إطار مسح', 'Scan frame'], ['مع خط', 'Scan line'], ['ملون', 'Accent'], ['جانبي', 'Side']], { t: { t1: ['النص', ['امسح وتابعنا', 'صوّر الكود', 'امسح', 'افتح الكاميرا', 'للتفاصيل']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), S = 300, n = 21, cs = S / n, x0 = m === 4 ? 100 : -S / 2, y0 = m === 4 ? -S / 2 : -S / 2 - 60;
        const fp = (x, y) => { box(c, x, y, cs * 7, cs * 7, '#111', 6); box(c, x + cs, y + cs, cs * 5, cs * 5, '#FFFFFF', 4); box(c, x + cs * 2, y + cs * 2, cs * 3, cs * 3, '#111', 3); };
        at(c, 0, 0, 0, q, () => { box(c, x0 - 30, y0 - 30, S + 60, S + 60, m === 3 ? p.c2 : '#FFFFFF', 30); box(c, x0 - 10, y0 - 10, S + 20, S + 20, '#FFFFFF', 18);
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if ((i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9)) continue; if (rnd(i * 31 + j * 7) > .5) box(c, x0 + i * cs, y0 + j * cs, cs, cs, '#111', 0); }
          fp(x0, y0); fp(x0 + S - cs * 7, y0); fp(x0, y0 + S - cs * 7);
          if (m === 1 || m === 2) corners(c, x0 - 60, y0 - 60, x0 + S + 60, y0 + S + 60, 60, p.c2, 10);
          if (m === 2) { const f = (T * .7) % 1; seg(c, x0 - 20, y0 + S * f, x0 + S + 20, y0 + S * f, p.c2, 6); }
          U.t(p.t1, m === 4 ? -170 : 0, m === 4 ? 0 : y0 + S + 110, 54, p.c1, { sh: 1, max: m === 4 ? 360 : 800 }); if (m === 4) ico(c, 'arrow-right', 20, 0, 70, p.c2, 3); });
      }],
      ['منشن صديق', 'Tag a friend', [['أيقونات', 'Avatars'], ['@ كبير', 'Big @'], ['فقاعة', 'Bubble'], ['قلوب', 'Hearts'], ['قائمة', 'List']], { t: { t1: ['النص', ['منشن اللي يكشت معك', 'منشن ربعك', 'منشن خويك', 'منشن اللي تحبه', 'منشن ٣ أشخاص']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45);
        at(c, 0, -80, 0, q, () => {
          if (m === 0 || m === 3) { [-1, 0, 1].forEach((s, i) => { const qq = bk(k, .1 + i * .12, .4); at(c, s * 150, Math.abs(s) * 20, 0, qq, () => { disc(c, 0, 0, 90, ['#22D3EE', p.c2, '#FF4FA3'][i]); ring(c, 0, 0, 90, '#FFFFFF', 8); ico(c, 'user', 0, 0, 90, '#FFFFFF', 2.4); }); }); if (m === 3) for (let i = 0; i < 6; i++) { const f = (T * .5 + i / 6) % 1; c.globalAlpha = 1 - f; ico(c, 'heart', (rnd(i) - .5) * 400, -100 - f * 260, 50, '#FF2E4D', 3); } c.globalAlpha = 1; }
          else if (m === 1) { U.t('@', 0, 0, 340, p.c2, { font: 'Rubik', sh: 1 }); }
          else if (m === 2) { box(c, -380, -110, 760, 220, '#FFFFFF', 50); U.t('@...', 0, 0, 90, lumi(p.c2) > .7 ? '#111' : p.c2, { font: 'Rubik', dir: 'ltr' }); }
          else { ['@', '@', '@'].forEach((s, i) => { const y = (i - 1) * 110; box(c, -300, y - 44, 600, 88, 'rgba(255,255,255,.9)', 20); disc(c, 230, y, 30, p.c2); U.t('@' + '_'.repeat(8), -20, y, 40, '#999', { font: 'Rubik', dir: 'ltr' }); }); } });
        U.t(p.t1, 0, 170, 60, p.c1, { sh: 1, max: 900 });
      }],
      ['قيّمنا', 'Rate us', [['نجوم تمتلي', 'Stars fill'], ['ضغطة', 'Tap'], ['بطاقة', 'Card'], ['وجوه', 'Faces'], ['رقم', 'Score']], { t: { t1: ['النص', ['قيّم الحلقة', 'كم تعطينا؟', 'رأيك يهمنا', 'شنو رأيك؟', 'قيّم المكان']] } }, (c, p, k, m, T, U) => {
        const f = clamp((k.lt - .3) / 1.4, 0, 1), sel = Math.ceil(f * 5);
        const star = (x, y, r, on_) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, R = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } c.closePath(); c.fillStyle = on_ ? '#FFC400' : 'rgba(255,255,255,.2)'; c.fill(); };
        if (m === 2) { box(c, -420, -220, 840, 400, '#FFFFFF', 40); U.t(p.t1, 0, -120, 56, '#111'); for (let i = 0; i < 5; i++) { c.save(); star((2 - i) * 140, 40, 55, i < sel); c.restore(); } return; }
        if (m === 3) { ['frown', 'meh', 'smile', 'smile', 'heart'].forEach((x, i) => { const on_ = i === sel - 1; at(c, (2 - i) * 170, 0, 0, on_ ? 1.3 : .9, () => { disc(c, 0, 0, 65, on_ ? '#FFC400' : 'rgba(255,255,255,.2)'); U.n(String(i + 1), 0, 0, 56, on_ ? '#111' : p.c1); }); }); U.t(p.t1, 0, -200, 60, p.c1, { sh: 1 }); return; }
        if (m === 4) { U.n((sel || 0) + '/5', 0, -30, 220, '#FFC400', { sh: 1 }); U.t(p.t1, 0, 140, 56, p.c1, { sh: 1 }); return; }
        for (let i = 0; i < 5; i++) { const on_ = i < sel, s = on_ && i === sel - 1 ? 1.2 : 1; c.save(); c.translate((2 - i) * 170, 0); c.scale(s, s); star(0, 0, 70, on_); c.restore(); }
        U.t(p.t1, 0, -180, 60, p.c1, { sh: 1 }); if (m === 1) cursorTap(c, (2 - Math.max(0, sel - 1)) * 170 + 30, 60, (k.lt * 2) % 1);
      }],
      ['انضم', 'Join channel', [['زر', 'Button'], ['بطاقة قناة', 'Channel card'], ['أعضاء', 'Members'], ['دعوة', 'Invite'], ['مجتمع', 'Community']], { t: { t1: ['الاسم', 'قناة الكشتة'], t2: ['النص', ['انضم للقروب', 'اكثر من ٥٠٠٠ عضو', 'انضم مجاناً', 'أنت مدعو', 'مجتمع البر']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), joined = k.lt > 1.4;
        at(c, 0, 0, 0, q, () => {
          if (m === 0) { box(c, -280, -70, 560, 140, joined ? '#2EE6A6' : p.c2, 70); ico(c, joined ? 'check' : 'user-plus', 190, 0, 60, '#111', 2.8); U.t(joined ? 'تم الانضمام' : p.t2, -30, 0, 50, '#111'); if (!joined) cursorTap(c, 60, 80, (k.lt - .5) / .9 + .2); }
          else if (m === 1 || m === 3) { drop(c, 30, .3); box(c, -380, -260, 760, 520, m === 3 ? '#16161A' : '#FFFFFF', 40); nod(c); const ink = m === 3 ? '#FFFFFF' : '#111'; disc(c, 0, -130, 80, p.c2); ico(c, m === 3 ? 'mail' : 'users', 0, -130, 80, over(p.c2), 2.4); U.t(m === 3 ? p.t2 : p.t1, 0, 10, 56, ink); U.t(m === 3 ? p.t1 : p.t2, 0, 80, 36, hexA(ink, .6)); box(c, -200, 140, 400, 90, joined ? '#2EE6A6' : p.c2, 24); U.t(joined ? 'تم' : 'انضم', 0, 185, 42, '#111'); }
          else if (m === 2) { for (let i = 0; i < 5; i++) { const qq = bk(k, i * .1, .35); at(c, (2 - i) * 80, -60, 0, qq, () => { disc(c, 0, 0, 60, ['#22D3EE', p.c2, '#FF4FA3', '#2EE6A6', '#FFC400'][i]); ring(c, 0, 0, 60, '#111', 6); ico(c, 'user', 0, 0, 56, '#FFFFFF', 2.4); }); } U.t(p.t2, 0, 80, 56, p.c1, { sh: 1 }); U.t(p.t1, 0, 150, 40, p.c2, { sh: 1 }); }
          else { ring(c, 0, -60, 150, p.c2, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + T * .4; disc(c, Math.cos(a) * 150, -60 + Math.sin(a) * 150, 30, i % 2 ? p.c2 : p.c1); } ico(c, 'users', 0, -60, 110, p.c1, 2.4); U.t(p.t2, 0, 160, 56, p.c1, { sh: 1 }); } });
      }],
      ['كمّل للنهاية', 'Watch till the end', [['شريط تقدم', 'Progress'], ['مفاجأة', 'Surprise'], ['عين', 'Eye'], ['ساعة', 'Clock'], ['أسهم', 'Arrows']], { t: { t1: ['النص', ['كمّل للنهاية', 'المفاجأة بالأخير', 'لا تطوف النهاية', 'آخر ثانية تفرق', 'الأحلى جاي']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), f = clamp(k.lt / (k.d - .3), 0, 1);
        at(c, 0, -60, 0, q, () => {
          if (m === 0) { box(c, -400, -20, 800, 40, 'rgba(255,255,255,.25)', 20); box(c, 400 - 800 * f, -20, 800 * f, 40, p.c2, 20); disc(c, 400 - 800 * f, 0, 34, '#FFFFFF'); ico(c, 'flag', -400, -70, 60, p.c2, 2.6); }
          else if (m === 1) { at(c, 0, 0, Math.sin(T * 8) * .08, 1 + Math.sin(T * 4) * .05, () => { box(c, -130, -60, 260, 190, p.c2, 16); box(c, -150, -110, 300, 70, mix(p.c2, '#000', .2), 14); box(c, -20, -110, 40, 240, p.c3 === '#111111' ? '#FFFFFF' : p.c3, 0); ico(c, 'gift', 0, 30, 0, '#fff', 1); }); }
          else if (m === 2) { const bl = Math.abs(Math.sin(T * 1.5)) > .1 ? 1 : .1; c.save(); c.scale(1, bl); c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(0, 0, 200, 100, 0, 0, TAU); c.fill(); disc(c, Math.sin(T) * 40, 0, 70, p.c2); disc(c, Math.sin(T) * 40, 0, 32, '#111'); c.restore(); }
          else if (m === 3) { ring(c, 0, 0, 140, 'rgba(255,255,255,.25)', 20); ring(c, 0, 0, 140, p.c2, 20, -PI / 2, -PI / 2 + TAU * f); U.n(Math.round(f * 100) + '%', 0, 0, 70, p.c1); }
          else { for (let i = 0; i < 3; i++) { const a = Math.max(0, Math.sin((T * 1.3 - i * .2) * PI * 2)); c.globalAlpha = .3 + a * .7; c.strokeStyle = p.c2; c.lineWidth = 16; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-90, -90 + i * 70); c.lineTo(0, -20 + i * 70); c.lineTo(90, -90 + i * 70); c.stroke(); } c.globalAlpha = 1; } });
        U.t(p.t1, 0, 170, 66, p.c1, { sh: 1, max: 900 });
      }],
      ['شكراً للمشاهدة', 'Thanks for watching', [['بسيط', 'Simple'], ['مع أزرار', 'With buttons'], ['شاشة نهاية', 'End screen'], ['قلب', 'Heart'], ['توقيع', 'Signature']], { full: 1, t: { t1: ['النص', 'شكراً للمشاهدة'], t2: ['السطر الثاني', 'نشوفكم بالحلقة الجاية'] } }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, q = ease(k, 0, .6), q2 = ease(k, .5, .6);
        c.globalAlpha = q;
        if (m === 2) { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(0, 0, W, H); [[W / 2 - 220, 900], [W / 2 + 220, 900]].forEach(([x, y], i) => { box(c, x - 190, y - 110, 380, 220, 'rgba(255,255,255,.12)', 20); c.strokeStyle = p.c2; c.lineWidth = 4; rr(c, x - 190, y - 110, 380, 220, 20); c.stroke(); ico(c, 'play', x, y, 70, p.c1, 2.6); U.t(i ? 'الحلقة الجاية' : 'شاهد أيضاً', x, y + 150, 36, p.c1); }); }
        U.t(p.t1, W / 2, m === 2 ? 600 : H / 2 - 40, m === 4 ? 120 : 100, m === 2 ? '#FFFFFF' : p.c1, { sh: 1, font: m === 4 ? 'Aref Ruqaa' : p.font });
        c.globalAlpha = q2; U.t(p.t2, W / 2, m === 2 ? 690 : H / 2 + 70, 50, p.c2, { sh: 1 });
        if (m === 1) { [['subscribe', 'اشترك', p.c2], ['bell', 'فعّل', '#FFFFFF']].forEach(([_, s, col], i) => { const x = W / 2 + (i ? -170 : 170); box(c, x - 150, H / 2 + 160, 300, 100, col, 50); U.t(s, x, H / 2 + 210, 44, over(col)); }); }
        if (m === 3) { const s = 1 + Math.sin(T * 5) * .06; at(c, W / 2, H / 2 - 240, 0, s * q2, () => { c.fillStyle = '#FF2E4D'; c.beginPath(); c.moveTo(0, 70); c.bezierCurveTo(-140, -20, -60, -120, 0, -40); c.bezierCurveTo(60, -120, 140, -20, 0, 70); c.fill(); }); }
        if (m === 4) { c.strokeStyle = p.c2; c.lineWidth = 5; c.beginPath(); for (let u = 0; u <= q2; u += .01) c.lineTo(W / 2 - 250 + u * 500, H / 2 + 150 + Math.sin(u * 14) * 18 * (1 - u)); c.stroke(); }
        c.globalAlpha = 1;
      }]
    ];
    fam(CT, 'Engagement & CTA', 'ct10_', CTE, { pal: CPAL, font: 'Changa', y: .5 });

    // ================================================================ موشن قرافيكس
    const MG = 'موشن قرافيكس', MPAL = [['#E99320', '#1FA3A8', '#FFFFFF'], ['#FF4FA3', '#22D3EE', '#FFE14D'], ['#F2C14E', '#D6452B', '#2E8C93'], ['#B9F227', '#5EE6FF', '#FFFFFF'], ['#FFFFFF', '#E99320', '#111111']];
    const MGE = [
      ['انفجار أشكال', 'Shape burst', [['دوائر', 'Circles'], ['مربعات', 'Squares'], ['مثلثات', 'Triangles'], ['خطوط', 'Lines'], ['مختلط', 'Mixed']], { anim: 'none', dur: 3 }, (c, p, k, m, T, U) => {
        const f = clamp(k.lt / 1.4, 0, 1), e = E.out(f), cols = [p.c1, p.c2, p.c3];
        ring(c, 0, 0, 40 + e * 300, hexA(p.c1, 1 - f), 14 * (1 - f) + 1);
        for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + rnd(i) * .3, d = e * (220 + rnd(i + 3) * 200), s = (1 - f) * (30 + rnd(i) * 30), mm = m === 4 ? i % 4 : m, col = cols[i % 3]; if (s < .5) continue;
          at(c, Math.cos(a) * d, Math.sin(a) * d, a + f * 4, null, () => { if (mm === 0) disc(c, 0, 0, s, col); else if (mm === 1) box(c, -s, -s, 2 * s, 2 * s, col, 4); else if (mm === 2) { c.fillStyle = col; poly(c, 3, s * 1.3, 0); c.fill(); } else seg(c, -s * 1.5, 0, s * 1.5, 0, col, 10); }); }
      }],
      ['حلقات تدور', 'Spinning rings', [['متداخلة', 'Nested'], ['متقطعة', 'Dashed'], ['أقواس', 'Arcs'], ['مدارات', 'Orbits'], ['جيروسكوب', 'Gyro']], { anim: 'pop' }, (c, p, k, m, T, U) => {
        const cols = [p.c1, p.c2, p.c3];
        for (let i = 0; i < 4; i++) { const r = 80 + i * 60, a = T * (i % 2 ? -1 : 1) * (.6 + i * .25), col = cols[i % 3];
          if (m === 0) ring(c, 0, 0, r, col, 14, a, a + PI * 1.4);
          else if (m === 1) { c.save(); c.rotate(a); c.strokeStyle = col; c.lineWidth = 12; c.setLineDash([20 + i * 8, 18]); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.restore(); c.setLineDash([]); }
          else if (m === 2) for (let j = 0; j < 3; j++) ring(c, 0, 0, r, col, 18, a + j * TAU / 3, a + j * TAU / 3 + .8);
          else if (m === 3) { ring(c, 0, 0, r, hexA(col, .35), 3); disc(c, Math.cos(a) * r, Math.sin(a) * r, 18, col); }
          else { c.save(); c.rotate(i * PI / 4); c.scale(1, Math.cos(T * (1 + i * .3))); ring(c, 0, 0, 230, col, 8); c.restore(); } }
        if (m === 3 || m === 4) disc(c, 0, 0, 40, p.c1);
      }],
      ['بقعة سائلة', 'Liquid blob', [['ناعمة', 'Smooth'], ['متعددة', 'Multi'], ['تدرج', 'Gradient'], ['إطار', 'Outline'], ['فقاعات', 'Bubbles']], { anim: 'pop' }, (c, p, k, m, T, U) => {
        const blob = (r, ph, n) => { c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, rr0 = r * (1 + .12 * Math.sin(a * 3 + T * 1.6 + ph) + .08 * Math.sin(a * 5 - T * 2.1 + ph * 2)); c.lineTo(Math.cos(a) * rr0, Math.sin(a) * rr0); } c.closePath(); };
        if (m === 1) [[p.c1, 260, 0, -60, -40], [p.c2, 200, 2, 90, 60], [p.c3, 120, 4, -40, 120]].forEach(([col, r, ph, x, y]) => { c.save(); c.translate(x + Math.sin(T + ph) * 30, y); blob(r, ph); c.fillStyle = hexA(col, .85); c.fill(); c.restore(); });
        else if (m === 4) { blob(240, 0); c.fillStyle = p.c1; c.fill(); for (let i = 0; i < 8; i++) { const f = (T * .4 + i / 8) % 1, a = rnd(i) * TAU; disc(c, Math.cos(a) * (250 + f * 150), Math.sin(a) * (250 + f * 150), 30 * (1 - f), p.c2); } }
        else { blob(270, 0); if (m === 3) { c.strokeStyle = p.c1; c.lineWidth = 12; c.stroke(); c.save(); c.scale(.8, .8); blob(270, 1.5); c.strokeStyle = p.c2; c.stroke(); c.restore(); } else { c.fillStyle = m === 2 ? lin(c, -270, -270, 270, 270, p.c1, p.c2, p.c3) : p.c1; c.fill(); } }
      }],
      ['خطوط سرعة', 'Speed lines', [['أفقية', 'Horizontal'], ['شعاعية', 'Radial'], ['مايلة', 'Diagonal'], ['أنمي', 'Anime'], ['ملونة', 'Colour']], { full: 1 }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, cols = [p.c1, p.c2, p.c3];
        if (m === 1 || m === 3) { for (let i = 0; i < 60; i++) { const a = rnd(i) * TAU, f = (T * 1.5 + rnd(i + 9)) % 1, r0 = (m === 3 ? 500 : 300) + f * 900, L = 120 + rnd(i) * 200; c.globalAlpha = m === 3 ? .8 : 1 - f; c.strokeStyle = m === 3 ? '#FFFFFF' : cols[i % 3]; c.lineWidth = m === 3 ? 3 + rnd(i) * 10 : 6; c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * r0, H / 2 + Math.sin(a) * r0); c.lineTo(W / 2 + Math.cos(a) * (r0 + L), H / 2 + Math.sin(a) * (r0 + L)); c.stroke(); } c.globalAlpha = 1; return; }
        c.save(); if (m === 2) { c.translate(W / 2, H / 2); c.rotate(-.5); c.translate(-W, -H / 2 - 400); }
        for (let i = 0; i < 40; i++) { const y = rnd(i) * (m === 2 ? H + 800 : H), L = 200 + rnd(i + 1) * 500, sp = 1500 + rnd(i + 2) * 1500, x = ((T * sp + rnd(i + 3) * 3000) % (W * (m === 2 ? 2 : 1) + L * 2)) - L; c.strokeStyle = m === 4 ? cols[i % 3] : hexA(p.c1, .3 + rnd(i) * .6); c.lineWidth = 3 + rnd(i + 4) * 8; c.lineCap = 'round'; seg(c, x, y, x + L, y, c.strokeStyle, c.lineWidth); }
        c.restore();
      }],
      ['قصاصات', 'Confetti', [['تنزل', 'Falling'], ['انفجار', 'Pop'], ['شرائط', 'Streamers'], ['نجوم', 'Stars'], ['دوائر', 'Dots']], { full: 1 }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, cols = [p.c1, p.c2, p.c3, '#FF4FA3', '#22D3EE'];
        for (let i = 0; i < 90; i++) { const col = cols[i % 5]; let x, y, a = T * (2 + rnd(i) * 4) + i;
          if (m === 1) { const t = clamp(k.lt / 2.2, 0, 1), ang = -PI / 2 + (rnd(i) - .5) * 2.2, v = 1400 + rnd(i + 1) * 1400; x = W / 2 + Math.cos(ang) * v * t; y = H * .7 + Math.sin(ang) * v * t + 1600 * t * t; }
          else { x = rnd(i) * W + Math.sin(T * 2 + i) * 40; y = ((T * (200 + rnd(i + 2) * 300) + rnd(i + 5) * H) % (H + 100)) - 50; }
          at(c, x, y, a, null, () => { if (m === 2) { c.strokeStyle = col; c.lineWidth = 8; c.beginPath(); for (let u = 0; u < 6; u++) c.lineTo(Math.sin(u + T * 5) * 14, u * 12); c.stroke(); } else if (m === 3) { c.fillStyle = col; c.beginPath(); for (let j = 0; j < 10; j++) { const b = j * PI / 5, r = j % 2 ? 8 : 18; c.lineTo(Math.cos(b) * r, Math.sin(b) * r); } c.fill(); } else if (m === 4) disc(c, 0, 0, 10 + rnd(i) * 8, col); else { c.scale(1, Math.cos(T * 6 + i)); box(c, -12, -7, 24, 14, col, 2); } }); }
      }],
      ['شبكة تنبثق', 'Grid pop', [['نقاط', 'Dots'], ['مربعات', 'Squares'], ['موجة', 'Wave'], ['ممر', 'Diagonal'], ['عشوائي', 'Random']], { anim: 'none' }, (c, p, k, m, T, U) => {
        const n = 7, g = 90;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i - 3) * g, y = (j - 3) * g, d = m === 3 ? (i + j) / 12 : m === 4 ? rnd(i * 7 + j) : Math.hypot(i - 3, j - 3) / 4.3, s = m === 2 ? (Math.sin(T * 3 - d * 6) + 1) / 2 : clamp(E.back(clamp((k.lt - d * .9) / .4, 0, 1)), 0, 1.2), col = [p.c1, p.c2, p.c3][(i + j) % 3];
          if (m === 1) box(c, x - 34 * s, y - 34 * s, 68 * s, 68 * s, col, 8); else disc(c, x, y, 30 * s, col); }
      }],
      ['خطوط موج', 'Wave lines', [['موجات', 'Waves'], ['متوازية', 'Parallel'], ['نبض', 'Pulse'], ['صوت', 'Audio'], ['دوائر', 'Circular']], { anim: 'fade' }, (c, p, k, m, T, U) => {
        const cols = [p.c1, p.c2, p.c3];
        if (m === 3) { for (let i = 0; i < 32; i++) { const h = 30 + Math.abs(Math.sin(T * 6 + i * .7) * Math.sin(i * .3 + T)) * 260; box(c, (i - 15.5) * 28 - 9, -h / 2, 18, h, cols[i % 3], 9); } return; }
        if (m === 4) { for (let j = 0; j < 4; j++) { c.strokeStyle = cols[j % 3]; c.lineWidth = 8; c.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, r = 120 + j * 50 + Math.sin(a * 8 + T * 3 + j) * 18; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); } return; }
        for (let j = 0; j < (m === 1 ? 7 : 3); j++) { c.strokeStyle = cols[j % 3]; c.lineWidth = m === 1 ? 6 : 12; c.lineCap = 'round'; c.beginPath(); for (let x = -450; x <= 450; x += 8) { const env = m === 2 ? Math.exp(-Math.pow(((x / 450) - Math.sin(T) * .6) * 3, 2)) : 1, y = (m === 1 ? (j - 3) * 50 : 0) + Math.sin(x * .015 + T * 3 + j * 1.2) * (m === 2 ? 160 : 70) * env; c.lineTo(x, y); } c.stroke(); }
      }],
      ['نقاط بمدار', 'Orbit dots', [['ذرة', 'Atom'], ['حلقة', 'Ring'], ['لولب', 'Helix'], ['سرب', 'Swarm'], ['ساعة', 'Clockwork']], { anim: 'pop' }, (c, p, k, m, T, U) => {
        const cols = [p.c1, p.c2, p.c3];
        if (m === 0) { for (let j = 0; j < 3; j++) { c.save(); c.rotate(j * PI / 3); c.strokeStyle = hexA(cols[j], .5); c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 260, 90, 0, 0, TAU); c.stroke(); const a = T * 2 + j * 2; disc(c, Math.cos(a) * 260, Math.sin(a) * 90, 22, cols[j]); c.restore(); } disc(c, 0, 0, 50, p.c1); }
        else if (m === 1) for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + T, s = 10 + (Math.sin(T * 3 + i) + 1) * 10; disc(c, Math.cos(a) * 230, Math.sin(a) * 230, s, cols[i % 3]); }
        else if (m === 2) for (let i = 0; i < 30; i++) { const y = (i - 15) * 22, a = T * 2 + i * .35; [0, PI].forEach((o, j) => { const z = Math.sin(a + o); disc(c, Math.cos(a + o) * 180, y, 10 + z * 6, hexA(cols[j], .6 + z * .4)); }); }
        else if (m === 3) for (let i = 0; i < 50; i++) { const a = T * (.5 + rnd(i)) + rnd(i + 1) * TAU, r = 80 + rnd(i + 2) * 220; disc(c, Math.cos(a) * r, Math.sin(a * 1.3) * r * .7, 6 + rnd(i) * 8, cols[i % 3]); }
        else { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; disc(c, Math.cos(a) * 240, Math.sin(a) * 240, 12, p.c3); } seg(c, 0, 0, Math.cos(T * 2) * 200, Math.sin(T * 2) * 200, p.c1, 12); seg(c, 0, 0, Math.cos(T * .3) * 140, Math.sin(T * .3) * 140, p.c2, 16); disc(c, 0, 0, 24, p.c1); }
      }],
      ['لولب', 'Spiral', [['خط', 'Line'], ['نقاط', 'Dots'], ['مربعات', 'Squares'], ['نفق', 'Vortex'], ['زهرة', 'Phyllotaxis']], { anim: 'pop' }, (c, p, k, m, T, U) => {
        const cols = [p.c1, p.c2, p.c3], g = grow(k, 0, 1.5);
        if (m === 0) { c.strokeStyle = p.c1; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); for (let u = 0; u < g * 6 * PI; u += .05) { const r = u * 16; c.lineTo(Math.cos(u + T) * r, Math.sin(u + T) * r); } c.stroke(); }
        else if (m === 4) for (let i = 0; i < 300 * g; i++) { const a = i * 2.39996 + T * .2, r = Math.sqrt(i) * 17; disc(c, Math.cos(a) * r, Math.sin(a) * r, 7, cols[i % 3]); }
        else if (m === 3) for (let i = 0; i < 14; i++) { const r = 20 + i * 22, a = T * 1.5 + i * .3; c.save(); c.rotate(a); c.strokeStyle = cols[i % 3]; c.lineWidth = 6; c.strokeRect(-r, -r, 2 * r, 2 * r); c.restore(); }
        else for (let i = 0; i < 80 * g; i++) { const u = i * .25, r = u * 12, a = u + T; at(c, Math.cos(a) * r, Math.sin(a) * r, a, null, () => { if (m === 1) disc(c, 0, 0, 4 + i * .15, cols[i % 3]); else box(c, -4 - i * .1, -4 - i * .1, 8 + i * .2, 8 + i * .2, cols[i % 3], 2); }); }
      }],
      ['جسيمات', 'Particles', [['دوامة', 'Vortex'], ['صاعدة', 'Rising'], ['نجوم', 'Starfield'], ['شرار', 'Sparks'], ['غبار', 'Dust']], { full: 1 }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, cols = [p.c1, p.c2, p.c3];
        for (let i = 0; i < 120; i++) { let x, y, s = 3 + rnd(i) * 6, col = cols[i % 3], al = 1;
          if (m === 0) { const a = T * (1 + rnd(i)) + rnd(i + 1) * TAU, r = 50 + ((rnd(i + 2) * 600 + T * 40) % 600); x = W / 2 + Math.cos(a) * r; y = H / 2 + Math.sin(a) * r; }
          else if (m === 1) { x = rnd(i) * W + Math.sin(T + i) * 30; y = H - ((T * (60 + rnd(i) * 140) + rnd(i + 3) * H) % H); al = y / H; }
          else if (m === 2) { const z = ((rnd(i) - T * .3) % 1 + 1) % 1, a = rnd(i + 4) * TAU, r = (1 - z) * 1100; x = W / 2 + Math.cos(a) * r; y = H / 2 + Math.sin(a) * r; s = (1 - z) * 8; col = '#FFFFFF'; }
          else if (m === 3) { const f = (T * 1.2 + rnd(i)) % 1, a = -PI / 2 + (rnd(i + 5) - .5) * 1.6; x = W / 2 + Math.cos(a) * f * 700; y = H * .75 + Math.sin(a) * f * 900 + f * f * 500; al = 1 - f; col = ['#FFC400', '#FF6B2C', '#FFFFFF'][i % 3]; s = 4; }
          else { x = (rnd(i) * W + T * 20 * (rnd(i + 1) - .5) * 4 + W) % W; y = (rnd(i + 2) * H + T * 10) % H; al = .3 + .5 * Math.sin(T * 2 + i) ** 2; col = '#F6E9CF'; }
          c.globalAlpha = al; disc(c, x, y, s, col); }
        c.globalAlpha = 1;
      }],
      ['خربشة', 'Scribble', [['حلقة', 'Loop'], ['دائرة', 'Circle'], ['نجمة', 'Star doodle'], ['خط تحت', 'Underline'], ['أسهم', 'Arrows']], { anim: 'none' }, (c, p, k, m, T, U) => {
        const g = grow(k, 0, 1.2), P = [];
        if (m === 0) for (let u = 0; u <= 1; u += .005) P.push([-380 + u * 760, Math.sin(u * PI * 8) * 80 + Math.cos(u * PI * 8) * 40, 0].map((v, i) => i === 0 ? v + Math.cos(u * PI * 8) * 60 : v));
        else if (m === 1) for (let u = 0; u <= 1.15; u += .005) { const a = u * TAU; P.push([Math.cos(a) * (240 + u * 20), Math.sin(a) * (200 + u * 30)]); }
        else if (m === 2) for (let i = 0; i <= 5; i++) { const a = -PI / 2 + i * PI * .8; P.push([Math.cos(a) * 240, Math.sin(a) * 240]); }
        else if (m === 3) for (let u = 0; u <= 1; u += .01) P.push([-360 + u * 720, Math.sin(u * 18) * 10 + (u > .9 ? -(u - .9) * 400 : 0)]);
        if (m === 4) { [-1, 1].forEach((s, j) => { const Q = []; for (let u = 0; u <= 1; u += .02) Q.push([s * (380 - u * 280), -200 + u * 200 + Math.sin(u * PI) * -100 * s]); const [x, y, a] = path(c, Q, g, j ? p.c2 : p.c1, 10); arrowHead(c, x, y, a, 34, j ? p.c2 : p.c1); }); return; }
        if (m === 2) { const pts = []; for (let i = 0; i < P.length - 1; i++) for (let u = 0; u < 1; u += .05) pts.push([P[i][0] + (P[i + 1][0] - P[i][0]) * u + Math.sin(i * 9 + u * 8) * 4, P[i][1] + (P[i + 1][1] - P[i][1]) * u]); path(c, pts, g, p.c1, 12); return; }
        path(c, P, g, p.c1, 12);
      }],
      ['تحول شكل', 'Shape morph', [['دائرة مربع', 'Circle-square'], ['مضلعات', 'Polygons'], ['نجمة', 'Star'], ['قلب', 'Heart'], ['ألوان', 'Colour cycle']], { anim: 'pop' }, (c, p, k, m, T, U) => {
        const f = (Math.sin(T * 1.6) + 1) / 2, cols = [p.c1, p.c2, p.c3], ci = Math.floor(T / 2) % 3, col = m === 4 ? mix(cols[ci], cols[(ci + 1) % 3], (T / 2) % 1) : p.c1;
        c.save(); c.rotate(T * .5); c.fillStyle = col; c.beginPath();
        for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU; let r;
          if (m === 0 || m === 4) { const sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); r = 220 * (1 + (sq - 1) * f); }
          else if (m === 1) { const n = 3 + Math.floor(T) % 4, fr = T % 1, pr = n => Math.cos(PI / n) / Math.cos(((a % (TAU / n)) + TAU / n) % (TAU / n) - PI / n); r = 240 * (pr(n) * (1 - sm(fr)) + pr(n + 1) * sm(fr)); }
          else if (m === 2) r = 240 * (1 - f * .5 * (1 + Math.cos(a * 5)) / 2 * 1.2);
          else { const h = Math.pow(Math.abs(Math.sin(a / 2)), 1) ; r = 220 * (1 - f * .3 + f * .3 * h); }
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        c.closePath(); c.fill(); c.restore();
        if (m === 3) { c.globalAlpha = f; c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, 150); c.bezierCurveTo(-260, -40, -120, -240, 0, -90); c.bezierCurveTo(120, -240, 260, -40, 0, 150); c.fill(); c.globalAlpha = 1; }
      }],
      ['شرائط تنزلق', 'Sliding stripes', [['أفقية', 'Horizontal'], ['عمودية', 'Vertical'], ['مايلة', 'Diagonal'], ['متناوبة', 'Alternating'], ['مسح', 'Wipe']], { full: 1, dur: 2.5 }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, cols = [p.c1, p.c2, p.c3], n = 6, d = k.d;
        c.save(); if (m === 2) { c.translate(W / 2, H / 2); c.rotate(-.5); c.translate(-W, -H); }
        const SW = m === 2 ? W * 2 : W, SH = m === 2 ? H * 2 : H;
        for (let i = 0; i < n; i++) { const a = clamp((k.lt - i * .06) / .5, 0, 1), b = clamp((k.lt - (d - .8) - i * .06) / .5, 0, 1), on_ = E.inOut(a) - E.inOut(b), dir = m === 3 ? (i % 2 ? 1 : -1) : 1, col = cols[i % 3];
          if (m === 1) { const w = W / n; box(c, i * w, b > 0 ? SH * E.inOut(b) : 0, w + 1, SH * (b > 0 ? 1 : E.inOut(a)), col, 0); }
          else if (m === 4) { const h = SH / n; box(c, 0, i * h, SW * on_, h + 1, col, 0); }
          else { const h = SH / n, x = dir > 0 ? -SW + SW * E.inOut(a) + SW * E.inOut(b) : SW - SW * E.inOut(a) - SW * E.inOut(b); box(c, x, i * h, SW, h + 1, col, 0); } }
        c.restore();
      }],
      ['متعرج', 'Zigzag', [['خط', 'Line'], ['شرائط', 'Bands'], ['برق', 'Bolt'], ['منشار', 'Saw'], ['متحرك', 'Travelling']], { anim: 'fade' }, (c, p, k, m, T, U) => {
        const cols = [p.c1, p.c2, p.c3], g = grow(k, 0, 1);
        if (m === 2) { const fl = Math.sin(T * 12) > 0 ? 1 : .6; c.globalAlpha = fl; c.fillStyle = p.c1; c.beginPath(); c.moveTo(60, -300); c.lineTo(-120, 40); c.lineTo(10, 40); c.lineTo(-60, 300); c.lineTo(140, -60); c.lineTo(10, -60); c.lineTo(110, -300); c.closePath(); c.fill(); c.globalAlpha = 1; return; }
        for (let j = 0; j < (m === 1 ? 4 : 1); j++) { c.strokeStyle = cols[j % 3]; c.lineWidth = m === 3 ? 6 : 16; c.lineJoin = 'miter'; c.beginPath(); const N0 = 12, off = m === 4 ? (T * 80) % 75 : 0; for (let i = 0; i <= N0 * g; i++) { const x = -450 + i * 75 - off; c.lineTo(x, (m === 1 ? (j - 1.5) * 70 : 0) + (i % 2 ? -40 : 40) * (m === 3 && i % 2 ? 2 : 1)); } c.stroke(); }
      }],
      ['أشعة', 'Sunburst', [['أشعة', 'Rays'], ['لونين', 'Two-tone'], ['نجمة', 'Starburst'], ['ضوء', 'Light'], ['ريترو', 'Retro']], { anim: 'pop' }, (c, p, k, m, T, U) => {
        const n = m === 4 ? 16 : 24, R = 480, g = grow(k, 0, .8);
        c.save(); c.rotate(T * .3);
        for (let i = 0; i < n; i++) { const a = i / n * TAU, w = PI / n; c.fillStyle = m === 3 ? hexA(p.c1, .35) : m === 1 || m === 4 ? (i % 2 ? p.c1 : p.c2) : p.c1; if (m === 0 && i % 2) continue; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R * g * (m === 2 ? (i % 2 ? .7 : 1) : 1), a - w, a + w); c.fill(); }
        c.restore(); if (m === 3) { c.fillStyle = (() => { const r = c.createRadialGradient(0, 0, 0, 0, 0, 300); r.addColorStop(0, hexA('#FFFFFF', .9)); r.addColorStop(1, 'rgba(255,255,255,0)'); return r; })(); c.fillRect(-300, -300, 600, 600); }
        if (m === 4) disc(c, 0, 0, 120 * g, p.c3); if (m === 2) disc(c, 0, 0, 160 * g, p.c3);
      }],
      ['مصفوفة نقاط', 'Dot matrix', [['موجة', 'Wave'], ['دائرة تنتشر', 'Ripple'], ['ماسح', 'Scanner'], ['عشوائي', 'Twinkle'], ['تدرج', 'Gradient']], { full: 1 }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, g = 60;
        for (let x = g / 2; x < W; x += g) for (let y = g / 2; y < H; y += g) { let s;
          if (m === 0) s = (Math.sin(x * .01 + y * .006 - T * 3) + 1) / 2;
          else if (m === 1) s = (Math.sin(Math.hypot(x - W / 2, y - H / 2) * .02 - T * 4) + 1) / 2;
          else if (m === 2) s = Math.exp(-Math.pow((y - ((T * 500) % (H + 400) - 200)) / 120, 2));
          else if (m === 3) s = Math.pow((Math.sin(T * 2 + rnd(x * 3 + y) * 20) + 1) / 2, 3);
          else s = y / H * (Math.sin(x * .02 + T) * .3 + .7);
          disc(c, x, y, 3 + s * 18, s > .6 ? p.c1 : hexA(p.c2, .3 + s * .5)); }
      }],
      ['تموج نبضي', 'Pulse ripple', [['حلقات', 'Rings'], ['مربعات', 'Squares'], ['مملوءة', 'Filled'], ['رادار', 'Radar'], ['قلب نابض', 'Heartbeat']], { anim: 'fade' }, (c, p, k, m, T, U) => {
        const cols = [p.c1, p.c2, p.c3];
        if (m === 3) { for (let i = 1; i <= 4; i++) ring(c, 0, 0, i * 80, hexA(p.c1, .4), 3); const a = T * 2; c.fillStyle = lin(c, 0, 0, Math.cos(a) * 320, Math.sin(a) * 320, hexA(p.c2, .6), hexA(p.c2, 0)); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 320, a - .6, a); c.fill(); seg(c, 0, 0, Math.cos(a) * 320, Math.sin(a) * 320, p.c2, 4); for (let i = 0; i < 4; i++) { const b = rnd(i) * TAU, r = 80 + rnd(i + 1) * 220, age = ((a - b) % TAU + TAU) % TAU; disc(c, Math.cos(b) * r, Math.sin(b) * r, 12, hexA(p.c3, Math.max(0, 1 - age / 3))); } return; }
        if (m === 4) { const s = 1 + Math.max(0, Math.sin(T * 8)) * .15 * (Math.floor(T * 8 / TAU) % 2 ? 1 : .5); c.strokeStyle = p.c2; c.lineWidth = 8; c.beginPath(); for (let x = -450; x <= 450; x += 6) { const ph = ((x + T * 300) % 300 + 300) % 300, y = ph > 120 && ph < 180 ? (ph < 140 ? -(ph - 120) * 8 : ph < 160 ? -160 + (ph - 140) * 14 : 120 - (ph - 160) * 6) : 0; c.lineTo(x, y + 200); } c.stroke(); at(c, 0, -80, 0, s, () => { c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, 90); c.bezierCurveTo(-170, -20, -80, -150, 0, -50); c.bezierCurveTo(80, -150, 170, -20, 0, 90); c.fill(); }); return; }
        for (let i = 0; i < 5; i++) { const f = (T * .6 + i / 5) % 1, r = 40 + f * 360; c.globalAlpha = 1 - f; if (m === 1) { c.save(); c.rotate(PI / 4 + f); c.strokeStyle = cols[i % 3]; c.lineWidth = 10; c.strokeRect(-r * .8, -r * .8, r * 1.6, r * 1.6); c.restore(); } else if (m === 2) disc(c, 0, 0, r, hexA(cols[i % 3], .4)); else ring(c, 0, 0, r, cols[i % 3], 10); }
        c.globalAlpha = 1; disc(c, 0, 0, 40, p.c1);
      }],
      ['كور تنط', 'Bouncing balls', [['صف', 'Row'], ['متتالية', 'Cascade'], ['مرنة', 'Squash'], ['تحميل', 'Loader'], ['جاذبية', 'Gravity']], { anim: 'fade' }, (c, p, k, m, T, U) => {
        const cols = [p.c1, p.c2, p.c3];
        if (m === 3) { for (let i = 0; i < 3; i++) { const y = -Math.abs(Math.sin(T * 5 - i * .6)) * 80; disc(c, (i - 1) * 90, y, 30, cols[i]); } return; }
        if (m === 4) { for (let i = 0; i < 6; i++) { const t = (T + rnd(i) * 3) % 2.4, h0 = 400, ph = t / 2.4, b = Math.abs(Math.cos(ph * PI * 4)) * (1 - ph) * h0; disc(c, (i - 2.5) * 140, 200 - b, 34, cols[i % 3]); } seg(c, -450, 236, 450, 236, hexA(p.c1, .4), 4); return; }
        const n = m === 0 ? 5 : 4; for (let i = 0; i < n; i++) { const ph = T * 3 - (m === 1 ? i * .5 : 0), y = -Math.abs(Math.sin(ph)) * 300, sq = m === 2 ? Math.max(0, 1 - Math.abs(Math.sin(ph)) * 6) : 0, x = (i - (n - 1) / 2) * 180;
          c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, 170, 50 * (1 + y / 600), 12, 0, 0, TAU); c.fill();
          c.save(); c.translate(x, 120 + y); c.scale(1 + sq * .4, 1 - sq * .35); disc(c, 0, 0, 50, cols[i % 3]); c.restore(); }
      }],
      ['نفق أشكال', 'Shape tunnel', [['مربعات', 'Squares'], ['دوائر', 'Circles'], ['مثلثات', 'Triangles'], ['سداسي', 'Hexagons'], ['ملون', 'Rainbow']], { full: 1 }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, cols = [p.c1, p.c2, p.c3];
        for (let i = 14; i >= 0; i--) { const z = ((i + (T * 1.5) % 1) / 14), s = Math.pow(z, 2.2) * 1500, col = m === 4 ? `hsl(${(i * 30 + T * 120) % 360},90%,60%)` : cols[i % 3];
          c.save(); c.translate(W / 2 + Math.sin(T + z * 3) * 60, H / 2 + Math.cos(T * .8 + z * 3) * 80); c.rotate(z * 1.2 + T * .3); c.strokeStyle = col; c.lineWidth = 4 + z * 24; c.globalAlpha = clamp(z * 2, 0, 1);
          if (m === 1) { c.beginPath(); c.arc(0, 0, s, 0, TAU); c.stroke(); } else if (m === 2) { poly(c, 3, s, 0); c.stroke(); } else if (m === 3) { poly(c, 6, s, 0); c.stroke(); } else c.strokeRect(-s, -s, 2 * s, 2 * s);
          c.restore(); }
        c.globalAlpha = 1;
      }],
      ['إطار متحرك', 'Animated border', [['يمشي', 'Marching'], ['يرسم', 'Draws on'], ['زوايا', 'Corners'], ['متموج', 'Wavy'], ['نيون', 'Neon']], { full: 1 }, (c, p, k, m, T, U) => {
        const W = 1080, H = 1920, M = 50, per = 2 * (W - 2 * M + H - 2 * M);
        c.strokeStyle = p.c1; c.lineWidth = 14; c.lineJoin = 'round';
        if (m === 0) { c.setLineDash([60, 40]); c.lineDashOffset = -T * 200; c.strokeRect(M, M, W - 2 * M, H - 2 * M); c.setLineDash([]); }
        else if (m === 1) { const g = grow(k, 0, 1.6); c.setLineDash([per * g, per]); c.strokeRect(M, M, W - 2 * M, H - 2 * M); c.setLineDash([]); }
        else if (m === 2) { const L = 140 + Math.sin(T * 3) * 40; corners(c, M, M, W - M, H - M, L, p.c1, 14); corners(c, M + 30, M + 30, W - M - 30, H - M - 30, L * .6, p.c2, 6); }
        else if (m === 3) { c.beginPath(); const P = (x, y) => c.lineTo(x, y); for (let x = M; x <= W - M; x += 10) P(x, M + Math.sin(x * .03 + T * 4) * 12); for (let y = M; y <= H - M; y += 10) P(W - M + Math.sin(y * .03 + T * 4) * 12, y); for (let x = W - M; x >= M; x -= 10) P(x, H - M + Math.sin(x * .03 + T * 4) * 12); for (let y = H - M; y >= M; y -= 10) P(M + Math.sin(y * .03 + T * 4) * 12, y); c.closePath(); c.stroke(); }
        else { c.shadowColor = p.c1; c.shadowBlur = 40; c.globalAlpha = .7 + .3 * Math.sin(T * 6); rr(c, M, M, W - 2 * M, H - 2 * M, 40); c.stroke(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 4; c.stroke(); nod(c); c.globalAlpha = 1; }
      }]
    ];
    fam(MG, 'Motion Graphics', 'mg10_', MGE, { pal: MPAL, y: .5 });
  }
  if (typeof module === 'object' && module.exports) module.exports = add; else self.MontajiGFX.extend(add);
})();
