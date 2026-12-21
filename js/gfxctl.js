/* لقطة — التحكم الكامل: يلقط كل لون وخط ونص مكتوب داخل رسمة أي تصميم، ويبدله وقت الرسم.
   ما يحتاج التصميم نفسه يعرف عنه، فيشتغل على القديم والجديد. */
(function () {
  const G = self.MontajiGFX, CP = CanvasRenderingContext2D.prototype, F = G.H.F;
  let S = null; // حالة العنصر اللي ينرسم الحين (null = بدون تعديل، والرسم يمشي مثل ما هو)
  const h2 = n => n.toString(16).padStart(2, '0');
  const pc = new Map();
  function parse(s) { let r = pc.get(s); if (r) return r; let m;
    if (s[0] === '#') r = [s.slice(1, 7).toLowerCase(), s.length > 7 ? parseInt(s.slice(7, 9), 16) / 255 : 1]; if (s[0] === '#' && s.length < 6) r = [[...s.slice(1, 4)].map(x => x + x).join('').toLowerCase(), 1];
    else if (!r && (m = s.match(/rgba?\(\s*([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?/))) r = [h2(Math.round(+m[1])) + h2(Math.round(+m[2])) + h2(Math.round(+m[3])), m[4] == null ? 1 : +m[4]];
    r = r || ['', 1]; if (pc.size > 4000) pc.clear(); pc.set(s, r); return r; }
  const rgba = (hex, a) => { hex = hex.replace('#', ''); return `rgba(${parseInt(hex.slice(0, 2), 16)},${parseInt(hex.slice(2, 4), 16)},${parseInt(hex.slice(4, 6), 16)},${a})`; };
  const seen = (k, txt, w) => { const o = S.rec; let e = o.get(k); if (!e) o.set(k, e = { n: 0, txt: '' }); e.n += w || 1; if (txt && txt.length > e.txt.length && e.txt.length < 14) e.txt = txt; };
  function paint(c, prop, kind, txt, go) {
    const v = c[prop]; let back = null, sb = null, bl = null, lw = null;
    if (typeof v === 'string') { const [k, a] = parse(v); if (k && a > 0) { if (S.rec) seen(kind + k, txt); const o = S.c[kind + k]; if (o) { back = v; c[prop] = rgba(o, a); } } }
    if (c.shadowBlur > 0 || c.shadowOffsetX || c.shadowOffsetY) { const s = c.shadowColor, [k, a] = parse(s); if (k && a > 0) { if (S.rec) seen('s' + k, ''); const o = S.c['s' + k]; if (o) { sb = s; c.shadowColor = rgba(o, a); } if (S.sh !== 1) { bl = [c.shadowBlur, c.shadowOffsetX, c.shadowOffsetY]; c.shadowBlur *= S.sh; c.shadowOffsetX *= S.sh; c.shadowOffsetY *= S.sh; } } }
    if (prop === 'strokeStyle' && S.lw !== 1) { lw = c.lineWidth; c.lineWidth = lw * S.lw; }
    go(); if (back !== null) c[prop] = back; if (sb !== null) c.shadowColor = sb; if (bl) { c.shadowBlur = bl[0]; c.shadowOffsetX = bl[1]; c.shadowOffsetY = bl[2]; } if (lw !== null) c.lineWidth = lw; }
  [['fill', 'fillStyle'], ['fillRect', 'fillStyle'], ['stroke', 'strokeStyle'], ['strokeRect', 'strokeStyle']].forEach(([m, prop]) => { const o = CP[m]; CP[m] = function (...a) { if (!S) return o.apply(this, a); paint(this, prop, 'f', '', () => o.apply(this, a)); }; });
  // للرسمات اللي تستخدم صورة توهج جاهزة: تسجل لونها وترجع البديل
  G.sub = col => { if (!S || typeof col !== 'string') return col; const [k] = parse(col); if (!k) return col; if (S.rec) seen('f' + k, ''); return S.c['f' + k] || col; };
  const ac = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (p, col) { if (S && typeof col === 'string') { const [k, a] = parse(col); if (k) { if (S.rec && a > 0) seen('f' + k, ''); const o = S.c['f' + k]; if (o) col = rgba(o, a); } } return ac.call(this, p, col); };
  const fc = new Map();
  function font(c) { const f = c.font, m = f.match(/([\d.]+)px\s+"?([^",]+)"?/); if (!m) return null; const fam = m[2].trim(); if (S.rec) S.fonts.set(fam, (S.fonts.get(fam) || 0) + 1);
    const to = S.f[fam] || S.f['*']; if (!to && S.fs === 1) return null; const key = f + '|' + to + '|' + S.fs; let r = fc.get(key); if (!r) { if (fc.size > 3000) fc.clear(); r = to ? F(to, +m[1] * S.fs) : f.replace(m[1] + 'px', +m[1] * S.fs + 'px'); fc.set(key, r); } c.font = r; return f; }
  const words = s => { const r = S.t[s]; return r === undefined ? s : r; };
  [['fillText', 'fillStyle'], ['strokeText', 'strokeStyle']].forEach(([m, prop]) => { const o = CP[m]; CP[m] = function (t, ...a) { if (!S) return o.call(this, t, ...a); t = String(t); const f = font(this); if (S.rec) S.texts.set(t, (S.texts.get(t) || 0) + 1);
    paint(this, prop, 't', t, () => o.call(this, words(t), ...a)); if (f !== null) this.font = f; }; });
  const mt = CP.measureText; CP.measureText = function (t) { if (!S) return mt.call(this, t); const f = font(this), r = mt.call(this, words(String(t))); if (f !== null) this.font = f; return r; };

  const has = o => { for (const k in o) return true; return false; };
  const nudge = hex => { const v = parseInt(String(hex).slice(5, 7), 16); return isNaN(v) ? hex : String(hex).slice(0, 5) + h2(v < 255 ? v + 1 : v - 1); };
  const colorFields = d => (d.fields || []).filter(f => f[2] === 'color').map(f => f[0]);
  const isHex = v => /^#[0-9a-f]{6}$/i.test(v || '');
  // يلف رسمة العنصر: p نسخة خاصة بهالفريم
  G.around = (d, p, go) => { const c = p.__c || {}, on = has(c), prev = S;
    if (!on && !has(p.__f || {}) && !has(p.__t || {}) && (p.__fs || 1) === 1 && (p.__lw ?? 1) === 1 && (p.__sh ?? 1) === 1 && !G.REC) return go();
    if (on) colorFields(d).forEach(f => { const v = p[f]; if (isHex(v)) { const k = v.slice(1).toLowerCase(); if (c['f' + k] || c['t' + k] || c['s' + k]) p[f] = nudge(v); } });
    S = { c, f: p.__f || {}, t: p.__t || {}, fs: p.__fs || 1, lw: p.__lw ?? 1, sh: p.__sh ?? 1, rec: G.REC && G.REC.col, fonts: G.REC && G.REC.fonts, texts: G.REC && G.REC.texts };
    try { go(); } finally { S = prev; } };
  // يفحص تصميم ويرجع كل اللي داخله: ألوان مو موجودة بالخانات، خطوط، ونصوص ثابتة
  const sc = document.createElement('canvas'); sc.width = 108; sc.height = 192; const sx = sc.getContext('2d', { willReadFrequently: true });
  function pass(g, over) { const d = G.TYPES[g.type], R = G.REC = { col: new Map(), fonts: new Map(), texts: new Map() }, p = Object.assign({}, g.p, over, { __c: {}, __f: {}, __t: {} }), dur = g.dur || d.dur;
    const seenAt = new Map(); [.1, .22, .35, .5, .62, .75, .88, .96].forEach(u => { const b = new Map([...R.texts]); sx.clearRect(0, 0, 108, 192); try { G.draw(sx, dur * u, Object.assign({}, g, { os: 0, oe: dur, p }), .1, 'Tajawal'); } catch (e) { sx.setTransform(1, 0, 0, 1, 0, 0); } R.texts.forEach((n, t) => { if (n > (b.get(t) || 0)) seenAt.set(t, (seenAt.get(t) || 0) + 1); }); });
    G.REC = null; R.seenAt = seenAt; return R; }
  G.scan = g => { const d = G.TYPES[g.type]; if (!d) return null; const full = Object.assign({}, d.def, g.p), fl = colorFields(d), ed = G.EDIT; G.EDIT = null;
    const A = pass(g, {}), nu = {}; fl.forEach(f => { if (isHex(full[f])) nu[f] = nudge(full[f]); }); const B = fl.length ? pass(g, nu) : A; G.EDIT = ed;
    const own = new Set(fl.map(f => String(full[f] || '').slice(1).toLowerCase()));
    const cols = [...A.col].filter(([k]) => B.col.has(k) || !own.has(k.slice(1))).map(([k, e]) => ({ k, n: e.n, txt: e.txt, kind: k[0], hex: '#' + k.slice(1) })).sort((a, b) => 'tfs'.indexOf(a.kind) - 'tfs'.indexOf(b.kind) || b.n - a.n);
    const lim = { t: 8, f: 14, s: 4 }, cnt = { t: 0, f: 0, s: 0 }, list = cols.filter(x => ++cnt[x.kind] <= lim[x.kind]);
    const mine = (d.fields || []).filter(f => /text|area/.test(f[2])).map(f => String(full[f[0]] ?? '')).join('\n').replace(/\s+/g, ' ');
    const tx = [...A.seenAt].filter(([t, n]) => n >= 4 && /[A-Za-z\u0600-\u06FF]{2}/.test(t) && !mine.includes(t.trim()) && !t.split(/\s+/).every(w => mine.includes(w))).map(x => x[0]).slice(0, 10);
    return { cols: list, fonts: [...A.fonts].sort((a, b) => b[1] - a[1]).map(x => x[0]).filter(f => G.H.WEIGHTS[f]), texts: tx, fields: fl }; };
  // ألوان جاهزة: توزع اللوحة على كل ألوان التصميم حسب الفاتح والغامق، فيبقى الكلام مقري
  const lum = h => { const n = parseInt(h.slice(1), 16); return .299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255); };
  G.PALS = [['صحراء', ['#1E140C', '#6B4423', '#C98A3E', '#EBC98A', '#FFF6E3']], ['بترول ونحاس', ['#06181C', '#134048', '#B8562A', '#F0A04B', '#FFF1DC']], ['ليل', ['#070B1A', '#1B2A5C', '#4C6FD8', '#A9C1FF', '#F4F7FF']], ['غابة', ['#0C1710', '#24452F', '#5D8A4F', '#C5D59A', '#F7F6E6']], ['أحمر سباق', ['#120606', '#5C0F14', '#D62828', '#FFB3A0', '#FFFFFF']], ['أبيض وأسود', ['#0A0A0A', '#3A3A3A', '#8C8C8C', '#D8D8D8', '#FFFFFF']], ['بحر', ['#04161F', '#0B4A5E', '#1FA3A8', '#9FE3D8', '#F3FFFB']], ['غروب', ['#1C0B1E', '#6A1E4B', '#E0523A', '#FFB35C', '#FFF3D6']], ['ليمون', ['#10130A', '#3C4A12', '#B9D332', '#EAF59A', '#FFFFFF']], ['كراميل', ['#22130B', '#7A4A2B', '#D9A066', '#F2D9B8', '#FFFBF4']]];
  G.palette = (g, i) => { const p = g.p; if (p.__b) { const b = p.__b; Object.keys(b.p).forEach(k => p[k] = b.p[k]); p.__c = b.c; delete p.__b; } if (p.__pal === i || i == null) { delete p.__pal; return; }
    const s = G.scan(g), d = G.TYPES[g.type], full = Object.assign({}, d.def, p); if (!s) return; const b = { p: {}, c: Object.assign({}, p.__c) }, R = G.PALS[i][1], all = [...new Set([...s.fields.map(f => full[f]).filter(isHex), ...s.cols.filter(x => x.kind !== 's').map(x => (p.__c || {})[x.k] || x.hex)].map(x => x.toLowerCase()))].sort((a, c) => lum(a) - lum(c));
    const to = {}; all.forEach((c, j) => { const u = all.length < 2 ? .5 : (lum(c) / 255 * .55 + j / (all.length - 1) * .45); to[c] = R[Math.min(4, Math.max(0, Math.round(u * 4)))]; });
    p.__c = Object.assign({}, p.__c); s.cols.forEach(x => { if (x.kind !== 's') p.__c[x.k] = to[((b.c)[x.k] || x.hex).toLowerCase()]; }); s.fields.forEach(f => { if (isHex(full[f])) { b.p[f] = full[f]; p[f] = to[full[f].toLowerCase()]; } }); p.__b = b; p.__pal = i; };
})();
