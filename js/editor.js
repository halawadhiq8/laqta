/* لقطة — محرر الفيديو والصور.
   الفيديو والصور ينرسمون بـ WebGL2 (ألوان + LUT + ايفكتات + انتقالات + حركة)، وبعدها فوقهم الموشن والكابشن بكانفس 2D،
   والتصدير من الكانفس نفسه مع الصوت (المقاطع + الموسيقى + المؤثرات). كل شي يصير على الجهاز. */
import {LOOKS, GROUPS, NOTES, lut as lookLut, process as gradePx} from './looks.js';
import {BGS} from './bgs.js';
import * as GAR from './garage.js';
import {CS as CAPS100, CATS as CAPCATS, BY as CAPBY, drawCapX, presetCap} from './capstyles.js?v=59';
import * as ST from './store.js?v=59';
import {createPX, createLab, PXS, PXI, PALS, DIRS, SHAPES, NODIR, pxNew, GT, loadGT} from './pixel.js?v=59';
const G = window.MontajiGFX;
// بدون إيموجي نهائياً: أي نص ينرسم بالكانفس (موشن، كابشن، نصوص المستخدم) ينشال منه الإيموجي
const EMO = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u20E3\u200D]/gu;
const ARW = {'⬅':'←', '➡':'→', '⬆':'↑', '⬇':'↓', '◀':'◂', '▶':'▸'};
const noEmo = s => typeof s !== 'string' ? s : s.replace(/[⬅➡⬆⬇◀▶]\uFE0F?/g, m => ARW[m[0]]).replace(EMO, ch => /[\u2194-\u2199]/.test(ch) ? ch : '').replace(/[ \t]{2,}/g, ' ').replace(/^[ \t]+|[ \t]+$/gm, '');
(() => { const CP = CanvasRenderingContext2D.prototype; ['fillText', 'strokeText', 'measureText'].forEach(m => { const o = CP[m]; CP[m] = function(t, ...a){ return o.call(this, globalThis.__lqEmoOk ? t : noEmo(String(t)), ...a); }; }); })();
// مكتبة الموشن: ٢٠٠ قالب — ٣٠ لسيارتي (صور فوفو الحقيقية) و١٧٠ عامة
const CAR = ['fofo_hero', 'fofo_hero_front', 'fofo_drive', 'fofo_titleback', 'fofo_titleback_ar', 'fofo_parts', 'fofo_parts_wheels', 'fofo_build', 'fofo_spec', 'fofo_dims',
  'fofo_angles', 'fofo_tilt', 'fofo_psi', 'fofo_wading', 'fofo_scan', 'fofo_lights', 'fofo_lights_pods', 'fofo_turn', 'fofo_lock', 'fofo_weights',
  'fofo_axle', 'fofo_roof', 'fofo_payload', 'fofo_tow', 'fofo_solar', 'fofo_shocks', 'fofo_brand', 'fofo_warranty', 'fofo_product', 'fofo_compare'];
const GEN = `title lower callout type quote burst neon gradient reveal stacked marker wordbox kinetic outline chapter ticker breaking glitchtext question hashtag titleneon titleoutline titleunder
counter statbar donut bars timer countdown line pie stars gauge battery pricedrop thermo versus statcard trend
list compare steps vs podium timeline table beforeafter cards proscons dosdonts mythfact ranking wronglist
arrow circle warning pin price spotlight stop tip ribbon alertbar bigcheck bigcross notify chat search live tape redcircle underlineY
follow social cta ytsub comment poll swipe endcard nextpart handlecard share
letterbox vignette frame leak glitch rec flash grain dust confetti bokeh speedlines vhs burn flare tint snow rain fireworks lightsweep coldtint warmtint
rings burstshapes orbit waves scribble chevrons corners blob sparkles textring shapebadge bar sunburst grid goldsparks
wipe circlewipe barstr whip zoomburst diamonds inktr slidetr whiteflash blackfade
gmap mappin route distance coords compass placetitle loctag weather placeinfo review stamp elevation localtime roadsign earthzoom hours gmap_desert gmap_camp route_plane
rig tirepsi incline difflock fourwd angles wading recovery terrain difficulty buildsheet track fuel tripstats winch camp lift softsand tiresize gaugecluster`.split(/\s+/);
const MINE = ['logo', 'watermark', 'logo_sticker', 'logo_circle', 'logo_shine', 'logo_spin', 'logo_end', 'photo_card', 'photo_polaroid', 'fofo_product_custom'];
// الجديد يطلع أول كل قسم
export const LIB = new Set([...(G.NEWCAR || []), ...CAR, ...(G.NEWGEN || []), ...GEN, ...MINE, ...(G.NEW7 || []).slice().sort((a, b) => (G.TYPES[a].vi || 0) - (G.TYPES[b].vi || 0))].filter(k => G.TYPES[k]));
const NOCAR = /^fofo_(lock|shocks|brand|warranty|product)/, isCarT = k => !!G.TYPES[k] && G.TYPES[k].cat === 'سيارتي' && !NOCAR.test(k);
// صور السيارة المفرّغة لازم تتحمل قبل الرسم
G.IMG = G.IMG || {};
const imgReady = Promise.all((G.PRELOAD || []).map(u => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = u; G.IMG[u] = i; })));
// القوالب اللي شكلها كله إيموجي (مطر إيموجي، أعلام، يد…) ما تطلع أبداً
export const HIDE_TYPES = ['emoji', 'hand', 'emojirain', 'money', 'fireemoji', 'flag', 'flag_kw', 'flag_om', 'flag_ae'];
// نفس الشي بتعريفات القوالب: النصوص الافتراضية والأسماء، والحقول اللي كلها إيموجي تنشال
const clean = v => typeof v === 'string' ? noEmo(v) : Array.isArray(v) ? v.map(clean) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)])) : v;
Object.values(G.TYPES).forEach(d => { d.name = noEmo(d.name); d.def = clean(d.def || {}); d.fields = (d.fields || []).filter(f => !/emoji|^icon$|^ico$/i.test(f[0])).map(f => f.map((x, i) => i === 1 ? noEmo(x) : x && typeof x === 'object' ? clean(x) : x)); });
Object.keys(G.SFX).forEach(k => G.SFX[k] = noEmo(G.SFX[k])); Object.keys(G.ANIM).forEach(k => G.ANIM[k] = noEmo(G.ANIM[k]));

const I = {
  pix:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/>', // Lucide: blocks
  find:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  play:'<path d="M7 4v16l13 -8z"/>', pause:'<path d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/>',
  cut:'<path d="M6 7m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M6 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M8.6 8.6l10.4 10.4"/><path d="M8.6 15.4l10.4 -10.4"/>',
  mute:'<path d="M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464"/><path d="M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615"/><path d="M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664"/><path d="M3 3l18 18"/>',
  vol:'<path d="M15 8a5 5 0 0 1 0 8"/><path d="M17.7 5a9 9 0 0 1 0 14"/><path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/>',
  crop:'<path d="M8 5v10a1 1 0 0 0 1 1h10"/><path d="M5 8h10a1 1 0 0 1 1 1v10"/>',
  speed:'<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M13.41 10.59l2.59 -2.59"/><path d="M7 12a5 5 0 0 1 5 -5"/>',
  fx:'<path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z"/>',
  tr:'<path d="M21 17l-18 0"/><path d="M6 10l-3 -3l3 -3"/><path d="M3 7l18 0"/><path d="M18 20l3 -3l-3 -3"/>',
  movie:'<path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M8 4l0 16"/><path d="M16 4l0 16"/><path d="M4 8l4 0"/><path d="M4 16l4 0"/><path d="M4 12l16 0"/><path d="M16 8l4 0"/><path d="M16 16l4 0"/>',
  photo:'<path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/>',
  car:'<path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5"/>',
  plus:'<path d="M12 5l0 14"/><path d="M5 12l14 0"/>',
  bg:'<path d="M4 8l4 -4"/><path d="M14 4l-10 10"/><path d="M4 20l16 -16"/><path d="M20 10l-10 10"/><path d="M20 16l-4 4"/>',
  left:'<path d="M15 6l-6 6l6 6"/>', right:'<path d="M9 6l6 6l-6 6"/>', back:'<path d="M9 6l6 6l-6 6"/>',
  copy:'<path d="M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"/><path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/>',
  ratio:'<path d="M3 5m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M7 12v-3h3"/><path d="M17 12v3h-3"/>',
  up:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 9l5 -5l5 5"/><path d="M12 4l0 12"/>',
  undo:'<path d="M9 14l-4 -4l4 -4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/>', dl:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/>',
  trash:'<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
  lut:'<path d="M12 8m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M8 11a5 5 0 1 0 3.998 1.997"/><path d="M12.002 19.003a5 5 0 1 0 3.998 -8.003"/>',
  adj:'<path d="M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/>',
  check:'<path d="M5 12l5 5l10 -10"/>',
  text:'<path d="M4 20l3 0"/><path d="M14 20l7 0"/><path d="M6.9 15l6.9 0"/><path d="M10.2 6.3l5.8 13.7"/><path d="M5 20l6 -16l2 0l7 16"/>',
  layers:'<path d="M12 4l-8 4l8 4l8 -4l-8 -4"/><path d="M4 12l8 4l8 -4"/><path d="M4 16l8 4l8 -4"/>',
  music:'<path d="M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M13 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M9 17v-13h10v13"/><path d="M9 8h10"/>',
  cc:'<path d="M3 5m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M10 10.5a1.5 1.5 0 0 0 -3 0v3a1.5 1.5 0 0 0 3 0"/><path d="M17 10.5a1.5 1.5 0 0 0 -3 0v3a1.5 1.5 0 0 0 3 0"/>',
  bolt:'<path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"/>',
  edit:'<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>',
  clock:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 7v5l3 3"/>',
  move:'<path d="M16 4l4 0l0 4"/><path d="M14 10l6 -6"/><path d="M8 20l-4 0l0 -4"/><path d="M4 20l6 -6"/><path d="M16 20l4 0l0 -4"/><path d="M14 14l6 6"/><path d="M8 4l-4 0l0 4"/><path d="M4 4l6 6"/>',
  swap:'<path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>',
  x:'<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>', full:'<path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/>', shrink:'<path d="M15 19v-2a2 2 0 0 1 2 -2h2"/><path d="M15 5v2a2 2 0 0 0 2 2h2"/><path d="M5 15h2a2 2 0 0 1 2 2v2"/><path d="M5 9h2a2 2 0 0 0 2 -2v-2"/>', arrow:'<path d="M5 12l14 0"/><path d="M5 12l6 6"/><path d="M5 12l6 -6"/>'};
export const ic = k => '<svg viewBox="0 0 24 24">' + (I[k] || '') + '</svg>';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const esc = s => noEmo(String(s ?? '')).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
const fmt = t => { t = Math.max(0, t); const m = t / 60 | 0, s = t % 60; return String(m).padStart(2, '0') + ':' + (s < 10 ? '0' : '') + s.toFixed(1); };
const uid = () => Math.random().toString(36).slice(2, 9);

// ---------- القوائم ----------
const ADJ = [['exp', 'Exposure', -100], ['con', 'Contrast', -100], ['hi', 'Highlights', -100], ['sh', 'Shadows', -100], ['wh', 'Whites', -100], ['bk', 'Blacks', -100], ['sat', 'Saturation', -100], ['vib', 'Vibrance', -100], ['temp', 'Temperature', -100], ['tint', 'Tint', -100], ['fade', 'Fade', 0], ['sharp', 'Sharpen', 0]];
// قسم Color: تبويبات مثل برامج التلوين
const CTABS = [['light', 'Light', ['exp', 'con', 'hi', 'sh', 'wh', 'bk']], ['color', 'Color', ['temp', 'tint', 'vib', 'sat']], ['wheels', 'Wheels'], ['hsl', 'HSL'], ['detail', 'Detail', ['sharp', 'fade']]];
const HSLC = [['Red', '#e5484d'], ['Orange', '#f08c2e'], ['Yellow', '#f2d23c'], ['Green', '#46a758'], ['Aqua', '#2bb3b3'], ['Blue', '#3e7bd6'], ['Purple', '#8e4ec6'], ['Magenta', '#d6409f']];
const WHEELS = [['s', 'Shadows'], ['m', 'Midtones'], ['h', 'Highlights']];
const zeroW = () => ({s:[0, 0], m:[0, 0], h:[0, 0]}), zeroH = () => Array(24).fill(0);
// نقطة العجلة (x,y) → إزاحة لون RGB (مجموعها صفر عشان ما تغير الإضاءة)
function wheelRGB(p){ const x = p[0], y = p[1], r = Math.min(1, Math.hypot(x, y)); if(r < .001) return [0, 0, 0];
  const h = ((Math.atan2(x, -y) / (2 * Math.PI)) % 1 + 1) % 1, k = n => { const q = (n + h * 6) % 6; return 1 - Math.max(0, Math.min(q, 4 - q, 1)); };
  const c = [k(5), k(3), k(1)], m = (c[0] + c[1] + c[2]) / 3; return c.map(v => (v - m) * r * .2); }
const FX = [['grain', 'حبيبات فيلم', 40], ['vig', 'تغميق الأطراف', 45], ['glow', 'توهج', 45], ['leak', 'تسريب ضوء', 55], ['bars', 'أشرطة سينما', 100], ['rgb', 'فصل ألوان', 40], ['vhs', 'VHS', 60], ['glitch', 'جلتش', 45], ['shake', 'اهتزاز', 35], ['blur', 'ضبابية', 40]];
// [المفتاح، الاسم، رقم الشيدر، المؤثر الصوتي اللي يناسبه]
const TRS = [['none', 'بدون', 0, ''], ['black', 'أسود', 1, ''], ['white', 'فلاش أبيض', 2, 't_flash'], ['zoom', 'زووم', 3, 't_whoosh_soft'], ['blur', 'ضبابي', 4, 't_air'], ['whip', 'ويب سريع', 5, 't_whip'],
  ['spin', 'لفّة', 6, 't_whoosh_hard'], ['zblur', 'زوم ضبابي', 7, 't_whoosh_hard'], ['glitch', 'جلتش', 8, 't_glitch'], ['leak', 'تسريب ضوء', 9, 't_air'], ['punch', 'بنش', 10, 't_punch']];
const TRI = Object.fromEntries(TRS.map(x => [x[0], x[2]]));
const RATIOS = [['orig', 'الأصل', 0], ['9:16', '9:16 ريلز', 9 / 16], ['4:5', '4:5 بوست', .8], ['1:1', '1:1', 1], ['16:9', '16:9 يوتيوب', 16 / 9], ['2.39', 'سينما 2.39', 2.39]];
const SPEEDS = [.25, .5, .75, 1, 1.5, 2, 3, 4];
const MOVES = [['none', 'ثابت'], ['in', 'زوم للداخل'], ['out', 'زوم للخارج'], ['left', 'يمشي يسار'], ['right', 'يمشي يمين'], ['up', 'يطلع فوق'], ['down', 'ينزل تحت']];
const SFXN = {}; // انشالت كل الأصوات القديمة. المكتبة الجديدة تنقرى من sfx/lib.json
// مكتبة المؤثرات الصوتية (١٠ أقسام) من sfx/lib.json
const SLIB = await fetch('sfx/lib.json').then(r => r.json()).catch(() => ({cats:[], items:[]}));
const SY = {}, SG = {}; SLIB.items.forEach(x => { SFXN[x.k] = x.n; SY[x.k] = x.s || 0; SG[x.k] = x.g || 1; });
// ما في أصوات تلقائية: كل صوت بالفيديو انت اللي تختاره من مكتبة SFX
export const SFX_COUNT = SLIB.items.length;
const sfxOpts = cur => `<option value="none" ${cur === 'none' ? 'selected' : ''}>بدون</option>` + SLIB.cats.map(([c, n]) => `<optgroup label="${n}">${SLIB.items.filter(x => x.c === c).map(x => `<option value="${x.k}" ${x.k === cur ? 'selected' : ''}>${x.n}</option>`).join('')}</optgroup>`).join('');
const SKIP_CATS = new Set(['شعاري وصوري']);
const FONTS = Object.keys(G.H.WEIGHTS).filter(f => !/Nastaliq/.test(f));
// ستايلات الكابشن
const CAPS = [['bold', 'عريض'], ['box', 'صندوق'], ['word', 'كلمة كلمة'], ['karaoke', 'كاريوكي'], ['outline', 'إطار قوي'], ['neon', 'نيون'], ['type', 'كتابة'], ['cinema', 'ترجمة أفلام']];
const XF = [['z', 'تكبير', 0, 200], ['x', 'يمين ويسار', -100, 100], ['y', 'فوق وتحت', -100, 100], ['r', 'الميلان', -45, 45]];
const zeroX = () => ({z:0, x:0, y:0, r:0}), xfOf = c => c.xf || (c.xf = zeroX());
const zeroG = () => Object.fromEntries(ADJ.map(a => [a[0], 0])), zeroF = () => Object.fromEntries(FX.map(a => [a[0], 0]));

// ---------- الشيدر ----------
const VS = `#version 300 es
in vec2 a; out vec2 uv; void main(){ uv = vec2(a.x * .5 + .5, .5 - a.y * .5); gl_Position = vec4(a, 0., 1.); }`;
const FS = `#version 300 es
precision highp float; precision highp sampler3D;
in vec2 uv; out vec4 o;
uniform sampler2D V; uniform sampler3D L; uniform float lutK, lutN, T, tr, trS, A; uniform int trT; uniform vec2 sc, px; uniform vec3 mv; uniform vec4 xf;
uniform float exp_, con, hi, sh, wh, bk, sat, vib, temp, tint, fade, sharp;
uniform vec3 wS, wM, wH; uniform float hslOn; uniform float hH[8], hS[8], hL[8];
const float HC[8] = float[8](0., .083, .155, .333, .5, .61, .75, .86); const float HW[8] = float[8](.07, .06, .07, .12, .08, .1, .08, .07);
vec3 rgb2hsv(vec3 c){ vec4 K = vec4(0., -1. / 3., 2. / 3., -1.); vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g)); vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r)); float d = q.x - min(q.w, q.y); return vec3(abs(q.z + (q.w - q.y) / (6. * d + 1e-10)), d / (q.x + 1e-10), q.x); }
vec3 hsv2rgb(vec3 c){ vec4 K = vec4(1., 2. / 3., 1. / 3., 3.); vec3 p = abs(fract(c.xxx + K.xyz) * 6. - K.www); return c.z * mix(K.xxx, clamp(p - K.xxx, 0., 1.), c.y); }
uniform float fGrain, fVig, fGlow, fLeak, fBars, fRgb, fVhs, fGlitch, fShake, fBlur;
float h1(float n){ return fract(sin(n) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 tap(vec2 p){ if(p.x < 0. || p.y < 0. || p.x > 1. || p.y > 1.) return vec3(0.); return texture(V, p).rgb; }
void main(){
  vec2 q = uv;
  if(fShake > 0.) q += fShake * .012 * vec2(sin(T * 23.) + .5 * sin(T * 37.), cos(T * 29.) + .5 * sin(T * 41.));
  float z = (1. + mv.x) * (1. + fShake * .03 + (trT == 3 ? .4 * tr : 0.) + (trT == 10 ? .28 * tr : 0.) + (trT == 7 ? .5 * tr : 0.));
  vec2 bd = vec2(0.); float rad = 0.;
  vec2 d0 = q - .5;
  // زوم وتحريك وميلان المقطع: الميلان يكبّر تلقائي عشان ما تطلع زوايا سودا
  float xa = radians(xf.w), xz = 1. + xf.x / 100.;
  if(xa != 0.){ d0.x *= A; d0 = mat2(cos(xa), sin(xa), -sin(xa), cos(xa)) * d0; d0.x /= A; z *= abs(cos(xa)) + abs(sin(xa)) * max(A, 1. / A); }
  z *= xz;
  if(trT == 6){ float an = tr * 1.4 * trS; d0 = mat2(cos(an), -sin(an), sin(an), cos(an)) * d0; z *= 1. + tr * .6; rad = tr * .05; }
  vec2 p = d0 / z * sc + .5 + mv.yz;
  p += vec2(-xf.y, xf.z) / 100. * (1. - 1. / xz) * .5 * sc;
  if(trT == 5){ p.x += tr * .32 * trS; bd = vec2(tr * .09, 0.); }
  if(trT == 7) rad = tr * .14;
  float gk = max(fGlitch, trT == 8 ? tr : 0.);
  if(gk > 0.){ float k = floor(T * 12.), s = floor(q.y * 22. + k * 7.); p.x += step(1. - .3 * gk, h1(s + k)) * (h1(s * 3.1) - .5) * .14 * gk; }
  if(fVhs > 0.) p.x += (h2(vec2(floor(q.y * 240.), floor(T * 30.))) - .5) * .004 * fVhs + sin(q.y * 26. + T * 3.) * .0016 * fVhs;
  float bl = fBlur * 5. + (trT == 4 ? tr * 16. : 0.);
  vec3 c;
  if(bd.x > 0. || rad > 0.){ c = vec3(0.); for(int i = 0; i < 14; i++){ float f = float(i) / 13. - .5; c += tap(p + bd * f + (p - .5) * rad * f); } c /= 14.; }
  else if(bl > .01){ c = vec3(0.); float w = 0.; for(int i = -3; i <= 3; i++) for(int j = -3; j <= 3; j++){ vec2 d = vec2(float(i), float(j)); float k = exp(-dot(d, d) / 7.); c += tap(p + d * px * bl / 2.) * k; w += k; } c /= w; }
  else c = tap(p);
  float ca = fRgb * .007 + gk * .006 + fVhs * .002;
  if(ca > 0.){ c.r = tap(p + vec2(ca, 0.)).r; c.b = tap(p - vec2(ca, 0.)).b; }
  if(sharp > 0.){ vec3 n = tap(p + vec2(px.x, 0.)) + tap(p - vec2(px.x, 0.)) + tap(p + vec2(0., px.y)) + tap(p - vec2(0., px.y)); c += (c - n * .25) * sharp * 1.6; }
  c = max(c, 0.);
  c *= exp2(exp_ * 1.6);
  c *= vec3(1. + temp * .16 + tint * .05, 1. - tint * .12, 1. - temp * .2 + tint * .05);
  float l = dot(c, vec3(.2126, .7152, .0722));
  c += sh * .32 * (1. - smoothstep(0., .55, l)) * (.25 + l);
  c += hi * .3 * smoothstep(.45, 1., l);
  c = c * (1. + wh * .25 * smoothstep(.6, 1., l));
  c = c + bk * .12 * (1. - smoothstep(0., .3, l));
  c = clamp(c, 0., 2.);
  vec3 s = c * c * (3. - 2. * clamp(c, 0., 1.));
  c = con >= 0. ? mix(c, s, con) : mix(c, vec3(.5) + (c - .5) * .55, -con);
  // عجلات الألوان: Shadows / Midtones / Highlights
  float lw = dot(c, vec3(.2126, .7152, .0722)), ws = 1. - smoothstep(0., .55, lw), wh2 = smoothstep(.45, 1., lw);
  c += wS * ws + wM * clamp(1. - ws - wh2, 0., 1.) + wH * wh2;
  l = dot(c, vec3(.2126, .7152, .0722));
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  c = mix(vec3(l), c, 1. + sat + vib * (1. - (mx - mn)) * 1.1);
  c = mix(c, c * .84 + .11, fade);
  if(hslOn > 0.){ vec3 hv = rgb2hsv(clamp(c, 0., 1.)); float dh = 0., ds = 0., dl = 0.;
    for(int i = 0; i < 8; i++){ float d = abs(hv.x - HC[i]); d = min(d, 1. - d); float w = 1. - smoothstep(HW[i] * .35, HW[i] * 1.6, d); dh += w * hH[i]; ds += w * hS[i]; dl += w * hL[i]; }
    float sw = smoothstep(.02, .2, hv.y); hv.x = fract(hv.x + dh * .07 * sw); hv.y = clamp(hv.y * (1. + ds), 0., 1.); hv.z = clamp(hv.z * (1. + dl * .5 * sw), 0., 1.); c = hsv2rgb(hv); }
  c = clamp(c, 0., 1.);
  if(lutK > 0.) c = mix(c, texture(L, c * (lutN - 1.) / lutN + .5 / lutN).rgb, lutK);
  if(fGlow > 0.){ vec3 g = vec3(0.); for(int i = 0; i < 12; i++){ float a = float(i) * .5236; for(int r = 1; r <= 2; r++) g += max(tap(p + vec2(cos(a), sin(a)) * px * float(r) * 9.) - .55, 0.); } c += g / 24. * fGlow * 2.2; }
  float lk = max(fLeak, trT == 9 ? tr * 1.6 : 0.);
  if(lk > 0.){ vec2 lp = vec2(.08 + .18 * sin(T * .45), .18 + .1 * cos(T * .3)); float d = distance(vec2(q.x, q.y * 1.4), lp); vec3 lc = vec3(1., .42, .12) * smoothstep(.95, 0., d) + vec3(1., .75, .35) * .35 * smoothstep(.5, 0., distance(q, vec2(1.05, .9 + .1 * sin(T * .6)))); c = 1. - (1. - c) * (1. - clamp(lc * lk, 0., 1.)); if(trT == 9) c += vec3(1., .7, .4) * tr * tr * .6; }
  if(fVhs > 0.){ c *= 1. - .1 * fVhs * (.5 + .5 * sin(q.y * 900.)); c = mix(c, vec3(dot(c, vec3(.3, .59, .11))), .18 * fVhs); c += vec3(.03, 0., .05) * fVhs; }
  if(fVig > 0.){ vec2 d = q - .5; d.x *= mix(1., A, .5); c *= 1. - fVig * smoothstep(.25, .85, length(d) * 1.25); }
  if(fGrain > 0.){ float n = h2(q * vec2(997., 571.) + fract(T * 7.31) * 91.) - .5; c += n * .2 * fGrain * (1. - .4 * l); }
  if(trT == 1) c *= 1. - tr; else if(trT == 2) c = mix(c, vec3(1.), tr);
  if(fBars > 0.){ float b = max(0., 1. - A / 2.39) * .5 * fBars; if(A > 2.2) b = .06 * fBars; if(q.y < b || q.y > 1. - b) c = vec3(0.); }
  o = vec4(clamp(c, 0., 1.), 1.);
}`;

