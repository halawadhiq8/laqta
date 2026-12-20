/* مونتاجي — المكتبة العملاقة: أنواع إضافية للموشن قرافيكس والمؤثرات والانتقالات.
   تنضاف على MontajiGFX.TYPES. كل نوع: حقول قابلة للتعديل + دالة رسم بوحدة 1080×1920 (الأصل = مركز العنصر، إلا full). */
(function () {
  function add(G) {
    const { clamp, E, hexA, F, rr, lines, T, rnd, heart, star, check, cross, items } = G.H;
    const FONT = 'FONT';
    const TAU = Math.PI * 2;
    const CAT = { text: 'نصوص وعناوين', data: 'أرقام وبيانات', list: 'قوائم ومقارنات', sign: 'إشارات وتنبيه', cta: 'تفاعل ودعوة', mg: 'موشن قرافيكس', fx: 'مؤثرات FX', tr: 'انتقالات' };
    // نوحّد أسماء الأقسام القديمة
    const REN = { 'نصوص': CAT.text, 'مؤثرات الشاشة': CAT.fx };
    Object.values(G.TYPES).forEach(d => { if (REN[d.cat]) d.cat = REN[d.cat]; });
    const pair = s => { const i = String(s).search(/[:：|]/); return i < 0 ? [String(s).trim(), ''] : [String(s).slice(0, i).trim(), String(s).slice(i + 1).trim()]; };
    const ltr = (c, s, x, y, font, size, color, align) => { c.save(); c.direction = 'ltr'; c.font = F(font, size); c.fillStyle = color; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore(); };
    const panel = (c, x, y, w, h, col, a, r) => { c.fillStyle = hexA(col, a == null ? 0.65 : a); rr(c, x, y, w, h, r == null ? 28 : r); c.fill(); };
    const emojiAt = (c, s, x, y, size) => { c.save(); c.font = `${size}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore(); };

    const N = {
      // ====================================================== نصوص وعناوين
      neon: { name: 'نص نيون', cat: CAT.text, icon: '💡', y: 0.22, dur: 3, sfx: 'click',
        fields: [['text', 'النص', 'area'], ['font', 'الخط', FONT], ['size', 'حجم الخط', 'num', 40, 220, 2], ['color', 'لون النيون', 'color'], ['core', 'لون القلب', 'color'], ['flicker', 'يرمش بالبداية', 'bool']],
        def: { text: 'افتح عيونك', font: 'Changa', size: 120, color: '#FF2DAA', core: '#FFFFFF', flicker: true },
        draw(c, p, k) {
          let a = 1; if (p.flicker && k.lt < 0.7) a = rnd(Math.floor(k.lt * 22)) > 0.45 ? 1 : 0.15;
          c.globalAlpha *= a; c.font = F(p.font, p.size); const L = lines(c, p.text, 940), lh = p.size * 1.2;
          L.forEach((l, i) => { const y = -L.length * lh / 2 + lh * (i + .5);
            c.save(); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = p.color;
            c.shadowBlur = 50; c.lineWidth = p.size * 0.08; c.strokeStyle = p.color; c.strokeText(l, 0, y); c.shadowBlur = 20; c.fillStyle = p.core; c.fillText(l, 0, y); c.restore(); });
        } },
      gradient: { name: 'عنوان متدرّج', cat: CAT.text, icon: '🌈', y: 0.22, dur: 3, sfx: 'whoosh',
        fields: [['text', 'النص', 'area'], ['font', 'الخط', FONT], ['size', 'حجم الخط', 'num', 40, 240, 2], ['c1', 'اللون ١', 'color'], ['c2', 'اللون ٢', 'color'], ['shine', 'لمعة', 'bool'], ['stroke', 'إطار', 'color']],
        def: { text: 'أقوى بطارية', font: 'Lalezar', size: 150, c1: '#FFD60A', c2: '#FF3B30', shine: true, stroke: '#000000' },
        draw(c, p, k) {
          c.font = F(p.font, p.size); const L = lines(c, p.text, 960), lh = p.size * 1.15, w = Math.max(...L.map(l => c.measureText(l).width));
          const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, p.c2); g.addColorStop(1, p.c1);
          L.forEach((l, i) => { const y = -L.length * lh / 2 + lh * (i + .5);
            c.save(); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
            c.lineWidth = p.size * 0.12; c.strokeStyle = p.stroke; c.strokeText(l, 0, y); c.fillStyle = g; c.fillText(l, 0, y);
            if (p.shine) { const sx = -w / 2 - 200 + ((k.lt * 700) % (w + 600)); const sg = c.createLinearGradient(sx - 80, 0, sx + 80, 0);
              sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.75)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
              c.globalCompositeOperation = 'source-atop'; c.fillStyle = sg; c.fillText(l, 0, y); }
            c.restore(); });
        } },
      reveal: { name: 'نص يكشفه شريط', cat: CAT.text, icon: '▬', y: 0.24, dur: 3, sfx: 'swipe',
        fields: [['text', 'النص', 'area'], ['font', 'الخط', FONT], ['size', 'حجم الخط', 'num', 40, 200, 2], ['color', 'لون النص', 'color'], ['bar', 'لون الشريط', 'color']],
        def: { text: 'السبب الثاني', font: 'Cairo', size: 110, color: '#FFFFFF', bar: '#FFD60A' },
        draw(c, p, k) {
          c.font = F(p.font, p.size); const w = c.measureText(p.text).width + 40, h = p.size * 1.3;
          const a = E.inOut(k.lt / 0.35), b = E.inOut((k.lt - 0.35) / 0.35);
          if (b > 0) { c.save(); c.beginPath(); c.rect(w / 2 - w * b, -h / 2, w * b, h); c.clip(); T(c, p.text, 0, 0, { font: p.font, size: p.size, color: p.color, shadow: true }); c.restore(); }
          c.fillStyle = p.bar; const x0 = w / 2 - w * a, x1 = w / 2 - w * b; if (x1 > x0) c.fillRect(x0, -h / 2, x1 - x0, h);
        } },
      stacked: { name: 'عنوان بطبقات', cat: CAT.text, icon: '🗂️', y: 0.24, dur: 3.5, sfx: 'pop',
        fields: [['top', 'السطر الصغير فوق', 'text'], ['main', 'العنوان الكبير', 'text'], ['bottom', 'السطر تحت', 'text'], ['font', 'الخط', FONT], ['color', 'لون العنوان', 'color'], ['accent', 'لون الصغير', 'color'], ['line', 'لون الخط', 'color']],
        def: { top: 'لا تشتري قبل ما تعرف', main: '٣ أسرار', bottom: 'عن بطاريات الليثيوم', font: 'Lalezar', color: '#FFFFFF', accent: '#FFD60A', line: '#FFD60A' },
        draw(c, p, k) {
          const q = i => clamp((k.lt - i * 0.15) / 0.35, 0, 1);
          [[p.top, -150, 54, p.accent, 0], [p.main, 0, 190, p.color, 1], [p.bottom, 150, 54, p.accent, 2]].forEach(([s, y, sz, col, i]) => {
            if (!s) return; const a = E.out(q(i)); c.save(); c.globalAlpha *= a; c.translate(0, (1 - a) * 40); T(c, s, 0, y, { font: p.font, size: sz, color: col, stroke: '#000' }); c.restore(); });
          const lw = 500 * E.out((k.lt - 0.4) / 0.5); c.fillStyle = p.line; c.fillRect(-lw / 2, 100, lw, 8);
        } },
      marker: { name: 'تظليل بالقلم', cat: CAT.text, icon: '🖍️', y: 0.24, dur: 3, sfx: 'swipe',
        fields: [['text', 'النص', 'area'], ['font', 'الخط', FONT], ['size', 'حجم الخط', 'num', 40, 200, 2], ['color', 'لون النص', 'color'], ['marker', 'لون القلم', 'color']],
        def: { text: 'أهم معلومة', font: 'Marhey', size: 110, color: '#111111', marker: '#FFE14D' },
        draw(c, p, k) {
          c.font = F(p.font, p.size); const L = lines(c, p.text, 900), lh = p.size * 1.35;
          L.forEach((l, i) => { const w = c.measureText(l).width + 40, y = -L.length * lh / 2 + lh * (i + .5), q = E.inOut((k.lt - i * 0.25) / 0.45);
            c.save(); c.fillStyle = p.marker; c.beginPath(); c.moveTo(w / 2, y - p.size * .45); c.lineTo(w / 2 - w * q, y - p.size * .5); c.lineTo(w / 2 - w * q, y + p.size * .48); c.lineTo(w / 2, y + p.size * .52); c.fill(); c.restore();
            T(c, l, 0, y, { font: p.font, size: p.size, color: p.color }); });
        } },
      wordbox: { name: 'كلمات بصناديق', cat: CAT.text, icon: '🔲', y: 0.24, dur: 3.5, sfx: 'pop',
        fields: [['text', 'النص', 'area'], ['font', 'الخط', FONT], ['size', 'حجم الخط', 'num', 40, 160, 2], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['color', 'لون النص', 'color'], ['gap', 'وقت بين الكلمات', 'num', 0.05, 1, 0.05]],
        def: { text: 'لا تشتري البطارية الرخيصة', font: 'Cairo', size: 90, c1: '#FF3B30', c2: '#111111', color: '#FFFFFF', gap: 0.18 },
        draw(c, p, k) {
          c.font = F(p.font, p.size); const ws = String(p.text).split(/\s+/).filter(Boolean), pad = p.size * .3, lh = p.size * 1.55;
          const rows = []; let row = [], rw = 0;
          ws.forEach(w => { const ww = c.measureText(w).width + pad * 2; if (row.length && rw + ww > 940) { rows.push([row, rw]); row = []; rw = 0; } row.push([w, ww]); rw += ww + 14; });
          if (row.length) rows.push([row, rw]);
          let n = 0;
          rows.forEach(([r, w], ri) => { let x = w / 2; const y = -rows.length * lh / 2 + lh * (ri + .5);
            r.forEach(([s, ww]) => { const q = E.back(clamp((k.lt - n * p.gap) / 0.3, 0, 1)); x -= ww;
              if (q > 0) { c.save(); c.translate(x + ww / 2, y); c.scale(q, q); c.rotate((n % 2 ? 1 : -1) * 0.04); c.fillStyle = n % 2 ? p.c2 : p.c1; rr(c, -ww / 2, -p.size * .65, ww, p.size * 1.3, 14); c.fill();
                T(c, s, 0, 4, { font: p.font, size: p.size, color: p.color }); c.restore(); }
              x -= 14; n++; }); });
        } },
      kinetic: { name: 'كلمات تنط وحدة وحدة', cat: CAT.text, icon: '💬', y: 0.3, dur: 3.5, sfx: 'pop',
        fields: [['text', 'النص', 'area'], ['font', 'الخط', FONT], ['size', 'حجم الخط', 'num', 40, 240, 2], ['color', 'لون النص', 'color'], ['accent', 'لون الكلمة الأخيرة', 'color'], ['gap', 'وقت بين الكلمات', 'num', 0.05, 1, 0.05]],
        def: { text: 'ركّز معي زين', font: 'Lalezar', size: 170, color: '#FFFFFF', accent: '#FFD60A', gap: 0.3 },
        draw(c, p, k) {
          const ws = String(p.text).split(/\s+/).filter(Boolean), lh = p.size * 1.05;
          ws.forEach((w, i) => { const q = E.back(clamp((k.lt - i * p.gap) / 0.3, 0, 1)); if (q <= 0) return;
            c.save(); c.translate(0, -ws.length * lh / 2 + lh * (i + .5)); c.scale(q, q); c.rotate((i % 2 ? 1 : -1) * 0.03);
            T(c, w, 0, 0, { font: p.font, size: p.size, color: i === ws.length - 1 ? p.accent : p.color, stroke: '#000' }); c.restore(); });
        } },
      outline: { name: 'نص إطار يتعبّى', cat: CAT.text, icon: '🅾️', y: 0.24, dur: 3, sfx: 'whoosh',
        fields: [['text', 'النص', 'area'], ['font', 'الخط', FONT], ['size', 'حجم الخط', 'num', 40, 240, 2], ['color', 'اللون', 'color']],
        def: { text: 'الحقيقة', font: 'Rubik', size: 180, color: '#FFFFFF' },
        draw(c, p, k) {
          c.save(); c.direction = 'rtl'; c.font = F(p.font, p.size); c.textAlign = 'center'; c.textBaseline = 'middle';
          c.lineWidth = 6; c.strokeStyle = p.color; c.setLineDash([2000]); c.lineDashOffset = 2000 * (1 - E.out(k.lt / 0.8)); c.strokeText(p.text, 0, 0);
          c.globalAlpha *= clamp((k.lt - 0.6) / 0.4, 0, 1); c.fillStyle = p.color; c.fillText(p.text, 0, 0); c.restore();
        } },
      chapter: { name: 'بطاقة فصل', cat: CAT.text, icon: '🔖', y: 0.3, dur: 3, sfx: 'impact',
        fields: [['num', 'الرقم', 'text'], ['title', 'العنوان', 'text'], ['sub', 'الوصف', 'text'], ['font', 'الخط', FONT], ['accent', 'لون الرقم', 'color'], ['color', 'لون النص', 'color']],
        def: { num: '01', title: 'البطاريات الرخيصة', sub: 'السبب الأول', font: 'Cairo', accent: '#FFD60A', color: '#FFFFFF' },
        draw(c, p, k) {
          const a = E.out(k.lt / 0.5);
          c.save(); c.direction = 'ltr'; c.font = F('Rubik', 300); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 6; c.strokeStyle = hexA(p.accent, a); c.strokeText(p.num, 0, -110 + (1 - a) * 60); c.restore();
          c.fillStyle = p.accent; c.fillRect(-200 * a, 60, 400 * a, 8);
          const b = E.out((k.lt - .25) / .4); c.save(); c.globalAlpha *= b;
          T(c, p.sub, 0, 20, { font: p.font, size: 50, color: p.accent }); T(c, p.title, 0, 150, { font: p.font, size: 90, color: p.color, stroke: '#000' }); c.restore();
        } },
      ticker: { name: 'شريط أخبار متحرك', cat: CAT.text, icon: '📰', y: 0.86, dur: 6, sfx: 'none',
        fields: [['label', 'العنوان', 'text'], ['text', 'النص المتحرك', 'area'], ['font', 'الخط', FONT], ['accent', 'لون العنوان', 'color'], ['bg', 'لون الشريط', 'color'], ['color', 'لون النص', 'color'], ['speed', 'السرعة', 'num', 50, 600, 10]],
        def: { label: 'عاجل', text: 'بطاريات الليثيوم الرخيصة سبب رئيسي للحرائق • انتبه وأنت تشتري • اشتر من شركات معروفة', font: 'Tajawal', accent: '#FF3B30', bg: '#111111', color: '#FFFFFF', speed: 220 },
        draw(c, p, k) {
          const H = 100, a = E.out(k.lt / 0.4);
          c.save(); c.translate(0, (1 - a) * 200); c.fillStyle = hexA(p.bg, .9); c.fillRect(-540, -H / 2, 1080, H);
          c.save(); c.beginPath(); c.rect(-540, -H / 2, 1080 - 250, H); c.clip();
          c.font = F(p.font, 50); const w = c.measureText(p.text).width + 200, off = (k.lt * p.speed) % w;
          for (let x = -540 + off - w; x < 540; x += w) T(c, p.text, x + w - 100, 2, { font: p.font, size: 50, color: p.color, align: 'right' });
          c.restore(); c.fillStyle = p.accent; c.fillRect(540 - 250, -H / 2, 250, H); T(c, p.label, 540 - 125, 2, { font: p.font, size: 56, color: '#fff' }); c.restore();
        } },
      breaking: { name: 'بانر عاجل', cat: CAT.text, icon: '🚨', y: 0.2, dur: 3.5, sfx: 'impact',
        fields: [['label', 'الكلمة', 'text'], ['text', 'العنوان', 'area'], ['font', 'الخط', FONT], ['accent', 'لون الكلمة', 'color'], ['bg', 'لون اللوحة', 'color'], ['color', 'لون النص', 'color']],
        def: { label: 'عاجل', text: 'بطارية تنفجر بسيارة!', font: 'Cairo', accent: '#FF3B30', bg: '#FFFFFF', color: '#111111' },
        draw(c, p, k) {
          const a = E.out(k.lt / .35), b = E.out((k.lt - .2) / .4);
          c.font = F(p.font, 70); const L = lines(c, p.text, 820), h = L.length * 90 + 60;
          c.save(); c.translate((1 - b) * -1100, 0); panel(c, -480, 0, 960, h, p.bg, .97, 18); L.forEach((l, i) => T(c, l, 440, 45 + 90 * i + 30, { font: p.font, size: 70, color: p.color, align: 'right' })); c.restore();
          c.save(); c.translate((1 - a) * 1100, 0); c.rotate(-0.04); c.fillStyle = p.accent; rr(c, 120, -90, 360, 110, 14); c.fill();
          if (Math.floor(k.lt * 3) % 2 === 0) { c.fillStyle = '#fff'; c.beginPath(); c.arc(430, -35, 14, 0, TAU); c.fill(); }
          T(c, p.label, 280, -32, { font: p.font, size: 66, color: '#fff' }); c.restore();
        } },
      glitchtext: { name: 'نص قلتش', cat: CAT.text, icon: '👾', y: 0.24, dur: 2.5, sfx: 'click',
        fields: [['text', 'النص', 'text'], ['font', 'الخط', FONT], ['size', 'حجم الخط', 'num', 40, 240, 2], ['color', 'لون النص', 'color'], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['amount', 'القوة', 'num', 0, 1, 0.05]],
        def: { text: 'خطأ فادح', font: 'Rubik', size: 160, color: '#FFFFFF', c1: '#FF2D55', c2: '#22D3EE', amount: 0.6 },
        draw(c, p, k) {
          const f = Math.floor(k.lt * 18), j = (rnd(f) - .5) * 30 * p.amount, on = rnd(f * 3) < .5 || k.lt < .4;
          c.save(); c.globalCompositeOperation = 'lighter';
          if (on) { T(c, p.text, j - 8, 0, { font: p.font, size: p.size, color: hexA(p.c1, .9) }); T(c, p.text, -j + 8, 0, { font: p.font, size: p.size, color: hexA(p.c2, .9) }); }
          c.restore(); T(c, p.text, 0, 0, { font: p.font, size: p.size, color: p.color });
          if (on) { c.save(); c.beginPath(); const y = (rnd(f + 9) - .5) * p.size; c.rect(-540, y, 1080, 18 + rnd(f + 1) * 30); c.clip(); T(c, p.text, j * 3, 0, { font: p.font, size: p.size, color: p.c2 }); c.restore(); }
        } },
      question: { name: 'سؤال كبير', cat: CAT.text, icon: '❓', y: 0.26, dur: 3, sfx: 'ding',
        fields: [['text', 'السؤال', 'area'], ['font', 'الخط', FONT], ['accent', 'لون علامة السؤال', 'color'], ['color', 'لون النص', 'color'], ['bg', 'لون اللوحة', 'color']],
        def: { text: 'تعرف ليش البطارية تنتفخ؟', font: 'Cairo', accent: '#FFD60A', color: '#FFFFFF', bg: '#000000' },
        draw(c, p, k) {
          c.font = F(p.font, 70); const L = lines(c, p.text, 780), h = L.length * 92 + 120;
          panel(c, -460, -h / 2, 920, h, p.bg, .6, 30);
          const q = E.elastic(k.lt / .8); c.save(); c.translate(380, -h / 2); c.rotate(.2 - (1 - q) * .6); c.scale(q, q);
          c.fillStyle = p.accent; c.beginPath(); c.arc(0, 0, 80, 0, TAU); c.fill(); T(c, '؟', 0, 8, { font: 'Rubik', size: 110, color: '#111' }); c.restore();
          L.forEach((l, i) => T(c, l, 0, -h / 2 + 90 + 92 * i, { font: p.font, size: 70, color: p.color }));
        } },
      hashtag: { name: 'هاشتاق', cat: CAT.text, icon: '#️⃣', y: 0.3, dur: 3, sfx: 'pop',
        fields: [['text', 'الكلمة', 'text'], ['font', 'الخط', FONT], ['bg', 'لون الخلفية', 'color'], ['color', 'لون النص', 'color']],
        def: { text: 'بطاريات_الليثيوم', font: 'Tajawal', bg: '#5AA9FF', color: '#FFFFFF' },
        draw(c, p) { const s = '#' + String(p.text).replace(/^#/, ''); c.font = F(p.font, 64); const w = c.measureText(s).width + 80; c.fillStyle = p.bg; rr(c, -w / 2, -55, w, 110, 55); c.fill(); T(c, s, 0, 4, { font: p.font, size: 64, color: p.color }); } },

      // ====================================================== أرقام وبيانات
      line: { name: 'رسم بياني خطّي', cat: CAT.data, icon: '📈', y: 0.27, dur: 4, sfx: 'riser',
        fields: [['title', 'العنوان', 'text'], ['values', 'القيم (بفواصل)', 'text'], ['labels', 'التسميات (بفواصل)', 'text'], ['font', 'الخط', FONT], ['accent', 'لون الخط', 'color'], ['color', 'لون النص', 'color'], ['bg', 'لون اللوحة', 'color']],
        def: { title: 'حرارة البطارية', values: '20,25,32,45,70,95', labels: 'د١,د٢,د٣,د٤,د٥,د٦', font: 'Tajawal', accent: '#FF3B30', color: '#FFFFFF', bg: '#000000' },
        draw(c, p, k) {
          const v = String(p.values).split(/[,،]/).map(Number).filter(x => !isNaN(x)), lb = String(p.labels).split(/[,،]/);
          if (v.length < 2) return; const W = 820, H = 420, mx = Math.max(...v), mn = Math.min(0, ...v);
          panel(c, -470, -H / 2 - 120, 940, H + 230, p.bg, .62, 30); if (p.title) T(c, p.title, 0, -H / 2 - 60, { font: p.font, size: 56, color: p.color });
          const X = i => W / 2 - W * i / (v.length - 1), Y = x => H / 2 - (x - mn) / (mx - mn || 1) * H;
          c.strokeStyle = 'rgba(255,255,255,.15)'; c.lineWidth = 2; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(-W / 2, -H / 2 + H * i / 4); c.lineTo(W / 2, -H / 2 + H * i / 4); c.stroke(); }
          const q = E.inOut((k.lt - .2) / 1.4) * (v.length - 1);
          c.save(); c.beginPath(); c.moveTo(X(0), H / 2); for (let i = 0; i <= q; i++) c.lineTo(X(i), Y(v[i]));
          const fi = Math.floor(q), fr = q - fi; let ex = X(fi), ey = Y(v[fi]); if (fi < v.length - 1) { ex = X(fi) + (X(fi + 1) - X(fi)) * fr; ey = Y(v[fi]) + (Y(v[fi + 1]) - Y(v[fi])) * fr; c.lineTo(ex, ey); }
          c.lineTo(ex, H / 2); c.closePath(); const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, hexA(p.accent, .45)); g.addColorStop(1, hexA(p.accent, 0)); c.fillStyle = g; c.fill(); c.restore();
          c.strokeStyle = p.accent; c.lineWidth = 10; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); c.moveTo(X(0), Y(v[0]));
          for (let i = 1; i <= fi; i++) c.lineTo(X(i), Y(v[i])); c.lineTo(ex, ey); c.stroke();
          for (let i = 0; i <= fi; i++) { c.fillStyle = '#fff'; c.beginPath(); c.arc(X(i), Y(v[i]), 12, 0, TAU); c.fill(); ltr(c, String(v[i]), X(i), Y(v[i]) - 40, p.font, 36, p.color);
            if (lb[i]) T(c, lb[i].trim(), X(i), H / 2 + 50, { font: p.font, size: 34, color: hexA(p.color, .7) }); }
        } },
      pie: { name: 'دائرة نسب', cat: CAT.data, icon: '🥧', y: 0.28, dur: 4, sfx: 'swipe',
        fields: [['items', 'العناصر (اسم:رقم بكل سطر)', 'area'], ['font', 'الخط', FONT], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['c3', 'لون ٣', 'color'], ['c4', 'لون ٤', 'color'], ['color', 'لون النص', 'color'], ['donut', 'مفرّغة بالنص', 'bool']],
        def: { items: 'رخيصة:60\nمتوسطة:25\nأصلية:15', font: 'Tajawal', c1: '#FF3B30', c2: '#FFD60A', c3: '#34D399', c4: '#5AA9FF', color: '#FFFFFF', donut: true },
        draw(c, p, k) {
          const it = items(p.items).map(pair).map(([a, b]) => [a, parseFloat(b) || 0]), tot = it.reduce((s, x) => s + x[1], 0) || 1, cols = [p.c1, p.c2, p.c3, p.c4];
          const q = E.inOut((k.lt - .1) / 1.2), R = 230; let a0 = -Math.PI / 2;
          it.forEach(([l, v], i) => { const a1 = a0 + TAU * v / tot * q; if (p.donut) { c.strokeStyle = cols[i % 4]; c.lineWidth = R * .45; c.beginPath(); c.arc(0, -60, R * .775, a0, a1); c.stroke(); } else { c.fillStyle = cols[i % 4]; c.beginPath(); c.moveTo(0, -60); c.arc(0, -60, R, a0, a1); c.closePath(); c.fill(); } a0 = a1; });
          const b = clamp((k.lt - 1) / .4, 0, 1); c.save(); c.globalAlpha *= b;
          it.forEach(([l, v], i) => { const y = 240 + i * 70; c.fillStyle = cols[i % 4]; c.beginPath(); c.arc(260, y, 18, 0, TAU); c.fill();
            T(c, `${l}`, 220, y, { font: p.font, size: 46, color: p.color, align: 'right', stroke: '#000' }); ltr(c, Math.round(v / tot * 100) + '%', -260, y, p.font, 46, cols[i % 4], 'left'); });
          c.restore();
        } },
      stars: { name: 'تقييم نجوم', cat: CAT.data, icon: '⭐', y: 0.28, dur: 3, sfx: 'ding',
        fields: [['value', 'التقييم', 'num', 0, 5, 0.5], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['accent', 'لون النجوم', 'color'], ['color', 'لون النص', 'color']],
        def: { value: 4.5, label: 'تقييمي للبطارية', font: 'Tajawal', accent: '#FFD60A', color: '#FFFFFF' },
        draw(c, p, k) {
          for (let i = 0; i < 5; i++) { const q = E.back(clamp((k.lt - i * .15) / .3, 0, 1)), x = 2 * 150 - i * 150, f = clamp(p.value - i, 0, 1);
            c.save(); c.translate(x, -30); c.scale(q, q); c.fillStyle = 'rgba(255,255,255,.25)'; star(c, 5, 68, 30); c.fill();
            if (f > 0) { c.save(); c.beginPath(); c.rect(68 - 136 * f, -70, 136 * f, 140); c.clip(); c.fillStyle = p.accent; star(c, 5, 68, 30); c.fill(); c.restore(); } c.restore(); }
          ltr(c, `${p.value}/5`, 0, 90, 'Rubik', 64, p.accent); if (p.label) T(c, p.label, 0, 170, { font: p.font, size: 54, color: p.color, stroke: '#000' });
        } },
      gauge: { name: 'عدّاد سرعة', cat: CAT.data, icon: '🎚️', y: 0.28, dur: 3.5, sfx: 'riser',
        fields: [['value', 'القيمة %', 'num', 0, 100, 1], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['c1', 'لون البداية', 'color'], ['c2', 'لون النهاية', 'color'], ['color', 'لون النص', 'color']],
        def: { value: 85, label: 'مستوى الخطر', font: 'Tajawal', c1: '#34D399', c2: '#FF3B30', color: '#FFFFFF' },
        draw(c, p, k) {
          const R = 260, v = p.value / 100 * E.out((k.lt - .2) / 1.2) + Math.sin(k.lt * 20) * .006 * clamp(k.lt - 1.4, 0, 1);
          const g = c.createLinearGradient(-R, 0, R, 0); g.addColorStop(0, p.c1); g.addColorStop(1, p.c2);
          c.lineWidth = 50; c.strokeStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(0, 60, R, Math.PI, TAU); c.stroke();
          c.strokeStyle = g; c.beginPath(); c.arc(0, 60, R, Math.PI, Math.PI + Math.PI * v); c.stroke();
          const a = Math.PI + Math.PI * v; c.strokeStyle = p.color; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 60); c.lineTo(Math.cos(a) * (R - 70), 60 + Math.sin(a) * (R - 70)); c.stroke();
          c.fillStyle = p.color; c.beginPath(); c.arc(0, 60, 24, 0, TAU); c.fill();
          ltr(c, Math.round(v * 100) + '%', 0, -20, 'Rubik', 80, p.color); if (p.label) T(c, p.label, 0, 150, { font: p.font, size: 56, color: p.color, stroke: '#000' });
        } },
      battery: { name: 'مستوى بطارية', cat: CAT.data, icon: '🔋', y: 0.28, dur: 3.5, sfx: 'riser',
        fields: [['value', 'النسبة', 'num', 0, 100, 1], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['auto', 'لون تلقائي حسب النسبة', 'bool'], ['fill', 'لون التعبئة', 'color'], ['color', 'لون الإطار والنص', 'color'], ['charging', 'يشحن ⚡', 'bool']],
        def: { value: 80, label: 'الشحن المثالي', font: 'Tajawal', auto: true, fill: '#34D399', color: '#FFFFFF', charging: true },
        draw(c, p, k) {
          const v = p.value * E.out((k.lt - .1) / 1.2), W = 460, H = 220;
          const col = p.auto ? (v < 20 ? '#FF3B30' : v < 50 ? '#FFD60A' : '#34D399') : p.fill;
          c.strokeStyle = p.color; c.lineWidth = 16; rr(c, -W / 2, -H / 2 - 40, W, H, 34); c.stroke(); c.fillStyle = p.color; rr(c, -W / 2 - 36, -40 - 40, 26, 80, 8); c.fill();
          c.fillStyle = col; const iw = (W - 44) * v / 100; rr(c, W / 2 - 22 - iw, -H / 2 - 18, iw, H - 44, 20); c.fill();
          if (p.charging && Math.floor(k.lt * 2) % 2 === 0) emojiAt(c, '⚡', 0, -40, 120);
          ltr(c, Math.round(v) + '%', 0, 130, 'Rubik', 80, col); if (p.label) T(c, p.label, 0, 215, { font: p.font, size: 52, color: p.color, stroke: '#000' });
        } },
      pricedrop: { name: 'سعر قبل وبعد', cat: CAT.data, icon: '💸', y: 0.28, dur: 3.5, sfx: 'ding',
        fields: [['old', 'السعر القديم', 'text'], ['now', 'السعر الجديد', 'text'], ['currency', 'العملة', 'text'], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['accent', 'لون الجديد', 'color'], ['bad', 'لون الشطب', 'color'], ['color', 'لون النص', 'color']],
        def: { old: '45', now: '29', currency: 'د.ك', label: 'عرض لفترة محدودة', font: 'Rubik', accent: '#34D399', bad: '#FF3B30', color: '#FFFFFF' },
        draw(c, p, k) {
          ltr(c, `${p.old} ${p.currency}`, 0, -110, p.font, 90, hexA(p.color, .7));
          const s = E.out((k.lt - .3) / .4); c.strokeStyle = p.bad; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-200, -90); c.lineTo(-200 + 400 * s, -130); c.stroke();
          const q = E.back(clamp((k.lt - .7) / .4, 0, 1)); if (q > 0) { c.save(); c.translate(0, 50); c.scale(q, q); ltr(c, `${p.now} ${p.currency}`, 0, 0, p.font, 180, p.accent); c.restore(); }
          if (p.label && q > 0) T(c, p.label, 0, 200, { font: 'Tajawal', size: 52, color: p.color, stroke: '#000' });
        } },
      thermo: { name: 'ميزان حرارة', cat: CAT.data, icon: '🌡️', y: 0.3, dur: 3.5, sfx: 'riser',
        fields: [['value', 'الحرارة', 'num', -20, 120, 1], ['max', 'أعلى قيمة', 'num', 10, 200, 1], ['unit', 'الوحدة', 'text'], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['fill', 'لون الحرارة', 'color'], ['color', 'لون الإطار', 'color']],
        def: { value: 60, max: 80, unit: '°C', label: 'حرارة السيارة بالصيف', font: 'Tajawal', fill: '#FF3B30', color: '#FFFFFF' },
        draw(c, p, k) {
          const v = p.value * E.out((k.lt - .1) / 1.4), H = 460, fr = clamp(v / p.max, 0, 1);
          c.strokeStyle = p.color; c.lineWidth = 14; rr(c, -45, -H / 2 - 60, 90, H, 45); c.stroke(); c.beginPath(); c.arc(0, H / 2 - 40, 80, 0, TAU); c.stroke();
          c.fillStyle = p.fill; c.beginPath(); c.arc(0, H / 2 - 40, 62, 0, TAU); c.fill(); const fh = (H - 80) * fr; rr(c, -26, H / 2 - 80 - fh, 52, fh + 40, 26); c.fill();
          for (let i = 0; i <= 4; i++) { const y = H / 2 - 100 - (H - 120) * i / 4; c.fillStyle = p.color; c.fillRect(60, y, 30, 5); }
          ltr(c, Math.round(v) + p.unit, 180, H / 2 - 80 - fh, 'Rubik', 70, p.fill, 'left'); if (p.label) T(c, p.label, 0, H / 2 + 110, { font: p.font, size: 52, color: p.color, stroke: '#000' });
        } },
      versus: { name: 'رقمين ضد بعض', cat: CAT.data, icon: '🆚', y: 0.28, dur: 3.5, sfx: 'impact',
        fields: [['rightLabel', 'اليمين', 'text'], ['rightValue', 'رقم اليمين', 'num', 0, 100000, 1], ['leftLabel', 'اليسار', 'text'], ['leftValue', 'رقم اليسار', 'num', 0, 100000, 1], ['suffix', 'بعد الرقم', 'text'], ['font', 'الخط', FONT], ['c1', 'لون اليمين', 'color'], ['c2', 'لون اليسار', 'color'], ['color', 'لون النص', 'color']],
        def: { rightLabel: 'أصلية', rightValue: 3000, leftLabel: 'رخيصة', leftValue: 300, suffix: ' دورة', font: 'Tajawal', c1: '#34D399', c2: '#FF3B30', color: '#FFFFFF' },
        draw(c, p, k) {
          const q = E.out((k.lt - .2) / 1.1);
          [[1, p.rightLabel, p.rightValue, p.c1], [-1, p.leftLabel, p.leftValue, p.c2]].forEach(([s, l, v, col]) => {
            const x = s * 290; T(c, l, x, -110, { font: p.font, size: 56, color: col, stroke: '#000' }); ltr(c, Math.round(v * q).toLocaleString('en-US'), x, -10, 'Rubik', 80, p.color); if (p.suffix) T(c, p.suffix.trim(), x, 70, { font: p.font, size: 44, color: p.color }); });
          const b = E.elastic(clamp((k.lt - .1) / .7, 0, 1)); c.save(); c.scale(b, b); c.fillStyle = '#111'; c.beginPath(); c.arc(0, -20, 70, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke(); ltr(c, 'VS', 0, -18, 'Rubik', 64, '#FFD60A'); c.restore();
        } },
      statcard: { name: 'بطاقة إحصائية', cat: CAT.data, icon: '🗃️', y: 0.27, dur: 3.5, sfx: 'pop',
        fields: [['emoji', 'الإيموجي', 'text'], ['value', 'الرقم', 'text'], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['bg', 'لون البطاقة', 'color'], ['accent', 'لون الرقم', 'color'], ['color', 'لون الوصف', 'color']],
        def: { emoji: '🔥', value: '+3,000', label: 'حادث سنوياً بسبب البطاريات', font: 'Tajawal', bg: '#FFFFFF', accent: '#FF3B30', color: '#333333' },
        draw(c, p) { panel(c, -400, -200, 800, 400, p.bg, 1, 40); emojiAt(c, p.emoji, 260, -60, 140); ltr(c, p.value, -60, -70, 'Rubik', 130, p.accent); c.font = F(p.font, 52); lines(c, p.label, 680).forEach((l, i) => T(c, l, 0, 80 + i * 66, { font: p.font, size: 52, color: p.color })); } },
      trend: { name: 'سهم صعود/نزول', cat: CAT.data, icon: '📊', y: 0.28, dur: 3, sfx: 'riser',
        fields: [['value', 'النسبة', 'text'], ['dir', 'الاتجاه', 'sel', { up: 'صعود', down: 'نزول' }], ['label', 'الوصف', 'text'], ['font', 'الخط', FONT], ['up', 'لون الصعود', 'color'], ['down', 'لون النزول', 'color'], ['color', 'لون النص', 'color']],
        def: { value: '35%', dir: 'up', label: 'زيادة بالحوادث', font: 'Tajawal', up: '#34D399', down: '#FF3B30', color: '#FFFFFF' },
        draw(c, p, k) {
          const col = p.dir === 'up' ? p.up : p.down, s = p.dir === 'up' ? -1 : 1, q = E.out(k.lt / .7);
          c.save(); c.translate(160, s * (1 - q) * -80); c.rotate(s * -0.0); c.fillStyle = col; c.beginPath(); c.moveTo(0, s * 110); c.lineTo(90, s * -10); c.lineTo(35, s * -10); c.lineTo(35, s * -110); c.lineTo(-35, s * -110); c.lineTo(-35, s * -10); c.lineTo(-90, s * -10); c.closePath(); c.fill(); c.restore();
          ltr(c, (p.dir === 'up' ? '+' : '−') + String(p.value).replace(/^[+−-]/, ''), -120, 0, 'Rubik', 130, col);
          if (p.label) T(c, p.label, 0, 170, { font: p.font, size: 54, color: p.color, stroke: '#000' });
        } },

      // ====================================================== قوائم ومقارنات
      vs: { name: 'مواجهة VS', cat: CAT.list, icon: '⚔️', y: 0.3, dur: 3.5, sfx: 'impact',
        fields: [['right', 'اليمين', 'text'], ['left', 'اليسار', 'text'], ['font', 'الخط', FONT], ['c1', 'لون اليمين', 'color'], ['c2', 'لون اليسار', 'color'], ['color', 'لون النص', 'color']],
        def: { right: 'ليثيوم', left: 'رصاص', font: 'Lalezar', c1: '#5AA9FF', c2: '#FF3B30', color: '#FFFFFF' },
        draw(c, p, k) {
          const a = E.out(k.lt / .45), W = 960, H = 340;
          c.save(); c.translate((1 - a) * 600, 0); c.fillStyle = p.c1; c.beginPath(); c.moveTo(W / 2, -H / 2); c.lineTo(40, -H / 2); c.lineTo(-40, H / 2); c.lineTo(W / 2, H / 2); c.fill(); T(c, p.right, W / 4 + 10, 0, { font: p.font, size: 110, color: p.color }); c.restore();
          c.save(); c.translate(-(1 - a) * 600, 0); c.fillStyle = p.c2; c.beginPath(); c.moveTo(-W / 2, -H / 2); c.lineTo(30, -H / 2); c.lineTo(-50, H / 2); c.lineTo(-W / 2, H / 2); c.fill(); T(c, p.left, -W / 4 - 10, 0, { font: p.font, size: 110, color: p.color }); c.restore();
          const b = E.elastic(clamp((k.lt - .35) / .7, 0, 1)); c.save(); c.scale(b, b); c.fillStyle = '#111'; c.beginPath(); c.arc(0, 0, 90, 0, TAU); c.fill(); c.strokeStyle = '#FFD60A'; c.lineWidth = 8; c.stroke(); ltr(c, 'VS', 0, 4, 'Rubik', 84, '#FFD60A'); c.restore();
        } },
      podium: { name: 'منصة أفضل ٣', cat: CAT.list, icon: '🏆', y: 0.32, dur: 4, sfx: 'ding',
        fields: [['first', 'الأول', 'text'], ['second', 'الثاني', 'text'], ['third', 'الثالث', 'text'], ['font', 'الخط', FONT], ['c1', 'لون الأول', 'color'], ['c2', 'لون الثاني', 'color'], ['c3', 'لون الثالث', 'color'], ['color', 'لون النص', 'color']],
        def: { first: 'أنكر', second: 'ريدارك', third: 'باور', font: 'Tajawal', c1: '#FFD60A', c2: '#C8CCD4', c3: '#E0915A', color: '#FFFFFF' },
        draw(c, p, k) {
          [[0, p.first, p.c1, 360, '1', 0.4], [270, p.second, p.c2, 260, '2', 0.2], [-270, p.third, p.c3, 190, '3', 0]].forEach(([x, n, col, h, num, d]) => {
            const q = E.out(clamp((k.lt - d) / .6, 0, 1)), hh = h * q; c.fillStyle = col; rr(c, x - 120, 260 - hh, 240, hh, 14); c.fill();
            if (q > .3) { ltr(c, num, x, 260 - hh + 70, 'Rubik', 90, '#111'); T(c, n, x, 260 - hh - 50, { font: p.font, size: 54, color: p.color, stroke: '#000' }); }
            if (num === '1' && q > .9) emojiAt(c, '👑', x, 260 - hh - 130, 80); });
        } },
      timeline: { name: 'خط زمني', cat: CAT.list, icon: '🕒', y: 0.32, dur: 5, sfx: 'pop',
        fields: [['items', 'العناصر (تاريخ:وصف بكل سطر)', 'area'], ['font', 'الخط', FONT], ['accent', 'لون النقاط', 'color'], ['color', 'لون النص', 'color'], ['bg', 'لون اللوحة', 'color'], ['gap', 'وقت بين العناصر', 'num', 0.1, 2, 0.05]],
        def: { items: '٢٠٢٢:اشتريت البطارية\n٢٠٢٣:بدت تنتفخ\n٢٠٢٤:احترقت!', font: 'Tajawal', accent: '#FFD60A', color: '#FFFFFF', bg: '#000000', gap: 0.5 },
        draw(c, p, k) {
          const it = items(p.items).map(pair), rowH = 150, H = it.length * rowH + 40;
          panel(c, -460, -H / 2, 920, H, p.bg, .6, 28);
          const lq = E.inOut((k.lt - .1) / (it.length * p.gap)); c.strokeStyle = hexA(p.accent, .5); c.lineWidth = 8; c.beginPath(); c.moveTo(340, -H / 2 + 60); c.lineTo(340, -H / 2 + 60 + (H - 120) * lq); c.stroke();
          it.forEach(([d, s], i) => { const q = clamp((k.lt - .1 - i * p.gap) / .35, 0, 1); if (!q) return; const y = -H / 2 + 20 + rowH * i + rowH / 2;
            c.save(); c.globalAlpha *= q; c.fillStyle = p.accent; c.beginPath(); c.arc(340, y, 24 * E.back(q), 0, TAU); c.fill();
            T(c, d, 290, y - 28, { font: p.font, size: 46, color: p.accent, align: 'right' }); T(c, s, 290, y + 28, { font: p.font, size: 50, color: p.color, align: 'right', maxW: 680 }); c.restore(); });
        } },
      table: { name: 'جدول مقارنة', cat: CAT.list, icon: '📋', y: 0.3, dur: 5, sfx: 'swipe',
        fields: [['head', 'العناوين (بـ |)', 'text'], ['rows', 'الصفوف (بـ | وكل سطر صف)', 'area'], ['font', 'الخط', FONT], ['accent', 'لون العناوين', 'color'], ['good', 'لون ✓', 'color'], ['bad', 'لون ✗', 'color'], ['color', 'لون النص', 'color'], ['bg', 'لون اللوحة', 'color']],
        def: { head: 'الميزة|أصلية|رخيصة', rows: 'حماية حرارة|✓|✗\nعمر طويل|✓|✗\nسعر رخيص|✗|✓', font: 'Tajawal', accent: '#FFD60A', good: '#34D399', bad: '#FF3B30', color: '#FFFFFF', bg: '#000000' },
        draw(c, p, k) {
          const hd = String(p.head).split('|'), rs = items(p.rows).map(r => r.split('|')), nc = Math.max(hd.length, ...rs.map(r => r.length)), W = 940, rowH = 100, H = (rs.length + 1) * rowH;
          const cw = i => i === 0 ? W * .44 : W * .56 / (nc - 1), cx = i => { let x = W / 2; for (let j = 0; j < i; j++) x -= cw(j); return x - cw(i) / 2; };
          panel(c, -W / 2, -H / 2, W, H, p.bg, .65, 24); c.fillStyle = p.accent; rr(c, -W / 2, -H / 2, W, rowH, 24); c.fill(); c.fillRect(-W / 2, -H / 2 + 60, W, 40);
          hd.forEach((h, i) => T(c, h, cx(i), -H / 2 + rowH / 2, { font: p.font, size: 46, color: '#111', maxW: cw(i) - 20 }));
          rs.forEach((r, ri) => { const q = clamp((k.lt - .3 - ri * .35) / .3, 0, 1); if (!q) return; const y = -H / 2 + rowH * (ri + 1.5);
            c.save(); c.globalAlpha *= q; if (ri % 2) { c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(-W / 2, y - rowH / 2, W, rowH); }
            r.forEach((s, i) => { s = s.trim(); if (s === '✓') check(c, cx(i), y, 50, p.good, 1); else if (s === '✗' || s === 'x') cross(c, cx(i), y, 50, p.bad); else T(c, s, cx(i), y, { font: p.font, size: 44, color: p.color, maxW: cw(i) - 20 }); });
            c.restore(); });
        } },
      beforeafter: { name: 'قبل وبعد', cat: CAT.list, icon: '↔️', full: true, dur: 3.5, sfx: 'swipe',
        fields: [['before', 'نص قبل', 'text'], ['after', 'نص بعد', 'text'], ['font', 'الخط', FONT], ['line', 'لون الخط', 'color'], ['c1', 'لون قبل', 'color'], ['c2', 'لون بعد', 'color'], ['y', 'مكان النصوص', 'num', 0.05, 0.95, 0.01]],
        def: { before: 'قبل', after: 'بعد', font: 'Lalezar', line: '#FFFFFF', c1: '#FF3B30', c2: '#34D399', y: 0.12 },
        draw(c, p, k) {
          const x = 540 + Math.sin(k.lt * 1.6) * 260 * clamp(k.lt / .6, 0, 1);
          c.fillStyle = p.line; c.fillRect(x - 5, 0, 10, 1920); c.beginPath(); c.arc(x, 960, 46, 0, TAU); c.fill(); ltr(c, '◀ ▶', x, 962, 'Rubik', 30, '#111');
          const y = p.y * 1920; c.fillStyle = p.c1; rr(c, 760, y - 50, 260, 100, 50); c.fill(); T(c, p.before, 890, y + 4, { font: p.font, size: 64, color: '#fff' });
          c.fillStyle = p.c2; rr(c, 60, y - 50, 260, 100, 50); c.fill(); T(c, p.after, 190, y + 4, { font: p.font, size: 64, color: '#fff' });
        } },
      cards: { name: 'شبكة بطاقات', cat: CAT.list, icon: '🔳', y: 0.3, dur: 4.5, sfx: 'pop',
        fields: [['items', 'العناصر (إيموجي:نص بكل سطر)', 'area'], ['font', 'الخط', FONT], ['bg', 'لون البطاقات', 'color'], ['color', 'لون النص', 'color'], ['gap', 'وقت بين البطاقات', 'num', 0.05, 1.5, 0.05]],
        def: { items: '🔋:سعة عالية\n🛡️:حماية\n⚡:شحن سريع\n🌡️:تتحمل الحرارة', font: 'Tajawal', bg: '#FFFFFF', color: '#111111', gap: 0.25 },
        draw(c, p, k) {
          const it = items(p.items).map(pair), cols = 2, cw = 430, ch = 260;
          it.forEach(([e, s], i) => { const q = E.back(clamp((k.lt - i * p.gap) / .35, 0, 1)); if (q <= 0) return;
            const r = Math.floor(i / cols), col = i % cols, rowsN = Math.ceil(it.length / cols), x = (cols === 1 ? 0 : (col === 0 ? 1 : -1) * (cw / 2 + 12)), y = -rowsN * (ch + 24) / 2 + r * (ch + 24) + ch / 2;
            c.save(); c.translate(x, y); c.scale(q, q); panel(c, -cw / 2, -ch / 2, cw, ch, p.bg, .96, 30); emojiAt(c, e, 0, -40, 90); T(c, s, 0, 70, { font: p.font, size: 50, color: p.color, maxW: cw - 30 }); c.restore(); });
        } },

      // ====================================================== إشارات وتنبيه
      spotlight: { name: 'تسليط ضوء', cat: CAT.sign, icon: '🔦', full: true, dur: 3, sfx: 'whoosh',
        fields: [['cx', 'مكان الضوء أفقي', 'num', 0, 1, 0.01], ['cy', 'مكان الضوء عمودي', 'num', 0, 1, 0.01], ['r', 'حجم الدائرة', 'num', 60, 700, 10], ['dark', 'قوة التعتيم', 'num', 0.2, 0.95, 0.05], ['ring', 'لون الحلقة', 'color'], ['text', 'نص', 'text'], ['font', 'الخط', FONT]],
        def: { cx: 0.5, cy: 0.4, r: 260, dark: 0.75, ring: '#FFD60A', text: 'شوف هنا', font: 'Marhey' },
        draw(c, p, k) {
          const x = p.cx * 1080, y = p.cy * 1920, r = p.r * (1 + (1 - E.out(k.lt / .5)) * 3);
          c.save(); c.fillStyle = `rgba(0,0,0,${p.dark})`; c.beginPath(); c.rect(0, 0, 1080, 1920); c.arc(x, y, r, 0, TAU, true); c.fill('evenodd'); c.restore();
          c.strokeStyle = p.ring; c.lineWidth = 8; c.setLineDash([24, 14]); c.lineDashOffset = -k.lt * 60; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.setLineDash([]);
          if (p.text) T(c, p.text, x, y + r + 80, { font: p.font, size: 64, color: p.ring, stroke: '#000' });
        } },
      hand: { name: 'يد تضغط', cat: CAT.sign, icon: '👆', y: 0.5, dur: 2.5, sfx: 'click',
        fields: [['char', 'الإيموجي', 'text'], ['size', 'الحجم', 'num', 60, 400, 5], ['ring', 'لون الموجة', 'color'], ['text', 'نص', 'text'], ['font', 'الخط', FONT]],
        def: { char: '👆', size: 180, ring: '#FFFFFF', text: '', font: 'Tajawal' },
        draw(c, p, k) {
          const ph = (k.lt * 1.4) % 1, press = ph < .25 ? ph / .25 : ph < .5 ? 1 - (ph - .25) / .25 : 0;
          if (ph > .25) { const r = (ph - .25) / .75; c.strokeStyle = hexA(p.ring, 1 - r); c.lineWidth = 8; c.beginPath(); c.arc(0, -p.size * .55, 30 + r * 120, 0, TAU); c.stroke(); }
          emojiAt(c, p.char, 0, press * 30, p.size * (1 - press * .08)); if (p.text) T(c, p.text, 0, p.size * .8, { font: p.font, size: 56, color: '#fff', stroke: '#000' });
        } },
      stop: { name: 'علامة قف', cat: CAT.sign, icon: '🛑', y: 0.25, dur: 2.5, sfx: 'impact',
        fields: [['text', 'النص داخلها', 'text'], ['sub', 'نص تحتها', 'text'], ['font', 'الخط', FONT], ['bg', 'اللون', 'color'], ['color', 'لون النص', 'color']],
        def: { text: 'قف', sub: 'لا تشحنها طول الليل', font: 'Lalezar', bg: '#E5242B', color: '#FFFFFF' },
        draw(c, p, k) {
          const s = 1 + Math.sin(k.lt * 8) * .03; c.save(); c.scale(s, s); c.rotate(Math.PI / 8); c.fillStyle = p.bg; c.strokeStyle = '#fff'; c.lineWidth = 14; c.beginPath();
          for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.lineTo(Math.cos(a) * 200, Math.sin(a) * 200); } c.closePath(); c.fill(); c.stroke(); c.restore();
          T(c, p.text, 0, 10, { font: p.font, size: 140, color: p.color }); if (p.sub) T(c, p.sub, 0, 290, { font: 'Tajawal', size: 56, color: '#fff', stroke: '#000' });
        } },
      tip: { name: 'صندوق نصيحة', cat: CAT.sign, icon: 'ℹ️', y: 0.28, dur: 4, sfx: 'ding',
        fields: [['emoji', 'الإيموجي', 'text'], ['title', 'العنوان', 'text'], ['text', 'النص', 'area'], ['font', 'الخط', FONT], ['accent', 'لون الشريط', 'color'], ['bg', 'لون الصندوق', 'color'], ['color', 'لون النص', 'color']],
        def: { emoji: '💡', title: 'نصيحة', text: 'خل البطارية بين ٢٠٪ و ٨٠٪ عشان تعيش أطول', font: 'Tajawal', accent: '#5AA9FF', bg: '#FFFFFF', color: '#222222' },
        draw(c, p) {
          c.font = F(p.font, 54); const L = lines(c, p.text, 720), h = L.length * 72 + 170;
          panel(c, -440, -h / 2, 880, h, p.bg, .97, 26); c.fillStyle = p.accent; rr(c, 410, -h / 2, 30, h, 15); c.fill();
          emojiAt(c, p.emoji, 330, -h / 2 + 70, 70); T(c, p.title, 270, -h / 2 + 72, { font: p.font, size: 60, color: p.accent, align: 'right' });
          L.forEach((l, i) => T(c, l, 370, -h / 2 + 160 + 72 * i, { font: p.font, size: 54, color: p.color, align: 'right' }));
        } },
      ribbon: { name: 'شريط زاوية', cat: CAT.sign, icon: '🎀', full: true, dur: 4, sfx: 'swipe',
        fields: [['text', 'النص', 'text'], ['corner', 'الزاوية', 'sel', { tr: 'فوق يمين', tl: 'فوق يسار', br: 'تحت يمين', bl: 'تحت يسار' }], ['font', 'الخط', FONT], ['bg', 'اللون', 'color'], ['color', 'لون النص', 'color']],
        def: { text: 'جديد', corner: 'tr', font: 'Cairo', bg: '#FF3B30', color: '#FFFFFF' },
        draw(c, p, k) {
          const a = E.out(k.lt / .5), cx = p.corner[1] === 'r' ? 1080 : 0, cy = p.corner[0] === 'b' ? 1920 : 0, sx = cx ? -1 : 1, sy = cy ? -1 : 1;
          c.save(); c.translate(cx + sx * 150, cy + sy * 150); c.rotate((sx * sy) * -Math.PI / 4); c.translate(0, -sy * (1 - a) * 300);
          c.fillStyle = p.bg; c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 20; c.fillRect(-400, -60, 800, 120); c.shadowColor = 'transparent'; T(c, p.text, 0, 4, { font: p.font, size: 70, color: p.color }); c.restore();
        } },
      alertbar: { name: 'بانر تنبيه فوق', cat: CAT.sign, icon: '🔔', full: true, dur: 3.5, sfx: 'ding',
        fields: [['emoji', 'الإيموجي', 'text'], ['text', 'النص', 'text'], ['font', 'الخط', FONT], ['bg', 'اللون', 'color'], ['color', 'لون النص', 'color'], ['top', 'المسافة من فوق', 'num', 0, 1700, 10]],
        def: { emoji: '⚠️', text: 'لا تخلي البطارية بالشمس', font: 'Tajawal', bg: '#FFD60A', color: '#111111', top: 140 },
        draw(c, p, k) { const a = E.out(Math.min(k.lt, k.d - k.lt) / .4); c.save(); c.translate(0, p.top - (1 - a) * 300); panel(c, 60, 0, 960, 140, p.bg, 1, 30); emojiAt(c, p.emoji, 940, 72, 70); T(c, p.text, 880, 74, { font: p.font, size: 58, color: p.color, align: 'right', maxW: 780 }); c.restore(); } },
      bigcheck: { name: 'علامة صح كبيرة', cat: CAT.sign, icon: '✅', y: 0.3, dur: 2.5, sfx: 'ding',
        fields: [['text', 'نص', 'text'], ['font', 'الخط', FONT], ['color', 'اللون', 'color']],
        def: { text: 'صح', font: 'Lalezar', color: '#34D399' },
        draw(c, p, k) { const q = E.back(clamp(k.lt / .35, 0, 1)); c.save(); c.scale(q, q); c.fillStyle = p.color; c.beginPath(); c.arc(0, 0, 170, 0, TAU); c.fill(); c.restore(); check(c, 0, 0, 220, '#fff', clamp((k.lt - .2) / .4, 0, 1)); if (p.text) T(c, p.text, 0, 260, { font: p.font, size: 90, color: p.color, stroke: '#000' }); } },
      bigcross: { name: 'علامة غلط كبيرة', cat: CAT.sign, icon: '❌', y: 0.3, dur: 2.5, sfx: 'impact',
        fields: [['text', 'نص', 'text'], ['font', 'الخط', FONT], ['color', 'اللون', 'color']],
        def: { text: 'غلط', font: 'Lalezar', color: '#FF3B30' },
        draw(c, p, k) { const q = E.back(clamp(k.lt / .35, 0, 1)); c.save(); c.scale(q, q); c.rotate(Math.sin(k.lt * 30) * .05 * clamp(1 - k.lt, 0, 1)); c.fillStyle = p.color; c.beginPath(); c.arc(0, 0, 170, 0, TAU); c.fill(); cross(c, 0, 0, 260, '#fff'); c.restore(); if (p.text) T(c, p.text, 0, 260, { font: p.font, size: 90, color: p.color, stroke: '#000' }); } },
      notify: { name: 'إشعار جوال', cat: CAT.sign, icon: '📲', y: 0.12, dur: 3.5, sfx: 'ding',
        fields: [['app', 'اسم التطبيق', 'text'], ['emoji', 'أيقونة', 'text'], ['title', 'العنوان', 'text'], ['text', 'الرسالة', 'area'], ['font', 'الخط', FONT], ['bg', 'لون الإشعار', 'color'], ['color', 'لون النص', 'color']],
        def: { app: 'الصحة', emoji: '🔥', title: 'تنبيه حرارة!', text: 'حرارة البطارية وصلت ٦٠ درجة', font: 'Tajawal', bg: '#F2F2F7', color: '#111111' },
        draw(c, p, k) { const a = E.out(Math.min(k.lt, k.d - k.lt) / .4); c.save(); c.translate(0, -(1 - a) * 400); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 40; panel(c, -470, -110, 940, 220, p.bg, .97, 44); c.shadowColor = 'transparent';
          c.fillStyle = '#fff'; rr(c, 340, -80, 90, 90, 22); c.fill(); emojiAt(c, p.emoji, 385, -35, 60); T(c, p.app, 310, -72, { font: p.font, size: 34, color: '#888', align: 'right' });
          ltr(c, 'الآن', -420, -72, p.font, 32, '#888', 'left'); T(c, p.title, 310, -18, { font: p.font, size: 46, color: p.color, align: 'right' }); T(c, p.text, 310, 44, { font: p.font, size: 40, color: p.color, align: 'right', maxW: 720 }); c.restore(); } },
      chat: { name: 'محادثة واتساب', cat: CAT.sign, icon: '💬', y: 0.32, dur: 5, sfx: 'pop',
        fields: [['items', 'الرسائل (أنا: أو هو: بكل سطر)', 'area'], ['font', 'الخط', FONT], ['me', 'لون رسايلي', 'color'], ['them', 'لون رسايله', 'color'], ['color', 'لون النص', 'color'], ['gap', 'وقت بين الرسايل', 'num', 0.2, 3, 0.1]],
        def: { items: 'هو: البطارية سخنت وايد 😰\nأنا: فصلها على طول!\nهو: من وين شاريها؟\nأنا: من محل رخيص 😅', font: 'Tajawal', me: '#DCF8C6', them: '#FFFFFF', color: '#111111', gap: 0.7 },
        draw(c, p, k) {
          const it = items(p.items).map(pair); let y = -it.length * 70;
          it.forEach(([who, s], i) => { const q = E.back(clamp((k.lt - i * p.gap) / .3, 0, 1)); if (q <= 0) { y += 140; return; }
            const me = /^(أنا|انا|me)$/i.test(who); c.font = F(p.font, 48); const w = Math.min(700, c.measureText(s).width + 70), x = me ? 460 - w : -460;
            c.save(); c.translate(x + w / 2, y); c.scale(q, q); c.fillStyle = me ? p.me : p.them; c.shadowColor = 'rgba(0,0,0,.2)'; c.shadowBlur = 10; rr(c, -w / 2, -50, w, 100, 30); c.fill(); c.shadowColor = 'transparent';
            T(c, s, 0, 2, { font: p.font, size: 48, color: p.color, maxW: w - 40 }); c.restore(); y += 140; });
        } },
      search: { name: 'بحث قوقل', cat: CAT.sign, icon: '🔍', y: 0.24, dur: 4, sfx: 'click',
        fields: [['text', 'نص البحث', 'text'], ['font', 'الخط', FONT], ['speed', 'سرعة الكتابة', 'num', 4, 40, 1], ['bg', 'لون الشريط', 'color'], ['color', 'لون النص', 'color']],
        def: { text: 'ليش البطارية تنفجر؟', font: 'Tajawal', speed: 14, bg: '#FFFFFF', color: '#222222' },
        draw(c, p, k) {
          c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 30; panel(c, -460, -70, 920, 140, p.bg, 1, 70); c.shadowColor = 'transparent';
          c.strokeStyle = '#4285F4'; c.lineWidth = 9; c.beginPath(); c.arc(380, -8, 28, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(400, 12); c.lineTo(424, 36); c.stroke();
          const s = String(p.text).slice(0, Math.floor(k.lt * p.speed)); T(c, s, 320, 2, { font: p.font, size: 52, color: p.color, align: 'right', maxW: 700 });
          if (Math.floor(k.lt * 2.5) % 2 === 0) { c.font = F(p.font, 52); const w = c.measureText(s).width; c.fillStyle = '#4285F4'; c.fillRect(312 - w, -30, 5, 60); }
        } },
      loading: { name: 'شريط تحميل', cat: CAT.sign, icon: '⏳', y: 0.3, dur: 3, sfx: 'none',
        fields: [['text', 'النص', 'text'], ['font', 'الخط', FONT], ['accent', 'لون التعبئة', 'color'], ['color', 'لون النص', 'color'], ['end', 'يوقف عند %', 'num', 1, 100, 1]],
        def: { text: 'جاري تحميل المعلومة', font: 'Tajawal', accent: '#22D3EE', color: '#FFFFFF', end: 100 },
        draw(c, p, k) { const v = p.end * E.inOut(k.lt / Math.max(.3, k.d - .3)); T(c, p.text + '.'.repeat(1 + Math.floor(k.lt * 3) % 3), 0, -80, { font: p.font, size: 54, color: p.color, stroke: '#000' });
          c.strokeStyle = p.color; c.lineWidth = 6; rr(c, -400, -30, 800, 70, 35); c.stroke(); c.fillStyle = p.accent; rr(c, 390 - 780 * v / 100, -20, 780 * v / 100, 50, 25); c.fill(); ltr(c, Math.round(v) + '%', 0, 100, 'Rubik', 56, p.accent); } },
      live: { name: 'شارة مباشر', cat: CAT.sign, icon: '🔴', y: 0.06, x: 0.82, dur: 5, sfx: 'none',
        fields: [['text', 'النص', 'text'], ['font', 'الخط', FONT], ['bg', 'اللون', 'color']], def: { text: 'مباشر', font: 'Tajawal', bg: '#FF3B30' },
        draw(c, p, k) { c.font = F(p.font, 50); const w = c.measureText(p.text).width + 110; panel(c, -w / 2, -40, w, 80, p.bg, 1, 14); c.fillStyle = '#fff'; c.globalAlpha *= .5 + .5 * Math.abs(Math.sin(k.lt * 3)); c.beginPath(); c.arc(w / 2 - 36, 0, 14, 0, TAU); c.fill(); c.globalAlpha = 1; T(c, p.text, -20, 3, { font: p.font, size: 50, color: '#fff' }); } },
      tape: { name: 'شريط تحذير', cat: CAT.sign, icon: '🚧', full: true, dur: 3, sfx: 'impact',
        fields: [['text', 'النص', 'text'], ['font', 'الخط', FONT], ['c1', 'اللون ١', 'color'], ['c2', 'اللون ٢', 'color'], ['y', 'المكان', 'num', 0, 1, 0.01], ['angle', 'الميلان', 'num', -30, 30, 1]],
        def: { text: 'خطر • خطر • خطر', font: 'Lalezar', c1: '#FFD60A', c2: '#111111', y: 0.3, angle: -8 },
        draw(c, p, k) { c.save(); c.translate(540, p.y * 1920); c.rotate(p.angle * Math.PI / 180); const off = (k.lt * 120) % 120;
          c.fillStyle = p.c1; c.fillRect(-900, -70, 1800, 140); c.save(); c.beginPath(); c.rect(-900, -70, 1800, 140); c.clip(); c.fillStyle = p.c2;
          for (let x = -1000 + off; x < 1000; x += 120) { c.beginPath(); c.moveTo(x, -70); c.lineTo(x + 50, -70); c.lineTo(x - 10, 70); c.lineTo(x - 60, 70); c.fill(); } c.restore();
          panel(c, -320, -50, 640, 100, p.c2, 1, 10); T(c, p.text, 0, 4, { font: p.font, size: 64, color: p.c1 }); c.restore(); } },

      // ====================================================== تفاعل ودعوة
      ytsub: { name: 'زر اشتراك + جرس', cat: CAT.cta, icon: '🔔', y: 0.85, dur: 3.5, sfx: 'click',
        fields: [['text', 'نص الزر', 'text'], ['done', 'بعد الضغط', 'text'], ['font', 'الخط', FONT], ['bg', 'لون الزر', 'color']],
        def: { text: 'اشترك', done: 'مشترك ✓', font: 'Tajawal', bg: '#FF0000' },
        draw(c, p, k) { const on = k.lt > 1.3, bs = k.lt > 1.15 && k.lt < 1.35 ? .9 : 1; c.save(); c.scale(bs, bs); c.fillStyle = on ? '#E5E5E5' : p.bg; rr(c, -60, -60, 420, 120, 60); c.fill(); T(c, on ? p.done : p.text, 150, 4, { font: p.font, size: 54, color: on ? '#333' : '#fff' }); c.restore();
          c.save(); c.translate(-180, 0); c.rotate(on ? Math.sin((k.lt - 1.3) * 25) * .4 * clamp(2.3 - k.lt, 0, 1) : 0); emojiAt(c, '🔔', 0, 0, 100); c.restore();
          const cq = E.inOut((k.lt - .4) / .7); if (k.lt < 2) { c.save(); c.translate(150 + (1 - cq) * 250, 40 + (1 - cq) * 200); c.fillStyle = '#fff'; c.strokeStyle = '#111'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 80); c.lineTo(22, 60); c.lineTo(40, 96); c.lineTo(54, 88); c.lineTo(36, 54); c.lineTo(64, 52); c.closePath(); c.fill(); c.stroke(); c.restore(); } } },
      comment: { name: 'اكتب رأيك', cat: CAT.cta, icon: '✍️', y: 0.82, dur: 3.5, sfx: 'pop',
        fields: [['text', 'النص', 'text'], ['font', 'الخط', FONT], ['bg', 'لون الصندوق', 'color'], ['color', 'لون النص', 'color'], ['accent', 'لون النقاط', 'color']],
        def: { text: 'وش رأيك؟ اكتبه بالتعليقات 👇', font: 'Tajawal', bg: '#FFFFFF', color: '#111111', accent: '#5AA9FF' },
        draw(c, p, k) { panel(c, -460, -80, 920, 160, p.bg, .97, 40); T(c, p.text, 400, -10, { font: p.font, size: 50, color: p.color, align: 'right', maxW: 760 });
          for (let i = 0; i < 3; i++) { c.fillStyle = hexA(p.accent, .4 + .6 * Math.max(0, Math.sin(k.lt * 6 - i))); c.beginPath(); c.arc(-380 + i * 40, 45, 12, 0, TAU); c.fill(); } } },
      poll: { name: 'تصويت', cat: CAT.cta, icon: '🗳️', y: 0.3, dur: 4.5, sfx: 'pop',
        fields: [['q', 'السؤال', 'text'], ['a', 'الخيار ١', 'text'], ['av', 'نسبة ١', 'num', 0, 100, 1], ['b', 'الخيار ٢', 'text'], ['bv', 'نسبة ٢', 'num', 0, 100, 1], ['font', 'الخط', FONT], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['bg', 'لون اللوحة', 'color']],
        def: { q: 'تشتري الأصلي ولا الرخيص؟', a: 'الأصلي', av: 78, b: 'الرخيص', bv: 22, font: 'Tajawal', c1: '#34D399', c2: '#FF3B30', bg: '#FFFFFF' },
        draw(c, p, k) { panel(c, -460, -230, 920, 460, p.bg, .97, 36); T(c, p.q, 0, -160, { font: p.font, size: 56, color: '#111', maxW: 860 });
          [[p.a, p.av, p.c1, -40], [p.b, p.bv, p.c2, 110]].forEach(([s, v, col, y], i) => { const q = E.out((k.lt - .5 - i * .2) / .9); c.fillStyle = '#EEE'; rr(c, -400, y - 50, 800, 100, 50); c.fill();
            c.fillStyle = col; rr(c, 400 - 800 * v / 100 * q, y - 50, 800 * v / 100 * q, 100, 50); c.fill(); T(c, s, 360, y + 2, { font: p.font, size: 50, color: '#111', align: 'right' }); ltr(c, Math.round(v * q) + '%', -360, y + 2, 'Rubik', 50, '#111', 'left'); }); } },
      hearts: { name: 'قلوب طايرة', cat: CAT.cta, icon: '💕', y: 0.7, x: 0.8, dur: 3, sfx: 'pop',
        fields: [['count', 'العدد', 'num', 3, 40, 1], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['spread', 'الانتشار', 'num', 50, 600, 10]],
        def: { count: 14, c1: '#FF3B5C', c2: '#FF8FB1', spread: 180 },
        draw(c, p, k) { for (let i = 0; i < p.count; i++) { const st = rnd(i) * k.d * .6, lt = k.lt - st; if (lt < 0) continue; const u = lt / 1.8; if (u > 1) continue;
          const x = Math.sin(lt * 3 + i) * p.spread * .3 + (rnd(i + 7) - .5) * p.spread, y = -u * 700; c.save(); c.translate(x, y); c.globalAlpha *= 1 - u; const s = .6 + rnd(i + 3) * .7; c.scale(s, s); c.fillStyle = i % 2 ? p.c1 : p.c2; heart(c, 50); c.fill(); c.restore(); } } },
      swipe: { name: 'اسحب للأعلى', cat: CAT.cta, icon: '⬆️', y: 0.85, dur: 3, sfx: 'swipe',
        fields: [['text', 'النص', 'text'], ['font', 'الخط', FONT], ['color', 'اللون', 'color']], def: { text: 'اسحب للأعلى', font: 'Tajawal', color: '#FFFFFF' },
        draw(c, p, k) { for (let i = 0; i < 3; i++) { const ph = (k.lt * 1.5 - i * .2) % 1, y = -i * 50 - ph * 20; c.strokeStyle = hexA(p.color, Math.max(0, Math.sin(ph * Math.PI))); c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-50, y); c.lineTo(0, y - 45); c.lineTo(50, y); c.stroke(); }
          T(c, p.text, 0, 90, { font: p.font, size: 58, color: p.color, stroke: '#000' }); } },
      endcard: { name: 'شاشة النهاية', cat: CAT.cta, icon: '🎬', full: true, dur: 4, sfx: 'whoosh',
        fields: [['title', 'العنوان', 'text'], ['handle', 'الحساب', 'text'], ['btn', 'نص الزر', 'text'], ['font', 'الخط', FONT], ['bg', 'لون الخلفية', 'color'], ['accent', 'لون الزر', 'color'], ['color', 'لون النص', 'color'], ['alpha', 'شفافية الخلفية', 'num', 0, 1, 0.05]],
        def: { title: 'شكراً للمشاهدة', handle: '@handle', btn: 'تابعني لأكثر', font: 'Cairo', bg: '#0B0B0F', accent: '#FFD60A', color: '#FFFFFF', alpha: 0.85 },
        draw(c, p, k) { c.fillStyle = hexA(p.bg, p.alpha); c.fillRect(0, 0, 1080, 1920); const q = i => E.out(clamp((k.lt - .2 - i * .2) / .4, 0, 1));
          c.save(); c.globalAlpha *= q(0); T(c, p.title, 540, 760, { font: p.font, size: 110, color: p.color }); c.restore();
          c.save(); c.globalAlpha *= q(1); ltr(c, p.handle, 540, 900, 'Rubik', 64, p.accent); c.restore();
          const b = E.back(clamp((k.lt - .8) / .4, 0, 1)); c.save(); c.translate(540, 1080); c.scale(b, b); c.fillStyle = p.accent; rr(c, -260, -65, 520, 130, 65); c.fill(); T(c, p.btn, 0, 4, { font: p.font, size: 56, color: '#111' }); c.restore(); } },
      nextpart: { name: 'الجزء الجاي', cat: CAT.cta, icon: '⏭️', y: 0.8, dur: 3.5, sfx: 'riser',
        fields: [['text', 'النص', 'text'], ['sub', 'تحت', 'text'], ['font', 'الخط', FONT], ['bg', 'اللون', 'color'], ['color', 'لون النص', 'color']],
        def: { text: 'الجزء الثاني قريب 🔥', sub: 'تابع عشان ما يفوتك', font: 'Cairo', bg: '#7C3AED', color: '#FFFFFF' },
        draw(c, p, k) { const g = c.createLinearGradient(-450, 0, 450, 0); g.addColorStop(0, p.bg); g.addColorStop(1, hexA(p.bg, .6)); c.fillStyle = g; rr(c, -450, -110, 900, 220, 40); c.fill();
          T(c, p.text, 0, -25, { font: p.font, size: 64, color: p.color }); T(c, p.sub, 0, 55, { font: p.font, size: 42, color: hexA(p.color, .8) });
          const w = 900 * ((k.lt / k.d) % 1); c.fillStyle = hexA(p.color, .6); c.fillRect(450 - w, 100, w, 10); } },
      handlecard: { name: 'بطاقة الحساب', cat: CAT.cta, icon: '🪪', y: 0.8, dur: 3.5, sfx: 'pop',
        fields: [['name', 'الاسم', 'text'], ['handle', 'الحساب', 'text'], ['initial', 'الحرف بالصورة', 'text'], ['font', 'الخط', FONT], ['accent', 'لون الصورة', 'color'], ['bg', 'لون البطاقة', 'color'], ['color', 'لون النص', 'color'], ['verified', 'علامة توثيق', 'bool']],
        def: { name: 'حامد', handle: '@handle', initial: 'ح', font: 'Tajawal', accent: '#FFD60A', bg: '#FFFFFF', color: '#111111', verified: true },
        draw(c, p) { panel(c, -420, -100, 840, 200, p.bg, .97, 100); c.fillStyle = p.accent; c.beginPath(); c.arc(320, 0, 75, 0, TAU); c.fill(); T(c, p.initial, 320, 8, { font: p.font, size: 80, color: '#111' });
          T(c, p.name + (p.verified ? ' ' : ''), 220, -28, { font: p.font, size: 60, color: p.color, align: 'right' }); if (p.verified) { c.font = F(p.font, 60); const w = c.measureText(p.name).width; c.fillStyle = '#1D9BF0'; c.beginPath(); c.arc(220 - w - 40, -28, 22, 0, TAU); c.fill(); check(c, 220 - w - 40, -28, 30, '#fff', 1); }
          ltr(c, p.handle, 220, 42, 'Rubik', 44, '#777', 'right'); } },

      // ====================================================== موشن قرافيكس (أشكال وحركة)
      rings: { name: 'دوائر متموّجة', cat: CAT.mg, icon: '◎', y: 0.4, dur: 2.5, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['count', 'العدد', 'num', 1, 8, 1], ['size', 'الحجم', 'num', 100, 900, 10], ['thick', 'السماكة', 'num', 2, 30, 1]], def: { color: '#FFFFFF', count: 3, size: 420, thick: 8 },
        draw(c, p, k) { for (let i = 0; i < p.count; i++) { const u = ((k.lt * .8 + i / p.count) % 1); c.strokeStyle = hexA(p.color, 1 - u); c.lineWidth = p.thick; c.beginPath(); c.arc(0, 0, u * p.size, 0, TAU); c.stroke(); } } },
      burstshapes: { name: 'انفجار أشكال', cat: CAT.mg, icon: '🎆', y: 0.35, dur: 1.8, sfx: 'pop',
        fields: [['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['c3', 'لون ٣', 'color'], ['count', 'العدد', 'num', 4, 40, 1], ['size', 'المسافة', 'num', 100, 800, 10]], def: { c1: '#FFD60A', c2: '#FF3B30', c3: '#22D3EE', count: 16, size: 380 },
        draw(c, p, k) { const u = E.out(k.lt / k.d); for (let i = 0; i < p.count; i++) { const a = i / p.count * TAU + rnd(i) * .3, r = u * p.size * (.6 + rnd(i + 5) * .5), s = 26 * (1 - u) + 4;
          c.save(); c.translate(Math.cos(a) * r, Math.sin(a) * r); c.rotate(a + k.lt * 4); c.fillStyle = [p.c1, p.c2, p.c3][i % 3]; c.globalAlpha *= 1 - u * .8;
          if (i % 3 === 0) { c.beginPath(); c.arc(0, 0, s, 0, TAU); c.fill(); } else if (i % 3 === 1) { c.fillRect(-s, -s / 3, s * 2, s * .66); } else { c.beginPath(); c.moveTo(0, -s); c.lineTo(s, s); c.lineTo(-s, s); c.fill(); } c.restore(); } } },
      orbit: { name: 'نقاط تدور', cat: CAT.mg, icon: '🪐', y: 0.35, dur: 3, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['count', 'العدد', 'num', 2, 20, 1], ['size', 'نصف القطر', 'num', 60, 600, 10], ['speed', 'السرعة', 'num', 0.2, 5, 0.1], ['ring', 'إظهار الحلقة', 'bool']], def: { color: '#22D3EE', count: 6, size: 280, speed: 1.2, ring: true },
        draw(c, p, k) { if (p.ring) { c.strokeStyle = hexA(p.color, .25); c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, p.size, p.size * .35, 0, 0, TAU); c.stroke(); }
          for (let i = 0; i < p.count; i++) { const a = k.lt * p.speed + i / p.count * TAU, z = Math.sin(a); c.fillStyle = hexA(p.color, .5 + .5 * z); c.beginPath(); c.arc(Math.cos(a) * p.size, z * p.size * .35, 10 + 8 * (z + 1), 0, TAU); c.fill(); } } },
      waves: { name: 'خطوط موجية', cat: CAT.mg, icon: '〰️', y: 0.5, dur: 3, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['count', 'العدد', 'num', 1, 8, 1], ['width', 'العرض', 'num', 200, 1080, 10], ['amp', 'الارتفاع', 'num', 5, 150, 5]], def: { color: '#FFD60A', count: 3, width: 800, amp: 40 },
        draw(c, p, k) { c.lineCap = 'round'; for (let j = 0; j < p.count; j++) { c.strokeStyle = hexA(p.color, 1 - j * .25); c.lineWidth = 8 - j; c.beginPath(); for (let x = -p.width / 2; x <= p.width / 2; x += 10) { const y = Math.sin(x / 70 + k.lt * 4 + j) * p.amp + j * 40; x === -p.width / 2 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } } },
      scribble: { name: 'شخبطة يدوية', cat: CAT.mg, icon: '✏️', y: 0.4, dur: 2.5, sfx: 'swipe',
        fields: [['color', 'اللون', 'color'], ['width', 'العرض', 'num', 100, 900, 10], ['thick', 'السماكة', 'num', 3, 30, 1], ['loops', 'اللفات', 'num', 3, 20, 1]], def: { color: '#FF3B30', width: 500, thick: 10, loops: 8 },
        draw(c, p, k) { const q = E.out(k.lt / .8); c.strokeStyle = p.color; c.lineWidth = p.thick; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); const n = 120;
          for (let i = 0; i <= n * q; i++) { const u = i / n, x = p.width / 2 - u * p.width, y = Math.sin(u * p.loops * TAU) * 30 + (rnd(i) - .5) * 8; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } },
      chevrons: { name: 'أسهم متتابعة', cat: CAT.mg, icon: '⏩', y: 0.5, dur: 3, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['count', 'العدد', 'num', 2, 8, 1], ['dir', 'الاتجاه', 'sel', { left: '←', right: '→', up: '↑', down: '↓' }], ['size', 'الحجم', 'num', 20, 120, 2]], def: { color: '#FFD60A', count: 4, dir: 'left', size: 50 },
        draw(c, p, k) { const rot = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[p.dir]; c.rotate(rot); c.lineWidth = p.size * .28; c.lineCap = 'round'; c.lineJoin = 'round';
          for (let i = 0; i < p.count; i++) { const ph = (k.lt * 1.8 - i / p.count) % 1, a = Math.max(0, Math.sin((1 - ph) * Math.PI)); c.strokeStyle = hexA(p.color, a); const x = (i - p.count / 2) * p.size * 1.3; c.beginPath(); c.moveTo(x - p.size * .4, -p.size * .7); c.lineTo(x + p.size * .4, 0); c.lineTo(x - p.size * .4, p.size * .7); c.stroke(); } } },
      corners: { name: 'زوايا إطار', cat: CAT.mg, icon: '⛶', y: 0.4, dur: 3, sfx: 'click',
        fields: [['w', 'العرض', 'num', 80, 1000, 10], ['h', 'الارتفاع', 'num', 80, 1600, 10], ['len', 'طول الزاوية', 'num', 20, 300, 5], ['thick', 'السماكة', 'num', 3, 30, 1], ['color', 'اللون', 'color']], def: { w: 520, h: 520, len: 90, thick: 10, color: '#FFFFFF' },
        draw(c, p, k) { const s = 1 + (1 - E.out(k.lt / .5)) * .4 + Math.sin(k.lt * 4) * .015, w = p.w * s / 2, h = p.h * s / 2, L = p.len; c.strokeStyle = p.color; c.lineWidth = p.thick; c.lineCap = 'round';
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { c.beginPath(); c.moveTo(sx * w, sy * (h - L)); c.lineTo(sx * w, sy * h); c.lineTo(sx * (w - L), sy * h); c.stroke(); }); } },
      blob: { name: 'شكل سائل', cat: CAT.mg, icon: '🫧', y: 0.35, dur: 3, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['size', 'الحجم', 'num', 80, 700, 10], ['text', 'نص داخله', 'text'], ['font', 'الخط', FONT], ['tcolor', 'لون النص', 'color']], def: { color: '#7C3AED', size: 260, text: '', font: 'Lalezar', tcolor: '#FFFFFF' },
        draw(c, p, k) { c.fillStyle = p.color; c.beginPath(); const n = 8; for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = p.size * (1 + .08 * Math.sin(a * 3 + k.lt * 2) + .06 * Math.sin(a * 5 - k.lt * 3)); const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); c.fill();
          if (p.text) T(c, p.text, 0, 6, { font: p.font, size: p.size * .45, color: p.tcolor, maxW: p.size * 1.7 }); } },
      sparkles: { name: 'لمعات نجوم', cat: CAT.mg, icon: '✨', y: 0.35, dur: 2.5, sfx: 'ding',
        fields: [['color', 'اللون', 'color'], ['count', 'العدد', 'num', 3, 30, 1], ['area', 'المساحة', 'num', 100, 900, 10]], def: { color: '#FFF6B0', count: 10, area: 420 },
        draw(c, p, k) { for (let i = 0; i < p.count; i++) { const ph = (k.lt * (.8 + rnd(i) * .8) + rnd(i + 2)) % 1, s = Math.sin(ph * Math.PI) * (18 + rnd(i + 4) * 30);
          c.save(); c.translate((rnd(i + 9) - .5) * p.area * 2, (rnd(i + 13) - .5) * p.area * 1.4); c.rotate(ph); c.fillStyle = p.color; c.shadowColor = p.color; c.shadowBlur = 20; c.beginPath(); c.moveTo(0, -s * 2); c.quadraticCurveTo(0, 0, s * 2, 0); c.quadraticCurveTo(0, 0, 0, s * 2); c.quadraticCurveTo(0, 0, -s * 2, 0); c.quadraticCurveTo(0, 0, 0, -s * 2); c.fill(); c.restore(); } } },
      textring: { name: 'نص يدور بدائرة', cat: CAT.mg, icon: '🔄', y: 0.35, dur: 4, sfx: 'none',
        fields: [['text', 'النص', 'text'], ['font', 'الخط', FONT], ['size', 'نصف القطر', 'num', 80, 500, 5], ['color', 'اللون', 'color'], ['center', 'إيموجي بالنص', 'text'], ['speed', 'السرعة', 'num', 0.1, 3, 0.1]],
        def: { text: 'حصري • جديد • مجرّب • أصلي •', font: 'Tajawal', size: 200, color: '#FFFFFF', center: '🔋', speed: 0.6 },
        draw(c, p, k) { // كلمات كاملة على الدائرة (الحروف العربية تبقى متصلة)
          const ws = String(p.text).split(/\s+/).filter(Boolean), R = p.size, fs = p.size * .22; c.save(); c.rotate(k.lt * p.speed); c.font = F(p.font, fs);
          const wd = ws.map(w => c.measureText(w).width + fs * .5), tot = wd.reduce((a, b) => a + b, 0), sc = Math.min(1, TAU * R * .95 / tot); let ang = 0;
          ws.forEach((w, i) => { const a = (wd[i] * sc) / R; c.save(); c.rotate(ang + a / 2); c.translate(0, -R); c.scale(sc, sc); T(c, w, 0, 0, { font: p.font, size: fs, color: p.color }); c.restore(); ang += a; });
          c.restore(); if (p.center) emojiAt(c, p.center, 0, 0, p.size * .7); } },
      shapebadge: { name: 'شكل فيه نص', cat: CAT.mg, icon: '⭐', y: 0.3, x: 0.75, dur: 3, sfx: 'pop',
        fields: [['shape', 'الشكل', 'sel', { star: 'نجمة', heart: 'قلب', circle: 'دائرة', burst: 'انفجار' }], ['text', 'النص', 'text'], ['font', 'الخط', FONT], ['bg', 'اللون', 'color'], ['color', 'لون النص', 'color'], ['size', 'الحجم', 'num', 60, 400, 5]],
        def: { shape: 'burst', text: 'جديد!', font: 'Lalezar', bg: '#FFD60A', color: '#111111', size: 170 },
        draw(c, p, k) { const s = p.size; c.save(); c.rotate(Math.sin(k.lt * 2) * .08); c.fillStyle = p.bg; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 20;
          if (p.shape === 'star') { star(c, 5, s, s * .5); c.fill(); } else if (p.shape === 'heart') { c.translate(0, s * .3); heart(c, s); c.fill(); c.translate(0, -s * .3); } else if (p.shape === 'circle') { c.beginPath(); c.arc(0, 0, s, 0, TAU); c.fill(); } else { star(c, 16, s, s * .8); c.fill(); }
          c.restore(); T(c, p.text, 0, 6, { font: p.font, size: s * .38, color: p.color, maxW: s * 1.5 }); } },
      spinner: { name: 'دائرة تحميل', cat: CAT.mg, icon: '🌀', y: 0.4, dur: 2.5, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['size', 'الحجم', 'num', 30, 300, 5]], def: { color: '#FFFFFF', size: 90 },
        draw(c, p, k) { c.rotate(k.lt * 6); c.lineWidth = p.size * .2; c.lineCap = 'round'; c.strokeStyle = hexA(p.color, .2); c.beginPath(); c.arc(0, 0, p.size, 0, TAU); c.stroke(); c.strokeStyle = p.color; c.beginPath(); c.arc(0, 0, p.size, 0, Math.PI * (.4 + .5 * Math.abs(Math.sin(k.lt * 2)))); c.stroke(); } },
      bar: { name: 'شريط وقت متناقص', cat: CAT.mg, icon: '⏲️', y: 0.95, dur: 5, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['track', 'لون الخلفية', 'color'], ['width', 'العرض', 'num', 100, 1080, 10], ['thick', 'السماكة', 'num', 4, 60, 1]], def: { color: '#FF3B30', track: '#FFFFFF', width: 900, thick: 14 },
        draw(c, p, k) { const f = 1 - k.lt / k.d; c.fillStyle = hexA(p.track, .25); rr(c, -p.width / 2, -p.thick / 2, p.width, p.thick, p.thick / 2); c.fill(); c.fillStyle = p.color; rr(c, -p.width / 2, -p.thick / 2, p.width * f, p.thick, p.thick / 2); c.fill(); } },
      sunburst: { name: 'أشعة دوّارة', cat: CAT.mg, icon: '☀️', full: true, dur: 3, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['alpha', 'القوة', 'num', 0.05, 0.8, 0.05], ['rays', 'عدد الأشعة', 'num', 6, 40, 1], ['cy', 'مكان المركز', 'num', 0, 1, 0.01]], def: { color: '#FFD60A', alpha: 0.25, rays: 18, cy: 0.35 },
        draw(c, p, k) { c.save(); c.translate(540, p.cy * 1920); c.rotate(k.lt * .3); c.fillStyle = hexA(p.color, p.alpha); for (let i = 0; i < p.rays; i++) { const a = i / p.rays * TAU, w = Math.PI / p.rays; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 2400, a, a + w); c.fill(); } c.restore(); } },
      grid: { name: 'شبكة خطوط', cat: CAT.mg, icon: '#', full: true, still: true, dur: 4, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['alpha', 'القوة', 'num', 0.03, 0.6, 0.01], ['step', 'المسافة', 'num', 30, 300, 5]], def: { color: '#FFFFFF', alpha: 0.12, step: 90 },
        draw(c, p) { c.strokeStyle = hexA(p.color, p.alpha); c.lineWidth = 2; for (let x = 0; x <= 1080; x += p.step) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 1920); c.stroke(); } for (let y = 0; y <= 1920; y += p.step) { c.beginPath(); c.moveTo(0, y); c.lineTo(1080, y); c.stroke(); } } },

      // ====================================================== مؤثرات FX (تغطي الشاشة)
      grain: { name: 'حبيبات فيلم', cat: CAT.fx, icon: '🎞️', full: true, dur: 4, sfx: 'none',
        fields: [['amount', 'الكثافة', 'num', 50, 3000, 50], ['alpha', 'القوة', 'num', 0.02, 0.5, 0.01]], def: { amount: 900, alpha: 0.12 },
        draw(c, p, k) { const f = Math.floor(k.lt * 24); for (let i = 0; i < p.amount; i++) { c.fillStyle = rnd(i + f * 7.1) > .5 ? `rgba(255,255,255,${p.alpha})` : `rgba(0,0,0,${p.alpha})`; c.fillRect(rnd(i * 3.3 + f) * 1080, rnd(i * 5.7 + f * 2) * 1920, 3, 3); } } },
      dust: { name: 'جزيئات طايرة', cat: CAT.fx, icon: '🌫️', full: true, dur: 5, sfx: 'none',
        fields: [['count', 'العدد', 'num', 10, 200, 5], ['color', 'اللون', 'color'], ['size', 'الحجم', 'num', 1, 20, 1], ['speed', 'السرعة', 'num', 5, 200, 5]], def: { count: 60, color: '#FFF3D6', size: 5, speed: 40 },
        draw(c, p, k) { for (let i = 0; i < p.count; i++) { const x = (rnd(i) * 1080 + Math.sin(k.lt * .7 + i) * 30), y = ((rnd(i + 50) * 1920 - k.lt * p.speed * (.5 + rnd(i + 9))) % 1920 + 1920) % 1920;
          c.fillStyle = hexA(p.color, .25 + .5 * rnd(i + 3)); c.beginPath(); c.arc(x, y, p.size * (.4 + rnd(i + 7)), 0, TAU); c.fill(); } } },
      confetti: { name: 'كونفيتي', cat: CAT.fx, icon: '🎉', full: true, dur: 3.5, sfx: 'pop',
        fields: [['count', 'العدد', 'num', 20, 300, 10], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['c3', 'لون ٣', 'color'], ['c4', 'لون ٤', 'color']], def: { count: 120, c1: '#FFD60A', c2: '#FF3B30', c3: '#22D3EE', c4: '#34D399' },
        draw(c, p, k) { const cols = [p.c1, p.c2, p.c3, p.c4]; for (let i = 0; i < p.count; i++) { const st = rnd(i) * .8, lt = k.lt - st; if (lt < 0) continue; const x = rnd(i + 1) * 1080 + Math.sin(lt * 3 + i) * 40, y = -40 + lt * (500 + rnd(i + 2) * 500);
          if (y > 1960) continue; c.save(); c.translate(x, y); c.rotate(lt * (3 + rnd(i + 4) * 6)); c.scale(1, Math.cos(lt * 8 + i)); c.fillStyle = cols[i % 4]; c.fillRect(-10, -6, 20, 12); c.restore(); } } },
      bokeh: { name: 'دوائر ضوء بوكيه', cat: CAT.fx, icon: '🔵', full: true, dur: 5, sfx: 'none',
        fields: [['count', 'العدد', 'num', 4, 60, 1], ['color', 'اللون', 'color'], ['alpha', 'القوة', 'num', 0.05, 0.6, 0.01], ['size', 'الحجم', 'num', 20, 200, 5]], def: { count: 18, color: '#FFD9A0', alpha: 0.2, size: 90 },
        draw(c, p, k) { for (let i = 0; i < p.count; i++) { const x = rnd(i) * 1080 + Math.sin(k.lt * .3 + i) * 60, y = rnd(i + 30) * 1920 + Math.cos(k.lt * .25 + i) * 60, r = p.size * (.5 + rnd(i + 5));
          const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hexA(p.color, p.alpha)); g.addColorStop(.8, hexA(p.color, p.alpha * .6)); g.addColorStop(1, hexA(p.color, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } } },
      speedlines: { name: 'خطوط سرعة', cat: CAT.fx, icon: '💨', full: true, dur: 1.5, sfx: 'whoosh',
        fields: [['color', 'اللون', 'color'], ['count', 'العدد', 'num', 10, 150, 5], ['alpha', 'القوة', 'num', 0.1, 1, 0.05], ['cy', 'مكان المركز', 'num', 0, 1, 0.01]], def: { color: '#FFFFFF', count: 60, alpha: 0.6, cy: 0.4 },
        draw(c, p, k) { const f = Math.floor(k.lt * 20), cx = 540, cy = p.cy * 1920; for (let i = 0; i < p.count; i++) { const a = rnd(i + f * 13) * TAU, r0 = 420 + rnd(i + f) * 300, r1 = r0 + 300 + rnd(i * 2 + f) * 900;
          c.strokeStyle = hexA(p.color, p.alpha * rnd(i + 3 + f)); c.lineWidth = 2 + rnd(i + f * 2) * 8; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke(); } } },
      vhs: { name: 'شريط VHS', cat: CAT.fx, icon: '📼', full: true, dur: 4, sfx: 'click',
        fields: [['label', 'النص', 'text'], ['date', 'التاريخ', 'text'], ['color', 'لون النص', 'color'], ['lines', 'خطوط', 'bool']], def: { label: 'PLAY ▶', date: 'OCT. 23 2026', color: '#FFFFFF', lines: true },
        draw(c, p, k) { const f = Math.floor(k.lt * 15); if (p.lines) { c.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < 1920; y += 6) c.fillRect(0, y, 1080, 2); }
          const y = (k.lt * 400) % 2200 - 100; c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(0, y, 1080, 60 + rnd(f) * 40);
          c.save(); c.shadowColor = '#00f'; c.shadowOffsetX = 3; ltr(c, p.label, 90, 140, 'Rubik', 64, p.color, 'left'); ltr(c, p.date, 90, 1780, 'Rubik', 52, p.color, 'left'); const s = Math.floor(k.t); ltr(c, `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, 990, 1780, 'Rubik', 52, p.color, 'right'); c.restore(); } },
      burn: { name: 'حرق فيلم', cat: CAT.fx, icon: '🔥', full: true, dur: 1, sfx: 'whoosh',
        fields: [['c1', 'اللون ١', 'color'], ['c2', 'اللون ٢', 'color']], def: { c1: '#FF6A00', c2: '#FFE29A' },
        draw(c, p, k) { const u = k.lt / k.d, a = Math.sin(u * Math.PI); c.globalCompositeOperation = 'lighter';
          [[200 + u * 600, 500, p.c1, 900], [900 - u * 500, 1400, p.c2, 800], [540, 960, p.c1, 1300 * u]].forEach(([x, y, col, r]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(1, r)); g.addColorStop(0, hexA(col, a)); g.addColorStop(1, hexA(col, 0)); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); }); } },
      flare: { name: 'وهج عدسة', cat: CAT.fx, icon: '🌟', full: true, dur: 2.5, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['y', 'الارتفاع', 'num', 0, 1, 0.01]], def: { color: '#FFD9A0', y: 0.2 },
        draw(c, p, k) { const u = k.lt / k.d, x = -200 + u * 1500, y = p.y * 1920, a = Math.sin(u * Math.PI); c.globalCompositeOperation = 'lighter';
          const g = c.createRadialGradient(x, y, 0, x, y, 350); g.addColorStop(0, hexA('#FFFFFF', .9 * a)); g.addColorStop(.2, hexA(p.color, .5 * a)); g.addColorStop(1, hexA(p.color, 0)); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
          c.fillStyle = hexA(p.color, .35 * a); c.fillRect(0, y - 4, 1080, 8); [.3, .55, .8].forEach((f, i) => { const fx = x + (540 - x) * f * 2, fy = y + (960 - y) * f * 2; c.fillStyle = hexA(p.color, .15 * a); c.beginPath(); c.arc(fx, fy, 40 + i * 30, 0, TAU); c.fill(); }); } },
      tint: { name: 'لون فوق الفيديو', cat: CAT.fx, icon: '🎨', full: true, still: true, dur: 4, sfx: 'none',
        fields: [['color', 'اللون', 'color'], ['alpha', 'القوة', 'num', 0.03, 0.8, 0.01], ['mode', 'النوع', 'sel', { flat: 'سادة', top: 'تدرج من فوق', bottom: 'تدرج من تحت' }]], def: { color: '#FF7A1A', alpha: 0.18, mode: 'flat' },
        draw(c, p) { if (p.mode === 'flat') c.fillStyle = hexA(p.color, p.alpha); else { const g = c.createLinearGradient(0, p.mode === 'top' ? 0 : 1920, 0, p.mode === 'top' ? 1100 : 820); g.addColorStop(0, hexA(p.color, p.alpha * 2.5)); g.addColorStop(1, hexA(p.color, 0)); c.fillStyle = g; } c.fillRect(0, 0, 1080, 1920); } },
      emojirain: { name: 'مطر إيموجي', cat: CAT.fx, icon: '🌧️', full: true, dur: 3.5, sfx: 'pop',
        fields: [['chars', 'الإيموجي (بمسافات)', 'text'], ['count', 'العدد', 'num', 5, 80, 1], ['size', 'الحجم', 'num', 30, 200, 5]], def: { chars: '🔋 ⚡ 🔥', count: 26, size: 90 },
        draw(c, p, k) { const ch = String(p.chars).split(/\s+/).filter(Boolean); if (!ch.length) return; for (let i = 0; i < p.count; i++) { const st = rnd(i) * 1.2, lt = k.lt - st; if (lt < 0) continue; const y = -100 + lt * (600 + rnd(i + 1) * 500); if (y > 2050) continue;
          c.save(); c.translate(rnd(i + 2) * 1080, y); c.rotate(Math.sin(lt * 3 + i) * .4); emojiAt(c, ch[i % ch.length], 0, 0, p.size * (.6 + rnd(i + 3) * .6)); c.restore(); } } },
      snow: { name: 'ثلج', cat: CAT.fx, icon: '❄️', full: true, dur: 5, sfx: 'none',
        fields: [['count', 'العدد', 'num', 20, 400, 10], ['color', 'اللون', 'color'], ['speed', 'السرعة', 'num', 20, 400, 10]], def: { count: 150, color: '#FFFFFF', speed: 120 },
        draw(c, p, k) { for (let i = 0; i < p.count; i++) { const r = 2 + rnd(i) * 6, y = ((rnd(i + 3) * 1920 + k.lt * p.speed * (.5 + r / 8)) % 1960) - 20, x = rnd(i + 5) * 1080 + Math.sin(k.lt + i) * 25; c.fillStyle = hexA(p.color, .4 + rnd(i + 7) * .5); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } } },
      rain: { name: 'مطر', cat: CAT.fx, icon: '🌧', full: true, dur: 5, sfx: 'none',
        fields: [['count', 'العدد', 'num', 20, 400, 10], ['color', 'اللون', 'color'], ['angle', 'الميلان', 'num', -30, 30, 1]], def: { count: 180, color: '#BFD9FF', angle: 10 },
        draw(c, p, k) { const dx = Math.tan(p.angle * Math.PI / 180) * 60; c.lineWidth = 2; for (let i = 0; i < p.count; i++) { const y = ((rnd(i) * 1920 + k.lt * 1800 * (.8 + rnd(i + 1) * .4)) % 2000) - 40, x = rnd(i + 2) * 1180 - 50 + y * dx / 60 * .2; c.strokeStyle = hexA(p.color, .25 + rnd(i + 3) * .4); c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, y + 60); c.stroke(); } } },
      fireworks: { name: 'ألعاب نارية', cat: CAT.fx, icon: '🎇', full: true, dur: 4, sfx: 'impact',
        fields: [['count', 'عدد الانفجارات', 'num', 1, 10, 1], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['c3', 'لون ٣', 'color']], def: { count: 4, c1: '#FFD60A', c2: '#FF3B5C', c3: '#22D3EE' },
        draw(c, p, k) { const cols = [p.c1, p.c2, p.c3]; c.globalCompositeOperation = 'lighter'; for (let b = 0; b < p.count; b++) { const st = b * k.d / (p.count + 1), u = (k.lt - st) / 1.4; if (u < 0 || u > 1) continue;
          const cx = 200 + rnd(b) * 680, cy = 250 + rnd(b + 3) * 700, col = cols[b % 3]; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = E.out(u) * (220 + rnd(i + b) * 80); c.fillStyle = hexA(col, 1 - u); c.beginPath(); c.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r + u * u * 120, 6 * (1 - u) + 2, 0, TAU); c.fill(); } } } },
      lightsweep: { name: 'لمعة ضوء تعبر', cat: CAT.fx, icon: '🔆', full: true, dur: 1.2, sfx: 'whoosh',
        fields: [['color', 'اللون', 'color'], ['alpha', 'القوة', 'num', 0.1, 1, 0.05], ['width', 'العرض', 'num', 50, 600, 10]], def: { color: '#FFFFFF', alpha: 0.5, width: 240 },
        draw(c, p, k) { const u = k.lt / k.d, x = -600 + u * 2300; c.save(); c.translate(x, 960); c.rotate(.35); const g = c.createLinearGradient(-p.width, 0, p.width, 0); g.addColorStop(0, hexA(p.color, 0)); g.addColorStop(.5, hexA(p.color, p.alpha)); g.addColorStop(1, hexA(p.color, 0)); c.fillStyle = g; c.fillRect(-p.width, -1600, p.width * 2, 3200); c.restore(); } },
      heartsfx: { name: 'قلوب تغطي الشاشة', cat: CAT.fx, icon: '💗', full: true, dur: 3, sfx: 'pop',
        fields: [['count', 'العدد', 'num', 5, 80, 1], ['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color']], def: { count: 30, c1: '#FF3B5C', c2: '#FF8FB1' },
        draw(c, p, k) { for (let i = 0; i < p.count; i++) { const st = rnd(i) * k.d * .5, lt = k.lt - st; if (lt < 0) continue; const u = lt / 2.2; if (u > 1) continue; c.save(); c.translate(rnd(i + 1) * 1080 + Math.sin(lt * 2 + i) * 40, 2000 - u * 2200); c.globalAlpha *= Math.min(1, (1 - u) * 2); const s = .5 + rnd(i + 2); c.scale(s, s); c.fillStyle = i % 2 ? p.c1 : p.c2; heart(c, 60); c.fill(); c.restore(); } } },

      // ====================================================== انتقالات (حطها على مكان القطعة)
      wipe: { name: 'مسح بلون', cat: CAT.tr, icon: '◧', full: true, dur: 0.8, sfx: 'swipe',
        fields: [['color', 'اللون', 'color'], ['dir', 'الاتجاه', 'sel', { left: '←', right: '→', up: '↑', down: '↓' }]], def: { color: '#FFD60A', dir: 'left' },
        draw(c, p, k) { const u = k.lt / k.d, a = E.inOut(u * 2), b = E.inOut(u * 2 - 1); c.fillStyle = p.color;
          if (p.dir === 'left' || p.dir === 'right') { const s = p.dir === 'left' ? -1 : 1, x0 = s > 0 ? 1080 * b : 1080 * (1 - a), x1 = s > 0 ? 1080 * a : 1080 * (1 - b); c.fillRect(Math.min(x0, x1), 0, Math.abs(x1 - x0), 1920); }
          else { const s = p.dir === 'up' ? -1 : 1, y0 = s > 0 ? 1920 * b : 1920 * (1 - a), y1 = s > 0 ? 1920 * a : 1920 * (1 - b); c.fillRect(0, Math.min(y0, y1), 1080, Math.abs(y1 - y0)); } } },
      circlewipe: { name: 'دائرة تغطي', cat: CAT.tr, icon: '⚪', full: true, dur: 0.8, sfx: 'whoosh',
        fields: [['color', 'اللون', 'color'], ['cy', 'المركز', 'num', 0, 1, 0.01]], def: { color: '#111111', cy: 0.45 },
        draw(c, p, k) { const u = k.lt / k.d, r = u < .5 ? E.inOut(u * 2) : 1 - E.inOut(u * 2 - 1); c.fillStyle = p.color; c.beginPath(); c.arc(540, p.cy * 1920, r * 2300, 0, TAU); c.fill(); } },
      barstr: { name: 'أشرطة ملوّنة', cat: CAT.tr, icon: '▤', full: true, dur: 0.9, sfx: 'swipe',
        fields: [['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color'], ['c3', 'لون ٣', 'color'], ['count', 'العدد', 'num', 3, 12, 1]], def: { c1: '#FFD60A', c2: '#FF3B30', c3: '#111111', count: 6 },
        draw(c, p, k) { const h = 1920 / p.count, cols = [p.c1, p.c2, p.c3]; for (let i = 0; i < p.count; i++) { const u = clamp((k.lt / k.d) * 1.4 - i * .05, 0, 1), a = E.inOut(u * 2), b = E.inOut(u * 2 - 1); c.fillStyle = cols[i % 3]; c.fillRect(1080 * (1 - a), i * h, 1080 * (a - b), h + 1); } } },
      whip: { name: 'ويب سريع', cat: CAT.tr, icon: '💨', full: true, dur: 0.5, sfx: 'whoosh',
        fields: [['color', 'اللون', 'color']], def: { color: '#FFFFFF' },
        draw(c, p, k) { const u = k.lt / k.d, a = Math.sin(u * Math.PI); for (let i = 0; i < 40; i++) { const y = rnd(i) * 1920, w = 300 + rnd(i + 1) * 900, x = -w + (1080 + w) * ((u * 1.5 + rnd(i + 2)) % 1); c.fillStyle = hexA(p.color, a * (.2 + rnd(i + 3) * .5)); c.fillRect(x, y, w, 6 + rnd(i + 4) * 40); } c.fillStyle = hexA(p.color, a * .35); c.fillRect(0, 0, 1080, 1920); } },
      zoomburst: { name: 'انفجار ضوئي', cat: CAT.tr, icon: '💥', full: true, dur: 0.6, sfx: 'impact',
        fields: [['color', 'اللون', 'color'], ['cy', 'المركز', 'num', 0, 1, 0.01]], def: { color: '#FFFFFF', cy: 0.45 },
        draw(c, p, k) { const u = k.lt / k.d, a = Math.sin(u * Math.PI), y = p.cy * 1920; const g = c.createRadialGradient(540, y, 0, 540, y, 1400 * u + 100); g.addColorStop(0, hexA(p.color, a)); g.addColorStop(1, hexA(p.color, a * .2)); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
          for (let i = 0; i < 30; i++) { const an = i / 30 * TAU; c.strokeStyle = hexA(p.color, a * .7); c.lineWidth = 6; c.beginPath(); c.moveTo(540 + Math.cos(an) * 200 * u, y + Math.sin(an) * 200 * u); c.lineTo(540 + Math.cos(an) * 1400 * u, y + Math.sin(an) * 1400 * u); c.stroke(); } } },
      diamonds: { name: 'معيّنات', cat: CAT.tr, icon: '🔷', full: true, dur: 0.9, sfx: 'swipe',
        fields: [['color', 'اللون', 'color'], ['size', 'الحجم', 'num', 60, 300, 10]], def: { color: '#7C3AED', size: 150 },
        draw(c, p, k) { const u = k.lt / k.d, s = p.size; c.fillStyle = p.color; for (let y = 0; y <= 1920 + s; y += s) for (let x = 0; x <= 1080 + s; x += s) { const d = (x / 1080 + y / 1920) / 2, q = clamp(u * 2.2 - d * .6, 0, 2), r = (q < 1 ? E.inOut(q) : 1 - E.inOut(q - 1)) * s * .75; if (r <= 0) continue; c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r, y); c.lineTo(x, y + r); c.lineTo(x - r, y); c.fill(); } } },
      inktr: { name: 'بقع حبر', cat: CAT.tr, icon: '🖤', full: true, dur: 1, sfx: 'whoosh',
        fields: [['color', 'اللون', 'color']], def: { color: '#111111' },
        draw(c, p, k) { const u = k.lt / k.d, q = u < .5 ? E.inOut(u * 2) : 1 - E.inOut(u * 2 - 1); c.fillStyle = p.color; for (let i = 0; i < 9; i++) { const x = rnd(i) * 1080, y = rnd(i + 4) * 1920, r = q * (500 + rnd(i + 8) * 500); c.beginPath(); for (let j = 0; j <= 30; j++) { const a = j / 30 * TAU, rr2 = r * (1 + .15 * Math.sin(a * 5 + i)); j ? c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2) : c.moveTo(x + rr2, y); } c.fill(); } } },
      slidetr: { name: 'لوحتين تنزلق', cat: CAT.tr, icon: '◫', full: true, dur: 0.9, sfx: 'swipe',
        fields: [['c1', 'لون ١', 'color'], ['c2', 'لون ٢', 'color']], def: { c1: '#FFD60A', c2: '#111111' },
        draw(c, p, k) { const u = k.lt / k.d, a = E.inOut(u * 2), b = E.inOut(u * 2 - 1); c.fillStyle = p.c1; c.fillRect(1080 * (1 - a) - 1080 * b, 0, 1080, 960); c.fillStyle = p.c2; c.fillRect(-1080 * (1 - a) + 1080 * b, 960, 1080, 960); } }
    };
    Object.assign(G.TYPES, N);

    // ====================================================== قوالب جاهزة (نسخ معدّلة من الأنواع)
    const PRE = [
      ['proscons', 'compare', CAT.list, '👍', 'مميزات وعيوب', { rightTitle: 'المميزات', rightItems: 'سعة عالية\nخفيفة\nعمر طويل', leftTitle: 'العيوب', leftItems: 'سعرها غالي\nتحتاج شاحن خاص' }],
      ['dosdonts', 'compare', CAT.list, '🙅', 'افعل ولا تفعل', { rightTitle: 'افعل', rightItems: 'اشحنها بشاحنها\nخلها بمكان بارد', leftTitle: 'لا تفعل', leftItems: 'لا تخليها بالشمس\nلا تشحنها طول الليل' }],
      ['mythfact', 'compare', CAT.list, '🧐', 'خرافة وحقيقة', { rightTitle: 'حقيقة', rightItems: 'الحرارة تضرها', leftTitle: 'خرافة', leftItems: 'لازم تفضيها كاملة' }],
      ['ranking', 'list', CAT.list, '🥇', 'ترتيب مرقّم', { title: 'أفضل ٣ بطاريات', items: 'أنكر\nريدارك\nباور', mark: 'number', accent: '#FFD60A' }],
      ['wronglist', 'list', CAT.list, '🚫', 'قائمة أخطاء', { title: 'أخطاء شائعة', items: 'تشحنها طول الليل\nتخليها بالسيارة\nتشتري الأرخص', mark: 'cross', accent: '#FF3B30' }],
      ['titleneon', 'title', CAT.text, '🟪', 'عنوان بنفسجي مايل', { style: 'tilt', bg: '#7C3AED', color: '#FFFFFF', text: 'معلومة مهمة' }],
      ['titleoutline', 'title', CAT.text, '⬜', 'عنوان بإطار', { style: 'outline', bg: '#FFFFFF', color: '#FFFFFF', text: 'انتبه' }],
      ['titleunder', 'title', CAT.text, '➖', 'عنوان بخط تحته', { style: 'underline', bg: '#FF3B30', color: '#FFFFFF', text: 'السبب الحقيقي' }],
      ['share', 'cta', CAT.cta, '📤', 'شاركه مع ربعك', { text: 'شاركه مع ربعك 📤', bg: '#22D3EE' }],
      ['save', 'cta', CAT.cta, '🔖', 'احفظ الفيديو', { text: 'احفظ الفيديو عشان ترجع له 🔖', bg: '#FFFFFF' }],
      ['tagfriend', 'cta', CAT.cta, '👥', 'منشن صديقك', { text: 'منشن صديق يحتاج يعرف هذا 👇', bg: '#34D399' }],
      ['money', 'emojirain', CAT.fx, '💸', 'مطر فلوس', { chars: '💸 💵 💰' }],
      ['fireemoji', 'emojirain', CAT.fx, '🔥', 'مطر نار', { chars: '🔥 🔥 💥' }],
      ['goldsparks', 'sparkles', CAT.mg, '💫', 'لمعات ذهبية', { color: '#F2B33D', count: 16 }],
      ['redcircle', 'circle', CAT.sign, '🔴', 'دائرة حمراء مرسومة', { color: '#FF3B30', hand: true }],
      ['underlineY', 'circle', CAT.sign, '〽️', 'خط تحت أصفر', { shape: 'underline', color: '#FFD60A', w: 500 }],
      ['coldtint', 'tint', CAT.fx, '🧊', 'لون بارد', { color: '#3B82F6', alpha: 0.15 }],
      ['warmtint', 'tint', CAT.fx, '🌇', 'لون دافي من تحت', { color: '#FF7A1A', alpha: 0.18, mode: 'bottom' }],
      ['whiteflash', 'flash', CAT.tr, '⚪', 'فلاش أبيض سريع', { color: '#FFFFFF' }],
      ['blackfade', 'flash', CAT.tr, '⚫', 'تعتيم أسود', { color: '#000000' }]
    ];
    PRE.forEach(([id, base, cat, icon, name, over]) => {
      const b = G.TYPES[base]; if (!b) return;
      G.TYPES[id] = Object.assign({}, b, { name, cat, icon, def: Object.assign({}, b.def, over) });
    });
    G.CATS = Object.values(CAT);
  }
  if (typeof module === 'object' && module.exports) module.exports = add;
  else self.MontajiGFX.extend(add);
})();
