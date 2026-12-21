/* لقطة — «الكراج»: سيارات المستخدم (PNG بدون خلفية) محفوظة على الجهاز نفسه (IndexedDB)، وما تنرفع لأي مكان.
   كل سيارة: صورة من الجنب / قدام / فوق + أماكن الكفرات عشان تلف. */
const G = window.MontajiGFX, KEY = 'lq-car';
G.CARS = {}; G.CARNOW = localStorage.getItem(KEY) || 'fj';
const db = () => new Promise((ok, no) => { const r = indexedDB.open('laqta', 1); r.onupgradeneeded = () => r.result.createObjectStore('cars', {keyPath:'id'}); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('cars', mode), q = fn(t.objectStore('cars')); t.oncomplete = () => { d.close(); ok(q && q.result); }; t.onerror = () => { d.close(); no(t.error); }; }); };
export const REC = {}; // السجلات نفسها (فيها ملفات الصور)
const load = blob => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(blob); });
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// يجهز الصورة: يصغرها، يقص الفراغ الشفاف، وإذا خلفيتها لون واحد (أبيض مثلاً) يشيلها
export async function cutout(file){
  const im = await load(file), k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
  const c = cnv(w, h), x = c.getContext('2d', {willReadFrequently:true}); x.drawImage(im, 0, 0, w, h); URL.revokeObjectURL(im.src);
  const D = x.getImageData(0, 0, w, h), d = D.data; let clear = 0; for(let i = 3; i < d.length; i += 4) if(d[i] < 20) clear++;
  let state = clear > w * h * .01 ? 'png' : 'solid';
  if(state === 'solid'){ // نجرب: هل الأطراف كلها لون واحد؟
    const E = []; for(let i = 0; i < w; i += 3) E.push(i, (h - 1) * w + i); for(let j = 0; j < h; j += 3) E.push(j * w, j * w + w - 1);
    const med = o => { const a = E.map(i => d[i * 4 + o]).sort((p, q) => p - q); return a[a.length >> 1]; }, m = [med(0), med(1), med(2)], df = i => Math.hypot(d[i * 4] - m[0], d[i * 4 + 1] - m[1], d[i * 4 + 2] - m[2]);
    if(E.filter(i => df(i) < 30).length > E.length * .9){ const seen = new Uint8Array(w * h), st = E.filter(i => df(i) < 34); st.forEach(i => seen[i] = 1);
      while(st.length){ const i = st.pop(), q = df(i); d[i * 4 + 3] = q < 20 ? 0 : Math.round((q - 20) / 14 * 160); const X = i % w; for(const n of [X ? i - 1 : -1, X < w - 1 ? i + 1 : -1, i - w, i + w]) if(n >= 0 && n < w * h && !seen[n] && df(n) < 34){ seen[n] = 1; st.push(n); } }
      x.putImageData(D, 0, 0); state = 'cut'; } }
  let x0 = w, y0 = h, x1 = -1, y1 = -1; for(let j = 0; j < h; j++) for(let i = 0; i < w; i++) if(d[(j * w + i) * 4 + 3] > 24){ if(i < x0) x0 = i; if(i > x1) x1 = i; if(j < y0) y0 = j; if(j > y1) y1 = j; }
  if(x1 < 0) return null; const W = x1 - x0 + 1, H = y1 - y0 + 1, o = cnv(W, H); o.getContext('2d').drawImage(c, -x0, -y0);
  return {blob:await new Promise(r => o.toBlob(r, 'image/png')), w:W, h:H, state};
}
async function mount(rec){ REC[rec.id] = rec; const c = G.CARS[rec.id] = {name:rec.name, flip:rec.flip, wf:rec.wf, wr:rec.wr, wy:rec.wy, wrad:rec.wrad};
  for(const v of ['side', 'front', 'top']) if(rec[v]){ const k = 'car:' + rec.id + ':' + v, old = G.IMG[k]; G.IMG[k] = await load(rec[v]); if(old && old.src) URL.revokeObjectURL(old.src); c[v] = k; } return c; }
export const ready = (async () => { try{ for(const r of await tx('readonly', s => s.getAll()) || []) try{ await mount(r); }catch(e){} }catch(e){} if(G.CARNOW !== 'fj' && !G.CARS[G.CARNOW]) G.CARNOW = 'fj'; })();
export const pick = id => { G.CARNOW = id; localStorage.setItem(KEY, id); };
export async function save(rec){ await mount(rec); try{ await tx('readwrite', s => s.put(rec)); return true; }catch(e){ return false; } }
export async function del(id){ delete G.CARS[id]; delete REC[id]; if(G.CARNOW === id) pick('fj'); try{ await tx('readwrite', s => s.delete(id)); }catch(e){} }
// سيارة يديدة: الزاوية تنعرف من شكل الصورة (عريضة = جنب، مربعة = قدام، طويلة = فوق)
export async function addCar(file){ const r = await cutout(file); if(!r) return null; const a = r.w / r.h, v = a > 1.45 ? 'side' : a > .72 ? 'front' : 'top';
  const n = Object.keys(REC).length + 1, rec = {id:'c' + Date.now().toString(36), name:'Car ' + n, [v]:r.blob, wf:.2, wr:.8, wy:.8, wrad:v === 'side' ? Math.min(.11, .19 / a) : .085, flip:false}; const kept = await save(rec); pick(rec.id); return {id:rec.id, state:r.state, view:v, kept}; }
export async function addView(id, v, file){ const r = await cutout(file); if(!r) return null; const rec = REC[id]; rec[v] = r.blob; const kept = await save(rec); return {state:r.state, kept}; }
let sT = 0; export function tweak(id, k, v){ const r = REC[id]; r[k] = v; G.CARS[id][k] = v; clearTimeout(sT); sT = setTimeout(() => tx('readwrite', s => s.put(r)).catch(() => {}), 400); }
export const thumbURL = id => { const m = id === 'fj' ? {side:'fofo/side.webp'} : G.CARS[id]; const i = m && G.IMG[m.side || m.front || m.top]; return i ? i.src : ''; };
