/* لقطة — محرك البكسل: موجة مربعات مضيئة تكشف الصورة (انتقال، دخول، خروج) + مشغّل مكتبة gl-transitions.
   ثلاث خطوات: نرسم ضوء البكسلات بحجم صغير ← نضبّبه مرتين (توهج حقيقي) ← نركّب الصورتين مع البكسلات والتوهج.
   الانتقالات الجاهزة من مكتبة gl-transitions (رخصة MIT)، وأسماء أصحابها محفوظة بملف js/gl-transitions.json */
const HEAD = `#version 300 es
precision highp float; precision highp int;
in vec2 uv; out vec4 o;
uniform sampler2D A, B, E1, E2; uniform vec2 res, dir; uniform vec4 bx; uniform vec3 c1, c2, c3;
uniform float k, cell, spread, glow, amt, jit, seed, T, fl, mask, src, big, small_, fly, hard, isOut; uniform int ord, shape;
float h1(vec2 p){ p = fract(p * vec2(.1031, .1130) + seed * .0137); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13 + p.y * 3.7); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + 1.), f.x), f.y); }
vec4 tA(vec2 p){ p = clamp(p, 0., 1.); return texture(A, vec2(p.x, fl > .5 ? 1. - p.y : p.y)); }
vec4 tB(vec2 p){ p = clamp(p, 0., 1.); return texture(B, vec2(p.x, fl > .5 ? 1. - p.y : p.y)); }
struct Bk { vec2 c, l, id; float s, r; };
// مربعات بثلاث مقاسات: كبير (ضعف)، عادي، صغير (نص)
Bk block(vec2 p){ Bk b; vec2 P = p * res; b.s = cell; if(h1(floor(P / (cell * 2.)) + 3.) < big) b.s = cell * 2.; else if(h1(floor(P / cell) + 71.) < small_) b.s = cell * .5;
  b.id = floor(P / b.s) + b.s; b.c = (floor(P / b.s) + .5) * b.s / res; b.l = fract(P / b.s) * 2. - 1.; b.r = h1(b.id * 1.31 + 17.); return b; }
float order(vec2 c, Bk b){ vec2 q = clamp((c - bx.xy) / max(bx.zw, vec2(1e-3)), 0., 1.), d = q - .5; float asp = bx.z * res.x / max(1., bx.w * res.y); vec2 g = d * vec2(min(asp, 1.) , min(1. / asp, 1.));
  float lin = dot(d, dir) / max(1e-3, abs(dir.x) + abs(dir.y)) + .5, per = dot(d, vec2(-dir.y, dir.x)); vec2 px = floor(c * res / (cell * 2.));
  float v = lin;
  if(ord == 1) v = h1(b.id * 2.7 + 5.);
  else if(ord == 2) v = length(d * vec2(max(asp, 1e-3), 1.)) / (.5 * length(vec2(asp, 1.)));
  else if(ord == 3) v = 1. - length(d * vec2(max(asp, 1e-3), 1.)) / (.5 * length(vec2(asp, 1.)));
  else if(ord == 4){ float col = abs(dir.x) > abs(dir.y) ? floor(c.y * res.y / cell) : floor(c.x * res.x / cell); v = lin * .5 + h1(vec2(col, 7.)) * .5; }
  else if(ord == 5) v = fract(atan(d.x * asp, -d.y) / 6.28318 + 1.);
  else if(ord == 6) v = clamp((vn(c * vec2(res.x / res.y, 1.) * 5. + 3.) * .65 + vn(c * vec2(res.x / res.y, 1.) * 12. + 9.) * .35 - .18) / .64, 0., 1.);
  else if(ord == 7) v = lin * .62 + mod(px.x + px.y, 2.) * .38;
  else if(ord == 8) v = max(abs(d.x), abs(d.y)) * 2.;
  else if(ord == 9) v = lin * .3 + h1(vec2(floor(c.y * res.y / (cell * 1.0)), 31.)) * .7;
  else if(ord == 10) v = (lin + .11 * sin(per * 12.) + .11) / 1.22;
  else if(ord == 11) v = abs(d.x) + abs(d.y);
  else if(ord == 12) v = fract(length(d * vec2(asp, 1.)) * 1.2 - atan(d.x * asp, -d.y) / 6.28318 + 1.) * .5 + length(d) * .7;
  else if(ord == 13) v = abs(dot(d, dir)) / max(1e-3, abs(dir.x) + abs(dir.y)) * 2.;
  return clamp(v * (1. - jit) + b.r * jit, 0., 1.); }
float ageOf(vec2 c, Bk b){ return (k * (1. + spread) - order(c, b)) / spread; }
float shp(vec2 l, float s){ float e = 2.5 / s; vec2 a = abs(l);
  if(shape == 1) return 1. - smoothstep(.34, .34 + e, length(max(a - .5, 0.)));
  if(shape == 2) return 1. - smoothstep(.86 - e, .86, length(l));
  if(shape == 3) return 1. - smoothstep(1. - e, 1., a.x + a.y);
  if(shape == 4) return step(max(a.x, a.y), .92) * step(min(a.x, a.y), .34);
  if(shape == 5) return step(max(a.x, a.y), .9) * step(.62, max(a.x, a.y));
  if(shape == 6) return step(max(a.x, a.y), .82);
  return 1.; }
float alphaAt(vec2 c, float s){ if(mask < .5) return 1.; vec2 h = s * .33 / res; float m = 0.; for(int i = -1; i <= 1; i++) for(int j = -1; j <= 1; j++){ vec2 p = c + vec2(float(i), float(j)) * h; m = max(m, isOut > .5 ? tA(p).a : tB(p).a); } return smoothstep(.05, .3, m); }
// ضوء المربع: مقدمة بيضا صلبة، وراها ذيل شفاف يتدرج بالألوان، وقدامها بكسلات شاردة
vec4 emit(vec2 p, out float age, out Bk b){ b = block(p); age = ageOf(b.c, b); float r2 = h1(b.id * 3.1 + 41.), r3 = h1(b.id + floor(T * 16.) * 1.7), m = alphaAt(b.c, b.s), a = 0.;
  if(age > 0. && age < 1.){ float lead = (1. - smoothstep(.2, .42, age + (r2 - .5) * .16)) * step(r2, .55 + amt * .5), tr = (1. - smoothstep(.2, 1., age)) * .74 * step(h1(b.id * 1.9 + 77.), amt) * (.75 + .25 * r3); a = max(lead, tr); }
  else if(age <= 0. && age > -.75){ float on = step(1. - .1 * amt * (1. + age / .75), r2) * step(.3, r3); a = on * .95; if(mask > .5){ vec2 mg = cell * 3.2 / res; m = max(m, step(.93, r2) * .85) * step(bx.x - mg.x, b.c.x) * step(b.c.x, bx.x + bx.z + mg.x) * step(bx.y - mg.y, b.c.y) * step(b.c.y, bx.y + bx.w + mg.y); } }
  float q = clamp(age, 0., 1.); vec3 col = mix(mix(c1, c2, smoothstep(.1, .36, q)), c3, smoothstep(.36, .8, q));
  if(src > 0.){ vec4 s = isOut > .5 ? tA(b.c) : tB(b.c); vec3 sc = s.a > 0. ? s.rgb / s.a : s.rgb; col = mix(col, sc * 1.25 + .06, src); }
  a *= shp(b.l, b.s) * m; return vec4(col * a, a); }`;
