"""مكتبة SFX: أصوات حقيقية من مكتبتين CC0، بدون أي صوت مصنوع بالكود.

1. SFX Kit (github.com/wyzowl/sfx-kit) — 320 صوت WAV، CC0
2. سكل sound-effects — 103 صوت من Freesound و Kenney، CC0

الاستخدام:
  python3 -I tools/import_sfx.py <مجلد sfx-kit> <مجلد sfx حق السكل> <مجلد الإخراج sfx/>
يحوّل كل صوت لـ AAC (m4a) ويكتب sfx/lib.json و sfx/CREDITS.md
"""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

KIT, SKILL, OUT = map(os.path.abspath, sys.argv[1:4])

# أقسام التطبيق بالترتيب، وكل قسم من وين ياخذ أصواته
CATS = [
    ('whoosh',  'Whoosh',            ['whooshes', 'swishes-and-zips', 'swipes', 'reverse-whooshes', 'bounce-spin-zoom'], ['whoosh']),
    ('hits',    'Hits & Booms',      ['cinematic-hits', 'booms-and-bass', 'impacts'], ['impact']),
    ('riser',   'Risers & Downers',  ['risers-and-fallers'], ['riser']),
    ('trans',   'Transitions',       ['appear-and-vanish', 'shape-changes'], ['transition']),
    ('glitch',  'Glitch & Digital',  ['digital'], ['glitch']),
    ('tech',    'Tech & HUD',        ['interface', 'data', 'phone', 'time'], ['click', 'tick', 'ui-blip']),
    ('product', 'Product & Logo',    ['logo-stings', 'shimmers', 'pops', 'tones', 'money', 'celebration'], ['pop', 'ding']),
    ('notify',  'Notifications',     ['notifications'], []),
    ('foley',   'Foley',             ['foley', 'everyday-props', 'mechanical', 'keyboard', 'writing-and-drawing'], ['typing']),
]
KIT2C = {k: c for c, _, ks, _ in CATS for k in ks}
SK2C = {k: c for c, _, _, ss in CATS for k in ss}

jobs, items, credits = [], [], []

kit = json.load(open(os.path.join(KIT, 'sounds.json')))
for x in kit['sounds']:
    c = KIT2C.get(x['category'])
    if not c: continue
    key = 'k_' + re.sub(r'[^a-z0-9]+', '_', x['id'].lower()).strip('_')
    jobs.append((os.path.join(KIT, x['file']), key))
    items.append({'k': key, 'c': c, 'n': x['name'], 'd': round(x['duration'], 2), 's': round((x.get('sync') or {}).get('at', 0), 3),
                  'u': (x.get('use_for') or [''])[0]})

man = json.load(open(os.path.join(SKILL, 'manifest.json')))
seen = {}
for x in man['bundled']:
    c = SK2C.get(x['category'])
    if not c or x['file'].startswith('kit/'): continue  # kit/ نسخ مكررة من نفس الأصوات
    base = re.sub(r'\.ogg$', '', os.path.basename(x['file']))
    key = 's_' + re.sub(r'[^a-z0-9]+', '_', base.lower()).strip('_')
    cat = x['category'].replace('-', ' ').title()
    seen[cat] = seen.get(cat, 0) + 1
    who = re.split(r' via | \(|,', x.get('attribution', ''))[0].strip() or 'Freesound'
    jobs.append((os.path.join(SKILL, x['file']), key))
    items.append({'k': key, 'c': c, 'n': f'{cat} {seen[cat]} · {who}', 'd': round(x.get('duration_s', 0), 2), 's': 0, 'u': ''})
    credits.append(f"| {key} | {who} | {x.get('source_url', '')} |")

os.makedirs(OUT, exist_ok=True)
def enc(j):
    src, key = j
    dst = os.path.join(OUT, key + '.m4a')
    if not os.path.exists(dst):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', dst], check=True)
with ThreadPoolExecutor(8) as ex: list(ex.map(enc, jobs))

order = [c for c, *_ in CATS]
items.sort(key=lambda i: order.index(i['c']))
json.dump({'cats': [[c, n] for c, n, *_ in CATS if any(i['c'] == c for i in items)], 'items': items},
          open(os.path.join(OUT, 'lib.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
open(os.path.join(OUT, 'CREDITS.md'), 'w').write(
    '# SFX credits\n\nAll sounds are CC0 1.0 (public domain). Credit is optional; given here voluntarily.\n\n'
    '- `k_*` files: **SFX Kit** by Wyzowl, https://github.com/wyzowl/sfx-kit (CC0)\n'
    '- `s_*` files: Freesound and Kenney sounds collected by the sound-effects skill (CC0), listed below\n\n'
    '| File | Author | Source |\n|---|---|---|\n' + '\n'.join(credits) + '\n')
from collections import Counter
print(len(items), Counter(i['c'] for i in items))
