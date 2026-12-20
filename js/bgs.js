/* لقطة — خلفيات جاهزة: تنرسم بالكود بأي مقاس (فما تحتاج ملفات صور).
   ٥ كنتور (Topography) + سادة وأوراق. كل وحدة draw(ctx, W, H). */
const rng = s => () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
function vnoise(seed){ const r = rng(seed), N = 64, g = new Float32Array(N * N); for(let i = 0; i < g.length; i++) g[i] = r(); const sm = t => t * t * (3 - 2 * t);
  return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi), v = (a, b) => g[(b & 63) * N + (a & 63)];
    const a = v(xi, yi), b = v(xi + 1, yi), c = v(xi, yi + 1), d = v(xi + 1, yi + 1); return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf; }; }

// خطوط كنتور حقيقية: حقل ارتفاعات (ضجيج) وبعدها Marching Squares لكل مستوى
function topo(ctx, W, H, o){
  ctx.fillStyle = o.bg; ctx.fillRect(0, 0, W, H);
  const n = vnoise(o.seed), f = (x, y) => n(x, y) * .62 + n(x * 2.1 + 7.3, y * 2.1 + 3.1) * .26 + n(x * 4.3 + 1.7, y * 4.3 + 9.2) * .12;
  const cols = W < 300 ? 70 : 150, cell = W / cols, rows = Math.ceil(H / cell) + 1, sc = o.scale || 3.4, F = new Float32Array((cols + 1) * (rows + 1));
  let lo = 1, hi = 0; for(let j = 0; j <= rows; j++) for(let i = 0; i <= cols; i++){ const v = f(i / cols * sc, j / cols * sc); F[j * (cols + 1) + i] = v; if(v < lo) lo = v; if(v > hi) hi = v; }
  for(let k = 0; k < F.length; k++) F[k] = (F[k] - lo) / (hi - lo);
  const L = o.levels || 24, lw = W / 1080; ctx.strokeStyle = o.line; ctx.lineCap = ctx.lineJoin = 'round';
  for(let k = 1; k < L; k++){ const lev = k / L; ctx.beginPath(); ctx.lineWidth = Math.max(.6, lw * (k % 5 === 0 ? 3.2 : 1.6)); ctx.globalAlpha = k % 5 === 0 ? 1 : .75;
    for(let j = 0; j < rows; j++) for(let i = 0; i < cols; i++){
      const a = F[j * (cols + 1) + i], b = F[j * (cols + 1) + i + 1], c = F[(j + 1) * (cols + 1) + i + 1], d = F[(j + 1) * (cols + 1) + i];
      const id = (a > lev) * 8 + (b > lev) * 4 + (c > lev) * 2 + (d > lev); if(id === 0 || id === 15) continue;
      const t = (p, q) => (lev - p) / (q - p), P = {T:[i + t(a, b), j], R:[i + 1, j + t(b, c)], B:[i + t(d, c), j + 1], Lf:[i, j + t(a, d)]};
      const seg = {1:[['Lf', 'B']], 2:[['B', 'R']], 3:[['Lf', 'R']], 4:[['T', 'R']], 5:[['T', 'Lf'], ['B', 'R']], 6:[['T', 'B']], 7:[['T', 'Lf']], 8:[['T', 'Lf']], 9:[['T', 'B']], 10:[['T', 'R'], ['Lf', 'B']], 11:[['T', 'R']], 12:[['Lf', 'R']], 13:[['B', 'R']], 14:[['Lf', 'B']]}[id];
      for(const [p, q] of seg){ ctx.moveTo(P[p][0] * cell, P[p][1] * cell); ctx.lineTo(P[q][0] * cell, P[q][1] * cell); } }
    ctx.stroke(); }
  ctx.globalAlpha = 1; }

const flat = c => (ctx, W, H) => { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); };
function lined(ctx, W, H, o){ ctx.fillStyle = o.bg; ctx.fillRect(0, 0, W, H); const gap = W / 15, u = W / 1080;
  ctx.fillStyle = o.line; for(let y = gap * 2.2; y < H; y += gap) ctx.fillRect(0, y, W, Math.max(1, 2.4 * u));
  ctx.fillStyle = o.margin; const mx = W * .13; ctx.fillRect(mx, 0, Math.max(1, 3 * u), H); if(o.double) ctx.fillRect(mx + 9 * u, 0, Math.max(1, 3 * u), H); }
