// لقطة: ١٠٠ ستايل كابشن. محرك واحد يرسم كل كلمة بروحها (عشان التمييز والحركة كلمة كلمة)، وكل ستايل مجرد إعدادات.
// الألوان: 'C' = لون النص اللي يختاره المستخدم، 'A' = لون التمييز، أو لون ثابت.
const G = window.MontajiGFX, H = G.H;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const eo = t => 1 - Math.pow(1 - t, 3), eb = t => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const ebn = t => { const n = 7.5625, d = 2.75; if(t < 1 / d) return n * t * t; if(t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if(t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; };
const AR = /[\u0600-\u06FF]/;

export const CATS = [['clean', 'أساسي', 'Clean'], ['box', 'صناديق', 'Boxes'], ['word', 'كلمة كلمة', 'Word by word'], ['hl', 'تمييز الكلمة', 'Highlight'], ['neon', 'نيون وتوهج', 'Neon & glow'], ['cinema', 'سينمائي', 'Cinematic'], ['viral', 'تريند', 'Viral'], ['grad', 'متدرج', 'Gradient'], ['retro', 'ريترو وكوميك', 'Retro & comic'], ['type', 'كتابة وظهور', 'Typing & reveal'], ['sc1', 'نسخ ستايل ١', 'Style copy 1']];

// [id, عربي, English, إعدادات]
const L = {
clean: [
  ['bold', 'عريض', 'Bold', {sh:'soft'}],
  ['outline', 'إطار قوي', 'Thick outline', {st:.2, sc:'#000', an:'pop'}],
  ['cl_thin', 'إطار ناعم', 'Thin outline', {st:.09, sc:'#000', sh:'soft'}],
  ['cl_shadow', 'ظل عميق', 'Deep shadow', {sh:'deep'}],
  ['cl_white', 'أبيض نظيف', 'Clean white', {font:'IBM Plex Sans Arabic', sh:'soft', up:.85}],
  ['cl_black', 'أسود على فاتح', 'Black on light', {col:'#111111', st:.12, sc:'#FFFFFF'}],
  ['cl_accent', 'لون التمييز', 'Accent colour', {fill:'A', st:.14, sc:'#000'}],
  ['cl_two', 'سطرين لونين', 'Two-tone lines', {fill2:'A', st:.12, sc:'#000'}],
  ['cl_soft', 'هادي', 'Soft fade', {an:'fade', sh:'soft', font:'Readex Pro', up:.85}],
  ['cl_big', 'كبير وواضح', 'Big & clear', {up:1.3, st:.16, sc:'#000', an:'zoom'}]],
box: [
  ['box', 'صندوق', 'Box', {bg:'line', bgc:'rgba(0,0,0,.78)'}],
  ['bx_white', 'صندوق أبيض', 'White box', {bg:'line', bgc:'#FFFFFF', col:'#111111'}],
  ['bx_accent', 'صندوق ملون', 'Accent box', {bg:'line', bgc:'A', col:'#FFFFFF'}],
  ['bx_pill', 'كبسولة', 'Pill', {bg:'pill', bgc:'rgba(0,0,0,.72)', an:'pop'}],
  ['bx_glass', 'زجاجي', 'Glass', {bg:'box', bgc:'rgba(255,255,255,.16)', bd:'rgba(255,255,255,.35)', an:'up'}],
  ['bx_bar', 'شريط عرضي', 'Full bar', {bg:'bar', bgc:'rgba(0,0,0,.7)', an:'fade'}],
  ['bx_tag', 'ملصق مايل', 'Tilted tag', {bg:'line', bgc:'A', col:'#FFFFFF', rot:-3, an:'pop'}],
  ['bx_outline', 'إطار مربع', 'Outlined box', {bg:'box', bgc:'rgba(0,0,0,.35)', bd:'A', bw:5}],
  ['bx_hard', 'صندوق بظل', 'Shadow box', {bg:'box', bgc:'#FFFFFF', col:'#111111', bsh:'A'}],
  ['bx_word', 'صندوق لكل كلمة', 'Box per word', {wbg:'rgba(0,0,0,.75)', an:'up'}]],
word: [
  ['word', 'كلمة كلمة', 'Word by word', {m:'word', fill:'A', st:.2, sc:'#000', wan:'pop'}],
  ['wd_pop', 'نطة', 'Pop', {m:'word', st:.18, sc:'#000', wan:'pop', up:1.25}],
  ['wd_bounce', 'قفزة', 'Bounce', {m:'word', st:.16, sc:'#000', wan:'bounce', up:1.2}],
  ['wd_zoom', 'تقريب', 'Zoom in', {m:'word', sh:'deep', wan:'zoom', up:1.3}],
  ['wd_drop', 'طيحة', 'Drop', {m:'word', st:.16, sc:'#000', wan:'drop', up:1.2}],
  ['wd_slide', 'زحلقة', 'Slide', {m:'word', sh:'soft', wan:'slide', up:1.15}],
  ['wd_spin', 'لفة', 'Spin', {m:'word', fill:'A', st:.16, sc:'#000', wan:'spin', up:1.2}],
  ['wd_box', 'كلمة بصندوق', 'Word in box', {m:'word', wbg:'A', col:'#FFFFFF', wan:'pop', up:1.15}],
  ['wd_huge', 'ضخمة', 'Huge word', {m:'word', up:1.7, st:.2, sc:'#000', wan:'zoom', font:'Lalezar'}],
  ['wd_alt', 'لونين بالتناوب', 'Alternating', {m:'word', alt:1, st:.18, sc:'#000', wan:'pop', up:1.2}]],
hl: [
  ['karaoke', 'كاريوكي', 'Karaoke', {m:'kara', hl:'color', st:.16, sc:'#000'}],
  ['hl_box', 'مربع على الكلمة', 'Box highlight', {m:'kara', hl:'box', sh:'soft'}],
  ['hl_under', 'خط تحت الكلمة', 'Underline', {m:'kara', hl:'under', sh:'soft'}],
  ['hl_scale', 'الكلمة تكبر', 'Grow word', {m:'kara', hl:'scale', hlc:'A', st:.14, sc:'#000'}],
  ['hl_glow', 'الكلمة تضوي', 'Glow word', {m:'kara', hl:'glow', sh:'soft'}],
  ['hl_dim', 'الباقي باهت', 'Dim the rest', {m:'kara', hl:'color', hlc:'C', fut:.35, past:.35, sh:'soft'}],
  ['hl_fillbox', 'كلمة مقلوبة', 'Inverted word', {m:'kara', hl:'box', hlc:'#FFFFFF', hlt:'#111111', st:.12, sc:'#000'}],
  ['hl_past', 'يتلون اللي انقال', 'Colour as spoken', {m:'kara', hl:'color', past:'A', st:.14, sc:'#000'}],
  ['hl_pill', 'كبسولة متحركة', 'Moving pill', {m:'kara', hl:'pill', sh:'soft'}],
  ['hl_mark', 'قلم تحديد', 'Marker', {m:'kara', hl:'mark', sh:'soft'}]],
neon: [
  ['neon', 'نيون', 'Neon', {glow:'A', gl:.5}],
  ['ne_pink', 'نيون وردي', 'Pink neon', {col:'#FFE6F4', glow:'#FF3EA5', gl:.6, font:'Reem Kufi'}],
  ['ne_blue', 'نيون أزرق', 'Blue neon', {col:'#E6FBFF', glow:'#2EC8FF', gl:.6}],
  ['ne_green', 'نيون أخضر', 'Green neon', {col:'#EFFFE6', glow:'#4BFF6B', gl:.55}],
  ['ne_flicker', 'نيون يرمش', 'Flicker', {glow:'A', gl:.55, flick:1}],
  ['ne_tube', 'أنبوب نيون', 'Neon tube', {fill:'none', st:.07, sc:'A', glow:'A', gl:.5, font:'Changa'}],
  ['ne_kara', 'نيون كاريوكي', 'Neon karaoke', {m:'kara', hl:'glow', fut:.4, glow:'A', gl:.3}],
  ['ne_word', 'نيون كلمة كلمة', 'Neon words', {m:'word', glow:'A', gl:.6, wan:'zoom', up:1.2}],
  ['ne_soft', 'توهج ناعم', 'Soft glow', {glow:'#FFFFFF', gl:.35, an:'fade'}],
  ['ne_dual', 'توهج لونين', 'Dual glow', {glow:'A', gl:.45, glow2:'#2EC8FF'}]],
cinema: [
  ['cinema', 'ترجمة أفلام', 'Film subtitle', {up:.62, sh:'soft', an:'fade', font:'IBM Plex Sans Arabic'}],
  ['ci_yellow', 'ترجمة صفرا', 'Yellow subtitle', {up:.62, col:'#FFE14D', st:.08, sc:'#000', an:'fade', font:'IBM Plex Sans Arabic'}],
  ['ci_lines', 'بين خطين', 'Between lines', {up:.75, deco:'lines', an:'fade', font:'El Messiri'}],
  ['ci_serif', 'كلاسيكي', 'Classic', {up:.85, font:'Amiri', sh:'soft', an:'fade'}],
  ['ci_spaced', 'هادي وواسع', 'Airy', {up:.7, font:'Readex Pro', an:'up', sh:'soft', ls:1.6}],
  ['ci_letter', 'شريط سينما', 'Letterbox', {up:.62, bg:'bar', bgc:'rgba(0,0,0,.9)', an:'fade', font:'IBM Plex Sans Arabic'}],
  ['ci_title', 'عنوان فيلم', 'Movie title', {up:1.1, font:'Aref Ruqaa', sh:'deep', an:'zoomout'}],
  ['ci_gold', 'ذهبي', 'Gold', {fill:['#FFE7A3', '#C8902B'], sh:'soft', font:'El Messiri', an:'fade'}],
  ['ci_quote', 'اقتباس', 'Quote', {up:.85, deco:'quote', font:'El Messiri', an:'fade'}],
  ['ci_doc', 'وثائقي', 'Documentary', {up:.7, deco:'bar', font:'IBM Plex Sans Arabic', an:'slide'}]],
viral: [
  ['vi_hormozi', 'تريند أصفر', 'Viral yellow', {m:'kara', hl:'color', hlc:'#FFE600', st:.22, sc:'#000', up:1.15, font:'Lalezar', an:'pop'}],
  ['vi_green', 'تريند أخضر', 'Viral green', {m:'kara', hl:'scale', hlc:'#3BFF6E', st:.22, sc:'#000', up:1.1, font:'Lalezar'}],
  ['vi_shake', 'هزة', 'Shake', {m:'word', st:.2, sc:'#000', wan:'pop', shake:1, up:1.3, font:'Lalezar'}],
  ['vi_red', 'أحمر قوي', 'Red punch', {m:'kara', hl:'box', hlc:'#E5242B', st:.18, sc:'#000', up:1.1, font:'Cairo'}],
  ['vi_stack', 'كلمتين فوق بعض', 'Stacked', {m:'word', pair:1, st:.18, sc:'#000', wan:'pop', up:1.25, font:'Lalezar'}],
  ['vi_emph', 'آخر كلمة ملونة', 'Last word colour', {last:'A', st:.2, sc:'#000', up:1.1, font:'Cairo', an:'pop'}],
  ['vi_tilt', 'مايل', 'Tilted', {m:'word', rotw:1, st:.2, sc:'#000', wan:'pop', up:1.3, font:'Lalezar'}],
  ['vi_blue', 'أزرق بارد', 'Ice blue', {m:'kara', hl:'color', hlc:'#4FD3FF', st:.2, sc:'#000', up:1.1, font:'Changa'}],
  ['vi_purple', 'بنفسجي', 'Purple pop', {m:'kara', hl:'box', hlc:'#8B3DFF', st:.18, sc:'#000', up:1.1, font:'Lalezar'}],
  ['vi_mega', 'ضخم وسريع', 'Mega', {m:'word', up:1.9, st:.22, sc:'#000', wan:'zoom', font:'Lalezar', shake:1}]],
grad: [
  ['gr_sunset', 'غروب', 'Sunset', {fill:['#FFD166', '#EF476F'], st:.12, sc:'#000'}],
  ['gr_ocean', 'بحر', 'Ocean', {fill:['#7CF4FF', '#2B6CFF'], st:.12, sc:'#000'}],
  ['gr_fire', 'نار', 'Fire', {fill:['#FFF27A', '#FF3D00'], sh:'deep', font:'Lalezar'}],
  ['gr_mint', 'نعناع', 'Mint', {fill:['#E8FFF6', '#1FC8A0'], sh:'soft'}],
  ['gr_brand', 'برتقالي وتركوازي', 'Orange & teal', {fill:['#E99320', '#4A7983'], st:.1, sc:'#FFFFFF'}],
  ['gr_chrome', 'كروم', 'Chrome', {fill:['#FFFFFF', '#8A8F98', '#FFFFFF'], st:.06, sc:'#222', font:'Rakkas'}],
  ['gr_candy', 'حلاوة', 'Candy', {fill:['#FF9CEE', '#8C6BFF'], sh:'soft', font:'Lemonada'}],
  ['gr_desert', 'صحراء', 'Desert', {fill:['#F6D8A8', '#B9652E'], sh:'deep', font:'Reem Kufi'}],
  ['gr_kara', 'كاريوكي متدرج', 'Gradient karaoke', {m:'kara', hl:'color', hlc:['#FFD166', '#EF476F'], st:.14, sc:'#000'}],
  ['gr_word', 'متدرج كلمة كلمة', 'Gradient words', {m:'word', fill:['#7CF4FF', '#B44CFF'], st:.14, sc:'#000', wan:'pop', up:1.25}]],
retro: [
  ['re_3d', 'ثلاثي الأبعاد', '3D extrude', {ext:'A', exd:.12, st:.06, sc:'#000', font:'Lalezar'}],
  ['re_comic', 'كوميك', 'Comic', {fill:'#FFE600', st:.18, sc:'#000', hard:'#000', font:'Lalezar', an:'pop', rot:-2}],
  ['re_offset', 'ظل مزاح', 'Offset shadow', {hard:'A', font:'Cairo'}],
  ['re_80s', 'ثمانينات', '80s', {fill:['#FFF1A8', '#FF5FA2'], ext:'#3A1A6B', exd:.08, font:'Rakkas'}],
  ['re_sticker', 'ستيكر', 'Sticker', {st:.32, sc:'#FFFFFF', col:'#111111', hard:'rgba(0,0,0,.35)', font:'Lalezar', an:'pop', rot:-2}],
  ['re_pixel', 'بكسل', 'Pixel', {font:'Jomhuria', up:1.4, hard:'#000', fill:'#7CFF6B'}],
  ['re_vintage', 'قديم', 'Vintage', {col:'#F3E3C3', hard:'#7A4E2D', font:'Aref Ruqaa', an:'fade'}],
  ['re_double', 'ظل مزدوج', 'Double shadow', {hard:'A', hard2:'#2EC8FF', font:'Cairo'}],
  ['re_stamp', 'ختم', 'Stamp', {fill:'A', bd:'A', bw:6, bg:'box', bgc:'rgba(0,0,0,0)', rot:-4, font:'Rakkas', an:'zoomout'}],
  ['re_bubble', 'فقاعة', 'Bubble', {st:.26, sc:'A', col:'#FFFFFF', font:'Lemonada', wan:'bounce', m:'reveal'}]],
type: [
  ['type', 'كتابة', 'Typing', {m:'type', sh:'soft'}],
  ['ty_cursor', 'كتابة بمؤشر', 'Typing cursor', {m:'type', cursor:1, sh:'soft', font:'IBM Plex Sans Arabic'}],
  ['ty_box', 'كتابة بصندوق', 'Typing box', {m:'type', bg:'line', bgc:'rgba(0,0,0,.78)'}],
  ['ty_reveal', 'كلمة تنضاف', 'Word reveal', {m:'reveal', wan:'up', sh:'soft'}],
  ['ty_rpop', 'تنضاف بنطة', 'Pop reveal', {m:'reveal', wan:'pop', st:.16, sc:'#000'}],
  ['ty_rfade', 'تنضاف بهدوء', 'Fade reveal', {m:'reveal', wan:'fade', sh:'soft', font:'Readex Pro'}],
  ['ty_rdrop', 'تنضاف من فوق', 'Drop reveal', {m:'reveal', wan:'drop', st:.14, sc:'#000'}],
  ['ty_rcolor', 'تنضاف وتتلون', 'Colour reveal', {m:'reveal', wan:'pop', hl:'color', st:.14, sc:'#000'}],
  ['ty_term', 'شاشة كمبيوتر', 'Terminal', {m:'type', cursor:1, col:'#7CFF6B', bg:'box', bgc:'rgba(0,0,0,.85)', font:'IBM Plex Sans Arabic', up:.8}],
  ['ty_wave', 'موجة', 'Wave', {m:'reveal', wan:'bounce', wave:1, st:.14, sc:'#000'}]],
// نسخ ستايل ١: كبسولة داكنة صغيرة، والكلمة اللي تنقال يطلع وراها مربع وردي
sc1: [
  ['sc1_box', 'مربع وردي', 'Pink word box', {m:'kara', bg:'box', bgc:'rgba(14,14,20,.88)', bd:'rgba(255,255,255,.1)', bw:2, hl:'box', hlc:'#E8408A', hlt:'#FFFFFF', font:'IBM Plex Sans Arabic', up:.62, an:'pop'}],
  ['sc1_text', 'كلمة وردية', 'Pink word', {m:'kara', bg:'box', bgc:'rgba(14,14,20,.88)', bd:'rgba(255,255,255,.1)', bw:2, hl:'color', hlc:'#FF4F9A', font:'IBM Plex Sans Arabic', up:.62, an:'pop'}],
  ['sc1_dim', 'الباقي باهت', 'Dim the rest', {m:'kara', bg:'box', bgc:'rgba(14,14,20,.88)', bd:'rgba(255,255,255,.1)', bw:2, hl:'color', hlc:'#FF4F9A', fut:.4, font:'IBM Plex Sans Arabic', up:.62, an:'pop'}],
  ['sc1_glow', 'إطار وردي', 'Pink edge', {m:'kara', bg:'box', bgc:'rgba(20,10,16,.9)', bd:'#FF4F9A', bw:3, hl:'box', hlc:'#E8408A', hlt:'#FFFFFF', font:'IBM Plex Sans Arabic', up:.62, an:'pop'}],
  ['sc1_lime', 'مربع ليموني', 'Lime word box', {m:'kara', bg:'box', bgc:'rgba(14,14,20,.88)', bd:'rgba(255,255,255,.1)', bw:2, hl:'box', hlc:'#C6FF3D', hlt:'#111111', font:'IBM Plex Sans Arabic', up:.62, an:'pop'}],
  ['sc1_cyan', 'مربع سماوي', 'Cyan word box', {m:'kara', bg:'box', bgc:'rgba(14,14,20,.88)', bd:'rgba(255,255,255,.1)', bw:2, hl:'box', hlc:'#3DE0FF', hlt:'#111111', font:'IBM Plex Sans Arabic', up:.62, an:'pop'}],
  ['sc1_reveal', 'كلمة تنضاف', 'Word by word pill', {m:'reveal', wan:'pop', bg:'box', bgc:'rgba(14,14,20,.88)', bd:'rgba(255,255,255,.1)', bw:2, hl:'color', hlc:'#FF4F9A', font:'IBM Plex Sans Arabic', up:.62}],
  ['sc1_line', 'كل سطر بصندوق', 'Box per line', {m:'kara', bg:'line', bgc:'rgba(14,14,20,.88)', hl:'box', hlc:'#E8408A', hlt:'#FFFFFF', font:'IBM Plex Sans Arabic', up:.66, an:'pop'}],
  ['sc1_pixel', 'بكسل ليموني', 'Pixel lime', {bg:'box', bgc:'rgba(8,12,8,.92)', bd:'#C6FF3D', bw:4, col:'#C6FF3D', font:'Handjet', up:.95, an:'pop'}],
  ['sc1_pixpink', 'بكسل وردي', 'Pixel pink', {bg:'box', bgc:'rgba(16,8,12,.92)', bd:'#FF4F9A', bw:4, col:'#FF4F9A', font:'Handjet', up:.95, an:'pop'}]]
};

export const CS = []; export const BY = {};
CATS.forEach(([c]) => L[c].forEach(([id, ar, en, p]) => {
  // لون التمييز الثابت بالستايل يصير «لون التمييز» الافتراضي عشان المستخدم يقدر يغيره
  for(const k of ['hlc', 'glow']) if(typeof p[k] === 'string' && p[k][0] === '#'){ if(!p.acc) p.acc = p[k]; if(p[k] === p.acc) p[k] = 'A'; }
  const o = {id, ar, en, cat:c, p}; CS.push(o); BY[id] = o; }));
// أسماء إنجليزي للواجهة
try{ const N = G.EN7 || (G.EN7 = {}); CS.forEach(o => { N[o.ar] = o.en; }); CATS.forEach(([, ar, en]) => { N[ar] = en; }); }catch(e){}

const col = (v, S) => v === 'C' ? S.color : v === 'A' ? S.accent : v;
function paint(c, v, S, x0, y0, x1, y1){ v = col(v, S); if(Array.isArray(v)){ const g = c.createLinearGradient(x0, y0, x1, y1); v.forEach((k, i) => g.addColorStop(i / (v.length - 1), col(k, S))); return g; } return v; }
function rr(c, x, y, w, h, r){ H.rr(c, x, y, w, h, Math.min(r, h / 2, w / 2)); }

// أنيميشن دخول (يرجع alpha, dx, dy, scale, rot)
function anim(kind, t, sz){ t = clamp(t, 0, 1); const o = {a:1, x:0, y:0, s:1, r:0};
  switch(kind){
    case 'pop': o.s = .55 + .45 * eb(t); o.a = clamp(t * 3, 0, 1); break;
    case 'bounce': o.y = -(1 - ebn(t)) * sz * .9; o.a = clamp(t * 4, 0, 1); break;
    case 'zoom': o.s = 1.6 - .6 * eo(t); o.a = t; break;
    case 'zoomout': o.s = .6 + .4 * eo(t); o.a = t; break;
    case 'drop': o.y = -(1 - eo(t)) * sz * 1.4; o.a = t; break;
    case 'up': o.y = (1 - eo(t)) * sz * .7; o.a = t; break;
    case 'slide': o.x = (1 - eo(t)) * sz * 1.6; o.a = t; break;
    case 'spin': o.r = (1 - eo(t)) * -.6; o.s = .7 + .3 * eb(t); o.a = t; break;
    case 'fade': o.a = eo(t); break;
    case 'none': break;
    default: o.a = clamp(t * 2.5, 0, 1); o.s = .9 + .1 * eb(t);
  } return o; }

// يرسم كلمة (أو جزء منها) بكل طبقاتها
function glyph(c, s, x, y, sz, p, S, fillV, o){ o = o || {};
  if(p.ext){ const d = Math.round(sz * (p.exd || .1)); c.fillStyle = col(p.ext, S); for(let i = d; i > 0; i -= 2) c.fillText(s, x + i * .5, y + i); }
  if(p.hard){ const d = sz * .07; c.fillStyle = col(p.hard, S); c.fillText(s, x + d, y + d); if(p.hard2){ c.fillStyle = col(p.hard2, S); c.fillText(s, x - d, y + d * .6); } }
  if(p.sh === 'soft'){ c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = sz * .3; c.shadowOffsetY = sz * .06; }
  else if(p.sh === 'deep'){ c.shadowColor = 'rgba(0,0,0,.85)'; c.shadowBlur = sz * .45; c.shadowOffsetY = sz * .12; }
  const gl = o.glow || p.glow;
  if(p.st){ c.lineWidth = sz * p.st; c.strokeStyle = col(p.sc || '#000', S); c.lineJoin = 'round'; if(gl){ c.shadowColor = col(gl, S); c.shadowBlur = sz * (p.gl || .4); } c.strokeText(s, x, y); if(!gl){ c.shadowBlur = 0; c.shadowOffsetY = 0; } }
  if(fillV !== 'none'){ const w = c.measureText(s).width; c.fillStyle = paint(c, fillV, S, x, y - sz * .5, x, y + sz * .5); void w;
    if(gl){ c.shadowColor = col(gl, S); c.shadowBlur = sz * (p.gl || .4); c.fillText(s, x, y); if(p.glow2){ c.shadowColor = col(p.glow2, S); c.shadowBlur = sz * .8; } c.shadowBlur = sz * .15; }
    c.fillText(s, x, y); }
  c.shadowBlur = 0; c.shadowOffsetY = 0; c.shadowColor = 'transparent'; }

export function drawCapX(c, g, lt, S){
  const st = BY[S.style] || BY.bold, p = st.p, words = String(g.text).split(/\s+/).filter(Boolean); if(!words.length) return;
  const n = words.length, dur = Math.max(.1, g.dur), k = clamp(lt / dur, 0, 1), wi = Math.min(n - 1, Math.floor(k * n)), wt = i => i * dur / n;
  const font = S.font || p.font || 'Tajawal', sz = S.size * (p.up || 1), rtl = AR.test(g.text), dir = rtl ? -1 : 1, m = p.m || 'line';
  c.save(); c.font = H.F(font, sz); c.textBaseline = 'middle'; c.direction = rtl ? 'rtl' : 'ltr'; c.textAlign = 'center';
  const inT = clamp(lt / .3, 0, 1), outT = clamp((dur - lt) / .2, 0, 1), A0 = anim(p.an || 'pop0', inT, sz);
  c.globalAlpha = A0.a * outT; c.translate(A0.x, A0.y); c.scale(A0.s, A0.s); if(p.rot) c.rotate(p.rot * Math.PI / 180); if(A0.r) c.rotate(A0.r);
  if(p.flick){ const f = Math.sin(lt * 37) + Math.sin(lt * 23); if(f > 1.7) c.globalAlpha *= .35; }
  // أي الكلمات تبان
  let show = words.map((_, i) => i); if(m === 'word') show = p.pair ? [wi - (wi % 2), wi - (wi % 2) + 1].filter(i => i < n) : [wi]; if(m === 'reveal') show = show.filter(i => i <= wi);
  const sp = Math.max(c.measureText('ا ا').width - c.measureText('اا').width, sz * .28), wd = words.map(w => c.measureText(w).width), maxW = m === 'word' && !p.pair ? 1e9 : 900;
  // نقسم على سطور (للتريند كلمتين فوق بعض)
  const lines = []; let cur = [], cw = 0; const layoutSet = m === 'reveal' || m === 'type' ? words.map((_, i) => i) : show;
  layoutSet.forEach(i => { const w = wd[i]; if(cur.length && (cw + sp + w > maxW || (p.pair && cur.length >= 1))){ lines.push(cur); cur = []; cw = 0; } cw += (cur.length ? sp : 0) + w; cur.push(i); }); if(cur.length) lines.push(cur);
  const lh = sz * (p.ls || 1.25), y0 = -(lines.length - 1) * lh / 2, pos = {};
  lines.forEach((ln, li) => { const tw = ln.reduce((a, i) => a + wd[i], 0) + sp * (ln.length - 1); let x = dir < 0 ? tw / 2 : -tw / 2; ln.forEach(i => { const cx = x + dir * wd[i] / 2; pos[i] = [cx, y0 + li * lh, li]; x += dir * (wd[i] + sp); }); });
  // الخلفيات
  const padX = sz * .38, padY = sz * .2, bgc = p.bgc && paint(c, p.bgc, S, 0, 0, 0, 0);
  const lineBox = ln => { const xs = ln.map(i => pos[i][0]), w = ln.reduce((a, i) => a + wd[i], 0) + sp * (ln.length - 1), cx = (Math.max(...xs.map((x, j) => x + wd[ln[j]] / 2)) + Math.min(...xs.map((x, j) => x - wd[ln[j]] / 2))) / 2; return [cx - w / 2 - padX, pos[ln[0]][1] - sz * .5 - padY, w + padX * 2, sz + padY * 2]; };
  if(p.bg === 'bar'){ c.fillStyle = bgc; c.fillRect(-560, y0 - lh / 2 - padY * 1.5, 1120, lines.length * lh + padY * 3); }
  else if(p.bg === 'box' || p.bg === 'pill'){ const bs = lines.map(lineBox), x0 = Math.min(...bs.map(b => b[0])), x1 = Math.max(...bs.map(b => b[0] + b[2])), yA = bs[0][1], yB = bs[bs.length - 1][1] + bs[bs.length - 1][3];
    if(p.bsh){ c.fillStyle = col(p.bsh, S); rr(c, x0 + sz * .12, yA + sz * .12, x1 - x0, yB - yA, sz * .25); c.fill(); }
    c.fillStyle = bgc; rr(c, x0, yA, x1 - x0, yB - yA, p.bg === 'pill' ? 999 : sz * .25); c.fill(); if(p.bd){ c.lineWidth = p.bw || 3; c.strokeStyle = col(p.bd, S); c.stroke(); } }
  else if(p.bg === 'line'){ lines.forEach(ln => { const b = lineBox(ln); c.fillStyle = bgc; rr(c, b[0], b[1], b[2], b[3], sz * .22); c.fill(); }); }
  // زخارف
  if(p.deco === 'lines'){ const w = Math.max(...lines.map(ln => ln.reduce((a, i) => a + wd[i], 0) + sp * (ln.length - 1))) / 2 + sz * .6, yA = y0 - lh * .75, yB = y0 + (lines.length - 1) * lh + lh * .75; c.strokeStyle = col('A', S); c.lineWidth = 3; c.beginPath(); c.moveTo(-w * k - 20, yA); c.lineTo(w * k + 20, yA); c.moveTo(-w * k - 20, yB); c.lineTo(w * k + 20, yB); c.stroke(); }
  if(p.deco === 'bar'){ const yA = y0 - lh * .5, yB = y0 + (lines.length - 1) * lh + lh * .5, w = Math.max(...lines.map(ln => ln.reduce((a, i) => a + wd[i], 0) + sp * (ln.length - 1))) / 2; c.fillStyle = col('A', S); c.fillRect(dir < 0 ? w + sz * .3 : -w - sz * .3 - 8, yA, 8, yB - yA); }
  if(p.deco === 'quote'){ c.save(); c.font = H.F('Amiri', sz * 2); c.fillStyle = col('A', S); c.globalAlpha *= .8; c.fillText('”', 0, y0 - lh * 1.1); c.restore(); }
  // الكتابة حرف حرف
  let chars = Infinity; if(m === 'type'){ const all = words.join(' ').length; chars = Math.ceil(clamp(lt / Math.max(.3, dur * .75), 0, 1) * all); }
  let used = 0, lastXY = null;
  const order = m === 'type' || m === 'reveal' ? words.map((_, i) => i) : show;
  order.forEach(i => { if(!pos[i]) return; let s = words[i]; const [x, y] = pos[i];
    if(m === 'type'){ if(used >= chars) return; if(used + s.length > chars) s = s.slice(0, chars - used); used += words[i].length + 1; }
    if(m === 'reveal' && i > wi) return;
    const isCur = i === wi, past = i < wi; c.save();
    // حركة كل كلمة
    let wa = {a:1, x:0, y:0, s:1, r:0}; if((m === 'word' || m === 'reveal') && p.wan){ wa = anim(p.wan, (lt - wt(i)) / .22, sz); }
    if(p.wave){ wa.y += Math.sin(lt * 5 + i * .9) * sz * .06; }
    if(p.shake && isCur){ wa.x += Math.sin(lt * 61) * sz * .025; wa.y += Math.cos(lt * 47) * sz * .025; }
    if(p.rotw) wa.r += ((i % 3) - 1) * .06;
    c.translate(x + wa.x, y + wa.y); c.globalAlpha *= wa.a; if(wa.r) c.rotate(wa.r); if(wa.s !== 1) c.scale(wa.s, wa.s);
    let fill = p.fill || 'C'; if(p.fill2 && pos[i][2] % 2) fill = p.fill2; if(p.alt && i % 2) fill = 'A'; if(p.last && i === n - 1) fill = p.last;
    let gl = null; const kara = m === 'kara' || (m === 'reveal' && p.hl);
    if(kara){ if(!isCur){ const fa = past ? p.past : p.fut; if(typeof fa === 'number') c.globalAlpha *= fa; else if(past && fa) fill = fa; }
      else { const hc = p.hlc || 'A', W2 = c.measureText(s).width;
        if(p.hl === 'color') fill = hc;
        else if(p.hl === 'scale'){ fill = hc; const q = 1 + .12 * eb(clamp((lt - wt(i)) / .15, 0, 1)); c.scale(q, q); }
        else if(p.hl === 'glow'){ gl = p.hlc || 'A'; }
        else if(p.hl === 'box' || p.hl === 'pill'){ c.fillStyle = paint(c, hc, S, 0, 0, 0, 0); rr(c, -W2 / 2 - sz * .18, -sz * .55, W2 + sz * .36, sz * 1.1, p.hl === 'pill' ? 999 : sz * .18); c.fill(); if(p.hlt) fill = p.hlt; }
        else if(p.hl === 'under'){ c.fillStyle = col(hc, S); c.fillRect(-W2 / 2, sz * .52, W2 * clamp((lt - wt(i)) / .2, 0, 1), sz * .1); }
        else if(p.hl === 'mark'){ c.fillStyle = H.hexA ? H.hexA(col(hc, S).slice(0, 7), .55) : col(hc, S); c.fillRect(-W2 / 2 - sz * .08, -sz * .05, (W2 + sz * .16) * clamp((lt - wt(i)) / .2, 0, 1) , sz * .42); } } }
    if(p.wbg){ const W2 = c.measureText(s).width; c.fillStyle = paint(c, p.wbg, S, 0, 0, 0, 0); rr(c, -W2 / 2 - sz * .2, -sz * .58, W2 + sz * .4, sz * 1.16, sz * .2); c.fill(); }
    glyph(c, s, 0, 0, sz, p, S, fill, {glow:gl});
    c.restore(); lastXY = [x, y, c.measureText(s).width]; });
  if(p.cursor && lastXY && Math.floor(lt * 2.5) % 2 === 0){ const [x, y, w] = lastXY; c.fillStyle = col(p.col && p.col !== '#111111' ? 'C' : 'A', S); c.fillRect(x + dir * (w / 2 + sz * .12) - (dir < 0 ? sz * .08 : 0), y - sz * .45, sz * .08, sz * .9); }
  c.restore();
}

// لما يختار ستايل: نحط خطه وألوانه الافتراضية (والمستخدم يقدر يغيرها بعدين)
export function presetCap(id){ const o = BY[id]; if(!o) return null; const p = o.p; return {style:id, font:p.font || 'Tajawal', color:p.col || '#FFFFFF', accent:p.acc || '#E99320'}; }
