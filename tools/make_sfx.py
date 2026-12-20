"""مكتبة المؤثرات الصوتية لـ«لقطة»: كل الأصوات مصنوعة هني بالحساب (بدون حقوق لأحد).
عشر أقسام. يطلع sfx/<key>.m4a و sfx/lib.json.
تشغيل:  tools/.venv/bin/python tools/make_sfx.py"""
import os, json, wave, subprocess, tempfile
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'sfx'); SR = 44100
rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
N = lambda n: rng.standard_normal(n)


# ---------------------------------------------------------------- أدوات
def _f(kind, x, f, order=2):
    if kind == 'band':
        hi = min(SR / 2 - 200, f[1]); lo = min(max(20, f[0]), hi * .7); f = [lo, hi]
    else: f = min(max(20, f), SR / 2 - 200)
    return sosfilt(butter(order, f, kind, fs=SR, output='sos'), x)
lp = lambda x, f, o=2: _f('low', x, f, o)
hp = lambda x, f, o=2: _f('high', x, f, o)
bp = lambda x, a, b, o=2: _f('band', x, [a, b], o)

def sweep(x, f0, f1, q=1.6, blocks=48, curve=None):
    """فلتر يتحرك من f0 إلى f1 (أساس كل ووش)"""
    n = len(x); out = np.zeros_like(x); bs = n // blocks + 1
    for b in range(blocks):
        a, e = b * bs, min(n, (b + 1) * bs)
        if a >= e: break
        u = b / blocks if curve is None else curve(b / blocks)
        f = f0 * (f1 / f0) ** u; seg = x[max(0, a - 1500):e]
        out[a:e] = bp(seg, f / q, f * q)[-(e - a):]
    return out

def env(n, a=.005, r=.3, hold=0):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a - hold) / max(r, 1e-4))

def bell(n, p=2.0, peak=.5):
    u = np.linspace(0, 1, n); return np.where(u < peak, (u / peak) ** p, ((1 - u) / (1 - peak)) ** p)

def tone(freq, d, kind='sin'):
    t = T(d); f = np.broadcast_to(freq, t.shape) if np.ndim(freq) else np.full(t.shape, freq)
    ph = 2 * np.pi * np.cumsum(f) / SR
    if kind == 'sin': return np.sin(ph)
    if kind == 'saw': return 2 * ((ph / (2 * np.pi)) % 1) - 1
    if kind == 'sq': return np.sign(np.sin(ph))
    if kind == 'tri': return 2 * np.abs(2 * ((ph / (2 * np.pi)) % 1) - 1) - 1

def pan(m, p):
    p = np.broadcast_to(p, m.shape); return np.stack([m * np.cos((p + 1) * np.pi / 4), m * np.sin((p + 1) * np.pi / 4)], 1)

def st(m, w=.0):  # مونو → ستيريو مع شوية عرض
    if w <= 0: return np.stack([m, m], 1)
    d = int(.011 * SR); r = np.concatenate([np.zeros(d), m[:-d]]); return np.stack([m, m * (1 - w) + r * w], 1)

def reverb(s, mix=.25, d=1.6, decay=3.0, bright=6000):
    if s.ndim == 1: s = st(s)
    t = T(d); e = np.exp(-t * decay)
    h = np.stack([lp(N(len(t)), bright) * e, lp(N(len(t)), bright) * e], 1) * .06
    x = np.vstack([s, np.zeros((len(h), 2))])
    wet = np.stack([fftconvolve(x[:, 0], h[:, 0])[:len(x)], fftconvolve(x[:, 1], h[:, 1])[:len(x)]], 1)
    y = x * (1 - mix) + wet * mix * 3
    nz = np.where(np.abs(y).max(1) > 1e-4 * np.abs(y).max())[0]
    return y[:nz[-1] + 1] if len(nz) else y

def cat(*parts):
    parts = [p if p.ndim == 2 else st(p) for p in parts]; return np.vstack(parts)

def mix(*parts):
    parts = [p if p.ndim == 2 else st(p) for p in parts]; n = max(len(p) for p in parts); o = np.zeros((n, 2))
    for p in parts: o[:len(p)] += p
    return o

def at(s, sec, total=None):
    s = s if s.ndim == 2 else st(s); pad = np.zeros((int(sec * SR), 2)); o = np.vstack([pad, s])
    if total: o = np.vstack([o, np.zeros((max(0, int(total * SR) - len(o)), 2))])[:int(total * SR)]
    return o

def loopable(s, fade=.6):
    """للأجواء: نخلي البداية تتداخل مع النهاية عشان تتكرر بدون قطعة"""
    s = s if s.ndim == 2 else st(s); f = int(fade * SR); a = s[:-f].copy(); w = np.linspace(0, 1, f)[:, None]
    a[:f] = a[:f] * w + s[-f:] * (1 - w); return a

