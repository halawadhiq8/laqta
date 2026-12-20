"""يولّد ٦ أيقونات للتطبيق بألوان اللوحة (Orange & Teal) كـ SVG في design/icons/.
النص العربي يتحوّل لمسارات من خط Readex Pro نفسه (بالتشكيل الصحيح عن طريق harfbuzz)."""
import io, os
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'design', 'icons'); os.makedirs(OUT, exist_ok=True)
C0, C1, C2, C3, C4, C5, C6 = '#050C0E', '#132B35', '#1C3B42', '#4A7983', '#7DA7A6', '#BD3F16', '#E99320'


def text_path(txt, wght, size, cx, cy):
    """يرجّع مسار SVG للنص متوسّط على (cx, cy)، وعرضه وارتفاعه."""
    src = TTFont(os.path.join(ROOT, 'fonts/readex/rx0.woff2')); src.flavor = None
    f = instantiateVariableFont(src, {'wght': wght}); buf = io.BytesIO(); f.save(buf); data = buf.getvalue()
    face = hb.Face(data); font = hb.Font(face); b = hb.Buffer(); b.add_str(txt); b.guess_segment_properties(); hb.shape(font, b, {})
    tt = TTFont(io.BytesIO(data)); gs = tt.getGlyphSet(); order = tt.getGlyphOrder(); upm = tt['head'].unitsPerEm
    k = size / upm; pen = SVGPathPen(gs); x = 0
    xs, ys = [], []
    from fontTools.pens.boundsPen import BoundsPen
    for info, pos in zip(b.glyph_infos, b.glyph_positions):
        g = order[info.codepoint]
        t = TransformPen(pen, (1, 0, 0, 1, x + pos.x_offset, pos.y_offset)); gs[g].draw(t)
        bp = BoundsPen(gs); gs[g].draw(bp)
        if bp.bounds: xs += [bp.bounds[0] + x + pos.x_offset, bp.bounds[2] + x + pos.x_offset]; ys += [bp.bounds[1] + pos.y_offset, bp.bounds[3] + pos.y_offset]
        x += pos.x_advance
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    w, h = (x1 - x0) * k, (y1 - y0) * k
    # الخط محاوره y لفوق، الـ SVG لتحت
    tf = f'translate({cx - w / 2 - x0 * k:.2f} {cy + h / 2 + y0 * k:.2f}) scale({k:.5f} {-k:.5f})'
    return f'<path transform="{tf}" d="{pen.getCommands()}"/>', w, h