const EMIT = HEAD + `void main(){ float g; Bk b; vec4 e = emit(uv, g, b); o = vec4(e.rgb, e.a); }`;
const BLUR = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D A; uniform vec2 d;
void main(){ vec4 c = texture(A, uv) * .1964; for(int i = 1; i <= 4; i++){ float f = float(i), w = i == 1 ? .1747 : i == 2 ? .1209 : i == 3 ? .0651 : .0411; c += (texture(A, uv + d * f) + texture(A, uv - d * f)) * w; } o = c; }`;
const COMP = HEAD + `
void main(){ vec2 p = uv;
  if(ord == 20){ // تحويل كامل: البكسلات تكبر لين النص وبعدين ترجع تصغر
    float m = 1. - abs(k * 2. - 1.), n = floor(m * 7.) / 7., S = max(1., cell * 3. * n * n); vec2 c = S < 1.5 ? p : (floor(p * res / S) + .5) * S / res; float r = h1(floor(p * res / S) + 9.), w = smoothstep(.36 + r * .2, .44 + r * .2, k);
    vec4 a = tA(c), b2 = tB(c), q = mix(a, b2, w); float ed = 1. - smoothstep(.0, .16, abs(k - (.4 + r * .2))); q.rgb += mix(c1, c2, r) * ed * glow * .5 * (mask > .5 ? q.a : 1.) * step(1.5, S); o = clamp(q, 0., 1.); return; }
  float age; Bk b; vec4 e = emit(p, age, b); float on = step(.1 + b.r * .18, age), q = clamp(age, 0., 1.);
  vec2 sp = mix(p, b.c, hard * step(age, .8)); if(fly > 0.) sp += (vec2(b.r, h1(b.id + 91.)) - .5) * fly * (1. - q) * (1. - q);
  vec2 so = p; if(fly > 0. && isOut > .5) so += (vec2(b.r, h1(b.id + 91.)) - .5) * fly * q;
  vec4 base = mix(tA(age > -.2 && hard > 0. ? mix(p, b.c, hard) : so), tB(sp), on);
  float ea = e.a; vec4 r = base * (1. - ea) + e;
  vec2 gu = uv; vec3 g = (texture(E1, vec2(gu.x, 1. - gu.y)).rgb * .85 + texture(E2, vec2(gu.x, 1. - gu.y)).rgb * 1.15) * glow;
  // طبقة ضوء فوق الصورة، مع فصل ألوان خفيف بالأطراف
  r.rgb = 1. - (1. - clamp(r.rgb, 0., 1.)) * (1. - clamp(g, 0., .97)); r.a = mask > .5 ? clamp(max(r.a, max(g.r, max(g.g, g.b))), 0., 1.) : 1.;
  o = r; }`;
const VS3 = `#version 300 es
in vec2 a; out vec2 uv; uniform float up; void main(){ uv = vec2(a.x * .5 + .5, up > .5 ? a.y * .5 + .5 : .5 - a.y * .5); gl_Position = vec4(a, 0., 1.); }`;

// ---------- الستايلات: [المفتاح، الاسم، الإعدادات] ----------
export const PALS = [['ice', 'ثلجي', '#FFFFFF', '#9FE6FF', '#2C8FD0'], ['pink', 'وردي بنفسجي', '#FFFFFF', '#FF7AD9', '#7B3FF2'], ['warm', 'دافي', '#FFFFFF', '#FFD27A', '#FF5E3A'], ['teal', 'أورنج وتيل', '#FFF3DC', '#F0A02E', '#2E8C93'], ['violet', 'بنفسجي', '#FFFFFF', '#C79BFF', '#5B2BD9'], ['matrix', 'أخضر', '#EFFFE8', '#5CFF7E', '#0A8F3C'],
  ['red', 'أحمر', '#FFFFFF', '#FF5A4E', '#A3101F'], ['gold', 'ذهبي', '#FFFBE8', '#F2C14E', '#8A5A12'], ['cyan', 'سماوي', '#FFFFFF', '#3FF0FF', '#0B63C9'], ['sun', 'غروب', '#FFF7C2', '#FF8A3D', '#C2257A'], ['mono', 'أبيض', '#FFFFFF', '#E8EEF0', '#9AA6AA'], ['black', 'أسود', '#0A0A0C', '#15161A', '#2A2C33']];
const D0 = {ord:0, dir:0, sh:0, gl:60, sp:32, am:70, z:34, d:.7, jit:12, big:22, small:18, src:0, fly:0, hard:1, pal:'ice'};
const S = (k, n, o) => [k, n, Object.assign({}, D0, o)];
export const PXS = [
  S('sweep', 'موجة بكسل', {}), S('neon', 'موجة نيون', {pal:'pink', sp:38, gl:80}), S('dusk', 'موجة غروب', {pal:'sun', dir:1, sp:36}), S('fall', 'نازل من فوق', {dir:2, pal:'cyan', sp:36}), S('rise', 'طالع من تحت', {dir:3, pal:'warm', sp:36}), S('diag', 'قطري', {dir:4, pal:'violet'}),
  S('center', 'من النص', {ord:2, pal:'ice', sp:34}), S('edges', 'من الأطراف', {ord:3, pal:'teal', sp:34}), S('scatter', 'تجميع عشوائي', {ord:1, pal:'mono', sp:45, gl:45, jit:0}), S('rain', 'مطر بكسل', {ord:4, dir:2, pal:'matrix', sp:30, am:85, big:0}), S('streak', 'خيوط سريعة', {ord:4, dir:0, pal:'pink', sp:42, big:0, gl:75}),
  S('cloud', 'غيوم بكسل', {ord:6, pal:'ice', sp:28, jit:8}), S('burn', 'احتراق', {ord:6, pal:'warm', sp:20, gl:95, jit:14, small:45}), S('clock', 'عقارب', {ord:5, pal:'gold', sp:22}), S('box', 'مربع يتوسع', {ord:8, pal:'cyan', sp:28, jit:8}), S('diamond', 'معيّن', {ord:11, pal:'violet', sp:28, jit:8}), S('spiral', 'حلزوني', {ord:12, pal:'pink', sp:22}), S('wave', 'موج', {ord:10, pal:'teal', sp:30}), S('curtain', 'ستارة', {ord:13, pal:'red', sp:30}),
  S('check', 'شطرنج', {ord:7, pal:'mono', sp:30, big:0, small:0, jit:4, z:60}), S('lines', 'خطوط جلتش', {ord:9, pal:'red', sp:30, big:0, small:0, gl:55, z:26}),
  S('mosaic', 'فسيفساء الصورة', {src:100, gl:22, sp:60, jit:30}), S('shatter', 'تناثر', {fly:45, src:70, gl:35, sp:60, jit:30, hard:0}), S('gather', 'تطاير وتجمع', {ord:2, fly:90, src:60, gl:40, sp:70, jit:35, hard:0}),
  S('dots', 'نقاط LED', {sh:2, pal:'gold', sp:45, big:0, small:0, z:28}), S('plus', 'علامات زائد', {sh:4, pal:'cyan', sp:42, big:12, z:44}), S('hollow', 'مربعات مفرغة', {sh:5, pal:'violet', sp:45, z:52}), S('gems', 'ألماس', {sh:3, pal:'pink', sp:42, z:44}), S('tiles', 'بلاط', {sh:6, pal:'warm', sp:40, z:56, big:0, small:0}), S('soft', 'مربعات ناعمة', {sh:1, pal:'mono', sp:42, z:50}),
  S('ink', 'حبر أسود', {pal:'black', gl:0, sp:34}), S('pixelate', 'تكبير البكسل', {ord:20, gl:25, z:40, d:.8})];
export const PXI = Object.fromEntries(PXS.map(x => [x[0], x]));
export const DIRS = [['يمين', 1, 0], ['يسار', -1, 0], ['تحت', 0, 1], ['فوق', 0, -1], ['قطري', 1, 1], ['قطري عكسي', -1, 1], ['قطري فوق', 1, -1], ['قطري فوق عكسي', -1, -1]];
export const SHAPES = ['مربع', 'مدوّر', 'دائرة', 'معيّن', 'زائد', 'مفرّغ', 'بلاط'];
export const NODIR = new Set([1, 2, 3, 5, 6, 8, 11, 12, 20]);
export function pxNew(s, old){ const d = PXI[s][2], q = PALS.find(p => p[0] === d.pal), p = {s, d:d.d, z:d.z, dir:d.dir, gl:d.gl, sp:d.sp, am:d.am, sh:d.sh, c1:q[2], c2:q[3], c3:q[4], sd:1 + Math.floor(Math.random() * 90)};
  if(old) for(const k of ['d', 'z']) if(old['u' + k]){ p[k] = old[k]; p['u' + k] = 1; } return p; }
const hex = h => { const n = parseInt(String(h || '#fff').slice(1).padEnd(6, 'f').slice(0, 6), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

// ---------- مكتبة gl-transitions ----------
export const GT = {list:[], map:{}, p:null};
export function loadGT(){ return GT.p || (GT.p = fetch('js/gl-transitions.json').then(r => r.json()).then(j => { GT.list = j; j.forEach(x => GT.map[x.n] = x); return j; }).catch(e => { GT.p = null; throw e; })); }

export function createPX(gl, loc0){
  const mk = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if(!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('px ' + gl.getShaderInfoLog(x)); return x; };
  const link = (vs, fs, an) => { const p = gl.createProgram(), a = mk(gl.VERTEX_SHADER, vs), b = mk(gl.FRAGMENT_SHADER, fs); gl.attachShader(p, a); gl.attachShader(p, b); gl.bindAttribLocation(p, loc0, an); gl.linkProgram(p); gl.deleteShader(a); gl.deleteShader(b); if(!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('px ' + gl.getProgramInfoLog(p)); return {p, u:{}}; };
  const u = (P, n) => n in P.u ? P.u[n] : (P.u[n] = gl.getUniformLocation(P.p, n));
  let PE, PB, PC; const init = () => { if(PC) return; PE = link(VS3, EMIT, 'a'); PB = link(VS3, BLUR, 'a'); PC = link(VS3, COMP, 'a'); };
  const newTex = () => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); return t; };
  const F = {}; // لوحات مخفية: كل وحدة بمقاسها
  function fbo(n, w, h){ let f = F[n]; if(!f){ f = F[n] = {t:newTex(), f:gl.createFramebuffer(), w:0, h:0}; } if(f.w !== w || f.h !== h){ f.w = w; f.h = h; gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, f.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, f.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, f.t, 0); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, f.f); gl.viewport(0, 0, w, h); return f; }
  const bind = (n, t) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); };
  const SOL = {}; // لون سادة كصورة ١×١ (الخلفية وقت الدخول والخروج)
  function solid(c){ if(SOL[c]) return SOL[c]; const t = newTex(), v = c === 'none' ? [0, 0, 0, 0] : [...hex(c).map(x => Math.round(x * 255)), 255]; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(v)); return SOL[c] = t; }
  const draw = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  // A وB صورتين، k التقدم ٠..١، o: {W,H,T,box,mask,out,flip}
  function run(A, B, k, p, o){ init(); const st = PXI[p.s][2], W = o.W, H = o.H, D = DIRS[p.dir] || DIRS[0], cell = Math.max(2, p.z * Math.min(W, H) / 1080);
    const set = P => { gl.useProgram(P.p); gl.uniform1i(u(P, 'A'), 2); gl.uniform1i(u(P, 'B'), 3); gl.uniform1i(u(P, 'E1'), 4); gl.uniform1i(u(P, 'E2'), 5); gl.uniform2f(u(P, 'res'), W, H); gl.uniform2f(u(P, 'dir'), D[1], D[2]); const b = o.box || [0, 0, 1, 1]; gl.uniform4f(u(P, 'bx'), b[0], b[1], b[2], b[3]);
      gl.uniform3fv(u(P, 'c1'), hex(p.c1)); gl.uniform3fv(u(P, 'c2'), hex(p.c2)); gl.uniform3fv(u(P, 'c3'), hex(p.c3)); const f = {k, cell, spread:.06 + p.sp / 100 * .9, glow:p.gl / 100 * 1.15, amt:p.am / 100, jit:st.jit / 100, seed:p.sd || 1, T:o.T || 0, fl:o.flip ? 1 : 0, mask:o.mask ? 1 : 0, src:st.src / 100, big:st.big / 100, small_:st.small / 100, fly:st.fly / 100, hard:st.hard, isOut:o.out ? 1 : 0, up:0};
      for(const n in f) gl.uniform1f(u(P, n), f[n]); gl.uniform1i(u(P, 'ord'), st.ord); gl.uniform1i(u(P, 'shape'), p.sh); };
    gl.disable(gl.BLEND); bind(2, A); bind(3, B);
    if(st.ord !== 20 && p.gl > 0){ const w = Math.max(16, Math.min(W, Math.round(360 * W / Math.min(W, H)))), h = Math.max(16, Math.round(w * H / W)), w2 = w >> 2, h2 = h >> 2; bind(4, null); bind(5, null);
      const e = fbo('e', w, h); set(PE); draw(); gl.useProgram(PB.p); gl.uniform1i(u(PB, 'A'), 6); gl.uniform1f(u(PB, 'up'), 1);
      const pass = (src, n, ww, hh, dx, dy) => { const f = fbo(n, ww, hh); bind(6, src.t); gl.uniform2f(u(PB, 'd'), dx, dy); draw(); return f; };
      let a = pass(e, 'b1', w >> 1, h >> 1, 1.6 / w, 0); a = pass(a, 'b2', w >> 1, h >> 1, 0, 1.6 / h); let b = pass(a, 'c1', w2, h2, 2.2 / w2, 0); b = pass(b, 'c2', w2, h2, 0, 2.2 / h2); b = pass(b, 'c3', w2, h2, 3.4 / w2, 0); b = pass(b, 'c4', w2, h2, 0, 3.4 / h2);
      bind(4, a.t); bind(5, b.t); }
    else { bind(4, solid('none')); bind(5, solid('none')); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); set(PC); draw(); }
  // ---------- gl-transitions: ينبني الشيدر أول مرة وينحفظ (آخر ١٦) ----------
  const PG = new Map(), aux = {};
  function auxTex(n){ if(aux[n]) return aux[n]; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), im = x.createImageData(256, 256), L = n === 'luma';
    for(let j = 0; j < 256; j++) for(let i = 0; i < 256; i++){ const q = (j * 256 + i) * 4, s = Math.sin(i * .031 + Math.sin(j * .043) * 2.1) * .5 + Math.sin(j * .037 + Math.sin(i * .029) * 1.7) * .5; const v = L ? Math.min(1, Math.max(0, i / 255 * .7 + (s * .5 + .5) * .3)) : s * .5 + .5, g = L ? v : Math.sin(i * .05 + j * .021) * .5 + .5; im.data[q] = v * 255; im.data[q + 1] = g * 255; im.data[q + 2] = (L ? v : 1 - v) * 255; im.data[q + 3] = 255; }
    x.putImageData(im, 0, 0); const t = newTex(); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); return aux[n] = t; }
  function gprog(n){ if(PG.has(n)){ const P = PG.get(n); PG.delete(n); PG.set(n, P); return P; } const t = GT.map[n]; if(!t) return null;
    const P = link('attribute vec2 _p;varying vec2 _uv;void main(){gl_Position=vec4(_p,0.,1.);_uv=_p*.5+.5;}', 'precision highp float;varying vec2 _uv;uniform sampler2D from,to;uniform float progress,ratio;vec4 getFromColor(vec2 u){return texture2D(from,u);}vec4 getToColor(vec2 u){return texture2D(to,u);}\n' + t.g + '\nvoid main(){gl_FragColor=vec4(transition(_uv).rgb,1.);}', '_p');
    PG.set(n, P); if(PG.size > 16){ const [o, q] = PG.entries().next().value; gl.deleteProgram(q.p); PG.delete(o); } return P; }
  function gt(n, A, B, k, W, H, pr){ const P = gprog(n), t = GT.map[n]; if(!P) return false; gl.disable(gl.BLEND); gl.useProgram(P.p); bind(2, A); bind(3, B); gl.uniform1i(u(P, 'from'), 2); gl.uniform1i(u(P, 'to'), 3); gl.uniform1f(u(P, 'progress'), Math.min(1, Math.max(0, k))); gl.uniform1f(u(P, 'ratio'), W / H);
    (t.x || []).forEach((x, i) => { bind(4 + i, auxTex(x)); gl.uniform1i(u(P, x), 4 + i); });
    for(const m in t.p){ const q = t.p[m], v = [].concat((pr && pr[m] !== undefined ? pr[m] : q.d) ?? 0).map(Number), L = u(P, m); if(!L) continue; if(/^(int|bool|ivec|bvec)/.test(q.t)) gl[`uniform${v.length}iv`](L, v.map(Math.round)); else gl[`uniform${v.length}fv`](L, v); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); draw(); return true; }
  // صورة أو كانفس → تكستشر (flip: مثل اتجاه الرسم داخل WebGL)
  function upload(t, src, flip, pre){ gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !!flip); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!pre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); }
  return {run, gt, gprog, fbo, solid, upload, newTex};
}
// محرك ثاني بكانفس شفاف: للعناصر اللي فوق الفيديو وصور المعاينة
export function createLab(){ const c = document.createElement('canvas'), gl = c.getContext('webgl2', {alpha:true, premultipliedAlpha:true, antialias:false, preserveDrawingBuffer:true}); if(!gl) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const px = createPX(gl, 0), it = px.newTex(), a = px.newTex(), b = px.newTex(), size = (w, h) => { if(c.width !== w || c.height !== h){ c.width = w; c.height = h; } };
  return {c, item(src, k, p, o){ size(o.W, o.H); px.upload(it, src, false, true); const n = px.solid('none'); o.out ? px.run(it, n, k, p, {...o, mask:1}) : px.run(n, it, k, p, {...o, mask:1}); return c; },
    pair(A, B){ px.upload(a, A, true); px.upload(b, B, true); }, thumb(kind, k, p, w, h, T){ size(w, h); if(kind[0] === 'g') px.gt(p, a, b, k, w, h); else px.run(kind === 'px-in' ? px.solid('#071014') : a, kind === 'px-out' ? px.solid('#071014') : b, k, p, {W:w, H:h, T, flip:1, out:kind === 'px-out'}); return c; }}; }
