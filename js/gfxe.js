/* لقطة — الدفعة ١٠: ١٠٠ زيادة لـ «مؤثرات FX» و«انتقالات» و«لوكيشن وأماكن» */
(function () {
  function add(G) {
    const K = G.K7, { box, drop, nod, at, disc, ring, lin, seg, poly, ico, over, mix, wid, lumi, TAU } = K, { clamp, E, hexA, rr, rnd } = G.H, { fam, rows, AR, pad, sm, corners, pill, glass } = G.K10, PI = Math.PI, W = 1080, H = 1920;
    const ease = (k, a, d) => E.inOut(clamp((k.lt - a) / d, 0, 1)), bk = (k, a, d) => clamp(E.back(clamp((k.lt - a) / d, 0, 1)), 0, 1.15), grow = (k, a, d) => E.out(clamp((k.lt - (a || 0)) / (d || 1), 0, 1));
    const rad = (c, x, y, r, col, a0) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hexA(col, a0 == null ? 1 : a0)); g.addColorStop(1, hexA(col, 0)); return g; };
    const env = k => Math.min(clamp(k.lt / .4, 0, 1), clamp((k.d - k.lt) / .4, 0, 1));

    // ================================================================ مؤثرات FX
    const FX = 'مؤثرات FX', FPAL = [['#FF9A3C', '#FFD27A', '#FF4FA3'], ['#22D3EE', '#A855F7', '#FFFFFF'], ['#FFFFFF', '#F6E9CF', '#E99320'], ['#FF4D4D', '#FFC400', '#111111'], ['#B9F227', '#1FA3A8', '#FFFFFF']];
    const FXE = [
      ['تسريب ضوء', 'Light leak', [['دافي', 'Warm'], ['من الزاوية', 'Corner'], ['يمر', 'Sweep'], ['نبض', 'Pulse'], ['قوس قزح', 'Prism']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k); c.globalCompositeOperation = 'screen'; c.globalAlpha = e;
        if (m === 1) { c.fillStyle = rad(c, W, 0, 1200, p.c1, .9); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .8, 200, 600, p.c2, .7); c.fillRect(0, 0, W, H); }
        else if (m === 2) { const x = -600 + ((T * .4) % 1) * (W + 1200); c.fillStyle = lin(c, x - 400, 0, x + 400, 0, hexA(p.c1, 0), hexA(p.c1, .8), hexA(p.c2, .5), hexA(p.c2, 0)); c.fillRect(0, 0, W, H); }
        else if (m === 4) { c.fillStyle = lin(c, 0, H * .2 + Math.sin(T) * 200, W, H * .8, 'rgba(255,0,80,0)', 'rgba(255,60,60,.5)', 'rgba(255,200,0,.45)', 'rgba(0,220,160,.4)', 'rgba(60,120,255,.45)', 'rgba(160,0,255,0)'); c.fillRect(0, 0, W, H); }
        else { const s = m === 3 ? .6 + .4 * Math.sin(T * 2) : 1; c.fillStyle = rad(c, W * .15 + Math.sin(T * .7) * 120, H * .3, 1100 * s, p.c1, .85); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .9, H * .75 + Math.cos(T * .5) * 160, 800 * s, p.c3, .5); c.fillRect(0, 0, W, H); }
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      }],
      ['حبيبات فيلم', 'Film grain', [['ناعم', 'Fine'], ['خشن', 'Coarse'], ['خدوش', 'Scratches'], ['غبار وشعر', 'Dust & hair'], ['فيلم قديم', 'Old reel']], { full: 1 }, (c, p, k, m, T, U) => {
        const fr = Math.floor(T * 24), e = env(k);
        c.globalAlpha = e * (m === 1 ? .22 : .14); for (let i = 0; i < (m === 1 ? 2600 : 1800); i++) { const x = rnd(fr * 7.1 + i) * W, y = rnd(fr * 3.3 + i * 1.7) * H, s = m === 1 ? 4 : 2; c.fillStyle = rnd(i + fr) > .5 ? '#FFFFFF' : '#000000'; c.fillRect(x, y, s, s); }
        c.globalAlpha = e;
        if (m === 2 || m === 4) for (let i = 0; i < 3; i++) if (rnd(fr * 1.3 + i) > .4) { const x = rnd(fr + i * 9) * W; seg(c, x, 0, x + (rnd(i + fr) - .5) * 30, H, 'rgba(255,255,255,.35)', 1 + rnd(i) * 2); }
        if (m === 3 || m === 4) for (let i = 0; i < 12; i++) if (rnd(fr * 2.1 + i) > .6) { const x = rnd(fr * 5 + i) * W, y = rnd(fr * 4 + i) * H; disc(c, x, y, 2 + rnd(i) * 6, 'rgba(20,15,10,.7)'); if (i % 4 === 0) { c.strokeStyle = 'rgba(20,15,10,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 40, y - 30, x + 60, y + 40, x + 90, y + 10); c.stroke(); } }
        if (m === 4) { c.fillStyle = 'rgba(120,80,30,.18)'; c.fillRect(0, 0, W, H); c.globalAlpha = e * (rnd(fr) > .85 ? .25 : 0); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); }
        c.globalAlpha = 1;
      }],
      ['VHS', 'VHS', [['خطوط', 'Lines'], ['تشويش', 'Tracking'], ['مع وقت', 'Timestamp'], ['تشغيل', 'PLAY'], ['ألوان مزاحة', 'Colour bleed']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k), fr = Math.floor(T * 30); c.globalAlpha = e;
        for (let y = 0; y < H; y += 6) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, y, W, 2); }
        if (m === 1 || m === 4) { const by = ((T * 300) % (H + 200)) - 100; c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, by, W, 60); for (let i = 0; i < 40; i++) c.fillRect(rnd(fr + i) * W, by + rnd(i) * 60, 40 + rnd(i * 3) * 120, 2); }
        if (m === 4) { c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,0,60,.10)'; c.fillRect(6, 0, W, H); c.fillStyle = 'rgba(0,200,255,.10)'; c.fillRect(-6, 0, W, H); c.globalCompositeOperation = 'source-over'; }
        const vt = (s, x, y, z, al) => { c.save(); c.font = G.H.F('VT323', z); c.textAlign = al || 'left'; c.textBaseline = 'middle'; c.fillStyle = '#FFFFFF'; c.shadowColor = p.c1; c.shadowBlur = 10; c.fillText(s, x, y); c.restore(); };
        if (m === 2 || m === 3) { const s = Math.floor(k.lt); vt(m === 3 ? 'PLAY' : 'REC', 70, 140, 80); if (m === 3) { c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(250, 115); c.lineTo(290, 140); c.lineTo(250, 165); c.fill(); } else if (Math.sin(T * 6) > 0) disc(c, 230, 140, 16, '#FF2E2E'); vt(`00:${pad(Math.floor(s / 60))}:${pad(s % 60)}`, 70, H - 160, 80); if (m === 2) vt('DEC 22 2026', W - 70, H - 160, 70, 'right'); else vt('SP', W - 70, 140, 80, 'right'); }
        c.globalAlpha = 1;
      }],
      ['قلتش', 'Glitch', [['شرائح', 'Slices'], ['RGB', 'RGB split'], ['بكسلات', 'Blocks'], ['إشارة', 'Signal loss'], ['خفيف', 'Subtle']], { full: 1 }, (c, p, k, m, T, U) => {
        const fr = Math.floor(T * 16), on_ = m === 4 ? rnd(fr) > .8 : rnd(fr) > .35, e = env(k); if (!on_) return; c.globalAlpha = e;
        if (m === 0 || m === 4) for (let i = 0; i < (m === 4 ? 3 : 8); i++) { const y = rnd(fr * 3 + i) * H, h = 10 + rnd(fr + i * 7) * 90; c.fillStyle = hexA([p.c1, p.c2, '#FFFFFF'][i % 3], .35); c.fillRect((rnd(i + fr) - .5) * 120, y, W, h); }
        else if (m === 1) { c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,0,0,.18)'; c.fillRect(12 + rnd(fr) * 20, 0, W, H); c.fillStyle = 'rgba(0,255,255,.18)'; c.fillRect(-12 - rnd(fr) * 20, 0, W, H); c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(0, rnd(fr * 5 + i) * H, W, 4); } }
        else if (m === 2) for (let i = 0; i < 26; i++) { const s = 30 + rnd(i * fr) * 90; c.fillStyle = hexA([p.c1, p.c2, '#000000', '#FFFFFF'][i % 4], .6); c.fillRect(rnd(fr * 9 + i) * W, rnd(fr * 4 + i * 3) * H, s, s * (.3 + rnd(i))); }
        else { for (let i = 0; i < 1500; i++) { c.fillStyle = rnd(i + fr) > .5 ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.5)'; c.fillRect(rnd(i * 1.3 + fr) * W, rnd(i * 2.7 + fr) * H, 6, 3); } c.font = G.H.F('VT323', 90); c.fillStyle = '#FFFFFF'; c.textAlign = 'center'; c.fillText('NO SIGNAL', W / 2, H / 2); }
        c.globalAlpha = 1;
      }],
      ['مطر', 'Rain', [['خفيف', 'Light'], ['قوي', 'Heavy'], ['على الزجاج', 'On glass'], ['مايل', 'Wind-blown'], ['مع برق', 'Storm']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k), n = m === 1 || m === 4 ? 260 : 120, sl = m === 3 ? .45 : .08; c.globalAlpha = e;
        if (m === 2) { for (let i = 0; i < 70; i++) { const x = rnd(i) * W, y0 = rnd(i + 3) * H, f = ((T * (.05 + rnd(i + 5) * .15)) + rnd(i + 7)) % 1, y = y0 + f * 300, r = 6 + rnd(i + 2) * 16; c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(x, y, r * .8, r, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(x - r * .25, y - r * .3, r * .25, 0, TAU); c.fill(); } }
        else { c.strokeStyle = 'rgba(220,235,255,.55)'; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const sp = 1800 + rnd(i) * 1200, L = 40 + rnd(i + 1) * 60, y = ((T * sp + rnd(i + 2) * H) % (H + 200)) - 100, x = (rnd(i + 3) * (W + 600) - 300 + y * sl) % (W + 200); c.lineWidth = 1.5 + rnd(i) * 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L * sl, y + L); c.stroke(); } }
        if (m === 4) { const fl = (T % 3.2); if (fl < .25 && Math.floor(fl * 20) % 2 === 0) { c.fillStyle = 'rgba(220,230,255,.55)'; c.fillRect(0, 0, W, H); } }
        c.globalAlpha = 1;
      }],
      ['ثلج', 'Snow', [['ناعم', 'Soft'], ['كثيف', 'Blizzard'], ['ندف', 'Flakes'], ['بوكيه', 'Bokeh snow'], ['هادي', 'Calm']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k), n = m === 1 ? 300 : m === 4 ? 60 : 150; c.globalAlpha = e;
        for (let i = 0; i < n; i++) { const z = rnd(i + 9), sp = (m === 1 ? 500 : 120) * (.4 + z), y = ((T * sp + rnd(i) * H) % (H + 60)) - 30, x = (rnd(i + 1) * W + Math.sin(T * (.5 + z) + i) * 40 + (m === 1 ? T * 300 * z : 0)) % W, r = (m === 3 ? 10 + z * 30 : 2 + z * 6);
          if (m === 2 && z > .7) { c.save(); c.translate(x, y); c.rotate(T + i); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; for (let j = 0; j < 6; j++) { c.rotate(PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 16); c.stroke(); } c.restore(); }
          else { c.fillStyle = m === 3 ? rad(c, x, y, r, '#FFFFFF', .5) : `rgba(255,255,255,${.5 + z * .5})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } }
        c.globalAlpha = 1;
      }],
      ['وهج عدسة', 'Lens flare', [['شمس', 'Sun'], ['أنامورفيك', 'Anamorphic'], ['حلقات', 'Rings'], ['يتحرك', 'Moving'], ['نجمة', 'Star']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k), sx = m === 3 ? W * (.2 + .6 * ((T * .15) % 1)) : W * .78, sy = H * .22, cx = W / 2, cy = H / 2; c.globalCompositeOperation = 'screen'; c.globalAlpha = e;
        c.fillStyle = rad(c, sx, sy, 420, p.c2, .9); c.fillRect(0, 0, W, H); disc(c, sx, sy, 50, 'rgba(255,255,255,.95)');
        if (m === 1) { c.fillStyle = lin(c, 0, 0, W, 0, 'rgba(80,160,255,0)', 'rgba(120,190,255,.8)', 'rgba(80,160,255,0)'); c.fillRect(0, sy - 6, W, 12); c.fillStyle = lin(c, 0, 0, W, 0, 'rgba(80,160,255,0)', 'rgba(120,190,255,.25)', 'rgba(80,160,255,0)'); c.fillRect(0, sy - 30, W, 60); }
        if (m === 4) for (let i = 0; i < 6; i++) { const a = i / 6 * PI + T * .1; c.save(); c.translate(sx, sy); c.rotate(a); c.fillStyle = lin(c, -500, 0, 500, 0, 'rgba(255,255,255,0)', 'rgba(255,255,255,.5)', 'rgba(255,255,255,0)'); c.fillRect(-500, -3, 1000, 6); c.restore(); }
        if (m !== 1) [[.3, 60, p.c1], [.55, 30, p.c3], [.8, 90, p.c2], [1.2, 140, p.c1], [1.5, 50, p.c3]].forEach(([t, r, col]) => { const x = sx + (cx - sx) * t * 2, y = sy + (cy - sy) * t * 2; if (m === 2) ring(c, x, y, r, hexA(col, .35), 6); else { c.fillStyle = hexA(col, .22); c.beginPath(); poly(c, 6, r, 0); c.translate(0, 0); c.save(); c.translate(x, y); poly(c, 6, r, .3); c.fill(); c.restore(); } });
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      }],
      ['تظليل أطراف', 'Vignette', [['أسود', 'Dark'], ['ناعم', 'Soft'], ['ملون', 'Tinted'], ['نبض', 'Breathing'], ['نفق', 'Tunnel']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k), s = m === 3 ? .8 + .1 * Math.sin(T * 2.4) : m === 4 ? .5 : m === 1 ? 1.1 : .9, col = m === 2 ? p.c1 : '#000000'; c.globalAlpha = e;
        const g = c.createRadialGradient(W / 2, H / 2, H * .25 * s, W / 2, H / 2, H * .7 * s); g.addColorStop(0, hexA(col, 0)); g.addColorStop(1, hexA(col, m === 1 ? .5 : m === 4 ? 1 : .85)); c.fillStyle = g; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
      }],
      ['خطوط شاشة', 'Scanlines', [['CRT', 'CRT'], ['شبكة', 'Grid'], ['خط يمشي', 'Rolling bar'], ['نقاط', 'Dot screen'], ['أخضر', 'Green phosphor']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k); c.globalAlpha = e;
        if (m === 3) { for (let x = 0; x < W; x += 12) for (let y = 0; y < H; y += 12) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, y, 4, 4); } }
        else { for (let y = 0; y < H; y += m === 1 ? 24 : 5) { c.fillStyle = m === 4 ? 'rgba(0,40,0,.3)' : 'rgba(0,0,0,.25)'; c.fillRect(0, y, W, m === 1 ? 2 : 2); } if (m === 1) for (let x = 0; x < W; x += 24) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, 0, 2, H); } }
        if (m === 2) { const y = (T * 260) % H; c.fillStyle = lin(c, 0, y - 80, 0, y + 80, 'rgba(255,255,255,0)', 'rgba(255,255,255,.14)', 'rgba(255,255,255,0)'); c.fillRect(0, y - 80, W, 160); }
        if (m === 4) { c.fillStyle = 'rgba(0,255,80,.12)'; c.fillRect(0, 0, W, H); }
        if (m === 0) { const g = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
        c.globalAlpha = 1;
      }],
      ['بوكيه', 'Bokeh', [['دوائر', 'Circles'], ['سداسي', 'Hexagons'], ['قلوب', 'Hearts'], ['أضواء مدينة', 'City lights'], ['ذهبي', 'Gold']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k), cols = m === 4 ? ['#FFD27A', '#F2B441', '#FFF1C9'] : m === 3 ? ['#FFB347', '#FF6B6B', '#7FD1FF', '#FFFFFF'] : [p.c1, p.c2, p.c3]; c.globalCompositeOperation = 'screen';
        for (let i = 0; i < 34; i++) { const z = rnd(i + 2), r = 30 + z * 90, x = (rnd(i) * W + Math.sin(T * .3 + i) * 60), y = (rnd(i + 1) * H + Math.cos(T * .25 + i) * 80) - (m === 3 ? 0 : T * 20 * z) % H; c.globalAlpha = e * (.15 + .35 * (1 - z)) * (.7 + .3 * Math.sin(T * 2 + i)); c.fillStyle = cols[i % cols.length];
          c.save(); c.translate(x, y); if (m === 1) { poly(c, 6, r, 0); c.fill(); } else if (m === 2) { c.scale(r / 100, r / 100); c.beginPath(); c.moveTo(0, 80); c.bezierCurveTo(-140, -20, -60, -120, 0, -40); c.bezierCurveTo(60, -120, 140, -20, 0, 80); c.fill(); } else { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); } c.restore(); }
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      }],
      ['لمعات', 'Sparkles', [['نجوم', 'Stars'], ['بريق', 'Glints'], ['غبار سحري', 'Magic dust'], ['ألماس', 'Diamond'], ['دوامة', 'Swirl']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k); const sp = (x, y, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - s); c.quadraticCurveTo(x, y, x + s, y); c.quadraticCurveTo(x, y, x, y + s); c.quadraticCurveTo(x, y, x - s, y); c.quadraticCurveTo(x, y, x, y - s); c.fill(); };
        for (let i = 0; i < 50; i++) { let x = rnd(i) * W, y = rnd(i + 1) * H; const tw = Math.pow(Math.max(0, Math.sin(T * (1.5 + rnd(i) * 2) + i * 3)), 3), s = (10 + rnd(i + 3) * 30) * tw;
          if (m === 2) { y = ((rnd(i + 1) * H) - T * 80 * (.5 + rnd(i))) % H; if (y < 0) y += H; }
          if (m === 4) { const a = T * .8 + i * .4, r = 60 + i * 16; x = W / 2 + Math.cos(a) * r; y = H / 2 + Math.sin(a) * r * 1.2; }
          c.globalAlpha = e; if (s < .5) continue; if (m === 3) { c.save(); c.translate(x, y); c.rotate(PI / 4); c.fillStyle = hexA('#FFFFFF', .9); c.fillRect(-s / 3, -s / 3, s / 1.5, s / 1.5); c.restore(); } sp(x, y, s, m === 1 ? '#FFFFFF' : [p.c1, p.c2, '#FFFFFF'][i % 3]); }
        c.globalAlpha = 1;
      }],
      ['دخان', 'Smoke', [['من تحت', 'Low fog'], ['ضباب', 'Haze'], ['ملون', 'Coloured'], ['يطلع', 'Rising'], ['من الجوانب', 'Sides']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k); const col = m === 2 ? p.c2 : '#DDE3E6';
        for (let i = 0; i < 26; i++) { let x = rnd(i) * W + Math.sin(T * .3 + i) * 120, y = m === 0 ? H - rnd(i + 1) * 500 : m === 3 ? H - ((T * 60 * (.5 + rnd(i)) + rnd(i + 1) * H) % (H + 400)) + 200 : rnd(i + 1) * H, r = 220 + rnd(i + 2) * 260;
          if (m === 4) x = (i % 2 ? -60 : W + 60) + Math.sin(T * .4 + i) * 140;
          c.globalAlpha = e * (m === 1 ? .12 : .2); c.fillStyle = rad(c, x, y, r, col, 1); c.fillRect(x - r, y - r, 2 * r, 2 * r); }
        c.globalAlpha = 1;
      }],
      ['شرار نار', 'Embers', [['يطلع', 'Rising'], ['جمر', 'Glow'], ['شرار سريع', 'Sparks'], ['ذهبي', 'Gold dust'], ['حريق', 'Inferno']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k); c.globalCompositeOperation = 'screen';
        if (m === 4) { c.globalAlpha = e * .6; const g = c.createLinearGradient(0, H, 0, H * .5); g.addColorStop(0, 'rgba(255,90,0,.9)'); g.addColorStop(1, 'rgba(255,60,0,0)'); c.fillStyle = g; c.fillRect(0, H * .5, W, H * .5); }
        for (let i = 0; i < (m === 2 ? 120 : 70); i++) { const sp = m === 2 ? 700 : 120 + rnd(i) * 200, f = ((T * sp / H) + rnd(i + 1)) % 1, y = H - f * (H + 100), x = rnd(i + 2) * W + Math.sin(T * 2 + i) * (m === 2 ? 10 : 50) + (m === 2 ? f * 200 : 0), s = (m === 1 ? 8 : 3) + rnd(i + 3) * (m === 1 ? 10 : 5);
          c.globalAlpha = e * (1 - f) * (.6 + .4 * Math.sin(T * 8 + i)); const col = m === 3 ? '#FFD27A' : ['#FFB000', '#FF6A00', '#FFE08A'][i % 3]; if (m === 1) { c.fillStyle = rad(c, x, y, s * 3, col, .9); c.fillRect(x - s * 3, y - s * 3, s * 6, s * 6); } else if (m === 2) seg(c, x, y, x - 8, y + 30, col, 3); else disc(c, x, y, s, col); }
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      }],
      ['فلاش', 'Flash', [['أبيض', 'White'], ['ملون', 'Colour'], ['كاميرا', 'Camera'], ['ستروب', 'Strobe'], ['نبضة', 'Beat']], { full: 1, dur: 1.5 }, (c, p, k, m, T, U) => {
        let a; if (m === 3) a = Math.floor(k.lt * 14) % 2 ? .7 : 0; else if (m === 4) a = Math.pow(Math.max(0, Math.cos(k.lt * PI * 2.6)), 8) * .7; else a = Math.exp(-k.lt * (m === 2 ? 9 : 5)) * (k.lt < .03 ? k.lt / .03 : 1);
        c.globalAlpha = a; c.fillStyle = m === 1 ? p.c1 : '#FFFFFF'; c.fillRect(0, 0, W, H);
        if (m === 2 && k.lt < .5) { c.globalAlpha = 1 - k.lt * 2; c.strokeStyle = '#FFFFFF'; c.lineWidth = 6; corners(c, 120, 400, W - 120, H - 400, 90, '#FFFFFF', 8); }
        c.globalAlpha = 1;
      }],
      ['أشعة شمس', 'God rays', [['من فوق', 'From top'], ['من الزاوية', 'Corner'], ['دافية', 'Golden'], ['تتحرك', 'Shifting'], ['خفيفة', 'Subtle']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k), ox = m === 1 ? W : W * .6, oy = m === 1 ? 0 : -200, col = m === 2 ? '#FFC873' : '#FFF6E0'; c.globalCompositeOperation = 'screen';
        for (let i = 0; i < 9; i++) { const a = PI / 2 + (m === 1 ? .35 : 0) + (i - 4) * .09 + (m === 3 ? Math.sin(T * .6 + i) * .05 : 0), w = .025 + rnd(i) * .03, L = 2600; c.globalAlpha = e * (m === 4 ? .08 : .16) * (.6 + .4 * Math.sin(T + i * 2)); c.fillStyle = lin(c, ox, oy, ox + Math.cos(a) * L, oy + Math.sin(a) * L, hexA(col, 1), hexA(col, 0)); c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.cos(a - w) * L, oy + Math.sin(a - w) * L); c.lineTo(ox + Math.cos(a + w) * L, oy + Math.sin(a + w) * L); c.fill(); }
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      }],
      ['حرق فيلم', 'Film burn', [['برتقالي', 'Orange'], ['أحمر', 'Red'], ['من الطرف', 'Edge'], ['بقع', 'Spots'], ['كامل', 'Full burn']], { full: 1, dur: 2 }, (c, p, k, m, T, U) => {
        const f = Math.sin(clamp(k.lt / k.d, 0, 1) * PI), cols = m === 1 ? ['#FF2A00', '#FF7A00', '#FFE3A0'] : ['#FF7A00', '#FFB347', '#FFF2C8']; c.globalCompositeOperation = 'screen';
        const blobs = m === 3 ? 7 : m === 4 ? 4 : 3;
        for (let i = 0; i < blobs; i++) { const x = m === 2 ? (i % 2 ? W : 0) : rnd(i) * W, y = rnd(i + 1) * H + Math.sin(T + i) * 100, r = (m === 4 ? 1400 : m === 3 ? 260 : 700) * f * (.6 + rnd(i + 2) * .6); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, cols[2]); g.addColorStop(.35, hexA(cols[1], .9)); g.addColorStop(.7, hexA(cols[0], .6)); g.addColorStop(1, hexA(cols[0], 0)); c.fillStyle = g; c.fillRect(0, 0, W, H); }
        c.globalCompositeOperation = 'source-over';
      }],
      ['أشرطة سينما', 'Letterbox', [['تنزل', 'Slide in'], ['عريض', 'Ultra wide'], ['مع عنوان', 'With title'], ['تتنفس', 'Breathing'], ['عمودي', 'Pillarbox']], { full: 1, t: { t1: ['النص', ['', '', 'الفصل الأول', '', '']] }, font: 'El Messiri' }, (c, p, k, m, T, U) => {
        const e = E.inOut(env(k)), hb = (m === 1 ? 560 : 380) * e * (m === 3 ? .9 + .1 * Math.sin(T * 2) : 1);
        if (m === 4) { box(c, 0, 0, 160 * e, H, '#000', 0); box(c, W - 160 * e, 0, 160 * e, H, '#000', 0); return; }
        box(c, 0, 0, W, hb, '#000', 0); box(c, 0, H - hb, W, hb, '#000', 0);
        if (m === 2 && p.t1) { c.globalAlpha = ease(k, .6, .5) * env(k); U.t(p.t1, W / 2, H - hb / 2, 60, '#FFFFFF'); c.globalAlpha = 1; }
      }],
      ['حرارة سراب', 'Heat haze', [['سراب', 'Mirage'], ['خطوط حر', 'Heat lines'], ['غبار صحراء', 'Desert dust'], ['شمس حارقة', 'Scorching'], ['موج هوا', 'Air ripple']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k); c.globalAlpha = e;
        if (m === 2) { for (let i = 0; i < 200; i++) { const x = (rnd(i) * W + T * (100 + rnd(i) * 300)) % W, y = rnd(i + 1) * H + Math.sin(T + i) * 20; disc(c, x, y, 1 + rnd(i + 2) * 3, 'rgba(230,190,130,.5)'); } c.fillStyle = 'rgba(210,160,90,.12)'; c.fillRect(0, 0, W, H); }
        else if (m === 3) { c.fillStyle = rad(c, W / 2, -100, 1400, '#FFB24D', .55); c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,140,40,.1)'; c.fillRect(0, 0, W, H); }
        else for (let j = 0; j < (m === 1 ? 14 : 8); j++) { const y0 = m === 0 ? H * .6 + j * 30 : 200 + j * 130; c.strokeStyle = `rgba(255,255,255,${m === 0 ? .08 : .1})`; c.lineWidth = m === 0 ? 14 : 4; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y0 + Math.sin(x * .02 + T * 4 + j) * (m === 4 ? 20 : 8) - (m === 1 ? (T * 60) % 130 : 0)); c.stroke(); }
        c.globalAlpha = 1;
      }],
      ['ورق قديم', 'Paper texture', [['ورق', 'Paper'], ['مجعد', 'Crumpled'], ['بني قديم', 'Sepia'], ['كرتون', 'Cardboard'], ['حواف محروقة', 'Burnt edges']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k), base = m === 2 ? 'rgba(120,80,30,' : m === 3 ? 'rgba(160,110,60,' : 'rgba(240,225,190,'; c.globalAlpha = e;
        c.fillStyle = base + (m === 3 ? '.25)' : '.18)'); c.fillRect(0, 0, W, H);
        for (let i = 0; i < 900; i++) { c.fillStyle = rnd(i) > .5 ? 'rgba(90,60,20,.08)' : 'rgba(255,255,255,.06)'; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * H, 3 + rnd(i) * 10, 2); }
        if (m === 1) for (let i = 0; i < 9; i++) { const x = rnd(i) * W, y = rnd(i + 4) * H; c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd(i + 2) - .5) * 900, y + (rnd(i + 3) - .5) * 900); c.stroke(); }
        if (m === 4) { const g = c.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .7); g.addColorStop(0, 'rgba(60,30,0,0)'); g.addColorStop(.8, 'rgba(90,40,0,.6)'); g.addColorStop(1, 'rgba(20,8,0,1)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
        c.globalAlpha = 1;
      }],
      ['فقاعات', 'Bubbles', [['تطلع', 'Rising'], ['صابون', 'Soap'], ['تحت الماي', 'Underwater'], ['تنفجر', 'Popping'], ['ملونة', 'Colourful']], { full: 1 }, (c, p, k, m, T, U) => {
        const e = env(k);
        if (m === 2) { c.globalAlpha = e * .25; c.fillStyle = lin(c, 0, 0, 0, H, '#5EE6FF', '#0B4A6F'); c.fillRect(0, 0, W, H); }
        for (let i = 0; i < 40; i++) { const r = 10 + rnd(i) * (m === 1 ? 90 : 40), sp = 80 + rnd(i + 1) * 160, f = ((T * sp / H) + rnd(i + 2)) % 1, y = H + 100 - f * (H + 200), x = rnd(i + 3) * W + Math.sin(T * 2 + i) * 30; c.globalAlpha = e * (m === 3 && f > .7 ? (1 - f) / .3 : 1);
          if (m === 3 && f > .7) { for (let j = 0; j < 6; j++) { const a = j / 6 * TAU, d = r + (f - .7) * 200; disc(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 3, 'rgba(255,255,255,.7)'); } continue; }
          const col = m === 4 ? [p.c1, p.c2, p.c3][i % 3] : '#FFFFFF'; c.strokeStyle = hexA(col, .7); c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); if (m === 1) { c.fillStyle = lin(c, x - r, y - r, x + r, y + r, 'rgba(255,0,200,.12)', 'rgba(0,255,255,.12)', 'rgba(255,255,0,.12)'); c.fill(); } disc(c, x - r * .35, y - r * .35, r * .18, 'rgba(255,255,255,.8)'); }
        c.globalAlpha = 1;
      }]
    ];
    fam(FX, 'FX', 'fx10_', FXE, { pal: FPAL });

    // ================================================================ انتقالات
    const TR = 'انتقالات', TPAL = [['#E99320', '#0E1E25', '#1FA3A8'], ['#FFFFFF', '#111111', '#FF4FA3'], ['#1FA3A8', '#F2C14E', '#0B2B2E'], ['#D6452B', '#F6E9CF', '#2A1A0C'], ['#B9F227', '#111111', '#5EE6FF']];
    const ab = k => { const u = clamp(k.lt / k.d, 0, 1); return [E.inOut(clamp(u / .45, 0, 1)), E.inOut(clamp((u - .55) / .45, 0, 1))]; };
    const TRE = [
      ['مسح متدرج', 'Staggered wipe', [['أفقي', 'Horizontal'], ['عمودي', 'Vertical'], ['مايل', 'Diagonal'], ['من النص', 'From centre'], ['ثلاث طبقات', 'Three layers']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), cols = [p.c1, p.c2, p.c3], L = m === 4 ? 3 : 1;
        for (let l = 0; l < L; l++) { const d = l * .12, aa = clamp((a - d) / (1 - d), 0, 1), bb = clamp((b - d) / (1 - d), 0, 1), col = cols[l % 3];
          if (m === 1) box(c, 0, H * bb, W, H * (aa - bb), col, 0);
          else if (m === 2) { c.save(); c.translate(W / 2, H / 2); c.rotate(-.5); const S = 2400; box(c, -S / 2 + S * bb, -S / 2, S * (aa - bb), S, col, 0); c.restore(); }
          else if (m === 3) { const w = W / 2 * aa, w2 = W / 2 * bb; box(c, W / 2 - w, 0, w - w2, H, col, 0); box(c, W / 2 + w2, 0, w - w2, H, col, 0); }
          else box(c, W * bb, 0, W * (aa - bb), H, col, 0); }
      }],
      ['ستارة', 'Curtain', [['تنسكر', 'Close & open'], ['فوق وتحت', 'Top & bottom'], ['مسرح', 'Theatre'], ['زوايا', 'Corners'], ['مايلة', 'Angled']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), q = a - b;
        if (m === 1) { box(c, 0, 0, W, H / 2 * q, p.c1, 0); box(c, 0, H - H / 2 * q, W, H / 2 * q, p.c1, 0); }
        else if (m === 2) { [0, 1].forEach(s => { const w = W / 2 * q; c.fillStyle = lin(c, s ? W - w : 0, 0, s ? W : w, 0, mix(p.c1, '#000', .4), p.c1, mix(p.c1, '#000', .4)); c.fillRect(s ? W - w : 0, 0, w, H); for (let i = 0; i < 5; i++) { const x = (s ? W - w : 0) + (i + .5) * w / 5; seg(c, x, 0, x, H, 'rgba(0,0,0,.18)', 10); } }); }
        else if (m === 3) { const r = Math.hypot(W, H) * q; [[0, 0], [W, 0], [0, H], [W, H]].forEach(([x, y]) => { c.fillStyle = p.c1; c.beginPath(); c.arc(x, y, r * .6, 0, TAU); c.fill(); }); }
        else if (m === 4) { c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, 0); c.lineTo(W * .5 * q + 200 * q, 0); c.lineTo(W * .5 * q - 200 * q, H); c.lineTo(0, H); c.fill(); c.beginPath(); c.moveTo(W, 0); c.lineTo(W - W * .5 * q + 200 * q, 0); c.lineTo(W - W * .5 * q - 200 * q, H); c.lineTo(W, H); c.fill(); }
        else { box(c, 0, 0, W / 2 * q + 1, H, p.c1, 0); box(c, W - W / 2 * q - 1, 0, W / 2 * q + 2, H, p.c1, 0); }
      }],
      ['دوائر تكبر', 'Circle bloom', [['من النص', 'Centre'], ['متعددة', 'Multi'], ['حلقات', 'Rings'], ['فقاعات', 'Bubbles'], ['من الزاوية', 'Corner']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), R = Math.hypot(W, H), cols = [p.c1, p.c2, p.c3];
        if (m === 1 || m === 3) { const n = m === 3 ? 18 : 6; for (let i = 0; i < n; i++) { const x = rnd(i) * W, y = rnd(i + 1) * H, d = rnd(i + 2) * .4, aa = clamp((a - d) / (1 - d), 0, 1), bb = clamp((b - d) / (1 - d), 0, 1), r = (m === 3 ? 500 : 900) * E.inOut(aa) * (1 - bb); disc(c, x, y, r, cols[i % 3]); } return; }
        if (m === 2) { for (let i = 2; i >= 0; i--) { const d = i * .12, aa = clamp((a - d) / (1 - d), 0, 1), bb = clamp((b - d) / (1 - d), 0, 1), r = R * .6 * aa; c.fillStyle = cols[i]; c.beginPath(); c.arc(W / 2, H / 2, r, 0, TAU); if (bb > 0) c.arc(W / 2, H / 2, R * .6 * bb, 0, TAU, true); c.fill(); } return; }
        const [x, y] = m === 4 ? [0, H] : [W / 2, H / 2], r = R * (m === 4 ? 1.05 : .6) * a; c.fillStyle = p.c1; c.beginPath(); c.arc(x, y, r, 0, TAU); if (b > 0) c.arc(x, y, R * (m === 4 ? 1.05 : .6) * b, 0, TAU, true); c.fill();
      }],
      ['تكبير سريع', 'Zoom punch', [['مع خطوط', 'Speed lines'], ['فلاش', 'Flash'], ['حلقة', 'Ring'], ['اهتزاز', 'Shake'], ['نجمة', 'Star']], { full: 1, dur: 1 }, (c, p, k, m, T, U) => {
        const u = clamp(k.lt / k.d, 0, 1), pk = Math.sin(u * PI);
        if (m === 0) for (let i = 0; i < 70; i++) { const ang = rnd(i) * TAU, r0 = 260 + (1 - pk) * 400, L = 200 + pk * 800; c.strokeStyle = hexA(i % 2 ? p.c1 : '#FFFFFF', pk); c.lineWidth = 4 + rnd(i) * 10; c.beginPath(); c.moveTo(W / 2 + Math.cos(ang) * r0, H / 2 + Math.sin(ang) * r0); c.lineTo(W / 2 + Math.cos(ang) * (r0 + L), H / 2 + Math.sin(ang) * (r0 + L)); c.stroke(); }
        else if (m === 1) { c.globalAlpha = Math.pow(pk, 3); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
        else if (m === 2) { ring(c, W / 2, H / 2, u * 1400, hexA(p.c1, 1 - u), 120 * (1 - u) + 4); }
        else if (m === 3) { const s = pk * 40; c.strokeStyle = p.c1; c.lineWidth = 30; c.strokeRect(15 + (rnd(Math.floor(k.lt * 40)) - .5) * s, 15 + (rnd(Math.floor(k.lt * 40) + 1) - .5) * s, W - 30, H - 30); c.globalAlpha = pk * .25; c.fillStyle = p.c1; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
        else { at(c, W / 2, H / 2, u * 2, pk * 8, () => { c.fillStyle = p.c1; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 50 : 120; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); }); }
      }],
      ['شكل يغطي', 'Shape cover', [['معين', 'Diamond'], ['مثلث', 'Triangle'], ['سداسي', 'Hexagon'], ['نجمة', 'Star'], ['قلب', 'Heart']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), s = a * 2600, s2 = b * 2600; c.fillStyle = p.c1;
        const sh = r => { c.save(); c.translate(W / 2, H / 2); c.rotate(a * PI * .5); if (m === 0) { poly(c, 4, r, 0); } else if (m === 1) poly(c, 3, r, -PI / 2); else if (m === 2) poly(c, 6, r, 0); else if (m === 3) { c.beginPath(); for (let i = 0; i < 10; i++) { const an = -PI / 2 + i * PI / 5, R = i % 2 ? r * .5 : r; c.lineTo(Math.cos(an) * R, Math.sin(an) * R); } c.closePath(); } else { c.beginPath(); c.scale(r / 100, r / 100); c.moveTo(0, 90); c.bezierCurveTo(-170, -20, -80, -150, 0, -50); c.bezierCurveTo(80, -150, 170, -20, 0, 90); } c.restore(); };
        sh(s); c.fill(); if (b > 0) { c.save(); c.globalCompositeOperation = 'destination-out'; sh(s2); c.fill(); c.restore(); }
      }],
      ['شرائح لون', 'Colour slats', [['عمودية', 'Vertical'], ['أفقية', 'Horizontal'], ['متناوبة', 'Alternating'], ['من الوسط', 'Centre out'], ['مايلة', 'Slanted']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), n = 8, cols = [p.c1, p.c2, p.c3];
        for (let i = 0; i < n; i++) { const d = m === 3 ? Math.abs(i - (n - 1) / 2) / n * .5 : i / n * .4, aa = clamp((a - d) / (1 - .4), 0, 1), bb = clamp((b - d) / (1 - .4), 0, 1), col = cols[i % 3], dir = m === 2 && i % 2;
          if (m === 1 || m === 2) { const h = H / n; dir ? box(c, W * (1 - aa), i * h, W * (aa - bb), h + 1, col, 0) : box(c, W * bb, i * h, W * (aa - bb), h + 1, col, 0); }
          else if (m === 4) { c.save(); c.translate(W / 2, H / 2); c.rotate(.3); const w = 2400 / n; box(c, -1200 + i * w, -1300 + 2600 * bb, w + 1, 2600 * (aa - bb), col, 0); c.restore(); }
          else { const w = W / n; box(c, i * w, H * bb, w + 1, H * (aa - bb), col, 0); } }
      }],
      ['حبر', 'Ink spread', [['بقعة', 'Blot'], ['قطرات', 'Drops'], ['رش', 'Splatter'], ['سائل', 'Liquid'], ['دخان', 'Smoke']], { full: 1, dur: 1.6 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), q = a - b;
        if (m === 4) { for (let i = 0; i < 30; i++) { const x = rnd(i) * W, y = rnd(i + 1) * H, r = 600 * q * (.5 + rnd(i + 2)); c.fillStyle = rad(c, x, y, r, p.c1, 1); c.fillRect(x - r, y - r, 2 * r, 2 * r); } return; }
        if (m === 3) { c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, H - (H + 200) * a + Math.sin(x * .01 + k.lt * 6) * 80 + (b > 0 ? 0 : 0)); c.lineTo(W, H); c.fill(); if (b > 0) { c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, H - (H + 200) * b + Math.sin(x * .01 + k.lt * 6) * 80); c.lineTo(W, H); c.fill(); c.restore(); } return; }
        const n = m === 1 ? 14 : m === 2 ? 40 : 1;
        for (let i = 0; i < n; i++) { const x = n === 1 ? W / 2 : rnd(i) * W, y = n === 1 ? H / 2 : rnd(i + 1) * H, R = (n === 1 ? 1400 : m === 2 ? 220 + rnd(i) * 300 : 600) * q; c.fillStyle = p.c1; c.beginPath(); for (let j = 0; j <= 40; j++) { const an = j / 40 * TAU, r = R * (1 + .18 * Math.sin(an * 7 + i) + .1 * Math.sin(an * 13 + i * 2)); c.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } c.fill(); }
      }],
      ['تمزيق', 'Paper tear', [['ورق', 'Paper'], ['مايل', 'Diagonal'], ['قطعتين', 'Split'], ['كرتون', 'Card'], ['شرائط', 'Strips']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), col = m === 3 ? '#C9A57A' : p.c2 === '#111111' ? '#F6F2E8' : p.c2;
        const edge = (y, flip) => { c.beginPath(); c.moveTo(-50, flip ? H + 50 : -50); for (let x = -50; x <= W + 50; x += 30) c.lineTo(x, y + (rnd(x * .1) - .5) * 50); c.lineTo(W + 50, flip ? H + 50 : -50); c.closePath(); };
        if (m === 2) { const q = a - b; c.fillStyle = col; edge(H / 2 * q, 0); c.fill(); edge(H - H / 2 * q, 1); c.fill(); return; }
        if (m === 4) { for (let i = 0; i < 6; i++) { const d = i * .08, aa = clamp((a - d) / .6, 0, 1), bb = clamp((b - d) / .6, 0, 1), w = W / 6; c.fillStyle = i % 2 ? col : mix(col, '#000', .12); c.fillRect(i * w, -H + H * aa + H * bb, w + 1, H); } return; }
        c.save(); if (m === 1) { c.translate(W / 2, H / 2); c.rotate(-.3); c.translate(-W / 2, -H / 2); c.scale(1.4, 1.4); c.translate(-150, -280); } c.fillStyle = col; edge(-80 + (H + 160) * a, 0); c.fill(); if (b > 0) { c.globalCompositeOperation = 'destination-out'; edge(-80 + (H + 160) * b, 0); c.fill(); } c.restore();
      }],
      ['بكسل ضخم', 'Block dissolve', [['مربعات', 'Squares'], ['عشوائي', 'Random'], ['موجة', 'Wave'], ['دوائر', 'Dots'], ['مثلثات', 'Triangles']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), n = 9, s = W / n, rows0 = Math.ceil(H / s);
        for (let j = 0; j < rows0; j++) for (let i = 0; i < n; i++) { const d = m === 1 ? rnd(i * 13 + j) * .5 : m === 2 ? ((i / n + j / rows0) / 2) * .5 : ((i + j) / (n + rows0)) * .5, aa = clamp((a - d) / .5, 0, 1), bb = clamp((b - d) / .5, 0, 1), q = aa - bb, x = i * s + s / 2, y = j * s + s / 2; if (q <= 0) continue; c.fillStyle = [p.c1, p.c2, p.c3][(i + j) % 3 === 0 && m === 2 ? 2 : 0];
          if (m === 3) { c.beginPath(); c.arc(x, y, s * .75 * q, 0, TAU); c.fill(); } else if (m === 4) { c.save(); c.translate(x, y); poly(c, 3, s * q, ((i + j) % 2) * PI); c.fill(); c.restore(); } else c.fillRect(x - s / 2 * q - .5, y - s / 2 * q - .5, s * q + 1, s * q + 1); }
      }],
      ['لفة', 'Spin', [['دوامة', 'Swirl'], ['مروحة', 'Fan'], ['ساعة', 'Clock wipe'], ['لولب', 'Spiral'], ['شمسية', 'Radial blades']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), cx = W / 2, cy = H / 2, R = 1200;
        if (m === 2) { c.fillStyle = p.c1; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, -PI / 2 + TAU * b, -PI / 2 + TAU * a); c.fill(); return; }
        const n = m === 1 ? 6 : m === 4 ? 12 : m === 3 ? 1 : 4; for (let i = 0; i < n; i++) { const a0 = i / n * TAU + a * (m === 0 ? 3 : 1), sp = (TAU / n) * (a - b); c.fillStyle = [p.c1, p.c2, p.c3][i % (m === 4 ? 2 : 3)]; c.beginPath(); c.moveTo(cx, cy); if (m === 3) { for (let u = 0; u <= 1; u += .02) { const an = u * 8 * PI + a * 4, r = u * R * 2 * a; c.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); } c.lineTo(cx, cy); c.lineWidth = 400 * (a - b); c.strokeStyle = p.c1; c.stroke(); continue; } c.arc(cx, cy, R, a0, a0 + sp); c.fill(); }
      }],
      ['انزلاق كتل', 'Block slide', [['يمين يسار', 'Left & right'], ['فوق تحت', 'Up & down'], ['شطرنج', 'Checker'], ['درج', 'Stairs'], ['كتلتين', 'Two blocks']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), cols = [p.c1, p.c2, p.c3];
        if (m === 4) { box(c, -W + W * a + W * b, 0, W, H / 2, p.c1, 0); box(c, W - W * a - W * b, H / 2, W, H / 2, p.c2, 0); return; }
        const n = m === 2 ? 6 : 5; for (let i = 0; i < n; i++) { const d = m === 3 ? i * .08 : 0, aa = clamp((a - d) / (1 - d * 4 + .0001 > 0 ? 1 - d * 4 + .0001 : .1), 0, 1), bb = clamp((b - d) / .7, 0, 1), dir = i % 2 ? 1 : -1, col = cols[i % 3];
          if (m === 1) { const w = W / n; box(c, i * w, dir * (-H + H * E.inOut(clamp(a, 0, 1))) + dir * H * b, w + 1, H, col, 0); }
          else if (m === 2) { const h = H / n; for (let j = 0; j < 4; j++) { const w = W / 4, dd = (i + j) % 2 ? 1 : -1; box(c, j * w + dd * (W - W * a) + dd * W * b * -1 * -1, i * h, w + 1, h + 1, cols[(i + j) % 3], 0); } }
          else { const h = H / n; box(c, dir * (-W + W * (m === 3 ? aa : a)) - dir * W * (m === 3 ? bb : b), i * h, W, h + 1, col, 0); } }
      }],
      ['عدسة كاميرا', 'Shutter', [['فتحة عدسة', 'Aperture'], ['غالق', 'Blades'], ['رمش', 'Blink'], ['دائرة', 'Iris'], ['فلاش وغالق', 'Snap']], { full: 1, dur: 1.2 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), q = a - b, cx = W / 2, cy = H / 2, R = Math.hypot(W, H) / 2 + 40;
        if (m === 2) { box(c, 0, 0, W, H / 2 * q, '#000', 0); box(c, 0, H - H / 2 * q, W, H / 2 * q, '#000', 0); return; }
        if (m === 3) { c.fillStyle = '#000'; c.beginPath(); c.rect(0, 0, W, H); c.arc(cx, cy, R * (1 - q), 0, TAU, true); c.fill(); return; }
        const open = 1 - q; c.fillStyle = '#111'; for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + q * .9; c.save(); c.translate(cx, cy); c.rotate(an); c.beginPath(); c.moveTo(R * open * .98, 0); c.lineTo(R * 2, -R * .1); c.lineTo(R * 2, R * 2); c.lineTo(Math.cos(TAU / 6) * R * open, Math.sin(TAU / 6) * R * open); c.closePath(); c.fill(); c.strokeStyle = '#333'; c.lineWidth = 4; c.stroke(); c.restore(); }
        if (m === 4 && b > 0 && b < .3) { c.globalAlpha = 1 - b / .3; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
        if (m === 1) { c.strokeStyle = p.c1; c.lineWidth = 10; c.beginPath(); c.arc(cx, cy, R * open, 0, TAU); c.stroke(); }
      }],
      ['خطوط تمسح', 'Line sweep', [['خطوط', 'Lines'], ['أقلام', 'Brush strokes'], ['شرائط مايلة', 'Diagonal bands'], ['خط واحد', 'Single bar'], ['متموجة', 'Wavy']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), cols = [p.c1, p.c2, p.c3];
        if (m === 3) { const w = 300; box(c, -w + (W + w * 2) * a - (W + w) * b * 0, 0, w, H, p.c1, 0); box(c, -W + (W + w) * a, 0, W, H, hexA(p.c1, 0), 0); c.fillStyle = p.c2; c.fillRect(0, 0, W * Math.max(0, a - .3) / .7 * (1 - b), H); return; }
        const n = m === 2 ? 5 : 10; for (let i = 0; i < n; i++) { const d = rnd(i) * .3, aa = clamp((a - d) / .7, 0, 1), bb = clamp((b - d) / .7, 0, 1), h = (m === 2 ? 900 : H / n * 1.2), y = m === 2 ? i * 500 - 400 : i * H / n, col = cols[i % 3];
          c.save(); if (m === 2) { c.translate(W / 2, H / 2); c.rotate(-.6); c.translate(-W / 2, -H / 2); }
          if (m === 1) { c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = h; seg(c, -200, y, -200 + (W + 400) * aa, y, col, h); if (bb > 0) { c.globalCompositeOperation = 'destination-out'; seg(c, -400, y, -200 + (W + 400) * bb, y, '#000', h + 4); } }
          else if (m === 4) { c.fillStyle = col; c.beginPath(); c.moveTo(-50, y); for (let x = -50; x <= W * 1.6 * aa; x += 20) c.lineTo(x, y + Math.sin(x * .02 + i) * 30); for (let x = W * 1.6 * aa; x >= W * 1.6 * bb - 50; x -= 20) c.lineTo(x, y + h + Math.sin(x * .02 + i) * 30); c.fill(); }
          else box(c, -W * .3 + W * 1.6 * bb, y, W * 1.6 * (aa - bb), h, col, 0);
          c.restore(); }
      }],
      ['قلب صفحة', 'Page flip', [['صفحة', 'Page'], ['بطاقة تنقلب', 'Card flip'], ['طي', 'Fold'], ['مكعب', 'Cube'], ['ثنية', 'Corner curl']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), q = a - b;
        if (m === 4) { const s = Math.hypot(W, H) * 1.2 * q; c.fillStyle = p.c1; c.beginPath(); c.moveTo(W, H); c.lineTo(W - s, H); c.lineTo(W, H - s); c.fill(); c.fillStyle = lin(c, W - s, H, W - s / 2, H - s / 2, mix(p.c1, '#FFF', .5), p.c1); c.beginPath(); c.moveTo(W - s, H); c.lineTo(W, H - s); c.lineTo(W - s * .7, H - s * .7); c.fill(); return; }
        const sc = Math.cos(q * PI / 2); c.save(); c.translate(W / 2, H / 2);
        if (m === 3) { c.fillStyle = mix(p.c1, '#000', .3); c.fillRect(-W / 2, -H / 2, W * q, H); c.fillStyle = p.c1; c.fillRect(-W / 2 + W * q, -H / 2, W * (1 - q) * 0 + W * q * .0, H); c.fillRect(W / 2 - W * q, -H / 2, W * q, H); }
        else if (m === 2) { for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? p.c1 : mix(p.c1, '#000', .2); c.fillRect(-W / 2 + i * W / 4, -H / 2, W / 4 * q + 1, H); } }
        else { c.scale(m === 1 ? Math.max(.001, 1 - sc) : q, 1); c.fillStyle = p.c1; c.fillRect(m === 1 ? -W / 2 : -W / 2, -H / 2, W, H); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-W / 2, -H / 2, 60, H); }
        c.restore();
      }],
      ['ألوان متدفقة', 'Gradient flood', [['تدرج', 'Gradient'], ['شفق', 'Aurora'], ['غروب', 'Sunset'], ['نيون', 'Neon'], ['هولو', 'Holo']], { full: 1, dur: 1.6 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), q = a - b, sets = [[p.c1, p.c2, p.c3], ['#00FFB2', '#3B82F6', '#A855F7'], ['#FF7A00', '#FF2E63', '#3A0CA3'], ['#FF00E5', '#00E5FF', '#111111'], ['#FFD6F6', '#BDE0FE', '#CDB4DB']][m];
        c.globalAlpha = Math.min(1, q * 1.4); c.fillStyle = lin(c, W * (1 - a), 0, W * (1 - a) + W, H, sets[0], sets[1], sets[2]); c.fillRect(0, 0, W, H);
        if (m === 1 || m === 4) { c.globalCompositeOperation = 'screen'; for (let i = 0; i < 3; i++) { c.fillStyle = rad(c, W * rnd(i), H * (rnd(i + 1) + Math.sin(k.lt * 2 + i) * .1), 700, sets[i], .6); c.fillRect(0, 0, W, H); } c.globalCompositeOperation = 'source-over'; }
        c.globalAlpha = 1;
      }],
      ['انقسام', 'Split screen', [['نصين', 'Halves'], ['ثلاث', 'Thirds'], ['شبكة', 'Grid'], ['مايل', 'Diagonal split'], ['مركز', 'Cross']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), q = a - b, cols = [p.c1, p.c2, p.c3];
        if (m === 0) { box(c, 0, 0, W / 2, H * q, p.c1, 0); box(c, W / 2, H - H * q, W / 2, H * q, p.c2, 0); }
        else if (m === 1) for (let i = 0; i < 3; i++) box(c, i * W / 3, i % 2 ? H - H * q : 0, W / 3 + 1, H * q, cols[i], 0);
        else if (m === 2) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const d = (i + j) * .08, qq = clamp((a - d) / .7, 0, 1) - clamp((b - d) / .7, 0, 1), w = W / 2, h = H / 3; box(c, i * w + w / 2 * (1 - qq), j * h + h / 2 * (1 - qq), w * qq + 1, h * qq + 1, cols[(i + j) % 3], 0); }
        else if (m === 3) { c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, 0); c.lineTo(W * 1.6 * q, 0); c.lineTo(0, H * 1.6 * q); c.fill(); c.fillStyle = p.c2; c.beginPath(); c.moveTo(W, H); c.lineTo(W - W * 1.6 * q, H); c.lineTo(W, H - H * 1.6 * q); c.fill(); }
        else { box(c, W / 2 - W / 2 * q, 0, W * q, H, p.c1, 0); box(c, 0, H / 2 - H / 2 * q, W, H * q, p.c2, 0); }
      }],
      ['برق', 'Lightning', [['ضربة', 'Strike'], ['شبكة برق', 'Web'], ['فلاش أزرق', 'Blue flash'], ['متعرج', 'Bolt wipe'], ['كهرباء', 'Electric']], { full: 1, dur: 1 }, (c, p, k, m, T, U) => {
        const u = clamp(k.lt / k.d, 0, 1), pk = Math.sin(u * PI), fr = Math.floor(k.lt * 20);
        const bolt = (x0, y0, x1, y1, w, seed) => { c.strokeStyle = '#FFFFFF'; c.shadowColor = m === 2 ? '#5EB0FF' : p.c1; c.shadowBlur = 30; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); for (let i = 1; i <= 12; i++) { const t = i / 12; c.lineTo(x0 + (x1 - x0) * t + (rnd(seed + i) - .5) * 160, y0 + (y1 - y0) * t); } c.stroke(); c.shadowBlur = 0; };
        if (m === 3) { c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, 0); for (let i = 0; i <= 12; i++) c.lineTo(W * 1.4 * u - 200 + (i % 2 ? 80 : -80), i * H / 12); c.lineTo(0, H); c.fill(); return; }
        c.globalAlpha = pk; c.fillStyle = m === 2 ? 'rgba(90,150,255,.35)' : 'rgba(255,255,255,.25)'; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
        if (pk > .2) { bolt(W * rnd(fr), 0, W * rnd(fr + 1), H, 8, fr * 13); if (m === 1 || m === 4) for (let i = 0; i < (m === 4 ? 6 : 3); i++) bolt(rnd(fr + i) * W, rnd(fr + i + 3) * H, rnd(fr + i + 5) * W, rnd(fr + i + 7) * H, 3, fr * 7 + i * 31); }
      }],
      ['نفق تكبير', 'Tunnel zoom', [['مربعات', 'Squares'], ['دوائر', 'Circles'], ['ملونة', 'Colour'], ['دوران', 'Twist'], ['نجوم', 'Stars']], { full: 1, dur: 1.4 }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), cols = [p.c1, p.c2, p.c3];
        for (let i = 6; i >= 0; i--) { const s = Math.pow(clamp(a * 1.4 - i * .1, 0, 1), 2) * 2400, s2 = Math.pow(clamp(b * 1.4 - i * .1, 0, 1), 2) * 2400; if (s <= s2) continue; c.save(); c.translate(W / 2, H / 2); if (m === 3) c.rotate(i * .3 + a * 2); c.fillStyle = m === 2 ? cols[i % 3] : i % 2 ? p.c1 : p.c2; c.beginPath();
          const shp = (r, ccw) => { if (m === 1) c.arc(0, 0, r / 2, 0, TAU, ccw); else if (m === 4) { for (let j = 0; j < 10; j++) { const an = (ccw ? -1 : 1) * (-PI / 2 + j * PI / 5), R = j % 2 ? r * .25 : r * .5; c.lineTo(Math.cos(an) * R, Math.sin(an) * R); } c.closePath(); } else { if (ccw) { c.moveTo(-r / 2, -r / 2); c.lineTo(-r / 2, r / 2); c.lineTo(r / 2, r / 2); c.lineTo(r / 2, -r / 2); c.closePath(); } else c.rect(-r / 2, -r / 2, r, r); } };
          shp(s, false); if (s2 > 0) shp(s2, true); c.fill('evenodd'); c.restore(); }
      }],
      ['نص كبير يمر', 'Big text pass', [['كلمة', 'Word'], ['تتكرر', 'Repeated'], ['مفرغة', 'Outline'], ['عمودية', 'Vertical'], ['تكبر', 'Scale through']], { full: 1, dur: 1.4, t: { t1: ['النص', ['يلا', 'التالي', 'بعدين', 'هوب', 'الحين']] }, font: 'Lalezar' }, (c, p, k, m, T, U) => {
        const [a, b] = ab(k), q = a - b;
        box(c, 0, 0, W, H, hexA(p.c1, Math.min(1, q * 1.5)), 0);
        if (m === 4) { const s = .2 + k.lt / k.d * 6; at(c, W / 2, H / 2, 0, s, () => { c.globalAlpha = 1 - clamp((k.lt / k.d - .6) / .4, 0, 1); U.t(p.t1, 0, 0, 200, over(p.c1)); c.globalAlpha = 1; }); return; }
        if (m === 1) { for (let i = 0; i < 7; i++) U.t(p.t1, W * 1.5 - (k.lt / k.d) * W * 2 + (i % 2 ? 200 : 0), 160 + i * 270, 260, i % 2 ? p.c2 : over(p.c1)); return; }
        if (m === 3) { at(c, W / 2, H * 1.5 - (k.lt / k.d) * H * 2, -PI / 2, null, () => U.t(p.t1, 0, 0, 500, over(p.c1))); return; }
        U.t(p.t1, W * 1.5 - (k.lt / k.d) * W * 2, H / 2, 560, m === 2 ? p.c2 : over(p.c1), m === 2 ? { line: 8 } : {});
      }],
      ['تشويش', 'Static cut', [['تلفزيون', 'TV static'], ['قلتش', 'Glitch cut'], ['RGB', 'RGB tear'], ['خطوط', 'Line noise'], ['شاشة زرقا', 'Blue screen']], { full: 1, dur: .9 }, (c, p, k, m, T, U) => {
        const u = clamp(k.lt / k.d, 0, 1), pk = Math.sin(u * PI), fr = Math.floor(k.lt * 30);
        if (m === 4) { c.globalAlpha = pk > .4 ? 1 : 0; c.fillStyle = '#1238B5'; c.fillRect(0, 0, W, H); c.font = G.H.F('VT323', 80); c.fillStyle = '#FFFFFF'; c.textAlign = 'center'; c.fillText('NO SIGNAL', W / 2, H / 2); c.globalAlpha = 1; return; }
        c.globalAlpha = pk;
        if (m === 0) for (let i = 0; i < 5000; i++) { const v = rnd(i * 1.3 + fr) * 255 | 0; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(rnd(i + fr * 7) * W, rnd(i * 2 + fr * 3) * H, 8, 8); }
        else if (m === 3) for (let y = 0; y < H; y += 8) { c.fillStyle = `rgba(255,255,255,${rnd(y + fr) * .8})`; c.fillRect(0, y, W, 4); }
        else for (let i = 0; i < 14; i++) { const y = rnd(fr * 3 + i) * H, h = 30 + rnd(fr + i) * 160; c.fillStyle = m === 2 ? ['rgba(255,0,0,.6)', 'rgba(0,255,255,.6)', 'rgba(255,255,255,.6)'][i % 3] : hexA([p.c1, p.c2, '#FFFFFF'][i % 3], .8); c.fillRect((rnd(i + fr) - .5) * 200, y, W, h); }
        c.globalAlpha = 1;
      }]
    ];
    fam(TR, 'Transitions', 'tr10_', TRE, { pal: TPAL });

    // ================================================================ لوكيشن وأماكن
    const LC = 'لوكيشن وأماكن', LPAL = [['#FFFFFF', '#E99320', '#0E1E25'], ['#FFFFFF', '#1FA3A8', '#0B2B2E'], ['#111111', '#F2C14E', '#FFFFFF'], ['#F6E9CF', '#D6452B', '#2A1A0C'], ['#FFFFFF', '#22D3EE', '#14102A']];
    const LCE = [
      ['اسم المكان', 'Place title', [['كبير', 'Big'], ['مع خط', 'Underlined'], ['مع إحداثيات', 'With coords'], ['تباعد', 'Tracked'], ['مع دبوس', 'With pin']], { t: { t1: ['المكان', ['الخيران', 'جبل حفيت', 'السالمي', 'حايل', 'العلا']], t2: ['السطر الثاني', ['الكويت', 'الإمارات', 'الكويت', 'السعودية', 'السعودية']] }, font: ['Lalezar', 'El Messiri', 'Changa', 'Reem Kufi', 'Changa'] }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .7), q2 = ease(k, .4, .6);
        if (m === 4) { at(c, 0, -200, 0, bk(k, 0, .5), () => { c.fillStyle = p.c2; c.beginPath(); c.arc(0, -40, 60, PI * .82, PI * .18); c.lineTo(0, 50); c.fill(); disc(c, 0, -40, 24, '#FFF'); }); }
        c.save(); c.beginPath(); c.rect(-540, -110, 1080, 220); c.clip(); U.t(p.t1, 0, (1 - q) * 200, 150, p.c1, { sh: 1, max: 1000 }); c.restore();
        c.globalAlpha = q2; if (m === 1) seg(c, -240 * q2, 110, 240 * q2, 110, p.c2, 6); if (m === 2) U.n('29.0°N  48.1°E', 0, 180, 40, p.c2, { sh: 1 }); else U.t(p.t2, 0, m === 1 ? 170 : 140, 50, p.c2, { sh: 1 }); c.globalAlpha = 1;
      }],
      ['إحداثيات', 'Coordinates', [['رقمي', 'Digital'], ['تتحرك', 'Counting'], ['مع بوصلة', 'With compass'], ['بطاقة', 'Card'], ['شريط', 'Strip']], { t: { t1: ['خط العرض', '28.6385° N'], t2: ['خط الطول', '48.3870° E'], t3: ['المكان', 'الخيران'] } }, (c, p, k, m, T, U) => {
        const g = grow(k, .1, 1.4), num0 = s => parseFloat(String(s)) || 0, f = (s, v) => String(s).replace(/[\d.]+/, v.toFixed(4)), la = m === 1 ? f(p.t1, num0(p.t1) * g) : p.t1, lo = m === 1 ? f(p.t2, num0(p.t2) * g) : p.t2;
        c.globalAlpha = ease(k, 0, .5);
        if (m === 3) { glass(c, -360, -170, 720, 340, 30, .6); U.t(p.t3, 0, -100, 52, p.c1); }
        if (m === 4) { box(c, -540, -60, 1080, 120, hexA(p.c3, .8), 0); U.n(`${la}   ${lo}`, 0, 0, 52, p.c1, { font: 'Handjet' }); c.globalAlpha = 1; return; }
        if (m === 2) at(c, 0, -200, Math.sin(T) * .2, null, () => { ring(c, 0, 0, 70, p.c1, 5); c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -60); c.lineTo(14, 0); c.lineTo(-14, 0); c.fill(); });
        U.n(la, 0, m === 3 ? 0 : -40, 76, p.c1, { font: 'Handjet', sh: 1 }); U.n(lo, 0, m === 3 ? 80 : 50, 76, p.c2, { font: 'Handjet', sh: 1 }); if (m !== 3) U.t(p.t3, 0, 150, 44, hexA(p.c1, .8), { sh: 1 }); c.globalAlpha = 1;
      }],
      ['مسار على الخريطة', 'Map route', [['خط منقط', 'Dotted'], ['خط ملون', 'Solid'], ['مع سيارة', 'With car'], ['طيارة', 'Flight arc'], ['خطوات', 'Footsteps']], { t: { t1: ['من', ['الكويت', 'الكويت', 'الجهراء', 'الكويت', 'المخيم']], t2: ['إلى', ['الخيران', 'حايل', 'السالمي', 'دبي', 'القمة']] } }, (c, p, k, m, T, U) => {
        const g = grow(k, .3, 1.8), A = [300, 280], B = [-300, -300], P = []; for (let i = 0; i <= 60; i++) { const u = i / 60, x = A[0] + (B[0] - A[0]) * u + Math.sin(u * PI * 2) * (m === 3 ? 0 : 120), y = A[1] + (B[1] - A[1]) * u - (m === 3 ? Math.sin(u * PI) * 260 : 0); P.push([x, y]); }
        glass(c, -440, -440, 880, 880, 40, .35); for (let i = -4; i <= 4; i++) { seg(c, i * 100, -420, i * 100, 420, 'rgba(255,255,255,.06)', 2); seg(c, -420, i * 100, 420, i * 100, 'rgba(255,255,255,.06)', 2); }
        const n = Math.max(2, Math.floor(P.length * g)); if (m === 4) { for (let i = 0; i < n; i += 4) at(c, P[i][0] + (i % 8 ? 10 : -10), P[i][1], Math.atan2(B[1] - A[1], B[0] - A[0]) + PI / 2, null, () => ico(c, 'footprints', 0, 0, 34, p.c2, 2.4)); }
        else { c.strokeStyle = p.c2; c.lineWidth = m === 1 ? 12 : 8; c.lineCap = 'round'; if (m === 0 || m === 3) c.setLineDash([2, 22]); c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(...P[i]); c.stroke(); c.setLineDash([]); }
        const L = P[n - 1], L0 = P[Math.max(0, n - 2)]; if (m === 2 || m === 3) at(c, L[0], L[1], Math.atan2(L[1] - L0[1], L[0] - L0[0]) + (m === 3 ? PI / 4 : 0), null, () => { disc(c, 0, 0, 40, p.c2); ico(c, m === 3 ? 'plane' : 'car', 0, 0, 46, over(p.c2), 2.4); });
        [[A, p.t1, 1], [B, p.t2, g > .95]].forEach(([q, s, on_]) => { if (!on_) return; disc(c, q[0], q[1], 22, p.c1); disc(c, q[0], q[1], 10, p.c2); U.t(s, q[0], q[1] + (q === A ? 70 : -70), 46, p.c1, { sh: 1 }); });
      }],
      ['لوحة مسافة', 'Distance sign', [['أخضر', 'Highway'], ['أزرق', 'Blue'], ['خشب', 'Wooden'], ['أسهم متعددة', 'Signpost'], ['رقمي', 'Digital']], { t: { t1: ['البنود', 'الخيران|35\nالوفرة|62\nالنويصيب|90', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 4), q = bk(k, 0, .5);
        at(c, 0, 0, 0, q, () => {
          if (m === 3) { box(c, -14, -320, 28, 640, '#6B4A2A', 4); R.forEach((r, i) => { const y = -250 + i * 150, dir = i % 2 ? 1 : -1, w = 380; at(c, 0, y, dir * .04, null, () => { c.fillStyle = ['#C98A4A', '#B97A3A', '#D9A066', '#A86C34'][i % 4]; c.beginPath(); c.moveTo(0, -50); c.lineTo(dir * w, -50); c.lineTo(dir * (w + 50), 0); c.lineTo(dir * w, 50); c.lineTo(0, 50); c.fill(); U.t(`${r[0]}  ${r[1] || ''}`, dir * w / 2, 0, 40, '#2A1A0C', { font: 'Aref Ruqaa' }); }); }); return; }
          const bg = ['#006B3F', '#1A4FA0', '#8A5A2B', '', '#0B0F0E'][m], h = 130 + R.length * 110; drop(c, 30, .35); box(c, -420, -h / 2, 840, h, bg, m === 2 ? 10 : 24); nod(c); if (m !== 4) { c.strokeStyle = '#FFFFFF'; c.lineWidth = 7; rr(c, -404, -h / 2 + 16, 808, h - 32, 14); c.stroke(); }
          R.forEach((r, i) => { const y = -h / 2 + 120 + i * 110, ink = m === 4 ? p.c2 : '#FFFFFF'; U.t(r[0], 330, y, 54, ink, { align: 'right', dir: 'rtl', font: m === 2 ? 'Aref Ruqaa' : p.font }); U.n((r[1] || '') + (m === 4 ? ' km' : ''), -250, y, 56, ink, { font: m === 4 ? 'Handjet' : 'Rubik', glow: m === 4 ? p.c2 : null }); ico(c, 'arrow-up', -350, y, 46, ink, 3); }); });
      }],
      ['بوصلة', 'Compass', [['كلاسيك', 'Classic'], ['شريط', 'Heading strip'], ['رقمية', 'Digital'], ['نجمة', 'Rose'], ['بسيطة', 'Minimal']], { t: { n: ['الاتجاه', [315, 45, 120, 0, 270]] } }, (c, p, k, m, T, U) => {
        const hd = ((+p.n || 0) + Math.sin(T * 1.3) * 6) % 360, rad0 = -hd * PI / 180, D = ['ش', 'شر', 'شرق', 'جش', 'ج', 'جغ', 'غرب', 'شغ'];
        if (m === 1) { box(c, -460, -60, 920, 120, 'rgba(0,0,0,.5)', 16); c.save(); c.beginPath(); c.rect(-460, -60, 920, 120); c.clip(); for (let d = -60; d <= 420; d += 15) { const x = (d - hd) * 6; if (Math.abs(x) > 480) continue; seg(c, x, 40, x, d % 45 ? 54 : 30, p.c1, 3); if (d % 45 === 0) U.t(['ش', 'شم ش', 'شرق', 'جن ش', 'جنوب', 'جن غ', 'غرب', 'شم غ'][((d / 45) % 8 + 8) % 8], x, -10, 34, d % 90 ? p.c1 : p.c2); } c.restore(); arrowTop(c, p.c2); U.n(Math.round((hd + 360) % 360) + '°', 0, 120, 50, p.c1, { sh: 1 }); return; }
        if (m === 2) { ring(c, 0, 0, 180, p.c1, 6); U.n(Math.round((hd + 360) % 360) + '°', 0, -10, 110, p.c2, { font: 'Handjet' }); U.t(D[Math.round(hd / 45) % 8], 0, 80, 44, p.c1); return; }
        at(c, 0, 0, rad0, null, () => { if (m === 4) { ring(c, 0, 0, 200, hexA(p.c1, .6), 4); } else { disc(c, 0, 0, 220, 'rgba(0,0,0,.45)'); ring(c, 0, 0, 220, p.c1, 8); for (let i = 0; i < 72; i++) { const a = i / 72 * TAU; seg(c, Math.cos(a) * 200, Math.sin(a) * 200, Math.cos(a) * (i % 9 ? 190 : 175), Math.sin(a) * (i % 9 ? 190 : 175), p.c1, 3); } }
          if (m === 3) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - PI / 2, L = i % 2 ? 90 : 160; c.fillStyle = i % 2 ? p.c1 : p.c2; c.beginPath(); c.moveTo(Math.cos(a) * L, Math.sin(a) * L); c.lineTo(Math.cos(a + .3) * 30, Math.sin(a + .3) * 30); c.lineTo(Math.cos(a - .3) * 30, Math.sin(a - .3) * 30); c.fill(); }
          ['ش', 'شرق', 'ج', 'غرب'].forEach((s, i) => { const a = i * PI / 2 - PI / 2; at(c, Math.cos(a) * 140, Math.sin(a) * 140, -rad0, null, () => U.t(s, 0, 0, 40, i ? p.c1 : p.c2)); }); });
        if (m !== 3) { c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -130); c.lineTo(20, 0); c.lineTo(-20, 0); c.fill(); c.fillStyle = p.c1; c.beginPath(); c.moveTo(0, 130); c.lineTo(20, 0); c.lineTo(-20, 0); c.fill(); }
        disc(c, 0, 0, 14, p.c1); U.n(Math.round((hd + 360) % 360) + '°', 0, 290, 56, p.c1, { sh: 1 });
        function arrowTop(c, col) { c.fillStyle = col; c.beginPath(); c.moveTo(0, -70); c.lineTo(-18, -96); c.lineTo(18, -96); c.fill(); }
      }],
      ['بطاقة خريطة', 'Map card', [['دائرية', 'Round'], ['مربعة', 'Square'], ['مع اسم', 'Labelled'], ['قمر صناعي', 'Satellite'], ['رادار', 'Radar']], { t: { t1: ['المكان', ['المخيم', 'الخيران', 'السالمي', 'القمة', 'نقطة الالتقاء']], t2: ['السطر الثاني', ['٣٥ كم', '٢٨.٦°N', 'منطقة البر', '١٢٤٩ م', 'بعد ٥ كم']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), S = 300, sat = m === 3, base = sat ? '#3B4A2E' : '#E8E2D0', road = sat ? '#C9B38A' : '#FFFFFF';
        at(c, 0, -60, 0, q, () => { drop(c, 30, .35); c.save(); c.beginPath(); if (m === 0 || m === 4) c.arc(0, 0, S, 0, TAU); else rr(c, -S, -S, 2 * S, 2 * S, 40); c.clip(); c.fillStyle = base; c.fillRect(-S, -S, 2 * S, 2 * S); nod(c);
          if (sat) for (let i = 0; i < 60; i++) disc(c, (rnd(i) - .5) * 2 * S, (rnd(i + 1) - .5) * 2 * S, 20 + rnd(i + 2) * 60, hexA(['#4E5E36', '#6B6A44', '#2E3A22'][i % 3], .7));
          else { c.fillStyle = '#B9D7A8'; c.beginPath(); c.ellipse(-120, -140, 120, 80, .4, 0, TAU); c.fill(); c.fillStyle = '#A8D0E6'; c.beginPath(); c.moveTo(S, -S); c.lineTo(S, S * .2); c.quadraticCurveTo(S * .4, 0, S * .5, -S); c.fill(); }
          [[-S, 60, S, -80, 26], [-60, -S, 40, S, 18], [-S, -180, 0, -40, 12]].forEach(([a, b, x, y, w]) => seg(c, a, b, x, y, road, w));
          if (m === 4) { const a = T * 2; c.fillStyle = lin(c, 0, 0, Math.cos(a) * S, Math.sin(a) * S, hexA(p.c2, .5), hexA(p.c2, 0)); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, S, a - .6, a); c.fill(); }
          c.restore(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 10; c.beginPath(); if (m === 0 || m === 4) c.arc(0, 0, S, 0, TAU); else rr(c, -S, -S, 2 * S, 2 * S, 40); c.stroke();
          const pq = bk(k, .4, .4); at(c, 20, 10, 0, pq, () => { for (let i = 0; i < 2; i++) { const f = (T + i * .5) % 1; ring(c, 0, 0, 20 + f * 60, hexA(p.c2, 1 - f), 4); } c.fillStyle = p.c2; c.beginPath(); c.arc(0, -60, 44, PI * .82, PI * .18); c.lineTo(0, 0); c.fill(); disc(c, 0, -60, 18, '#FFF'); }); });
        c.globalAlpha = ease(k, .5, .4); if (m === 2) { const w = wid(c, p.t1, p.font, 50) + 80; box(c, -w / 2, 280, w, 90, p.c2, 45); U.t(p.t1, 0, 325, 50, over(p.c2)); } else { U.t(p.t1, 0, 320, 60, p.c1, { sh: 1 }); U.t(p.t2, 0, 390, 40, p.c2, { sh: 1 }); } c.globalAlpha = 1;
      }],
      ['ختم سفر', 'Travel stamp', [['دائري', 'Round'], ['مستطيل', 'Rectangle'], ['بيضاوي', 'Oval'], ['مثمن', 'Octagon'], ['مزدوج', 'Double']], { t: { t1: ['المكان', ['حايل', 'العلا', 'الخيران', 'دبي', 'مسقط']], t2: ['التاريخ', '22 DEC 2026'] }, font: 'Changa' }, (c, p, k, m, T, U) => {
        const q = clamp(k.lt / .35, 0, 1), s = 1.8 - .8 * E.out(q), col = [p.c2, '#2E6BC6', '#C8102E', '#1A7F4B', p.c2][m];
        at(c, 0, 0, -.18 + m * .06, s, () => { c.globalAlpha = q * .9;
          if (m === 0 || m === 4) { ring(c, 0, 0, 230, col, 12); ring(c, 0, 0, 190, col, 4); if (m === 4) at(c, 120, 140, .3, .6, () => { ring(c, 0, 0, 200, col, 10); U.n('ARRIVAL', 0, 0, 60, col); }); }
          else if (m === 1) { c.strokeStyle = col; c.lineWidth = 12; rr(c, -280, -170, 560, 340, 20); c.stroke(); c.lineWidth = 4; rr(c, -250, -140, 500, 280, 12); c.stroke(); }
          else if (m === 2) { c.strokeStyle = col; c.lineWidth = 12; c.beginPath(); c.ellipse(0, 0, 290, 190, 0, 0, TAU); c.stroke(); }
          else { c.strokeStyle = col; c.lineWidth = 12; poly(c, 8, 240, PI / 8); c.stroke(); }
          U.t(p.t1, 0, -20, 96, col); U.n(p.t2, 0, 70, 40, col); ico(c, 'plane', 0, -120, 56, col, 3); c.globalAlpha = 1; });
      }],
      ['طقس المكان', 'Place weather', [['بطاقة', 'Card'], ['كبير', 'Big'], ['شريط', 'Strip'], ['أيقونة', 'Icon'], ['ليل', 'Night']], { t: { t1: ['المكان', ['الخيران', 'حفيت', 'السالمي', 'حايل', 'الوفرة']], n: ['الحرارة', [18, 12, 24, 9, 15]] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), t = Math.round((+p.n || 0) * grow(k, .2, 1)), icn = m === 4 ? 'moon' : t > 20 ? 'sun' : t > 12 ? 'cloud' : 'cloud-snow';
        at(c, 0, 0, 0, q, () => {
          if (m === 0) { glass(c, -330, -200, 660, 400, 40, .55); U.t(p.t1, 250, -120, 46, p.c1, { align: 'right', dir: 'rtl' }); U.n(t + '°', -60, 20, 160, p.c1); ico(c, icn, 180, 30, 130, p.c2, 2.2); U.t('صافي', 250, 140, 36, hexA(p.c1, .7), { align: 'right', dir: 'rtl' }); }
          else if (m === 1) { at(c, 0, -170, T * .2, null, () => ico(c, icn, 0, 0, 220, p.c2, 2)); U.n(t + '°', 0, 60, 220, p.c1, { sh: 1 }); U.t(p.t1, 0, 210, 60, p.c1, { sh: 1 }); }
          else if (m === 2) { box(c, -500, -60, 1000, 120, hexA(p.c3, .85), 60); ico(c, icn, 420, 0, 70, p.c2, 2.4); U.t(p.t1, 330, 0, 48, p.c1, { align: 'right', dir: 'rtl' }); U.n(t + '°C', -380, 0, 60, p.c2); }
          else if (m === 3) { disc(c, 0, -60, 150, p.c2); ico(c, icn, 0, -60, 150, over(p.c2), 2.4); U.n(t + '°', 0, 160, 100, p.c1, { sh: 1 }); U.t(p.t1, 0, 250, 50, p.c1, { sh: 1 }); }
          else { for (let i = 0; i < 20; i++) { const tw = (Math.sin(T * 2 + i * 3) + 1) / 2; disc(c, (rnd(i) - .5) * 700, (rnd(i + 1) - .5) * 400 - 100, 2 + tw * 3, hexA('#FFFFFF', .4 + tw * .6)); } ico(c, 'moon', 0, -120, 160, '#F6E9CF', 2.2); U.n(t + '°', 0, 80, 140, p.c1, { sh: 1 }); U.t(p.t1 + ' بالليل', 0, 190, 48, p.c2, { sh: 1 }); } });
      }],
      ['ارتفاع', 'Altitude', [['جبل', 'Mountain'], ['عداد', 'Counter'], ['خط', 'Line marker'], ['شارة', 'Badge'], ['علم القمة', 'Summit flag']], { t: { n: ['الارتفاع', [1249, 2100, 640, 1249, 3000]], t1: ['المكان', ['جبل حفيت', 'جبل اللوز', 'الكثيب', 'القمة', 'جبل شمس']] } }, (c, p, k, m, T, U) => {
        const v = Math.round((+p.n || 0) * grow(k, .2, 1.6));
        if (m === 0 || m === 4) { const g = grow(k, 0, .8); c.fillStyle = hexA(p.c1, .9); c.beginPath(); c.moveTo(-380, 220); c.lineTo(-120, -120 * g); c.lineTo(-20, 0); c.lineTo(80, -260 * g); c.lineTo(380, 220); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(80, -260 * g); c.lineTo(40, -200 * g); c.lineTo(80, -180 * g); c.lineTo(120, -200 * g); c.fill(); if (m === 4) { const q = bk(k, .8, .4); at(c, 80, -260 * g, 0, q, () => { seg(c, 0, 0, 0, -140, p.c1, 6); c.fillStyle = p.c2; c.beginPath(); c.moveTo(0, -140); c.lineTo(90 + Math.sin(T * 6) * 8, -115); c.lineTo(0, -90); c.fill(); }); } U.n(v.toLocaleString('en-US') + ' m', 0, 300, 70, p.c1, { sh: 1 }); U.t(p.t1, 0, 380, 46, p.c2, { sh: 1 }); }
        else if (m === 1) { ico(c, 'mountain', 0, -160, 140, p.c2, 2.2); U.n(v.toLocaleString('en-US'), 0, 20, 180, p.c1, { sh: 1 }); U.t('متر فوق سطح البحر', 0, 140, 40, p.c2, { sh: 1 }); U.t(p.t1, 0, 210, 50, p.c1, { sh: 1 }); }
        else if (m === 2) { seg(c, 300, 300, 300, -300, hexA(p.c1, .5), 4); for (let i = 0; i <= 6; i++) seg(c, 290, 300 - i * 100, 320, 300 - i * 100, p.c1, 4); const y = 300 - 600 * grow(k, .2, 1.6); seg(c, -200, y, 300, y, p.c2, 4, [12, 10]); disc(c, 300, y, 16, p.c2); U.n(v + ' m', 0, y - 50, 70, p.c1, { sh: 1 }); U.t(p.t1, 0, y + 50, 44, p.c2, { sh: 1 }); }
        else { const q = bk(k, 0, .5); at(c, 0, 0, 0, q, () => { c.fillStyle = p.c2; poly(c, 6, 220, PI / 6); c.fill(); c.strokeStyle = over(p.c2); c.lineWidth = 6; poly(c, 6, 190, PI / 6); c.stroke(); ico(c, 'mountain', 0, -80, 80, over(p.c2), 2.4); U.n(v.toLocaleString('en-US'), 0, 20, 90, over(p.c2)); U.t('متر', 0, 90, 36, over(p.c2)); }); U.t(p.t1, 0, 290, 54, p.c1, { sh: 1 }); }
      }],
      ['أنت هنا', 'You are here', [['نقطة زرقا', 'Blue dot'], ['شعاع', 'Beam'], ['دبوس', 'Pin'], ['سهم', 'Arrow'], ['رادار', 'Radar']], { t: { t1: ['النص', ['أنت هنا', 'موقعك', 'وصلت', 'هني المخيم', 'نقطة البداية']] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), B0 = '#2F80FF';
        at(c, 0, 0, 0, q, () => {
          if (m === 1) { const a = -PI / 2 + Math.sin(T) * .3; c.fillStyle = lin(c, 0, 0, Math.cos(a) * 260, Math.sin(a) * 260, hexA(B0, .55), hexA(B0, 0)); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 260, a - .5, a + .5); c.fill(); }
          if (m === 4) for (let i = 0; i < 3; i++) { const f = (T * .6 + i / 3) % 1; ring(c, 0, 0, 30 + f * 260, hexA(p.c2, 1 - f), 4); }
          if (m === 2) { c.fillStyle = p.c2; c.beginPath(); c.arc(0, -100, 80, PI * .82, PI * .18); c.lineTo(0, 0); c.fill(); disc(c, 0, -100, 32, '#FFF'); }
          else if (m === 3) { at(c, 0, 0, T * .5, null, () => { c.fillStyle = B0; c.beginPath(); c.moveTo(0, -70); c.lineTo(50, 50); c.lineTo(0, 25); c.lineTo(-50, 50); c.closePath(); c.fill(); c.strokeStyle = '#FFF'; c.lineWidth = 8; c.stroke(); }); }
          else { const pu = (Math.sin(T * 3) + 1) / 2; disc(c, 0, 0, 70 + pu * 30, hexA(B0, .25)); disc(c, 0, 0, 40, '#FFFFFF'); disc(c, 0, 0, 30, m === 4 ? p.c2 : B0); } });
        const w = wid(c, p.t1, p.font, 48) + 70; c.globalAlpha = ease(k, .3, .4); box(c, -w / 2, -260, w, 86, 'rgba(255,255,255,.95)', 43); c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.moveTo(-18, -176); c.lineTo(0, -150); c.lineTo(18, -176); c.fill(); U.t(p.t1, 0, -217, 48, '#111'); c.globalAlpha = 1;
      }],
      ['تذكرة رحلة', 'Trip ticket', [['طيران', 'Boarding pass'], ['قطار', 'Train'], ['حافلة', 'Bus'], ['رحلة برية', 'Road trip'], ['بسيطة', 'Minimal']], { t: { t1: ['من', 'KWI'], t2: ['إلى', ['HAS', 'DMM', 'RUH', 'AQB', 'MCT']], t3: ['التاريخ', '22 DEC'] } }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), icn = ['plane', 'route', 'truck', 'car', 'navigation'][m];
        at(c, 0, 0, -.04, q, () => { drop(c, 30, .35); box(c, -440, -220, 880, 440, '#FFFFFF', 30); nod(c); box(c, -440, -220, 880, 100, p.c2, 30); box(c, -440, -150, 880, 30, p.c2, 0); U.n(['BOARDING PASS', 'TRAIN TICKET', 'BUS TICKET', 'ROAD TRIP', 'TICKET'][m], 0, -170, 40, over(p.c2));
          c.save(); c.globalCompositeOperation = 'destination-out'; disc(c, 200, -220, 26, '#000'); disc(c, 200, 220, 26, '#000'); c.restore(); seg(c, 200, -180, 200, 190, 'rgba(0,0,0,.25)', 4, [10, 10]);
          U.n(p.t1, -280, -20, 100, '#111'); U.n(p.t2, 60, -20, 100, '#111'); ico(c, icn, -110, -20, 60, p.c2, 2.6); seg(c, -200, 40, -20, 40, 'rgba(0,0,0,.2)', 3, [8, 8]);
          U.n(p.t3, -110, 120, 40, '#555'); for (let i = 0; i < 24; i++) box(c, 240 + i * 7, -90 + 0, rnd(i) > .5 ? 4 : 2, 220, '#111', 0); });
      }],
      ['بطاقة بريدية', 'Postcard', [['تحيات من', 'Greetings from'], ['مع طابع', 'Stamp'], ['قديمة', 'Vintage'], ['صورة', 'Photo'], ['مكتوبة', 'Handwritten']], { t: { t1: ['المكان', ['الخيران', 'حايل', 'العلا', 'فيلكا', 'الجهراء']], t2: ['النص', 'تحيات من'] }, f: [K.T2.pic('pic', 'الصورة')], d: { pic: '' }, font: ['Lalezar', 'Changa', 'Aref Ruqaa', 'Changa', 'Aref Ruqaa'] }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), img = G.IMG && G.IMG[p.pic], bg = m === 2 ? '#EADBB8' : '#FAF6EC', w = 760, h = 500;
        at(c, 0, 0, -.05 + Math.sin(T) * .01, q, () => { drop(c, 30, .35); box(c, -w / 2, -h / 2, w, h, bg, 8); nod(c);
          if (m === 3 || (img && m !== 4)) { c.save(); c.beginPath(); c.rect(-w / 2 + 24, -h / 2 + 24, w - 48, h - 48); c.clip(); if (img) { const s = Math.max((w - 48) / img.width, (h - 48) / img.height); c.drawImage(img, -img.width * s / 2, -img.height * s / 2, img.width * s, img.height * s); } else { c.fillStyle = lin(c, 0, -h / 2, 0, h / 2, '#F7B267', '#F4845F', '#7A3E65'); c.fillRect(-w / 2, -h / 2, w, h); disc(c, 0, 40, 90, '#FFE29A'); c.fillStyle = '#3B1F2B'; c.beginPath(); c.moveTo(-w / 2, h / 2); c.lineTo(-w / 2, 120); c.lineTo(-100, 40); c.lineTo(80, 140); c.lineTo(w / 2, 60); c.lineTo(w / 2, h / 2); c.fill(); } c.restore(); }
          if (m === 4) { seg(c, 0, -h / 2 + 40, 0, h / 2 - 40, 'rgba(0,0,0,.2)', 3); U.t(p.t2 + ' ' + p.t1, 190, -60, 50, '#1E3A5F', { font: 'Aref Ruqaa', max: 340 }); U.t('مع الحب', 190, 40, 44, '#1E3A5F', { font: 'Aref Ruqaa' }); for (let i = 0; i < 3; i++) seg(c, -340, 20 + i * 60, -40, 20 + i * 60, 'rgba(0,0,0,.25)', 2); }
          else { U.t(p.t2, 0, -120, 44, m === 3 || img ? '#FFFFFF' : '#5A4A2A', { sh: m === 3 || !!img }); U.t(p.t1, 0, 20, 150, m === 3 || img ? '#FFFFFF' : p.c2, { sh: 1, line: m === 0 ? 0 : 0 }); }
          if (m === 1 || m === 4) { box(c, w / 2 - 150, -h / 2 + 30, 110, 130, '#FFFFFF', 4); box(c, w / 2 - 140, -h / 2 + 40, 90, 110, p.c2, 2); ico(c, 'sun', w / 2 - 95, -h / 2 + 95, 50, over(p.c2), 2.4); ring(c, w / 2 - 170, -h / 2 + 110, 60, 'rgba(0,0,0,.35)', 4); } });
      }],
      ['اسم كبير', 'Giant place name', [['يملا الشاشة', 'Full bleed'], ['خلف الشخص', 'Behind subject'], ['حروف تنزل', 'Drop in'], ['مفرغ', 'Outline'], ['مع رقم', 'Numbered']], { full: 1, t: { t1: ['المكان', ['الخيران', 'حايل', 'العلا', 'حفيت', 'الوفرة']], t2: ['السطر الثاني', ['الكويت', 'السعودية', 'السعودية', 'الإمارات', '٠١']] }, font: ['Lalezar', 'Blaka', 'Lalezar', 'Rakkas', 'Lalezar'] }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .8), q2 = ease(k, .5, .6), y = m === 1 ? H * .3 : H / 2;
        c.save(); c.beginPath(); c.rect(0, y - 260, W, 520); c.clip();
        if (m === 2) U.t(p.t1, W / 2, y - (1 - E.back(clamp(k.lt / .6, 0, 1))) * 500, 380, p.c1, { max: W - 40, sh: 1 });
        else U.t(p.t1, W / 2, y + (1 - q) * 400, 380, m === 3 ? 'rgba(0,0,0,0)' : p.c1, Object.assign({ max: W - 40 }, m === 3 ? { line: 6 } : { sh: 1 }));
        if (m === 3) U.t(p.t1, W / 2, y + (1 - q) * 400, 380, p.c1, { max: W - 40, line: 5 });
        c.restore();
        c.globalAlpha = q2; if (m === 4) U.n(p.t2, W / 2, y - 280, 90, p.c2, { sh: 1 }); else U.t(p.t2, W / 2, y + 260, 70, p.c2, { sh: 1 }); c.globalAlpha = 1;
      }],
      ['منطقة زمنية', 'Local time', [['ساعة', 'Clock'], ['رقمية', 'Digital'], ['مدينتين', 'Two cities'], ['شمس وقمر', 'Day/night'], ['شريط', 'Strip']], { t: { t1: ['المكان', ['الكويت', 'حايل', 'لندن', 'الخيران', 'طوكيو']], t2: ['المكان الثاني', 'الكويت'], n: ['الساعة', [18.5, 7.25, 14, 21, 9]] } }, (c, p, k, m, T, U) => {
        const h0 = (+p.n || 0) + k.lt / 60, hh = Math.floor(h0) % 24, mm = Math.floor((h0 % 1) * 60), str = `${pad(hh)}:${pad(mm)}`, q = bk(k, 0, .5);
        at(c, 0, 0, 0, q, () => {
          if (m === 0) { disc(c, 0, -60, 190, 'rgba(255,255,255,.92)'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; seg(c, Math.cos(a) * 160, -60 + Math.sin(a) * 160, Math.cos(a) * 175, -60 + Math.sin(a) * 175, '#111', i % 3 ? 4 : 8); } const ah = (hh % 12 + mm / 60) / 12 * TAU - PI / 2, am = mm / 60 * TAU - PI / 2; seg(c, 0, -60, Math.cos(ah) * 90, -60 + Math.sin(ah) * 90, '#111', 12); seg(c, 0, -60, Math.cos(am) * 140, -60 + Math.sin(am) * 140, p.c2, 7); disc(c, 0, -60, 12, '#111'); U.t(p.t1, 0, 190, 60, p.c1, { sh: 1 }); }
          else if (m === 1) { U.n(str, 0, -20, 200, p.c1, { font: 'Handjet', sh: 1 }); U.t(p.t1, 0, 130, 56, p.c2, { sh: 1 }); }
          else if (m === 2) { [[p.t1, hh, 200], [p.t2, (hh + 21) % 24, -200]].forEach(([s, h, x]) => { glass(c, x - 170, -150, 340, 300, 30, .55); U.n(`${pad(h)}:${pad(mm)}`, x, -20, 90, p.c1); U.t(s, x, 80, 44, p.c2); }); }
          else if (m === 3) { const day = hh >= 6 && hh < 18; ring(c, 0, 0, 200, hexA(p.c1, .3), 4, PI, TAU); const a = PI + ((hh + mm / 60 - (day ? 6 : 18) + 24) % 24) / 12 * PI; at(c, Math.cos(a) * 200, Math.sin(a) * 200, 0, null, () => ico(c, day ? 'sun' : 'moon', 0, 0, 80, day ? '#FFC400' : '#F6E9CF', 2.4)); seg(c, -260, 0, 260, 0, p.c1, 4); U.n(str, 0, 80, 90, p.c1, { sh: 1 }); U.t(p.t1, 0, 170, 50, p.c2, { sh: 1 }); }
          else { box(c, -460, -60, 920, 120, hexA(p.c3, .85), 20); ico(c, 'clock', 380, 0, 60, p.c2, 2.6); U.t(p.t1, 300, 0, 48, p.c1, { align: 'right', dir: 'rtl' }); U.n(str, -340, 0, 70, p.c2, { font: 'Handjet' }); } });
      }],
      ['لوحة اتجاهات', 'Signpost', [['خشب', 'Wooden'], ['معدن', 'Metal'], ['ملون', 'Colourful'], ['مع مسافات', 'With distance'], ['أيقونات', 'Icons']], { t: { t1: ['البنود', 'البحر|3\nالجبل|12\nالمخيم|1\nالبيت|240', 'a'] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 5), icn = ['waves', 'mountain', 'tent', 'home', 'coffee'];
        box(c, -16, -360, 32, 760, m === 1 ? '#8E979C' : '#5A3D22', 6);
        R.forEach((r, i) => { const q = bk(k, .15 + i * .15, .4), y = -300 + i * 140, dir = i % 2 ? 1 : -1, w = 360, col = m === 2 ? ['#E99320', '#1FA3A8', '#D6452B', '#F2C14E', '#2EE6A6'][i % 5] : m === 1 ? '#D8DDE0' : ['#C98A4A', '#B97A3A', '#D9A066', '#A86C34'][i % 4], ink = m === 1 ? '#111' : m === 2 ? '#111' : '#2A1A0C';
          at(c, 0, y, dir * (.04 + Math.sin(T + i) * .01), q, () => { drop(c, 14, .3); c.fillStyle = col; c.beginPath(); c.moveTo(0, -50); c.lineTo(dir * w, -50); c.lineTo(dir * (w + 50), 0); c.lineTo(dir * w, 50); c.lineTo(0, 50); c.fill(); nod(c); if (m === 4) ico(c, icn[i % 5], dir * 50, 0, 50, ink, 2.6);
            U.t(r[0], dir * (w / 2 + (m === 4 ? 30 : 0)), 0, 44, ink, { font: m === 0 ? 'Aref Ruqaa' : p.font }); if (m === 3) U.n((r[1] || '') + ' km', dir * (w - 20), 0, 30, ink, { align: dir > 0 ? 'right' : 'left' }); }); });
      }],
      ['بحث موقع', 'Map search', [['شريط بحث', 'Search bar'], ['نتيجة', 'Result card'], ['اقتراحات', 'Suggestions'], ['ابدأ', 'Start route'], ['داكن', 'Dark']], { t: { t1: ['المكان', ['الخيران', 'مخيم الصبية', 'جبل حفيت', 'محطة بنزين', 'السالمي']], t2: ['السطر الثاني', '٣٥ كم · ٢٨ دقيقة'] }, font: 'IBM Plex Sans Arabic' }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .45), dark = m === 4, bg = dark ? 'rgba(28,28,30,.95)' : 'rgba(255,255,255,.96)', ink = dark ? '#FFFFFF' : '#111', s = U.type(p.t1, (k.lt - .3) / .9);
        at(c, 0, 0, 0, q, () => { drop(c, 30, .3); box(c, -440, -280, 880, 120, bg, 60); nod(c); ico(c, 'search', 370, -220, 50, hexA(ink, .5), 3); U.t(s || 'ابحث هنا', 320, -220, 46, s ? ink : hexA(ink, .4), { align: 'right', dir: 'rtl' }); if (Math.sin(T * 8) > 0 && s.length < String(p.t1).length) { const w = wid(c, s, p.font, 46); box(c, 316 - w - 8, -248, 4, 56, p.c2, 2); }
          if (m === 1 || m === 3 || m === 4) { const q2 = bk(k, 1.3, .45); at(c, 0, 0, 0, q2, () => { box(c, -440, -120, 880, 320, bg, 40); disc(c, 340, -20, 50, p.c2); ico(c, 'map-pin', 340, -20, 50, over(p.c2), 2.6); U.t(p.t1, 260, -40, 52, ink, { align: 'right', dir: 'rtl' }); U.t(p.t2, 260, 20, 36, hexA(ink, .6), { align: 'right', dir: 'rtl' }); box(c, -400, 90, m === 3 ? 800 : 380, 80, p.c2, 40); U.t(m === 3 ? 'ابدأ' : 'الاتجاهات', m === 3 ? 0 : -210, 130, 40, over(p.c2)); }); }
          if (m === 2) ['الخيران', 'الخيران الجديدة', 'شاليهات الخيران'].forEach((x, i) => { const qq = bk(k, 1 + i * .15, .35); at(c, 0, -80 + i * 110, 0, qq, () => { box(c, -440, -50, 880, 100, bg, 20); ico(c, 'map-pin', 370, 0, 40, p.c2, 2.6); U.t(x, 320, 0, 40, ink, { align: 'right', dir: 'rtl' }); }); }); });
      }],
      ['تقدم الرحلة', 'Trip progress', [['خط', 'Line'], ['مع محطات', 'Stops'], ['سيارة تمشي', 'Car'], ['دائري', 'Ring'], ['كيلومترات', 'Km counter']], { t: { t1: ['البنود', 'الكويت\nالنعيرية\nحفر الباطن\nحايل', 'a'], n: ['النسبة', [60, 45, 70, 80, 55]] } }, (c, p, k, m, T, U) => {
        const R = rows(p.t1).slice(0, 5), n = R.length, f = clamp((+p.n || 0) / 100, 0, 1) * grow(k, .2, 1.6), L = 840;
        if (m === 3) { ring(c, 0, 0, 220, hexA(p.c1, .2), 30); ring(c, 0, 0, 220, p.c2, 30, -PI / 2, -PI / 2 + TAU * f); U.n(Math.round(f * 100) + '%', 0, -20, 100, p.c1); U.t(R[n - 1][0], 0, 70, 44, p.c2); return; }
        if (m === 4) { U.n(Math.round(f * 650) + ' km', 0, -80, 140, p.c1, { font: 'Handjet', sh: 1 }); box(c, -L / 2, 60, L, 20, hexA(p.c1, .2), 10); box(c, L / 2 - L * f, 60, L * f, 20, p.c2, 10); U.t(R[0][0], L / 2, 120, 36, p.c1, { align: 'right', dir: 'rtl' }); U.t(R[n - 1][0], -L / 2, 120, 36, p.c1, { align: 'left', dir: 'rtl' }); return; }
        box(c, -L / 2, -8, L, 16, hexA(p.c1, .25), 8); box(c, L / 2 - L * f, -8, L * f, 16, p.c2, 8);
        R.forEach((r, i) => { const x = L / 2 - i * L / (n - 1), on_ = (i / (n - 1)) <= f + .001; if (m === 1 || m === 0) { disc(c, x, 0, m === 1 ? 26 : 14, on_ ? p.c2 : '#666'); if (m === 1) disc(c, x, 0, 10, '#FFF'); } U.t(r[0], x, i % 2 ? 70 : -70, 36, on_ ? p.c1 : hexA(p.c1, .5), { sh: 1, max: 220 }); });
        const x = L / 2 - L * f; if (m === 2) at(c, x, -40, 0, null, () => { disc(c, 0, 0, 44, p.c2); ico(c, 'car', 0, 0, 50, over(p.c2), 2.4); }); else disc(c, x, 0, 20, '#FFFFFF');
      }],
      ['حدود المنطقة', 'Area outline', [['متقطع', 'Dashed'], ['مضيء', 'Glowing'], ['مملوء', 'Filled'], ['ينرسم', 'Draws on'], ['مع اسم', 'Labelled']], { t: { t1: ['المكان', ['محمية الجهراء', 'منطقة التخييم', 'الخيران', 'حدود المخيم', 'الصبية']] } }, (c, p, k, m, T, U) => {
        const P = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = 280 + Math.sin(i * 2.3) * 60 + Math.cos(i * 1.7) * 40; P.push([Math.cos(a) * r, Math.sin(a) * r * .9]); }
        const g = m === 3 ? grow(k, 0, 1.6) : 1, sh = () => { c.beginPath(); P.forEach(q => c.lineTo(...q)); c.closePath(); };
        c.globalAlpha = ease(k, 0, .5);
        if (m === 2 || m === 4) { sh(); c.fillStyle = hexA(p.c2, .3); c.fill(); }
        c.strokeStyle = p.c2; c.lineWidth = 8; c.lineJoin = 'round'; if (m === 1) { c.shadowColor = p.c2; c.shadowBlur = 30; }
        if (m === 0) { c.setLineDash([24, 16]); c.lineDashOffset = -T * 40; }
        if (m === 3) { const per = P.reduce((s, q, i) => s + Math.hypot(q[0] - P[(i + 1) % 14][0], q[1] - P[(i + 1) % 14][1]), 0); c.setLineDash([per * g, per]); }
        sh(); c.stroke(); c.setLineDash([]); nod(c);
        U.t(p.t1, 0, 0, m === 4 ? 64 : 54, p.c1, { sh: 1 }); c.globalAlpha = 1;
      }],
      ['وصلنا', 'We arrived', [['شريط', 'Banner'], ['ختم', 'Stamp'], ['علم', 'Flag'], ['خط نهاية', 'Finish line'], ['بطاقة', 'Card']], { t: { t1: ['النص', 'وصلنا'], t2: ['المكان', ['الخيران', 'حايل', 'المخيم', 'القمة', 'العلا']] }, font: ['Lalezar', 'Lalezar', 'Changa', 'Lalezar', 'Changa'] }, (c, p, k, m, T, U) => {
        const q = bk(k, 0, .5), q2 = ease(k, .4, .5);
        at(c, 0, 0, m === 1 ? -.12 : 0, m === 1 ? 1.8 - .8 * clamp(q, 0, 1) : q, () => {
          if (m === 0) { box(c, -540, -110, 1080, 220, p.c2, 0); U.t(p.t1, 0, -20, 130, over(p.c2)); U.t(p.t2, 0, 80, 44, over(p.c2)); }
          else if (m === 1) { c.globalAlpha = clamp(q, 0, 1); c.strokeStyle = p.c2; c.lineWidth = 14; rr(c, -300, -150, 600, 300, 24); c.stroke(); U.t(p.t1, 0, -20, 130, p.c2); U.t(p.t2, 0, 90, 44, p.c2); c.globalAlpha = 1; }
          else if (m === 2) { seg(c, -60, 200, -60, -220, p.c1, 10); c.fillStyle = p.c2; c.beginPath(); c.moveTo(-60, -220); for (let x = 0; x <= 320; x += 20) c.lineTo(-60 + x, -220 + Math.sin(x * .03 + T * 6) * 14); for (let x = 320; x >= 0; x -= 20) c.lineTo(-60 + x, -60 + Math.sin(x * .03 + T * 6) * 14); c.fill(); U.t(p.t1, 100, -140, 70, over(p.c2)); U.t(p.t2, 0, 280, 56, p.c1, { sh: 1 }); }
          else if (m === 3) { for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) box(c, -540 + i * 90, -40 + j * 40, 90, 40, (i + j) % 2 ? '#111' : '#FFF', 0); U.t(p.t1, 0, -150, 130, p.c1, { sh: 1 }); U.t(p.t2, 0, 130, 50, p.c2, { sh: 1 }); }
          else { glass(c, -360, -200, 720, 400, 40, .6); disc(c, 0, -90, 60, '#2EE6A6'); ico(c, 'check', 0, -90, 60, '#111', 4); U.t(p.t1, 0, 30, 90, p.c1); U.t(p.t2, 0, 120, 44, p.c2); } });
      }],
      ['شريط الموقع', 'Location strap', [['دبوس وخط', 'Pin & rule'], ['كبسولة', 'Pill'], ['لونين', 'Two-tone'], ['زجاج', 'Glass'], ['رقمي', 'Digital']], { y: .8, t: { t1: ['المكان', ['الخيران، الكويت', 'حايل، السعودية', 'جبل حفيت', 'السالمي', 'العلا']], t2: ['السطر الثاني', ['٢٨.٦° شمال', 'ديسمبر ٢٠٢٦', 'الإمارات', 'على الحدود', 'الحجر']] } }, (c, p, k, m, T, U) => {
        const q = ease(k, 0, .55), q2 = ease(k, .3, .5), w = Math.max(wid(c, p.t1, p.font, 56), wid(c, p.t2, p.font, 36)) + 180, x0 = w / 2;
        c.save(); c.beginPath(); c.rect(x0 - w * q, -100, w + 20, 200); c.clip();
        if (m === 1) box(c, -w / 2, -70, w, 140, hexA(p.c3, .85), 70); else if (m === 2) { box(c, -w / 2, -70, w, 80, p.c2, 0); box(c, -w / 2, 10, w * .8, 60, p.c1, 0); } else if (m === 3) glass(c, -w / 2, -80, w, 160, 30, .55); else if (m === 4) box(c, -w / 2, -70, w, 140, 'rgba(0,0,0,.7)', 8);
        const pin = m === 2 ? over(p.c2) : p.c2; c.fillStyle = pin; c.beginPath(); c.arc(x0 - 70, -30, 26, PI * .82, PI * .18); c.lineTo(x0 - 70, 12); c.fill(); disc(c, x0 - 70, -30, 10, m === 2 ? p.c2 : '#FFF');
        U.t(p.t1, x0 - 120, -30, 50, m === 2 ? over(p.c2) : p.c1, { align: 'right', dir: 'rtl', font: m === 4 ? 'Handjet' : p.font });
        c.globalAlpha = q2; if (m === 0) seg(c, x0 - 120, 18, x0 - 120 - (w - 160) * q2, 18, p.c2, 4); U.t(p.t2, x0 - 120, 50, 34, m === 2 ? over(p.c1) : hexA(p.c1, .8), { align: 'right', dir: 'rtl' }); c.globalAlpha = 1; c.restore();
      }]
    ];
    fam(LC, 'Location & Places', 'lc10_', LCE, { pal: LPAL, font: 'Changa', y: .45 });
  }
  if (typeof module === 'object' && module.exports) module.exports = add; else self.MontajiGFX.extend(add);
})();
