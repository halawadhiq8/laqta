"""يولّد لوتات التحويل من Log الكاميرا إلى Rec.709.
المعادلات وجداول الألوان (Gamut) من مكتبة colour-science، وهي منقولة من الأوراق الرسمية لكل شركة.
الخطوات: فك الـ Log لضوء خطي ← تحويل ألوان الكاميرا إلى Rec.709 ← ضغط الألوان اللي تطلع برا ← منحنى فيلمي ناعم للإضاءات ← ترميز Rec.709 (جاما 2.4).
المخرج: luts/<key>.bin = 33×33×33×3 بايت (r أسرع شي، بعدين g، بعدين b) + luts/index.json
تشغيل: tools/.venv/bin/python tools/make_log_luts.py
"""
import json, os
import numpy as np
import warnings
warnings.filterwarnings('ignore')
import colour

N = 33
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'luts')

# [المفتاح، الشركة، الاسم الظاهر، دالة الـ Log، الـ Gamut، ملاحظة]
PROFILES = [
  ('slog3c', 'Sony', 'S-Log3 · S-Gamut3.Cine', 'S-Log3', 'S-Gamut3.Cine', 'الإعداد الأشهر بكاميرات سوني (A7، FX3، FX30، ZV-E1). صوّر +1 إلى +2 ستوب.'),
  ('slog3', 'Sony', 'S-Log3 · S-Gamut3', 'S-Log3', 'S-Gamut3', 'إذا اخترت S-Gamut3 بدل Cine بالكاميرا.'),
  ('slog2', 'Sony', 'S-Log2 · S-Gamut', 'S-Log2', 'S-Gamut', 'كاميرات سوني الأقدم.'),
  ('applelog', 'Apple', 'Apple Log', 'Apple Log Profile', 'ITU-R BT.2020', 'آيفون 15 برو و16 برو وأحدث لما تصوّر ProRes Log أو Log.'),
  ('dlog', 'DJI', 'D-Log · D-Gamut', 'D-Log', 'DJI D-Gamut', 'درونات DJI بـ D-Log الكامل (Mavic 3، Inspire، Air 3S) وكاميرات Ronin/Osmo.'),
  ('clog3', 'Canon', 'Canon Log 3 · Cinema Gamut', 'Canon Log 3', 'Cinema Gamut', 'كانون R5، R6، C70، C300.'),
  ('clog2', 'Canon', 'Canon Log 2 · Cinema Gamut', 'Canon Log 2', 'Cinema Gamut', 'كانون سينما بمدى ديناميكي أعلى.'),
  ('vlog', 'Panasonic', 'V-Log · V-Gamut', 'V-Log', 'V-Gamut', 'باناسونيك GH5، GH6، S5، S1H.'),
  ('flog', 'Fujifilm', 'F-Log · F-Gamut', 'F-Log', 'F-Gamut', 'فوجي X-T4، X-H2 وغيرها.'),
  ('flog2', 'Fujifilm', 'F-Log2 · F-Gamut', 'F-Log2', 'F-Gamut', 'فوجي X-H2S، X-T5 (مدى أوسع من F-Log).'),
  ('nlog', 'Nikon', 'N-Log · N-Gamut', 'N-Log', 'N-Gamut', 'نيكون Z6، Z8، Z9، Zf.'),
  ('llog', 'Leica', 'L-Log · Rec.2020', 'L-Log', 'ITU-R BT.2020', 'لايكا SL2، SL3، Q3.'),
  ('protune', 'GoPro', 'Protune Flat · Native', 'Protune', 'Protune Native', 'قوبرو بوضع Flat / Log.'),
  ('logc3', 'ARRI', 'LogC3 · Wide Gamut 3', 'ARRI LogC3', 'ARRI Wide Gamut 3', 'كاميرات آري ALEXA.'),
]

def filmic(x):  # منحنى ACES المختصر (Narkowicz): يحمي الإضاءات العالية من الاحتراق
  return np.clip((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0, 1)

EXPO = 0.56  # الرمادي 18% يطلع حوالي 0.42 مثل لوتات الشركات

def build(log_name, cs_name):
  g = np.linspace(0, 1, N)
  b, gg, r = np.meshgrid(g, g, g, indexing='ij')  # r أسرع شي
  code = np.stack([r, gg, b], -1).reshape(-1, 3)
  lin = np.nan_to_num(colour.log_decoding(code, function=log_name), nan=0.0)
  src = colour.RGB_COLOURSPACES[cs_name]
  dst = colour.RGB_COLOURSPACES['ITU-R BT.709']
  lin = colour.RGB_to_RGB(lin, src, dst, chromatic_adaptation_transform='CAT02')
  # الألوان اللي تطلع برا Rec.709: نسحبها للرمادي بدل ما تنقص
  L = lin @ np.array([0.2126, 0.7152, 0.0722])
  mn = lin.min(1)
  k = np.where(mn < 0, L / np.maximum(L - mn, 1e-6), 1.0)
  k = np.clip(k, 0, 1)[:, None]
  lin = np.where(mn[:, None] < 0, L[:, None] + (lin - L[:, None]) * k * 0.98, lin)
  lin = np.maximum(lin, 0)
  disp = filmic(lin * EXPO)
  out = np.power(disp, 1 / 2.4)
  return np.clip(np.round(out * 255), 0, 255).astype(np.uint8)

def main():
  os.makedirs(OUT, exist_ok=True)
  idx = []
  for key, co, name, logf, cs, note in PROFILES:
    if logf not in colour.LOG_DECODINGS or cs not in colour.RGB_COLOURSPACES:
      print('تخطيت', key, logf, cs); continue
    data = build(logf, cs)
    open(os.path.join(OUT, key + '.bin'), 'wb').write(data.tobytes())
    grey = colour.log_encoding(0.18, function=logf)
    idx.append({'k': key, 'co': co, 'n': name, 'note': note, 'grey': round(float(grey), 3)})
    print(key, name, 'grey code', round(float(grey), 3))
  json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w'), ensure_ascii=False, indent=1)

if __name__ == '__main__':
  main()
