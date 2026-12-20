"""يحوّل ملفات .cube الرسمية من DJI لجداول 33³ (luts/*.bin) ويضيفها لـ luts/index.json
الاستخدام: python3 tools/import_dji_luts.py <مجلد الملفات>"""
import sys, json, os, numpy as np
src = sys.argv[1]; here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read_cube(p):
    n = 0; v = []
    for line in open(p, errors='ignore'):
        s = line.strip()
        if not s or s[0] == '#': continue
        if s.upper().startswith('LUT_3D_SIZE'): n = int(s.split()[1]); continue
        if s[0].isalpha(): continue
        q = s.split()
        if len(q) >= 3: v.append([float(x) for x in q[:3]])
    a = np.array(v[:n ** 3], float).reshape(n, n, n, 3)  # [b][g][r]
    return n, a
def to33(n, a):
    g = np.linspace(0, n - 1, 33); i0 = np.minimum(np.floor(g).astype(int), n - 2); f = g - i0
    out = np.zeros((33, 33, 33, 3))
    B, G, R = np.meshgrid(np.arange(33), np.arange(33), np.arange(33), indexing='ij')
    for db in (0, 1):
        for dg in (0, 1):
            for dr in (0, 1):
                w = (f[B] if db else 1 - f[B]) * (f[G] if dg else 1 - f[G]) * (f[R] if dr else 1 - f[R])
                out += a[i0[B] + db, i0[G] + dg, i0[R] + dr] * w[..., None]
    return np.clip(np.round(out * 255), 0, 255).astype(np.uint8)
ITEMS = [
  ('m4p_dlogm', 'm4p_dlogm.cube', 'DJI', 'Mavic 4 Pro · D-Log M', 'لوت DJI الرسمي لماڤيك 4 برو بـ D-Log M.'),
  ('m4p_dlog', 'm4p_dlog.cube', 'DJI', 'Mavic 4 Pro · D-Log', 'لوت DJI الرسمي لماڤيك 4 برو بـ D-Log.'),
  ('m4p_dlogv', 'm4p_dlogv.cube', 'DJI', 'Mavic 4 Pro · D-Log Vivid', 'نسخة DJI الحيوية لـ D-Log بماڤيك 4 برو.'),
  ('mini4p_dlogm', 'mini4p_a.cube', 'DJI', 'Mini 4 Pro · D-Log M', 'لوت DJI الرسمي لميني 4 برو بـ D-Log M.'),
  ('op3_dlogm', 'op3_dlogm.cube', 'DJI Osmo', 'Osmo Pocket 3 · D-Log M', 'لوت DJI الرسمي لأوزمو بوكت 3 بـ D-Log M.'),
  ('oa6_dlogm', 'oa6_dlogm.cube', 'DJI Osmo', 'Osmo Action 6 · D-Log M', 'لوت DJI الرسمي لأوزمو أكشن 6 بـ D-Log M.'),
  ('op3_spring', 'op3g/DJI OSMO Pocket 3 Spring Pro.cube', 'DJI Osmo', 'Pocket 3 Spring Pro', 'ستايل DJI الرسمي (على Rec.709).'),
  ('op3_summer', 'op3g/DJI OSMO Pocket 3 Summer Pro.cube', 'DJI Osmo', 'Pocket 3 Summer Pro', 'ستايل DJI الرسمي (على Rec.709).'),
  ('op3_autumn', 'op3g/DJI OSMO Pocket 3 Autumn Pro.cube', 'DJI Osmo', 'Pocket 3 Autumn Pro', 'ستايل DJI الرسمي (على Rec.709).'),
  ('op3_winter', 'op3g/DJI OSMO Pocket 3 Winter Pro.cube', 'DJI Osmo', 'Pocket 3 Winter Pro', 'ستايل DJI الرسمي (على Rec.709).'),
]
idx = json.load(open(os.path.join(here, 'luts/index.json'))); have = {x['k'] for x in idx}
for k, f, co, name, note in ITEMS:
    n, a = read_cube(os.path.join(src, f)); t = to33(n, a)
    open(os.path.join(here, 'luts', k + '.bin'), 'wb').write(t.tobytes())
    # رمادي ١٨٪: أي قيمة دخل تطلع رمادي وسط (0.46)، للمعلومة
    d = t.reshape(-1, 3)[[(i * 33 + i) * 33 + i for i in range(33)]].mean(1) / 255; gi = float(np.interp(.46, d, np.linspace(0, 1, 33)))
    e = {'k': k, 'co': co, 'n': name, 'note': note, 'grey': round(gi, 3), 'src': 'DJI official'}
    if k in have: idx = [e if x['k'] == k else x for x in idx]
    else: idx.append(e)
    print(k, n, '→33', 'grey', round(gi, 3))
json.dump(idx, open(os.path.join(here, 'luts/index.json'), 'w'), ensure_ascii=False, indent=1)