def svg(body, defs=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><defs>{defs}</defs>{body}</svg>'


BG = f'''<radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="{C2}"/><stop offset=".55" stop-color="{C1}"/><stop offset="1" stop-color="{C0}"/></radialGradient>'''
BGR = '<rect width="1024" height="1024" fill="url(#bg)"/>'
GRAIN = '''<filter id="gr" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .05 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>'''

icons = {}

# ١ — عدسة: زجاج العدسة وانعكاس برتقالي وتيل (درجة Orange & Teal نفسها)
ticks = ''.join(f'<line x1="512" y1="168" x2="512" y2="{186 if i % 5 else 200}" transform="rotate({i * 6} 512 512)"/>' for i in range(60))
icons['1-lens'] = svg(f'''{BGR}
<circle cx="512" cy="512" r="370" fill="{C0}"/>
<circle cx="512" cy="512" r="370" fill="none" stroke="{C2}" stroke-width="10"/>
<g stroke="{C3}" stroke-width="5" stroke-linecap="round" opacity=".8">{ticks}</g>
<circle cx="512" cy="512" r="300" fill="url(#glass)"/>
<circle cx="512" cy="512" r="300" fill="none" stroke="{C1}" stroke-width="18"/>
<circle cx="512" cy="512" r="190" fill="none" stroke="{C2}" stroke-width="6" opacity=".9"/>
<path d="M330 420 A200 200 0 0 1 470 320" fill="none" stroke="url(#or)" stroke-width="34" stroke-linecap="round"/>
<path d="M694 604 A200 200 0 0 1 560 708" fill="none" stroke="{C4}" stroke-width="26" stroke-linecap="round" opacity=".9"/>
<circle cx="420" cy="410" r="16" fill="#fff" opacity=".85"/>
<circle cx="512" cy="512" r="58" fill="{C0}"/><circle cx="512" cy="512" r="58" fill="none" stroke="{C5}" stroke-width="6" opacity=".7"/>''',
 BG + f'''<radialGradient id="glass" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="{C3}"/><stop offset=".45" stop-color="{C1}"/><stop offset="1" stop-color="{C0}"/></radialGradient>
<linearGradient id="or" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="{C5}"/><stop offset="1" stop-color="{C6}"/></linearGradient>''')

# ٢ — حدقة الكاميرا: ٦ شفرات حقيقية (كل شفرة تمتد من ضلع الفتحة للإطار) والفتحة تتوهج برتقالي
import math
R, r0, rot = 352, 118, math.radians(12)
V = [(512 + r0 * math.cos(rot + i * math.pi / 3), 512 + r0 * math.sin(rot + i * math.pi / 3)) for i in range(6)]
def hit(p, q):  # نمدّ الخط من p باتجاه q لين يوصل الدائرة الكبيرة
    dx, dy = q[0] - p[0], q[1] - p[1]; fx, fy = p[0] - 512, p[1] - 512
    A = dx * dx + dy * dy; B = 2 * (fx * dx + fy * dy); Cc = fx * fx + fy * fy - R * R; t = (-B + math.sqrt(B * B - 4 * A * Cc)) / (2 * A)
    return (p[0] + t * dx, p[1] + t * dy)
Aa = [hit(V[i], V[(i + 1) % 6]) for i in range(6)]
shade = [C3, C2, C3, C2, C3, C2]
blades = ''
for i in range(6):
    p0, p1, p2 = V[i], Aa[i], Aa[i - 1]
    blades += f'<path d="M{p0[0]:.1f} {p0[1]:.1f} L{p1[0]:.1f} {p1[1]:.1f} A{R} {R} 0 0 0 {p2[0]:.1f} {p2[1]:.1f} Z" fill="url(#bl{i % 2})"/>'
    blades += f'<line x1="{p0[0]:.1f}" y1="{p0[1]:.1f}" x2="{p1[0]:.1f}" y2="{p1[1]:.1f}" stroke="{C4}" stroke-width="5" opacity=".55"/>'
hexo = ' '.join(f'{x:.1f},{y:.1f}' for x, y in V)
icons['2-aperture'] = svg(f'''{BGR}
<circle cx="512" cy="512" r="{R + 30}" fill="{C0}"/>
<circle cx="512" cy="512" r="{R + 30}" fill="none" stroke="{C2}" stroke-width="8"/>
{blades}
<polygon points="{hexo}" fill="url(#hot)"/>
<circle cx="512" cy="512" r="{R}" fill="none" stroke="{C0}" stroke-width="10"/>''',
 BG + f'''<radialGradient id="hot" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#FFD9A0"/><stop offset=".35" stop-color="{C6}"/><stop offset="1" stop-color="{C5}"/></radialGradient>
<linearGradient id="bl0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{C3}"/><stop offset="1" stop-color="{C1}"/></linearGradient>
<linearGradient id="bl1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C2}"/><stop offset="1" stop-color="{C1}"/></linearGradient>''')

# ٣ — كادر التصوير: زوايا الفيوفايندر ونقطة تسجيل برتقالية
icons['3-frame'] = svg(f'''{BGR}
<g fill="none" stroke="{C4}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round">
<path d="M232 372V280a48 48 0 0 1 48-48h92M652 232h92a48 48 0 0 1 48 48v92M792 652v92a48 48 0 0 1-48 48h-92M372 792h-92a48 48 0 0 1-48-48v-92"/></g>
<g stroke="{C3}" stroke-width="6" opacity=".55"><line x1="512" y1="430" x2="512" y2="594"/><line x1="430" y1="512" x2="594" y2="512"/></g>
<circle cx="512" cy="512" r="150" fill="{C5}" opacity=".18"/>
<circle cx="512" cy="512" r="88" fill="url(#rec)"/>''',
 BG + f'''<radialGradient id="rec" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="{C6}"/><stop offset="1" stop-color="{C5}"/></radialGradient>''')

# ٤ — حرف «ل» خفيف كبير بتدرج برتقالي، ونقطة تسجيل
lam, w, h = text_path('ل', 360, 720, 512, 530)
icons['4-lam'] = svg(f'''{BGR}
<g fill="url(#lg)">{lam}</g>
<circle cx="330" cy="330" r="50" fill="{C4}"/>''',
 BG + f'''<linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C6}"/><stop offset="1" stop-color="{C5}"/></linearGradient>''')

# ٥ — كلمة «لقطة» بيضا خفيفة، وتحتها خط تايملاين ونقطة برتقالية
word, w, h = text_path('لقطة', 300, 330, 512, 470)
icons['5-word'] = svg(f'''{BGR}
<rect width="1024" height="1024" fill="url(#glow)"/>
<g fill="#F4F1EA">{word}</g>
<line x1="232" y1="700" x2="792" y2="700" stroke="{C3}" stroke-width="10" stroke-linecap="round"/>
<line x1="232" y1="700" x2="560" y2="700" stroke="{C6}" stroke-width="10" stroke-linecap="round"/>
<circle cx="560" cy="700" r="26" fill="{C6}"/>''', BG + f'<radialGradient id="glow" cx="50%" cy="100%" r="70%"><stop offset="0" stop-color="{C5}" stop-opacity=".55"/><stop offset="1" stop-color="{C5}" stop-opacity="0"/></radialGradient>')

# ٦ — كادر فيلم: ثقوب الشريط، وجوّاه شمس برتقالية على بحر تيل (لقطة غروب)
holes = ''.join(f'<rect x="{180 + i * 120}" y="{y}" width="64" height="44" rx="12" fill="{C0}"/>' for i in range(6) for y in (196, 784))
icons['6-film'] = svg(f'''<rect width="1024" height="1024" fill="{C0}"/>
<rect x="132" y="160" width="760" height="704" rx="64" fill="{C1}"/>
{holes}
<clipPath id="win"><rect x="182" y="276" width="660" height="472" rx="36"/></clipPath>
<g clip-path="url(#win)">
<rect x="182" y="276" width="660" height="472" fill="url(#sky)"/>
<circle cx="512" cy="560" r="120" fill="url(#sun)"/>
<rect x="182" y="560" width="660" height="200" fill="url(#sea)"/>
<g stroke="{C6}" stroke-width="10" stroke-linecap="round" opacity=".75"><line x1="440" y1="600" x2="584" y2="600"/><line x1="468" y1="636" x2="556" y2="636"/><line x1="492" y1="668" x2="532" y2="668"/></g>
</g>''',
 f'''<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C2}"/><stop offset=".7" stop-color="{C5}"/><stop offset="1" stop-color="{C6}"/></linearGradient>
<radialGradient id="sun" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#FFE2B0"/><stop offset="1" stop-color="{C6}"/></radialGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{C3}"/><stop offset="1" stop-color="{C1}"/></linearGradient>''')

for k, s in icons.items():
    open(os.path.join(OUT, k + '.svg'), 'w').write(s)
print('ok', list(icons))
