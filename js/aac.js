// لقطة: يطلع صوت الفيديو (AAC) من ملف MP4/MOV بدون ما يحمّل الفيديو كامل بالذاكرة.
// يقرا بس صندوق moov (جدول العينات) وبعدها يقرا قطع الصوت من الملف، ويلفها بـ ADTS عشان decodeAudioData يفهمها.
// الآيفون يرفض يفك صوت فيديو كبير لو انقرا الملف كامل، فهذا الطريق أخف وايد.
const rd = async (f, a, b) => new DataView(await f.slice(a, b).arrayBuffer());
const str = (v, o) => String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3));

async function findMoov(f){
  let p = 0;
  while(p + 8 <= f.size){
    const h = await rd(f, p, p + 16); let sz = h.getUint32(0), hd = 8; const t = str(h, 4);
    if(sz === 1){ sz = Number(h.getBigUint64(8)); hd = 16; } else if(sz === 0) sz = f.size - p;
    if(sz < 8) return null;
    if(t === 'moov') return new DataView(await f.slice(p, p + sz).arrayBuffer());
    p += sz;
  }
  return null;
}
function kids(v, a, b){ const out = []; let p = a; while(p + 8 <= b){ let sz = v.getUint32(p), hd = 8; const t = str(v, p + 4); if(sz === 1){ sz = Number(v.getBigUint64(p + 8)); hd = 16; } else if(sz === 0) sz = b - p; if(sz < 8 || p + sz > b) break; out.push({t, a:p + hd, b:p + sz}); p += sz; } return out; }
const pick = (v, box, path) => { let cur = box; for(const t of path){ cur = kids(v, cur.a, cur.b).find(k => k.t === t); if(!cur) return null; } return cur; };

// يدور على descriptor بالـ esds (tag 5 = AudioSpecificConfig)
function asc(v, a, b){
  let p = a + 4; // version+flags
  const len = () => { let n = 0; for(let i = 0; i < 4; i++){ const x = v.getUint8(p++); n = (n << 7) | (x & 127); if(!(x & 128)) break; } return n; };
  while(p < b){ const tag = v.getUint8(p++); const n = len();
    if(tag === 3){ p += 2; const fl = v.getUint8(p++); if(fl & 128) p += 2; if(fl & 64) p += 1 + v.getUint8(p); if(fl & 32) p += 2; continue; }
    if(tag === 4){ p += 13; continue; }
    if(tag === 5){ const b0 = v.getUint8(p), b1 = v.getUint8(p + 1); let ot = b0 >> 3, fi = ((b0 & 7) << 1) | (b1 >> 7), ch = (b1 >> 3) & 15; if(ot === 31) return null; return {ot, fi, ch}; }
    p += n; }
  return null;
}

function track(v, trak){
  const hd = pick(v, trak, ['mdia', 'hdlr']); if(!hd || str(v, hd.a + 8) !== 'soun') return null;
  const stbl = pick(v, trak, ['mdia', 'minf', 'stbl']); if(!stbl) return null;
  const sd = pick(v, stbl, ['stsd']); if(!sd) return null;
  const e = sd.a + 8, et = str(v, e + 4); if(et !== 'mp4a') return null;
  // mp4a: 8 header + 28 (v0) أو أكثر (QuickTime v1/v2)
  const ver = v.getUint16(e + 8 + 8); const off = e + 8 + 28 + (ver === 1 ? 16 : ver === 2 ? 36 : 0);
  const es = kids(v, off, e + v.getUint32(e)).find(k => k.t === 'esds') || (() => { const w = kids(v, off, e + v.getUint32(e)).find(k => k.t === 'wave'); return w && kids(v, w.a, w.b).find(k => k.t === 'esds'); })();
  if(!es) return null; const cfg = asc(v, es.a, es.b); if(!cfg || !cfg.ch || cfg.ch > 7 || cfg.fi > 12) return null;
  const sz = pick(v, stbl, ['stsz']), sc = pick(v, stbl, ['stsc']), co = pick(v, stbl, ['stco']) || pick(v, stbl, ['co64']); if(!sz || !sc || !co) return null;
  const fixed = v.getUint32(sz.a + 4), n = v.getUint32(sz.a + 8); if(!n || n > 2e6 || (!fixed && sz.a + 12 + n * 4 > sz.b)) return null; const sizes = new Uint32Array(n); for(let i = 0; i < n; i++) sizes[i] = fixed || v.getUint32(sz.a + 12 + i * 4);
  const big = str(v, co.a - 4) === 'co64', nc = v.getUint32(co.a + 4); if(!nc || nc > 2e6 || co.a + 8 + nc * (big ? 8 : 4) > co.b) return null; const chunks = new Float64Array(nc); for(let i = 0; i < nc; i++) chunks[i] = big ? Number(v.getBigUint64(co.a + 8 + i * 8)) : v.getUint32(co.a + 8 + i * 4);
  const ns = v.getUint32(sc.a + 4); if(!ns || sc.a + 8 + ns * 12 > sc.b) return null; const runs = []; for(let i = 0; i < ns; i++) runs.push([v.getUint32(sc.a + 8 + i * 12) - 1, v.getUint32(sc.a + 12 + i * 12)]);
  const per = new Uint32Array(nc); runs.forEach(([f, s], i) => { const end = i + 1 < runs.length ? runs[i + 1][0] : nc; for(let c = f; c < end; c++) per[c] = s; });
  return {cfg, sizes, chunks, per};
}

export async function aacFromFile(f){
  const v = await findMoov(f); if(!v) return null;
  const tr = kids(v, 8, v.byteLength).filter(k => k.t === 'trak').map(t => track(v, t)).filter(Boolean);
  if(!tr.length) return null; const T = tr.sort((a, b) => a.cfg.ch - b.cfg.ch).find(t => t.cfg.ch <= 2) || tr[0];
  const total = T.sizes.reduce((a, b) => a + b, 0) + T.sizes.length * 7, out = new Uint8Array(total); let o = 0, si = 0;
  // HE-AAC (واتساب وانستقرام): ADTS ما يعرف إلا النوع الأساسي LC، وفك التشفير يلقى الباقي بروحه. سفاري يرفض لو انكتب غير جذي
  const {fi, ch} = T.cfg, ot = T.cfg.ot >= 1 && T.cfg.ot <= 4 ? T.cfg.ot : 2;
  for(let c = 0; c < T.chunks.length && si < T.sizes.length; c++){
    const k = T.per[c]; let len = 0; for(let j = 0; j < k && si + j < T.sizes.length; j++) len += T.sizes[si + j];
    const buf = new Uint8Array(await f.slice(T.chunks[c], T.chunks[c] + len).arrayBuffer()); let p = 0;
    for(let j = 0; j < k && si < T.sizes.length; j++, si++){ const s = T.sizes[si], L = s + 7; if(L > 8191 || p + s > buf.length) return null;
      out[o] = 0xFF; out[o + 1] = 0xF1; out[o + 2] = ((ot - 1) << 6) | (fi << 2) | (ch >> 2); out[o + 3] = ((ch & 3) << 6) | (L >> 11); out[o + 4] = (L >> 3) & 255; out[o + 5] = ((L & 7) << 5) | 0x1F; out[o + 6] = 0xFC;
      out.set(buf.subarray(p, p + s), o + 7); o += L; p += s; }
  }
  return o ? out.buffer.slice(0, o) : null;
}