LIB, CATS = [], []
def save(key, cat_id, name, s, gain=.89):
    s = s if s.ndim == 2 else st(s); s = s / (np.abs(s).max() + 1e-9) * gain
    f = min(len(s) // 4, int(.008 * SR)); s[-f:] *= np.linspace(1, 0, f)[:, None]
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tf: path = tf.name
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((s * 32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-c:a', 'aac', '-b:a', '112k', os.path.join(OUT, key + '.m4a')], check=True)
    os.unlink(path); LIB.append({'k': key, 'c': cat_id, 'n': name, 'd': round(len(s) / SR, 2)})


# ---------------------------------------------------------------- مكونات متكررة
def whoosh(d, f0, f1, dirn=1, air=1., body=.6, peak=.55, q=1.7):
    n = int(d * SR); sh = bell(n, 2.2, peak)
    a = sweep(N(n), f0 * 3, f1 * 3, q) * air; b = sweep(N(n), f0, f1, q * .8) * body
    u = np.linspace(-1, 1, n) * dirn * .85
    return pan((a + b) * sh, u)

def hit(d=1.8, sub=48, bright=1.0):
    n = int(d * SR); t = T(d)
    s = np.sin(2 * np.pi * (sub + 70 * np.exp(-t * 18)) * t) * env(n, .002, .55)
    c = hp(N(n), 1200) * env(n, .001, .05) * .5 * bright
    m = lp(N(n), 400) * env(n, .002, .25) * .6
    return reverb(s + c + m, .3, 2.2, 2.2)

def impact_tail(d=3.0): return hit(d, 42, .8)

def click(freq=3000, d=.04, noise=.6):
    n = int(d * SR); return (np.sin(2 * np.pi * freq * T(d)) * .6 + bp(N(n), freq * .6, freq * 1.6) * noise) * env(n, .0005, .008)

def chirp(f0, f1, d, kind='sin'):
    n = int(d * SR); f = f0 * (f1 / f0) ** np.linspace(0, 1, n); return tone(f, d, kind)

def shimmer(d=1.6, base=2600, k=14):
    n = int(d * SR); o = np.zeros(n)
    for i in range(k):
        f = base * (1 + rng.random() * 1.8); s0 = int(rng.random() * n * .6); m = n - s0
        o[s0:] += np.sin(2 * np.pi * f * np.arange(m) / SR) * env(m, .002, .25 + rng.random() * .3) * (.3 + rng.random() * .7)
    return reverb(o, .45, 2.0, 2.4, 9000)

def crackle(d, rate=30, f=(1500, 7000)):
    n = int(d * SR); o = np.zeros(n); k = int(d * rate)
    for _ in range(k):
        p = int(rng.random() * (n - 800)); L = int(SR * (.002 + rng.random() * .01))
        o[p:p + L] += N(L) * env(L, .0003, .003) * (.3 + rng.random())
    return bp(o, *f)

def step(surface='sand'):
    d = .32; n = int(d * SR)
    if surface == 'sand': s = lp(bp(N(n), 300, 4000), 3500) * env(n, .015, .09) + crackle(d, 80, (2000, 8000)) * .3 * env(n, .01, .1)
    else: s = crackle(d, 260, (800, 6000)) * env(n, .004, .1) + lp(N(n), 300) * env(n, .003, .05) * .5
    return s

def engine(rpm, d, cyl=8, rough=.25):
    """صوت مكينة: نبضات الاحتراق بتردد = rpm/60 × cyl/2 مع خشونة"""
    n = int(d * SR); r = np.broadcast_to(rpm, (n,)) if np.ndim(rpm) else np.full(n, rpm)
    fire = r / 60 * cyl / 2; ph = np.cumsum(fire) / SR
    pulse = np.maximum(0, np.sin(2 * np.pi * ph)) ** 6
    j = 1 + rough * lp(N(n), 40) * 3
    body = lp(pulse * j, 900) * 1.4 + lp(N(n), 300) * .08
    harm = tone(fire, d, 'saw') * .15 + tone(fire * .5, d, 'sin') * .4
    return lp(body + lp(harm, 600), 1800)


# ======================================================================
# ١) ووش
c = 'whoosh'; CATS.append([c, 'ووش'])
save('wh_soft', c, 'ووش ناعم', reverb(whoosh(.75, 300, 2200, 1, 1, .4), .25))
save('wh_hard', c, 'ووش قوي', reverb(whoosh(.45, 200, 3500, -1, 1.2, .9), .2))
save('wh_fast', c, 'ووش سريع', reverb(whoosh(.22, 700, 6000, 1, 1, .25), .15, 1.0))
save('wh_deep', c, 'ووش عميق طويل', reverb(whoosh(1.4, 90, 900, -1, .5, 1.2, .6), .35, 2.4))
save('wh_air', c, 'ووش هوا', reverb(whoosh(.9, 600, 5000, 1, 1.4, .1), .3))
save('wh_double', c, 'ووش دبل', reverb(cat(whoosh(.3, 400, 3000, 1), whoosh(.35, 300, 2600, -1)), .2))
save('wh_reverse', c, 'ووش معكوس', reverb(whoosh(.9, 150, 4000, 1, 1, .7, .92), .1, .6))
fb = int(1.1 * SR); dop = 520 * (1.25 - .5 / (1 + np.exp(-(np.linspace(-6, 6, fb)))))
save('wh_flyby', c, 'مرور سريع (فلاي باي)', reverb(mix(whoosh(1.1, 250, 2500, 1, 1, .6), pan(tone(dop, 1.1, 'saw') * bell(fb, 2.5) * .12, np.linspace(-.9, .9, fb))), .25))
save('wh_cloth', c, 'ووش قماش', reverb(whoosh(.35, 500, 2500, -1, .8, .5) * (1 + .4 * lp(N(int(.35 * SR)), 30)[:, None]), .1, .8))
save('wh_sword', c, 'ضربة سيف بالهوا', reverb(mix(whoosh(.28, 900, 7000, 1, 1, .2), pan(chirp(2200, 4200, .28) * bell(int(.28 * SR), 3, .7) * .08, 0)), .25, 1.2))
fw = int(.9 * SR); save('wh_fire', c, 'ووش نار', reverb(mix(whoosh(.9, 120, 1600, 1, .6, 1.2), st(crackle(.9, 60, (800, 5000)) * bell(fw, 1.5) * .7)), .2))
save('wh_slowmo', c, 'ووش سلو موشن', reverb(whoosh(2.0, 60, 500, 1, .4, 1.3, .5, 1.3), .45, 3.0, 1.8))

# ٢) قلتش
c = 'glitch'; CATS.append([c, 'قلتش'])
def stutter(d=.6, k=8):
    n = int(d * SR); o = np.zeros(n); s = (tone(180, .05, 'sq') * .4 + hp(N(int(.05 * SR)), 2000) * .6)
    for i in range(k):
        p = int(i * n / k); L = min(len(s), n - p); o[p:p + L] += s[:L] * (.4 + .6 * rng.random())
    return o
def crush(x, bits=4, down=8):
    y = np.round(x * 2 ** bits) / 2 ** bits; return np.repeat(y[::down], down)[:len(x)]
save('gl_stutter', c, 'تقطيع ديجيتال', reverb(stutter(), .1, .5))
save('gl_crush', c, 'كرنش بت', crush(chirp(900, 120, .5, 'saw') * env(int(.5 * SR), .002, .3) + hp(N(int(.5 * SR)), 3000) * .3 * env(int(.5 * SR), .001, .12), 3, 12))
save('gl_short', c, 'قلتش قصير', crush(hp(N(int(.18 * SR)), 1500) * env(int(.18 * SR), .001, .06) + tone(1400, .18, 'sq') * .2 * env(int(.18 * SR), .001, .05), 5, 6))
gl = np.concatenate([crush(hp(N(int(rng.uniform(.03, .12) * SR)), rng.uniform(400, 3000)) * rng.uniform(.2, 1), 3, rng.integers(3, 20)) for _ in range(14)])
save('gl_long', c, 'قلتش طويل', gl)
save('gl_static', c, 'شحنة كهربا', bp(N(int(.45 * SR)), 2000, 9000) * env(int(.45 * SR), .001, .15) * (1 + np.sign(np.sin(2 * np.pi * 60 * T(.45)))) * .5)
vt = int(1.2 * SR); save('gl_vhs', c, 'تراكنق VHS', lp(N(vt), 5000) * .3 * (1 + .8 * np.sin(2 * np.pi * 3 * T(1.2))) + tone(15734 / 64, 1.2, 'sq') * .05)
save('gl_lost', c, 'انقطاع الإشارة', cat(tone(1000, .25) * .3 * env(int(.25 * SR), .002, 1), lp(N(int(.9 * SR)), 7000) * env(int(.9 * SR), .002, .6) * .6))
save('gl_buzz', c, 'زن كهربائي', (tone(120, .8, 'saw') * .4 + tone(240, .8, 'sq') * .1) * env(int(.8 * SR), .005, .5) * (np.random.default_rng(3).random(int(.8 * SR)) > .02))
save('gl_pixel', c, 'طقطقة بكسلات', crackle(.7, 140, (2500, 9000)) * bell(int(.7 * SR), 1.2, .3))
save('gl_data', c, 'تلف بيانات', crush(np.concatenate([tone(rng.choice([300, 600, 900, 1500, 2400]), .04, 'sq') * .5 for _ in range(18)]), 4, 4))

# ٣) انتقالات
c = 'trans'; CATS.append([c, 'انتقالات'])
save('tr_swoosh_hit', c, 'ووش + ضربة', mix(whoosh(.5, 300, 3000, 1), at(hit(1.6), .42)))
save('tr_boom', c, 'انتقال بوم سينمائي', mix(whoosh(.7, 120, 1500, -1, .5, 1), at(impact_tail(3), .62)))
rc = int(1.4 * SR); rev_cym = (hp(N(rc), 4000) * (np.linspace(0, 1, rc) ** 3))
save('tr_revcym', c, 'صنج معكوس + ضربة', mix(st(rev_cym), at(hit(1.5, 55), 1.38)))
ts = int(.9 * SR); f = 220 * (1 - np.linspace(0, 1, ts)) ** 1.5 + 20
save('tr_tapestop', c, 'وقفة شريط', lp(tone(f, .9, 'saw') * .5 + tone(f * 1.5, .9, 'saw') * .2, 2500) * env(ts, .001, .7))
rw = int(.9 * SR); save('tr_rewind', c, 'ترجيع', crush(bp(N(rw), 800, 6000) * (1 + .6 * np.sin(2 * np.pi * np.cumsum(np.linspace(8, 30, rw)) / SR)), 6, 2) * env(rw, .02, .5))
shut = lambda: cat(click(4000, .03, 1), np.zeros(int(.06 * SR)), click(2500, .05, 1))
save('tr_shutter', c, 'شتر كاميرا', reverb(shut(), .1, .4))
save('tr_punch', c, 'بنش زوم', mix(whoosh(.16, 400, 4000, 1, .8, .5, .9), at(hit(.8, 70, 1.3), .14)))
save('tr_slide', c, 'سلايد', whoosh(.4, 800, 2400, 1, .9, .3, .5, 2.5))
save('tr_page', c, 'قلبة صفحة', reverb(mix(whoosh(.3, 1500, 5000, -1, 1, .1), st(crackle(.3, 120, (2000, 8000)) * .4)), .1, .6))
save('tr_impact_wh', c, 'ضربة مع ووش', mix(at(hit(1.4, 50), 0), whoosh(.6, 2000, 200, 1, .9, .6, .2)))
sd = int(1.6 * SR); save('tr_subdrop', c, 'نزلة صب', np.sin(2 * np.pi * np.cumsum(90 * (1 - np.linspace(0, 1, sd)) + 28) / SR) * env(sd, .002, .9))
save('tr_swipe_pop', c, 'سحبة + بوب', cat(whoosh(.2, 900, 4000, 1, 1, .2), click(800, .08, .3) * 1.2))

# ٤) رايزر وداونر
c = 'riser'; CATS.append([c, 'رايزر وداونر'])
def riser(d, f0=200, f1=4000, tonal=True):
    n = int(d * SR); u = np.linspace(0, 1, n)
    nz = sweep(N(n), f0, f1, 1.4, 64) * u ** 2
    tn = (tone(80 * 2 ** (u * 3), d, 'saw') * .15 + tone(160 * 2 ** (u * 3), d, 'saw') * .08) * u ** 2 if tonal else 0
    return reverb(lp(nz + tn, 9000), .3, 1.5)
save('rs_noise2', c, 'رايزر نويز ٢ ثانية', riser(2, tonal=False))
save('rs_noise4', c, 'رايزر نويز ٤ ثواني', riser(4, 150, 6000, False))
save('rs_tension', c, 'رايزر توتر', riser(3, 100, 3000))
def shepard(d, up=True):
    n = int(d * SR); u = np.linspace(0, 1, n); o = np.zeros(n)
    for k in range(6):
        p = (k / 6 + (u if up else -u) * .5) % 1; f = 55 * 2 ** (p * 6); a = np.sin(np.pi * p) ** 2
        o += np.sin(2 * np.pi * np.cumsum(f) / SR) * a
    return reverb(o * np.minimum(1, u * 4), .3)
save('rs_shepard', c, 'رايزر شيبرد (ما يخلص)', shepard(4))
save('rs_synth', c, 'رايزر سنث', reverb(lp(tone(110 * 2 ** (np.linspace(0, 1, 3 * SR) * 2), 3, 'saw'), 3000) * np.linspace(0, 1, 3 * SR) ** 2, .3))
save('dn_reverse', c, 'داونر نويز', reverb(sweep(N(2 * SR), 5000, 150, 1.4, 64) * (1 - np.linspace(0, 1, 2 * SR)) ** 2, .3))
save('dn_sub', c, 'سب دروب', np.sin(2 * np.pi * np.cumsum(120 * (1 - np.linspace(0, 1, 2 * SR)) ** 2 + 25) / SR) * env(2 * SR, .002, 1.2))
save('dn_pitch', c, 'نزلة بيتش', reverb(lp(tone(600 * 2 ** (-np.linspace(0, 1, int(1.5 * SR)) * 3), 1.5, 'saw'), 2500) * env(int(1.5 * SR), .005, .8), .3))
pd = int(1.8 * SR); save('dn_power', c, 'باور داون', lp(tone(400 * (1 - np.linspace(0, 1, pd)) ** 2 + 30, 1.8, 'sq') * .4, 1800) * (1 - np.linspace(0, 1, pd)))
save('dn_braam', c, 'براام نازل', reverb(lp(tone(np.linspace(65, 40, 3 * SR), 3, 'saw') + tone(np.linspace(98, 60, 3 * SR), 3, 'saw') * .6, 700) * env(3 * SR, .02, 1.6), .4, 3, 1.6))

# ٥) طبيعة وأجواء (لوب)
c = 'nature'; CATS.append([c, 'طبيعة وأجواء'])
D = 8
def wind(d, base=400, gust=.6, hiss=.3):
    n = int(d * SR); g = 1 + gust * lp(N(n), 0.6) * 25
    w = sweep(N(n), base, base * 2.2, 2.2, 40, lambda u: (np.sin(u * 6.28) + 1) / 2) * g
    return st(w + hp(N(n), 5000) * hiss * g * .2, .6)
save('na_desert_wind', c, 'هوا صحرا', loopable(wind(D + .6)))
save('na_strong_wind', c, 'هوا قوي', loopable(wind(D + .6, 250, 1.2, .6)))
def rain(d, dens=1.):
    n = int(d * SR); b = lp(hp(N(n), 800), 9000) * .25 * dens
    return st(b + crackle(d, 900 * dens, (2500, 10000)) * .5, .7)
save('na_rain', c, 'مطر خفيف', loopable(rain(D + .6, .6)))
save('na_rain_heavy', c, 'مطر قوي', loopable(rain(D + .6, 1.6)))
th = int(5 * SR); save('na_thunder', c, 'رعد', reverb(lp(N(th), 180) * (env(th, .05, 1.2) + .6 * at(lp(N(th), 400) * env(th, .01, .3), .2)[:th, 0]) + lp(crackle(5, 30, (200, 2000)), 1500) * env(th, .02, .4), .5, 3, 1.4))
def waves(d):
    n = int(d * SR); u = T(d); sh = (np.sin(2 * np.pi * u / 4.2) + 1) / 2
    x = N(n); return st((lp(x, 300) * (1 - sh) + lp(x, 2800) * sh ** 2) * (.3 + sh ** 3), .5)
save('na_waves', c, 'موج بحر', loopable(waves(D + .6)))
save('na_campfire', c, 'نار حطب', loopable(st(lp(N(int((D + .6) * SR)), 250) * .25 + crackle(D + .6, 45, (900, 6000)) * 1.2, .4)))
def crickets(d):
    n = int(d * SR); o = np.zeros(n)
    for f0, rate in [(4300, 17), (4800, 21), (3900, 14)]:
        o += np.sin(2 * np.pi * f0 * T(d)) * (np.sin(2 * np.pi * rate * T(d)) > .6) * ((np.sin(2 * np.pi * .45 * T(d) + rng.random() * 6) > 0)) * .3
    return st(lp(o, 8000) + lp(N(n), 600) * .02, .5)
save('na_crickets', c, 'صراصير الليل (بر)', loopable(crickets(D + .6)))
def birds(d):
    n = int(d * SR); o = np.zeros(n)
    for _ in range(int(d * 2.2)):
        p = int(rng.random() * (n - SR)); L = int(rng.uniform(.06, .18) * SR); f0 = rng.uniform(2500, 5000)
        f = f0 * (1 + .35 * np.sin(np.linspace(0, rng.uniform(3, 9), L)))
        for r in range(rng.integers(1, 4)):
            q = p + r * int(L * 1.3)
            if q + L < n: o[q:q + L] += np.sin(2 * np.pi * np.cumsum(f) / SR) * bell(L, 1.5, .3) * rng.uniform(.3, 1)
    return reverb(o, .25, 1.2)
save('na_birds', c, 'عصافير الصبح', loopable(mix(birds(D + .6), st(lp(N(int((D + .6) * SR)), 500) * .03))))
save('na_stream', c, 'ماي جاري', loopable(st(bp(N(int((D + .6) * SR)), 400, 3000) * .4 + crackle(D + .6, 400, (1500, 6000)) * .4, .6)))
save('na_sandstorm', c, 'عاصفة رملية', loopable(mix(wind(D + .6, 180, 1.5, 1), st(crackle(D + .6, 1500, (3000, 11000)) * .25, .8))))
save('na_storm_far', c, 'رعد بعيد وهوا', loopable(mix(wind(D + .6, 300, .8, .2), st(lp(N(int((D + .6) * SR)), 90) * .5 * (1 + lp(N(int((D + .6) * SR)), .3) * 30)))))

# ٦) سيارات وأوف رود
c = 'auto'; CATS.append([c, 'سيارات وأوف رود'])
sd = 2.4; n = int(sd * SR); u = np.linspace(0, 1, n)
starter = np.where(u < .3, 1, 0) * lp(tone(14, sd, 'sq'), 900) * .5
rpm = np.where(u < .3, 0, 600 + 1400 * np.exp(-(u - .3) * 12) * (u > .3))
save('au_start', c, 'تشغيل مكينة', starter + engine(np.maximum(rpm, 1), sd) * (u > .28))
save('au_idle', c, 'مكينة على الهادي (لوب)', loopable(engine(720, 6.6, 8, .35)))
rv = 2.6; n = int(rv * SR); u = np.linspace(0, 1, n); r = 800 + 4200 * np.sin(np.pi * np.clip(u * 1.4, 0, 1)) ** 1.5
save('au_rev', c, 'دعسة بنزين', engine(r, rv))
r = 900 + 6000 * np.clip(u * 1.6, 0, 1) ** 1.3 * (u < .7) + (u >= .7) * np.maximum(900, 6900 - (u - .7) * 20000)
save('au_rev_high', c, 'دعسة قوية', engine(r, rv, 8, .15))
save('au_v8', c, 'V8 قرقرة', loopable(engine(1100 + 300 * np.sin(2 * np.pi * .3 * T(6.6)), 6.6, 8, .6)))
tb = 2.2; n = int(tb * SR); u = np.linspace(0, 1, n)
spool = tone(1500 + 5500 * u ** 1.6, tb) * u ** 2 * .25 * (u < .82)
blow = np.where(u >= .82, 1, 0) * hp(N(n), 2500) * np.exp(-np.maximum(0, u - .82) * 30)
save('au_turbo', c, 'تيربو + بلو أوف', engine(1500 + 3500 * u, tb) * .6 + spool + blow * .8)
save('au_gravel', c, 'كفرات على حصى', loopable(st(crackle(6.6, 500, (700, 5000)) + lp(N(int(6.6 * SR)), 200) * .4, .4)))
save('au_sand', c, 'مشي على رمل', loopable(mix(st(lp(N(int(6.6 * SR)), 900) * .6, .5), engine(1800, 6.6) * .4)))
dc = 1.0; n = int(dc * SR)
save('au_door_close', c, 'سكرة باب', reverb(mix(lp(N(n), 250) * env(n, .002, .08) * 1.3, click(1200, .03, .8) * .5, lp(np.sin(2 * np.pi * 70 * T(dc)), 300) * env(n, .001, .12)), .15, .6))
save('au_door_open', c, 'فتحة باب', cat(click(2500, .03, 1), np.zeros(int(.05 * SR)), click(1600, .04, .8) * .7, lp(N(int(.3 * SR)), 2000) * env(int(.3 * SR), .01, .1) * .3))
hn = int(.9 * SR); save('au_horn', c, 'هرن', lp(tone(420, .9, 'saw') + tone(500, .9, 'saw'), 3000) * env(hn, .01, 3) * (np.linspace(1, 0, hn) > .05))
sq = int(1.6 * SR); save('au_screech', c, 'صرير كفرات', reverb(bp(tone(1800 + 300 * np.sin(2 * np.pi * 7 * T(1.6)), 1.6, 'saw') + N(sq) * .5, 1200, 4000) * bell(sq, .6, .2), .2))
wm = 3.0; n = int(wm * SR); save('au_winch', c, 'ونش يسحب', (lp(tone(140, wm, 'saw'), 900) * .6 + bp(N(n), 2000, 5000) * .15 + crackle(wm, 25, (1000, 4000)) * .4) * np.minimum(1, np.minimum(np.linspace(0, 8, n), np.linspace(8, 0, n))))
cp = 6.6; n = int(cp * SR); pumps = np.maximum(0, np.sin(2 * np.pi * 22 * T(cp))) ** 4
save('au_compressor', c, 'كمبروسر هوا (لوب)', loopable(st(lp(pumps, 1200) * .7 + hp(N(n), 3000) * .15 + lp(tone(66, cp, 'sq'), 400) * .2, .3)))
save('au_difflock', c, 'قفل دفرنس', cat(click(900, .05, .6) * 1.3, np.zeros(int(.12 * SR)), tone(1900, .12) * env(int(.12 * SR), .002, .05) * .5, np.zeros(int(.05 * SR)), tone(1900, .12) * env(int(.12 * SR), .002, .05) * .5))
gs = int(.5 * SR); save('au_shift', c, 'نقلة قير', reverb(cat(click(700, .06, .8), np.zeros(int(.04 * SR)), lp(N(gs), 600) * env(gs, .001, .05) * 1.2), .1, .4))
tk = np.zeros(int(4 * SR))
for i in range(8): p = int(i * .5 * SR); L = int(.03 * SR); tk[p:p + L] += click(2200 if i % 2 == 0 else 1700, .03, .7)
save('au_indicator', c, 'إشارة (تك تك)', tk)
cr = 1.6; n = int(cr * SR); save('au_creak', c, 'صرير مساعدات', reverb(bp(tone(220 + 80 * lp(N(n), 3) * 30, cr, 'saw'), 400, 2500) * bell(n, 1.5) * .6 + lp(N(n), 200) * env(n, .2, .5) * .4, .25))

# ٧) فولي
c = 'foley'; CATS.append([c, 'فولي'])
fs = np.zeros(int(3 * SR))
for i in range(6): p = int((.2 + i * .45) * SR); s = step('sand'); fs[p:p + len(s)] += s * (.8 + .2 * rng.random())
save('fo_steps_sand', c, 'خطوات على رمل', fs)
fs = np.zeros(int(3 * SR))
for i in range(6): p = int((.2 + i * .45) * SR); s = step('gravel'); fs[p:p + len(s)] += s
save('fo_steps_gravel', c, 'خطوات على حصى', fs)
cl = int(1.2 * SR); save('fo_cloth', c, 'حركة ملابس', bp(N(cl), 800, 5000) * (.4 + .6 * lp(np.abs(N(cl)), 6) * 4) * bell(cl, 1))
save('fo_shutter', c, 'شتر كاميرا', reverb(cat(click(5000, .02, 1), np.zeros(int(.05 * SR)), click(3200, .04, 1) * .8), .08, .3))
save('fo_button', c, 'ضغطة زر', click(2400, .05, .4))
save('fo_switch', c, 'سويتش', cat(click(1500, .03, .9), np.zeros(int(.01 * SR)), click(900, .04, .7) * .6))
zp = int(.7 * SR); save('fo_zipper', c, 'سحاب', bp(crackle(.7, 900, (1500, 8000)), 1500, 8000) * bell(zp, .7, .5))
pp = int(.5 * SR); save('fo_paper', c, 'ورق', whoosh(.5, 1800, 6000, 1, 1, 0, .4) * .6 + st(crackle(.5, 200, (2500, 9000)) * bell(pp, 1) * .4))
keys = np.zeros(int(1.2 * SR))
for _ in range(30): p = int(rng.random() * .9 * SR); s = np.sin(2 * np.pi * rng.uniform(3000, 7000) * T(.15)) * env(int(.15 * SR), .0005, .05) * rng.uniform(.2, .8); keys[p:p + len(s)] += s
save('fo_keys', c, 'مفاتيح', reverb(keys, .2, .6))
bo = int(.4 * SR); save('fo_bottle', c, 'فتحة قزازة', cat(lp(N(int(.06 * SR)), 1200) * env(int(.06 * SR), .001, .02), (np.sin(2 * np.pi * np.cumsum(np.linspace(500, 900, bo)) / SR) * env(bo, .002, .06) + hp(N(bo), 4000) * env(bo, .002, .25) * .3)))
pw = 2.0; n = int(pw * SR); save('fo_pour', c, 'صب ماي', st(bp(N(n), 600, 3500) * .4 + np.sin(2 * np.pi * np.cumsum(500 + 700 * np.linspace(0, 1, n) + 80 * lp(N(n), 15) * 10) / SR) * .15, .4) * bell(n, .3, .1)[:, None])
kn = np.zeros(int(1.2 * SR))
for i in range(3): p = int(i * .22 * SR); s = lp(N(int(.12 * SR)), 900) * env(int(.12 * SR), .001, .03) + np.sin(2 * np.pi * 180 * T(.12)) * env(int(.12 * SR), .001, .05); kn[p:p + len(s)] += s
save('fo_knock', c, 'طق باب', reverb(kn, .2, .6))
co = np.zeros(int(1.6 * SR)); p = 0
for i, g in enumerate([1, .6, .4, .25, .15]):
    s = (np.sin(2 * np.pi * 4200 * T(.2)) + np.sin(2 * np.pi * 6100 * T(.2)) * .6) * env(int(.2 * SR), .0005, .12) * g; co[p:p + len(s)] += s; p += int((.18 - i * .03) * SR)
save('fo_coin', c, 'عملة تطيح', reverb(co, .15, .7))

# ٨) تقنية وواجهات HUD
c = 'tech'; CATS.append([c, 'تقنية و HUD'])
beep = lambda f, d=.08, k='sin': tone(f, d, k) * env(int(d * SR), .002, d * .6)
save('te_beep', c, 'بيب واجهة', beep(1800))
save('te_confirm', c, 'تأكيد', reverb(cat(beep(1200), beep(1800, .12)), .2, .8))
save('te_error', c, 'خطأ', cat(beep(300, .14, 'sq') * .5, np.zeros(int(.04 * SR)), beep(300, .14, 'sq') * .5))
sc = int(1.4 * SR); save('te_scan', c, 'مسح ضوئي', reverb(mix(pan(chirp(400, 3000, 1.4) * .2 + bp(N(sc), 3000, 8000) * .2, np.linspace(-.8, .8, sc)) * bell(sc, 1, .5)[:, None]), .25))
dp = np.concatenate([beep(rng.choice([900, 1200, 1500, 1800, 2400]), .05, 'sq') * .3 for _ in range(60)])
save('te_data', c, 'معالجة بيانات (لوب)', loopable(st(dp, .5) * 1.0, .2))
save('te_holo', c, 'تشغيل هولوقرام', reverb(chirp(200, 2400, .7, 'saw') * .3 * np.linspace(0, 1, int(.7 * SR)) + shimmer(.7, 3000, 8)[:int(.7 * SR), 0], .3))
lk = cat(beep(2000, .05), np.zeros(int(.05 * SR)), beep(2000, .05), np.zeros(int(.03 * SR)), beep(2600, .2))
save('te_lock', c, 'قفل على الهدف', lk)
ty = np.zeros(int(1.5 * SR))
for i in range(16): p = int(i * .085 * SR + rng.random() * 400); s = click(rng.uniform(2500, 4500), .03, .7) * .7; ty[p:p + len(s)] += s
save('te_typing', c, 'كتابة ديجيتال', ty)
save('te_ping', c, 'رادار بنق', reverb(tone(1500, .6) * env(int(.6 * SR), .002, .25), .5, 2.0, 1.8))
save('te_notify', c, 'إشعار', reverb(cat(beep(1568, .09), beep(2093, .18)), .25, 1))
bu = 1.6; n = int(bu * SR); save('te_boot', c, 'تشغيل نظام', reverb(mix(chirp(60, 900, bu, 'saw') * .25 * np.linspace(0, 1, n), at(beep(1800, .3), 1.2)), .3))
save('te_hum', c, 'طنين أجهزة (لوب)', loopable(st(lp(tone(60, 6.6, 'saw'), 500) * .3 + tone(120, 6.6) * .2 + hp(N(int(6.6 * SR)), 6000) * .03, .2)))
save('te_swipe', c, 'سحبة واجهة', mix(whoosh(.25, 1500, 7000, 1, 1, 0, .4), beep(2400, .05) * .3))
tc = np.zeros(int(2 * SR))
for i in range(20): p = int(i * .1 * SR); s = click(3000 + i * 60, .02, .3); tc[p:p + len(s)] += s
save('te_counter', c, 'عداد أرقام', tc)

# ٩) إعلانات منتجات
c = 'product'; CATS.append([c, 'إعلانات منتجات'])
save('pr_sparkle', c, 'لمعة', shimmer(1.6))
save('pr_pop', c, 'بوب', np.sin(2 * np.pi * np.cumsum(np.linspace(900, 300, int(.12 * SR))) / SR) * env(int(.12 * SR), .001, .04))
save('pr_bubble', c, 'فقاعة', np.sin(2 * np.pi * np.cumsum(np.linspace(400, 1400, int(.1 * SR))) / SR) * env(int(.1 * SR), .002, .03))
ding = lambda f: sum(np.sin(2 * np.pi * f * k * T(2)) * env(2 * SR, .001, 1.2 / k) / k for k in [1, 2.76, 5.4])
save('pr_ding', c, 'دينق', reverb(ding(1320), .2, 1.2))
save('pr_reveal', c, 'كشف سحري', mix(riser(1.2, 400, 5000, False), at(shimmer(1.8), 1.0)))
save('pr_logo', c, 'ستينق شعار', mix(whoosh(.5, 200, 3000, 1), at(hit(2, 50), .45), at(shimmer(2.0, 2200), .45)))
save('pr_swoosh', c, 'ووش ظهور', reverb(whoosh(.5, 600, 5000, -1, 1, .3), .3) + 0)
save('pr_click', c, 'كليك فخم', reverb(click(1800, .04, .3) + np.pad(np.sin(2 * np.pi * 120 * T(.04)) * env(int(.04 * SR), .001, .01), (0, 0)), .12, .5))
fz = 2.0; n = int(fz * SR); save('pr_fizz', c, 'فوران', st(crackle(fz, 2500, (3000, 12000)) * np.exp(-T(fz) * 1.2) * .7 + hp(N(n), 6000) * .1 * np.exp(-T(fz) * 2), .7))
save('pr_snap', c, 'طقة', click(1100, .06, 1) * 1.2)
ic = np.zeros(int(1.2 * SR))
for i, g in enumerate([1, .5, .3]): s = (np.sin(2 * np.pi * 2900 * T(.4)) + np.sin(2 * np.pi * 4700 * T(.4)) * .5) * env(int(.4 * SR), .0005, .12) * g; p = int(i * .15 * SR); ic[p:p + len(s)] += s
save('pr_ice', c, 'ثلج بكاس', reverb(ic, .2, .8))
save('pr_success', c, 'نجاح', reverb(cat(beep(1047, .12), beep(1319, .12), beep(1568, .3)), .3, 1.4))

# ١٠) درامي وعاطفي
c = 'drama'; CATS.append([c, 'درامي وعاطفي'])
save('dr_boom', c, 'بوم سينمائي', impact_tail(4))
save('dr_braam', c, 'براام', reverb(lp(sum(tone(f, 3.5, 'saw') * a for f, a in [(55, 1), (82.4, .7), (110, .5), (55.4, .6)]), 900) * env(int(3.5 * SR), .03, 1.6), .45, 3.4, 1.4))
save('dr_impact', c, 'ضربة عميقة', hit(3, 36, .6))
hb = np.zeros(int(4 * SR))
for i in range(4):
    for o, g in [(0, 1), (.22, .7)]:
        p = int((i * .95 + o) * SR); s = np.sin(2 * np.pi * 55 * T(.18)) * env(int(.18 * SR), .005, .06) * g; hb[p:p + len(s)] += s
save('dr_heartbeat', c, 'نبض قلب', lp(hb, 200))
dd = 6.6; n = int(dd * SR)
save('dr_drone', c, 'درون توتر (لوب)', loopable(reverb(lp(tone(55, dd, 'saw') + tone(55.7, dd, 'saw') + tone(82.4, dd, 'saw') * .5, 600), .3, 2)[:n]))
sus = 4.0; n = int(sus * SR); vib = 1 + .006 * np.sin(2 * np.pi * 5.5 * T(sus))
strings = sum(lp(tone(f * vib, sus, 'saw'), 2200) for f in [233.1, 277.2, 349.2]) * np.linspace(0, 1, n) ** 1.5
save('dr_suspense', c, 'سترينقز تشويق', reverb(strings, .45, 2.5, 2))
save('dr_hit_tail', c, 'ضربة بصدى طويل', reverb(hit(1.5, 60, 1.2), .6, 4, 1.2))
save('dr_slowmo', c, 'سلو موشن', reverb(whoosh(2.4, 50, 400, -1, .3, 1.5, .5, 1.2), .5, 3.5, 1.2))
sw = 5.0; n = int(sw * SR); pad = sum(lp(tone(f, sw, 'saw') + tone(f * 1.004, sw, 'saw'), 1500) for f in [130.8, 164.8, 196, 246.9])
save('dr_swell', c, 'صعدة عاطفية', reverb(pad * bell(n, 1.6, .65), .5, 3, 1.5))
def piano(f, d=3.0):
    n = int(d * SR); return sum(np.sin(2 * np.pi * f * k * T(d)) * env(n, .002, 1.6 / k) / k ** 1.3 for k in range(1, 7))
save('dr_piano', c, 'نوتة بيانو حزينة', reverb(mix(piano(220), at(piano(261.6) * .7, .6), at(piano(329.6) * .6, 1.2)), .4, 3, 1.6))
ck = np.zeros(int(4 * SR))
for i in range(8): p = int(i * .5 * SR); s = click(2600 if i % 2 == 0 else 2000, .04, .5); ck[p:p + len(s)] += s
save('dr_clock', c, 'تك تك ساعة', reverb(ck, .25, 1))
save('dr_gong', c, 'ضربة قونق', reverb(sum(np.sin(2 * np.pi * f * T(5)) * env(5 * SR, .005, 2.5) * a for f, a in [(98, 1), (147, .5), (231, .4), (310, .25), (466, .15)]), .4, 3, 1.4))

# الأصوات القديمة (موجودة قبل) تنضاف بقسمها
OLD = {'whoosh': ('whoosh', 'ووش كلاسيك'), 't_whoosh_soft': ('whoosh', 'ووش ناعم ٢'), 't_whoosh_hard': ('whoosh', 'ووش قوي ٢'), 't_swish': ('whoosh', 'سويش'), 't_whip': ('whoosh', 'ويب'), 't_air': ('whoosh', 'هوا'),
       't_glitch': ('glitch', 'قلتش كلاسيك'), 't_projector': ('glitch', 'بروجكتر'), 'swipe': ('trans', 'سوايب'), 't_punch': ('trans', 'بنش'), 't_tapestop': ('trans', 'وقفة شريط ٢'), 't_reverse_cymbal': ('trans', 'صنج معكوس'), 't_shutter': ('trans', 'شتر ٢'), 't_flash': ('trans', 'فلاش'),
       'riser': ('riser', 'رايزر كلاسيك'), 't_riser': ('riser', 'رايزر ٢'), 't_subdrop': ('riser', 'سب دروب ٢'), 'click': ('tech', 'كليك'), 'ding': ('product', 'دينق ٢'), 'pop': ('product', 'بوب ٢'), 't_sparkle': ('product', 'لمعة ٢'),
       'impact': ('drama', 'ضربة'), 't_impact': ('drama', 'ضربة ٢'), 't_braam': ('drama', 'براام ٢')}
for k, (cc, nm) in OLD.items():
    if os.path.exists(os.path.join(OUT, k + '.m4a')): LIB.append({'k': k, 'c': cc, 'n': nm, 'd': 0})

json.dump({'cats': CATS, 'items': LIB}, open(os.path.join(OUT, 'lib.json'), 'w'), ensure_ascii=False)
print(len(LIB), 'sounds in', len(CATS), 'cats')
