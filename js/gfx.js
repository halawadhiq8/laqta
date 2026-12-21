/* مونتاجي — مكتبة الموشن قرافيكس. كل عنصر: خصائص قابلة للتعديل + دالة رسم.
   الرسم بوحدة تصميم 1080×1920، والـ ctx مترجم لمركز العنصر ومكبّر. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MontajiGFX = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const E = {
    out: t => 1 - Math.pow(1 - clamp(t, 0, 1), 3),
    inOut: t => { t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    back: t => { t = clamp(t, 0, 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    elastic: t => { t = clamp(t, 0, 1); if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1; }
  };
  function hexA(hex, a) {
    const h = String(hex || '#000').replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h.slice(0, 6), 16);
    return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
  }
  const WEIGHTS = { 'Tajawal': 800, 'Cairo': 900, 'Almarai': 800, 'Changa': 800, 'Lalezar': 400, 'Marhey': 700, 'Rubik': 900, 'IBM Plex Sans Arabic': 700, 'Reem Kufi': 700, 'El Messiri': 700, 'Noto Kufi Arabic': 900, 'Readex Pro': 700, 'Aref Ruqaa': 700, 'Aref Ruqaa Ink': 700, 'Reem Kufi Fun': 700, 'Reem Kufi Ink': 400, 'Rakkas': 400, 'Jomhuria': 400, 'Katibeh': 400, 'Lemonada': 700, 'Kufam': 800, 'Blaka': 400, 'Blaka Hollow': 400, 'Blaka Ink': 400, 'Gulzar': 400, 'Ruwudu': 700, 'Badeen Display': 400, 'Mirza': 700, 'Amiri': 700, 'Qahiri': 400, 'Alkalami': 400, 'Playpen Sans Arabic': 700, 'Handjet': 700, 'Baloo Bhaijaan 2': 800, 'Harmattan': 700, 'Vibes': 400, 'Noto Nastaliq Urdu': 700, 'Zain': 800, 'Mada': 900, 'Noto Naskh Arabic': 700, 'Vazirmatn': 900 };
  const FIX = { 'Cairo': 'Vazirmatn', 'IBM Plex Sans Arabic': 'Almarai' }; // نقاطهم تطلع غلط بالكانفس
  const F = (font, px) => { font = FIX[font] || font; return `${WEIGHTS[font] || 700} ${px}px "${font}", "Tajawal", sans-serif`; };
  function rr(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r * api.RD, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function lines(c, s, maxW) {
    const out = [];
    String(s || '').split('\n').forEach(par => {
      const ws = par.split(/\s+/).filter(Boolean); let cur = '';
      ws.forEach(w => { const n = cur ? cur + ' ' + w : w; if (cur && c.measureText(n).width > maxW) { out.push(cur); cur = w; } else cur = n; });
      out.push(cur);
    });
    return out;
  }
  function T(c, s, x, y, o) { // نص عربي
    c.save(); c.font = F(o.font, o.size); c.direction = 'rtl'; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
    if (o.shadow) { c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = o.size * 0.25; c.shadowOffsetY = o.size * 0.05; }
    if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.size * 0.14; c.strokeStyle = o.stroke; c.strokeText(s, x, y, o.maxW); c.shadowColor = 'transparent'; }
    c.fillStyle = o.color; c.fillText(s, x, y, o.maxW); c.restore();
  }
  const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  function heart(c, s) { c.beginPath(); c.moveTo(0, s * 0.3); c.bezierCurveTo(-s, -s * 0.4, -s * 0.5, -s, 0, -s * 0.45); c.bezierCurveTo(s * 0.5, -s, s, -s * 0.4, 0, s * 0.3); c.closePath(); }
  function star(c, n, r1, r2) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = i / (n * 2) * Math.PI * 2 - Math.PI / 2; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); }
  function check(c, x, y, s, col, k) { c.save(); c.strokeStyle = col; c.lineWidth = s * 0.18; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    const p = [[x - s * 0.35, y], [x - s * 0.08, y + s * 0.28], [x + s * 0.4, y - s * 0.3]]; c.moveTo(...p[0]);
    if (k < 0.4) c.lineTo(p[0][0] + (p[1][0] - p[0][0]) * k / 0.4, p[0][1] + (p[1][1] - p[0][1]) * k / 0.4);
    else { c.lineTo(...p[1]); const q = (k - 0.4) / 0.6; c.lineTo(p[1][0] + (p[2][0] - p[1][0]) * q, p[1][1] + (p[2][1] - p[1][1]) * q); }
    c.stroke(); c.restore(); }
  function cross(c, x, y, s, col) { c.save(); c.strokeStyle = col; c.lineWidth = s * 0.18; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - s * .3, y - s * .3); c.lineTo(x + s * .3, y + s * .3); c.moveTo(x + s * .3, y - s * .3); c.lineTo(x - s * .3, y + s * .3); c.stroke(); c.restore(); }
  const items = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);

  // الحقول المشتركة لكل نوع
  const COMMON = [
    ['x', 'المكان أفقي', 'num', 0, 1, 0.01], ['y', 'المكان عمودي', 'num', 0, 1, 0.01], ['scale', 'الحجم', 'num', 0.2, 3, 0.05], ['rot', 'الدوران', 'num', -45, 45, 1],
    ['animIn', 'حركة الدخول', 'sel', 'ANIM'], ['animOut', 'حركة الخروج', 'sel', 'ANIM'], ['sfx', '🔊 صوت الدخول', 'sel', 'SFX'], ['sfxOut', '🔊 صوت الخروج', 'sel', 'SFX'], ['sfxVol', '🔊 مستوى الصوت', 'num', 0, 1.5, 0.05]
  ];
  const ANIM = { pop: 'ينط', fade: 'يتلاشى', up: 'يطلع من تحت', down: 'ينزل من فوق', right: 'من اليمين', left: 'من اليسار', zoom: 'زوم', bounce: 'مطاطي', spin: 'يلف', none: 'بدون' };
  const SFX = { auto: 'تلقائي', none: 'بدون', pop: 'بوب', whoosh: 'ووش', swipe: 'سوايب', click: 'كليك', ding: 'دينق', impact: 'ضربة', riser: 'تصاعد',
    t_whoosh_soft: 'ووش ناعم', t_whoosh_hard: 'ووش قوي', t_swish: 'سويش', t_whip: 'ويب سريع', t_impact: 'ضربة سينمائية', t_braam: 'براام', t_subdrop: 'هبوط صب', t_riser: 'رايزر طويل',
    t_reverse_cymbal: 'سيمبال معكوس', t_glitch: 'غلتش', t_shutter: 'شتر كاميرا', t_flash: 'فلاش', t_tapestop: 'توقف شريط', t_projector: 'بروجكتر', t_punch: 'بنش', t_sparkle: 'بريق', t_air: 'هوا' };
  const FONTSEL = 'FONT';

  const TYPES = {
    // ============================== نصوص
    title: { name: 'عنوان كبير', cat: 'نصوص', icon: '🅰️', y: 0.22, dur: 3, sfx: 'pop',
      fields: [['text', 'النص', 'area'], ['font', 'الخط', FONTSEL], ['size', 'حجم الخط', 'num', 40, 200, 2], ['style', 'الشكل', 'sel', { box: 'صندوق', plain: 'بدون خلفية', outline: 'إطار', underline: 'خط تحت', tilt: 'مايل' }],
        ['color', 'لون النص', 'color'], ['bg', 'لون الخلفية', 'color']],
      def: { text: 'أهم ٣ أسباب', font: 'Lalezar', size: 110, style: 'box', color: '#111111', bg: '#FFD60A' },
      draw(c, p, k) {
        c.font = F(p.font, p.size); const L = lines(c, p.text, 920); const lh = p.size * 1.22;
        const w = Math.max(...L.map(l => c.measureText(l).width)), h = L.length * lh, pad = p.size * 0.4;
        if (p.style === 'tilt') c.rotate(-0.06);
        if (p.style === 'box' || p.style === 'tilt') { c.fillStyle = p.bg; rr(c, -w / 2 - pad, -h / 2 - pad * 0.6, w + pad * 2, h + pad * 1.2, p.size * 0.22); c.fill(); }
        if (p.style === 'outline') { c.strokeStyle = p.bg; c.lineWidth = 8; rr(c, -w / 2 - pad, -h / 2 - pad * 0.6, w + pad * 2, h + pad * 1.2, p.size * 0.22); c.stroke(); }
        if (p.style === 'underline') { c.fillStyle = p.bg; c.fillRect(w / 2 - (w + 20) * E.out((k.lt - 0.2) / 0.5), h / 2 + 8, (w + 20) * E.out((k.lt - 0.2) / 0.5), p.size * 0.14); }
        L.forEach((l, i) => T(c, l, 0, -h / 2 + lh * (i + 0.5), { font: p.font, size: p.size, color: p.color, shadow: p.style === 'plain' || p.style === 'underline', stroke: p.style === 'plain' ? '#000' : null }));
      } },
    lower: { name: 'شريط اسم', cat: 'نصوص', icon: '🏷️', y: 0.62, dur: 4, sfx: 'swipe',
      fields: [['name', 'الاسم', 'text'], ['role', 'الوصف', 'text'], ['font', 'الخط', FONTSEL], ['accent', 'لون الشريط', 'color'], ['bg', 'لون اللوحة', 'color'], ['color', 'لون النص', 'color'], ['color2', 'لون الوصف', 'color']],
      def: { name: 'حامد العوضي', role: 'مراجعات وتجهيزات سيارات', font: 'Tajawal', accent: '#FFD60A', bg: '#111111', color: '#FFFFFF', color2: '#C8CCD4' },
      draw(c, p, k) {
        const a = E.out(k.lt / 0.5), b = E.out((k.lt - 0.15) / 0.55);
        c.font = F(p.font, 72); const w1 = c.measureText(p.name).width; c.font = F(p.font, 44); const w2 = c.measureText(p.role).width;
        const W = Math.max(w1, w2) + 120, H = 190;
        c.save(); c.beginPath(); c.rect(W / 2 - W * b, -H / 2, W * b + 30, H); c.clip();
        c.fillStyle = hexA(p.bg, 0.92); rr(c, -W / 2, -H / 2, W, H, 22); c.fill();
        T(c, p.name, W / 2 - 50, -30, { font: p.font, size: 72, color: p.color, align: 'right' });
        T(c, p.role, W / 2 - 50, 50, { font: p.font, size: 44, color: p.color2, align: 'right' });
        c.restore();
        c.fillStyle = p.accent; rr(c, W / 2, -H / 2 + (1 - a) * H / 2, 16, H * a, 8); c.fill();
      } },
    callout: { name: 'فقاعة كلام', cat: 'نصوص', icon: '💬', y: 0.3, x: 0.6, dur: 3, sfx: 'pop',
      fields: [['text', 'النص', 'area'], ['emoji', 'إيموجي', 'text'], ['font', 'الخط', FONTSEL], ['size', 'حجم الخط', 'num', 30, 120, 2], ['bg', 'لون الفقاعة', 'color'], ['color', 'لون النص', 'color'], ['tail', 'الذيل', 'sel', { down: 'تحت يمين', downl: 'تحت يسار', up: 'فوق', none: 'بدون' }]],
      def: { text: 'لا تشتريها رخيصة!', emoji: '💡', font: 'Tajawal', size: 62, bg: '#FFFFFF', color: '#111111', tail: 'down' },
      draw(c, p) {
        c.font = F(p.font, p.size); const s = (p.emoji ? p.emoji + ' ' : '') + p.text; const L = lines(c, s, 760);
        const lh = p.size * 1.25, w = Math.max(...L.map(l => c.measureText(l).width)) + p.size * 1.2, h = L.length * lh + p.size * 0.8;
        c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = p.bg; rr(c, -w / 2, -h / 2, w, h, 34); c.fill();
        if (p.tail !== 'none') { c.beginPath(); const tx = p.tail === 'downl' ? -w / 4 : p.tail === 'up' ? 0 : w / 4, ty = p.tail === 'up' ? -h / 2 : h / 2, d = p.tail === 'up' ? -1 : 1;
          c.moveTo(tx - 30, ty - d * 2); c.lineTo(tx + 30, ty - d * 2); c.lineTo(tx + (p.tail === 'downl' ? -40 : 40), ty + d * 60); c.closePath(); c.fill(); }
        c.shadowColor = 'transparent';
        L.forEach((l, i) => T(c, l, 0, -h / 2 + p.size * 0.4 + lh * (i + 0.5), { font: p.font, size: p.size, color: p.color }));
      } },
    type: { name: 'نص يتكتب', cat: 'نصوص', icon: '⌨️', y: 0.25, dur: 4, sfx: 'click',
      fields: [['text', 'النص', 'area'], ['font', 'الخط', FONTSEL], ['size', 'حجم الخط', 'num', 30, 140, 2], ['speed', 'سرعة الكتابة', 'num', 4, 40, 1], ['color', 'لون النص', 'color'], ['bg', 'لون الخلفية', 'color'], ['bgOn', 'خلفية', 'bool'], ['cursor', 'مؤشر', 'bool']],
      def: { text: 'السبب الأول: البطاريات الرخيصة', font: 'IBM Plex Sans Arabic', size: 70, speed: 18, color: '#FFFFFF', bg: '#000000', bgOn: true, cursor: true },
      draw(c, p, k) {
        const n = Math.floor(k.lt * p.speed), full = String(p.text); const s = full.slice(0, n);
        c.font = F(p.font, p.size); const L = lines(c, full, 900), lh = p.size * 1.3;
        const w = Math.max(...L.map(l => c.measureText(l).width)) + p.size, h = L.length * lh + p.size * 0.6;
        if (p.bgOn) { c.fillStyle = hexA(p.bg, 0.72); rr(c, -w / 2, -h / 2, w, h, 18); c.fill(); }
        let left = s.length, cy = -h / 2 + p.size * 0.3;
        L.forEach((l, i) => { const part = l.slice(0, Math.max(0, left)); left -= l.length + 1;
          T(c, part, w / 2 - p.size * 0.5, cy + lh * (i + 0.5), { font: p.font, size: p.size, color: p.color, align: 'right' });
          if (p.cursor && left < 0 && left > -l.length - 2 && Math.floor(k.lt * 2.5) % 2 === 0) { c.font = F(p.font, p.size); const cw = c.measureText(part).width; c.fillStyle = p.color; c.fillRect(w / 2 - p.size * 0.5 - cw - 10, cy + lh * (i + 0.5) - p.size * 0.5, 6, p.size); left = -999; } });
      } },
    quote: { name: 'اقتباس', cat: 'نصوص', icon: '❝', y: 0.28, dur: 4, sfx: 'whoosh',
      fields: [['text', 'الاقتباس', 'area'], ['author', 'القائل', 'text'], ['font', 'الخط', FONTSEL], ['color', 'لون النص', 'color'], ['accent', 'لون العلامة', 'color'], ['bg', 'لون الخلفية', 'color']],
      def: { text: 'البطارية الرخيصة تكلّفك أكثر', author: 'مجرّب', font: 'El Messiri', color: '#FFFFFF', accent: '#F2B33D', bg: '#000000' },
      draw(c, p, k) {
        c.font = F(p.font, 76); const L = lines(c, p.text, 820), lh = 100; const h = L.length * lh + 200;
        c.fillStyle = hexA(p.bg, 0.6); rr(c, -480, -h / 2, 960, h, 30); c.fill();
        T(c, '❝', 380, -h / 2 + 30, { font: 'Tajawal', size: 180, color: p.accent });
        L.forEach((l, i) => { const a = clamp((k.lt - 0.2 - i * 0.2) / 0.4, 0, 1); c.globalAlpha *= 1; c.save(); c.globalAlpha *= a; T(c, l, 0, -h / 2 + 120 + lh * i, { font: p.font, size: 76, color: p.color }); c.restore(); });
        c.fillStyle = p.accent; c.fillRect(-60, h / 2 - 80, 120 * E.out((k.lt - 0.5) / 0.5), 6);
        T(c, p.author ? '— ' + p.author : '', 0, h / 2 - 40, { font: p.font, size: 44, color: p.accent });
      } },
    burst: { name: 'كلمة انفجار', cat: 'نصوص', icon: '💥', y: 0.3, dur: 2, sfx: 'impact',
      fields: [['text', 'الكلمة', 'text'], ['font', 'الخط', FONTSEL], ['size', 'حجم الخط', 'num', 60, 260, 2], ['color', 'لون الكلمة', 'color'], ['rays', 'لون الأشعة', 'color'], ['stroke', 'لون الإطار', 'color']],
      def: { text: 'خطير!', font: 'Lalezar', size: 170, color: '#FFFFFF', rays: '#FF3B30', stroke: '#000000' },
      draw(c, p, k) {
        const g = E.out(k.lt / 0.5);
        c.save(); c.rotate(k.lt * 0.4); c.fillStyle = p.rays; star(c, 16, 120 + 380 * g, 60 + 200 * g); c.globalAlpha *= 0.9; c.fill(); c.restore();
        const s = 1 + 0.06 * Math.sin(k.lt * 14) * Math.max(0, 1 - k.lt);
        c.scale(s, s); T(c, p.text, 0, 0, { font: p.font, size: p.size, color: p.color, stroke: p.stroke });
      } },

    // ============================== أرقام وبيانات
    counter: { name: 'عدّاد رقم', cat: 'أرقام وبيانات', icon: '🔢', y: 0.25, dur: 3, sfx: 'riser',
      fields: [['from', 'من', 'num', -100000, 100000, 1], ['to', 'إلى', 'num', -100000, 1000000, 1], ['decimals', 'كسور', 'num', 0, 2, 1], ['prefix', 'قبل الرقم', 'text'], ['suffix', 'بعد الرقم', 'text'], ['label', 'الوصف', 'text'],
        ['countDur', 'مدة العد', 'num', 0.3, 5, 0.1], ['font', 'الخط', FONTSEL], ['color', 'لون الرقم', 'color'], ['color2', 'لون الوصف', 'color'], ['glow', 'توهج', 'color']],
      def: { from: 0, to: 90, decimals: 0, prefix: '', suffix: '%', label: 'من المشاكل سببها هذا', countDur: 1.4, font: 'Rubik', color: '#FFD60A', color2: '#FFFFFF', glow: '#FFD60A' },
      draw(c, p, k) {
        const v = p.from + (p.to - p.from) * E.out(k.lt / p.countDur);
        const s = p.prefix + v.toLocaleString('en-US', { minimumFractionDigits: p.decimals, maximumFractionDigits: p.decimals }) + p.suffix;
        c.save(); c.shadowColor = p.glow; c.shadowBlur = 40; c.direction = 'ltr'; c.font = F(p.font, 240); c.textAlign = 'center'; c.textBaseline = 'middle';
        c.lineWidth = 16; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineJoin = 'round'; c.strokeText(s, 0, -20); c.fillStyle = p.color; c.fillText(s, 0, -20); c.restore();
        if (p.label) T(c, p.label, 0, 150, { font: p.font, size: 56, color: p.color2, stroke: '#000' });
      } },
    statbar: { name: 'شريط نسبة', cat: 'أرقام وبيانات', icon: '📊', y: 0.25, dur: 3, sfx: 'swipe',
      fields: [['label', 'الوصف', 'text'], ['value', 'النسبة', 'num', 0, 100, 1], ['font', 'الخط', FONTSEL], ['accent', 'لون التعبئة', 'color'], ['track', 'لون الخلفية', 'color'], ['color', 'لون النص', 'color']],
      def: { label: 'عمر البطارية', value: 75, font: 'Tajawal', accent: '#34D399', track: '#FFFFFF', color: '#FFFFFF' },
      draw(c, p, k) {
        const v = p.value * E.out((k.lt - 0.15) / 1.0), W = 820, H = 64;
        T(c, p.label, W / 2, -80, { font: p.font, size: 58, color: p.color, align: 'right', shadow: true });
        c.save(); c.direction = 'ltr'; T(c, Math.round(v) + '%', -W / 2, -80, { font: p.font, size: 58, color: p.accent, align: 'left', shadow: true }); c.restore();
        c.fillStyle = hexA(p.track, 0.22); rr(c, -W / 2, -H / 2, W, H, H / 2); c.fill();
        c.fillStyle = p.accent; rr(c, W / 2 - W * v / 100, -H / 2, W * v / 100, H, H / 2); c.fill();
      } },
    donut: { name: 'دائرة نسبة', cat: 'أرقام وبيانات', icon: '🍩', y: 0.25, dur: 3, sfx: 'riser',
      fields: [['value', 'النسبة', 'num', 0, 100, 1], ['label', 'الوصف', 'text'], ['font', 'الخط', FONTSEL], ['accent', 'لون الدائرة', 'color'], ['track', 'لون الخلفية', 'color'], ['color', 'لون النص', 'color']],
      def: { value: 90, label: 'السبب الأكبر', font: 'Rubik', accent: '#FF3B30', track: '#FFFFFF', color: '#FFFFFF' },
      draw(c, p, k) {
        const v = p.value * E.out((k.lt - 0.1) / 1.2), R = 200;
        c.lineWidth = 46; c.lineCap = 'round';
        c.strokeStyle = hexA(p.track, 0.2); c.beginPath(); c.arc(0, 0, R, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = p.accent; c.beginPath(); c.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v / 100); c.stroke();
        c.save(); c.direction = 'ltr'; c.font = F(p.font, 120); c.fillStyle = p.color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(Math.round(v) + '%', 0, 0); c.restore();
        if (p.label) T(c, p.label, 0, R + 100, { font: p.font, size: 58, color: p.color, stroke: '#000' });
      } },
    bars: { name: 'أعمدة مقارنة', cat: 'أرقام وبيانات', icon: '📶', y: 0.27, dur: 4, sfx: 'swipe',
      fields: [['items', 'العناصر (اسم:رقم بكل سطر)', 'area'], ['title', 'العنوان', 'text'], ['font', 'الخط', FONTSEL], ['accent', 'لون الأعمدة', 'color'], ['accent2', 'لون الأعلى', 'color'], ['color', 'لون النص', 'color'], ['bg', 'لون اللوحة', 'color']],
      def: { items: 'رخيصة:30\nمتوسطة:60\nأصلية:95', title: 'العمر المتوقع', font: 'Tajawal', accent: '#8C93A3', accent2: '#34D399', color: '#FFFFFF', bg: '#000000' },
      draw(c, p, k) {
        const it = items(p.items).map(s => { const [a, b] = s.split(/[:：]/); return { l: a.trim(), v: parseFloat(b) || 0 }; });
        const mx = Math.max(1, ...it.map(x => x.v)), W = 860, rowH = 110, H = it.length * rowH + (p.title ? 130 : 40);
        c.fillStyle = hexA(p.bg, 0.6); rr(c, -W / 2 - 40, -H / 2, W + 80, H, 30); c.fill();
        let y = -H / 2 + (p.title ? 80 : 30);
        if (p.title) T(c, p.title, 0, y - 10, { font: p.font, size: 56, color: p.color });
        y += p.title ? 50 : 0;
        it.forEach((x, i) => {
          const g = E.out((k.lt - 0.2 - i * 0.18) / 0.8), bw = (W - 260) * x.v / mx * g;
          T(c, x.l, W / 2, y + rowH / 2, { font: p.font, size: 46, color: p.color, align: 'right' });
          c.fillStyle = x.v === mx ? p.accent2 : p.accent; rr(c, W / 2 - 230 - bw, y + rowH / 2 - 28, bw, 56, 14); c.fill();
          c.save(); c.direction = 'ltr'; T(c, String(Math.round(x.v * g)), W / 2 - 250 - bw, y + rowH / 2, { font: p.font, size: 40, color: p.color, align: 'right' }); c.restore();
          y += rowH;
        });
      } },
    timer: { name: 'مؤقت / ساعة', cat: 'أرقام وبيانات', icon: '⏱️', y: 0.22, dur: 5, sfx: 'click',
      fields: [['seconds', 'الثواني', 'num', 1, 3600, 1], ['mode', 'النوع', 'sel', { down: 'تنازلي', up: 'تصاعدي' }], ['label', 'الوصف', 'text'], ['font', 'الخط', FONTSEL], ['accent', 'لون الحلقة', 'color'], ['color', 'لون النص', 'color']],
      def: { seconds: 30, mode: 'down', label: 'بس ٣٠ ثانية', font: 'Rubik', accent: '#22D3EE', color: '#FFFFFF' },
      draw(c, p, k) {
        const fr = clamp(k.lt / Math.max(0.1, k.d), 0, 1), cur = p.mode === 'down' ? p.seconds * (1 - fr) : p.seconds * fr;
        const R = 170; c.lineWidth = 26; c.strokeStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.arc(0, 0, R, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = p.accent; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (p.mode === 'down' ? 1 - fr : fr)); c.stroke();
        const s = Math.ceil(cur), txt = s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : String(s);
        c.save(); c.direction = 'ltr'; c.font = F(p.font, 110); c.fillStyle = p.color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 0); c.restore();
        if (p.label) T(c, p.label, 0, R + 80, { font: p.font, size: 54, color: p.color, stroke: '#000' });
      } },
    countdown: { name: 'عد ٣ ٢ ١', cat: 'أرقام وبيانات', icon: '3️⃣', y: 0.4, dur: 3, sfx: 'click',
      fields: [['from', 'يبدأ من', 'num', 2, 10, 1], ['endText', 'بعد العد', 'text'], ['font', 'الخط', FONTSEL], ['color', 'لون الرقم', 'color'], ['accent', 'لون الدائرة', 'color']],
      def: { from: 3, endText: 'يلا!', font: 'Lalezar', color: '#FFFFFF', accent: '#FF3B30' },
      draw(c, p, k) {
        const n = p.from + 1, step = k.d / n, i = Math.min(n - 1, Math.floor(k.lt / step)), q = (k.lt - i * step) / step;
        const s = i < p.from ? String(p.from - i) : p.endText, sc = 0.6 + 0.4 * E.back(q / 0.4);
        c.globalAlpha *= clamp((1 - q) * 4, 0, 1);
        c.fillStyle = p.accent; c.beginPath(); c.arc(0, 0, 230 * sc, 0, Math.PI * 2); c.fill();
        c.scale(sc, sc); T(c, s, 0, 10, { font: p.font, size: 230, color: p.color });
      } },

    // ============================== قوائم ومقارنات
    list: { name: 'قائمة نقاط', cat: 'قوائم ومقارنات', icon: '✅', y: 0.3, dur: 5, sfx: 'pop',
      fields: [['title', 'العنوان', 'text'], ['items', 'العناصر (كل سطر نقطة)', 'area'], ['mark', 'العلامة', 'sel', { check: '✓ صح', number: '١ ٢ ٣ أرقام', cross: '✗ غلط', dot: '● نقطة' }], ['gap', 'وقت بين كل نقطة', 'num', 0.1, 2, 0.05],
        ['font', 'الخط', FONTSEL], ['accent', 'لون العلامة', 'color'], ['color', 'لون النص', 'color'], ['bg', 'لون اللوحة', 'color'], ['bgOn', 'لوحة خلفية', 'bool']],
      def: { title: 'أسباب انفجار البطارية', items: 'بطاريات رخيصة\nشاحن غلط\nالحرارة', mark: 'check', gap: 0.5, font: 'Tajawal', accent: '#34D399', color: '#FFFFFF', bg: '#000000', bgOn: true },
      draw(c, p, k) {
        const it = items(p.items), rowH = 104, W = 860, H = it.length * rowH + (p.title ? 130 : 50);
        if (p.bgOn) { c.fillStyle = hexA(p.bg, 0.62); rr(c, -W / 2 - 30, -H / 2, W + 60, H, 30); c.fill(); }
        let y = -H / 2 + 30;
        if (p.title) { T(c, p.title, W / 2 - 10, y + 40, { font: p.font, size: 62, color: p.accent, align: 'right' }); y += 110; }
        it.forEach((s, i) => {
          const q = clamp((k.lt - 0.25 - i * p.gap) / 0.35, 0, 1); if (q <= 0) { y += rowH; return; }
          c.save(); c.globalAlpha *= q; c.translate((1 - E.out(q)) * -60, 0);
          const mx = W / 2 - 40, my = y + rowH / 2;
          if (p.mark === 'check') { c.fillStyle = hexA(p.accent, 0.2); c.beginPath(); c.arc(mx, my, 36, 0, Math.PI * 2); c.fill(); check(c, mx, my, 60, p.accent, q); }
          else if (p.mark === 'cross') { c.fillStyle = hexA(p.accent, 0.2); c.beginPath(); c.arc(mx, my, 36, 0, Math.PI * 2); c.fill(); cross(c, mx, my, 60, p.accent); }
          else if (p.mark === 'number') { c.fillStyle = p.accent; c.beginPath(); c.arc(mx, my, 38, 0, Math.PI * 2); c.fill(); T(c, String(i + 1), mx, my + 4, { font: p.font, size: 50, color: '#111' }); }
          else { c.fillStyle = p.accent; c.beginPath(); c.arc(mx, my, 14, 0, Math.PI * 2); c.fill(); }
          T(c, s, W / 2 - 110, my, { font: p.font, size: 54, color: p.color, align: 'right', maxW: W - 140 });
          c.restore(); y += rowH;
        });
      } },
    compare: { name: 'مقارنة صح وغلط', cat: 'قوائم ومقارنات', icon: '⚖️', y: 0.3, dur: 5, sfx: 'swipe',
      fields: [['rightTitle', 'عنوان اليمين', 'text'], ['rightItems', 'نقاط اليمين', 'area'], ['leftTitle', 'عنوان اليسار', 'text'], ['leftItems', 'نقاط اليسار', 'area'],
        ['font', 'الخط', FONTSEL], ['good', 'لون اليمين', 'color'], ['bad', 'لون اليسار', 'color'], ['color', 'لون النص', 'color'], ['bg', 'لون اللوحة', 'color']],
      def: { rightTitle: 'أصلية', rightItems: 'حماية من الحرارة\nعمر أطول\nضمان', leftTitle: 'رخيصة', leftItems: 'بدون حماية\nتنتفخ بسرعة\nخطر', font: 'Tajawal', good: '#34D399', bad: '#FF5A4F', color: '#FFFFFF', bg: '#000000' },
      draw(c, p, k) {
        const R = items(p.rightItems), L = items(p.leftItems), n = Math.max(R.length, L.length), rowH = 86, H = n * rowH + 160, CW = 440;
        [[1, p.rightTitle, R, p.good, true], [-1, p.leftTitle, L, p.bad, false]].forEach(([side, title, arr, col, good], si) => {
          const q = E.out((k.lt - si * 0.25) / 0.5); if (q <= 0) return;
          c.save(); c.globalAlpha *= q; c.translate(side * (CW / 2 + 12) + side * (1 - q) * 80, 0);
          c.fillStyle = hexA(p.bg, 0.62); rr(c, -CW / 2, -H / 2, CW, H, 26); c.fill();
          c.fillStyle = col; rr(c, -CW / 2, -H / 2, CW, 110, 26); c.fill(); c.fillRect(-CW / 2, -H / 2 + 80, CW, 30);
          T(c, title, 0, -H / 2 + 56, { font: p.font, size: 60, color: '#111' });
          arr.forEach((s, i) => { const qi = clamp((k.lt - 0.5 - si * 0.25 - i * 0.3) / 0.3, 0, 1); if (!qi) return;
            const y = -H / 2 + 150 + rowH * i + rowH / 2; c.save(); c.globalAlpha *= qi;
            good ? check(c, CW / 2 - 44, y, 42, col, qi) : cross(c, CW / 2 - 44, y, 42, col);
            T(c, s, CW / 2 - 80, y, { font: p.font, size: 42, color: p.color, align: 'right', maxW: CW - 110 }); c.restore(); });
          c.restore();
        });
      } },
    steps: { name: 'خطوات أفقية', cat: 'قوائم ومقارنات', icon: '➡️', y: 0.25, dur: 5, sfx: 'pop',
      fields: [['items', 'الخطوات (كل سطر خطوة)', 'area'], ['font', 'الخط', FONTSEL], ['accent', 'لون الدوائر', 'color'], ['color', 'لون النص', 'color'], ['line', 'لون الخط', 'color']],
      def: { items: 'اشتري أصلي\nاشحن صح\nبعيد عن الشمس', font: 'Tajawal', accent: '#FFD60A', color: '#FFFFFF', line: '#FFFFFF' },
      draw(c, p, k) {
        const it = items(p.items), n = Math.max(1, it.length), W = 860, sp = n > 1 ? W / (n - 1) : 0;
        const prog = E.inOut((k.lt - 0.2) / (0.5 * n));
        c.strokeStyle = hexA(p.line, 0.35); c.lineWidth = 10; c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(-W / 2, 0); c.stroke();
        c.strokeStyle = p.accent; c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2 - W * prog, 0); c.stroke();
        it.forEach((s, i) => { const x = n > 1 ? W / 2 - sp * i : 0, q = clamp((k.lt - 0.2 - i * 0.5) / 0.35, 0, 1);
          c.save(); c.translate(x, 0); const sc = 0.4 + 0.6 * E.back(q); c.scale(sc, sc); c.globalAlpha *= clamp(q * 3, 0, 1);
          c.fillStyle = p.accent; c.beginPath(); c.arc(0, 0, 58, 0, Math.PI * 2); c.fill(); T(c, String(i + 1), 0, 6, { font: p.font, size: 64, color: '#111' }); c.restore();
          c.save(); c.globalAlpha *= q; T(c, s, x, 120, { font: p.font, size: 44, color: p.color, maxW: Math.max(220, sp - 20), stroke: '#000' }); c.restore(); });
      } },

    // ============================== إشارات وتنبيه
    arrow: { name: 'سهم', cat: 'إشارات وتنبيه', icon: '↘️', y: 0.45, x: 0.35, dur: 2.5, sfx: 'swipe',
      fields: [['style', 'الشكل', 'sel', { curve: 'منحني', straight: 'مستقيم', hand: 'مرسوم باليد' }], ['length', 'الطول', 'num', 100, 900, 10], ['bend', 'الانحناء', 'num', -1, 1, 0.05], ['thick', 'السماكة', 'num', 4, 40, 1], ['color', 'اللون', 'color'], ['flip', 'عكس الاتجاه', 'bool'], ['text', 'نص عند البداية', 'text'], ['font', 'الخط', FONTSEL]],
      def: { flip: false, style: 'curve', length: 380, bend: 0.35, thick: 16, color: '#FFD60A', text: '', font: 'Marhey' },
      draw(c, p, k) {
        if (p.flip) c.scale(-1, 1);
        const L = p.length, q = E.out(k.lt / 0.6), b = p.style === 'straight' ? 0 : p.bend;
        const pt = u => { const x = -L / 2 + L * u, y = -Math.sin(u * Math.PI) * L * b * 0.5; const j = p.style === 'hand' ? (rnd(Math.floor(u * 20)) - 0.5) * 6 : 0; return [x, y + j]; };
        c.strokeStyle = p.color; c.fillStyle = p.color; c.lineWidth = p.thick; c.lineCap = 'round'; c.lineJoin = 'round';
        c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40 * q; const [x, y] = pt(u); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
        const [x1, y1] = pt(q), [x0, y0] = pt(Math.max(0, q - 0.03)); const a = Math.atan2(y1 - y0, x1 - x0), s = p.thick * 3;
        c.beginPath(); c.moveTo(x1 + Math.cos(a) * s * 0.4, y1 + Math.sin(a) * s * 0.4); c.lineTo(x1 + Math.cos(a + 2.5) * s, y1 + Math.sin(a + 2.5) * s); c.lineTo(x1 + Math.cos(a - 2.5) * s, y1 + Math.sin(a - 2.5) * s); c.closePath(); c.fill();
        if (p.text) { if (p.flip) c.scale(-1, 1); T(c, p.text, p.flip ? L / 2 : -L / 2, 60, { font: p.font, size: 54, color: p.color, stroke: '#000' }); }
      } },
    circle: { name: 'تحديد بالدائرة', cat: 'إشارات وتنبيه', icon: '⭕', y: 0.5, dur: 2.5, sfx: 'swipe',
      fields: [['shape', 'الشكل', 'sel', { circle: 'دائرة', rect: 'مربع', underline: 'خط تحت', x: 'علامة ✗' }], ['w', 'العرض', 'num', 60, 1000, 10], ['h', 'الارتفاع', 'num', 40, 1000, 10], ['thick', 'السماكة', 'num', 4, 40, 1], ['color', 'اللون', 'color'], ['hand', 'مرسوم باليد', 'bool']],
      def: { shape: 'circle', w: 420, h: 300, thick: 14, color: '#FF3B30', hand: true },
      draw(c, p, k) {
        const q = E.inOut(k.lt / 0.7); c.strokeStyle = p.color; c.lineWidth = p.thick; c.lineCap = 'round'; c.lineJoin = 'round';
        const j = i => p.hand ? (rnd(i) - 0.5) * p.thick * 0.8 : 0;
        c.beginPath();
        if (p.shape === 'circle') { const N = 60, end = 1.12 * q; for (let i = 0; i <= N * end; i++) { const a = -Math.PI * 0.6 + i / N * Math.PI * 2, r = 1 + (p.hand ? 0.04 * Math.sin(i * 0.3) + i / N * 0.05 : 0); const x = Math.cos(a) * p.w / 2 * r + j(i), y = Math.sin(a) * p.h / 2 * r + j(i + 99); i ? c.lineTo(x, y) : c.moveTo(x, y); } }
        else if (p.shape === 'rect') { const P = [[-p.w / 2, -p.h / 2], [p.w / 2, -p.h / 2], [p.w / 2, p.h / 2], [-p.w / 2, p.h / 2], [-p.w / 2, -p.h / 2]]; let left = q * 4; c.moveTo(...P[0]); for (let i = 0; i < 4 && left > 0; i++) { const f = Math.min(1, left); c.lineTo(P[i][0] + (P[i + 1][0] - P[i][0]) * f + j(i), P[i][1] + (P[i + 1][1] - P[i][1]) * f + j(i + 5)); left -= 1; } }
        else if (p.shape === 'underline') { c.moveTo(p.w / 2, 0); for (let i = 1; i <= 20 * q; i++) c.lineTo(p.w / 2 - p.w * i / 20, Math.sin(i * 0.8) * (p.hand ? 6 : 0)); }
        else { const a = Math.min(1, q * 2), b = Math.max(0, q * 2 - 1); c.moveTo(-p.w / 2, -p.h / 2); c.lineTo(-p.w / 2 + p.w * a, -p.h / 2 + p.h * a); if (b) { c.moveTo(p.w / 2, -p.h / 2); c.lineTo(p.w / 2 - p.w * b, -p.h / 2 + p.h * b); } }
        c.stroke();
      } },
    emoji: { name: 'إيموجي', cat: 'إشارات وتنبيه', icon: '🔥', y: 0.3, x: 0.75, dur: 2, sfx: 'pop',
      fields: [['char', 'الإيموجي', 'text'], ['size', 'الحجم', 'num', 60, 500, 5], ['wiggle', 'يهتز', 'bool']],
      def: { char: '🔥', size: 220, wiggle: true },
      draw(c, p, k) {
        if (p.wiggle) c.rotate(Math.sin(k.lt * 9) * 0.12);
        c.font = `${p.size}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.char, 0, 0);
      } },
    warning: { name: 'تحذير', cat: 'إشارات وتنبيه', icon: '⚠️', y: 0.22, dur: 3, sfx: 'impact',
      fields: [['text', 'النص', 'text'], ['font', 'الخط', FONTSEL], ['accent', 'لون التحذير', 'color'], ['color', 'لون النص', 'color'], ['blink', 'يومض', 'bool']],
      def: { text: 'انتبه!', font: 'Lalezar', accent: '#FFD60A', color: '#FFFFFF', blink: true },
      draw(c, p, k) {
        const pulse = p.blink ? 1 + 0.06 * Math.sin(k.lt * 10) : 1;
        c.save(); c.scale(pulse, pulse); c.translate(0, -60);
        c.fillStyle = p.accent; c.strokeStyle = '#111'; c.lineWidth = 14; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(0, -150); c.lineTo(160, 120); c.lineTo(-160, 120); c.closePath(); c.fill(); c.stroke();
        T(c, '!', 0, 30, { font: 'Rubik', size: 190, color: '#111' }); c.restore();
        if (p.text) T(c, p.text, 0, 170, { font: p.font, size: 110, color: p.color, stroke: '#000' });
      } },
    pin: { name: 'دبوس موقع', cat: 'إشارات وتنبيه', icon: '📍', y: 0.3, dur: 3, sfx: 'pop',
      fields: [['text', 'النص', 'text'], ['font', 'الخط', FONTSEL], ['accent', 'لون الدبوس', 'color'], ['bg', 'لون الشريط', 'color'], ['color', 'لون النص', 'color']],
      def: { text: 'الكويت', font: 'Tajawal', accent: '#FF3B30', bg: '#FFFFFF', color: '#111111' },
      draw(c, p, k) {
        const drop = E.elastic(k.lt / 0.8);
        c.save(); c.translate(0, -(1 - drop) * 300);
        c.fillStyle = p.accent; c.beginPath(); c.arc(0, -120, 70, Math.PI * 0.85, Math.PI * 0.15); c.lineTo(0, 0); c.closePath(); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -120, 28, 0, Math.PI * 2); c.fill(); c.restore();
        c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 6, 40 * drop, 12 * drop, 0, 0, Math.PI * 2); c.fill();
        const q = E.out((k.lt - 0.5) / 0.4); if (q <= 0 || !p.text) return;
        c.font = F(p.font, 60); const w = c.measureText(p.text).width + 70;
        c.save(); c.globalAlpha *= q; c.fillStyle = p.bg; rr(c, -w / 2, 40, w, 96, 48); c.fill(); T(c, p.text, 0, 90, { font: p.font, size: 60, color: p.color }); c.restore();
      } },
    price: { name: 'سعر / خصم', cat: 'إشارات وتنبيه', icon: '🏷️', y: 0.28, x: 0.7, dur: 3, sfx: 'ding',
      fields: [['text', 'النص الكبير', 'text'], ['sub', 'النص الصغير', 'text'], ['shape', 'الشكل', 'sel', { star: 'نجمة', tag: 'بطاقة سعر', round: 'دائرة' }], ['font', 'الخط', FONTSEL], ['bg', 'لون الشكل', 'color'], ['color', 'لون النص', 'color']],
      def: { text: '٣٠٪', sub: 'خصم', shape: 'star', font: 'Lalezar', bg: '#FF3B30', color: '#FFFFFF' },
      draw(c, p, k) {
        c.rotate(-0.12 + Math.sin(k.lt * 3) * 0.03);
        c.fillStyle = p.bg; c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 30;
        if (p.shape === 'star') { star(c, 14, 230, 190); c.fill(); }
        else if (p.shape === 'round') { c.beginPath(); c.arc(0, 0, 210, 0, Math.PI * 2); c.fill(); }
        else { c.beginPath(); c.moveTo(-280, -120); c.lineTo(180, -120); c.lineTo(280, 0); c.lineTo(180, 120); c.lineTo(-280, 120); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#fff'; c.beginPath(); c.arc(180, 0, 22, 0, Math.PI * 2); c.fill(); }
        c.shadowColor = 'transparent';
        T(c, p.text, p.shape === 'tag' ? -40 : 0, p.sub ? 20 : 0, { font: p.font, size: 130, color: p.color });
        if (p.sub) T(c, p.sub, p.shape === 'tag' ? -40 : 0, -85, { font: p.font, size: 58, color: p.color });
      } },

    // ============================== تفاعل ودعوة
    follow: { name: 'زر تابعني', cat: 'تفاعل ودعوة', icon: '➕', y: 0.87, dur: 3.5, sfx: 'click',
      fields: [['handle', 'الحساب', 'text'], ['text', 'نص الزر', 'text'], ['done', 'بعد الضغط', 'text'], ['font', 'الخط', FONTSEL], ['accent', 'لون الزر', 'color'], ['bg', 'لون اللوحة', 'color'], ['color', 'لون النص', 'color']],
      def: { handle: '@handle', text: 'تابعني', done: 'تمت المتابعة ✓', font: 'Tajawal', accent: '#FF3B5C', bg: '#FFFFFF', color: '#111111' },
      draw(c, p, k) {
        const clicked = k.lt > 1.4, W = 760, H = 160;
        c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 30; c.fillStyle = p.bg; rr(c, -W / 2, -H / 2, W, H, 80); c.fill(); c.shadowColor = 'transparent';
        c.fillStyle = p.accent; c.beginPath(); c.arc(W / 2 - 80, 0, 56, 0, Math.PI * 2); c.fill(); T(c, '👤', W / 2 - 80, 4, { font: 'Tajawal', size: 56, color: '#fff' });
        c.save(); c.direction = 'ltr'; c.font = F(p.font, 54); c.fillStyle = p.color; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText(p.handle, W / 2 - 160, 0, 300); c.restore();
        const bs = k.lt > 1.25 && k.lt < 1.45 ? 0.9 : 1;
        c.save(); c.translate(-W / 2 + 150, 0); c.scale(bs, bs); c.fillStyle = clicked ? '#E6E8EC' : p.accent; rr(c, -130, -50, 260, 100, 50); c.fill();
        T(c, clicked ? p.done : p.text, 0, 3, { font: p.font, size: clicked ? 34 : 46, color: clicked ? '#111' : '#fff', maxW: 240 }); c.restore();
        const cq = E.inOut((k.lt - 0.5) / 0.75); if (k.lt < 2.2) { c.save(); c.translate(-W / 2 + 150 + (1 - cq) * 300, 40 + (1 - cq) * 200); c.scale(bs, bs);
          c.fillStyle = '#fff'; c.strokeStyle = '#111'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 80); c.lineTo(22, 60); c.lineTo(40, 96); c.lineTo(54, 88); c.lineTo(36, 54); c.lineTo(64, 52); c.closePath(); c.fill(); c.stroke(); c.restore(); }
      } },
    social: { name: 'لايك وحفظ', cat: 'تفاعل ودعوة', icon: '❤️', y: 0.85, dur: 3, sfx: 'pop',
      fields: [['text', 'النص', 'text'], ['font', 'الخط', FONTSEL], ['c1', 'لون القلب', 'color'], ['c2', 'لون الحفظ', 'color'], ['c3', 'لون المشاركة', 'color'], ['color', 'لون النص', 'color']],
      def: { text: 'لايك وحفظ عشان ترجع له', font: 'Tajawal', c1: '#FF3B5C', c2: '#FFD60A', c3: '#22D3EE', color: '#FFFFFF' },
      draw(c, p, k) {
        [[-230, p.c1, 'heart'], [0, p.c2, 'save'], [230, p.c3, 'share']].forEach(([x, col, kind], i) => {
          const q = E.back(clamp((k.lt - i * 0.2) / 0.4, 0, 1)); if (q <= 0) return;
          c.save(); c.translate(x, -40); c.scale(q, q); c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.arc(0, 0, 95, 0, Math.PI * 2); c.fill(); c.fillStyle = col;
          if (kind === 'heart') { c.translate(0, 18); heart(c, 62); c.fill(); }
          else if (kind === 'save') { c.beginPath(); c.moveTo(-38, -50); c.lineTo(38, -50); c.lineTo(38, 52); c.lineTo(0, 22); c.lineTo(-38, 52); c.closePath(); c.fill(); }
          else { c.beginPath(); c.moveTo(-48, 10); c.lineTo(52, -44); c.lineTo(18, 50); c.lineTo(4, 16); c.closePath(); c.fill(); }
          c.restore();
        });
        const q = clamp((k.lt - 0.7) / 0.3, 0, 1); if (q && p.text) { c.save(); c.globalAlpha *= q; T(c, p.text, 0, 120, { font: p.font, size: 54, color: p.color, stroke: '#000' }); c.restore(); }
      } },
    cta: { name: 'زر دعوة', cat: 'تفاعل ودعوة', icon: '👆', y: 0.88, dur: 3, sfx: 'ding',
      fields: [['text', 'النص', 'text'], ['font', 'الخط', FONTSEL], ['size', 'حجم الخط', 'num', 30, 120, 2], ['bg', 'لون الزر', 'color'], ['color', 'لون النص', 'color'], ['pulse', 'نبض', 'bool']],
      def: { text: 'الرابط بالبايو 👆', font: 'Tajawal', size: 64, bg: '#FFD60A', color: '#111111', pulse: true },
      draw(c, p, k) {
        const s = p.pulse ? 1 + 0.04 * Math.sin(k.lt * 7) : 1; c.scale(s, s);
        c.font = F(p.font, p.size); const w = c.measureText(p.text).width + p.size * 1.6, h = p.size * 2;
        if (p.pulse) { const r = (k.lt * 1.2) % 1; c.strokeStyle = hexA(p.bg, 1 - r); c.lineWidth = 8; rr(c, -w / 2 - r * 40, -h / 2 - r * 40, w + r * 80, h + r * 80, h); c.stroke(); }
        c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 30; c.fillStyle = p.bg; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.shadowColor = 'transparent';
        T(c, p.text, 0, 4, { font: p.font, size: p.size, color: p.color });
      } },

    // ============================== مؤثرات الشاشة (تغطي الشاشة كاملة)
    letterbox: { name: 'أشرطة سينمائية', cat: 'مؤثرات الشاشة', icon: '🎞️', full: true, still: true, dur: 4, sfx: 'none',
      fields: [['height', 'سماكة الشريط', 'num', 40, 500, 10], ['color', 'اللون', 'color']], def: { height: 220, color: '#000000' },
      draw(c, p, k) { const h = p.height * E.inOut(Math.min(k.lt, k.d - k.lt) / 0.5); c.fillStyle = p.color; c.fillRect(0, 0, 1080, h); c.fillRect(0, 1920 - h, 1080, h); } },
    vignette: { name: 'تعتيم الأطراف', cat: 'مؤثرات الشاشة', icon: '🌑', full: true, still: true, dur: 4, sfx: 'none',
      fields: [['strength', 'القوة', 'num', 0.1, 1, 0.05], ['color', 'اللون', 'color']], def: { strength: 0.6, color: '#000000' },
      draw(c, p) { const g = c.createRadialGradient(540, 860, 300, 540, 960, 1150); g.addColorStop(0, hexA(p.color, 0)); g.addColorStop(1, hexA(p.color, p.strength)); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); } },
    frame: { name: 'إطار ملوّن', cat: 'مؤثرات الشاشة', icon: '🖼️', full: true, still: true, dur: 4, sfx: 'none',
      fields: [['width', 'السماكة', 'num', 6, 80, 2], ['radius', 'الزوايا', 'num', 0, 120, 2], ['color', 'اللون', 'color'], ['glow', 'توهج', 'bool']], def: { width: 22, radius: 60, color: '#FFD60A', glow: true },
      draw(c, p) { c.strokeStyle = p.color; c.lineWidth = p.width; if (p.glow) { c.shadowColor = p.color; c.shadowBlur = 40; } rr(c, 30, 30, 1020, 1860, p.radius); c.stroke(); } },
    leak: { name: 'تسريب ضوء', cat: 'مؤثرات الشاشة', icon: '🌅', full: true, dur: 2, sfx: 'whoosh',
      fields: [['color', 'اللون', 'color'], ['color2', 'اللون الثاني', 'color'], ['strength', 'القوة', 'num', 0.1, 1, 0.05]], def: { color: '#FF8A3D', color2: '#FFD60A', strength: 0.7 },
      draw(c, p, k) { const u = k.lt / k.d, x = -300 + 1700 * u; c.globalCompositeOperation = 'lighter';
        [[x, 600, p.color], [x - 400, 1300, p.color2]].forEach(([cx, cy, col]) => { const g = c.createRadialGradient(cx, cy, 0, cx, cy, 900); g.addColorStop(0, hexA(col, p.strength * Math.sin(u * Math.PI))); g.addColorStop(1, hexA(col, 0)); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); }); } },
    glitch: { name: 'قلتش', cat: 'مؤثرات الشاشة', icon: '📺', full: true, dur: 0.6, sfx: 'click',
      fields: [['amount', 'القوة', 'num', 0.1, 1, 0.05], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color']], def: { amount: 0.6, c1: '#FF2D55', c2: '#22D3EE' },
      draw(c, p, k) { const f = Math.floor(k.lt * 24); for (let i = 0; i < 14 * p.amount; i++) { const y = rnd(f * 31 + i) * 1920, h = 8 + rnd(f * 7 + i) * 90, x = (rnd(f + i * 3) - 0.5) * 200;
        c.fillStyle = hexA(i % 2 ? p.c1 : p.c2, 0.35 + rnd(i + f) * 0.3); c.fillRect(x, y, 1080, h); }
        c.fillStyle = 'rgba(255,255,255,.06)'; for (let y = 0; y < 1920; y += 8) c.fillRect(0, y, 1080, 2); } },
    rec: { name: 'كاميرا REC', cat: 'مؤثرات الشاشة', icon: '🔴', full: true, dur: 4, sfx: 'none',
      fields: [['color', 'اللون', 'color'], ['label', 'النص', 'text']], def: { color: '#FFFFFF', label: 'REC' },
      draw(c, p, k) { c.strokeStyle = p.color; c.lineWidth = 8; const m = 70, L = 110;
        [[m, m, 1, 1], [1080 - m, m, -1, 1], [m, 1920 - m, 1, -1], [1080 - m, 1920 - m, -1, -1]].forEach(([x, y, sx, sy]) => { c.beginPath(); c.moveTo(x, y + sy * L); c.lineTo(x, y); c.lineTo(x + sx * L, y); c.stroke(); });
        if (Math.floor(k.lt * 2) % 2 === 0) { c.fillStyle = '#FF3B30'; c.beginPath(); c.arc(m + 70, m + 70, 22, 0, Math.PI * 2); c.fill(); }
        c.save(); c.direction = 'ltr'; c.font = F('Rubik', 48); c.fillStyle = p.color; c.textBaseline = 'middle'; c.fillText(p.label, m + 110, m + 72);
        const s = Math.floor(k.t); c.textAlign = 'right'; c.fillText(`00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, 1080 - m - 30, m + 72); c.restore(); } },
    flash: { name: 'فلاش', cat: 'مؤثرات الشاشة', icon: '⚡', full: true, dur: 0.35, sfx: 'impact',
      fields: [['color', 'اللون', 'color']], def: { color: '#FFFFFF' },
      draw(c, p, k) { c.fillStyle = hexA(p.color, 0.9 * (1 - k.lt / k.d)); c.fillRect(0, 0, 1080, 1920); } }
  };

  function make(type, at) {
    const d = TYPES[type];
    return { id: 'g' + Math.random().toString(36).slice(2, 8), type, at, dur: d.dur || 3, x: d.x ?? 0.5, y: d.y ?? 0.3, scale: 1, rot: 0,
      animIn: d.full ? 'fade' : d.anim || 'pop', animOut: d.full ? 'fade' : 'fade', sfx: 'auto', p: JSON.parse(JSON.stringify(d.def)) };
  }

  // يرسم عنصر واحد عند الزمن t (زمن الإخراج). U = مقياس الكانفس
  function draw(ctx, t, g, U, font) {
    const d = TYPES[g.type]; if (!d) return;
    const lt = t - g.os, dur = g.oe - g.os; if (lt < 0 || lt > dur) return;
    const p = Object.assign({}, d.def, g.p); if (p.font === 'CAPTION' || !p.font) p.font = font || p.font;
    const k = { lt: d.full ? Math.min(dur, lt * (g.spd || 1)) : lt * (g.spd || 1), d: dur, t }, sx = p.__sx || 1, sy = p.__sy || 1; api.RD = p.__rd ?? 1;
    const go = () => { if (sx !== 1 || sy !== 1) { if (d.full) { ctx.translate(540, 960); ctx.scale(sx, sy); ctx.translate(-540, -960); } else ctx.scale(sx, sy); } if (api.around) api.around(d, p, () => d.draw(ctx, p, k)); else d.draw(ctx, p, k); api.RD = 1; }; api.CUR = p; api.NOW = k.lt;
    const ia = 0.38, oa = 0.3, iq = clamp(lt / ia, 0, 1), oq = clamp((dur - lt) / oa, 0, 1);
    ctx.save(); ctx.scale(U, U);
    if (d.full) {
      if (api.EDIT === g.id && ctx.getTransform) api.HMAT = { id: g.id, m: ctx.getTransform(), p };
      let a = 1; if (g.animIn !== 'none') a *= g.animIn === 'fade' || true ? E.out(iq) : 1; if (g.animOut !== 'none') a *= E.out(oq);
      ctx.globalAlpha = a * (g.op == null ? 1 : g.op); go(); ctx.restore(); return;
    }
    let tx = 0, ty = 0, sc = 1, rot = 0, al = 1;
    const apply = (an, q) => {
      switch (an) {
        case 'pop': sc *= 0.5 + 0.5 * E.back(q); al *= clamp(q * 3, 0, 1); break;
        case 'fade': al *= E.out(q); break;
        case 'up': ty += (1 - E.out(q)) * 260; al *= clamp(q * 2, 0, 1); break;
        case 'down': ty -= (1 - E.out(q)) * 260; al *= clamp(q * 2, 0, 1); break;
        case 'right': tx += (1 - E.out(q)) * 700; al *= clamp(q * 2, 0, 1); break;
        case 'left': tx -= (1 - E.out(q)) * 700; al *= clamp(q * 2, 0, 1); break;
        case 'zoom': sc *= 1 + (1 - E.out(q)) * 1.5; al *= E.out(q); break;
        case 'bounce': sc *= E.elastic(q); break;
        case 'spin': rot += (1 - E.out(q)) * -1.2; sc *= 0.3 + 0.7 * E.out(q); al *= clamp(q * 2, 0, 1); break;
      }
    };
    if (iq < 1) apply(g.animIn || 'pop', g.animIn === 'bounce' ? clamp(lt / 0.75, 0, 1) : iq);
    if (oq < 1) apply(g.animOut || 'fade', oq);
    let gx = g.x, gy = g.y, ts = 1;
    if (g.track && api.TL && api.TL.trackAt) { const tr = api.TL.trackAt(g.track, t); if (tr) { gx = tr.x + (g.tdx || 0); gy = tr.y + (g.tdy || 0); if (g.tscale && g.tw0) ts = tr.w / g.tw0; } }
    ctx.translate(gx * 1080 + tx, gy * 1920 + ty); if (ts !== 1) ctx.scale(ts, ts); ctx.rotate((g.rot || 0) * Math.PI / 180 + rot); ctx.scale((g.scale || 1) * sc, (g.scale || 1) * sc);
    ctx.globalAlpha = al * (g.op == null ? 1 : g.op);
    if (api.EDIT === g.id && ctx.getTransform) api.HMAT = { id: g.id, m: ctx.getTransform(), p };
    go();
    ctx.restore();
  }
  // هل العنصر ثابت بهاللحظة (عشان نعيد استخدام الفريم بالتصدير)
  function still(t, g) { const d = TYPES[g.type]; if (!d || !d.still) return false; const ok = typeof d.still === 'function' ? d.still(g) : true; return ok && t - g.os > 0.55 && g.oe - t > 0.55; }
  function sfxOf(g) { const n = g.sfx && g.sfx !== 'auto' ? g.sfx : (TYPES[g.type] || {}).sfx || 'pop'; return n === 'none' ? null : n; }

  const H = { clamp, E, hexA, F, rr, lines, T, rnd, heart, star, check, cross, items, WEIGHTS };
  const api = { RD: 1, TYPES, COMMON, ANIM, SFX, H, make, draw, still, sfxOf };
  // المكتبة الإضافية (gfx2.js) تسجّل أنواعها هنا
  api.extend = fn => fn(api);
  if (typeof module === 'object' && module.exports) { for (const f of ['./gfx2.js', './gfx3.js', './gfx4.js', './gfx5.js', './gfx6.js', './gfx7.js']) { try { require(f)(api); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } } }
  return api;
});