export function createEditor(root, opts){
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  root.innerHTML = `
    <div class="ed-top"><button data-a="exit" aria-label="إغلاق">${ic('x')}</button><b class="ed-title"></b><span class="sp"></span><button data-a="save" class="sv">${ic('dl')}<span>تصدير</span></button></div>
    <div class="ed-stage"><div class="ed-under"></div><canvas id="cv"></canvas><div class="ed-empty"><button data-e="add">${ic('plus')}<span>أضف فيديو أو صورة</span></button><button data-e="bg">${ic('bg')}<span>خلفيات جاهزة</span></button></div><span class="ed-hint" hidden></span><div class="ed-dbg" translate="no" hidden></div></div>
    <div class="ed-scrub" dir="ltr"><span class="sc-a">00:00.0</span><div class="sc-tr"><i class="sc-f"></i><b class="sc-k"></b></div><span class="sc-b">00:00.0</span></div>
    <div class="ed-bar" dir="ltr"><div class="eb-l"><button data-a="undo" class="ic" aria-label="تراجع" disabled>${ic('undo')}</button></div><button class="pl" aria-label="تشغيل">${ic('play')}</button><div class="eb-r"><span class="eb-t"><b class="tm">00:00.0</b> / <span class="du">00:00.0</span></span><button data-a="full" class="ic" aria-label="ملء الشاشة">${ic('full')}</button></div></div>
    <div class="ed-tlw"><div class="ed-tl" dir="ltr"><div class="ed-ruler"></div><div class="ed-track"></div><div class="ed-lane" data-lane="v"></div><div class="ed-lane" data-lane="a"></div></div><i class="ed-head"></i></div>
    <div class="ed-panel" hidden></div>
    <div class="ed-tools"></div>
    <input type="file" id="fMedia" accept="video/*,image/*" multiple hidden><input type="file" id="fCar" accept="image/png,image/webp,image/*" hidden><input type="file" id="fPic" accept="image/*" hidden><input type="file" id="fOv" accept="video/*,image/*" multiple hidden><input type="file" id="fCube" accept=".cube,.CUBE" hidden><input type="file" id="fMusic" accept="audio/*,video/*" hidden>`;
  const ruler = $('.ed-ruler'), cv = $('#cv'), ctx = cv.getContext('2d'), stage = $('.ed-stage'), tl = $('.ed-tl'), track = $('.ed-track'), laneV = $('[data-lane="v"]'), laneA = $('[data-lane="a"]'), panel = $('.ed-panel'), tools = $('.ed-tools'), hint = $('.ed-hint'), under = $('.ed-under');

  // ---------- WebGL2 (كانفس مخفي، ونرسمه على الكانفس الظاهر) ----------
  const glc = document.createElement('canvas'); glc.className = 'ed-glc';
  const gl = glc.getContext('webgl2', {preserveDrawingBuffer:true, premultipliedAlpha:false, antialias:false});
  if(!gl){ root.innerHTML = '<p class="ed-nogl">جهازك ما يدعم محرك الفيديو (WebGL2).<br>حدّث النظام وجرب مرة ثانية.</p>'; return null; }
  const mk = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if(!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const prog = gl.createProgram(); gl.attachShader(prog, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['V', 'L', 'lutK', 'lutN', 'T', 'tr', 'trS', 'A', 'trT', 'sc', 'px', 'mv', 'xf', 'exp_', ...ADJ.map(a => a[0]).filter(k => k !== 'exp'), 'fGrain', 'fVig', 'fGlow', 'fLeak', 'fBars', 'fRgb', 'fVhs', 'fGlitch', 'fShake', 'fBlur', 'wS', 'wM', 'wH', 'hslOn', 'hH', 'hS', 'hL'].forEach(k => U[k] = gl.getUniformLocation(prog, k));
  gl.uniform1i(U.V, 0); gl.uniform1i(U.L, 1);
  // خانتين: عشان وقت الانتقال نرسم مقطعين مع بعض بدون ما نعيد تحميل الصورة والـLUT
  const VT = [0, 1].map(() => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x);
  [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); return x; });
  const LTX = [0, 1].map(() => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_3D, x);
  [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_3D, a, b)); return x; });
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const lutOn = ['', ''], lutSize = [2, 2], texSrc = [null, null], texAt = [-1, -1], texC = ['', ''], noTex = () => { texSrc[0] = texSrc[1] = null; }, noLut = () => { lutOn[0] = lutOn[1] = ''; };
  const PX = createPX(gl, aLoc); let LAB; const lab = () => LAB === undefined ? (LAB = createLab()) : LAB;
  let CUBES = []; try{ CUBES = JSON.parse(localStorage.getItem('lq_cubes') || '[]'); }catch(e){}
  const cubeData = {}; CUBES.forEach(c => { try{ cubeData[c.id] = {n:c.n, d:Uint8Array.from(atob(c.b), x => x.charCodeAt(0))}; }catch(e){} });
  // لوتات التحويل من Log (luts/*.bin، 33³) تنجاب أول ما تنطلب، والدمج = التحويل ثم ستايل الألوان
  let CVI = []; const CV = {}, CVL = {}, MX = {};
  fetch('luts/index.json').then(r => r.json()).then(j => { CVI = j; if(cur === 'lut') view('lut'); }).catch(() => {});
  function loadCv(k){ if(CV[k] || CVL[k]) return; CVL[k] = fetch('luts/' + k + '.bin').then(r => r.arrayBuffer()).then(b => { CV[k] = new Uint8Array(b); noLut(); dirtyF = true; if(cur === 'lut') lutThumbs(); }).catch(() => { CVL[k] = null; }); }
  function sample(T, r, g, b){ const n = 33, q = 32 / 255; let fr = r * q, fg = g * q, fb = b * q, ir = Math.min(31, fr | 0), ig = Math.min(31, fg | 0), ib = Math.min(31, fb | 0); fr -= ir; fg -= ig; fb -= ib; const o = [0, 0, 0];
    for(let z = 0; z < 2; z++) for(let y = 0; y < 2; y++) for(let x = 0; x < 2; x++){ const w = (x ? fr : 1 - fr) * (y ? fg : 1 - fg) * (z ? fb : 1 - fb); if(!w) continue; const i = (((ib + z) * n + ig + y) * n + ir + x) * 3; o[0] += T[i] * w; o[1] += T[i + 1] * w; o[2] += T[i + 2] * w; } return o; }
  function mixTable(base, look){ const id = base + ':' + look; if(MX[id]) return MX[id]; const C = CV[base]; if(!C) return null; const L = lookLut(look); if(!L) return C; const u = new Uint8Array(C.length);
    for(let i = 0; i < C.length; i += 3){ const o = sample(L, C[i], C[i + 1], C[i + 2]); u[i] = clamp(Math.round(o[0]), 0, 255); u[i + 1] = clamp(Math.round(o[1]), 0, 255); u[i + 2] = clamp(Math.round(o[2]), 0, 255); } return MX[id] = u; }
  function sampleN(T, n, r, g, b){ const q = (n - 1) / 255, m = n - 2; let fr = r * q, fg = g * q, fb = b * q, ir = Math.min(m, fr | 0), ig = Math.min(m, fg | 0), ib = Math.min(m, fb | 0); fr -= ir; fg -= ig; fb -= ib; const o = [0, 0, 0];
    for(let z = 0; z < 2; z++) for(let y = 0; y < 2; y++) for(let x = 0; x < 2; x++){ const w = (x ? fr : 1 - fr) * (y ? fg : 1 - fg) * (z ? fb : 1 - fb); if(!w) continue; const i = (((ib + z) * n + ig + y) * n + ir + x) * 3; o[0] += T[i] * w; o[1] += T[i + 1] * w; o[2] += T[i + 2] * w; } return o; }
  const stList = key => key === 'none' ? [] : key.startsWith('st:') ? key.slice(3).split('|') : [key];
  function stackTable(key){ if(MX[key]) return MX[key]; const ts = stList(key).map(lutTable); if(ts.some(x => !x)) return null; const n = 33, u = new Uint8Array(n * n * n * 3); let i = 0;
    for(let b = 0; b < n; b++) for(let g = 0; g < n; g++) for(let r = 0; r < n; r++){ let o = [r * 255 / 32, g * 255 / 32, b * 255 / 32]; for(const [m, T] of ts) o = sampleN(T, m, clamp(o[0], 0, 255), clamp(o[1], 0, 255), clamp(o[2], 0, 255)); u[i++] = clamp(Math.round(o[0]), 0, 255); u[i++] = clamp(Math.round(o[1]), 0, 255); u[i++] = clamp(Math.round(o[2]), 0, 255); }
    return MX[key] = [n, u]; }
  // الجدول النهائي لأي مفتاح: [المقاس، البايتات]
  function lutTable(key){ if(key.startsWith('st:')) return stackTable(key); if(key.startsWith('cube:')){ const c = cubeData[key.slice(5)]; return c ? [c.n, c.d] : null; }
    if(key.startsWith('cv:')){ const k = key.slice(3); loadCv(k); return CV[k] ? [33, CV[k]] : null; }
    if(key.startsWith('mx:')){ const [, b, l] = key.split(':'); loadCv(b); const t = CV[b] && mixTable(b, l); return t ? [33, t] : null; }
    if(!LOOKS[key] || !LOOKS[key][2]) return null; const f = lookLut(key), u = new Uint8Array(f.length); for(let i = 0; i < f.length; i++) u[i] = clamp(Math.round(f[i]), 0, 255); return [33, u]; }
  function lutBytes(key){ return lutTable(key); }
  function bindLut(key, sl){ gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_3D, LTX[sl]); if(key === lutOn[sl]) return lutSize[sl] > 2; const b = lutBytes(key); if(!b && /^(cv|mx|st):/.test(key)) return false;
    if(b){ gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGB8, b[0], b[0], b[0], 0, gl.RGB, gl.UNSIGNED_BYTE, b[1]); lutSize[sl] = b[0]; } else { gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGB8, 2, 2, 2, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(24)); lutSize[sl] = 2; }
    lutOn[sl] = key; return !!b; }
  function parseCube(txt){ let n = 0; const v = []; for(const line of txt.split(/\r?\n/)){ const s = line.trim(); if(!s || s[0] === '#') continue; const m = s.match(/^LUT_3D_SIZE\s+(\d+)/i); if(m){ n = +m[1]; continue; } if(/^[A-Z_]/i.test(s)) continue; const p = s.split(/\s+/).map(Number); if(p.length >= 3 && p.every(x => !isNaN(x))) v.push(p[0], p[1], p[2]); }
    if(!n || n > 65 || v.length < n * n * n * 3) return null; const u = new Uint8Array(n * n * n * 3); for(let i = 0; i < u.length; i++) u[i] = clamp(Math.round(v[i] * 255), 0, 255); return {n, d:u}; }

  // ---------- المشروع ----------
  const SRC = {}; let sid = 0;
  const P = {mode:'video', clips:[], items:[], sfx:[], ratio:'orig', fit:'cover', cap:{style:'bold', font:'Tajawal', size:78, color:'#FFFFFF', accent:'#E99320', y:.72}, music:null};
  let sel = null; // {k:'clip', i} | {k:'item', id} | {k:'sfx', id} | {k:'music'}
  let t = 0, playing = false, ci = 0, actx = null, master = null, dirtyF = true, prevT = 0, lastNow = 0;
  const PHOTO_T = 2;
  const newClip = (s, a, b) => ({id:uid(), s, in:a, out:b, sp:1, vol:1, g:zeroG(), cw:zeroW(), hsl:zeroH(), lut:'none', lk:1, fx:zeroF(), xf:zeroX(), tr:'none', mv:SRC[s].kind === 'img' ? 'in' : 'none'});
  const dur = c => (c.out - c.in) / c.sp, total = () => P.mode === 'photo' ? 10 : P.clips.reduce((a, c) => a + dur(c), 0);
  const starts = () => { let a = 0; return P.clips.map(c => { const s = a; a += dur(c); return s; }); };
  function at(time){ const st = starts(); for(let i = 0; i < P.clips.length; i++) if(time < st[i] + dur(P.clips[i]) - 1e-4 || i === P.clips.length - 1) return [i, st[i]]; return [0, 0]; }
  const outRatio = () => { const r = RATIOS.find(x => x[0] === P.ratio)[2]; if(r) return r; const c = P.clips[0], s = c && SRC[c.s]; return s && s.w ? s.w / s.h : 9 / 16; };
  const item = id => P.items.find(x => x.id === id), sfxOf = id => P.sfx.find(x => x.id === id);
  const selClip = () => sel && sel.k === 'clip' ? P.clips[sel.i] : null, selItem = () => sel && sel.k === 'item' ? item(sel.id) : null;

  // ---------- تراجع ----------
  const hist = []; let last = '';
  const snap = () => JSON.stringify({clips:P.clips, items:P.items, sfx:P.sfx, ratio:P.ratio, fit:P.fit, cap:P.cap, mv:P.music && {vol:P.music.vol, at:P.music.at}});
  function commit(){ const s = snap(); if(s === last) return; if(last) hist.push(last); if(hist.length > 80) hist.shift(); last = s; $('[data-a="undo"]').disabled = !hist.length; saveSoon(); }
  function undo(){ if(!hist.length) return; pause(); last = hist.pop(); const o = JSON.parse(last); Object.assign(P, {clips:o.clips, items:o.items, sfx:o.sfx, ratio:o.ratio, fit:o.fit, cap:o.cap}); if(P.music && o.mv) Object.assign(P.music, o.mv);
    const keep = sel && sel.k === 'item' && P.items.some(x => x.id === sel.id); if(!keep) sel = null; $('[data-a="undo"]').disabled = !hist.length; saveSoon(); t = Math.min(t, total()); layout(); renderTL(); seek(t); tool(); if(!panel.hidden && cur) view(!keep && ['edit', 'time', 'carp', 'capedit', 'capst', 'svol', 'mvol'].includes(cur) ? '' : cur); }
  let cT = 0; const cTm = () => { clearTimeout(cT); cT = setTimeout(commit, 400); };

  // ---------- استيراد ----------
  const isImg = f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|gif|avif)$/i.test(f.name);
  const isVid = f => /^video\//.test(f.type) || /\.(mp4|mov|m4v|webm)$/i.test(f.name);
  function loadSrc(file, fid, mid){ return new Promise(res => { const id = fid || 's' + (++sid), url = URL.createObjectURL(file); const keep = so => { if(!so) return so; if(mid) so.mid = mid; else so.midP = ST.putMedia(file).then(m => { so.mid = m; return m; }).catch(e => { lqErr('save media', e); return null; }); return so; };
    if(isImg(file)){ const im = new Image(); im.onload = () => { SRC[id] = {id, kind:'img', url, el:im, dur:30, w:im.naturalWidth, h:im.naturalHeight, th:[], name:file.name}; thumbImg(SRC[id]); res(keep(SRC[id])); }; im.onerror = () => { URL.revokeObjectURL(url); res(null); }; im.src = url; return; }
    const v = document.createElement('video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.muted = true; v.defaultMuted = true; if(!IOS) v.crossOrigin = 'anonymous'; v.src = url; v.className = 'ed-src'; under.append(v);
    const done = ok => { if(!ok){ v.remove(); URL.revokeObjectURL(url); return res(null); } keep(SRC[id] = {id, kind:'vid', url, el:v, dur:v.duration, w:v.videoWidth, h:v.videoHeight, th:[], name:file.name, nf:true}); const so = SRC[id]; v.addEventListener('seeked', () => { so.nf = true; dirtyF = true; }); v.addEventListener('loadeddata', () => { so.nf = true; dirtyF = true; }); vaDecode(so, file); warm(so); res(SRC[id]); };
    v.onloadedmetadata = () => { if(!isFinite(v.duration) || !v.videoWidth) return done(false); done(true); }; v.onerror = () => done(false); setTimeout(() => !SRC[id] && done(false), 20000); }); }
  function thumbImg(s){ const h = 112, w = Math.round(h * clamp(s.w / s.h, .5, 2)), c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(s.el, 0, 0, w, h); s.th = [{t:0, c}]; }
  // الصور المصغرة للتايملاين: تنسوى بالخلفية وحدة وحدة بعد ما يرتاح التطبيق، وتوقف وقت التشغيل والتصدير عشان ما يعلق
  const thQ = []; let thBusy = false;
  const idle = ms => new Promise(r => setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(r, {timeout:1500}) : r()), ms));
  function thumbs(s){ if(s.kind === 'img') return; thQ.push(s); if(!thBusy) thRun(); }
  async function thRun(){ thBusy = true; await idle(900);
    while(thQ.length){ const s = thQ.shift(); if(SRC[s.id] === s) await thMake(s); }
    thBusy = false; }
  async function thMake(s){ const n = clamp(Math.ceil(s.dur / 4), 1, 12), v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'metadata'; v.src = s.url; v.className = 'ed-src'; document.body.append(v);
    await new Promise(r => { v.onloadeddata = r; v.onerror = r; setTimeout(r, 6000); }); try{ await v.play(); v.pause(); }catch(e){} const h = 112, w = Math.round(h * clamp(s.w / s.h, .5, 2));
    for(let i = 0; i < n; i++){ while(playing || exporting) await new Promise(r => setTimeout(r, 400));
      const tt = Math.min(s.dur - .05, (i + .5) * s.dur / n); await new Promise(r => { const f = () => { v.removeEventListener('seeked', f); r(); }; v.addEventListener('seeked', f); if(v.fastSeek) v.fastSeek(tt); else v.currentTime = tt; setTimeout(r, 1200); });
      const c = document.createElement('canvas'); c.width = w; c.height = h; try{ c.getContext('2d').drawImage(v, 0, 0, w, h); }catch(e){} s.th.push({t:tt, c}); s.th.sort((a, b) => a.t - b.t);
      if(i === 0 || i === n - 1) renderTL(); await idle(30); }
    v.removeAttribute('src'); v.load(); v.remove(); }
  async function addFiles(files, replace){ let list = [...files].filter(f => P.mode === 'photo' ? isImg(f) : isImg(f) || isVid(f)); if(!list.length){ say('اختار ' + (P.mode === 'photo' ? 'صورة' : 'فيديو أو صورة')); return; }
    say('لحظة… أجهز الملفات'); pause();
    if(P.mode === 'photo'){ list = list.slice(0, 1); if(P.clips.length){ const old = P.clips[0]; const s = await loadSrc(list[0]); if(!s) return say('ما قدرت أفتح الصورة'); const n = newClip(s.id, 0, 10); Object.assign(n, {g:old.g, fx:old.fx, lut:old.lut, lk:old.lk, mv:'none'}); P.clips = [n]; commit(); layout(); seek(PHOTO_T); return say(''); } }
    const first = !P.clips.length; let pos = first || addEnd ? P.clips.length : at(t)[0] + 1; addEnd = false; const added = [];
    for(const f of list){ const s = await loadSrc(f); if(!s){ say('ما قدرت أفتح ' + f.name); continue; } const c = newClip(s.id, 0, s.kind === 'img' ? (P.mode === 'photo' ? 10 : imgDur) : s.dur); if(P.mode === 'photo' || imgDur !== 3) c.mv = 'none'; P.clips.splice(pos++, 0, c); added.push(c); thumbs(s); }
    if(!P.clips.length){ say('ما قدرت أفتح الملف'); return false; }
    commit(); layout(); renderTL(); seek(first ? (P.mode === 'photo' ? PHOTO_T : 0) : starts()[P.clips.indexOf(added[0])] ?? t); tool(); say(''); return added; }
  let addEnd = false, imgDur = 3;
  $('#fMedia').onchange = e => { const f = e.target.files; if(f && f.length) addFiles(f); e.target.value = ''; };
  $('#fCube').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if(!f) return; const c = parseCube(await f.text()); if(!c){ say('ملف LUT مو صالح (لازم .cube ثلاثي الأبعاد)'); return; }
    const id = 'c' + Date.now().toString(36), name = f.name.replace(/\.cube$/i, '').slice(0, 24); cubeData[id] = c; let b = ''; for(let i = 0; i < c.d.length; i += 8192) b += String.fromCharCode.apply(null, c.d.subarray(i, i + 8192));
    CUBES.push({id, name, n:c.n, b:btoa(b)}); try{ localStorage.setItem('lq_cubes', JSON.stringify(CUBES)); }catch(er){ say('انضاف، بس ما انحفظ للمرة الجاية (المساحة)'); }
    setVal(c2 => { c2.lut = 'cube:' + id; c2.lk = 1; }); view('lut'); };
  $('#fMusic').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if(!f) return; audio(); say('لحظة… أجهز الموسيقى');
    try{ const b = await actx.decodeAudioData(await f.arrayBuffer()); P.music = {name:f.name.replace(/\.[^.]+$/, ''), buf:b, vol:.6, at:0}; P.music.midP = ST.putMedia(f).then(m => { if(P.music) P.music.mid = m; return m; }).catch(er => { lqErr('save music', er); return null; }); sel = {k:'music'}; commit(); renderTL(); tool(); view('mvol'); say(''); }
    catch(er){ say('ما قدرت أقرا ملف الصوت'); } };

  // ---------- الصوت ----------
  const SB = {};
  const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); let hookAll = false;
  function audio(){ if(actx) return; try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){} try{ actx = new (window.AudioContext || window.webkitAudioContext)(); master = actx.createGain(); master.connect(actx.destination); Object.values(SRC).forEach(hookAudio); }catch(e){ actx = null; } }
  // بالآيفون: عنصر الفيديو اللي انربط بالـWebAudio (وقت التصدير) نبدله بعنصر جديد عشان المعاينة ترجع تشتغل
  function renewEl(s){ if(s.kind !== 'vid' || !s.node) return; const o = s.el, v = document.createElement('video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = s.url; v.className = o.className;
    v.addEventListener('seeked', () => { s.nf = true; dirtyF = true; }); v.addEventListener('loadeddata', () => { s.nf = true; dirtyF = true; }); o.replaceWith(v); if(shown === o) shown = v; noTex(); s.el = v; s.node = null; s.ok = 0; try{ o.pause(); o.removeAttribute('src'); o.load(); }catch(e){} }
  // صوت الفيديو: ننفكه مرة وحدة لـAudioBuffer ونشغله مع الصورة (العلو يشتغل والتصدير ياخذه)
  function warm(so){ const v = so.el; v.muted = true; let p; try{ p = v.play(); }catch(e){} const back = () => { so.ok = 1; if(!(playing && P.clips[ci] && P.clips[ci].s === so.id)){ v.pause(); so.nf = true; dirtyF = true; if(P.clips[ci] && P.clips[ci].s === so.id) seek(t); } }; if(p && p.then) p.then(() => setTimeout(back, 60), () => {}); else back(); }
  // أول لمسة بالمحرر: نشغّل أي فيديو ما اشتغل للحين (لو الآيفون رفض التشغيل التلقائي)
  root.addEventListener('pointerdown', () => Object.values(SRC).forEach(so => so.kind === 'vid' && !so.ok && warm(so)), {passive:true});
  // صوت الفيديو: أول شي نطلع الصوت بروحه من الملف (خفيف، الآيفون يقدر عليه حتى لو الفيديو كبير)، وإذا ما زبط نفك الملف كامل
  const decodeAB = ab => new Promise((ok, no) => { const p = actx.decodeAudioData(ab, ok, no); if(p && p.catch) p.catch(no); });
  async function vaDecode(so, file){ audio(); if(!actx){ so.buf = null; return; } so.adec = 1;
    try{ const {aacFromFile} = await import('./aac.js?v=59'); const ab = await aacFromFile(file); if(ab && ab.byteLength > 64){ so.buf = await decodeAB(ab); so.adec = 2; dirtyF = true; return; } }catch(e){ lqErr('aac', e); }
    try{ if(file.size > (IOS ? 150e6 : 700e6)) throw new Error('too big ' + Math.round(file.size / 1e6) + 'MB'); so.buf = await decodeAB(await file.arrayBuffer()); so.adec = 2; }catch(e){ so.buf = null; so.adec = 3; lqErr('decode', e); } dirtyF = true; }
  let va = null;
  function vaStop(){ if(va){ try{ va.s.stop(); }catch(e){} va = null; } }
  function vaStart(){ vaStop(); if(!playing || !actx || !P.clips.length) return; if(actx.state !== 'running') actx.resume().catch(() => {}); const c = P.clips[ci], so = SRC[c.s]; if(!so || !so.buf) return; const st = starts()[ci], off = c.in + Math.max(0, t - st) * c.sp; if(off >= Math.min(c.out, so.buf.duration)) return;
    const src = actx.createBufferSource(), g = actx.createGain(); src.buffer = so.buf; src.playbackRate.value = c.sp; g.gain.value = c.vol; src.connect(g); g.connect(master); src.start(0, off, Math.max(.01, Math.min(c.out, so.buf.duration) - off)); va = {s:src, g, i:ci}; }
  function hookAudio(s){ return; if(!actx || s.node || s.kind !== 'vid' || (IOS && !hookAll)) return; try{ s.node = actx.createGain(); actx.createMediaElementSource(s.el).connect(s.node); s.node.connect(master); }catch(e){} }
  async function sfxBuf(name){ if(SB[name]) return SB[name]; audio(); if(!actx) return null; SB[name] = fetch('sfx/' + name + '.m4a').then(r => r.arrayBuffer()).then(a => actx.decodeAudioData(a)).catch(() => null); return SB[name]; }
  async function blip(name, vol, when){ const b = await sfxBuf(name); if(!b || !actx) return; const s = actx.createBufferSource(), g = actx.createGain(); s.buffer = b; g.gain.value = vol * (SG[name] || 1); s.connect(g); g.connect(master); s.start(when || 0); return s; }
  // معاينة صوت من المكتبة: ضغطة تشغّل، والضغطة الثانية توقفه على طول
  let prevSrc = null;
  function stopPrev(){ if(prevSrc){ try{ prevSrc.stop(); }catch(e){} prevSrc = null; } }
  async function preview(name){ stopPrev(); const s = await blip(name, .8); if(s){ prevSrc = s; s.onended = () => { if(prevSrc === s) prevSrc = null; }; } }
  // كل المؤثرات اللي لازم تشتغل: اللي حطها المستخدم + صوت الموشن + صوت الانتقالات
  function cues(){ const out = P.sfx.map(x => ({t:Math.max(0, x.at - (SY[x.name] || 0)), n:x.name, v:x.vol}));
    P.items.forEach(g => { if(g.kind === 'cap' || g.mute) return; const n = g.sfx; if(n && SY[n] !== undefined) out.push({t:Math.max(0, g.at - (SY[n] || 0)), n, v:g.sfxVol ?? .6}); });
        return out; }
  let music = null;
  function musicStart(){ musicStop(); const m = P.music; if(!m || !actx) return; const off = t - m.at; if(off >= m.buf.duration) return;
    const s = actx.createBufferSource(), g = actx.createGain(); s.buffer = m.buf; s.connect(g); g.connect(master); const now = actx.currentTime, T0 = total();
    g.gain.setValueAtTime(m.vol, now); const fadeAt = T0 - 1.5 - t; if(fadeAt > 0){ g.gain.setValueAtTime(m.vol, now + fadeAt); g.gain.linearRampToValueAtTime(0, now + fadeAt + 1.5); }
    if(off >= 0) s.start(now, off); else s.start(now - off, 0); music = {s, g}; }
  function musicStop(){ if(music){ try{ music.s.stop(); }catch(e){} music = null; } }

  // ---------- التشغيل ----------
  function seek(time){ t = clamp(time, 0, Math.max(0, total() - .001)); prevT = t; if(!P.clips.length) return; const [i, st] = at(t), c = P.clips[i], s = SRC[c.s]; ci = i;
    if(s.kind === 'vid'){ const lt = c.in + (t - st) * c.sp; if(Math.abs(s.el.currentTime - lt) > .03) s.el.currentTime = lt; }
    dirtyF = true; if(playing){ musicStart(); vaStart(); ovStop(); } ovSync(); syncUI(); }
  function startClip(i, lt){ const c = P.clips[i], s = SRC[c.s]; ci = i; if(playing) setTimeout(vaStart, 0); Object.values(SRC).forEach(o => { if(o !== s && o.kind === 'vid' && !o.el.paused && !o.ov && !(isX(c) && P.clips[i - 1] && P.clips[i - 1].s === o.id)) o.el.pause(); });
    if(s.kind !== 'vid') return; s.el.playbackRate = c.sp; s.el.muted = true; if(Math.abs(s.el.currentTime - lt) > .05) s.el.currentTime = lt; const p = s.el.play(); if(p) p.catch(() => {}); }
  function play(){ if(!P.clips.length || P.mode === 'photo') return; Object.values(SRC).forEach(o => { o.vt0 = -1; o.vtAt = performance.now(); }); audio(); Object.values(SRC).forEach(hookAudio); if(actx && actx.state !== 'running') actx.resume().catch(() => {});
    prime(); if(t >= total() - .05) t = 0; playing = true; lastNow = performance.now(); prevT = t - .12; /* الأصوات اللي تبدأ قبل اللحظة بشوي ما تفوت */ const [i, st] = at(t), c = P.clips[i]; startClip(i, c.in + (t - st) * c.sp); musicStart(); syncUI(); }
  // الآيفون ما يشغّل فيديو بصوت إلا من ضغطة: أول ضغطة تشغيل نفتح فيها كل المقاطع بصوت مكتوم وبعدين نوقفها
  function prime(){ Object.values(SRC).forEach(s => { if(s.ok || s.kind !== 'vid') return; s.ok = 1; s.el.muted = true;
      const p = s.el.play(), back = () => { if(!(playing && P.clips[ci] && P.clips[ci].s === s.id)) s.el.pause(); }; if(p) p.then(back, back); else back(); }); }
  function pause(){ playing = false; Object.values(SRC).forEach(o => { if(o.kind === 'vid'){ o.el.pause(); if(o.gh) o.gh.el.pause(); } }); musicStop(); vaStop(); ovStop(); dirtyF = true; syncUI(); }
  let onEnd = null;
  // برا وقت الانتقال: أي فيديو ثاني يوقف
  function xIdle(){ const cs = P.clips[ci].s; Object.values(SRC).forEach(o => { if(o.kind !== 'vid') return; if(o.id !== cs && !o.el.paused && !o.ov) o.el.pause(); if(o.gh && !o.gh.el.paused) o.gh.el.pause(); }); }
  // الفيديو اللي فوق المونتاج (صورة داخل صورة): يمشي مع الخط، وصوته ينسمع حسب العلو
  const ovOf = () => P.items.filter(g => g.type === 'px_media' && SRC[g.p.src] && SRC[g.p.src].kind === 'vid'); const OV = {};
  G.MEDIA = id => { const s = SRC[id]; return s ? {el:s.el, w:s.w, h:s.h} : null; };
  function ovStop(){ for(const k in OV){ try{ OV[k].s.stop(); }catch(e){} delete OV[k]; } Object.values(SRC).forEach(s => { if(s.ov && s.kind === 'vid') s.el.pause(); }); }
  function ovSync(){ for(const g of ovOf()){ const s = SRC[g.p.src], v = s.el, on = t >= g.at && t < g.at + g.dur, lt = clamp((g.in || 0) + t - g.at, 0, Math.max(0, s.dur - .05)), end = (g.in || 0) + t - g.at >= s.dur - .05;
      if(on && playing && !end){ if(v.paused){ v.muted = true; if(Math.abs(v.currentTime - lt) > .08) v.currentTime = lt; const p = v.play(); if(p) p.catch(() => {}); } else if(Math.abs(v.currentTime - lt) > .35 && !v.seeking) v.currentTime = lt; }
      else { if(!v.paused) v.pause(); if(on && !playing && Math.abs(v.currentTime - lt) > .05 && !v.seeking) v.currentTime = lt; }
      if(on && playing && !end && s.buf && actx && (g.vol ?? 1) > 0 && !g.mute && !OV[g.id]){ const a = actx.createBufferSource(), n = actx.createGain(); a.buffer = s.buf; n.gain.value = g.vol ?? 1; a.connect(n); n.connect(master); a.start(0, lt, Math.max(.01, g.at + g.dur - t)); OV[g.id] = {s:a, g:n}; } else if(OV[g.id] && (!on || !playing)){ try{ OV[g.id].s.stop(); }catch(e){} delete OV[g.id]; } } }
  function step(now){ const dt = Math.min(.1, (now - lastNow) / 1000); lastNow = now; if(!playing || !P.clips.length) return;
    const st = starts(), c = P.clips[ci], s = SRC[c.s], e0 = st[ci] + dur(c);
    if(s.kind === 'img') t += dt; else { const v = s.el, vt = v.currentTime;
      if(vt !== s.vt0 || v.ended){ s.vt0 = vt; s.vtAt = now; t = (vt >= c.out - .04 || v.ended) ? e0 : st[ci] + Math.max(0, vt - c.in) / c.sp; }
      else if(now - (s.vtAt || now) > 300) t += dt; } // وقت الفيديو علق: الخط يكمل بساعة الجهاز
    if(t >= e0 - 1e-3){ if(ci + 1 < P.clips.length){ t = e0; startClip(ci + 1, P.clips[ci + 1].in); } else { t = total(); pause(); if(onEnd) onEnd(); return; } }
    const nx = P.clips[ci + 1]; if(nx && SRC[nx.s].kind === 'vid' && nx.s !== c.s){ const nv = SRC[nx.s].el; if(nv.paused && Math.abs(nv.currentTime - nx.in) > .1 && e0 - t < 1.2) nv.currentTime = nx.in; }
    ovSync(); if(!trX()) xIdle(); else if(!isX(P.clips[ci]) && !isX(P.clips[ci + 1])) xIdle();
    if(actx) for(const q of cues()) if(q.t > prevT && q.t <= t) blip(q.n, q.v);
    prevT = t; }

  // ---------- الرسم ----------
  function trAmt(){ const st = starts(), D = .5; let a = 0, ty = 0, sg = 1; const i = ci, c = P.clips[i], s0 = st[i], e0 = s0 + dur(c);
    if(TRI[c.tr] && i > 0 && t - s0 < D / 2){ a = 1 - (t - s0) / (D / 2); ty = TRI[c.tr]; sg = -1; }
    const n = P.clips[i + 1]; if(n && TRI[n.tr] && e0 - t < D / 2){ a = 1 - (e0 - t) / (D / 2); ty = TRI[n.tr]; sg = 1; }
    return [clamp(a, 0, 1), ty, sg]; }
  // الانتقالات اللي تحتاج المقطعين مع بعض: gl:اسم (المكتبة) أو px (بكسل). td = المدة، tp = الإعدادات
  const isX = c => c && /^(gl:|px)/.test(c.tr), tdOf = (a, b) => Math.min(b.td || .8, dur(a) * 1.9, dur(b) * 1.9);
  function trX(){ if(P.mode === 'photo') return null; const st = starts(), i = ci, c = P.clips[i], n = P.clips[i + 1], p = P.clips[i - 1]; if(!c) return null;
    if(p && isX(c)){ const D = tdOf(p, c); if(t - st[i] < D / 2) return {a:i - 1, b:i, k:.5 + (t - st[i]) / D, D, c}; }
    if(n && isX(n)){ const D = tdOf(c, n), e0 = st[i] + dur(c); if(e0 - t < D / 2) return {a:i, b:i + 1, k:.5 - (e0 - t) / D, D, c:n}; } return null; }
  // المقطع الثاني من نفس الملف؟ نستخدم نسخة ثانية من الفيديو (ghost) عشان كل واحد له لحظته
  function ghost(so){ if(so.gh) return so.gh; const v = document.createElement('video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.muted = v.defaultMuted = true; v.src = so.url; v.className = 'ed-src'; under.append(v); const f = () => { so.gh.nf = true; dirtyF = true; }; so.gh = {el:v, nf:true, lt:-1}; v.addEventListener('seeked', f); v.addEventListener('loadeddata', f); return so.gh; }
  function other(X){ const oi = X.a === ci ? X.b : X.a, o = P.clips[oi], so = SRC[o.s]; if(so.kind !== 'vid') return {oi, el:so.el, st:so, vid:false}; const same = o.s === P.clips[ci].s, g = same ? ghost(so) : so; return {oi, el:g.el, st:g, vid:true, o, so}; }
  // يجهّز لحظة المقطع الثاني: يكمل بعد القص إذا باقي منه تصوير، وإلا يوقف على آخر صورة
  function xSync(X){ const q = other(X); if(!q.vid) return q; const h = X.D / 2 * q.o.sp, st = starts(), after = q.oi === X.a, want = after ? q.o.out + (t - st[X.b]) * q.o.sp : q.o.in - (st[X.b] - t) * q.o.sp;
    const can = after ? q.o.out + h < q.so.dur : q.o.in - h >= 0, w = clamp(can ? want : after ? q.o.out - .04 : q.o.in, 0, Math.max(0, q.so.dur - .04)), v = q.el;
    if(playing && can){ if(v.paused && Math.abs(v.currentTime - w) < .5){ v.playbackRate = q.o.sp; v.muted = true; const p = v.play(); if(p) p.catch(() => {}); } if(Math.abs(v.currentTime - w) > .3 && !v.seeking) v.currentTime = w; }
    else { if(!v.paused) v.pause(); if(Math.abs(v.currentTime - w) > (playing ? .2 : .05) && !v.seeking) v.currentTime = w; } return q; }
  const pxAct = (o, lt, d) => { if(o.pi && lt < Math.min(o.pi.d, d * .9)) return {p:o.pi, k:clamp(lt / Math.min(o.pi.d, d * .9), 0, 1), out:false}; if(o.po){ const D = Math.min(o.po.d, d * .9); if(lt > d - D) return {p:o.po, k:clamp((lt - d + D) / D, 0, 1), out:true}; } return null; };
  function clipPx(){ if(P.mode === 'photo') return null; const c = P.clips[ci]; return c && (c.pi || c.po) ? pxAct(c, t - starts()[ci], dur(c)) : null; }
  function moveOf(c, u){ const e = u * u * (3 - 2 * u); switch(c.mv){ case 'in': return [.16 * e, 0, 0]; case 'out': return [.16 * (1 - e), 0, 0]; case 'left': return [.12, .05 - .1 * e, 0]; case 'right': return [.12, -.05 + .1 * e, 0];
    case 'up': return [.12, 0, .05 - .1 * e]; case 'down': return [.12, 0, -.05 + .1 * e]; default: return [0, 0, 0]; } }
  function drawGL(){ const X = trX(), W = glc.width, H = glc.height;
    if(X){ const q = xSync(X), F = [PX.fbo('A', W, H), PX.fbo('B', W, H)]; [X.a, X.b].forEach((i, n) => { PX.fbo(n ? 'B' : 'A', W, H); drawClip(i, i === ci ? null : q, 1); });
      const c = X.c, ok = c.tr === 'px' ? (PX.run(F[0].t, F[1].t, X.k, c.tp, {W, H, T:t, flip:1}), 1) : PX.gt(c.tr.slice(3), F[0].t, F[1].t, X.k, W, H, c.tp); if(!ok){ gl.bindFramebuffer(gl.FRAMEBUFFER, null); drawClip(ci); if(!GT.list.length) loadGT().then(() => dirtyF = true).catch(() => {}); } return; }
    const q = clipPx(); if(q){ const F = PX.fbo('A', W, H); drawClip(ci); const bg = PX.solid(q.p.bg || '#000000'); q.out ? PX.run(F.t, bg, q.k, q.p, {W, H, T:t, flip:1, out:1}) : PX.run(bg, F.t, q.k, q.p, {W, H, T:t, flip:1}); return; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); drawClip(ci); }
  // يرسم مقطع واحد بكل تعديلاته. g2: مصدر ثاني للصورة (وقت الانتقال)
  function drawClip(ix, g2, inX){ const c = P.clips[ix], s = SRC[c.s], sl = ix & 1, S0 = g2 ? g2.st : s, el = S0.el; gl.disable(gl.BLEND); gl.useProgram(prog); gl.viewport(0, 0, glc.width, glc.height);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, VT[sl]);
    if(s.kind === 'vid'){ if(inX && el.seeking && texC[sl] === c.id){} else if(el.readyState >= 2 && (S0.nf || el.currentTime !== texAt[sl] || texSrc[sl] !== el || exporting)){ try{ gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el); S0.nf = false; texAt[sl] = el.currentTime; texSrc[sl] = el; texC[sl] = c.id; }catch(e){} } }
    else if(texSrc[sl] !== el){ try{ gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el); texSrc[sl] = el; }catch(e){} }
    const R = glc.width / glc.height, vw = s.kind === 'vid' ? el.videoWidth || s.w : s.w, vh = s.kind === 'vid' ? el.videoHeight || s.h : s.h, va = vw / vh; let sx = 1, sy = 1; const cover = P.fit === 'cover';
    if(va > R){ if(cover) sx = R / va; else sy = va / R; } else { if(cover) sy = va / R; else sx = R / va; }
    gl.uniform2f(U.sc, sx, sy); gl.uniform2f(U.px, 1 / vw, 1 / vh); gl.uniform1f(U.A, R); gl.uniform1f(U.T, P.mode === 'photo' ? 0 : t + 1.7);
    const st = starts()[ix], u = clamp((t - st) / Math.max(.01, dur(c)), 0, 1), m = P.mode === 'photo' ? [0, 0, 0] : moveOf(c, u); gl.uniform3f(U.mv, m[0], m[1], m[2]); const X = xfOf(c); gl.uniform4f(U.xf, X.z, X.x, X.y, X.r);
    const g = c.g; gl.uniform1f(U.exp_, g.exp / 100); ADJ.forEach(([k]) => { if(k !== 'exp') gl.uniform1f(U[k], g[k] / 100); });
    const W = c.cw || zeroW(); gl.uniform3fv(U.wS, wheelRGB(W.s)); gl.uniform3fv(U.wM, wheelRGB(W.m)); gl.uniform3fv(U.wH, wheelRGB(W.h));
    const HV = c.hsl || zeroH(); gl.uniform1f(U.hslOn, HV.some(v => v) ? 1 : 0); gl.uniform1fv(U.hH, HV.slice(0, 8).map(v => v / 100)); gl.uniform1fv(U.hS, HV.slice(8, 16).map(v => v / 100)); gl.uniform1fv(U.hL, HV.slice(16, 24).map(v => v / 100));
    const f = c.fx; gl.uniform1f(U.fGrain, f.grain / 100); gl.uniform1f(U.fVig, f.vig / 100); gl.uniform1f(U.fGlow, f.glow / 100); gl.uniform1f(U.fLeak, f.leak / 100); gl.uniform1f(U.fBars, f.bars / 100);
    gl.uniform1f(U.fRgb, f.rgb / 100); gl.uniform1f(U.fVhs, f.vhs / 100); gl.uniform1f(U.fGlitch, f.glitch / 100); gl.uniform1f(U.fShake, f.shake / 100); gl.uniform1f(U.fBlur, f.blur / 100);
    const on = bindLut(c.lut, sl) && c.lut !== 'none'; gl.uniform1f(U.lutK, on ? c.lk : 0); gl.uniform1f(U.lutN, lutSize[sl]);
    const [a, ty, sg] = P.mode === 'photo' || g2 || trX() ? [0, 0, 1] : trAmt(); gl.uniform1f(U.tr, a); gl.uniform1i(U.trT, ty); gl.uniform1f(U.trS, sg); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  // مقياس الموشن والكابشن: مصممة على 1080 عرض
  const unit = (W, H) => Math.min(W / 1080, H / 1080 * .9);
  function drawOver(c2, W, H, time){ const Uu = unit(W, H); G.EDIT = sel && sel.k === 'item' && !exporting ? sel.id : null; G.DOTS = null;
    for(const g of P.items){ const lt = time - g.at; if(lt < 0 || lt > g.dur) continue;
      if(g.kind === 'cap'){ drawCap(c2, g, lt, W, H, Uu); continue; }
      const d = G.TYPES[g.type]; if(!d) continue; const q = P.mode === 'photo' ? null : pxAct(g, lt, g.dur); if(!q || !pxItem(c2, g, q, W, H, time, Uu)) drawG(c2, g.pi || g.po ? {...g, animIn:g.pi ? 'none' : g.animIn, animOut:g.po ? 'none' : g.animOut} : g, W, H, time, Uu);
      if(sel && sel.k === 'item' && sel.id === g.id && !exporting && !d.full){ c2.save(); c2.strokeStyle = 'rgba(233,147,32,.95)'; c2.setLineDash([6, 5]); c2.lineWidth = Math.max(2, W / 360); const b = itemBox(g); if(b){ const q = W * .012; c2.strokeRect(b[0] * W - q, b[1] * H - q, (b[2] - b[0]) * W + q * 2, (b[3] - b[1]) * H + q * 2); } c2.restore(); } } }
  // عنصر فوق الفيديو وهو يدخل أو يطلع بكسل: نرسمه بروحه، ومحرك البكسل يركّبه على شكله (نص، شعار، صورة)
  const itC = document.createElement('canvas'), itX = itC.getContext('2d'), bxC = new Map();
  function pxItem(c2, g, q, W, H, time, Uu){ const L = lab(); if(!L) return false; const m = {...g, animIn:'none', animOut:'none'}, k = Math.min(1, 1600 / Math.max(W, H)), w = Math.round(W * k), h = Math.round(H * k); if(itC.width !== w || itC.height !== h){ itC.width = w; itC.height = h; } else itX.clearRect(0, 0, w, h);
    const key = [g.id, g.x, g.y, g.scale, g.rot, w, h, G.TYPES[g.type].full ? 1 : JSON.stringify(g.p)].join('|'); let b = bxC.get(g.id); if(!b || b.k !== key){ b = {k:key, b:(G.TYPES[g.type].full ? null : itemBox(m, g.at + g.dur * .5)) || [0, 0, 1, 1]}; if(bxC.size > 40) bxC.clear(); bxC.set(g.id, b); }
    const ed = G.EDIT; G.EDIT = null; drawG(itX, m, w, h, time, unit(w, h)); G.EDIT = ed; const B = b.b, r = L.item(itC, q.k, q.p, {W:w, H:h, T:time, out:q.out, box:[B[0], B[1], B[2] - B[0], B[3] - B[1]]}); c2.drawImage(r, 0, 0, W, H); return true; }
  function drawG(c2, g, W, H, time, Uu){ const d = G.TYPES[g.type]; if(!d) return; const gg = Object.assign({}, g, {os:g.at, oe:g.at + g.dur});
    try{ if(d.full){ c2.save(); c2.scale(W / 1080, H / 1920); G.draw(c2, time, gg, 1, 'Tajawal'); c2.restore(); }
      else { gg.x = g.x * W / (1080 * Uu); gg.y = g.y * H / (1920 * Uu); G.draw(c2, time, gg, Uu, 'Tajawal'); } }catch(e){ console.warn('gfx', g.type, e); } }
  // المقطع اللي ما عليه أي تعديل يطلع بمشغّل الجهاز نفسه: أسرع بوايد ويحافظ على ألوان الفيديو الأصلية (HDR)
  function plain(c){ const s = SRC[c.s]; if(P.mode === 'photo' || s.kind !== 'vid' || c.lut !== 'none' || c.mv !== 'none') return false; const X = xfOf(c); if(X.z || X.x || X.y || X.r) return false;
    for(const k in c.g) if(c.g[k]) return false; if(c.cw && Object.values(c.cw).some(p => p[0] || p[1])) return false; if(c.hsl && c.hsl.some(v => v)) return false; for(const k in c.fx) if(c.fx[k]) return false; return !trAmt()[0] && !trX() && !clipPx(); }
  let shown = null;
  function show(el){ if(shown === el) return; if(shown) shown.classList.remove('live'); shown = el; if(el){ el.classList.add('live'); if(el === glc && !glc.parentNode) under.append(glc); } }
  function render(){ if(!P.clips.length) return; const W = cv.width, H = cv.height, tt = P.mode === 'photo' ? PHOTO_T : t;
    if(exporting){ show(null); drawGL(); ctx.clearRect(0, 0, W, H); ctx.drawImage(glc, 0, 0, W, H); drawOver(ctx, W, H, tt); return; }
    const c = P.clips[ci]; if(c && plain(c)){ const el = SRC[c.s].el; el.style.objectFit = P.fit === 'cover' ? 'cover' : 'contain'; show(el); } else { drawGL(); show(glc); }
    ctx.clearRect(0, 0, W, H); drawOver(ctx, W, H, tt); }
  const anim = () => { const c = P.clips[ci]; if(P.mode === 'photo') return false; return (c && (c.fx.grain || c.fx.leak || c.fx.vhs || c.fx.glitch || c.fx.shake)) || P.items.some(g => t >= g.at && t <= g.at + g.dur); };
  // تشخيص: اضغط على الوقت ٥ مرات يطلع سطر فيه حالة الفيديو والأخطاء (للآيفون)
  let dbgOn = localStorage.getItem('lq-debug') === '1', dbgN = 0, dbgT = 0, dbgLast = 0; let dbgFr = 0, dbgF0 = 0, dbgF = 0; const ERR = window.__lqErrs = [];
  function lqErr(w, e){ const m = w + ': ' + (e && e.message || e); if(!ERR.includes(m)){ ERR.push(m); console.warn(m, e); } }
  addEventListener('error', e => lqErr('js', e.error || e.message)); addEventListener('unhandledrejection', e => lqErr('promise', e.reason));
  function dbg(){ const el = root.querySelector('.ed-dbg'); if(!dbgOn){ if(el) el.hidden = true; return; } const n = performance.now(); if(n - dbgLast < 200) return; dbgLast = n;
    const c = P.clips[ci], s = c && SRC[c.s], v = s && s.kind === 'vid' ? s.el : null;
    dbgF = Math.round(dbgFr * 1000 / (n - dbgF0 || 1)); dbgFr = 0; dbgF0 = n; el.hidden = false; el.textContent = `v59${IOS ? ' ios' : ''}${s && s.buf ? ' snd' : ' NOSND'}${va ? ' on' : ''} · ac ${actx ? actx.state : '-'} · ${dbgF}fps · t ${t.toFixed(2)} · clip ${ci + 1}/${P.clips.length} · ${playing ? 'PLAY' : 'pause'}` + (v ? ` · vt ${v.currentTime.toFixed(2)} · ${v.paused ? 'paused' : 'running'} · rs ${v.readyState} · seek ${v.seekable.length ? v.seekable.end(0).toFixed(1) : 0} · ${v.videoWidth}x${v.videoHeight} · ${shown === v ? 'native' : 'gl'}` : '') + (ERR.length ? ' · ERR ' + ERR.slice(-2).join(' | ') : ''); }
  let raf = 0, lastAR = 0; /* وقت التوقف: الموشن والتأثيرات ترسم ١١ مرة بالثانية بدل ٦٠، عشان الجهاز يرتاح */ function loop(now){ raf = requestAnimationFrame(loop); dbgFr++; if(root.hidden && !exporting) return; try{ step(now); }catch(e){ lqErr('step', e); } try{ if(playing || dirtyF || (anim() && now - lastAR > 90)){ if(!playing) lastAR = now; dirtyF = false; render(); } }catch(e){ lqErr('render', e); } try{ if(playing) syncUI(); }catch(e){ lqErr('ui', e); } dbg(); }
  raf = requestAnimationFrame(loop);

  // خط الوقت بالشاشة الكاملة: تسحبه والصورة تمشي معاك على طول
  const scEl = root.querySelector('.ed-scrub'), scTr = scEl.querySelector('.sc-tr'); let scDrag = false, scWas = false, scT = 0;
  function scrubUI(){ if(!root.classList.contains('fs')) return; const T0 = total() || 1; scEl.style.setProperty('--q', (clamp(t / T0, 0, 1) * 100).toFixed(3) + '%'); scEl.style.setProperty('--tw', scTr.clientWidth + 'px'); scEl.querySelector('.sc-a').textContent = fmt(t); scEl.querySelector('.sc-b').textContent = fmt(total()); }
  const scAt = e => { const r = scTr.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1) * total(); };
  scEl.addEventListener('pointerdown', e => { if(!P.clips.length) return; e.preventDefault(); scDrag = true; scEl.classList.add('on'); scWas = playing; if(playing) pause(); scEl.setPointerCapture(e.pointerId); seek(scAt(e)); scrubUI(); });
  scEl.addEventListener('pointermove', e => { if(!scDrag) return; const v = scAt(e); scT = v; t = v; scrubUI(); cancelAnimationFrame(scEl._r); scEl._r = requestAnimationFrame(() => seek(scT)); });
  const scEnd = () => { if(!scDrag) return; scDrag = false; scEl.classList.remove('on'); seek(t); if(scWas) play(); };
  scEl.addEventListener('pointerup', scEnd); scEl.addEventListener('pointercancel', scEnd);

  // ---------- الكابشن ----------
  function drawCap(c2, g, lt, W, H, Uu){ c2.save(); c2.translate(W / 2, P.cap.y * H); c2.scale(Uu, Uu); try{ drawCapX(c2, g, lt, P.cap); }catch(e){ lqErr('cap', e); } c2.restore(); }
  // يقسم الكلام لكابشنات ويوزعها على الوقت (الكلمة الطويلة تاخذ وقت أكثر)
  function makeCaps(txt, per, from, to){ const ws = txt.split(/\s+/).filter(Boolean); if(!ws.length) return 0; const groups = []; for(let i = 0; i < ws.length; i += per) groups.push(ws.slice(i, i + per).join(' '));
    const wt = groups.map(s => s.length + 4), sum = wt.reduce((a, b) => a + b, 0); let a = from; P.items = P.items.filter(x => !(x.kind === 'cap' && x.at >= from - .01 && x.at < to));
    groups.forEach((s, i) => { const d = (to - from) * wt[i] / sum; P.items.push({id:uid(), kind:'cap', text:s, at:a, dur:d}); a += d; }); return groups.length; }

  // ---------- كابشن تلقائي من صوت الفيديو (Whisper على الجهاز) ----------
  const ASR_M = IOS && !matchMedia('(min-width:700px)').matches ? 'base' : 'small'; // الآيفون: نموذج أخف (80 ميقا) عشان الذاكرة
  let asrW = null, asrJob = 0, asrBusy = false, asrLang = 'arabic', asrScope = 'all', capMan = false, capPerV = 3;
  // بعد ما يخلص (أو تلغيه) نسكر العامل عشان الذاكرة ترجع للمحرر وما يعلق الجوال
  function asrEnd(){ asrBusy = false; apStop(); if(asrW){ try{ asrW.terminate(); }catch(e){} asrW = null; } if(cur === 'caps') view('caps'); }
  function capAudio(only){ const R = 16000, T = total(), out = new Float32Array(Math.max(1, Math.ceil(T * R))), st = starts(); let any = false;
    P.clips.forEach((c, i) => { if(only != null && i !== only) return; const so = SRC[c.s], b = so && so.buf; if(!b) return; any = true; const sr = b.sampleRate, nc = b.numberOfChannels, ch = []; for(let k = 0; k < nc; k++) ch.push(b.getChannelData(k));
      const a = Math.floor(st[i] * R), e = Math.min(out.length, Math.floor((st[i] + dur(c)) * R));
      for(let j = a; j < e; j++){ const x = (c.in + (j / R - st[i]) * c.sp) * sr, x0 = Math.floor(x), f = x - x0; if(x0 < 0) continue; if(x0 + 1 >= b.length) break; let v = 0; for(let k = 0; k < nc; k++) v += ch[k][x0] * (1 - f) + ch[k][x0 + 1] * f; out[j] = Number.isFinite(v) ? v / nc : 0; } });
    return any ? out : null; }
  // يعلّي المقطع الواطي عشان الذكاء الاصطناعي يسمعه زين
  function loud(x){ let q = 0, p = 0; for(let i = 0; i < x.length; i++){ const v = Math.abs(x[i]); q += v * v; if(v > p) p = v; } const r = Math.sqrt(q / Math.max(1, x.length)), g = Math.min(100, .1 / Math.max(r, 1e-6)); if(g > 1.2) for(let i = 0; i < x.length; i++) x[i] = Math.max(-1, Math.min(1, x[i] * g)); return x; }
  // يلقى المقاطع اللي فيها صوت (يشيل السكوت) ويقسمها لقطع أقصاها 28 ثانية
  function speechSegs(x){ const R = 16000, F = 320, n = Math.floor(x.length / F), e = new Float32Array(n); for(let i = 0; i < n; i++){ let q = 0; for(let j = i * F; j < (i + 1) * F; j++) q += x[j] * x[j]; e[i] = Math.sqrt(q / F); }
    // الحد يمشي مع علو الفيديو نفسه: الصوت الواطي ينسمع، ولو فيه هوا أو موسيقى طول الوقت ناخذ الصوت كله بدل ما نضيّع الكلام
    const so = Array.from(e).sort((a, b) => a - b), floor = so[Math.floor(n * .2)] || 0, top = so[Math.floor(n * .95)] || 0, pk = so[n - 1] || 0; if(pk < .0004) return [];
    const th = Math.max(.0003, pk * .02, Math.min(floor * 2.5, top * .25)), on = []; for(let i = 0; i < n; i++) if(e[i] > th) on.push(i);
    const rg = []; for(const i of on){ const L = rg[rg.length - 1]; if(L && i - L[1] <= 50) L[1] = i; else rg.push([i, i]); }
    const out = []; for(let [a, b] of rg){ if(b - a < 10) continue; a = Math.max(0, a - 15); b = Math.min(n, b + 20); for(let s0 = a; s0 < b; s0 += 1400){ const s1 = Math.min(b, s0 + 1400); out.push({a:s0 * F / R, audio:loud(x.slice(s0 * F, s1 * F))}); } }
    return out; }
  function capsFromWords(ws, per, A = 0, B = total()){ ws = ws.filter(w => /[\p{L}\p{N}]/u.test(w.text) && w.timestamp && w.timestamp[0] != null);
    // Whisper أحياناً يهلوس بالمقاطع اللي ما فيها كلام: نشيل الكلمة اللي تتكرر ورا بعض وايد
    ws = ws.filter((w, i) => { const k = x => x && x.text.trim(); let n = 0; for(let j = Math.max(0, i - 3); j <= Math.min(ws.length - 1, i + 3); j++) if(k(ws[j]) === k(w)) n++; return n < 3; }); if(!ws.length) return 0; const T = total(), groups = []; let cur = [];
    ws.forEach((w, i) => { const gap = cur.length ? w.timestamp[0] - cur[cur.length - 1].timestamp[1] : 0; if(cur.length && (cur.length >= per || gap > .7 || /[.!?؟،,]$/.test(cur[cur.length - 1].text.trim()))) { groups.push(cur); cur = []; } cur.push(w); });
    if(cur.length) groups.push(cur);
    P.items = P.items.filter(x => !(x.kind === 'cap' && x.at >= A - .05 && x.at < B - .05));
    let made = 0; groups.forEach((g, i) => { const a = Math.max(A, g[0].timestamp[0]), nx = groups[i + 1] ? groups[i + 1][0].timestamp[0] : Math.min(T, B); let e = (g[g.length - 1].timestamp[1] ?? a + .6) + .25; e = Math.min(Math.max(e, a + .5), nx, T); if(e - a < .15) return;
      P.items.push({id:uid(), kind:'cap', text:g.map(w => w.text.trim()).join(' ').replace(/[.،,]+$/, ''), at:a, dur:e - a}); made++; });
    return made; }
  // ---------- عداد الكابشن التلقائي: شريط تقدم + ساعة + نسبة، يبان حتى لو سكرت اللوحة ----------
  const AP = {stage:'', t0:0, dl:0, hadDl:false, segs:[], si:0, segT0:0, done:0, tot:1, rate:ASR_M === 'base' ? .6 : 1.6, timer:0, pct:0};
  const mmss = s => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const AP_TXT = {prep:'يجهز صوت الفيديو…', dl:'يحمّل الذكاء الاصطناعي (أول مرة بس)', load:'يشغّل الذكاء الاصطناعي…', run:'يسمع الفيديو ويكتب الكلام…', end:'يرتب الكابشن…'};
  function apPct(){ const now = performance.now() / 1000, lo = AP.hadDl ? 45 : 12;
    if(AP.stage === 'prep') return 3; if(AP.stage === 'dl') return 3 + AP.dl * 40; if(AP.stage === 'load') return lo - 3; if(AP.stage === 'end') return 99;
    if(AP.stage === 'run'){ const len = (AP.segs[AP.si] || 0), f = len ? Math.min(.95, (now - AP.segT0) / (len * AP.rate + 1.5)) : 0; return lo + (98 - lo) * Math.min(1, (AP.done + f * len) / AP.tot); } return 0; }
  function apLeft(){ if(AP.stage !== 'run') return ''; const now = performance.now() / 1000, len = AP.segs[AP.si] || 0, left = (AP.tot - AP.done - Math.min(len, (now - AP.segT0) / AP.rate)) * AP.rate; return left > 1 ? 'باقي تقريباً ' + mmss(left) : 'قرب يخلص'; }
  function apDraw(){ AP.pct = Math.max(AP.pct, apPct()); const pc = Math.round(AP.pct), el = performance.now() / 1000 - AP.t0, txt = AP_TXT[AP.stage] || '', seg = AP.stage === 'run' && AP.segs.length > 1 ? ` (${AP.si + 1}/${AP.segs.length})` : '';
    const box = $('#asrBox'); if(box){ box.querySelector('b').textContent = txt + seg; box.querySelector('i').style.width = pc + '%'; box.querySelector('[data-pc]').textContent = pc + '%'; box.querySelector('[data-tm]').textContent = mmss(el); box.querySelector('[data-lf]').textContent = apLeft(); }
    let pill = root.querySelector('.asr-pill'); if(!pill){ pill = document.createElement('div'); pill.className = 'asr-pill'; pill.innerHTML = '<span class="asr-sp"></span><span data-t></span><em></em>'; root.append(pill); }
    pill.hidden = false; pill.querySelector('[data-t]').textContent = `كابشن ${pc}%`; pill.querySelector('em').textContent = mmss(el); pill.style.setProperty('--p', pc + '%'); }
  function apStart(){ Object.assign(AP, {stage:'prep', t0:performance.now() / 1000, dl:0, hadDl:false, segs:[], si:0, done:0, tot:1, pct:0}); clearInterval(AP.timer); AP.timer = setInterval(apDraw, 250); apDraw(); }
  function apStop(){ clearInterval(AP.timer); AP.stage = ''; const pill = root.querySelector('.asr-pill'); if(pill) pill.hidden = true; }
  const apBox = () => `<div class="asr-box" id="asrBox"><div class="asr-top"><span class="asr-sp"></span><b>${AP_TXT[AP.stage] || ''}</b><span data-pc>${Math.round(AP.pct)}%</span></div><div class="asr-bar"><i style="width:${Math.round(AP.pct)}%"></i></div><div class="asr-bot"><span data-tm>00:00</span><span data-lf></span></div></div>`;
  function capAuto(per){ if(asrBusy) return; if(!P.clips.length){ say('أضف فيديو أول'); return; } const only = asrScope === 'sel' && P.clips.length > 1 ? (sel && sel.k === 'clip' ? sel.i : ci) : null, st = starts(), A = only == null ? 0 : st[only], B = only == null ? total() : st[only] + dur(P.clips[only]);
    asrBusy = true; apStart(); if(cur === 'caps') view('caps');
    // نعطي الشاشة فرصة ترسم العداد قبل الشغل الثقيل
    const job = ++asrJob;
    setTimeout(async () => {
      // صوت الفيديو لازم يخلص تجهيزه أول، وإلا ينحسب الفيديو بدون صوت
      const mine = P.clips.filter((c, i) => only == null || i === only).map(c => SRC[c.s]).filter(o => o && o.kind === 'vid');
      for(let w = 0; w < 450 && mine.some(o => o.adec === 1) && asrBusy && job === asrJob; w++) await new Promise(r => setTimeout(r, 200));
      if(!asrBusy || job !== asrJob) return;
      const audio = capAudio(only); if(!audio){ asrEnd(); say(mine.some(o => o.adec === 3) ? 'ما لقيت صوت أقدر أقراه بهذا الفيديو' : 'الفيديو ما فيه صوت أقدر أسمعه'); return; }
      const segs = speechSegs(audio); if(!segs.length){ asrEnd(); say('ما سمعت كلام واضح بالفيديو'); return; }
      AP.segs = segs.map(g => g.audio.length / 16000); AP.tot = AP.segs.reduce((a, b) => a + b, 0) || 1; AP.stage = 'load';
      if(!asrW) asrW = new Worker(new URL('./asr-worker.js?v=59', import.meta.url), {type:'module'});
      const dl = {};
      asrW.onmessage = ({data:m}) => {
        if(m.t === 'dl'){ dl[m.file] = [m.loaded, m.total]; let a = 0, b = 0; for(const k in dl){ a += dl[k][0]; b += dl[k][1]; } AP.stage = 'dl'; AP.hadDl = true; AP.dl = a / Math.max(b, 1); }
        else if(m.t === 'st' && m.s === 'load' && AP.stage !== 'dl') AP.stage = 'load';
        else if(m.t === 'st' && m.s === 'run'){ AP.stage = 'run'; AP.segT0 = performance.now() / 1000; }
        else if(m.t === 'seg'){ const now = performance.now() / 1000; if(m.i > 0){ const len = AP.segs[m.i - 1]; AP.done += len; const r = (now - AP.segT0) / Math.max(len, 1); AP.rate = AP.rate * .3 + r * .7; } AP.si = m.i; AP.segT0 = now; AP.stage = 'run'; }
        else if(m.t === 'done'){ AP.stage = 'end'; apDraw(); asrEnd(); const words = m.words ? m.chunks : m.chunks.flatMap(c => { const ws = c.text.trim().split(/\s+/), [a, b] = c.timestamp, d = ((b ?? total()) - a) / ws.length; return ws.map((w, i) => ({text:w, timestamp:[a + i * d, a + (i + 1) * d]})); });
          const n = capsFromWords(words, per, A, B); if(!n){ say('ما سمعت كلام واضح بالفيديو'); return; } loadFont(P.cap.font); commit(); renderTL(); say(`سويت ${n} كابشن`); seek(A); view('capst'); }
        else if(m.t === 'err'){ asrEnd(); say(m.step === 'run' ? 'صار خطأ وقت سماع الفيديو. جرب مرة ثانية' : 'ما كمل تحميل الذكاء الاصطناعي. تأكد من النت وجرب مرة ثانية'); console.warn('asr', m.e); } };
      asrW.onerror = e => { asrEnd(); say('ما قدرت أشغّل الذكاء الاصطناعي على هذا الجهاز'); console.warn('asr', e.message); };
      asrW.postMessage({t:'go', segs, lang:asrLang, words:true, model:ASR_M}, segs.map(g => g.audio.buffer));
    }, 60); }

  // ---------- الشكل ----------
  const PADQ = matchMedia('(min-width:700px) and (min-height:600px)'), pad = () => PADQ.matches; // الآيباد: مقاطع ومسارات أكبر
  let pps = pad() ? 64 : 46; // بكسل لكل ثانية بالتايملاين
  function layout(){ if(!P.clips.length) return; const r = outRatio(); root.classList.toggle('wide', r > 1.05); const w = Math.min(stage.clientWidth - 16, (stage.clientHeight - 8) * r), h = w / r; if(w < 10) return;
    cv.style.width = under.style.width = w + 'px'; cv.style.height = under.style.height = h + 'px'; if(!exporting){ const k = Math.min(devicePixelRatio || 1, 2), pw = Math.round(w * k), ph = Math.round(h * k); if(cv.width !== pw || cv.height !== ph){ cv.width = pw; cv.height = ph; } if(glc.width !== pw || glc.height !== ph){ glc.width = pw; glc.height = ph; } } dirtyF = true; }
  new ResizeObserver(layout).observe(stage); addEventListener('resize', layout);
  // تدوير الجهاز: التايملاين ينرسم من جديد عشان الخط الأبيض يبقى على مكانه
  let tlW = 0; new ResizeObserver(() => { const w = tl.clientWidth; if(!w || w === tlW) return; tlW = w; if(P && P.clips && !exporting){ tlUser = false; renderTL(); } }).observe(tl);

  // ---------- التايملاين ----------
  let tlSet = -1, tlUser = false, tlUT = 0;
  function renderTL(){ if(P.mode === 'photo') return; const st = starts(), half = (tl.clientWidth || tlW) / 2, T0 = total(); track.style.padding = `0 ${half}px`; laneV.style.padding = laneA.style.padding = '0'; track.style.paddingRight = Math.max(0, half - 72) + 'px'; laneV.style.width = laneA.style.width = (T0 * pps + half * 2) + 'px';
    const sc = selClip();
    track.innerHTML = P.clips.map((c, i) => `<div class="ed-clip${c === sc ? ' on' : ''}${SRC[c.s].kind === 'img' ? ' im' : ''}" data-i="${i}" style="width:${Math.max(8, dur(c) * pps)}px">${c.tr !== 'none' && i ? `<em class="trm">${ic('tr')}</em>` : ''}<canvas></canvas><span>${c.sp !== 1 ? c.sp + 'x · ' : ''}${fmt(dur(c)).replace(/^00:/, '')}${c.vol === 0 ? ' · صامت' : ''}</span>${c.pi ? `<u class="pxm i" style="width:${c.pi.d * pps}px"></u>` : ''}${c.po ? `<u class="pxm o" style="width:${c.po.d * pps}px"></u>` : ''}${c === sc ? '<b class="hl"></b><b class="hr"></b>' : ''}</div>`).join('') + `<button class="ed-plus" data-plus aria-label="إضافة">${ic('plus')}</button>`;
    root.classList.toggle('empty', !P.clips.length);
    track.querySelectorAll('.ed-clip').forEach(el => { const c = P.clips[+el.dataset.i], s = SRC[c.s], cvs = el.querySelector('canvas'), W = Math.max(8, Math.round(dur(c) * pps)), H = pad() ? 144 : 112; cvs.width = W * 2; cvs.height = H;
      const g = cvs.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, W * 2, H); if(!s.th.length) return; const tw = H;
      for(let x = 0; x < W * 2; x += tw){ const tt = c.in + (x + tw / 2) / 2 / pps * c.sp; let best = s.th[0]; for(const th of s.th) if(Math.abs(th.t - tt) < Math.abs(best.t - tt)) best = th; const cw = best.c.width, ch = best.c.height, m = Math.min(cw, ch); g.drawImage(best.c, (cw - m) / 2, (ch - m) / 2, m, m, x, 0, H, H); } });
    const isSel = (k, id) => sel && sel.k === k && sel.id === id;
    // العناصر اللي تتداخل بالوقت تنزل بصف ثاني
    const ends = [], row = {}; [...P.items].sort((a, b) => (a.kind === 'cap') - (b.kind === 'cap') || a.at - b.at).forEach(g => { let r = ends.findIndex(e => e <= g.at + .01); if(r < 0){ r = ends.length; ends.push(0); } ends[r] = g.at + Math.max(g.dur, 14 / pps); row[g.id] = r; });
    laneV.style.height = Math.max(1, ends.length) * (pad() ? 38 : 32) + 'px';
    laneV.innerHTML = P.items.map(g => { const d = G.TYPES[g.type], nm = g.kind === 'cap' ? g.text : (d ? d.name : g.type); return `<div ${g.kind === 'cap' ? 'translate="no" ' : ''}class="ed-bar-it ${g.kind === 'cap' ? 'cap' : 'gfx'}${isSel('item', g.id) || (capAll && g.kind === 'cap') ? ' on' : ''}" data-k="item" data-id="${g.id}" style="left:${half + g.at * pps}px;top:${row[g.id] * (pad() ? 38 : 32)}px;width:${Math.max(14, g.dur * pps)}px">${esc(nm)}</div>`; }).join('');
    laneA.innerHTML = (P.music ? `<div class="ed-bar-it mus${sel && sel.k === 'music' ? ' on' : ''}" data-k="music" style="left:${half + P.music.at * pps}px;width:${Math.max(14, Math.min(P.music.buf.duration, T0 - P.music.at) * pps)}px">${ic('music')} ${esc(P.music.name)}</div>` : '')
      + P.sfx.map(x => `<div class="ed-bar-it sfx${isSel('sfx', x.id) ? ' on' : ''}" data-k="sfx" data-id="${x.id}" style="left:${half + x.at * pps}px">${esc(SFXN[x.name] || x.name)}</div>`).join('');
    const step = pps >= 40 ? 1 : pps >= 18 ? 2 : 5; let rh = '';
    for(let s0 = 0; s0 <= T0 + .001; s0 += step){ const lab = (s0 / step) % 2 === 0; rh += `<i class="${lab ? 'lb' : ''}" style="left:${half + s0 * pps}px">${lab ? '<b>' + String(s0 / 60 | 0).padStart(2, '0') + ':' + String(Math.round(s0 % 60)).padStart(2, '0') + '</b>' : ''}</i>`; }
    ruler.style.width = (T0 * pps + half * 2) + 'px'; ruler.innerHTML = rh;
    const addW = Math.max(pad() ? 200 : 150, Math.min(T0 * pps, 260));
    if(!P.items.length){ laneV.style.height = ''; laneV.innerHTML = `<button class="ed-add" data-go="motion" style="left:${half}px;width:${addW}px">${ic('plus')}<span>إضافة نص أو موشن</span></button>`; }
    if(!P.music && !P.sfx.length) laneA.innerHTML = `<button class="ed-add" data-go="sfx" style="left:${half}px;width:${addW}px">${ic('plus')}<span>إضافة صوت</span></button>`;
    $('.du').textContent = fmt(T0); syncUI(); }
  tl.addEventListener('click', e => { if(e.target.closest('[data-plus]')){ addEnd = true; return $('#fMedia').click(); } const b = e.target.closest('[data-go]'); if(!b) return; const t0 = tools.querySelector(`[data-t="${b.dataset.go}"]`); if(t0 && !t0.classList.contains('on')) t0.click(); });
  function syncUI(){ $('.tm').textContent = fmt(t); scrubUI(); $('.pl').innerHTML = ic(playing ? 'pause' : 'play'); if(!tlUser && P.mode === 'video'){ tl.scrollLeft = t * pps; tlSet = tl.scrollLeft; } }
  tl.addEventListener('scroll', () => { const mx = total() * pps; if(P.clips.length && tl.scrollLeft > mx + 1){ tl.scrollLeft = mx; } if(Math.abs(tl.scrollLeft - tlSet) < 1) return; tlUser = true; clearTimeout(tlUT); tlUT = setTimeout(() => tlUser = false, 200); if(playing) pause(); seek(tl.scrollLeft / pps); }, {passive:true});
  $('.pl').onclick = () => playing ? pause() : play();
  $('.eb-t').onclick = () => { const n = performance.now(); dbgN = n - dbgT < 600 ? dbgN + 1 : 1; dbgT = n; if(dbgN >= 5){ dbgN = 0; dbgOn = !dbgOn; localStorage.setItem('lq-debug', dbgOn ? '1' : '0'); say(dbgOn ? 'Debug on' : 'Debug off'); } };
  // قص المقطع من أطرافه
  let drag = null;
  track.addEventListener('pointerdown', e => { const h = e.target.closest('.hl,.hr'); if(!h) return; e.preventDefault(); e.stopPropagation(); pause(); const c = selClip();
    drag = {side:h.classList.contains('hl') ? 'l' : 'r', x:e.clientX, a:c.in, b:c.out, id:e.pointerId}; try{ h.setPointerCapture(e.pointerId); }catch(_){} tl.style.overflowX = 'hidden'; });
  track.addEventListener('pointermove', e => { if(!drag || e.pointerId !== drag.id) return; const c = selClip(), s = SRC[c.s], d = (e.clientX - drag.x) / pps * c.sp;
    if(drag.side === 'l') c.in = clamp(drag.a + d, 0, c.out - .2); else c.out = clamp(drag.b + d, c.in + .2, s.dur);
    const el = track.querySelector('.ed-clip.on'); if(el){ el.style.width = Math.max(8, dur(c) * pps) + 'px'; el.querySelector('span').textContent = fmt(dur(c)).replace(/^00:/, ''); }
    if(s.kind === 'vid') s.el.currentTime = drag.side === 'l' ? c.in : c.out - .05; ci = sel.i; dirtyF = true; });
  const dEnd = () => { if(!drag) return; drag = null; tl.style.overflowX = ''; commit(); renderTL(); seek(starts()[sel.i]); };
  track.addEventListener('pointerup', dEnd); track.addEventListener('pointercancel', dEnd);
  track.addEventListener('click', e => { if(e.target.closest('.hl,.hr')) return; const el = e.target.closest('.ed-clip'); if(!el) return; const i = +el.dataset.i; const was = sel && sel.k === 'clip' && sel.i === i; sel = was ? null : {k:'clip', i};
    if(sel){ const st = starts()[i]; if(t < st || t >= st + dur(P.clips[i])){ pause(); seek(st + .01); } } renderTL(); tool(); dirtyF = true; });
  // العناصر فوق: ضغطة تختار، وسحب يغيّر الوقت
  let bdrag = null;
  [laneV, laneA].forEach(lane => {
    lane.addEventListener('pointerdown', e => { const b = e.target.closest('.ed-bar-it'); if(!b) return; const k = b.dataset.k, o = k === 'item' ? item(b.dataset.id) : k === 'sfx' ? sfxOf(b.dataset.id) : P.music; if(!o) return;
      bdrag = {k, id:b.dataset.id, o, x:e.clientX, a:o.at, moved:false, pid:e.pointerId, el:b}; try{ b.setPointerCapture(e.pointerId); }catch(_){} });
    lane.addEventListener('pointermove', e => { if(!bdrag || e.pointerId !== bdrag.pid) return; const dx = e.clientX - bdrag.x; if(!bdrag.moved && Math.abs(dx) < 6) return; if(!bdrag.moved){ bdrag.moved = true; pause(); tl.style.overflowX = 'hidden'; }
      bdrag.o.at = clamp(bdrag.a + dx / pps, 0, Math.max(0, total() - .1)); bdrag.el.style.left = (tl.clientWidth / 2 + bdrag.o.at * pps) + 'px'; dirtyF = true; });
    const end = () => { if(!bdrag) return; const b = bdrag; bdrag = null; tl.style.overflowX = '';
      if(b.moved){ commit(); renderTL(); return; }
      const was = sel && sel.k === b.k && (b.k === 'music' || sel.id === b.id); sel = was ? null : (b.k === 'music' ? {k:'music'} : {k:b.k, id:b.id});
      if(sel && b.k !== 'music' && (t < b.o.at || t > b.o.at + (b.o.dur || .5))){ pause(); seek(b.o.at + .05); }
      if(sel && b.k === 'sfx') preview(b.o.name); else stopPrev();
      renderTL(); tool(); dirtyF = true; };
    lane.addEventListener('pointerup', end); lane.addEventListener('pointercancel', end); });

  // ---------- اللمس على الصورة: يختار ويسحب الموشن والكابشن ----------
  let mdrag = null, pk = 0, saved = null; const PT = new Map(); let pinch = null;
  // حدود العنصر الحقيقية: نرسمه صغير على كانفس مخفي ونقرا بكسلاته
  const HW = 108, hitC = document.createElement('canvas'); hitC.width = HW; const hitX = hitC.getContext('2d', {willReadFrequently:true});
  function itemPix(g, at){ const H = Math.max(20, Math.round(HW * cv.height / cv.width)); if(hitC.height !== H) hitC.height = H; hitX.clearRect(0, 0, HW, H); const ed = G.EDIT; G.EDIT = null; drawG(hitX, g, HW, H, at ?? (P.mode === 'photo' ? PHOTO_T : t), unit(HW, H)); G.EDIT = ed; return {d:hitX.getImageData(0, 0, HW, H).data, H}; }
  function itemBox(g, at){ const {d, H} = itemPix(g, at); let x0 = HW, y0 = H, x1 = -1, y1 = -1; for(let y = 0; y < H; y++) for(let x = 0; x < HW; x++) if(d[(y * HW + x) * 4 + 3] > 40){ if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; } return x1 < 0 ? null : [x0 / HW, y0 / H, (x1 + 1) / HW, (y1 + 1) / H]; }
  const hitItem = (x, y) => { const tt = P.mode === 'photo' ? PHOTO_T : t; for(let i = P.items.length - 1; i >= 0; i--){ const g = P.items[i]; if(tt < g.at || tt > g.at + g.dur) continue;
      if(g.kind === 'cap'){ if(Math.abs(y - P.cap.y) < .06) return g; continue; } const d = G.TYPES[g.type]; if(!d || d.full) continue;
      const {d:px, H} = itemPix(g), X = Math.round(x * HW), Y = Math.round(y * H); for(let dy = -3; dy <= 3; dy++) for(let dx = -3; dx <= 3; dx++){ const u = X + dx, w = Y + dy; if(u >= 0 && w >= 0 && u < HW && w < H && px[(w * HW + u) * 4 + 3] > 40) return g; } } return null; };
  const cvPt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const pinchOf = () => { const [a, b] = [...PT.values()], r = cv.getBoundingClientRect(), dx = (b[0] - a[0]) * r.width, dy = (b[1] - a[1]) * r.height; return {d:Math.hypot(dx, dy) || 1, a:Math.atan2(dy, dx) * 180 / Math.PI, x:(a[0] + b[0]) / 2, y:(a[1] + b[1]) / 2}; };
  cv.addEventListener('pointerdown', e => { const [x, y] = cvPt(e); PT.set(e.pointerId, [x, y]); try{ cv.setPointerCapture(e.pointerId); }catch(_){}
    const s0 = selItem(); if(PT.size === 2){ clearTimeout(pk); const g = (mdrag && mdrag.g) || s0; if(g && g.kind !== 'cap' && !(G.TYPES[g.type] || {}).full){ pause(); mdrag = null; pinch = {g, ...pinchOf(), sc:g.scale || 1, rot:g.rot || 0, gx:g.x, gy:g.y}; } return; }
    // نقاط الشرح (لما العنصر مختار)
    if(s0 && G.DOTS && G.DOTS.id === s0.id && !playing){ const D = G.DOTS, X = x * cv.width, Y = y * cv.height, k = cv.width / cv.getBoundingClientRect().width; let b = null, bd = 24 * k; D.a.forEach(q => { const p = D.m.transformPoint(new DOMPoint(q.x, q.y)), dd = Math.hypot(p.x - X, p.y - Y); if(dd < bd){ bd = dd; b = q; } }); if(b){ mdrag = {g:s0, dot:b.i, m:D.m.inverse(), r:D.r, pid:e.pointerId, x, y}; return; } }
    const g = hitItem(x, y);
    if(g){ if(!(sel && sel.k === 'item' && sel.id === g.id)){ sel = {k:'item', id:g.id}; renderTL(); tool(); }
      pause(); mdrag = {g, x, y, gx:g.kind === 'cap' ? .5 : g.x, gy:g.kind === 'cap' ? P.cap.y : g.y, pid:e.pointerId}; dirtyF = true; return; }
    clearTimeout(pk); pk = setTimeout(() => { const c = P.clips[ci]; if(!c) return; saved = {g:c.g, fx:c.fx, lut:c.lut}; c.g = zeroG(); c.fx = zeroF(); c.lut = 'none'; dirtyF = true; say('الأصل'); }, 380); });
  cv.addEventListener('pointermove', e => { const [x, y] = cvPt(e); if(PT.has(e.pointerId)) PT.set(e.pointerId, [x, y]);
    if(pinch && PT.size === 2){ const n = pinchOf(), g = pinch.g; g.scale = clamp(pinch.sc * n.d / pinch.d, .1, 4); let r = pinch.rot + n.a - pinch.a; r = ((r + 540) % 360) - 180; if(Math.abs(r) < 3) r = 0; g.rot = r; g.x = pinch.gx + n.x - pinch.x; g.y = pinch.gy + n.y - pinch.y; dirtyF = true; return; }
    if(!mdrag || e.pointerId !== mdrag.pid) return;
    if(mdrag.dot !== undefined){ const p = mdrag.m.transformPoint(new DOMPoint(x * cv.width, y * cv.height)), sp = Object.assign({}, mdrag.g.p.spots); sp[mdrag.dot] = mdrag.r.inv(p.x, p.y); mdrag.g.p.spots = sp; dirtyF = true; return; }
    if(mdrag.g.kind === 'cap') P.cap.y = clamp(mdrag.gy + y - mdrag.y, .08, .95); else { mdrag.g.x = clamp(mdrag.gx + x - mdrag.x, -.4, 1.4); mdrag.g.y = clamp(mdrag.gy + y - mdrag.y, -.4, 1.4); } dirtyF = true; });
  const cvEnd = e => { PT.delete(e.pointerId); clearTimeout(pk); if(pinch){ if(PT.size < 2){ pinch = null; commit(); if(cur === 'edit') view('edit'); } return; } if(mdrag){ mdrag = null; commit(); } if(saved){ const c = P.clips[ci]; if(c) Object.assign(c, saved); saved = null; dirtyF = true; say(''); } };
  cv.addEventListener('pointerup', cvEnd); cv.addEventListener('pointercancel', cvEnd);
  stage.addEventListener('click', e => { if(e.target === cv) return; if(sel){ sel = null; renderTL(); tool(); dirtyF = true; } });

  // ---------- الأدوات ----------
  const MAIN_V = [['add', 'plus', 'إضافة'], ['bg', 'bg', 'خلفيات'], ['motion', 'layers', 'موشن'], ['pix', 'pix', 'بكسل'], ['caps', 'cc', 'كابشن'], ['scopy', 'copy', 'نسخ ستايل'], ['sfx', 'bolt', 'SFX'], ['music', 'music', 'موسيقى'], ['ratio', 'ratio', 'المقاس'], ['crop', 'crop', 'زوم وميلان'], ['adj', 'adj', 'Color'], ['lut', 'lut', 'LUTs'], ['fx', 'fx', 'ايفكتات'], ['tr', 'tr', 'انتقالات']];
  const MAIN_P = [['swap', 'swap', 'تغيير الصورة'], ['adj', 'adj', 'Color'], ['lut', 'lut', 'LUTs'], ['fx', 'fx', 'ايفكتات'], ['ratio', 'ratio', 'القص'], ['motion', 'text', 'نص وملصقات']];
  const CLIP = [['done', 'check', 'تم'], ['split', 'cut', 'قص'], ['speed', 'speed', 'السرعة'], ['vol', 'vol', 'الصوت'], ['caps', 'cc', 'كابشن'], ['mv', 'move', 'حركة'], ['crop', 'crop', 'زوم وميلان'], ['adj', 'adj', 'Color'], ['lut', 'lut', 'LUTs'], ['fx', 'fx', 'ايفكتات'], ['tr', 'tr', 'انتقال'], ['pix', 'pix', 'بكسل'], ['ml', 'left', 'قدّام'], ['mr', 'right', 'ورا'], ['dup', 'copy', 'تكرار'], ['rm', 'trash', 'حذف']];
  const ITEM = [['done', 'check', 'تم'], ['edit', 'edit', 'تعديل'], ['pix', 'pix', 'بكسل'], ['time', 'clock', 'التوقيت'], ['dup', 'copy', 'تكرار'], ['rm', 'trash', 'حذف']];
  const CAPI = [['done', 'check', 'تم'], ['capedit', 'edit', 'النص'], ['capst', 'cc', 'الستايل'], ['time', 'clock', 'التوقيت'], ['rm', 'trash', 'حذف']];
  const SFXI = [['done', 'check', 'تم'], ['sfxpick', 'bolt', 'الصوت'], ['svol', 'vol', 'العلو'], ['rm', 'trash', 'حذف']];
  const MUSI = [['done', 'check', 'تم'], ['mvol', 'vol', 'العلو'], ['music', 'swap', 'تغيير'], ['rm', 'trash', 'حذف']];
  let cur = '';
  const itemTools = g => { let L = P.mode === 'photo' ? ITEM.filter(x => x[0] !== 'time' && x[0] !== 'pix') : [...ITEM]; if(g && P.mode !== 'photo') L.splice(2, 0, g.mute ? ['msnd', 'mute', 'الصوت مطفي'] : ['msnd', 'vol', 'الصوت شغال']); if(g && isCarT(g.type)) L = [L[0], ['carp', 'car', 'السيارة'], ...L.slice(1)]; return L; };
  function toolList(){ if(!sel) return P.mode === 'photo' ? MAIN_P : MAIN_V; if(sel.k === 'clip') return P.mode === 'photo' ? MAIN_P : CLIP; if(sel.k === 'item'){ const g = selItem(); return g && g.kind === 'cap' ? CAPI : itemTools(g); } if(sel.k === 'sfx') return SFXI; return MUSI; }
  // نفس حلقات الواجهة: لون ونسبة لكل أداة
  const RING = {pix:['#E99320', .72], crop:['#4A7983', .75], adj:['#BD3F16', .82], lut:['#E99320', .7], motion:['#7DA7A6', .64], caps:['#E99320', .48], tr:['#4A7983', .7], sfx:['#BD3F16', .36], fx:['#7DA7A6', .55], music:['#E99320', .6], ratio:['#4A7983', .4], add:['#7DA7A6', .9], bg:['#BD3F16', .5]},
    RING_X = [['#BD3F16', .6], ['#7DA7A6', .5], ['#E99320', .7], ['#4A7983', .45]];
  function tool(){ const L = toolList(); tools.innerHTML = L.map(([k, i, n], j) => { const [c, pp] = RING[k] || RING_X[j % RING_X.length]; return `<button data-t="${k}" class="${k === cur ? 'on' : ''}"><i class="rg" style="--c:${c};--p:${pp}">${ic(i)}</i><span>${n}</span></button>`; }).join('');
    if(cur && !L.some(x => x[0] === cur) && !['addm', 'mvol', 'sfxpick', 'motion', 'pix'].includes(cur)) view(''); else if(cur) view(cur); }
  tools.onclick = e => { const b = e.target.closest('[data-t]'); if(!b) return; const k = b.dataset.t, c = selClip();
    if(k === 'add' || k === 'swap') return $('#fMedia').click();
    if(!P.clips.length && k !== 'bg'){ say('أضف فيديو أو صورة أو خلفية أول'); return; }
    if(k === 'music') return $('#fMusic').click();
    if(k === 'done'){ sel = null; view(''); renderTL(); dirtyF = true; return tool(); }
    if(sel && sel.k === 'clip'){
      if(k === 'split'){ const st = starts()[sel.i], lt = c.in + (t - st) * c.sp; if(lt - c.in < .15 || c.out - lt < .15){ say('حرّك الخط الأبيض لمكان القص داخل المقطع'); return; }
        pause(); const n = {...JSON.parse(JSON.stringify(c)), id:uid(), in:lt, tr:'none'}; delete n.pi; delete n.td; delete n.tp; delete c.po; c.out = lt; P.clips.splice(sel.i + 1, 0, n); sel.i++; commit(); renderTL(); seek(t); return say('انقص'); }
      if(k === 'ml' || k === 'mr'){ const j = sel.i + (k === 'ml' ? -1 : 1); if(j < 0 || j >= P.clips.length) return; pause(); [P.clips[sel.i], P.clips[j]] = [P.clips[j], P.clips[sel.i]]; sel.i = j; commit(); renderTL(); return seek(starts()[j]); }
      if(k === 'dup'){ const n = {...JSON.parse(JSON.stringify(c)), id:uid()}; P.clips.splice(sel.i + 1, 0, n); commit(); return renderTL(); }
      if(k === 'rm'){ if(P.clips.length === 1){ say('هذا آخر مقطع'); return; } pause(); P.clips.splice(sel.i, 1); sel = null; commit(); renderTL(); seek(Math.min(t, total())); view(''); return tool(); } }
    if(k === 'msnd' && sel && sel.k === 'item'){ const g = selItem(); if(!g) return; g.mute = !g.mute; if(g.mute && OV[g.id]){ try{ OV[g.id].s.stop(); }catch(e){} delete OV[g.id]; } commit(); renderTL(); say(g.mute ? 'انشال صوت هالموشن' : 'رجع صوت هالموشن'); return tool(); }
    if(k === 'dup' && sel && sel.k === 'item'){ const g = selItem(), n = {...JSON.parse(JSON.stringify(g)), id:uid(), at:Math.min(g.at + g.dur, Math.max(0, total() - .5))}; P.items.push(n); sel = {k:'item', id:n.id}; commit(); renderTL(); seek(n.at + .05); return tool(); }
    if(k === 'rm'){ if(sel.k === 'item') P.items = P.items.filter(x => x.id !== sel.id); else if(sel.k === 'sfx') P.sfx = P.sfx.filter(x => x.id !== sel.id); else if(sel.k === 'music'){ musicStop(); P.music = null; }
      sel = null; commit(); renderTL(); view(''); dirtyF = true; return tool(); }
    view(cur === k ? '' : k); };

  // اللوحات: التعديل يروح للمقطع المختار، أو لكل المقاطع إذا ما فيه اختيار
  const target = () => selClip() || P.clips[ci];
  function setVal(fn){ const c = selClip(); (c ? [c] : P.clips).forEach(fn); dirtyF = true; cTm(); }
  let colTab = 'light', hslI = 0, capDraft = '', xfK = 'z', adjK = 'exp', fxK = 'grain', lutMulti = false, lutG = 'pal', lutCat = 'iphone', lutBase = {}, convCo = '', gCat = '', sfxPick = null, sfxCat = (SLIB.cats[0] || [''])[0];
  const scope = () => P.mode === 'photo' ? '' : `<div class="ed-scope">${selClip() ? 'على هالمقطع بس' : P.clips.length > 1 ? 'على كل المقاطع · اختار مقطع من تحت عشان تعدله بروحه' : ''}</div>`;
  const slider = (v, a, b, lab, key = '') => `<div class="ed-sl"><input type="range" min="${a}" max="${b}" value="${v}" ${key ? `data-k="${key}"` : ''}><output>${lab}</output></div>`;
  // بحث بكل التصاميم: بالعربي أو الإنجليزي، على اسم التصميم واسم القسم
  // ---------- قسم البكسل + مكتبة الانتقالات ----------
  let pxTab = 'tr', ioSide = 'both', pxMore = false, gtCat = 'all', gtQ = '';
  const GCATS = [['all', 'الكل'], ['pixel', 'بكسل'], ['glitch', 'جلتش'], ['3d', '3D'], ['zoom', 'زووم'], ['spin', 'لفّ'], ['slide', 'سحب'], ['wipe', 'مسح'], ['dissolve', 'تلاشي'], ['blur', 'ضبابي'], ['light', 'ضوء'], ['liquid', 'سائل'], ['paper', 'ورق'], ['shape', 'أشكال'], ['distort', 'تشويه'], ['other', 'غيرها']];
  const nice = n => n.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').replace(/^./, m => m.toUpperCase());
  const d2v = d => Math.round(Math.log(d / 3) / Math.log(.1 / 3) * 100), v2d = v => +(3 * Math.pow(.1 / 3, v / 100)).toFixed(2);
  const prow = (lab, key, v, a, b, out, st = 1, nt = '') => `<div class="ed-row"><label${nt}>${lab}</label><input type="range" data-pk="${key}" min="${a}" max="${b}" step="${st}" value="${v}"><output>${out ?? v}</output></div>`;
  const trClip = () => selClip() ? (sel.i > 0 ? selClip() : null) : P.clips[1] || null;
  const trNote = () => `<div class="ed-scope">${selClip() ? (sel.i > 0 ? 'الانتقال قبل هالمقطع' : 'أول مقطع ما قبله انتقال. اختار مقطع ثاني') : P.clips.length > 1 ? 'على كل القصات بين المقاطع' : 'أضف مقطع ثاني عشان تحط انتقال'}</div>`;
  // تحكم البكسل: السرعة والحجم أول، وبعدهم الباقي
  function pxCtl(p, bg){ const pal = PALS.find(q => q[2] === p.c1 && q[3] === p.c2 && q[4] === p.c3);
    return `<div class="px-ctl">${prow('السرعة', 'd', d2v(p.d), 0, 100, p.d.toFixed(2) + 's')}${prow('حجم البكسل', 'z', p.z, 4, 160)}${prow('التوهج', 'gl', p.gl, 0, 100)}${p.s === 'pixelate' ? '' : prow('عرض الموجة', 'sp', p.sp, 4, 100) + prow('عدد البكسلات', 'am', p.am, 5, 100)}
      ${NODIR.has(PXI[p.s][2].ord) ? '' : `<div class="ed-sub">الاتجاه</div><div class="ed-chips">${DIRS.map((d, i) => `<button data-pd="${i}" class="${p.dir === i ? 'on' : ''}">${d[0]}</button>`).join('')}</div>`}
      ${p.s === 'pixelate' ? '' : `<div class="ed-sub">شكل البكسل</div><div class="ed-chips">${SHAPES.map((n, i) => `<button data-psh="${i}" class="${p.sh === i ? 'on' : ''}">${n}</button>`).join('')}</div>`}
      <div class="ed-sub">الألوان</div><div class="px-pals">${PALS.map(q => `<button data-ppal="${q[0]}" class="${pal === q ? 'on' : ''}" aria-label="${q[1]}" style="background:linear-gradient(100deg,${q[2]},${q[3]} 45%,${q[4]})"></button>`).join('')}</div>
      <div class="ed-sws">${[['c1', 'المقدمة'], ['c2', 'الوسط'], ['c3', 'الذيل']].map(([k, n]) => `<label class="ed-sw"><input type="color" data-pk="${k}" value="${p[k]}"><i>${n}</i></label>`).join('')}${bg ? `<label class="ed-sw"><input type="color" data-pk="bg" value="${p.bg || '#000000'}"><i>الخلفية</i></label>` : ''}</div></div>`; }
  function gtCtl(c){ const g = GT.map[c.tr.slice(3)]; let h = prow('السرعة', 'td', d2v(c.td || .8), 0, 100, (c.td || .8).toFixed(2) + 's'); if(!g) return h; const pr = c.tp || {};
    for(const m in g.p){ const q = g.p[m], v = pr[m] ?? q.d, lab = nice(m), nt = ' translate="no"'; if(v == null) continue;
      if(q.t === 'bool') h += `<div class="ed-row"><label${nt}>${lab}</label><input type="checkbox" data-pk="g:${m}" ${v && v !== 'false' ? 'checked' : ''}></div>`;
      else if(/^vec[34]$/.test(q.t) && /colou?r|shade|ink|tint|paper|hole|back|bg|light|glow|line|edge|fill|frame|matte|flash|smoke|fire|sand|sky|water|border|gold|wood/i.test(m) || q.t === 'vec4') h += `<div class="ed-row"><label${nt}>${lab}</label><input type="color" data-pk="g:${m}" value="#${v.slice(0, 3).map(x => clamp(Math.round(x * 255), 0, 255).toString(16).padStart(2, '0')).join('')}"></div>`;
      else if(Array.isArray(v)) v.forEach((x, i) => { const A = Array.isArray(q.a) ? q.a[i] : q.a, B = Array.isArray(q.b) ? q.b[i] : q.b, lo = A ?? (/direction/i.test(m) ? -1 : Math.min(0, x * 2)), hi = B ?? (/direction/i.test(m) ? 1 : Math.max(1, x * 3)), int = q.t[0] === 'i'; h += prow(lab + ' ' + 'XYZW'[i], `g:${m}:${i}`, x, lo, hi, +(+x).toFixed(2), int || /direction/i.test(m) ? 1 : (hi - lo) / 100, nt); });
      else { const int = q.t === 'int', lo = q.a ?? Math.min(0, v * 2), hi = q.b ?? Math.max(1, v * 3); h += prow(lab, 'g:' + m, v, lo, hi, +(+v).toFixed(2), q.s || (int ? 1 : (hi - lo) / 100), nt); } }
    return `<div class="px-ctl">${h}</div>`; }
  const gtBtns = L => L.map(x => `<button data-gtr="${x.n}" class="${(trClip() || {}).tr === 'gl:' + x.n ? 'on' : ''}"><canvas data-gtth="${x.n}" width="120" height="160"></canvas><span translate="no">${nice(x.n)}</span></button>`).join('');
  const gtFind = () => { const w = gtQ.toLowerCase().split(/\s+/).filter(Boolean); return w.length ? GT.list.filter(x => { const s = (x.n + ' ' + nice(x.n) + ' ' + x.c.join(' ')).toLowerCase(); return w.every(q => s.includes(q)); }) : GT.list.filter(x => gtCat === 'all' || x.c.includes(gtCat)); };
  const pxBtns = cur0 => PXS.map(([k, n]) => `<button data-pxs="${k}" class="${cur0 === k ? 'on' : ''}"><canvas data-pxth="${k}" width="120" height="160"></canvas><span>${n}</span></button>`).join('');
  function needGT(){ if(GT.list.length) return false; loadGT().then(() => { if(cur === 'tr' || cur === 'pix') view(cur); }).catch(() => say('ما قدرت أحمّل المكتبة، تأكد من النت')); return true; }
  function trPanel(c){ const tc = trClip(), v = tc ? tc.tr : 'none'; const w = needGT();
    return trNote() + `<div class="ed-chips">${TRS.map(([n, l]) => `<button data-tr="${n}" class="${v === n ? 'on' : ''}">${l}</button>`).join('')}</div>` + (tc && /^gl:/.test(v) ? gtCtl(tc) : tc && v === 'px' ? pxCtl(tc.tp) : '')
      + `<div class="ed-chips sm">${GCATS.map(([k, n]) => `<button data-gcat="${k}" class="${k === gtCat ? 'on' : ''}">${n}</button>`).join('')}</div><div class="ed-gq">${ic('find')}<input type="search" data-gtq value="${esc(gtQ)}" placeholder="ابحث بكل الانتقالات" autocomplete="off" enterkeyhint="search"></div>` + (w ? '<p class="ed-scope">لحظة… أحمّل المكتبة</p>' : `<div class="ed-grid px">${gtBtns(gtFind())}</div>`); }
  const ioT = () => { const g = selItem(); return g && g.kind !== 'cap' ? g : selClip() || P.clips[ci]; };
  function pxPanel(c){ if(P.mode === 'photo') return ''; const g = selItem(); let h = `<div class="ed-chips px-tabs">${[['tr', 'انتقالات'], ['io', 'دخول وخروج'], ['mo', 'موشن']].map(([k, n]) => `<button data-pt="${k}" class="${k === pxTab ? 'on' : ''}">${n}</button>`).join('')}</div>`;
    if(pxTab === 'tr'){ const tc = trClip(), v = tc ? tc.tr : 'none', w = pxMore && needGT(); h += trNote() + `<div class="ed-chips sm"><button data-pmore="0" class="${pxMore ? '' : 'on'}">بكسل لقطة</button><button data-pmore="1" class="${pxMore ? 'on' : ''}">بكسل من المكتبة</button></div>`
        + (pxMore ? w ? '<p class="ed-scope">لحظة… أحمّل المكتبة</p>' : `<div class="px-strip">${gtBtns(GT.list.filter(x => x.c.includes('pixel')))}</div>` : `<div class="px-strip">${pxBtns(v === 'px' ? tc.tp.s : '')}</div>`) + (v === 'px' ? pxCtl(tc.tp) : /^gl:/.test(v) ? gtCtl(tc) : ''); }
    else if(pxTab === 'io'){ const o = ioT(), p = ioSide === 'out' ? o.po : o.pi || (ioSide === 'both' ? o.po : null);
      h += `<button data-padd class="pxadd">${ic('plus')}<span>أضف صورة أو فيديو</span></button><div class="ed-scope">${g ? 'على العنصر المختار' : selClip() ? 'على هالمقطع بس' : 'على المقطع اللي عليه الخط الأبيض'}</div><div class="ed-chips">${[['both', 'دخول وخروج'], ['in', 'دخول'], ['out', 'خروج']].map(([k, n]) => `<button data-pside="${k}" class="${k === ioSide ? 'on' : ''}${k === 'in' && o.pi || k === 'out' && o.po ? ' set' : ''}">${n}</button>`).join('')}</div><div class="px-strip">${pxBtns(p ? p.s : '')}</div>${p ? pxCtl(p, !g) : ''}`; }
    else { gCat = 'بكسل'; gQ = ''; h += `<div class="ed-grid">${gfxBtns()}</div>`; }
    return h; }
  // صور المعاينة: البكسل يتحرك قدامك، والمكتبة ترسم اللي ظاهر بس
  const thC = new Map(); let xJob = 0, xPair = '';
  function frameC(c, last){ const s = SRC[c.s], T = document.createElement('canvas'); T.width = 240; T.height = 320; const x = T.getContext('2d'); let im = s.kind === 'img' ? s.el : null, w = s.w, h = s.h; if(!im && s.th.length){ const tt = last ? c.out - .1 : c.in + .1; let b = s.th[0]; for(const q of s.th) if(Math.abs(q.t - tt) < Math.abs(b.t - tt)) b = q; im = b.c; w = im.width; h = im.height; } x.fillStyle = '#17323B'; x.fillRect(0, 0, 240, 320); if(im){ const r = Math.max(240 / w, 320 / h); try{ x.drawImage(im, 120 - w * r / 2, 160 - h * r / 2, w * r, h * r); }catch(e){} } return T; }
  function pairUp(){ const L = lab(); if(!L || !P.clips.length) return null; const io = cur === 'pix' && pxTab === 'io', i = selClip() ? sel.i : io ? ci : 1, b = P.clips[Math.min(i, P.clips.length - 1)], a = io ? b : P.clips[Math.max(0, i - 1)]; const key = [a.id, b.id, io, SRC[a.s].th.length > 0, SRC[b.s].th.length > 0].join(); if(key !== xPair){ xPair = key; thC.clear(); let A = frameC(a, 1), B = frameC(b); if(!io && a === b){ const x = B.getContext('2d'), g = x.createLinearGradient(0, 0, 240, 320); g.addColorStop(0, '#E99320'); g.addColorStop(1, '#17323B'); x.fillStyle = g; x.fillRect(0, 0, 240, 320); } L.pair(A, B); } return L; }
  async function xThumbs(){ const job = ++xJob; await idle(60); if(job !== xJob) return; if(cur === 'pix' && pxTab === 'mo') return gfxThumbs(); const L = pairUp(); if(!L) return;
    const seen = new Set(), sc = panel.querySelector('.px-strip'); const io = new IntersectionObserver(es => es.forEach(q => q.isIntersecting ? seen.add(q.target) : seen.delete(q.target)), {root:null, rootMargin:'60px'}); panel.querySelectorAll('[data-pxth],[data-gtth]').forEach(el => io.observe(el));
    const kind = cur === 'pix' && pxTab === 'io' ? ioSide === 'out' ? 'px-out' : 'px-in' : 'px', T0 = performance.now(), DEF = {}; let lastA = 0;
    while(job === xJob && !panel.hidden && (cur === 'tr' || cur === 'pix')){ await new Promise(r => requestAnimationFrame(r)); if(playing || exporting) continue; const now = performance.now(); let n = 0, busy = false;
      for(const el of seen){ const g = el.dataset.gtth; if(!g || el.dataset.ok) continue; busy = true; let im = thC.get(g); if(!im){ if(n++ > 0) break; im = document.createElement('canvas'); im.width = 120; im.height = 160; try{ im.getContext('2d').drawImage(L.thumb('g', clamp(GT.map[g].v || .5, .15, .8), g, 120, 160), 0, 0); }catch(er){ lqErr('gt ' + g, er); } thC.set(g, im); } el.getContext('2d').drawImage(im, 0, 0); el.dataset.ok = 1; }
      if(now - lastA > 70 && !busy){ lastA = now; for(const el of seen){ const s = el.dataset.pxth; if(!s) continue; const p = DEF[s] || (DEF[s] = {...pxNew(s), sd:7}), k = clamp((((now - T0) / 1900 + .45 + PXS.indexOf(PXI[s]) * .11) % 1) * 1.3 - .1, 0, 1); el.getContext('2d').drawImage(L.thumb(kind, k, p, 120, 160, now / 1000), 0, 0); } } }
    io.disconnect(); }
  // تطبيق انتقال على المقطع المختار أو كل القصات
  function setTr(v, tp, td){ const L = selClip() ? (sel.i > 0 ? [selClip()] : []) : P.clips.slice(1); if(!L.length){ say(P.clips.length > 1 ? 'أول مقطع ما قبله انتقال. اختار مقطع ثاني' : 'أضف مقطع ثاني عشان تحط انتقال'); return false; } L.forEach(x => { x.tr = v; if(tp) x.tp = {...tp}; else delete x.tp; if(td) x.td = td; }); dirtyF = true; commit(); renderTL(); return true; }
  let pvT = 0; function pvStop(at){ clearTimeout(pvT); const f = () => { if(!playing) return; if(t >= at) return pause(); pvT = setTimeout(f, 40); }; pvT = setTimeout(f, 60); }
  function pvTr(){ const j = selClip() ? sel.i : 1, c = P.clips[j]; if(!c || !j) return; const s = starts()[j], D = isX(c) ? c.td || .8 : .5; pause(); seek(Math.max(0, s - D / 2 - .35)); play(); pvStop(s + D / 2 + .45); }
  function pvIO(){ const o = ioT(), clip = !o.type, s = clip ? starts()[P.clips.indexOf(o)] : o.at, L = clip ? dur(o) : o.dur; pause(); if(ioSide === 'out' && o.po){ seek(Math.max(0, s + L - o.po.d - .3)); play(); pvStop(s + L - .06); } else if(o.pi){ seek(Math.max(0, s)); play(); pvStop(s + o.pi.d + .5); } }
  // المقاسات اللي تنعدل الحين: انتقال البكسل، أو الدخول/الخروج
  function pxEdit(fn){ if(cur === 'tr' || pxTab === 'tr'){ (selClip() ? [selClip()] : P.clips.slice(1)).forEach(x => { if(x.tr === 'px'){ fn(x.tp); x.td = x.tp.d; } }); } else { const o = ioT(); if(ioSide !== 'out' && o.pi) fn(o.pi); if(ioSide !== 'in' && o.po) fn(o.po); } dirtyF = true; }
  function pxInput(el, v, o){ const k = el.dataset.pk; if(k === 'td'){ const d = v2d(v); (selClip() ? [selClip()] : P.clips.slice(1)).forEach(x => { if(/^gl:/.test(x.tr)) x.td = d; }); o.textContent = d.toFixed(2) + 's'; }
    else if(k.startsWith('g:')){ const [, m, i] = k.split(':'); (selClip() ? [selClip()] : P.clips.slice(1)).forEach(x => { const g = /^gl:/.test(x.tr) && GT.map[x.tr.slice(3)]; if(!g || !g.p[m]) return; const pr = x.tp = {...x.tp}, q = g.p[m]; if(el.type === 'color'){ const n = parseInt(v.slice(1), 16), a = [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; pr[m] = q.d.length > 3 ? [...a, (pr[m] || q.d)[3]] : a; } else if(i !== undefined){ const a = [...(pr[m] || q.d)]; a[i] = +v; pr[m] = a; } else pr[m] = el.type === 'checkbox' ? (v ? 1 : 0) : +v; }); if(o && o.tagName === 'OUTPUT') o.textContent = +(+v).toFixed(2); }
    else { const w = k === 'd' ? v2d(v) : v; pxEdit(p => { p[k] = w; if(k === 'd' || k === 'z') p['u' + k] = 1; }); if(o && o.tagName === 'OUTPUT') o.textContent = k === 'd' ? w.toFixed(2) + 's' : w; if(k === 'd' && pxTab === 'io') renderTL(); }
    dirtyF = true; cTm(); }
  panel.addEventListener('change', e => { if(!e.target.dataset.pk) return; cur === 'tr' || pxTab === 'tr' ? pvTr() : pvIO(); });
  function pxClick(d){
    if(d.pt){ pxTab = d.pt; view('pix'); panel.scrollTop = 0; return; } if(d.pside){ ioSide = d.pside; return view('pix'); } if(d.pmore){ pxMore = d.pmore === '1'; return view('pix'); }
    if('padd' in d){ $('#fOv').click(); return; }
    if(d.gcat){ gtCat = d.gcat; gtQ = ''; return view('tr'); }
    if(d.gtr){ const tc = trClip(), v = 'gl:' + d.gtr; if(tc && tc.tr === v){ setTr('none'); pause(); return view(cur); } if(setTr(v, {}, tc && isX(tc) ? tc.td : .9)) pvTr(); return view(cur); }
    if(d.pxs){ if(pxTab === 'tr' || cur === 'tr'){ const tc = trClip(); if(tc && tc.tr === 'px' && tc.tp.s === d.pxs){ setTr('none'); pause(); return view(cur); } const p = pxNew(d.pxs, tc && tc.tr === 'px' ? tc.tp : null); if(setTr('px', p, p.d)) pvTr(); return view(cur); }
      const o = ioT(), I = ioSide !== 'out', O = ioSide !== 'in', on = (!I || o.pi && o.pi.s === d.pxs) && (!O || o.po && o.po.s === d.pxs); if(on){ if(I) delete o.pi; if(O) delete o.po; pause(); } else { if(I) o.pi = pxNew(d.pxs, o.pi); if(O){ o.po = pxNew(d.pxs, o.po || o.pi); if(I){ o.po.d = o.pi.d; o.po.z = o.pi.z; } } }
      dirtyF = true; commit(); renderTL(); if(!on) pvIO(); return view('pix'); }
    if(d.pd !== undefined){ pxEdit(p => p.dir = +d.pd); } else if(d.psh !== undefined){ pxEdit(p => p.sh = p.sh === +d.psh ? 0 : +d.psh); } else if(d.ppal){ const q = PALS.find(x => x[0] === d.ppal); pxEdit(p => { p.c1 = q[2]; p.c2 = q[3]; p.c3 = q[4]; }); } else return false;
    commit(); cur === 'tr' || pxTab === 'tr' ? pvTr() : pvIO(); view(cur); }
  // صورة أو فيديو فوق المونتاج، ويدخل ويطلع بكسل
  $('#fOv').onchange = async e => { const fs = [...e.target.files]; e.target.value = ''; if(!fs.length) return; if(!P.clips.length) return; pause(); say('لحظة… أجهز الملفات'); let at0 = Math.min(t, Math.max(0, total() - 1)), g = null;
    for(const f of fs){ const s = await loadSrc(f); if(!s){ say('ما قدرت أفتح ' + f.name); continue; } s.ov = true; g = G.make('px_media', at0); g.p.src = s.id; g.dur = Math.max(.6, Math.min(s.kind === 'vid' ? s.dur : 4, total() - at0)); if(s.h > s.w * 1.4) g.p.w = 620; g.pi = pxNew('neon'); g.po = pxNew('neon'); P.items.push(g); at0 = Math.min(at0 + .3, Math.max(0, total() - .6)); }
    if(!g) return; sel = {k:'item', id:g.id}; ioSide = 'both'; pxTab = 'io'; say(''); commit(); renderTL(); tool(); view('pix'); pvIO(); };
  let gQ = '', gqT = 0;
  const norm = s => String(s).toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  function gfxBtns(){ const cs = cats(), w = norm(gQ).split(/\s+/).filter(Boolean); let L = cs.get(gCat) || [];
    if(w.length) L = [...cs.values()].flat().filter(k => { const d = G.TYPES[k], s = norm(d.name + ' ' + d.cat + ' ' + window.lqT(d.name) + ' ' + window.lqT(d.cat)); return w.every(x => s.includes(x)); }).slice(0, 120);
    return L.length ? L.map(tk => { const d = G.TYPES[tk]; return `<button data-gt="${tk}" class="${tk === lastGt && P.items.some(x => x.id === lastGid) ? 'on' : ''}"><canvas data-gth="${tk}" width="200" height="200"></canvas><span>${esc(d.name)}</span></button>`; }).join('') : '<p class="ed-scope">ما لقيت تصميم بهالاسم</p>'; }
  const cats = () => { const s = new Map([['سيارتي', []]]); [...LIB].forEach(k => { const d = G.TYPES[k]; if(HIDE_T.has(k) || d.sc) return; if(P.mode === 'photo' && (d.full || d.cat === 'انتقالات')) return; if(!s.has(d.cat)) s.set(d.cat, []); s.get(d.cat).push(k); }); if(!s.get('سيارتي').length) s.delete('سيارتي'); return s; };
  imgReady.then(() => { if(P && P.clips && P.clips.length) render(); });
  function carsChanged(){ [...gCache.keys()].forEach(k => { if(isCarT(k)) gCache.delete(k); }); dirtyF = true; }
  GAR.ready.then(() => { carsChanged(); if(cur === 'motion') view('motion'); });
  $('#fCar').onchange = async e => { const f = e.target.files[0], to = carFor; e.target.value = ''; if(!f || !to) return; say('جاري تجهيز الصورة…'); let r = null; try{ r = to.v ? await GAR.addView(to.id, to.v, f) : await GAR.addCar(f); }catch(er){ lqErr('car', er); }
    if(!r){ say('ما قدرت أفتح الصورة'); return; } if(!to.v && to.to && to.to !== 'now'){ const g = selItem(); if(g){ g.p[to.to] = r.id; commit(); } } else if(!to.v) garOpen = true; carsChanged(); view(cur); say(r.state === 'solid' ? 'الصورة فيها خلفية. اختار PNG بدون خلفية' : r.kept ? 'انضافت السيارة' : 'انضافت، بس ما انحفظت للمرة الجاية'); };
  $('#fPic').onchange = e => { const f = e.target.files[0], g = selItem(), k = picFor; e.target.value = ''; if(!f || !g) return; const i = new Image(), id = 'pic:' + uid(); PICS[id] = ST.putMedia(f).then(m => (PICS[id] = m)).catch(() => null); i.onload = () => { G.IMG[id] = i; g.p[k] = id; dirtyF = true; commit(); view(cur); }; i.onerror = () => say('ما قدرت أفتح الصورة'); i.src = URL.createObjectURL(f); };
  function view(k){ cur = k; root.classList.toggle('pnl', !!k && !['time', 'sfx', 'sfxpick', 'svol', 'mvol', 'caps'].includes(k)); tools.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === k)); if(!k){ panel.hidden = true; layout(); tlUser = false; syncUI(); return; }
    const c = target(); if(!c && k !== 'bg') return; let h = '';
    if(k === 'adj') h = scope() + colorPanel(c);
    else if(k === 'crop'){ const X = xfOf(c), d = XF.find(a => a[0] === xfK), lab = v => xfK === 'z' ? (100 + v) + '%' : xfK === 'r' ? v + '°' : v;
      h = scope() + `<div class="ed-chips">${XF.map(([n, l]) => `<button data-xf="${n}" class="${n === xfK ? 'on' : ''}${X[n] ? ' set' : ''}">${l}</button>`).join('')}<button data-rst="xf" class="rst">تصفير</button></div>` + slider(X[xfK], d[2], d[3], lab(X[xfK])); }
    else if(k === 'fx') h = scope() + `<div class="ed-chips">${FX.map(([n, l]) => `<button data-fx="${n}" class="${n === fxK ? 'on' : ''}${c.fx[n] ? ' set' : ''}">${l}</button>`).join('')}<button data-rst="fx" class="rst">بدون</button></div>` + slider(c.fx[fxK], 0, 100, c.fx[fxK]);
    else if(k === 'lut') h = scope() + lutPanel(c);
    else if(k === 'bg') h = `<div class="ed-scope">${P.clips.length ? 'تنضاف بعد المقطع اللي عليه الخط الأبيض' : 'اختار خلفية وتبدأ عليها المشروع'}</div><div class="ed-grid bgs">${BGS.map(([k2, n]) => `<button data-bg="${k2}" class="${lastBg && lastBg.k === k2 && P.clips.some(x => x.s === lastBg.s) ? 'on' : ''}"><canvas data-bgth="${k2}" width="216" height="384"></canvas><span>${n}</span></button>`).join('')}</div>`;
    else if(k === 'tr') h = trPanel(c);
    else if(k === 'pix') h = pxPanel(c);
    else if(k === 'speed') h = `<div class="ed-chips">${SPEEDS.map(s => `<button data-sp="${s}" class="${c.sp === s ? 'on' : ''}">${s}x</button>`).join('')}</div>`;
    else if(k === 'vol') h = `<div class="ed-chips"><button data-mute class="${c.vol === 0 ? 'on' : ''}">كتم الصوت</button></div>` + slider(Math.round(c.vol * 100), 0, 200, Math.round(c.vol * 100) + '%', 'vol');
    else if(k === 'mv') h = `<div class="ed-scope">حركة الكاميرا على المقطع (أحلى شي على الصور)</div><div class="ed-chips">${MOVES.map(([n, l]) => `<button data-mv="${n}" class="${c.mv === n ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    else if(k === 'ratio') h = `<div class="ed-chips">${RATIOS.map(([n, l]) => `<button data-rt="${n}" class="${P.ratio === n ? 'on' : ''}">${l}</button>`).join('')}</div><div class="ed-chips"><button data-fit="cover" class="${P.fit === 'cover' ? 'on' : ''}">ملء الإطار</button><button data-fit="contain" class="${P.fit === 'contain' ? 'on' : ''}">كامل بدون قص</button></div>`;
    else if(k === 'motion'){ const cs = cats(); if(!gCat || !cs.has(gCat)) gCat = [...cs.keys()][0];
      h = `<div class="ed-chips sm">${[...cs.keys()].map(n => `<button data-gc="${esc(n)}" class="${n === gCat ? 'on' : ''}">${esc(n)}</button>`).join('')}</div>${gCat === 'سيارتي' ? carStrip(G.CARNOW, 'now') + (garOpen && G.CARS[G.CARNOW] ? garageForm(G.CARNOW) : '') : ''}<div class="ed-gq">${ic('find')}<input type="search" data-gq value="${esc(gQ)}" placeholder="ابحث بكل التصاميم" autocomplete="off" enterkeyhint="search"></div><div class="ed-grid">${gfxBtns()}</div>`; }
    else if(k === 'scopy') h = scopyView();
    else if(k === 'carp'){ const g = selItem(); if(!g) return view(''); h = carForm(g); }
    else if(k === 'edit'){ const g = selItem(); if(!g) return view(''); h = itemForm(g);
      // الخط الأبيض بمكان ما يبان فيه التصميم؟ نوديه لوقت يكون فيه واضح عشان تشوف تعديلك
      const v = g.at + Math.min(g.dur * .55, 1.5); if(!playing && P.mode !== 'photo' && (panel.dataset.v !== 'edit' || panel.hidden || t < g.at + .3) && (t < v || t > g.at + g.dur - .4)) seek(Math.min(v, total())); }
    else if(k === 'time'){ const g = selItem(); if(!g) return view(''); h = `<div class="ed-row"><label>يبدأ</label>${slider(Math.round(g.at * 10), 0, Math.round(total() * 10), fmt(g.at), 'at')}</div><div class="ed-row"><label>المدة</label>${slider(Math.round(g.dur * 10), 3, Math.max(30, Math.round(total() * 10)), g.dur.toFixed(1) + ' ث', 'dur')}</div><div class="ed-chips"><button data-here>يبدأ عند الخط الأبيض</button></div>`; }
    else if(k === 'caps') h = capAllBox() + `<button class="ed-bigai" data-capai ${asrBusy ? 'disabled' : ''}>${ic('cc')}<span><b>اسمع الفيديو واكتب الكابشن</b><small>يسمع الكلام ويكتبه بوقته، بدون ما تكتب شي</small></span></button>
        ${asrBusy ? apBox() + '<div class="ed-chips"><button data-capstop>إلغاء</button></div>' : ''}
        ${P.clips.length > 1 ? `<div class="ed-row"><label>على</label><select id="asrScope">${[['all', 'كل الفيديوات'], ['sel', 'الفيديو المحدد']].map(([v, l]) => `<option value="${v}" ${v === asrScope ? 'selected' : ''}>${l}</option>`).join('')}</select></div>` : ''}
        <div class="ed-row"><label>لغة الكلام</label><select id="asrLang">${[['arabic', 'العربية'], ['english', 'English'], ['auto', 'تلقائي']].map(([v, l]) => `<option value="${v}" ${v === asrLang ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="ed-row"><label>كلمات بكل جملة</label><select id="capPer">${[1, 2, 3, 4, 5, 6].map(n => `<option ${n === capPerV ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <p class="ed-note">كل شي يصير على جهازك. أول مرة بس يحمّل الذكاء الاصطناعي (حوالي ${ASR_M === 'base' ? 80 : 250} ميقا)، خل الجوال على واي فاي.</p>
        ${capMan ? `<div class="ed-sub">اكتبه بنفسك</div><textarea class="ed-ta" id="capTxt" rows="4" placeholder="مثال: هلا والله، اليوم بوريكم أحلى مكان كشتة…">${esc(capDraft)}</textarea>
        <div class="ed-chips"><button data-capgo="all">وزّع على الفيديو كامل</button><button data-capgo="here">من الخط الأبيض لين النهاية</button></div>` : '<div class="ed-chips"><button data-capman>أبي أكتب الكلام بنفسي</button></div>'}` + capStyleForm();
    else if(k === 'capst') h = capStyleForm();
    else if(k === 'capedit'){ const g = selItem(); h = `<textarea class="ed-ta" data-capt rows="2">${esc(g.text)}</textarea>`; }
    else if((k === 'sfx' || k === 'sfxpick') && !SLIB.items.length) h = `<div class="ed-scope">مكتبة SFX فاضية الحين. بتنضاف فيها أصوات حقيقية مسجلة.</div>`;
    else if(k === 'sfx' || k === 'sfxpick'){ const s = sel && sel.k === 'sfx' ? sfxOf(sel.id) : null;
      h = `<div class="ed-scope">${s ? 'اضغط على صوت عشان تبدله' : 'اضغط على صوت تسمعه، وبعدها «حطه هني» يحطه عند الخط الأبيض'}</div><div class="ed-chips">${SLIB.cats.map(([c, n]) => `<button data-sfc="${c}" class="${c === sfxCat ? 'on' : ''}">${n}</button>`).join('')}</div><div class="ed-sfl">${SLIB.items.filter(x => x.c === sfxCat).map(x => `<button data-sf="${x.k}" class="${(s ? s.name : sfxPick) === x.k ? 'on' : ''}">${ic('vol')}<span>${esc(x.n)}</span></button>`).join('')}</div>${s || !sfxPick ? '' : '<div class="ed-chips"><button data-sfadd class="pri">حطه هني</button></div>'}`; }
    else if(k === 'svol'){ const s = sfxOf(sel.id); h = slider(Math.round(s.vol * 100), 0, 150, Math.round(s.vol * 100) + '%', 'svol'); }
    else if(k === 'mvol'){ if(!P.music) return view(''); h = `<div class="ed-scope">${esc(P.music.name)} · تختفي تدريجياً آخر ثانية ونص</div>` + slider(Math.round(P.music.vol * 100), 0, 150, Math.round(P.music.vol * 100) + '%', 'mvol'); }
    // نفس اللوحة ترجع ترسم: نحفظ مكان كل قائمة (فوق/تحت ويمين/يسار) عشان ما ترجع لأولها
    const same = panel.dataset.v === k && !panel.hidden, sc = [];
    if(same){ sc.push(['', panel.scrollTop, 0, 0]); panel.querySelectorAll('*').forEach((el, i) => { if(el.scrollLeft || el.scrollTop) sc.push([el.className + '|' + i + '|' + el.childElementCount, el.scrollTop, el.scrollLeft]); }); }
    const ph = toolList().find(x => x[0] === k) || MAIN_V.find(x => x[0] === k) || (k === 'sfxpick' ? ['', '', 'SFX'] : k === 'mvol' ? ['', '', 'موسيقى'] : ['', '', '']);
    panel.querySelectorAll('canvas').forEach(k => { k.width = k.height = 0; });
    panel.innerHTML = `<div class="ed-ph"><b>${ph[2]}</b><button data-pclose aria-label="إغلاق">${ic('x')}</button></div>` + h; panel.dataset.v = k; panel.hidden = false; layout(); if(k === 'tr' || k === 'pix') xThumbs();
    panel.querySelectorAll('canvas[data-bgth]').forEach(cv2 => BGS.find(x => x[0] === cv2.dataset.bgth)[2](cv2.getContext('2d'), cv2.width, cv2.height));
    if(same){ panel.scrollTop = sc[0][1]; const all = panel.querySelectorAll('*'); sc.slice(1).forEach(([key, t, l]) => { const i = +key.split('|')[1], el = all[i]; if(el && el.className + '|' + i + '|' + el.childElementCount === key){ el.scrollTop = t; el.scrollLeft = l; } }); } if(k === 'lut') lutThumbs(); if(k === 'motion'){ gfxThumbs(); wheelsView(); } if(k === 'caps' || k === 'capst') capThumbs(); if(k === 'scopy'){ if(scTab === 'cap') capThumbs(); if(scTab === 'gfx') gfxThumbs(); } }

  // معاينة كل قالب موشن: يترسم فوق اللقطة الحالية بنص مدته، عشان تشوفه قبل لا تختاره
  let gJob = 0, gIO = null, lastGt = '', lastGid = null; const gCache = new Map(); const HIDE_T = new Set(HIDE_TYPES);
  async function gfxThumbs(){ const job = ++gJob, W = 360, H = 640, T = 200;
    if(P.clips.length) render(); // الكانفس ممكن انمسح لما تغيّر حجمه
    const bg = document.createElement('canvas'); bg.width = W; bg.height = H; const b = bg.getContext('2d'); b.fillStyle = '#132B35'; b.fillRect(0, 0, W, H);
    if(glc.width && P.clips.length){ const r = glc.width / glc.height, R = W / H; let sw = glc.width, sh = glc.height; if(r > R) sw = sh * R; else sh = sw / R; try{ b.drawImage(glc, (glc.width - sw) / 2, (glc.height - sh) / 2, sw, sh, 0, 0, W, H); }catch(e){} b.fillStyle = 'rgba(5,12,14,.25)'; b.fillRect(0, 0, W, H); }
    const off = document.createElement('canvas'); off.width = W; off.height = H; const o = off.getContext('2d', {willReadFrequently:true});
    const els = [...panel.querySelectorAll('canvas[data-gth]')]; await imgReady; if(job !== gJob) return;
    // نرسم بس اللي ظاهر قدامك (وشوي تحته)، والباقي لين توصله. يخفف على الآيفون
    const q = []; let busy = false; if(gIO) gIO.disconnect();
    gIO = new IntersectionObserver(es => { es.forEach(e => { if(e.isIntersecting && !q.includes(e.target)) q.push(e.target); else if(!e.isIntersecting){ const i = q.indexOf(e.target); if(i >= 0) q.splice(i, 1); } }); run(); }, {root:null, rootMargin:'260px'});
    els.forEach(el => { const cc = gCache.get(el.dataset.gth); if(cc) el.getContext('2d').drawImage(cc, 0, 0); else gIO.observe(el); });
    async function run(){ if(busy) return; busy = true; let i = 0; while(q.length){ if(job !== gJob){ gIO && 0; break; } const el = q.shift(); if(!el.isConnected || gCache.has(el.dataset.gth)) continue; gIO.unobserve(el); if(G.TYPES[el.dataset.gth].cat === 'خرائط' && G.MAPS && !G.MAPS.ready){ try{ await G.MAPS.load(); }catch(e){} if(job !== gJob) break; }
      const fs = Object.entries(G.TYPES[el.dataset.gth].def || {}).filter(([k, v]) => /font/i.test(k) && typeof v === 'string' && G.H.WEIGHTS[v]).map(x => x[1]); await Promise.all(['Tajawal', 'Rubik', 'Changa', ...fs].map(loadFont)); if(job !== gJob) break;
      try{ one(el); }catch(e){ lqErr('thumb', e); } if(++i % 4 === 0) await new Promise(r => setTimeout(r, 0)); } busy = false; }
    function one(el){ const g = G.make(el.dataset.gth, 0), d = G.TYPES[el.dataset.gth]; Object.assign(g.p, d.tp);
      o.clearRect(0, 0, W, H); drawG(o, g, W, H, d.tt ? d.tt : d.cat === 'انتقالات' ? g.dur * .3 : Math.min(g.dur * .55, 1.5), unit(W, H));
      // نلقى حدود العنصر ونقرّب عليه، عشان يبان واضح بالمعاينة
      const a = o.getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = -1, y1 = -1;
      for(let y = 0; y < H; y += 2) for(let x = 0; x < W; x += 2) if(a[(y * W + x) * 4 + 3] > 16){ if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
      let rx = 0, ry = 0, rw = W, rh = W; // افتراضي: مربع بالنص
      if(x1 < 0) ry = (H - W) / 2; else { const pad = 18, bw = x1 - x0 + pad * 2, bh = y1 - y0 + pad * 2; const side = Math.min(H, Math.max(bw, bh, W * .42)); rw = Math.min(W, side); rh = side;
        rx = clamp((x0 + x1) / 2 - rw / 2, 0, W - rw); ry = clamp((y0 + y1) / 2 - rh / 2, 0, H - rh); }
      const k = Math.min(T / rw, T / rh), dw = rw * k, dh = rh * k, dx = (T - dw) / 2, dy = (T - dh) / 2, x = el.getContext('2d');
      x.fillStyle = '#0b1a20'; x.fillRect(0, 0, T, T); x.drawImage(bg, rx, ry, rw, rh, dx, dy, dw, dh); x.drawImage(off, rx, ry, rw, rh, dx, dy, dw, dh);
      const cp = document.createElement('canvas'); cp.width = T; cp.height = T; cp.getContext('2d').drawImage(el, 0, 0); gCache.set(el.dataset.gth, cp); if(gCache.size > 220) gCache.delete(gCache.keys().next().value); } }

  // أقسام الـ LUTs: درون، سوني S-Log3، آيفون Log، آيفون عادي، والتحويل الأساسي لكل شركة
  const LCATS = [['drone', 'Drone LUTs', ['m4p_dlogm', 'm4p_dlog', 'm4p_dlogv', 'mini4p_dlogm', 'dlog']], ['osmo', 'DJI Osmo', ['op3_dlogm', 'oa6_dlogm']], ['slog', 'Sony S-Log3', ['slog3c', 'slog3']], ['ilog', 'iPhone Log', ['applelog']], ['iphone', 'iPhone LUTs', null], ['conv', 'Log → Rec.709', null], ['mine', 'ملفاتي', null]];
  const CAT_NOTE = {drone:'للتصوير بـ D-Log. التحويل الأساسي أول وحدة، والباقي ستايلات مبنية فوقه. فيها لوتات DJI الرسمية لماڤيك 4 برو (D-Log M وD-Log وVivid) وميني 4 برو (D-Log M).',
    slog:'للتصوير بـ S-Log3. اختار Cine أو Gamut3 حسب إعداد كاميرتك، وصوّر +1 إلى +2 ستوب.', ilog:'للتصوير بـ Apple Log (آيفون 15 برو وأحدث). أول وحدة تحويل نظيف، والباقي ستايلات.',
    iphone:'للتصوير العادي من الآيفون أو أي جوال (مو Log).', conv:'التحويل الأساسي من Log كل شركة إلى Rec.709، من المعادلات الرسمية. استخدمه كبداية وبعدين عدّل الألوان.'};
  const nameOfCv = k => { const x = CVI.find(p => p.k === k); return x ? x.n : k; };
  // قسم Color الاحترافي: Light · Color · Wheels · HSL · Detail
  function colorPanel(c){ const W = c.cw || (c.cw = zeroW()), HV = c.hsl || (c.hsl = zeroH());
    const tabSet = t => t[2] ? t[2].some(k => c.g[k]) : t[0] === 'wheels' ? Object.values(W).some(p => p[0] || p[1]) : HV.some(v => v);
    let h = `<div class="ed-chips">${CTABS.map(t => `<button data-ctab="${t[0]}" class="${t[0] === colTab ? 'on' : ''}${tabSet(t) ? ' set' : ''}">${t[1]}</button>`).join('')}<button data-crst class="rst">Reset</button></div>`;
    const row = (lab, val, min, key, cls = '') => `<div class="cg-row"><label>${lab}</label><input type="range" class="${cls}" min="${min}" max="100" value="${val}" ${key}><output>${val > 0 ? '+' + val : val}</output></div>`;
    const tab = CTABS.find(t => t[0] === colTab);
    if(tab[2]) h += `<div class="cg">${tab[2].map(k => { const a = ADJ.find(x => x[0] === k); return row(a[1], c.g[k], a[2], `data-g="${k}"`, 'tr-' + k); }).join('')}</div>`;
    else if(colTab === 'wheels') h += `<div class="cw-row">${WHEELS.map(([k, n]) => { const p = W[k]; return `<div class="cw-it"><div class="cw" data-cw="${k}"><i style="left:${50 + p[0] * 50}%;top:${50 + p[1] * 50}%"></i></div><span>${n}</span></div>`; }).join('')}</div><p class="ed-scope">Drag the dot to tint · double-tap a wheel to reset</p>`;
    else { h += `<div class="hsl-c">${HSLC.map(([n, col], i) => `<button data-hsli="${i}" class="${i === hslI ? 'on' : ''}${HV[i] || HV[8 + i] || HV[16 + i] ? ' set' : ''}" style="--hc:${col}" aria-label="${n}"></button>`).join('')}</div><div class="cg">`
      + row('Hue', HV[hslI], -100, `data-hsl="${hslI}"`, 'tr-hue') + row('Saturation', HV[8 + hslI], -100, `data-hsl="${8 + hslI}"`, 'tr-hs') + row('Luminance', HV[16 + hslI], -100, `data-hsl="${16 + hslI}"`, 'tr-hl') + `</div>`; }
    return h; }
  function lutPanel(c){ const cat = LCATS.find(x => x[0] === lutCat) || LCATS[3]; let h = `<div class="ed-chips">${LCATS.map(([k, n]) => `<button data-lc="${k}" class="${k === lutCat ? 'on' : ''}">${n}</button>`).join('')}<button data-lmulti class="stk${lutMulti ? ' on' : ''}" translate="no">${ic('plus')}Stack</button></div>`;
    const stl = stList(c.lut), item = (key, name, extra = '') => `<button class="ed-lt${(lutMulti ? stl.includes(key) : c.lut === key) ? ' on' : ''}" data-lut="${key}">${lutMulti && stl.includes(key) ? `<b class="st-n">${stl.indexOf(key) + 1}</b>` : ''}<canvas data-th="${key}" width="${pad() ? 96 : 64}" height="${pad() ? 120 : 80}"></canvas><span>${esc(name)}</span>${extra}</button>`;
    let note = '';
    if(lutCat === 'mine') h += `<div class="ed-luts"><button class="ed-lt imp" data-imp>${ic('up')}<span>رفع .cube</span></button>${CUBES.map(x => `<button class="ed-lt${c.lut === 'cube:' + x.id ? ' on' : ''}" data-lut="cube:${x.id}"><i class="cb">${x.n}³</i><span>${esc(x.name)}</span></button>`).join('')}</div>`, note = 'ارفع ملفات .cube من عندك (مثل لوتات DJI أو سوني الرسمية) وتنحفظ للمرة الجاية.';
    else if(lutCat === 'conv'){ const cos = [...new Set(CVI.map(p => p.co))]; if(!cos.includes(convCo)) convCo = cos[0] || '';
      h += `<div class="ed-chips sm">${cos.map(co => `<button data-co="${co}" class="${co === convCo ? 'on' : ''}">${co}</button>`).join('')}</div><div class="ed-luts">${item('none', 'الأصل')}${CVI.filter(p => p.co === convCo).map(p => item('cv:' + p.k, p.n)).join('')}</div>`;
      CVI.filter(p => p.co === convCo).forEach(p => loadCv(p.k)); }
    else { const looks = Object.keys(LOOKS).filter(x => x !== 'none' && (lutG === 'all' || LOOKS[x][1] === lutG));
      const groups = `<div class="ed-chips sm">${GROUPS.map(([g, n]) => `<button data-lg="${g}" class="${g === lutG ? 'on' : ''}">${n}</button>`).join('')}</div>`;
      if(!cat[2]) h += groups + `<div class="ed-luts">${item('none', 'الأصل')}${looks.map(x => item(x, LOOKS[x][0])).join('')}</div>`;
      else { const bases = cat[2].filter(b => !CVI.length || CVI.some(p => p.k === b)), base = bases.includes(lutBase[lutCat]) ? lutBase[lutCat] : bases[0]; lutBase[lutCat] = base; loadCv(base);
        if(bases.length > 1) h += `<div class="ed-chips sm">${bases.map(b => `<button data-lb="${b}" class="${b === base ? 'on' : ''}">${esc(nameOfCv(b))}</button>`).join('')}</div>`;
        const djiG = lutCat === 'osmo' ? [['op3_spring', 'DJI Spring Pro'], ['op3_summer', 'DJI Summer Pro'], ['op3_autumn', 'DJI Autumn Pro'], ['op3_winter', 'DJI Winter Pro']] : []; djiG.forEach(([k]) => loadCv(k));
        h += groups + `<div class="ed-luts">${item('none', 'الأصل (Log)')}${item('cv:' + base, 'Rec.709 أساسي')}${djiG.map(([k, n]) => item('st:cv:' + base + '|cv:' + k, n)).join('')}${looks.map(x => item('mx:' + base + ':' + x, LOOKS[x][0])).join('')}</div>`; } }
    // بدون شرح تحت كل LUT (طلب المستخدم)، بس تعليمة الرفع في «ملفاتي»
    return h + (note ? `<p class="ed-note">${note}</p>` : '') + (c.lut !== 'none' ? slider(Math.round(c.lk * 100), 0, 100, Math.round(c.lk * 100) + '%') : ''); }
  function applyTable(d, T, n){ const q = (n - 1) / 255; for(let i = 0; i < d.length; i += 4){ let fr = d[i] * q, fg = d[i + 1] * q, fb = d[i + 2] * q, ir = Math.min(n - 2, fr | 0), ig = Math.min(n - 2, fg | 0), ib = Math.min(n - 2, fb | 0); fr -= ir; fg -= ig; fb -= ib; let r = 0, g = 0, b = 0;
      for(let z = 0; z < 2; z++) for(let y = 0; y < 2; y++) for(let x = 0; x < 2; x++){ const w = (x ? fr : 1 - fr) * (y ? fg : 1 - fg) * (z ? fb : 1 - fb), j = (((ib + z) * n + ig + y) * n + ir + x) * 3; r += T[j] * w; g += T[j + 1] * w; b += T[j + 2] * w; } d[i] = r; d[i + 1] = g; d[i + 2] = b; } }

  // نموذج تعديل عنصر موشن: كل حقل من تعريف النوع
  function field([key, label, kind, a, b, st], val){ const nm = `data-f="${key}"`;
    if(kind === 'area') return `<div class="ed-row col"><label>${label}</label><textarea class="ed-ta" ${nm} rows="${String(val ?? '').split('\n').length + 1}">${esc(val)}</textarea></div>`;
    if(kind === 'text') return `<div class="ed-row"><label>${label}</label><input type="text" ${nm} value="${esc(val)}"></div>`;
    if(kind === 'num') return `<div class="ed-row"><label>${label}</label><input type="range" ${nm} min="${a}" max="${b}" step="${st || 1}" value="${val}"><output>${val}</output></div>`;
    if(kind === 'color') return `<div class="ed-row"><label>${label}</label><input type="color" ${nm} value="${esc(val)}"></div>`;
    if(kind === 'image') return `<div class="ed-row"><label>${label}</label><button class="ed-up" data-pic="${key}">${ic('up')}<span>${val && G.IMG[val] ? 'تغيير الصورة' : 'رفع صورة'}</span></button>${val && G.IMG[val] ? `<img class="ed-pv" src="${G.IMG[val].src}" alt="">` : ''}</div>`;
    if(kind === 'car') return `<div class="ed-row col"><label>${label}</label>${carStrip(val || '', key)}</div>`;
    if(kind === 'bool') return `<div class="ed-row"><label>${label}</label><input type="checkbox" ${nm} ${val ? 'checked' : ''}></div>`;
    if(kind === 'FONT') return `<div class="ed-row"><label>${label}</label><select ${nm}>${FONTS.map(f => `<option ${f === val ? 'selected' : ''} style="font-family:'${f}'">${f}</option>`).join('')}</select></div>`;
    if(kind === 'sel') return `<div class="ed-row"><label>${label}</label><select ${nm}>${Object.entries(a || {}).map(([v, l]) => `<option value="${esc(v)}" ${v == val ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div>`;
    return ''; }
  // ---------- السيارة: اختيار من الكراج + تحكم كامل بالصورة ----------
  let garOpen = false, carFor = null, picFor = null;
  function carStrip(val, to){ const now = to === 'now', ids = ['fj', ...Object.keys(G.CARS)], b = id => `<button class="ed-car${id === val ? ' on' : ''}" data-car="${id}" data-to="${to}" translate="no"><img src="${GAR.thumbURL(id)}" alt=""><span>${esc(id === 'fj' ? 'FJ Cruiser' : G.CARS[id].name)}</span></button>`;
    return `<div class="ed-cars">${now ? '' : `<button class="ed-car txt${val ? '' : ' on'}" data-car="" data-to="${to}"><span>سيارة الكراج</span></button>`}${ids.map(b).join('')}<button class="ed-car add" data-caradd data-to="${to}">${ic('plus')}<span>PNG</span></button></div>${now && G.CARS[val] ? `<div class="ed-chips sm"><button data-gar class="${garOpen ? 'on' : ''}">ضبط هالسيارة</button></div>` : ''}`; }
  const rng = (attr, label, v, a, b, st, unit = '') => `<div class="ed-row"><label>${label}</label><input type="range" ${attr} data-u="${unit}" min="${a}" max="${b}" step="${st}" value="${v}"><output>${v}${unit}</output></div>`;
  function garageForm(id){ const c = G.CARS[id], V = [['side', 'من الجنب'], ['front', 'من قدام'], ['top', 'من فوق']];
    return `<div class="ed-form gar"><div class="ed-row"><label>اسم السيارة</label><input type="text" data-gn value="${esc(c.name)}"></div>
      <div class="ed-chips">${V.map(([v, n]) => `<button data-gv="${v}" class="${c[v] ? 'set' : ''}">${ic(c[v] ? 'swap' : 'plus')}${n}</button>`).join('')}</div>
      ${c.side ? `<canvas class="ed-wheels" width="700" height="${Math.round(700 * Math.min(1, G.IMG[c.side].height / G.IMG[c.side].width))}"></canvas><p class="ed-note">حط الدايرتين على الكفرات عشان تلف صح، وخل مقدمة السيارة على اليسار.</p>
      <div class="ed-row"><label>اقلب الاتجاه</label><input type="checkbox" data-gt2="flip" ${c.flip ? 'checked' : ''}></div>
      ${rng('data-gt2="wf"', 'الكفر الأمامي', c.wf, .05, .5, .005)}${rng('data-gt2="wr"', 'الكفر الخلفي', c.wr, .5, .97, .005)}${rng('data-gt2="wy"', 'ارتفاع الكفر', c.wy, .4, 1, .005)}${rng('data-gt2="wrad"', 'حجم الكفر', c.wrad, .03, .2, .0025)}` : ''}
      <div class="ed-chips"><button data-gdel class="rst">حذف السيارة من الكراج</button></div></div>`; }
  function wheelsView(){ const cv2 = panel.querySelector('.ed-wheels'); if(!cv2) return; const c = G.CARS[G.CARNOW], i = G.IMG[c.side], x = cv2.getContext('2d'), W = cv2.width, H = cv2.height; x.clearRect(0, 0, W, H); x.save(); if(c.flip){ x.translate(W, 0); x.scale(-1, 1); } x.drawImage(i, 0, 0, W, H); x.restore();
    x.lineWidth = 5; [[c.wf, '#E99320'], [c.wr, '#7DA7A6']].forEach(([f, col]) => { x.strokeStyle = col; x.beginPath(); x.arc(f * W, c.wy * H, c.wrad * W, 0, Math.PI * 2); x.moveTo(f * W - 9, c.wy * H); x.lineTo(f * W + 9, c.wy * H); x.moveTo(f * W, c.wy * H - 9); x.lineTo(f * W, c.wy * H + 9); x.stroke(); }); }
  const CARF = [['مكان السيارة وحجمها', [['carZ', 'حجم السيارة', 20, 250, 1, 100, '%'], ['carX', 'يمين ويسار', -600, 600, 2, 0], ['carY', 'فوق وتحت', -600, 600, 2, 0], ['carR', 'الميلان', -45, 45, 1, 0, '°']]],
    ['ألوان السيارة', [['carHu', 'تغيير اللون', -180, 180, 1, 0, '°'], ['carSa', 'التشبع', -100, 100, 1, 0], ['carBr', 'الإضاءة', -60, 60, 1, 0], ['carCo', 'التباين', -60, 80, 1, 0], ['carOp', 'الشفافية', 5, 100, 1, 100, '%']]],
    ['الظل والحواف', [['carSh', 'قوة الظل', 0, 100, 1, 45, '%'], ['carOut', 'إطار ستيكر', 0, 40, 1, 0], ['carGl', 'توهج', 0, 60, 1, 0]]],
    ['الحركة', [['carSpin', 'دوران الكفرات', -20, 20, 1, 0], ['carBob', 'اهتزاز الماكينة', 0, 30, 1, 0]]]];
  function carForm(g){ const p = g.p, col = (k, l, d) => `<div class="ed-row"><label>${l}</label><input type="color" data-f="${k}" value="${p[k] || d}"></div>`;
    return `<div class="ed-form">${carStrip(p.car || '', 'car')}<div class="ed-row"><label>اقلب السيارة</label><input type="checkbox" data-f="carFlip" ${p.carFlip ? 'checked' : ''}></div>${CARF.map(([t2, L]) => `<div class="ed-sub">${t2}</div>` + L.map(([k, l, a, b, st, d, u]) => rng(`data-f="${k}"`, l, p[k] ?? d, a, b, st, u || '') + (k === 'carOut' ? col('carOutC', 'لون الإطار', '#FFFFFF') : k === 'carGl' ? col('carGlC', 'لون التوهج', '#E99320') : '')).join('')).join('')}<div class="ed-chips"><button data-carrst class="rst">تصفير</button></div></div>`; }
  // كل لون وخط ونص داخل التصميم (حتى اللي ما له خانة)، ومعاهم السماكة والزوايا والظل
  let edTab = 'txt';
  function deepForm(g, d){ const s = G.scan(g); if(!s) return {col:'', fnt:'', txt:'', shp:''}; const p = g.p, c = p.__c || {}, f = p.__f || {}, t0 = p.__t || {};
    const nm = x => x.kind === 't' ? `<i translate="no">${esc((x.txt || 'Aa').slice(0, 14))}</i>` : `<i>${x.kind === 's' ? 'ظل' : 'شكل'}</i>`;
    const fs = `<select data-z="f|*"><option value="">الأصلي</option>${FONTS.map(n => `<option ${n === f['*'] ? 'selected' : ''} style="font-family:'${n}'">${n}</option>`).join('')}</select>`;
    return {col:`<div class="ed-sub">ألوان جاهزة</div><div class="ed-pals">${G.PALS.map(([n, L], i) => `<button data-pal="${i}" class="${p.__pal === i ? 'on' : ''}"><b>${L.map(q => `<i style="background:${q}"></i>`).join('')}</b><span>${n}</span></button>`).join('')}</div>
      ${s.cols.length ? `<div class="ed-sub">كل ألوان التصميم</div><div class="ed-sws">${s.cols.map(x => `<label class="ed-sw${c[x.k] ? ' set' : ''}"><input type="color" data-z="c|${x.k}" value="${c[x.k] || x.hex}">${nm(x)}</label>`).join('')}</div>` : ''}`,
      fnt:`${s.fonts.length ? `<div class="ed-row"><label>خط التصميم كامل</label>${fs}</div>${s.fonts.length > 1 ? s.fonts.slice(0, 4).map(n => `<div class="ed-row"><label translate="no">${n}</label><select data-z="f|${n}"><option value="">الأصلي</option>${FONTS.map(m => `<option ${m === f[n] ? 'selected' : ''}>${m}</option>`).join('')}</select></div>`).join('') : ''}${rng('data-z="fs"', 'حجم كل الكتابة', p.__fs || 1, .5, 2, .05, 'x')}` : ''}`,
      txt:`${s.texts.map(x => `<div class="ed-row"><label translate="no">${esc(x.slice(0, 16))}</label><input type="text" data-z="t|${esc(x)}" value="${esc(t0[x] ?? x)}"></div>`).join('')}`,
      shp:`${rng('data-z="sx"', 'العرض', p.__sx || 1, .4, 2, .05, 'x')}${rng('data-z="sy"', 'الطول', p.__sy || 1, .4, 2, .05, 'x')}${rng('data-z="rd"', 'استدارة الزوايا', p.__rd ?? 1, 0, 3, .1, 'x')}${rng('data-z="lw"', 'سماكة الخطوط', p.__lw ?? 1, .2, 3, .1, 'x')}${rng('data-z="sh"', 'قوة الظل والتوهج', p.__sh ?? 1, 0, 3, .1, 'x')}
      `}; }
  function itemForm(g){ const d = G.TYPES[g.type]; if(!d) return ''; const p = Object.assign({}, d.def, g.p);
    const F = d.fields || [], D = deepForm(g, d), by = fn => F.filter(fn).map(f => field(f, p[f[0]])).join(''), col = f => f[2] === 'color', fnt = f => f[2] === 'FONT';
    const S = [['txt', 'المحتوى', (g.type === 'px_media' && SRC[g.p.src] && SRC[g.p.src].buf ? rng('data-c="vol"', 'العلو', g.vol ?? 1, 0, 1, .05) : '') + by(f => !col(f) && !fnt(f)) + D.txt], ['col', 'الألوان', by(col) + D.col], ['fnt', 'الخطوط', by(fnt) + D.fnt], ['shp', 'الشكل', D.shp], ['all', 'المكان والحركة', `${d.full ? '' : `${rng('data-c="x"', 'يمين ويسار', +(g.x).toFixed(2), -.3, 1.3, .01)}${rng('data-c="y"', 'فوق وتحت', +(g.y).toFixed(2), -.3, 1.3, .01)}<div class="ed-row"><label>الحجم</label><input type="range" data-c="scale" min="0.1" max="4" step="0.05" value="${g.scale || 1}"><output>${(g.scale || 1).toFixed(2)}</output></div><div class="ed-row"><label>الميلان</label><input type="range" data-c="rot" min="-180" max="180" step="1" value="${Math.round(g.rot || 0)}"><output>${Math.round(g.rot || 0)}°</output></div>`}
      ${rng('data-c="spd"', 'سرعة الحركة', g.spd || 1, .25, 3, .05, 'x')}
      ${rng('data-c="op"', 'الشفافية', g.op ?? 1, .05, 1, .05)}
      <div class="ed-row"><label>الترتيب</label><div class="ed-chips"><button data-zo="1">قدّام الكل</button><button data-zo="-1">ورا الكل</button></div></div>
      ${P.mode === 'photo' ? '' : `<div class="ed-row"><label>دخول</label><select data-c="animIn">${Object.entries(G.ANIM).map(([v, l]) => `<option value="${v}" ${v === g.animIn ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="ed-row"><label>خروج</label><select data-c="animOut">${Object.entries(G.ANIM).map(([v, l]) => `<option value="${v}" ${v === g.animOut ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      ${SLIB.items.length ? `<div class="ed-row"><label>الصوت</label><select data-c="sfx">${sfxOpts(SY[g.sfx] !== undefined ? g.sfx : 'none')}</select></div>` : ''}`}`]].filter(x => x[2].trim());
    if(!S.some(x => x[0] === edTab)) edTab = S[0][0];
    return `<div class="ed-form"><div class="ed-chips ed-tabs">${S.map(x => `<button data-et="${x[0]}" class="${x[0] === edTab ? 'on' : ''}">${x[1]}</button>`).join('')}<button data-zrst class="rst">رجّع الأصلي</button></div>${S.map(x => `<div class="ed-sec" data-sec="${x[0]}"${x[0] === edTab ? '' : ' hidden'}>${x[2]}</div>`).join('')}
      <p class="ed-note">اسحب العنصر على الصورة عشان تغيّر مكانه، وبإصبعين تكبره وتلفه.${(d.fields || []).some(f => f[0] === 'labels') ? ' <span>ونقاط الشرح تنسحب بروحها.</span>' : ''}</p></div>`; }
  let capCat = '';
  function capStyleForm(){ const S = P.cap; if(!capCat) capCat = (CAPBY[S.style] || CAPS100[0]).cat;
    return `<div class="ed-sub">ستايل الكابشن · ${CAPS100.length}</div><div class="ed-chips sm">${CAPCATS.filter(([c]) => !/^sc/.test(c)).map(([c, ar]) => `<button data-ccat="${c}" class="${c === capCat ? 'on' : ''}">${ar}</button>`).join('')}</div>
      <div class="cap-grid">${CAPS100.filter(o => o.cat === capCat).map(o => `<button data-cs="${o.id}" class="${S.style === o.id ? 'on' : ''}"><canvas data-cth="${o.id}" width="240" height="150"></canvas><span>${o.ar}</span></button>`).join('')}</div>
      <div class="ed-row"><label>الخط</label><select data-cf="font">${FONTS.map(f => `<option ${f === S.font ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
      <div class="ed-row"><label>الحجم</label><input type="range" data-cf="size" min="40" max="140" value="${S.size}"><output>${S.size}</output></div>
      <div class="ed-row"><label>لون النص</label><input type="color" data-cf="color" value="${S.color}"></div><div class="ed-row"><label>لون التمييز</label><input type="color" data-cf="accent" value="${S.accent}"></div>
      <p class="ed-note">اسحب الكابشن على الصورة لفوق أو تحت.</p>`; }
  // معاينة كل ستايل بجملة تجريبية (تنرسم بعد ما يتحمل خطها)
  // إذا ما فيه كابشن عند الخط الأبيض، نوديه لنص أقرب كابشن عشان الستايل يبان على الفيديو على طول
  // تحديد كل الكابشن ومسحهم مرة وحدة (والتراجع يرجعهم)
  // نسخ ستايل: كل باقة فيها كابشن وموشن وأصوات من ستايل واحد
  const SCP = [{n:1, cap:'sc1', gfx:1, sfx:['k_pop_small_in', 'k_whoosh_fast_soft', 'k_digital_blip_clear', 'k_digital_glitch_subtle', 'k_digital_scan_subtle', 'k_click_button_soft', 'k_keyboard_typing_quick_short', 'k_notification_success_ding_ding']}];
  let scPack = 0, scTab = 'cap';
  function scopyView(){ const pk = SCP.find(x => x.n === scPack);
    if(!pk) return `<div class="ed-scope">كل رقم فيه ستايل كامل: كابشن وموشن وأصوات</div><div class="sc-packs">${SCP.map(x => { const nc = CAPS100.filter(o => o.cat === x.cap).length, ng = [...LIB].filter(k => G.TYPES[k] && G.TYPES[k].sc === x.gfx).length; return `<button data-scp="${x.n}"><b>${x.n}</b><span><i>${nc} كابشن</i><i>${ng} موشن</i><i>${x.sfx.filter(k => SY[k] !== undefined).length} صوت</i></span></button>`; }).join('')}</div>`;
    const S = P.cap, gl = [...LIB].filter(k => G.TYPES[k] && G.TYPES[k].sc === pk.gfx), sl = SLIB.items.filter(x => pk.sfx.includes(x.k));
    const tb = [['cap', 'الكابشن'], ['gfx', 'الموشن'], ['sfx', 'الأصوات']];
    return `<div class="ed-chips"><button data-scp="0">${ic('left')}<span>كل الأرقام</span></button><b class="sc-no">${pk.n}</b></div>
      <div class="ed-chips sc-tabs">${tb.map(([k, n]) => `<button data-sct="${k}" class="${scTab === k ? 'on' : ''}">${n}</button>`).join('')}</div>` + (scTab === 'cap' ? `<div class="cap-grid">${CAPS100.filter(o => o.cat === pk.cap).map(o => `<button data-cs="${o.id}" class="${S.style === o.id ? 'on' : ''}"><canvas data-cth="${o.id}" width="240" height="150"></canvas><span>${o.ar}</span></button>`).join('')}</div>` : scTab === 'gfx' ? `<div class="ed-grid">${gl.map(tk => `<button data-gt="${tk}"><canvas data-gth="${tk}" width="200" height="200"></canvas><span>${esc(G.TYPES[tk].name)}</span></button>`).join('')}</div>` : `<div class="ed-scope">اضغط على صوت تسمعه، وبعدها «حطه هني» يحطه عند الخط الأبيض</div><div class="ed-sfl">${sl.map(x => `<button data-sf="${x.k}" class="${sfxPick === x.k ? 'on' : ''}">${ic('vol')}<span>${esc(x.n)}</span></button>`).join('')}</div>${sfxPick && pk.sfx.includes(sfxPick) ? '<div class="ed-chips"><button data-sfadd class="pri">حطه هني</button></div>' : ''}`); }
  let capAll = false;
  const capN = () => P.items.filter(g => g.kind === 'cap').length;
  const capAllBox = () => { const n = capN(); if(!n) return ''; return capAll
    ? `<div class="cap-all on"><span>${ic('cc')}<b>${n}</b> كابشن محدد</span><button data-capdel class="cap-del">${ic('trash')}<span>احذف الكل</span></button><button data-capall="0" class="cap-x">إلغاء</button></div>`
    : `<div class="cap-all"><span>${ic('cc')}<b>${n}</b> كابشن بالفيديو</span><button data-capall="1">حدد الكل</button></div>`; };
  function capShow(){ if(playing) return; const cs = P.items.filter(g => g.kind === 'cap'); if(!cs.length || cs.some(g => t >= g.at + .05 && t <= g.at + g.dur - .05)) return; const g = cs.reduce((a, b) => Math.abs(b.at - t) < Math.abs(a.at - t) ? b : a); seek(g.at + Math.min(g.dur * .6, 1.2)); dirtyF = true; syncUI(); }
  let capThJob = 0; async function capThumbs(){ const job = ++capThJob, els = [...panel.querySelectorAll('canvas[data-cth]')];
    for(const cv of els){ if(job !== capThJob) return; const o = CAPBY[cv.dataset.cth], pr = presetCap(o.id), S = {...P.cap, ...pr, size:64, y:.5}; if(P.cap.style === o.id) Object.assign(S, {font:P.cap.font, color:P.cap.color, accent:P.cap.accent});
      try{ await document.fonts.load(G.H.F(S.font, 40), 'هلا والله abc'); }catch(e){} if(job !== capThJob) return; loadFont(S.font);
      const x = cv.getContext('2d'); x.clearRect(0, 0, 240, 150); const bg = x.createLinearGradient(0, 0, 240, 150); bg.addColorStop(0, '#3a4a4f'); bg.addColorStop(1, '#1b2326'); x.fillStyle = bg; x.fillRect(0, 0, 240, 150);
      x.save(); x.translate(120, 75); x.scale(.42, .42); try{ drawCapX(x, {text:'هلا والله يا جماعة', dur:2}, (o.p.m === 'type' || o.p.m === 'reveal') ? 1.45 : .78, S); }catch(e){} x.restore(); await new Promise(r => setTimeout(r, 0)); } }
  let thJob = 0; async function lutThumbs(){ const job = ++thJob, c = P.clips[ci], s = c && SRC[c.s]; if(!s) return; const el = s.el; if(s.kind === 'vid' && el.readyState < 2) return; const W = pad() ? 96 : 64, H = pad() ? 120 : 80, b = document.createElement('canvas'); b.width = W; b.height = H; const g = b.getContext('2d', {willReadFrequently:true});
    const va = s.w / s.h, r = W / H; let sw = s.w, sh2 = s.h; if(va > r) sw = sh2 * r; else sh2 = sw / r; g.drawImage(el, (s.w - sw) / 2, (s.h - sh2) / 2, sw, sh2, 0, 0, W, H); const src = g.getImageData(0, 0, W, H);
    for(const cvs of panel.querySelectorAll('canvas[data-th]')){ if(job !== thJob) return; const k = cvs.dataset.th, d = new ImageData(new Uint8ClampedArray(src.data), W, H); if(k !== 'none'){ if(LOOKS[k]) gradePx(d.data, W, H, k, 1, null); else { const tb = lutTable(k); if(tb) applyTable(d.data, tb[1], tb[0]); } } if(cvs.width !== W){ cvs.width = W; cvs.height = H; } cvs.getContext('2d').putImageData(d, 0, 0); await new Promise(r2 => setTimeout(r2, 0)); } }
  const loadFont = f => document.fonts && document.fonts.load(G.H.F(f, 60), 'أبجد abc').then(() => dirtyF = true).catch(() => {});

  let cwd = null, cwT = 0;
  panel.addEventListener('pointerdown', e => { const w = e.target.closest('.cw'); if(!w) return; e.preventDefault(); const now = Date.now();
    if(now - cwT < 320){ setVal(x => (x.cw || (x.cw = zeroW()))[w.dataset.cw] = [0, 0]); commit(); cwT = 0; return view('adj'); } cwT = now;
    cwd = {w, id:e.pointerId}; try{ w.setPointerCapture(e.pointerId); }catch(er){} cwMove(e); });
  function cwMove(e){ if(!cwd || e.pointerId !== cwd.id) return; const r = cwd.w.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const m = Math.hypot(x, y); if(m > 1){ x /= m; y /= m; }
    const k = cwd.w.dataset.cw; setVal(c => (c.cw || (c.cw = zeroW()))[k] = [+x.toFixed(3), +y.toFixed(3)]); const i = cwd.w.querySelector('i'); i.style.left = (50 + x * 50) + '%'; i.style.top = (50 + y * 50) + '%'; }
  panel.addEventListener('pointermove', cwMove);
  panel.addEventListener('pointerup', e => { if(cwd && e.pointerId === cwd.id){ cwd = null; commit(); } });
  panel.addEventListener('input', e => { const el = e.target, o = el.nextElementSibling, v = el.type === 'range' ? +el.value : el.type === 'checkbox' ? el.checked : el.value;
    if(el.dataset.pk) return pxInput(el, v, o);
    if('gtq' in el.dataset){ gtQ = v; clearTimeout(gqT); gqT = setTimeout(() => { const gr = panel.querySelector('.ed-grid.px'); if(!gr || cur !== 'tr') return; const L = gtFind(); gr.innerHTML = L.length ? gtBtns(L) : '<p class="ed-scope">ما لقيت انتقال بهالاسم</p>'; xThumbs(); }, 180); return; }
    if('gq' in el.dataset){ gQ = v; clearTimeout(gqT); gqT = setTimeout(() => { const gr = panel.querySelector('.ed-grid'); if(!gr || cur !== 'motion') return; gr.innerHTML = gfxBtns(); gfxThumbs(); }, 180); return; }
    if('gn' in el.dataset){ GAR.tweak(G.CARNOW, 'name', el.value); return; }
    if(el.dataset.gt2){ GAR.tweak(G.CARNOW, el.dataset.gt2, v); if(o && o.tagName === 'OUTPUT') o.textContent = v; wheelsView(); dirtyF = true; return; }
    if(el.id === 'capTxt'){ capDraft = el.value; return; }
    if(el.dataset.z){ const g = selItem(); if(!g) return; const z = el.dataset.z, i = z.indexOf('|'), a = i < 0 ? z : z.slice(0, i), key = z.slice(i + 1);
      if(i < 0) g.p['__' + a] = v; else { const o2 = g.p['__' + a] = Object.assign({}, g.p['__' + a]); if(v === '' && a === 'f') delete o2[key]; else o2[key] = v; if(a === 'f' && v) loadFont(v); if(a === 'c') el.parentElement.classList.add('set'); }
      if(o && o.tagName === 'OUTPUT') o.textContent = v + (el.dataset.u || ''); dirtyF = true; return cTm(); }
    if(el.dataset.f){ const g = selItem(); if(!g) return; g.p[el.dataset.f] = v; if(o && o.tagName === 'OUTPUT') o.textContent = v + (el.dataset.u || ''); if(el.dataset.f === 'font') loadFont(v); dirtyF = true; return cTm(); }
    if(el.dataset.c){ const g = selItem(); if(!g) return; g[el.dataset.c] = el.type === 'range' ? v : v; if(el.dataset.c === 'vol' && OV[g.id]) OV[g.id].g.gain.value = v; if(o && o.tagName === 'OUTPUT') o.textContent = el.dataset.c === 'rot' ? v + '°' : (+v).toFixed(2) + (el.dataset.u || ''); dirtyF = true; return cTm(); }
    if(el.dataset.cf){ P.cap[el.dataset.cf] = el.type === 'range' ? v : v; if(o && o.tagName === 'OUTPUT') o.textContent = v; if(el.dataset.cf === 'font') loadFont(v); dirtyF = true; return cTm(); }
    if('capt' in el.dataset){ const g = selItem(); if(g){ g.text = el.value; dirtyF = true; cTm(); renderTL(); } return; }
    if(el.dataset.g){ const k = el.dataset.g; setVal(c => c.g[k] = v); o.textContent = v > 0 ? '+' + v : v; return cTm(); }
    if(el.dataset.hsl){ const i = +el.dataset.hsl; setVal(c => (c.hsl || (c.hsl = zeroH()))[i] = v); o.textContent = v > 0 ? '+' + v : v; return cTm(); }
    if(el.type !== 'range') return; const key = el.dataset.k;
    if(key === 'at'){ const g = selItem(); g.at = v / 10; o.textContent = fmt(g.at); seek(g.at + .05); renderTL(); return cTm(); }
    if(key === 'dur'){ const g = selItem(); g.dur = v / 10; o.textContent = g.dur.toFixed(1) + ' ث'; dirtyF = true; renderTL(); return cTm(); }
    if(key === 'svol'){ sfxOf(sel.id).vol = v / 100; o.textContent = v + '%'; return cTm(); }
    if(key === 'mvol'){ P.music.vol = v / 100; o.textContent = v + '%'; if(music) music.g.gain.value = P.music.vol; return cTm(); }
    if(cur === 'crop'){ setVal(c => xfOf(c)[xfK] = v); o.textContent = xfK === 'z' ? (100 + v) + '%' : xfK === 'r' ? v + '°' : v; panel.querySelector(`[data-xf="${xfK}"]`).classList.toggle('set', !!v); }
    else if(cur === 'adj'){ setVal(c => c.g[adjK] = v); o.textContent = v; panel.querySelector(`[data-adj="${adjK}"]`).classList.toggle('set', !!v); }
    else if(cur === 'fx'){ setVal(c => c.fx[fxK] = v); o.textContent = v; panel.querySelector(`[data-fx="${fxK}"]`).classList.toggle('set', !!v); }
    else if(cur === 'lut'){ setVal(c => c.lk = v / 100); o.textContent = v + '%'; }
    else if(key === 'vol'){ setVal(c => c.vol = v / 100); o.textContent = v + '%'; if(va) va.g.gain.value = P.clips[ci].vol; renderTL(); } });
  panel.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; if('pclose' in b.dataset){ stopPrev(); return view(''); } const d = b.dataset, c = target(); if(pxClick(d) !== false) return;
    if(d.bg) return pickBg(d.bg);
    if('caradd' in d){ carFor = {to:d.to}; return $('#fCar').click(); } if(d.gv){ carFor = {id:G.CARNOW, v:d.gv}; return $('#fCar').click(); }
    if('car' in d){ if(d.to === 'now'){ GAR.pick(d.car); carsChanged(); } else { const g = selItem(); if(!g) return; g.p[d.to] = g.p[d.to] === d.car ? '' : d.car; dirtyF = true; commit(); } return view(cur); }
    if('gar' in d){ garOpen = !garOpen; return view('motion'); }
    if('gdel' in d){ if(!confirm('تحذف هالسيارة من الكراج؟')) return; GAR.del(G.CARNOW).then(() => { garOpen = false; carsChanged(); view('motion'); }); return; }
    if('carrst' in d){ const g = selItem(); Object.keys(g.p).forEach(k => { if(/^car[A-Z]/.test(k) && k !== 'carB' && k !== 'carC') delete g.p[k]; }); dirtyF = true; commit(); return view('carp'); }
    if(d.pal){ const g = selItem(); G.palette(g, +d.pal); dirtyF = true; commit(); return view('edit'); }
    if('zrst' in d){ const g = selItem(); G.palette(g, null); g.p = JSON.parse(JSON.stringify(G.TYPES[g.type].def)); g.spd = 1; dirtyF = true; commit(); return view('edit'); }
    if(d.pic){ picFor = d.pic; return $('#fPic').click(); }
    if(d.zo){ const g = selItem(); P.items = P.items.filter(x => x !== g); d.zo > 0 ? P.items.push(g) : P.items.unshift(g); dirtyF = true; commit(); renderTL(); return say(d.zo > 0 ? 'صار قدّام' : 'صار ورا'); }
    if(d.xf){ xfK = d.xf; return view('crop'); } if(d.adj){ adjK = d.adj; return view('adj'); } if(d.fx){ fxK = d.fx; const on = !!c.fx[fxK], def = FX.find(f => f[0] === fxK)[2]; setVal(x => x.fx[fxK] = on ? 0 : def); return view('fx'); } // ضغطة تختار، وضغطة ثانية تلغي
    if(d.ctab){ colTab = d.ctab; return view('adj'); } if(d.hsli){ hslI = +d.hsli; return view('adj'); }
    if('crst' in d){ setVal(x => { const t = CTABS.find(q => q[0] === colTab); if(t[2]) t[2].forEach(k => x.g[k] = 0); else if(colTab === 'wheels') x.cw = zeroW(); else x.hsl = zeroH(); }); commit(); return view('adj'); }
    if(d.rst){ setVal(x => { if(d.rst === 'g') x.g = zeroG(); else if(d.rst === 'xf') x.xf = zeroX(); else x.fx = zeroF(); }); return view(cur); }
    if(d.lc){ lutCat = d.lc; return view('lut'); } if(d.lb){ lutBase[lutCat] = d.lb; return view('lut'); } if(d.co){ convCo = d.co; return view('lut'); } if(d.lg){ lutG = d.lg; return view('lut'); } if('imp' in d) return $('#fCube').click();
    if('lmulti' in d){ lutMulti = !lutMulti; return view('lut'); }
    if(d.lut && lutMulti){ let L = stList(c.lut); L = d.lut === 'none' ? [] : L.includes(d.lut) ? L.filter(x => x !== d.lut) : [...L, d.lut]; const v = !L.length ? 'none' : L.length === 1 ? L[0] : 'st:' + L.join('|'); setVal(x => { x.lut = v; x.lk = 1; }); return view('lut'); }
    if(d.lut){ const v = d.lut !== 'none' && c.lut === d.lut ? 'none' : d.lut; setVal(x => { x.lut = v; x.lk = 1; }); return view('lut'); } // ضغطة ثانية تشيله
    if(d.tr){ const cur0 = selClip() ? c.tr : (P.clips[1] || {}).tr; const v = d.tr !== 'none' && cur0 === d.tr ? 'none' : d.tr; if(selClip()) setVal(x => { x.tr = v; delete x.tp; }); else P.clips.forEach((x, i) => { if(i) x.tr = v; }); cTm(); renderTL(); if(v === 'none'){ pause(); return view('tr'); } const st = starts(); const j = selClip() ? sel.i : 1; if(st[j] !== undefined && j > 0){ pause(); seek(Math.max(0, st[j] - .6)); play(); } return view('tr'); }
    if(d.sp){ pause(); const st = starts()[sel.i]; const lt = c.in + (t - st) * c.sp; c.sp = c.sp === +d.sp ? 1 : +d.sp; commit(); renderTL(); seek(starts()[sel.i] + (lt - c.in) / c.sp); return view('speed'); }
    if(d.mv){ c.mv = c.mv === d.mv ? 'none' : d.mv; commit(); dirtyF = true; if(P.mode === 'video'){ pause(); seek(starts()[sel ? sel.i : ci]); play(); } return view('mv'); }
    if('mute' in d){ c.vol = c.vol === 0 ? 1 : 0; commit(); renderTL(); return view('vol'); }
    if(d.rt){ P.ratio = P.ratio === d.rt ? 'orig' : d.rt; commit(); layout(); return view('ratio'); } if(d.fit){ P.fit = P.fit === d.fit ? 'cover' : d.fit; commit(); dirtyF = true; return view('ratio'); }
    if(d.et){ edTab = d.et; panel.querySelectorAll('[data-et]').forEach(b => b.classList.toggle('on', b.dataset.et === edTab)); panel.querySelectorAll('[data-sec]').forEach(s => s.hidden = s.dataset.sec !== edTab); panel.scrollTop = 0; return; }
    if(d.gc){ gCat = d.gc; gQ = ''; return view('motion'); }
    if(d.gt && d.gt === lastGt && P.items.some(x => x.id === lastGid)){ pause(); P.items = P.items.filter(x => x.id !== lastGid); lastGt = lastGid = null; sel = null; commit(); renderTL(); tool(); dirtyF = true; say('انشال'); return view(cur); }
    if(d.gt){ const g = G.make(d.gt, P.mode === 'photo' ? 0 : t); if(P.mode === 'photo'){ g.at = 0; g.dur = 10; } else g.at = Math.min(t, Math.max(0, total() - g.dur));
      { const q = G.TYPES[d.gt].px; if(q && P.mode !== 'photo'){ g.pi = pxNew(q); g.po = pxNew(q); } } if(SY[G.TYPES[d.gt].sfx] !== undefined) g.sfx = G.TYPES[d.gt].sfx; P.items.push(g); sel = {k:'item', id:g.id}; const pf = (G.TYPES[d.gt].fields || []).find(f => f[2] === 'FONT'); loadFont(g.p.font || (pf && g.p[pf[0]]) || 'Tajawal'); ['Tajawal', 'Rubik', 'Changa', 'Handjet'].forEach(loadFont);
      commit(); renderTL(); tool(); if(P.mode === 'video'){ seek(g.at); play(); setTimeout(() => playing && t > g.at + Math.min(g.dur, 2.2) && pause(), 2300); } lastGt = d.gt; lastGid = g.id; return view(cur); }
    if('here' in d){ const g = selItem(); g.at = Math.min(t, Math.max(0, total() - .1)); commit(); renderTL(); return view('time'); }
    if(d.capai !== undefined){ asrLang = ($('#asrLang') || {}).value || asrLang; asrScope = ($('#asrScope') || {}).value || asrScope; capPerV = +(($('#capPer') || {}).value || 3); pause(); capAuto(capPerV); return; }
    if(d.capstop !== undefined){ asrEnd(); say('انلغى'); return; }
    if(d.capman !== undefined){ capMan = true; return view('caps'); }
    if(d.capgo){ const txt = $('#capTxt').value.trim(); if(!txt){ say('اكتب الكلام أول'); return; } const n = makeCaps(txt, +$('#capPer').value, d.capgo === 'here' ? t : 0, total()); loadFont(P.cap.font); commit(); renderTL(); say(`سويت ${n} كابشن`); seek((d.capgo === 'here' ? t : 0) + .6); dirtyF = true; syncUI(); return view('caps'); }
    if(d.sct){ scTab = d.sct; stopPrev(); return view('scopy'); }
    if(d.scp !== undefined){ scPack = +d.scp || 0; stopPrev(); return view('scopy'); }
    if(d.ccat){ capCat = d.ccat; return view(cur); }
    if(d.capall){ capAll = d.capall === '1'; renderTL(); return view(cur); }
    if(d.capdel !== undefined){ const n = capN(); P.items = P.items.filter(g => g.kind !== 'cap'); capAll = false; if(sel && sel.k === 'item' && !P.items.some(g => g.id === sel.id)) sel = null; commit(); renderTL(); dirtyF = true; say(`انمسح ${n} كابشن، تقدر ترجعهم بزر التراجع`); return view(cur); }
    if(d.cs){ if(P.cap.style === d.cs) Object.assign(P.cap, presetCap('bold') || {style:'bold', font:'Tajawal'}); else Object.assign(P.cap, presetCap(d.cs)); loadFont(P.cap.font); commit(); dirtyF = true; capShow(); return view(cur); }
    if(d.sfc){ stopPrev(); sfxCat = d.sfc; return view(cur); }
    if(d.sf){ const s = sel && sel.k === 'sfx' ? sfxOf(sel.id) : null;
      if(s && s.name === d.sf){ stopPrev(); P.sfx = P.sfx.filter(x => x.id !== s.id); sel = null; commit(); renderTL(); tool(); say('انشال الصوت'); return view('sfx'); }
      if(!s && sfxPick === d.sf){ stopPrev(); sfxPick = null; return view(cur); }
      if(s){ s.name = d.sf; commit(); renderTL(); } else sfxPick = d.sf; preview(d.sf); return view(cur); }
    if('sfadd' in d){ if(!sfxPick) return; const s = {id:uid(), name:sfxPick, at:t, vol:.8}; P.sfx.push(s); commit(); renderTL(); say('انضاف ' + SFXN[sfxPick]); return; } });

  // ---------- الشريط اللي فوق ----------
  $('.ed-top').onclick = $('.ed-bar').onclick = e => { const b = e.target.closest('[data-a]'); if(!b) return; const a = b.dataset.a;
    if(a === 'full'){ const on = root.classList.toggle('fs'); b.innerHTML = ic(on ? 'shrink' : 'full'); scrubUI(); return setTimeout(layout, 30); }
    if(a === 'undo') undo(); else if(a === 'exit') opts.onExit && opts.onExit(); else if(a === 'save') P.mode === 'photo' ? exportPhoto() : exportVid(); };
  let sT = 0; function say(m){ clearTimeout(sT); hint.textContent = m; hint.hidden = !m; if(m && m !== 'الأصل') sT = setTimeout(() => hint.hidden = true, 2600); }

  // ---------- التصدير ----------
  let exporting = false;
  function pickMime(){ const L = ['video/mp4;codecs=avc3.640028,mp4a.40.2', 'video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'];
    return window.MediaRecorder ? L.find(m => MediaRecorder.isTypeSupported(m)) || '' : null; }
  function sheet(html){ const o = document.createElement('div'); o.className = 'ed-out'; o.innerHTML = html; document.body.append(o); return o; }
  function done(o, blob, name, info, isVid){ const url = URL.createObjectURL(blob), file = new File([blob], name, {type:blob.type}), can = navigator.canShare && navigator.canShare({files:[file]});
    o.innerHTML = `${isVid ? `<video src="${url}" controls playsinline></video>` : `<img src="${url}" alt="">`}<p>${info}${can ? `<br>اضغط حفظ، وبعدها اختار «حفظ ${isVid ? 'الفيديو' : 'الصورة'}»` : ''}</p><div><button class="no">رجوع</button><button class="ok">${can ? 'حفظ أو مشاركة' : 'تنزيل'}</button></div>`;
    o.querySelector('.no').onclick = () => { o.remove(); URL.revokeObjectURL(url); };
    o.querySelector('.ok').onclick = () => { if(can) navigator.share({files:[file]}).catch(() => {}); else { const a = document.createElement('a'); a.href = url; a.download = name; a.click(); } }; }
  function askQuality(){ return new Promise(res => { const o = sheet(`<b>جودة التصدير</b><p>الـ 4K أوضح بس ياخذ وقت ومساحة أكثر</p><div class="col"><button data-q="1080" class="ok">1080p (أسرع)</button><button data-q="2160">4K</button><button data-q="0" class="no">إلغاء</button></div>`);
    o.onclick = e => { const b = e.target.closest('[data-q]'); if(!b) return; o.remove(); res(+b.dataset.q); }; }); }
  async function exportVid(){ if(exporting || !P.clips.length) return; const mime = pickMime(); if(mime === null || !cv.captureStream){ say('جهازك ما يدعم تصدير الفيديو من المتصفح'); return; }
    const q = await askQuality(); if(!q) return;
    pause(); sel = null; view(''); tool(); renderTL(); audio(); hookAll = true; Object.values(SRC).forEach(hookAudio); if(actx && actx.state === 'suspended') await actx.resume();
    await Promise.all(cues().map(c => sfxBuf(c.n)));
    const r = outRatio(), L = q === 2160 ? 3840 : 1920, W = r >= 1 ? L : Math.round(L * r / 2) * 2, H = r >= 1 ? Math.round(L / r / 2) * 2 : L, T0 = total();
    const o = sheet(`<b>جاري التصدير…</b><p>${W}×${H} · ${fmt(T0)}<br>خل الشاشة مفتوحة لين يخلص</p><i><s></s></i><div><button class="no">إلغاء</button></div>`);
    if(P.items.some(g => /^map_/.test(g.type)) && G.MAPS) await G.MAPS.load().catch(() => {});
    exporting = true; cv.width = glc.width = W; cv.height = glc.height = H; dirtyF = true;
    const vs = cv.captureStream(30), dest = actx ? actx.createMediaStreamDestination() : null; if(dest) master.connect(dest);
    const ms = new MediaStream([...vs.getVideoTracks(), ...(dest ? dest.stream.getAudioTracks() : [])]), chunks = [], bps = q === 2160 ? 45e6 : 16e6;
    let rec; try{ rec = new MediaRecorder(ms, mime ? {mimeType:mime, videoBitsPerSecond:bps, audioBitsPerSecond:192e3} : {videoBitsPerSecond:bps}); }catch(e){ rec = new MediaRecorder(ms); }
    let cancel = false; const fin = () => { exporting = false; onEnd = null; clearInterval(pi); if(dest) try{ master.disconnect(dest); }catch(e){} vs.getTracks().forEach(x => x.stop()); if(IOS){ hookAll = false; Object.values(SRC).forEach(renewEl); } layout(); };
    rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
    rec.onstop = () => { fin(); if(cancel){ o.remove(); return; } const type = (rec.mimeType || mime || 'video/mp4').split(';')[0], ext = /mp4/.test(type) ? 'mp4' : 'webm', blob = new Blob(chunks, {type});
      done(o, blob, 'laqta-' + Date.now().toString(36) + '.' + ext, `${W}×${H} · ${(blob.size / 1048576).toFixed(1)} ميقا`, true); };
    o.querySelector('.no').onclick = () => { cancel = true; pause(); try{ rec.stop(); }catch(e){ fin(); o.remove(); } };
    const pi = setInterval(() => { const s = o.querySelector('s'); if(s) s.style.width = (t / T0 * 100).toFixed(1) + '%'; }, 200);
    seek(0); await new Promise(r2 => setTimeout(r2, 350)); render(); rec.start(500); onEnd = () => setTimeout(() => { try{ rec.stop(); }catch(e){} }, 150); play(); }
  async function exportPhoto(){ if(!P.clips.length || exporting) return; const s = SRC[P.clips[0].s], r = outRatio(), big = Math.min(4096, Math.max(s.w, s.h));
    // نصدّر بدقة الصورة الأصلية بدون تكبير: القص ياخذ أكبر مساحة تطلع من الصورة
    let W, H; if(P.fit === 'cover'){ if(r > s.w / s.h){ W = s.w; H = Math.round(s.w / r); } else { H = s.h; W = Math.round(s.h * r); } } else if(r >= 1){ W = big; H = Math.round(big / r); } else { H = big; W = Math.round(big * r); }
    const k = Math.min(1, 4096 / Math.max(W, H)); W = Math.round(W * k); H = Math.round(H * k);
    if(P.items.some(g => /^map_/.test(g.type)) && G.MAPS) await G.MAPS.load().catch(() => {});
    exporting = true; sel = null; view(''); tool(); const ow = cv.width, oh = cv.height; cv.width = glc.width = W; cv.height = glc.height = H; render();
    const blob = await new Promise(res => cv.toBlob(res, 'image/jpeg', .94)); cv.width = glc.width = ow; cv.height = glc.height = oh; exporting = false; dirtyF = true;
    if(!blob){ say('ما قدرت أصدّر الصورة'); return; } done(sheet(''), blob, 'laqta-' + Date.now().toString(36) + '.jpg', `${W}×${H} · ${(blob.size / 1048576).toFixed(1)} ميقا`, false); }

  // ---------- خلفيات جاهزة: تنرسم بمقاس المشروع وتنضاف كصورة (٥ ثواني) ----------
  let lastBg = null;
  async function pickBg(k){ pause();
    if(lastBg && lastBg.k === k && P.clips.some(x => x.s === lastBg.s)){ P.clips = P.clips.filter(x => x.s !== lastBg.s); lastBg = null; commit(); layout(); renderTL(); seek(Math.min(t, Math.max(0, total() - .01))); dirtyF = true; say('انشال'); return view('bg'); }
    const r = P.clips.length ? outRatio() : 9 / 16, W = r >= 1 ? 1920 : Math.round(1920 * r), H = r >= 1 ? Math.round(1920 / r) : 1920, cv2 = document.createElement('canvas'); cv2.width = W; cv2.height = H;
    BGS.find(x => x[0] === k)[2](cv2.getContext('2d'), W, H); const blob = await new Promise(res => cv2.toBlob(res, 'image/png'));
    imgDur = 5; const added = await addFiles([new File([blob], 'bg-' + k + '.png', {type:'image/png'})]); imgDur = 3;
    if(added && added.length) lastBg = {k, s:added[0].s}; view('bg'); }
  root.querySelector('.ed-empty').onclick = e => { const b = e.target.closest('[data-e]'); if(!b) return; if(b.dataset.e === 'add') $('#fMedia').click(); else{ sel = null; view('bg'); } };

  // ---------- حفظ المشروع: كل تعديل ينحفظ على الجهاز بروحه ----------
  let PID = null, PNAME = '', PCREATED = 0, svT = 0, restoring = false; const PICS = {};
  const pname = () => { const d = new Date(); return d.toLocaleDateString('en-GB', {day:'numeric', month:'short'}) + ' · ' + d.toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'}); };
  function shot(){ const c = P.clips[0], s = c && SRC[c.s]; if(!s) return ''; const src = s.th && s.th[0] ? s.th[0].c : s.el, w = 270, h = 480, k = document.createElement('canvas'); k.width = w; k.height = h; const x = k.getContext('2d'); x.fillStyle = '#0d1414'; x.fillRect(0, 0, w, h);
    const sw = src.videoWidth || src.naturalWidth || src.width, sh = src.videoHeight || src.naturalHeight || src.height; if(!sw || !sh) return ''; const r = Math.max(w / sw, h / sh); try{ x.drawImage(src, (w - sw * r) / 2, (h - sh * r) / 2, sw * r, sh * r); const u = k.toDataURL('image/jpeg', .72); k.width = k.height = 0; return u; }catch(e){ return ''; } }
  async function saveNow(){ if(!PID || restoring || !P.clips.length) return;
    const srcs = Object.values(SRC); await Promise.all(srcs.map(x => x.midP)); await Promise.all(Object.values(PICS).filter(v => v && v.then)); if(P.music && P.music.midP) await P.music.midP;
    const used = srcs.filter(x => x.mid).map(x => ({id:x.id, mid:x.mid, kind:x.kind, ov:!!x.ov, name:x.name})), pics = {}; Object.entries(PICS).forEach(([k, v]) => { if(typeof v === 'string') pics[k] = v; });
    const mus = P.music && P.music.mid ? {mid:P.music.mid, name:P.music.name, vol:P.music.vol, at:P.music.at} : null, old = await ST.getProject(PID).catch(() => null);
    await ST.saveProject({id:PID, name:old && old.name || PNAME, created:PCREATED, mode:P.mode, dur:total(), clips:P.clips.length, th:shot() || (old && old.th) || '', state:JSON.parse(snap()), srcs:used, pics, music:mus, media:[...new Set([...used.map(x => x.mid), ...Object.values(pics), ...(mus ? [mus.mid] : [])])]}); }
  function saveSoon(){ if(restoring || !P.clips.length) return; if(!PID){ PID = 'p_' + ST.uid(); PCREATED = Date.now(); PNAME = pname(); ST.persist(); } clearTimeout(svT); svT = setTimeout(() => saveNow().catch(e => lqErr('save', e)), 600); }
  function saveFlush(){ clearTimeout(svT); return saveNow().catch(e => lqErr('save', e)); }
  document.addEventListener('visibilitychange', () => { if(document.hidden && PID) saveFlush(); });
  addEventListener('pagehide', () => { if(PID) saveFlush(); });
  async function openProject(id){ const r = await ST.getProject(id).catch(() => null); if(!r) return false; wipe(); restoring = true; P.mode = r.mode || 'video'; root.dataset.mode = P.mode; $('.ed-title').textContent = P.mode === 'photo' ? 'تعديل صورة' : 'مونتاج'; root.hidden = false; say('لحظة… أفتح المشروع');
    let miss = 0;
    try{
      for(const m of r.srcs || []){ const f = await ST.getMedia(m.mid).catch(() => null); const so = f && await loadSrc(f, m.id, m.mid); if(!so){ miss++; continue; } if(m.ov) so.ov = true; thumbs(so); const n = parseInt(String(m.id).slice(1), 10); if(n > sid) sid = n; }
      for(const [k, mid] of Object.entries(r.pics || {})){ const f = await ST.getMedia(mid).catch(() => null); if(!f) continue; await new Promise(ok => { const i = new Image(); i.onload = () => { G.IMG[k] = i; PICS[k] = mid; ok(); }; i.onerror = ok; i.src = URL.createObjectURL(f); }); }
      const o = r.state || {}; Object.assign(P, {clips:(o.clips || []).filter(c => SRC[c.s]), items:(o.items || []).filter(g => g.type !== 'px_media' || SRC[g.p.src]), sfx:o.sfx || [], ratio:o.ratio || 'orig', fit:o.fit || 'cover'}); if(o.cap) P.cap = o.cap;
      if(r.music){ const f = await ST.getMedia(r.music.mid).catch(() => null); if(f){ audio(); try{ const b = await actx.decodeAudioData(await f.arrayBuffer()); P.music = {name:r.music.name, buf:b, vol:r.music.vol, at:r.music.at, mid:r.music.mid}; }catch(e){ miss++; } } else miss++; }
    }catch(e){ lqErr('open project', e); }
    PID = r.id; PNAME = r.name; PCREATED = r.created; last = snap(); hist.length = 0; $('[data-a="undo"]').disabled = true; restoring = false;
    if(!P.clips.length){ say('ما لقيت ملفات المشروع على الجهاز'); return true; }
    layout(); tool(); renderTL(); seek(0); loadFont(P.cap.font || 'Tajawal'); [...new Set(P.items.map(g => g.p && (g.p.font || g.p.__font)).filter(Boolean))].forEach(f => { try{ loadFont(f); }catch(e){} }); dirtyF = true;
    say(miss ? 'انفتح المشروع، بس ' + miss + ' ملف ما لقيته' : ''); return true; }

  // ---------- فتح وإغلاق ----------
  function wipe(){ pause(); show(null); Object.values(SRC).forEach(s => { if(s.kind === 'vid'){ s.el.removeAttribute('src'); s.el.load(); s.el.remove(); if(s.gh){ s.gh.el.removeAttribute('src'); s.gh.el.load(); s.gh.el.remove(); } } URL.revokeObjectURL(s.url); delete SRC[s.id]; });
    Object.assign(P, {clips:[], items:[], sfx:[], ratio:'orig', fit:'cover', music:null}); sel = null; t = 0; hist.length = 0; last = ''; $('[data-a="undo"]').disabled = true; panel.hidden = true; cur = ''; noTex(); PID = null; PNAME = ''; Object.keys(PICS).forEach(k => delete PICS[k]); }
  async function open(mode, files){ wipe(); P.mode = mode; root.dataset.mode = mode; $('.ed-title').textContent = mode === 'photo' ? 'تعديل صورة' : 'مونتاج'; root.hidden = false;
    if(files && files.length){ const ok = await addFiles(files); if(ok === false || !P.clips.length){ root.hidden = true; return false; } } layout(); tool(); renderTL(); loadFont('Tajawal'); return true; }
  return {open, openProject, async close(){ pause(); if(PID) await saveFlush(); root.hidden = true; }, hasWork:() => P.clips.length > 0, pid:() => PID};
}