function grid(ctx, W, H, o){ ctx.fillStyle = o.bg; ctx.fillRect(0, 0, W, H); const gap = W / 20, u = W / 1080;
  for(let k = 0, x = 0; x <= W + 1; k++, x += gap){ ctx.fillStyle = k % 5 ? o.line : o.major; ctx.fillRect(x, 0, Math.max(1, (k % 5 ? 1.6 : 3) * u), H); }
  for(let k = 0, y = 0; y <= H + 1; k++, y += gap){ ctx.fillStyle = k % 5 ? o.line : o.major; ctx.fillRect(0, y, W, Math.max(1, (k % 5 ? 1.6 : 3) * u)); } }
function dots(ctx, W, H, o){ ctx.fillStyle = o.bg; ctx.fillRect(0, 0, W, H); const gap = W / 18, r = Math.max(.7, W / 1080 * 3.2); ctx.fillStyle = o.dot;
  for(let y = gap / 2; y < H; y += gap) for(let x = gap / 2; x < W; x += gap){ ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } }
function kraft(ctx, W, H){ ctx.fillStyle = '#b8915f'; ctx.fillRect(0, 0, W, H); const r = rng(7), n = Math.round(W * H / 260), u = Math.max(.6, W / 1080 * 1.6);
  for(let k = 0; k < n; k++){ ctx.fillStyle = r() < .5 ? 'rgba(80,52,20,.22)' : 'rgba(255,240,210,.18)'; ctx.fillRect(r() * W, r() * H, u * (1 + r() * 2), u); } }
function grad(ctx, W, H){ const g = ctx.createLinearGradient(0, 0, W * .3, H); g.addColorStop(0, '#132B35'); g.addColorStop(.55, '#4A7983'); g.addColorStop(1, '#E99320'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

export const BGS = [
  ['topo1', 'Topo Teal', (c, W, H) => topo(c, W, H, {bg:'#050C0E', line:'#4A7983', seed:11})],
  ['topo2', 'Topo Sand', (c, W, H) => topo(c, W, H, {bg:'#efe6d6', line:'#a9824f', seed:23})],
  ['topo3', 'Topo White', (c, W, H) => topo(c, W, H, {bg:'#ffffff', line:'#9aa4a7', seed:37})],
  ['topo4', 'Topo Orange', (c, W, H) => topo(c, W, H, {bg:'#132B35', line:'#E99320', seed:41, scale:2.8})],
  ['topo5', 'Topo Black', (c, W, H) => topo(c, W, H, {bg:'#000000', line:'rgba(255,255,255,.6)', seed:59, scale:4})],
  ['white', 'White', flat('#ffffff')],
  ['black', 'Black', flat('#000000')],
  ['note', 'Notebook', (c, W, H) => lined(c, W, H, {bg:'#fbfaf4', line:'#a9c4e4', margin:'#e58d8d'})],
  ['legal', 'Legal pad', (c, W, H) => lined(c, W, H, {bg:'#fbf1a9', line:'#9fb6d8', margin:'#d96f6f', double:true})],
  ['grid', 'Grid paper', (c, W, H) => grid(c, W, H, {bg:'#ffffff', line:'#d5e3ee', major:'#a8c2d8'})],
  ['dots', 'Dot paper', (c, W, H) => dots(c, W, H, {bg:'#f7f6f1', dot:'#b9bcbc'})],
  ['blue', 'Blueprint', (c, W, H) => grid(c, W, H, {bg:'#1d4f91', line:'rgba(255,255,255,.14)', major:'rgba(255,255,255,.32)'})],
  ['kraft', 'Kraft paper', kraft],
  ['cream', 'Cream', flat('#f3ece0')],
  ['gray', 'Light gray', flat('#e6e8e8')],
  ['char', 'Charcoal', flat('#1e2224')],
  ['teal', 'Teal', flat('#132B35')],
  ['rust', 'Burnt orange', flat('#BD3F16')],
  ['gold', 'Gold', flat('#E99320')],
  ['ot', 'Teal to orange', grad],
];
