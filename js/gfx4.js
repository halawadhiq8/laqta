/* لقطة — قسم «سيارتي» (فوفو): موشن قرافيكس بصور سيارة المستخدم الحقيقية (FJ كروزر) مفرّغة.
   الصور في /fofo/ (side, front, top, shocks, ironman, warranty, lock_*). الأرقام الافتراضية تقريبية — المستخدم يعدّلها. */
(function () {
  function add(G) {
    const { clamp, E, hexA, F, rr, lines, T, rnd, star, check, cross, items } = G.H;
    const FONT = 'FONT', TAU = Math.PI * 2, CAT = 'سيارتي';
    G.IMG = G.IMG || {};
    const IM = { side: 'fofo/side.webp', front: 'fofo/front.webp', top: 'fofo/top.webp', shocks: 'fofo/shocks.webp', ironman: 'fofo/ironman.webp', warranty: 'fofo/warranty.webp',
      lockF: 'fofo/lock_front.webp', lockR: 'fofo/lock_rear.webp', lockC: 'fofo/lock_center.webp', lockC2: 'fofo/lock_center2.webp' };
    G.PRELOAD = (G.PRELOAD || []).concat(Object.values(IM));
    const img = k => { const i = G.IMG[IM[k] || k]; return i && i.width ? i : null; };
    const ltr = (c, s, x, y, font, size, color, align) => { c.save(); c.direction = 'ltr'; c.font = F(font, size); c.fillStyle = color; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore(); };
    const panel = (c, x, y, w, h, col, a, r) => { c.fillStyle = hexA(col, a == null ? 0.65 : a); rr(c, x, y, w, h, r == null ? 28 : r); c.fill(); };
    const emo = (c, s, x, y, size) => { c.save(); c.font = `${size}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore(); };
    const pair = s => { const i = String(s).search(/[:：|]/); return i < 0 ? [String(s).trim(), ''] : [String(s).slice(0, i).trim(), String(s).slice(i + 1).trim()]; };
    const VIEWS = { side: 'من الجنب', front: 'من قدام', top: 'من فوق' };
    const fmt = n => Math.round(n).toLocaleString('en-US');

    // ---------------------------------------------------------------- رسم صورة السيارة
    // يرسم الصورة بمركز (cx,cy) وعرض w (أو ارتفاع للصورة من فوق) ويرجّع دالة تحوّل نسب الصورة لإحداثيات
    // «كراجي»: كل سيارة لها صور (side / front / top) وأماكن كفراتها. fj هي سيارة المستخدم الأصلية
    const FJ = { side: IM.side, front: IM.front, top: IM.top, wf: .2215, wr: .7935, wy: .797, wrad: .0885 };
    G.CARS = G.CARS || {}; G.CARNOW = G.CARNOW || 'fj';
    const carOf = id => { const k = id || G.CARNOW; return k !== 'fj' && G.CARS[k] || FJ; };
    // يرجّع صورة السيارة المختارة للزاوية المطلوبة، وإذا ما فيها هالزاوية ياخذ أقرب وحدة موجودة
    function carPic(id, view) { const m = carOf(id); const v = m[view] ? view : m.side ? 'side' : m.front ? 'front' : 'top'; const i = G.IMG[m[v]]; return { im: i && i.width ? i : null, m, v }; }
    const isView = v => v === 'side' || v === 'front' || v === 'top';
    function car(c, view, cx, cy, size, o) {
      o = o || {}; const p = o.plain ? {} : (G.CUR || {}), mine = isView(view), id = o.car !== undefined ? o.car : p.car;
      const cp = mine ? carPic(id, view) : null, im = mine ? cp.im : img(view), m = cp ? cp.m : FJ, V = cp ? cp.v : view;
      const ar = im ? im.width / im.height : (view === 'top' ? .44 : view === 'front' ? 1 : 2.09);
      let w = size, h = size / ar; if (view === 'top' || view === 'shocks') { h = size; w = size * ar; }
      if (mine && m !== FJ) { const mh = view === 'side' ? size * .72 : size * 1.25, mw = view === 'top' ? size * .95 : size * 1.25; const f = Math.min(1, mh / h, mw / w); w *= f; h *= f; }
      const z = (p.carZ == null ? 100 : p.carZ) / 100; w *= z; h *= z; cx += p.carX || 0; cy += p.carY || 0; if (mine && p.carBob) cy += Math.sin((G.NOW || 0) * 34) * p.carBob * .12 + Math.sin((G.NOW || 0) * 7) * p.carBob * .2;
      const x = cx - w / 2, y = cy - h / 2, rot = (p.carR || 0) * Math.PI / 180, flip = !!p.carFlip !== !!o.flip, sh = p.carSh == null ? 45 : p.carSh;
      if (o.shadow !== false && view !== 'top' && sh > 0) { const g = c.createRadialGradient(cx, y + h, 0, cx, y + h, w * .55); g.addColorStop(0, `rgba(0,0,0,${sh / 100})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.scale(1, .12); c.fillStyle = g; c.fillRect(cx - w * .6, (y + h) / .12 - w * .55, w * 1.2, w * 1.1); c.restore(); }
      if (im) {
        c.save(); c.globalAlpha *= (o.alpha == null ? 1 : o.alpha) * (p.carOp == null ? 1 : p.carOp / 100); c.translate(cx, cy); if (rot) c.rotate(rot); if (flip) c.scale(-1, 1); if (m.flip) c.scale(-1, 1);
        const s = styled(im, p, o.tint); c.drawImage(s.im, -w / 2 - s.pad * w, -h / 2 - s.pad * w, w * (1 + s.pad * 2), h + s.pad * w * 2);
        // الكفرات تلف: دائرة الكفر نفسها من الصورة تندار حول مركزها
        const sp = (o.spin || 0) + (p.carSpin || 0) * (G.NOW || 0);
        if (sp && V === 'side' && m.wrad) [m.wf, m.wr].forEach(f => { const fx = m.flip ? 1 - f : f, wx = (fx - .5) * w, wy = (m.wy - .5) * h, R = m.wrad * w; c.save(); c.beginPath(); c.arc(wx, wy, R, 0, TAU); c.clip(); c.translate(wx, wy); c.rotate(m.flip ? sp : -sp); c.translate(-wx, -wy); c.drawImage(s.im, -w / 2 - s.pad * w, -h / 2 - s.pad * w, w * (1 + s.pad * 2), h + s.pad * w * 2); c.restore(); });
        c.restore();
      } else { c.strokeStyle = 'rgba(255,255,255,.5)'; c.setLineDash([12, 10]); c.lineWidth = 4; rr(c, x, y, w, h, 20); c.stroke(); c.setLineDash([]); }
      // النقاط مكتوبة على مقاس فوفو: نمطّها عشان توقع على كفرات السيارة الثانية
      const warp = fx => m === FJ || V !== 'side' || !m.wf ? fx : fx < .21 ? fx / .21 * m.wf : fx < .8 ? m.wf + (fx - .21) / .59 * (m.wr - m.wf) : m.wr + (fx - .8) / .2 * (1 - m.wr);
      const P = (fx, fy) => { let u = view === 'side' ? warp(fx) : fx; if (flip) u = 1 - u; const dx = (u - .5) * w, dy = (fy - .5) * h; return rot ? [cx + dx * Math.cos(rot) - dy * Math.sin(rot), cy + dx * Math.sin(rot) + dy * Math.cos(rot)] : [cx + dx, cy + dy]; };
      const inv = (X, Y) => { let dx = X - cx, dy = Y - cy; if (rot) [dx, dy] = [dx * Math.cos(rot) + dy * Math.sin(rot), -dx * Math.sin(rot) + dy * Math.cos(rot)]; let u = dx / w + .5; if (flip) u = 1 - u; if (view === 'side' && m !== FJ && V === 'side' && m.wf) u = u < m.wf ? u / m.wf * .21 : u < m.wr ? .21 + (u - m.wf) / (m.wr - m.wf) * .59 : .8 + (u - m.wr) / (1 - m.wr) * .2; return [clamp(u, 0, 1), clamp(dy / h + .5, 0, 1)]; };
      return { x, y, w, h, im, flip, P, inv };
    }
    const TC = new Map();
    const keep = (k, v) => { TC.set(k, v); if (TC.size > 60) TC.delete(TC.keys().next().value); return v; };
    const cnv = (w, h) => { const v = document.createElement('canvas'); v.width = w; v.height = h; return v; };
    function tinted(im, mode) { // blueprint / pop / silhouette
      const key = (im.src || im.__k) + mode; if (TC.has(key)) return TC.get(key); if (typeof document === 'undefined') return im;
      const cv = cnv(im.width, im.height), x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
      if (mode === 'blueprint' || mode === 'gray' || mode.slice(0, 4) === 'duo:') { // بالبكسل مباشرة، لأن سفاري ما يدعم فلاتر الكانفس
        const D = x.getImageData(0, 0, cv.width, cv.height), d = D.data, hx = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
        const [A, B] = mode === 'blueprint' ? [[8, 30, 66], [140, 205, 255]] : mode === 'gray' ? [[0, 0, 0], [255, 255, 255]] : mode.slice(4).split(',').map(hx), kc = mode === 'gray' ? 1.1 : 1.5;
        for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; let l = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; l = clamp((l - .4) * kc + .5, 0, 1); d[i] = A[0] + (B[0] - A[0]) * l; d[i + 1] = A[1] + (B[1] - A[1]) * l; d[i + 2] = A[2] + (B[2] - A[2]) * l; }
        x.putImageData(D, 0, 0); }
      else { x.globalCompositeOperation = 'source-in'; x.fillStyle = mode; x.fillRect(0, 0, cv.width, cv.height); }
      cv.__k = key; return keep(key, cv);
    }
    // ألوان السيارة + الإطار + التوهج: تنحسب مرة وتنحفظ، وترجع الهامش كنسبة من العرض
    function styled(im, p, tint) {
      const br = p.carBr || 0, co = p.carCo || 0, sa = p.carSa || 0, hu = p.carHu || 0, out = p.carOut || 0, gl = p.carGl || 0, col = br || co || sa || hu;
      if (!col && !out && !gl || typeof document === 'undefined') return { im: tint ? tinted(im, tint) : im, pad: 0 };
      const key = [im.src || im.__k, tint, br, co, sa, hu, out, p.carOutC, gl, p.carGlC].join('~'); if (TC.has(key)) return TC.get(key);
      const f = Math.min(1, 1200 / Math.max(im.width, im.height)), w = Math.round(im.width * f), h = Math.round(im.height * f), src = tint ? tinted(im, tint) : im; let b = cnv(w, h), x = b.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, w, h);
      if (col) { const D = x.getImageData(0, 0, w, h), d = D.data, a = hu * Math.PI / 180, C = Math.cos(a), Z = Math.sin(a), kc = 1 + co / 100, kb = 1 + br / 100, ks = 1 + sa / 100;
        const M = [.213 + C * .787 - Z * .213, .715 - C * .715 - Z * .715, .072 - C * .072 + Z * .928, .213 - C * .213 + Z * .143, .715 + C * .285 + Z * .14, .072 - C * .072 - Z * .283, .213 - C * .213 - Z * .787, .715 - C * .715 + Z * .715, .072 + C * .928 + Z * .072];
        for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; let r = d[i], g = d[i + 1], u = d[i + 2]; if (hu) { const R = r * M[0] + g * M[1] + u * M[2], Q = r * M[3] + g * M[4] + u * M[5]; u = r * M[6] + g * M[7] + u * M[8]; r = R; g = Q; } const l = r * .3 + g * .59 + u * .11; d[i] = ((l + (r - l) * ks) * kb - 128) * kc + 128; d[i + 1] = ((l + (g - l) * ks) * kb - 128) * kc + 128; d[i + 2] = ((l + (u - l) * ks) * kb - 128) * kc + 128; }
        x.putImageData(D, 0, 0); }
      const pad = Math.ceil(out + gl * 1.6) + 2, v = cnv(w + pad * 2, h + pad * 2), y = v.getContext('2d');
      const sil = c2 => { const s = cnv(w, h), q = s.getContext('2d'); q.drawImage(b, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = c2; q.fillRect(0, 0, w, h); return s; };
      if (gl) { y.save(); y.shadowColor = p.carGlC || '#E99320'; y.shadowBlur = gl; const s = sil(p.carGlC || '#E99320'); y.drawImage(s, pad, pad); y.drawImage(s, pad, pad); y.restore(); }
      if (out) { const s = sil(p.carOutC || '#FFFFFF'); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; y.drawImage(s, pad + Math.cos(a) * out, pad + Math.sin(a) * out); } }
      y.drawImage(b, pad, pad); return keep(key, { im: v, pad: pad / w });
    }
    // أماكن القطع على صور سيارة المستخدم (نسب من الصورة)
    const SPOTS = {
      side: { 'خيمة': [.6, .09], 'رف': [.82, .17], 'مصد': [.05, .47], 'شاكل': [.11, .73], 'كفر': [.21, .66], 'جنط': [.21, .81], 'دعسة': [.48, .78], 'احتياط': [.96, .4], 'مراية': [.41, .36], 'ضوء': [.11, .52], 'خلفي': [.94, .45], 'وقود': [.88, .46], 'تعليق': [.24, .6], 'مساعد': [.24, .6], 'باب': [.5, .5], 'كفر خلفي': [.8, .66] },
      front: { 'لايت': [.5, .1], 'خيمة': [.5, .03], 'شنط': [.16, .08], 'كشاف': [.37, .53], 'شيطان': [.63, .53], 'فانوس': [.24, .53], 'عمود': [.17, .31], 'مراية': [.07, .29], 'مصد': [.5, .42], 'ونش': [.5, .72], 'ironman': [.63, .67], 'شاكل': [.27, .85], 'ضباب': [.22, .64], 'كفر': [.1, .88], 'نهاري': [.11, .61] },
      top: { 'مصد': [.5, .03], 'كبوت': [.5, .14], 'كشاف': [.5, .27], 'خيمة': [.5, .36], 'شمسي': [.48, .65], 'مظلة': [.88, .55], 'شنطة': [.08, .45], 'احتياط': [.48, .96], 'مراية': [.97, .38], 'رف': [.5, .82] }
    };
    function spotFor(view, s, used) { const sp = SPOTS[view] || {}; const key = Object.keys(sp).sort((a, b) => b.length - a.length).find(k => s.toLowerCase().includes(k.toLowerCase()) && !used.has(k)); if (key) { used.add(key); return sp[key]; } return null; }
    function label(c, x0, y0, x1, y1, s, st, q, font, n, align) {
      if (q <= 0) return; const acc = st.accent, k1 = Math.min(1, q * 1.6);
      // نقطة نابضة
      c.fillStyle = acc; c.beginPath(); c.arc(x0, y0, 12, 0, TAU); c.fill(); c.strokeStyle = hexA(acc, .5 * (1 - (q * 3 % 1))); c.lineWidth = 4; c.beginPath(); c.arc(x0, y0, 12 + (q * 3 % 1) * 26, 0, TAU); c.stroke();
      const mx = x0 + (x1 - x0) * Math.min(1, k1 * 1.4), my = y0 + (y1 - y0) * Math.min(1, k1 * 1.4);
      c.strokeStyle = acc; c.lineWidth = st.style === 'neon' ? 3 : 4; if (st.style === 'neon') { c.shadowColor = acc; c.shadowBlur = 18; }
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + (x1 - x0) * Math.min(1, k1 * 1.4), y0 + (y1 - y0) * Math.min(1, k1 * 1.4)); c.stroke(); c.shadowBlur = 0;
      if (q < .55) return; const a = (q - .55) / .45; c.save(); c.globalAlpha *= a;
      const [t1, t2] = pair(s); c.font = F(font, 40); const w = Math.max(c.measureText(t1).width, t2 ? c.measureText(t2).width * .8 : 0) + (st.style === 'number' ? 100 : 44), h = t2 ? 104 : 66;
      const bx = clamp(align === 'center' ? x1 - w / 2 : align === 'out' ? (x1 < 0 ? x1 - w : x1) : (x1 < 0 ? x1 : x1 - w), -530, 530 - w), by = y1 - h / 2, tx = bx + w - 22;
      if (st.style === 'glass') { c.fillStyle = 'rgba(255,255,255,.16)'; rr(c, bx, by, w, h, 18); c.fill(); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.stroke(); }
      else if (st.style === 'line') { c.fillStyle = acc; c.fillRect(bx, by + h, w, 4); }
      else if (st.style === 'neon') { c.strokeStyle = acc; c.lineWidth = 3; c.shadowColor = acc; c.shadowBlur = 16; rr(c, bx, by, w, h, 14); c.stroke(); c.shadowBlur = 0; c.fillStyle = 'rgba(0,0,0,.55)'; rr(c, bx, by, w, h, 14); c.fill(); }
      else { c.fillStyle = st.style === 'pill' ? acc : 'rgba(0,0,0,.78)'; rr(c, bx, by, w, h, st.style === 'pill' ? h / 2 : 16); c.fill(); }
      const fg = st.style === 'pill' ? '#111' : '#fff';
      if (st.style === 'number') { c.fillStyle = acc; c.beginPath(); c.arc(bx + w - 36, by + h / 2, 24, 0, TAU); c.fill(); ltr(c, String(n), bx + w - 36, by + h / 2 + 2, 'Rubik', 30, '#111'); }
      const tx2 = st.style === 'number' ? tx - 50 : tx;
      T(c, t1, tx2, by + (t2 ? 34 : h / 2 + 2), { font, size: 40, color: fg, align: 'right', shadow: st.style === 'line' });
      if (t2) T(c, t2, tx2, by + 76, { font, size: 32, color: st.style === 'pill' ? '#333' : acc, align: 'right', shadow: st.style === 'line' }); c.restore();
    }
    function layout(c, r, view, L, st, k, gap, font, delay, spots) {
      const used = new Set(), A = L.map((s, i) => { const ci = s.search(/[:：]/), kw = ci < 0 ? s : s.slice(0, ci), txt = ci < 0 ? s : s.slice(ci + 1).trim() || kw;
        const sp0 = spotFor(view, kw, used) || [.2 + .6 * rnd(i), .2 + .6 * rnd(i + 3)], sp = (spots && spots[i]) || sp0; const [x0, y0] = r.P(sp[0], sp[1]); return { i, txt, x0, y0, fx: sp[0], fy: sp[1] }; });
      if (view === 'top' || view === 'shocks') { // عمودين برا السيارة
        [-1, 1].forEach(side => { const col = A.filter(a => (a.fx < .5 ? -1 : 1) === side).sort((a, b) => a.y0 - b.y0); col.forEach((a, j) => { a.x1 = side * (r.w / 2 + 40); a.y1 = a.y0; if (j && a.y1 - col[j - 1].y1 < 100) a.y1 = col[j - 1].y1 + 100; a.al = 'out'; }); });
      } else { // صفين فوق وتحت السيارة
        [[A.filter(a => a.fy < .5), -1], [A.filter(a => a.fy >= .5), 1]].forEach(([row, s]) => { row.sort((a, b) => a.x0 - b.x0); const n = row.length;
          row.forEach((a, j) => { a.x1 = clamp(n === 1 ? a.x0 : -380 + 760 * j / (n - 1), -400, 400); a.y1 = s < 0 ? r.y - 70 - (j % 2) * 96 : r.y + r.h + 70 + (j % 2) * 96; a.al = 'center'; }); });
      }
      if (G.EDIT && c.getTransform) G.DOTS = { id: G.EDIT, m: c.getTransform(), r, a: A.map(a => ({ i: a.i, x: a.x0, y: a.y0 })) };
      A.forEach(a => label(c, a.x0, a.y0, a.x1, a.y1, a.txt, st, clamp((k.lt - (delay || .4) - a.i * gap) / .6, 0, 1), font, a.i + 1, a.al));
    }
    function dust(c, x, y, k, n, col, dir) { for (let i = 0; i < n; i++) { const u = (k.lt * .9 + rnd(i)) % 1; c.fillStyle = hexA(col, .35 * (1 - u)); c.beginPath(); c.arc(x + dir * u * 260 + (rnd(i + 3) - .5) * 60, y - u * 90 * rnd(i + 5), 14 + u * 60 * rnd(i + 7), 0, TAU); c.fill(); } }
    function dim(c, x0, y0, x1, y1, s, col, font, q) { // خط قياس بسهمين
      if (q <= 0) return; const mx = x0 + (x1 - x0) * q, my = y0 + (y1 - y0) * q; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(mx, my); c.stroke();
      const a = Math.atan2(y1 - y0, x1 - x0), tick = (x, y) => { c.beginPath(); c.moveTo(x + Math.cos(a + Math.PI / 2) * 18, y + Math.sin(a + Math.PI / 2) * 18); c.lineTo(x - Math.cos(a + Math.PI / 2) * 18, y - Math.sin(a + Math.PI / 2) * 18); c.stroke(); };
      tick(x0, y0); if (q >= 1) { tick(x1, y1); c.save(); c.translate((x0 + x1) / 2, (y0 + y1) / 2); let r = a; if (r > Math.PI / 2 || r < -Math.PI / 2) r += Math.PI; c.rotate(r); c.font = F(font, 40); const w = c.measureText(s).width + 30; c.fillStyle = 'rgba(0,0,0,.75)'; rr(c, -w / 2, -26, w, 52, 26); c.fill(); T(c, s, 0, 2, { font, size: 40, color: col }); c.restore(); }
    }
    function lockIcon(c, key, x, y, h, col) { const im = img(key); if (!im) return; const w = h * im.width / im.height; c.drawImage(tinted(im, col), x - w / 2, y - h / 2, w, h); }
    const S = (style, accent) => ({ style, accent });
    G.KIT = { car, carPic, tinted, styled, label, layout, dust, dim, ltr, panel, pair, items, fmt, S };

    const N = {
      // ---------------------------------------------------------------- ١) دخول السيارة
      fofo_hero: { name: 'سيارتي تدخل الشاشة', cat: CAT, icon: '🚙', y: 0.33, dur: 3.5, sfx: 'whoosh',
        fields: [['view', 'الصورة', 'sel', VIEWS], ['enter', 'طريقة الدخول', 'sel', { right: 'تمشي من اليمين', left: 'تمشي من اليسار', rise: 'تطلع من تحت', zoom: 'زوم من بعيد', drop: 'تنزل وتنط', fade: 'تظهر بهدوء' }], ['size', 'الحجم', 'num', 200, 1200, 10],
          ['title', 'العنوان', 'text'], ['sub', 'تحت العنوان', 'text'], ['dust', 'غبار', 'bool'], ['lines', 'خطوط سرعة', 'bool'], ['accent', 'لون العنوان', 'color'], ['font', 'الخط', FONT]],
        def: { view: 'side', enter: 'right', size: 960, title: 'فوفو', sub: 'FJ Cruiser — تجهيز أوفرلاند', dust: true, lines: true, accent: '#E8C38E', font: 'Lalezar' },
        draw(c, p, k) {
          const q = E.out(k.lt / .9); let dx = 0, dy = 0, sc = 1, al = 1;
          if (p.enter === 'right') dx = (1 - q) * 1300; if (p.enter === 'left') dx = -(1 - q) * 1300; if (p.enter === 'rise') dy = (1 - q) * 900; if (p.enter === 'zoom') { sc = .2 + .8 * q; al = q; } if (p.enter === 'drop') { const b = E.elastic(clamp(k.lt / 1.1, 0, 1)); dy = -(1 - b) * 700; } if (p.enter === 'fade') al = q;
          const moving = (p.enter === 'right' || p.enter === 'left') && k.lt < .9, dir = p.enter === 'left' ? -1 : 1;
          if (p.lines && moving) for (let i = 0; i < 14; i++) { c.fillStyle = `rgba(255,255,255,${.25 * (1 - q)})`; c.fillRect(dx + dir * (200 + rnd(i) * 500), -200 + rnd(i + 4) * 320, 300 + rnd(i + 2) * 400, 4); }
          c.save(); c.translate(dx, dy); c.scale(sc, sc); c.globalAlpha *= al; const r = car(c, p.view, 0, 0, p.size, { spin: moving || q > .98 ? q * 1300 / (p.size * .0885) : 0 });
          if (p.dust && p.view === 'side' && k.lt < 1.6) dust(c, r.x + r.w * (dir > 0 ? .95 : .05), r.y + r.h * .95, k, 18, '#C9A97A', dir);
          c.restore();
          const tq = E.out((k.lt - .7) / .5); if (tq > 0 && p.title) { c.save(); c.globalAlpha *= tq; const ty = (p.view === 'top' ? p.size / 2 : p.size / (p.view === 'front' ? 2 : 4.2)) + 70; T(c, p.title, 0, ty + (1 - tq) * 30, { font: p.font, size: 110, color: p.accent, stroke: '#000' }); if (p.sub) T(c, p.sub, 0, ty + 95, { font: 'Tajawal', size: 44, color: '#fff', stroke: '#000' }); c.restore(); }
        } },
      // ---------------------------------------------------------------- ٢) شرح القطع
      fofo_parts: { name: 'شرح قطع سيارتي', cat: CAT, icon: '🧩', y: 0.33, dur: 6, sfx: 'pop',
        fields: [['view', 'الصورة', 'sel', VIEWS], ['size', 'حجم السيارة', 'num', 200, 1200, 10], ['labels', 'القطع (اسم القطعة: الوصف — بكل سطر)', 'area'], ['style', 'شكل الشرح', 'sel', { dark: 'داكن', pill: 'كبسولة ملوّنة', glass: 'زجاجي', line: 'خط تحت النص', neon: 'نيون', number: 'مرقّم' }],
          ['accent', 'اللون', 'color'], ['gap', 'وقت بين الشروحات', 'num', 0.1, 2, 0.05], ['font', 'الخط', FONT], ['spread', 'بعد الشرح عن السيارة', 'num', 40, 400, 10]],
        def: { view: 'side', size: 820, labels: 'خيمة: Alu-Cab سقف\nمصد: مصد حديد Ironman\nشاكل: نقاط سحب حمراء\nكفر: BFGoodrich KO2\nاحتياط: كفر احتياط خلفي\nدعسة: دعسات جانبية', style: 'dark', accent: '#FFD60A', gap: 0.45, font: 'Tajawal', spread: 160 },
        draw(c, p, k) {
          const r = car(c, p.view, 0, 0, p.size); layout(c, r, p.view, items(p.labels).slice(0, 8), S(p.style, p.accent), k, p.gap, p.font, null, p.spots);
        } },
      // ---------------------------------------------------------------- ٣) الأوزان والشيالات
      fofo_weights: { name: 'أوزان التعديلات', cat: CAT, icon: '⚖️', y: 0.34, dur: 6, sfx: 'pop',
        fields: [['title', 'العنوان', 'text'], ['base', 'وزن السيارة فاضية (كغ)', 'num', 500, 5000, 5], ['gvm', 'أقصى وزن مسموح GVM (كغ)', 'num', 500, 6000, 5], ['items', 'التعديلات (اسم|كغ بكل سطر)', 'area'], ['people', 'ركاب وأغراض (كغ)', 'num', 0, 800, 5],
          ['accent', 'لون التعديلات', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين البنود', 'num', 0.05, 1.5, 0.05]],
        def: { title: 'كم زاد وزن فوفو؟', base: 1950, gvm: 2525, items: 'مصد حديد|70\nونش ١٢٠٠٠ باوند|35\nخيمة سقف|75\nرف سقف|30\nمظلة جانبية|22\nكفرات وجنوط أكبر|28\nلوح شمسي|8', people: 160, accent: '#FF9F0A', font: 'Tajawal', gap: 0.3 },
        draw(c, p, k) {
          const it = items(p.items).map(r => r.split('|')).map(([a, b]) => [a, parseFloat(b) || 0]); const add = it.reduce((s, x) => s + x[1], 0), H = it.length * 66 + 520;
          panel(c, -480, -H / 2, 960, H, '#0B0B0D', .82, 36); car(c, 'side', 0, -H / 2 + 150, 520, { shadow: false }); T(c, p.title, 0, -H / 2 + 300, { font: p.font, size: 54, color: '#fff' });
          let y = -H / 2 + 370, shown = 0; it.forEach(([n, kg], i) => { const q = clamp((k.lt - .5 - i * p.gap) / .3, 0, 1); if (!q) { y += 66; return; } shown += kg * q; c.save(); c.globalAlpha *= q; T(c, n, 420, y, { font: p.font, size: 38, color: '#ddd', align: 'right' }); ltr(c, '+' + fmt(kg) + ' kg', -420, y, 'Rubik', 36, p.accent, 'left'); c.restore(); y += 66; });
          // شريط: فاضية + تعديلات + ركاب مقابل الحد
          const W = 880, bx = -440, by = H / 2 - 120, tot = p.gvm, fq = clamp((k.lt - .5 - it.length * p.gap) / .6, 0, 1);
          c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, bx, by, W, 46, 23); c.fill();
          const seg = (from, val, col) => { c.fillStyle = col; c.fillRect(bx + W - W * (from + val) / tot, by, W * val / tot, 46); };
          c.save(); rr(c, bx, by, W, 46, 23); c.clip(); seg(0, p.base, '#5F6368'); seg(p.base, shown, p.accent); seg(p.base + add, p.people * fq, '#5AA9FF'); c.restore();
          const used = p.base + shown + p.people * fq, left = tot - used;
          ltr(c, `${fmt(used)} / ${fmt(tot)} kg`, 0, by + 82, 'Rubik', 36, left < 0 ? '#FF3B30' : '#fff');
          T(c, left < 0 ? `زايد ${fmt(-left)} كغ عن المسموح!` : `باقي ${fmt(left)} كغ`, 0, by - 34, { font: p.font, size: 40, color: left < 0 ? '#FF3B30' : '#34D399' });
        } },
      fofo_axle: { name: 'وزن كل محور', cat: CAT, icon: '🏋️', y: 0.33, dur: 4.5, sfx: 'impact',
        fields: [['front', 'المحور الأمامي (كغ)', 'num', 100, 3000, 5], ['rear', 'المحور الخلفي (كغ)', 'num', 100, 3000, 5], ['fmax', 'أقصى أمامي', 'num', 100, 3000, 5], ['rmax', 'أقصى خلفي', 'num', 100, 3000, 5], ['size', 'حجم السيارة', 'num', 300, 1200, 10], ['accent', 'اللون', 'color'], ['font', 'الخط', FONT]],
        def: { front: 1180, rear: 1250, fmax: 1270, rmax: 1560, size: 900, accent: '#FFD60A', font: 'Tajawal' },
        draw(c, p, k) {
          const r = car(c, 'side', 0, 0, p.size); const q = E.out((k.lt - .3) / 1.2);
          [[.21, p.front, p.fmax, 'أمامي'], [.8, p.rear, p.rmax, 'خلفي']].forEach(([fx, v, mx, l], i) => { const [x] = r.P(fx, 0), top = r.y - 40; const pct = v / mx, col = pct > 1 ? '#FF3B30' : pct > .92 ? '#FF9F0A' : '#34D399';
            const aq = E.out(clamp((k.lt - .2 - i * .3) / .5, 0, 1)); c.save(); c.globalAlpha *= aq; c.fillStyle = p.accent; c.beginPath(); c.moveTo(x, r.y + r.h * .55); c.lineTo(x - 30, r.y + r.h * .55 - 50); c.lineTo(x + 30, r.y + r.h * .55 - 50); c.fill(); c.fillRect(x - 8, top + 90, 16, r.y + r.h * .55 - 50 - top - 90);
            panel(c, x - 150, top - 80, 300, 170, '#000', .8, 24); T(c, l, x, top - 46, { font: p.font, size: 36, color: '#bbb' }); ltr(c, fmt(v * q) + ' kg', x, top + 6, 'Rubik', 50, '#fff');
            c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(x - 120, top + 50, 240, 14); c.fillStyle = col; c.fillRect(x - 120, top + 50, 240 * Math.min(1, pct * q), 14); c.restore(); });
          ltr(c, `TOTAL ${fmt((p.front + p.rear) * q)} kg`, 0, r.y + r.h + 60, 'Rubik', 44, p.accent);
        } },
      fofo_roof: { name: 'حمولة السقف', cat: CAT, icon: '🏕️', y: 0.33, dur: 5, sfx: 'pop',
        fields: [['view', 'الصورة', 'sel', { side: 'من الجنب', front: 'من قدام' }], ['dynamic', 'الحمل وهي تمشي (كغ)', 'num', 0, 500, 5], ['static', 'الحمل وهي واقفة (كغ)', 'num', 0, 1500, 5], ['tent', 'وزن الخيمة + الرف (كغ)', 'num', 0, 500, 5], ['size', 'حجم السيارة', 'num', 300, 1200, 10], ['accent', 'لون التحديد', 'color'], ['font', 'الخط', FONT]],
        def: { view: 'side', dynamic: 120, static: 400, tent: 105, size: 900, accent: '#22D3EE', font: 'Tajawal' },
        draw(c, p, k) {
          const r = car(c, p.view, 0, 60, p.size), roof = p.view === 'side' ? [.4, 0, .5, .2] : [.18, 0, .64, .17]; const [rx, ry] = r.P(roof[0], roof[1]), rw = r.w * roof[2], rh = r.h * roof[3];
          const g = .5 + .5 * Math.sin(k.lt * 4); c.strokeStyle = p.accent; c.lineWidth = 6; c.shadowColor = p.accent; c.shadowBlur = 20 * g; c.setLineDash([16, 10]); c.lineDashOffset = -k.lt * 40; rr(c, rx - 10, ry - 10, rw + 20, rh + 20, 14); c.stroke(); c.setLineDash([]); c.shadowBlur = 0;
          const cards = [['🚙 وهي تمشي', p.dynamic], ['🏕️ وهي واقفة', p.static], ['⛺ الخيمة + الرف', p.tent]];
          cards.forEach(([l, v], i) => { const q = E.back(clamp((k.lt - .6 - i * .35) / .35, 0, 1)); if (q <= 0) return; const x = 300 - i * 300, y = r.y - 150; c.save(); c.translate(x, y); c.scale(q, q); panel(c, -135, -70, 270, 140, '#000', .82, 22); T(c, l, 0, -30, { font: p.font, size: 32, color: '#ccc' }); ltr(c, fmt(v) + ' kg', 0, 26, 'Rubik', 46, i === 2 ? (p.tent > p.dynamic ? '#FF3B30' : '#34D399') : p.accent); c.restore(); });
        } },
      fofo_payload: { name: 'عداد الحمولة', cat: CAT, icon: '🎚️', y: 0.33, dur: 4, sfx: 'riser',
        fields: [['used', 'المستخدم (كغ)', 'num', 0, 2000, 5], ['max', 'أقصى حمولة (كغ)', 'num', 100, 2000, 5], ['label', 'النص', 'text'], ['font', 'الخط', FONT]],
        def: { used: 428, max: 575, label: 'الحمولة المستخدمة', font: 'Tajawal' },
        draw(c, p, k) { car(c, 'side', 0, 210, 640); const v = p.used / p.max * E.out((k.lt - .2) / 1.3), R = 230; c.lineWidth = 40; c.strokeStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.arc(0, -30, R, Math.PI, TAU); c.stroke();
          const col = v > 1 ? '#FF3B30' : v > .85 ? '#FF9F0A' : '#34D399'; c.strokeStyle = col; c.beginPath(); c.arc(0, -30, R, Math.PI, Math.PI + Math.PI * Math.min(1, v)); c.stroke();
          ltr(c, Math.round(v * 100) + '%', 0, -80, 'Rubik', 90, col); ltr(c, `${fmt(p.used * Math.min(1, E.out((k.lt - .2) / 1.3)))} / ${fmt(p.max)} kg`, 0, -10, 'Rubik', 38, '#fff'); T(c, p.label, 0, -330, { font: p.font, size: 50, color: '#fff', stroke: '#000' }); } },
      // ---------------------------------------------------------------- ٤) الأبعاد والزوايا
      fofo_dims: { name: 'أبعاد سيارتي', cat: CAT, icon: '📐', y: 0.33, dur: 5, sfx: 'swipe',
        fields: [['view', 'الصورة', 'sel', VIEWS], ['mode', 'الشكل', 'sel', { blueprint: 'مخطط أزرق', real: 'صورة حقيقية', glow: 'ظل مضيء' }], ['length', 'الطول', 'text'], ['height', 'الارتفاع', 'text'], ['width', 'العرض', 'text'], ['wheelbase', 'قاعدة العجلات', 'text'], ['size', 'حجم السيارة', 'num', 300, 1200, 10], ['color', 'لون القياسات', 'color'], ['grid', 'شبكة خلفية', 'bool'], ['font', 'الخط', FONT]],
        def: { view: 'side', mode: 'blueprint', length: '٤٬٧٨٠ مم', height: '٢٬٢٥٠ مم مع الخيمة', width: '١٬٩٠٥ مم', wheelbase: '٢٬٦٩٠ مم', size: 860, color: '#BFE3FF', grid: true, font: 'Tajawal' },
        draw(c, p, k) {
          if (p.grid) { c.strokeStyle = hexA(p.color, .12); c.lineWidth = 2; for (let x = -540; x <= 540; x += 60) { c.beginPath(); c.moveTo(x, -560); c.lineTo(x, 560); c.stroke(); } for (let y = -560; y <= 560; y += 60) { c.beginPath(); c.moveTo(-540, y); c.lineTo(540, y); c.stroke(); } }
          const tint = p.mode === 'blueprint' ? 'blueprint' : p.mode === 'glow' ? p.color : null; if (p.mode === 'glow') { c.save(); c.shadowColor = p.color; c.shadowBlur = 40; car(c, p.view, 0, 0, p.size, { tint, shadow: false, alpha: .9 }); c.restore(); }
          const r = car(c, p.view, 0, 0, p.size, { tint: p.mode === 'glow' ? null : tint, shadow: p.mode === 'real', alpha: p.mode === 'glow' ? .25 : 1 });
          const q = i => E.out(clamp((k.lt - .4 - i * .5) / .6, 0, 1));
          if (p.view === 'side') { dim(c, r.x, r.y + r.h + 50, r.x + r.w, r.y + r.h + 50, p.length, p.color, p.font, q(0)); dim(c, r.x + r.w + 40, r.y + r.h, r.x + r.w + 40, r.y, p.height, p.color, p.font, q(1)); const [a] = r.P(.21, 0), [b] = r.P(.8, 0); dim(c, a, r.y + r.h + 130, b, r.y + r.h + 130, p.wheelbase, p.color, p.font, q(2)); }
          else if (p.view === 'front') { dim(c, r.x, r.y + r.h + 50, r.x + r.w, r.y + r.h + 50, p.width, p.color, p.font, q(0)); dim(c, r.x + r.w + 50, r.y + r.h, r.x + r.w + 50, r.y, p.height, p.color, p.font, q(1)); }
          else { dim(c, r.x - 50, r.y + r.h, r.x - 50, r.y, p.length, p.color, p.font, q(0)); dim(c, r.x, r.y - 50, r.x + r.w, r.y - 50, p.width, p.color, p.font, q(1)); }
        } },
      fofo_angles: { name: 'زوايا سيارتي الحقيقية', cat: CAT, icon: '📏', y: 0.33, dur: 5, sfx: 'swipe',
        fields: [['approach', 'زاوية الاقتراب', 'num', 10, 60, 1], ['departure', 'زاوية المغادرة', 'num', 10, 60, 1], ['breakover', 'زاوية العبور', 'num', 10, 40, 1], ['clearance', 'الارتفاع عن الأرض', 'text'], ['size', 'حجم السيارة', 'num', 300, 1200, 10], ['color', 'اللون', 'color'], ['font', 'الخط', FONT]],
        def: { approach: 34, departure: 31, breakover: 27, clearance: '٢٤ سم', size: 880, color: '#FFD60A', font: 'Tajawal' },
        draw(c, p, k) {
          const r = car(c, 'side', 0, 0, p.size), g = r.y + r.h; c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-540, g); c.lineTo(540, g); c.stroke();
          const ray = (px, py, ang, dir, q, l) => { if (q <= 0) return; const a = ang * Math.PI / 180, L = 260; c.strokeStyle = p.color; c.lineWidth = 5; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(px, py); c.lineTo(px + dir * Math.cos(a) * -L * q * 0 + (dir > 0 ? 1 : -1) * 0, py); c.stroke();
            const ex = px + dir * Math.cos(a) * L * q, ey = py + Math.sin(a) * L * q; c.beginPath(); c.moveTo(px, py); c.lineTo(ex, ey); c.stroke(); c.setLineDash([]); if (q > .95) { panel(c, ex - 70, ey + 14, 140, 64, '#000', .82, 32); ltr(c, ang + '°', ex, ey + 46, 'Rubik', 40, p.color); T(c, l, ex, ey + 110, { font: p.font, size: 36, color: '#fff', stroke: '#000' }); } };
          const [fx, fy] = r.P(.02, .72), [bx, by] = r.P(.985, .7); ray(fx, fy, p.approach, -1, E.out((k.lt - .3) / .6), 'اقتراب'); ray(bx, by, p.departure, 1, E.out((k.lt - .9) / .6), 'مغادرة');
          const [a] = r.P(.21, 0), [b] = r.P(.8, 0), [, sy] = r.P(.5, .77), bq = E.out((k.lt - 1.5) / .6); if (bq > 0) { c.strokeStyle = p.color; c.lineWidth = 5; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(a, g); c.lineTo((a + b) / 2, g - (g - sy) * bq); c.lineTo(b, g); c.stroke(); c.setLineDash([]); if (bq > .95) ltr(c, p.breakover + '°', (a + b) / 2, sy - 34, 'Rubik', 40, p.color); }
          const cq = E.out((k.lt - 2.1) / .5); if (cq > 0) { const [cx] = r.P(.42, 0); c.save(); c.globalAlpha *= cq; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, g); c.lineTo(cx, sy); c.stroke(); T(c, '↕ ' + p.clearance, cx, g + 50, { font: p.font, size: 40, color: '#fff', stroke: '#000' }); c.restore(); }
        } },
      fofo_tilt: { name: 'ميلان سيارتي', cat: CAT, icon: '📐', y: 0.33, dur: 4.5, sfx: 'click',
        fields: [['view', 'الصورة', 'sel', { front: 'من قدام (جانبي)', side: 'من الجنب (أمامي)' }], ['angle', 'الزاوية', 'num', -45, 45, 1], ['max', 'الحد الآمن', 'num', 10, 45, 1], ['size', 'حجم السيارة', 'num', 300, 1000, 10], ['color', 'لون المقياس', 'color'], ['font', 'الخط', FONT]],
        def: { view: 'front', angle: 28, max: 35, size: 620, color: '#FFFFFF', font: 'Tajawal' },
        draw(c, p, k) {
          const a = p.angle * E.elastic(clamp((k.lt - .3) / 1.6, 0, 1)) + Math.sin(k.lt * 3) * .8, danger = Math.abs(p.angle) >= p.max, R = p.size * .78;
          c.save(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, R, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
          for (let d = -50; d <= 50; d += 5) { const b = d * Math.PI / 180 - Math.PI / 2, L = d % 10 ? 14 : 28; c.strokeStyle = Math.abs(d) >= p.max ? '#FF3B30' : p.color; c.lineWidth = d % 10 ? 2 : 4; c.beginPath(); c.moveTo(Math.cos(b) * (R - L), Math.sin(b) * (R - L)); c.lineTo(Math.cos(b) * R, Math.sin(b) * R); c.stroke(); }
          const nb = a * Math.PI / 180 - Math.PI / 2; c.strokeStyle = danger ? '#FF3B30' : '#FFD60A'; c.lineWidth = 6; c.beginPath(); c.moveTo(Math.cos(nb) * (R - 60), Math.sin(nb) * (R - 60)); c.lineTo(Math.cos(nb) * (R + 20), Math.sin(nb) * (R + 20)); c.stroke(); c.restore();
          c.save(); c.translate(0, p.size * .35); c.rotate(a * Math.PI / 180); car(c, p.view, 0, -p.size * .35, p.size); c.restore();
          c.strokeStyle = 'rgba(255,255,255,.4)'; c.setLineDash([12, 10]); c.lineWidth = 3; c.beginPath(); c.moveTo(-480, p.size * .35); c.lineTo(480, p.size * .35); c.stroke(); c.setLineDash([]);
          ltr(c, Math.round(a) + '°', 0, -R - 60, 'Rubik', 90, danger ? '#FF3B30' : p.color); if (danger) T(c, 'خطر انقلاب!', 0, -R + 20, { font: p.font, size: 50, color: '#FF3B30', stroke: '#000' });
        } },
      // ---------------------------------------------------------------- ٥) الكفرات والماي
      fofo_psi: { name: 'ضغط كفرات سيارتي', cat: CAT, icon: '🛞', y: 0.33, dur: 5, sfx: 'riser',
        fields: [['from', 'قبل', 'num', 1, 60, 0.5], ['to', 'بعد', 'num', 1, 60, 0.5], ['unit', 'الوحدة', 'text'], ['title', 'العنوان', 'text'], ['size', 'حجم السيارة', 'num', 400, 1300, 10], ['color', 'لون الأرقام', 'color'], ['font', 'الخط', FONT]],
        def: { from: 35, to: 16, unit: 'PSI', title: 'نزّل الهوا للرمل', size: 900, color: '#FFD60A', font: 'Tajawal' },
        draw(c, p, k) { const r = car(c, 'top', 0, 40, p.size); const v = p.from + (p.to - p.from) * E.inOut((k.lt - .8) / 1.8), low = v < p.from * .6;
          [[.03, .21, -1], [.97, .21, 1], [.03, .79, -1], [.97, .79, 1]].forEach(([fx, fy, s], i) => { const [x, y] = r.P(fx, fy), bx = s * (r.w / 2 + 170); const q = E.back(clamp((k.lt - .2 - i * .12) / .35, 0, 1)); if (q <= 0) return;
            c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(bx - s * 110, y); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill();
            c.save(); c.translate(bx, y); c.scale(q, q); panel(c, -110, -56, 220, 112, '#000', .82, 22); ltr(c, (Math.round(v * 2) / 2) + '', 0, -10, 'Rubik', 54, low ? '#FF9F43' : p.color); ltr(c, p.unit, 0, 34, 'Rubik', 26, '#aaa'); c.restore(); });
          if (p.title) T(c, p.title, 0, r.y - 60, { font: p.font, size: 60, color: '#fff', stroke: '#000' }); } },
      fofo_wading: { name: 'خوض سيارتي بالماي', cat: CAT, icon: '🌊', y: 0.33, dur: 5, sfx: 'whoosh',
        fields: [['depth', 'العمق (من ارتفاع السيارة)', 'num', 0.05, 0.8, 0.01], ['label', 'النص', 'text'], ['limit', 'الحد الأقصى (نسبة)', 'num', 0.1, 0.8, 0.01], ['limitText', 'نص الحد', 'text'], ['water', 'لون الماي', 'color'], ['size', 'حجم السيارة', 'num', 300, 1200, 10], ['font', 'الخط', FONT]],
        def: { depth: 0.3, label: 'عمق ٧٠ سم', limit: 0.36, limitText: 'أقصى خوض بدون سنوركل', water: '#2E86DE', size: 900, font: 'Tajawal' },
        draw(c, p, k) { const r = car(c, 'side', 0, 0, p.size, { shadow: false }), g = r.y + r.h, wl = g - r.h * p.depth * E.inOut((k.lt - .3) / 1.6);
          c.save(); const gr = c.createLinearGradient(0, wl, 0, g + 60); gr.addColorStop(0, hexA(p.water, .55)); gr.addColorStop(1, hexA(p.water, .85)); c.fillStyle = gr; c.beginPath(); c.moveTo(-540, g + 80);
          for (let x = -540; x <= 540; x += 18) c.lineTo(x, wl + Math.sin(x / 45 + k.lt * 4) * 8); c.lineTo(540, g + 80); c.closePath(); c.fill();
          c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); for (let x = -540; x <= 540; x += 18) { const y = wl + Math.sin(x / 45 + k.lt * 4) * 8; x === -540 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.restore();
          const ly = g - r.h * p.limit; c.strokeStyle = '#FF3B30'; c.lineWidth = 4; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(-500, ly); c.lineTo(500, ly); c.stroke(); c.setLineDash([]); T(c, p.limitText, 480, ly - 30, { font: p.font, size: 34, color: '#FF3B30', align: 'right', stroke: '#000' });
          panel(c, -230, r.y - 120, 460, 86, '#000', .8, 43); T(c, p.label, 0, r.y - 75, { font: p.font, size: 48, color: '#fff' }); } },
      // ---------------------------------------------------------------- ٦) مسح ضوئي وأنوار
      fofo_scan: { name: 'مسح ضوئي للقطع', cat: CAT, icon: '🛰️', y: 0.33, dur: 6, sfx: 'riser',
        fields: [['view', 'الصورة', 'sel', VIEWS], ['labels', 'القطع (بكل سطر)', 'area'], ['color', 'لون المسح', 'color'], ['size', 'حجم السيارة', 'num', 300, 1200, 10], ['font', 'الخط', FONT], ['title', 'العنوان', 'text']],
        def: { view: 'front', labels: 'لايت بار LED\nكشاف شيطان\nونش Ironman\nشاكل أحمر\nمصد حديد\nضباب', color: '#22D3EE', size: 640, font: 'Tajawal', title: 'SCANNING FOFO…' },
        draw(c, p, k) { const r = car(c, p.view, 0, 0, p.size), u = (k.lt % 2.4) / 2.4, sx = r.y + r.h * u;
          c.save(); c.beginPath(); c.rect(r.x, r.y, r.w, r.h); c.clip(); const gr = c.createLinearGradient(0, sx - 80, 0, sx + 4); gr.addColorStop(0, hexA(p.color, 0)); gr.addColorStop(1, hexA(p.color, .45)); c.fillStyle = gr; c.fillRect(r.x, sx - 80, r.w, 84); c.fillStyle = p.color; c.fillRect(r.x, sx, r.w, 3); c.restore();
          c.strokeStyle = p.color; c.lineWidth = 5; const L = 50; [[r.x, r.y, 1, 1], [r.x + r.w, r.y, -1, 1], [r.x, r.y + r.h, 1, -1], [r.x + r.w, r.y + r.h, -1, -1]].forEach(([x, y, a, b]) => { c.beginPath(); c.moveTo(x, y + b * L); c.lineTo(x, y); c.lineTo(x + a * L, y); c.stroke(); });
          ltr(c, p.title, r.x, r.y - 40, 'Rubik', 36, p.color, 'left'); layout(c, r, p.view, items(p.labels).slice(0, 8), S('neon', p.color), k, .55, p.font, .5, p.spots); } },
      fofo_lights: { name: 'أنوار سيارتي تشتغل', cat: CAT, icon: '💡', y: 0.33, dur: 4, sfx: 'click',
        fields: [['size', 'حجم السيارة', 'num', 300, 1200, 10], ['color', 'لون الإضاءة', 'color'], ['night', 'جو ليلي', 'bool'], ['bar', 'اللايت بار', 'bool'], ['pods', 'كشافات الشيطان', 'bool'], ['heads', 'الأنوار الأمامية', 'bool'], ['text', 'نص', 'text'], ['font', 'الخط', FONT]],
        def: { size: 820, color: '#FFF4D6', night: true, bar: true, pods: true, heads: true, text: 'إضاءة تقلب الليل نهار', font: 'Tajawal' },
        draw(c, p, k) { if (p.night) { c.fillStyle = `rgba(2,6,16,${.75 * E.out(k.lt / .4)})`; c.fillRect(-1200, -1500, 2400, 3000); }
          const r = car(c, 'front', 0, 0, p.size); c.save(); c.globalCompositeOperation = 'lighter';
          const L = [];
          if (p.bar) L.push([.5, .1, 1.8, 0]); if (p.pods) L.push([.37, .53, 1, .4], [.63, .53, 1, .4], [.17, .31, .7, .8], [.83, .31, .7, .8]); if (p.heads) L.push([.24, .53, .9, .6], [.76, .53, .9, .6], [.22, .64, .6, 1], [.78, .64, .6, 1]);
          L.forEach(([fx, fy, s, d], i) => { const on = clamp((k.lt - .4 - d * .5) / .15, 0, 1); if (!on) return; const [x, y] = r.P(fx, fy), fl = .9 + .1 * Math.sin(k.lt * 30 + i); const rad = r.w * .12 * s;
            const g = c.createRadialGradient(x, y, 0, x, y, rad * 2.4); g.addColorStop(0, hexA('#FFFFFF', .95 * on * fl)); g.addColorStop(.15, hexA(p.color, .7 * on)); g.addColorStop(1, hexA(p.color, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, rad * 2.4, 0, TAU); c.fill();
            if (fx === .5) { const bg = c.createLinearGradient(x - r.w * .3, y, x + r.w * .3, y); bg.addColorStop(0, hexA(p.color, 0)); bg.addColorStop(.5, hexA('#FFFFFF', .8 * on)); bg.addColorStop(1, hexA(p.color, 0)); c.fillStyle = bg; c.fillRect(x - r.w * .3, y - 10, r.w * .6, 20); } });
          // حزمة الضوء للأمام
          const bq = clamp((k.lt - 1) / .5, 0, 1); if (bq) { const [x, y] = r.P(.5, .5); const g = c.createRadialGradient(x, y + r.h * .7, 0, x, y + r.h * .7, r.w); g.addColorStop(0, hexA(p.color, .25 * bq)); g.addColorStop(1, hexA(p.color, 0)); c.fillStyle = g; c.fillRect(x - r.w, y, r.w * 2, r.h * 1.5); }
          c.restore(); if (p.text) T(c, p.text, 0, r.y + r.h + 80, { font: p.font, size: 54, color: '#fff', stroke: '#000' }); } },
      // ---------------------------------------------------------------- ٧) تبديل الزوايا
      fofo_turn: { name: 'لفّة حول سيارتي', cat: CAT, icon: '🔄', y: 0.33, dur: 6, sfx: 'whoosh',
        fields: [['order', 'الترتيب', 'sel', { sft: 'جنب ← قدام ← فوق', fst: 'قدام ← جنب ← فوق', sf: 'جنب ← قدام', ts: 'فوق ← جنب' }], ['t1', 'نص ١', 'text'], ['t2', 'نص ٢', 'text'], ['t3', 'نص ٣', 'text'], ['size', 'الحجم', 'num', 300, 1200, 10], ['accent', 'لون النص', 'color'], ['font', 'الخط', FONT]],
        def: { order: 'sft', t1: 'من الجنب', t2: 'من قدام', t3: 'من فوق', size: 820, accent: '#FFD60A', font: 'Tajawal' },
        draw(c, p, k) { const seq = { sft: ['side', 'front', 'top'], fst: ['front', 'side', 'top'], sf: ['side', 'front'], ts: ['top', 'side'] }[p.order], n = seq.length, seg = k.d / n, i = Math.min(n - 1, Math.floor(k.lt / seg)), u = (k.lt - i * seg) / seg;
          const sx = u < .15 ? E.out(u / .15) : u > .85 ? 1 - E.inOut((u - .85) / .15) : 1; c.save(); c.scale(Math.max(.02, i === n - 1 && u > .85 ? 1 : sx), 1); const v = seq[i]; car(c, v, 0, 0, v === 'top' ? p.size * 1.15 : v === 'front' ? p.size * .8 : p.size); c.restore();
          const txt = [p.t1, p.t2, p.t3][i]; if (txt) { const tq = clamp((u - .1) / .15, 0, 1); c.save(); c.globalAlpha *= tq; T(c, txt, 0, (seq[i] === 'top' ? p.size * .6 : p.size * .35) + 40, { font: p.font, size: 56, color: p.accent, stroke: '#000' }); c.restore(); } } },
      // ---------------------------------------------------------------- ٨) قفل الدفرنس بأيقوناتك
      fofo_lock: { name: 'قفل الدفرنس (أيقوناتي)', cat: CAT, icon: '🔒', y: 0.3, dur: 4.5, sfx: 'click',
        fields: [['mode', 'المقفول', 'sel', { lockF: 'أمامي', lockR: 'خلفي', lockC: 'وسط', lockC2: 'وسط ٢', all: 'الكل يتفعّل' }], ['layout', 'الشكل', 'sel', { row: 'صف أيقونات', big: 'أيقونة كبيرة', dash: 'طبلون' }], ['title', 'العنوان', 'text'], ['desc', 'الشرح', 'text'], ['on', 'لون المفعّل', 'color'], ['off', 'لون المطفي', 'color'], ['font', 'الخط', FONT]],
        def: { mode: 'lockR', layout: 'row', title: 'قفل الدفرنس الخلفي', desc: 'الكفرين الخلفية يدورون بنفس السرعة', on: '#FF9F0A', off: '#6B7280', font: 'Tajawal' },
        draw(c, p, k) { const keys = ['lockF', 'lockC', 'lockC2', 'lockR'], names = { lockF: 'أمامي', lockC: 'وسط', lockC2: 'وسط ٢', lockR: 'خلفي' };
          if (p.layout === 'big') { const on = k.lt > .6; const s = on ? 1 + .05 * Math.sin(k.lt * 8) : 1; c.save(); c.scale(s, s); if (on) { c.shadowColor = p.on; c.shadowBlur = 50; } lockIcon(c, p.mode === 'all' ? 'lockC' : p.mode, 0, -40, 360, on ? p.on : p.off); c.restore(); T(c, p.title, 0, 220, { font: p.font, size: 60, color: on ? p.on : '#fff', stroke: '#000' }); if (p.desc) T(c, p.desc, 0, 300, { font: p.font, size: 40, color: '#fff', stroke: '#000' }); return; }
          const W = p.layout === 'dash' ? 900 : 940; panel(c, -W / 2, -230, W, 460, p.layout === 'dash' ? '#050505' : '#000', p.layout === 'dash' ? .92 : .72, p.layout === 'dash' ? 60 : 34); T(c, p.title, 0, -175, { font: p.font, size: 54, color: '#fff' });
          keys.forEach((kk, i) => { const x = 330 - i * 220, on = (p.mode === 'all' ? true : kk === p.mode) && k.lt > .5 + (p.mode === 'all' ? i * .35 : 0); c.save(); if (on) { c.shadowColor = p.on; c.shadowBlur = 30; } lockIcon(c, kk, x, -20, 170, on ? p.on : p.off); c.restore(); T(c, names[kk], x, 95, { font: p.font, size: 36, color: on ? p.on : '#999' }); });
          if (p.desc) T(c, p.desc, 0, 175, { font: p.font, size: 40, color: '#ddd', maxW: W - 60 }); } },
      // ---------------------------------------------------------------- ٩) القطع والماركات
      fofo_shocks: { name: 'مساعدات Ironman', cat: CAT, icon: '🟢', y: 0.33, dur: 6, sfx: 'pop',
        fields: [['title', 'العنوان', 'text'], ['labels', 'الشرح (بكل سطر — يتوزع على المساعد)', 'area'], ['specs', 'المواصفات (أيقونة|نص)', 'area'], ['logo', 'شعار Ironman', 'bool'], ['warranty', 'شارة الضمان', 'bool'], ['accent', 'اللون', 'color'], ['size', 'حجم المساعدات', 'num', 300, 1200, 10], ['font', 'الخط', FONT]],
        def: { title: 'مساعدات Ironman Foam Cell Pro', labels: 'سستة كويل خضراء\nجسم Foam Cell — ما يسخن\nقاعدة تثبيت علوية\nمساعد خلفي', specs: '⬆️|رفع ٢ إنش\n🌡️|يتحمل الحرارة والطرق الطويلة\n🛡️|ضمان ٤ سنوات', logo: true, warranty: true, accent: '#8BE01E', size: 760, font: 'Tajawal' },
        draw(c, p, k) { const r = car(c, 'shocks', -180, -60, p.size, { shadow: false }); const L = items(p.labels), spots = [[.27, .32], [.3, .55], [.27, .1], [.75, .45]];
          L.slice(0, 4).forEach((s, i) => { const [x0, y0] = r.P(...spots[i]); label(c, x0, y0, i === 3 ? 470 : -470 + 0 * x0, y0 - 60 + i * 10, s, S('dark', p.accent), clamp((k.lt - .5 - i * .5) / .6, 0, 1), p.font, i + 1); });
          T(c, p.title, 0, -p.size / 2 - 110, { font: p.font, size: 52, color: '#fff', stroke: '#000', maxW: 980 });
          const sp = items(p.specs).map(x => x.split('|')); sp.forEach(([e, s], i) => { const q = clamp((k.lt - 2.3 - i * .35) / .35, 0, 1); if (!q) return; const y = p.size / 2 + 20 + i * 80; c.save(); c.globalAlpha *= q; panel(c, -460, y - 34, 920, 68, '#000', .72, 34); emo(c, e || '', 410, y, 40); T(c, s || '', 370, y + 2, { font: p.font, size: 40, color: '#fff', align: 'right' }); c.restore(); });
          if (p.logo && img('ironman')) { const q = E.out((k.lt - .2) / .5); const im = img('ironman'); c.save(); c.globalAlpha *= q; const w = 380; c.drawImage(im, 300 - w / 2, -p.size / 2 - 10 - w * im.height / im.width / 2, w, w * im.height / im.width); c.restore(); }
          if (p.warranty && img('warranty')) { const q = E.back(clamp((k.lt - 1.6) / .4, 0, 1)); if (q > 0) { const im = img('warranty'); c.save(); c.translate(330, 160); c.rotate(.08); c.scale(q, q); const h = 260, w = h * im.width / im.height; c.fillStyle = '#2B2B2B'; rr(c, -w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 14); c.fill(); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore(); } } } },
      fofo_brand: { name: 'شعار Ironman', cat: CAT, icon: '🦾', y: 0.25, dur: 3.5, sfx: 'impact',
        fields: [['style', 'الحركة', 'sel', { wipe: 'مسح', glow: 'توهج', pop: 'ينط', glitch: 'قلتش' }], ['size', 'الحجم', 'num', 200, 1080, 10], ['sub', 'نص تحت', 'text'], ['warranty', 'شارة الضمان', 'bool'], ['font', 'الخط', FONT]],
        def: { style: 'wipe', size: 820, sub: 'وكيل معتمد • قطع أصلية', warranty: false, font: 'Tajawal' },
        draw(c, p, k) { const im = img('ironman'); if (!im) return; const w = p.size, h = w * im.height / im.width;
          if (p.style === 'wipe') { const q = E.inOut(k.lt / .8); c.save(); c.beginPath(); c.rect(-w / 2, -h, w * q, h * 2); c.clip(); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore(); c.fillStyle = '#8BE01E'; if (q < 1) c.fillRect(-w / 2 + w * q - 6, -h / 2 - 20, 12, h + 40); }
          else if (p.style === 'glow') { c.save(); c.shadowColor = '#8BE01E'; c.shadowBlur = 30 + 20 * Math.sin(k.lt * 4); c.globalAlpha *= E.out(k.lt / .6); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore(); }
          else if (p.style === 'pop') { const q = E.elastic(clamp(k.lt / .9, 0, 1)); c.save(); c.scale(q, q); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore(); }
          else { const f = Math.floor(k.lt * 16), j = k.lt < .8 ? (rnd(f) - .5) * 40 : 0; c.save(); c.globalAlpha *= .7; c.drawImage(tinted(im, '#FF2D55'), -w / 2 + j, -h / 2, w, h); c.drawImage(tinted(im, '#22D3EE'), -w / 2 - j, -h / 2, w, h); c.restore(); c.drawImage(im, -w / 2, -h / 2, w, h); }
          if (p.sub) { const q = clamp((k.lt - .8) / .4, 0, 1); c.save(); c.globalAlpha *= q; T(c, p.sub, 0, h / 2 + 60, { font: p.font, size: 46, color: '#fff', stroke: '#000' }); c.restore(); }
          if (p.warranty && img('warranty')) { const q = E.back(clamp((k.lt - 1.1) / .4, 0, 1)); if (q > 0) { const wi = img('warranty'); c.save(); c.translate(w / 2 - 40, -h / 2 - 60); c.rotate(.1); c.scale(q, q); c.fillStyle = '#2B2B2B'; rr(c, -70, -110, 140, 220, 12); c.fill(); c.drawImage(wi, -60, -100, 120, 200); c.restore(); } } } },
      fofo_warranty: { name: 'شارة الضمان', cat: CAT, icon: '🛡️', y: 0.3, x: 0.72, dur: 3.5, sfx: 'ding',
        fields: [['text', 'النص', 'text'], ['size', 'الحجم', 'num', 100, 700, 10], ['glow', 'لون التوهج', 'color'], ['font', 'الخط', FONT]],
        def: { text: 'ضمان ٤ سنوات بدون حد كيلومترات', size: 340, glow: '#8BE01E', font: 'Tajawal' },
        draw(c, p, k) { const im = img('warranty'); if (!im) return; const h = p.size, w = h * im.width / im.height, q = E.elastic(clamp(k.lt / .9, 0, 1));
          c.save(); c.rotate(Math.sin(k.lt * 2) * .04); c.scale(q, q); c.shadowColor = p.glow; c.shadowBlur = 40; c.fillStyle = '#2B2B2B'; rr(c, -w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 18); c.fill(); c.shadowBlur = 0; c.drawImage(im, -w / 2, -h / 2, w, h); c.restore();
          if (p.text) { const t = clamp((k.lt - .7) / .4, 0, 1); c.save(); c.globalAlpha *= t; c.font = F(p.font, 44); lines(c, p.text, 600).forEach((l, i) => T(c, l, 0, h / 2 + 70 + i * 56, { font: p.font, size: 44, color: '#fff', stroke: '#000' })); c.restore(); } } },
      fofo_product: { name: 'عرض قطعة', cat: CAT, icon: '📦', y: 0.32, dur: 5, sfx: 'pop',
        fields: [['image', 'صورة القطعة (من مكتبتك)', 'image'], ['part', 'أو اختر', 'sel', { shocks: 'مساعدات Ironman', ironman: 'شعار Ironman', warranty: 'شارة الضمان', custom: 'الصورة اللي فوق' }], ['title', 'اسم القطعة', 'text'], ['specs', 'المميزات (بكل سطر)', 'area'], ['price', 'السعر', 'text'], ['bg', 'لون البطاقة', 'color'], ['accent', 'اللون', 'color'], ['font', 'الخط', FONT]],
        def: { image: '', part: 'shocks', title: 'Ironman Foam Cell Pro', specs: 'رفع ٢ إنش\nراحة على الطرق الوعرة\nضمان ٤ سنوات', price: '', bg: '#0F1410', accent: '#8BE01E', font: 'Tajawal' },
        draw(c, p, k) { const im = G.IMG[p.image] || (p.part === 'custom' ? null : img(p.part)); const sp = items(p.specs), H = 640 + sp.length * 70;
          panel(c, -460, -H / 2, 920, H, p.bg, .9, 40); c.fillStyle = p.accent; rr(c, -460, -H / 2, 920, 12, 6); c.fill();
          if (im && im.width) { const q = E.back(clamp(k.lt / .5, 0, 1)), mh = 420, mw = Math.min(820, mh * im.width / im.height), hh = mw * im.height / im.width; c.save(); c.translate(0, -H / 2 + 60 + mh / 2); c.scale(q, q); c.translate(0, Math.sin(k.lt * 2) * 8); c.drawImage(im, -mw / 2, -hh / 2, mw, hh); c.restore(); }
          T(c, p.title, 0, -H / 2 + 530, { font: p.font, size: 56, color: '#fff', maxW: 860 });
          sp.forEach((s, i) => { const q = clamp((k.lt - .8 - i * .3) / .3, 0, 1); if (!q) return; const y = -H / 2 + 610 + i * 70; c.save(); c.globalAlpha *= q; check(c, 380, y, 36, p.accent, q); T(c, s, 340, y, { font: p.font, size: 40, color: '#ddd', align: 'right' }); c.restore(); });
          if (p.price) { const q = E.back(clamp((k.lt - 1.6) / .4, 0, 1)); if (q > 0) { c.save(); c.translate(-330, -H / 2 + 80); c.rotate(-.12); c.scale(q, q); c.fillStyle = p.accent; star(c, 14, 110, 92); c.fill(); T(c, p.price, 0, 4, { font: p.font, size: 44, color: '#111', maxW: 170 }); c.restore(); } } } },
      fofo_build: { name: 'قائمة تجهيز فوفو', cat: CAT, icon: '🧰', y: 0.34, dur: 6, sfx: 'swipe',
        fields: [['title', 'العنوان', 'text'], ['items', 'التعديلات (اسم|ماركة/سعر)', 'area'], ['total', 'المجموع', 'text'], ['view', 'صورة السيارة', 'sel', VIEWS], ['accent', 'اللون', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين البنود', 'num', 0.05, 1.5, 0.05]],
        def: { title: 'تجهيزات فوفو', items: 'خيمة سقف|Alu-Cab\nمصد + ونش|Ironman 4x4\nمساعدات|Ironman Foam Cell Pro\nكفرات|BFGoodrich KO2\nجنوط|ROH\nإضاءة|لايت بار + كشافات', total: '', view: 'side', accent: '#E8C38E', font: 'Tajawal', gap: 0.35 },
        draw(c, p, k) { const it = items(p.items).map(r => r.split('|')), rowH = 78, H = it.length * rowH + 520; panel(c, -480, -H / 2, 960, H, '#0B0B0D', .85, 36);
          car(c, p.view, 0, -H / 2 + 170, p.view === 'side' ? 600 : 300, { shadow: false }); T(c, p.title, 0, -H / 2 + 360, { font: p.font, size: 58, color: p.accent });
          it.forEach(([n, b], i) => { const q = clamp((k.lt - .5 - i * p.gap) / .3, 0, 1); if (!q) return; const y = -H / 2 + 440 + i * rowH; c.save(); c.globalAlpha *= q; c.translate((1 - q) * 60, 0); check(c, 420, y, 34, '#34D399', q); T(c, n || '', 380, y, { font: p.font, size: 42, color: '#fff', align: 'right' }); ltr(c, b || '', -430, y, 'Rubik', 34, p.accent, 'left'); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(-430, y + rowH / 2 - 2, 860, 2); c.restore(); });
          if (p.total) { const q = clamp((k.lt - .6 - it.length * p.gap) / .4, 0, 1); c.save(); c.globalAlpha *= q; T(c, p.total, 0, H / 2 - 50, { font: p.font, size: 52, color: p.accent }); c.restore(); } } },
      fofo_spec: { name: 'بطاقة مواصفات فوفو', cat: CAT, icon: '📋', y: 0.33, dur: 5, sfx: 'pop',
        fields: [['title', 'العنوان', 'text'], ['items', 'المواصفات (أيقونة|القيمة|الوصف)', 'area'], ['view', 'صورة السيارة', 'sel', VIEWS], ['accent', 'اللون', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين البطاقات', 'num', 0.05, 1.5, 0.05]],
        def: { title: 'FJ Cruiser — فوفو', items: '⚙️|4.0L V6|المكينة\n🐎|٢٦٠ حصان|القوة\n⛽|٧٢ لتر|خزان الوقود\n🛞|٣٣ إنش|الكفرات\n⬆️|٢ إنش|الرفع\n🏕️|Alu-Cab|الخيمة', view: 'side', accent: '#E8C38E', font: 'Tajawal', gap: 0.2 },
        draw(c, p, k) { const it = items(p.items).map(r => r.split('|')); const rows = Math.ceil(it.length / 3); car(c, p.view, 0, -330, p.view === 'side' ? 820 : 400); T(c, p.title, 0, -110, { font: p.font, size: 56, color: p.accent, stroke: '#000' });
          it.forEach(([e, v, l], i) => { const q = E.back(clamp((k.lt - .5 - i * p.gap) / .35, 0, 1)); if (q <= 0) return; const x = 310 - (i % 3) * 310, y = 0 + Math.floor(i / 3) * 210; c.save(); c.translate(x, y); c.scale(q, q); panel(c, -145, -20, 290, 190, '#000', .78, 26); emo(c, e || '', 0, 25, 44); T(c, v || '', 0, 88, { font: p.font, size: 44, color: '#fff', maxW: 270 }); T(c, l || '', 0, 140, { font: p.font, size: 30, color: p.accent }); c.restore(); }); } },
      fofo_titleback: { name: 'عنوان ورا سيارتي', cat: CAT, icon: '🅰️', y: 0.33, dur: 4, sfx: 'impact',
        fields: [['text', 'النص الكبير', 'text'], ['view', 'الصورة', 'sel', VIEWS], ['size', 'حجم السيارة', 'num', 300, 1200, 10], ['tsize', 'حجم النص', 'num', 80, 400, 5], ['color', 'لون النص', 'color'], ['outline', 'نص مفرّغ', 'bool'], ['font', 'الخط', FONT]],
        def: { text: 'FJ', view: 'side', size: 900, tsize: 340, color: '#E8C38E', outline: false, font: 'Rubik' },
        draw(c, p, k) { const q = E.out(k.lt / .6), tq = E.out((k.lt - .2) / .8);
          c.save(); c.globalAlpha *= tq; c.direction = /[A-Za-z0-9]/.test(p.text) ? 'ltr' : 'rtl'; c.font = F(p.font, p.tsize); c.textAlign = 'center'; c.textBaseline = 'middle'; const ch2 = p.view === 'side' ? p.size / 2.09 : p.view === 'front' ? p.size : p.size, ty = 40 - ch2 / 2 - p.tsize * .08;
          c.save(); c.translate(0, ty); c.scale(1 + (1 - tq) * .3, 1 + (1 - tq) * .3); if (p.outline) { c.lineWidth = 8; c.strokeStyle = p.color; c.strokeText(p.text, 0, 0); } else { c.fillStyle = p.color; c.fillText(p.text, 0, 0); } c.restore(); c.restore();
          c.save(); c.translate(0, (1 - q) * 120); c.globalAlpha *= q; car(c, p.view, 0, 40, p.size); c.restore(); } },
      fofo_drive: { name: 'سيارتي تعبر الشاشة', cat: CAT, icon: '💨', y: 0.6, dur: 2.5, sfx: 'whoosh',
        fields: [['dir', 'الاتجاه', 'sel', { rl: 'من اليمين لليسار', lr: 'من اليسار لليمين' }], ['size', 'الحجم', 'num', 300, 1500, 10], ['dust', 'غبار', 'bool'], ['blur', 'أثر سرعة', 'bool']],
        def: { dir: 'rl', size: 900, dust: true, blur: true },
        draw(c, p, k) { const u = E.inOut(k.lt / k.d), s = p.dir === 'rl' ? 1 : -1, x = s * (1 - 2 * u) * (540 + p.size / 2 + 50);
          if (p.blur) for (let i = 1; i <= 4; i++) { c.save(); c.globalAlpha *= .12; c.translate(x + s * i * 40, 0); if (s < 0) c.scale(-1, 1); car(c, 'side', 0, 0, p.size, { shadow: false }); c.restore(); }
          c.save(); c.translate(x, Math.sin(k.lt * 22) * 3); if (s < 0) c.scale(-1, 1); const r = car(c, 'side', 0, 0, p.size, { spin: u * (1080 + p.size + 100) / (p.size * .0885) }); if (p.dust) dust(c, r.x + r.w * .98, r.y + r.h * .95, k, 22, '#C9A97A', 1); c.restore(); } },
      fofo_tow: { name: 'قوة السحب', cat: CAT, icon: '🪝', y: 0.33, dur: 4.5, sfx: 'riser',
        fields: [['value', 'قدرة السحب', 'text'], ['label', 'الوصف', 'text'], ['winch', 'قوة الونش', 'text'], ['accent', 'اللون', 'color'], ['size', 'حجم السيارة', 'num', 300, 1200, 10], ['font', 'الخط', FONT]],
        def: { value: '٢٬٢٦٨ كغ', label: 'قدرة السحب', winch: 'ونش Ironman ١٢٬٠٠٠ باوند', accent: '#FF9F0A', size: 760, font: 'Tajawal' },
        draw(c, p, k) { const r = car(c, 'side', 120, 0, p.size); const [hx, hy] = r.P(.995, .74), q = E.out((k.lt - .4) / .8);
          c.strokeStyle = p.accent; c.lineWidth = 10; c.lineCap = 'round'; c.setLineDash([22, 14]); c.lineDashOffset = k.lt * 60; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + 160 * q, hy); c.stroke(); c.setLineDash([]);
          c.fillStyle = p.accent; c.beginPath(); c.moveTo(r.x - 40, r.y + r.h * .5); c.lineTo(r.x - 140, r.y + r.h * .5 - 60); c.lineTo(r.x - 140, r.y + r.h * .5 + 60); c.fill();
          panel(c, -260, r.y - 210, 520, 160, '#000', .82, 30); T(c, p.label, 0, r.y - 170, { font: p.font, size: 38, color: '#bbb' }); T(c, p.value, 0, r.y - 100, { font: p.font, size: 66, color: p.accent });
          if (p.winch) { const wq = clamp((k.lt - 1.2) / .4, 0, 1); c.save(); c.globalAlpha *= wq; T(c, '🪝 ' + p.winch, 0, r.y + r.h + 70, { font: p.font, size: 42, color: '#fff', stroke: '#000' }); c.restore(); } } },
      fofo_solar: { name: 'طاقة اللوح الشمسي', cat: CAT, icon: '☀️', y: 0.34, dur: 5, sfx: 'riser',
        fields: [['watts', 'القدرة', 'text'], ['battery', 'البطارية', 'text'], ['label', 'الوصف', 'text'], ['accent', 'اللون', 'color'], ['size', 'حجم السيارة', 'num', 400, 1300, 10], ['font', 'الخط', FONT]],
        def: { watts: '١٨٠ واط', battery: 'ليثيوم ١٠٠ أمبير', label: 'شحن مجاني من الشمس', accent: '#FFD60A', size: 980, font: 'Tajawal' },
        draw(c, p, k) { const r = car(c, 'top', -150, 0, p.size); const [x0, y0] = r.P(.31, .5), [x1, y1] = r.P(.66, .78); const g = .5 + .5 * Math.sin(k.lt * 4);
          c.strokeStyle = p.accent; c.lineWidth = 6; c.shadowColor = p.accent; c.shadowBlur = 25 * g; c.strokeRect(x0, y0, x1 - x0, y1 - y0); c.shadowBlur = 0; emo(c, '☀️', 300, r.y + 60, 120);
          for (let i = 0; i < 6; i++) { const u = (k.lt * .7 + i / 6) % 1; c.fillStyle = hexA(p.accent, 1 - u); c.beginPath(); c.arc(300 + (x1 - 300) * u, r.y + 100 + (y0 - r.y - 100) * u, 9, 0, TAU); c.fill(); }
          const bx = 300, by = 300; c.strokeStyle = '#fff'; c.lineWidth = 8; rr(c, bx - 80, by - 50, 160, 100, 14); c.stroke(); c.fillStyle = '#fff'; c.fillRect(bx + 80, by - 20, 14, 40); const lv = .3 + .7 * clamp(k.lt / (k.d - .5), 0, 1); c.fillStyle = '#34D399'; c.fillRect(bx - 70, by - 40, 140 * lv, 80);
          for (let i = 0; i < 5; i++) { const u = (k.lt * .8 + i / 5) % 1; c.fillStyle = hexA('#34D399', 1 - u); c.beginPath(); c.arc(x1 + (bx - 80 - x1) * u, y1 + (by - y1) * u, 7, 0, TAU); c.fill(); }
          T(c, p.watts, 300, r.y + 190, { font: p.font, size: 56, color: p.accent, stroke: '#000' }); T(c, p.battery, bx, by + 100, { font: p.font, size: 38, color: '#fff', stroke: '#000' }); if (p.label) T(c, p.label, 0, r.y + r.h + 60, { font: p.font, size: 48, color: '#fff', stroke: '#000' }); } },
      fofo_compare: { name: 'سيارتي مقابل وكالة', cat: CAT, icon: '⚖️', y: 0.33, dur: 5, sfx: 'swipe',
        fields: [['rows', 'المقارنة (البند|وكالة|فوفو)', 'area'], ['accent', 'لون فوفو', 'color'], ['font', 'الخط', FONT], ['gap', 'وقت بين الأسطر', 'num', 0.05, 1.5, 0.05]],
        def: { rows: 'الكفرات|٣٠ إنش|٣٣ إنش\nالارتفاع عن الأرض|٢٤ سم|٢٩ سم\nالوزن|١٬٩٥٠ كغ|٢٬٢٢٠ كغ\nالإضاءة|عادية|LED ٣٠٠٠٠ لومن\nالنوم|—|خيمة سقف', accent: '#E8C38E', font: 'Tajawal', gap: 0.35 },
        draw(c, p, k) { const rs = items(p.rows).map(r => r.split('|')), rowH = 86, H = rs.length * rowH + 420; panel(c, -480, -H / 2, 960, H, '#0B0B0D', .85, 34);
          car(c, 'side', 160, -H / 2 + 130, 420, { shadow: false, alpha: .45, tint: '#9CA3AF' }); car(c, 'side', -230, -H / 2 + 130, 440, { shadow: false }); T(c, 'وكالة', 160, -H / 2 + 270, { font: p.font, size: 40, color: '#9CA3AF' }); T(c, 'فوفو', -230, -H / 2 + 270, { font: p.font, size: 40, color: p.accent });
          rs.forEach(([a, b, d], i) => { const q = clamp((k.lt - .5 - i * p.gap) / .3, 0, 1); if (!q) return; const y = -H / 2 + 360 + i * rowH; c.save(); c.globalAlpha *= q; T(c, a || '', 440, y, { font: p.font, size: 36, color: '#bbb', align: 'right' }); T(c, b || '', 60, y, { font: p.font, size: 38, color: '#9CA3AF' }); T(c, d || '', -280, y, { font: p.font, size: 40, color: p.accent }); c.restore(); }); } }
    };
    // هندسة صورة السيارة (لنقاط التعديل)
    G.FOFO = { carRect: (view, size) => { const im = img(view), ar = im ? im.width / im.height : (view === 'top' ? .44 : view === 'front' ? 1 : 2.09); let w = size, h = size / ar; if (view === 'top' || view === 'shocks') { h = size; w = size * ar; } return { x: -w / 2, y: -h / 2, w, h }; },
      spots: (view, labels, spots) => { const used = new Set(); return items(labels).slice(0, 8).map((s, i) => { const ci = s.search(/[:：]/), kw = ci < 0 ? s : s.slice(0, ci); const sp0 = spotFor(view, kw, used) || [.2 + .6 * rnd(i), .2 + .6 * rnd(i + 3)]; return (spots && spots[i]) || sp0; }); } };
    Object.assign(G.TYPES, N);
    // قسم فوفو أول قسم بالقائمة
    G.CATS = [CAT].concat((G.CATS || []).filter(c => c !== CAT));

    // ================================================================ تنويعات (المجموع ٨٠)
    const P = (id, base, icon, name, over, extra) => { const b = G.TYPES[base]; if (!b) return; G.TYPES[id] = Object.assign({}, b, { name, icon, def: Object.assign({}, b.def, over) }, extra || {}); };
    // دخول السيارة
    P('fofo_hero_l', 'fofo_hero', '🚙', 'سيارتي من اليسار', { enter: 'left' });
    P('fofo_hero_front', 'fofo_hero', '🚙', 'سيارتي من قدام تطلع', { view: 'front', enter: 'rise', size: 720, title: 'FJ Cruiser' });
    P('fofo_hero_top', 'fofo_hero', '🚙', 'سيارتي من فوق زوم', { view: 'top', enter: 'zoom', size: 1000, title: 'فوفو', sub: 'تجهيز كامل للرحلات' });
    P('fofo_hero_drop', 'fofo_hero', '🚙', 'سيارتي تنزل وتنط', { enter: 'drop', title: 'وصلت!', sub: '' });
    P('fofo_hero_fade', 'fofo_hero', '🚙', 'سيارتي تظهر بهدوء', { enter: 'fade', dust: false, lines: false, title: 'FJ Cruiser', accent: '#FFFFFF', font: 'Rubik' });
    P('fofo_hero_small', 'fofo_hero', '🚙', 'سيارتي صغيرة بالزاوية', { size: 420, title: '', sub: '' }, { y: 0.15, x: 0.72 });
    P('fofo_hero_front_zoom', 'fofo_hero', '🚙', 'سيارتي من قدام زوم', { view: 'front', enter: 'zoom', size: 760, title: 'فوفو', sub: 'جاهزة للبر' });
    // شرح القطع
    P('fofo_parts_front', 'fofo_parts', '🧩', 'شرح القطع من قدام', { view: 'front', size: 640, labels: 'لايت: لايت بار LED\nكشاف: كشافات الشيطان\nونش: ونش Ironman\nشاكل: شاكل أحمر\nمصد: مصد Ironman\nضباب: أنوار ضباب' });
    P('fofo_parts_top', 'fofo_parts', '🧩', 'شرح القطع من فوق', { view: 'top', size: 900, labels: 'خيمة: خيمة سقف Alu-Cab\nشمسي: لوح شمسي\nمظلة: مظلة جانبية\nشنطة: شنطة جانبية\nاحتياط: كفر احتياط\nمصد: مصد أمامي' });
    P('fofo_parts_pill', 'fofo_parts', '🧩', 'شرح القطع كبسولات', { style: 'pill', accent: '#E8C38E' });
    P('fofo_parts_glass', 'fofo_parts', '🧩', 'شرح القطع زجاجي', { style: 'glass', view: 'front', size: 760, labels: 'لايت: لايت بار\nخيمة: Alu-Cab\nكشاف: كشافات\nونش: ونش' });
    P('fofo_parts_neon', 'fofo_parts', '🧩', 'شرح القطع نيون', { style: 'neon', accent: '#22D3EE' });
    P('fofo_parts_num', 'fofo_parts', '🧩', 'شرح القطع مرقّم', { style: 'number', labels: 'خيمة: الخيمة\nرف: الرف\nمصد: المصد\nكفر: الكفرات\nدعسة: الدعسات' });
    P('fofo_parts_line', 'fofo_parts', '🧩', 'شرح القطع بخطوط', { style: 'line', accent: '#FFFFFF' });
    P('fofo_parts_wheels', 'fofo_parts', '🛞', 'الكفرات والجنوط', { labels: 'كفر: BFGoodrich KO2 ٣٣ إنش\nجنط: جنوط ROH\nكفر خلفي: نفس المقاس\nاحتياط: احتياط مطابق', accent: '#E8C38E' });
    P('fofo_parts_recovery', 'fofo_parts', '🪢', 'نقاط السحب والإنقاذ', { view: 'front', size: 760, labels: 'شاكل: شاكلات حمراء\nونش: ونش ١٢٠٠٠ باوند\nمصد: مصد يتحمل السحب', accent: '#FF3B30' });
    P('fofo_parts_lights', 'fofo_parts', '💡', 'شرح الإضاءة', { view: 'front', size: 760, labels: 'لايت: لايت بار\nكشاف: كشاف شيطان يمين\nشيطان: كشاف شيطان يسار\nعمود: كشافات العمود\nضباب: ضباب\nفانوس: الأنوار الأصلية', accent: '#FFF4D6', style: 'glass' });
    P('fofo_parts_camp', 'fofo_parts', '🏕️', 'تجهيزات التخييم', { view: 'top', size: 980, labels: 'خيمة: خيمة تنفتح بدقيقة\nمظلة: مظلة ٢.٥ متر\nشمسي: طاقة للثلاجة\nشنطة: عدة التخييم', accent: '#34D399' });
    // أوزان
    P('fofo_weights_light', 'fofo_weights', '⚖️', 'أوزان مختصرة', { items: 'مصد + ونش|105\nخيمة + رف|105\nكفرات|28', title: 'وزن التعديلات' });
    P('fofo_weights_over', 'fofo_weights', '⚠️', 'تحذير وزن زايد', { people: 420, title: 'انتبه للوزن!', accent: '#FF3B30' });
    P('fofo_axle_over', 'fofo_axle', '🏋️', 'محور أمامي ثقيل', { front: 1300, rear: 1150 });
    P('fofo_roof_front', 'fofo_roof', '🏕️', 'حمولة السقف من قدام', { view: 'front', size: 760 });
    P('fofo_payload_full', 'fofo_payload', '🎚️', 'الحمولة قريبة من الحد', { used: 540, label: 'تقريباً وصلنا الحد' });
    // أبعاد وزوايا
    P('fofo_dims_front', 'fofo_dims', '📐', 'أبعاد من قدام', { view: 'front', size: 700 });
    P('fofo_dims_top', 'fofo_dims', '📐', 'أبعاد من فوق', { view: 'top', size: 1000 });
    P('fofo_dims_real', 'fofo_dims', '📐', 'أبعاد على الصورة', { mode: 'real', grid: false, color: '#FFD60A' });
    P('fofo_dims_glow', 'fofo_dims', '📐', 'أبعاد بظل مضيء', { mode: 'glow', color: '#22D3EE' });
    P('fofo_dims_bp_front', 'fofo_dims', '📐', 'مخطط أزرق من قدام', { view: 'front', mode: 'blueprint', size: 700 });
    P('fofo_angles_green', 'fofo_angles', '📏', 'زوايا بالأخضر', { color: '#34D399' });
    P('fofo_tilt_side', 'fofo_tilt', '📐', 'ميلان أمامي (طلعة)', { view: 'side', angle: 22, max: 35, size: 760 });
    P('fofo_tilt_danger', 'fofo_tilt', '⚠️', 'ميلان خطر', { angle: 38, max: 35 });
    P('fofo_tilt_down', 'fofo_tilt', '📐', 'نزلة حادة', { view: 'side', angle: -26, size: 760 });
    // كفرات وماي
    P('fofo_psi_rock', 'fofo_psi', '🛞', 'ضغط للصخر', { to: 22, title: 'للصخور نزّل لـ ٢٢' });
    P('fofo_psi_up', 'fofo_psi', '🛞', 'رجّع الهوا', { from: 16, to: 35, title: 'قبل لا تطلع الخط' });
    P('fofo_psi_bar', 'fofo_psi', '🛞', 'ضغط بالبار', { from: 2.4, to: 1.1, unit: 'bar' });
    P('fofo_psi_mud', 'fofo_psi', '🛞', 'ضغط للطين', { to: 24, title: 'للطين ٢٤ PSI', color: '#A3E635' });
    P('fofo_wading_deep', 'fofo_wading', '🌊', 'خوض عميق', { depth: 0.42, label: 'وصلنا الحد!', water: '#5D4037' });
    P('fofo_wading_flood', 'fofo_wading', '🌊', 'سيل', { depth: 0.22, label: 'سيل خفيف — بهدوء', water: '#8D6E63' });
    // مسح وأنوار
    P('fofo_scan_side', 'fofo_scan', '🛰️', 'مسح من الجنب', { view: 'side', size: 900, labels: 'خيمة Alu-Cab\nرف سقف\nمصد\nشاكل\nكفر BFG\nاحتياط' });
    P('fofo_scan_top', 'fofo_scan', '🛰️', 'مسح من فوق', { view: 'top', size: 980, labels: 'خيمة\nشمسي\nمظلة\nشنطة\nاحتياط', color: '#A3E635' });
    P('fofo_scan_red', 'fofo_scan', '🛰️', 'مسح أحمر', { color: '#FF3B30', title: 'SYSTEM CHECK' });
    P('fofo_lights_bar', 'fofo_lights', '💡', 'اللايت بار بس', { pods: false, heads: false, text: 'لايت بار LED' });
    P('fofo_lights_pods', 'fofo_lights', '😈', 'كشافات الشيطان', { bar: false, heads: false, color: '#FFFFFF', text: 'كشافات الشيطان 😈' });
    P('fofo_lights_amber', 'fofo_lights', '🟠', 'إضاءة صفراء', { color: '#FFB347', text: 'إضاءة صفراء للغبار' });
    // لفّة
    P('fofo_turn_2', 'fofo_turn', '🔄', 'جنب ثم قدام', { order: 'sf' });
    P('fofo_turn_3', 'fofo_turn', '🔄', 'قدام ثم جنب ثم فوق', { order: 'fst', t1: 'الواجهة', t2: 'الجنب', t3: 'السقف' });
    // دفرنس
    P('fofo_lock_front', 'fofo_lock', '🔒', 'قفل أمامي', { mode: 'lockF', title: 'قفل الدفرنس الأمامي', desc: 'للصخور والطلعات القوية' });
    P('fofo_lock_center', 'fofo_lock', '🔒', 'قفل الوسط', { mode: 'lockC', title: 'قفل الدفرنس الوسطي', desc: 'يوزع القوة بالتساوي قدام وورا' });
    P('fofo_lock_all', 'fofo_lock', '🔒', 'كل القفول', { mode: 'all', title: 'كل القفول مفعّلة', desc: 'آخر حل لما تعلق' });
    P('fofo_lock_big', 'fofo_lock', '🔒', 'أيقونة قفل كبيرة', { layout: 'big' });
    P('fofo_lock_dash', 'fofo_lock', '🔒', 'قفل بشكل طبلون', { layout: 'dash', mode: 'lockC2', title: 'DIFF LOCK' });
    P('fofo_lock_big_front', 'fofo_lock', '🔒', 'أيقونة قفل أمامي كبيرة', { layout: 'big', mode: 'lockF', title: 'قفل أمامي', desc: '' });
    // ماركات وقطع
    P('fofo_shocks_simple', 'fofo_shocks', '🟢', 'مساعدات بدون مواصفات', { specs: '', warranty: false });
    P('fofo_brand_glow', 'fofo_brand', '🦾', 'شعار Ironman متوهج', { style: 'glow' });
    P('fofo_brand_pop', 'fofo_brand', '🦾', 'شعار Ironman ينط', { style: 'pop', warranty: true });
    P('fofo_brand_glitch', 'fofo_brand', '🦾', 'شعار Ironman قلتش', { style: 'glitch', sub: '' });
    P('fofo_warranty_big', 'fofo_warranty', '🛡️', 'ضمان كبير بالنص', { size: 480 }, { x: 0.5 });
    P('fofo_product_logo', 'fofo_product', '📦', 'بطاقة شعار Ironman', { part: 'ironman', title: 'Ironman 4x4', specs: 'مصدات وونشات\nمساعدات وتعليق\nضمان ٤ سنوات' });
    P('fofo_product_price', 'fofo_product', '🏷️', 'قطعة مع سعر', { price: '٢٨٠ د.ك' });
    P('fofo_product_custom', 'fofo_product', '📦', 'قطعة من صوري', { part: 'custom', title: 'اسم القطعة', specs: 'ميزة ١\nميزة ٢' });
    P('fofo_build_front', 'fofo_build', '🧰', 'قائمة التجهيز من قدام', { view: 'front' });
    P('fofo_build_prices', 'fofo_build', '🧰', 'قائمة التجهيز بالأسعار', { items: 'خيمة سقف|٩٥٠ د.ك\nمصد + ونش|٧٢٠ د.ك\nمساعدات|٣٨٠ د.ك\nكفرات + جنوط|٦٥٠ د.ك', total: 'المجموع ٢٬٧٠٠ د.ك' });
    P('fofo_spec_front', 'fofo_spec', '📋', 'مواصفات من قدام', { view: 'front' });
    P('fofo_titleback_ar', 'fofo_titleback', '🅰️', 'فوفو ورا السيارة', { text: 'فوفو', font: 'Lalezar', tsize: 300 });
    P('fofo_titleback_outline', 'fofo_titleback', '🅰️', 'نص مفرّغ ورا السيارة', { text: 'OFFROAD', outline: true, tsize: 200, color: '#FFFFFF' });
    P('fofo_titleback_front', 'fofo_titleback', '🅰️', 'عنوان ورا الواجهة', { view: 'front', text: 'FJ', size: 760, tsize: 420 });
    P('fofo_drive_lr', 'fofo_drive', '💨', 'سيارتي تعبر لليمين', { dir: 'lr' });
    P('fofo_drive_clean', 'fofo_drive', '💨', 'سيارتي تعبر بدون غبار', { dust: false, blur: false });
    P('fofo_tow_simple', 'fofo_tow', '🪝', 'قوة السحب بدون ونش', { winch: '' });
    P('fofo_solar_big', 'fofo_solar', '☀️', 'طاقة شمسية مختصرة', { label: '', watts: '٢٠٠ واط' });
    P('fofo_compare_short', 'fofo_compare', '⚖️', 'مقارنة مختصرة', { rows: 'الكفرات|٣٠|٣٣\nالارتفاع|٢٤ سم|٢٩ سم\nالنوم|—|خيمة' });
  }
  if (typeof module === 'object' && module.exports) module.exports = add;
  else self.MontajiGFX.extend(add);
})();
