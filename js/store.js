// لقطة: حفظ المشاريع على الجهاز (IndexedDB). كل مشروع ينحفظ بكامل إعداداته، والفيديوات والصور والموسيقى تنحفظ مرة وحدة كملفات.
const NAME = 'laqta-projects';
let dbP = null;
function db(){
  if(dbP) return dbP;
  dbP = new Promise((ok, no) => {
    const r = indexedDB.open(NAME, 1);
    r.onupgradeneeded = () => { const d = r.result; if(!d.objectStoreNames.contains('proj')) d.createObjectStore('proj', {keyPath:'id'}); if(!d.objectStoreNames.contains('media')) d.createObjectStore('media', {keyPath:'id'}); };
    r.onsuccess = () => ok(r.result); r.onerror = () => { dbP = null; no(r.error); };
  });
  return dbP;
}
const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function tx(store, mode, fn){ const d = await db(), t = d.transaction(store, mode), s = t.objectStore(store), out = await fn(s); await new Promise((ok, no) => { t.oncomplete = ok; t.onerror = () => no(t.error); t.onabort = () => no(t.error); }); return out; }

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// نطلب من المتصفح ما يمسح الملفات لما تقل المساحة
export async function persist(){ try{ if(navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); }catch(e){} }
export async function usage(){ try{ return await navigator.storage.estimate(); }catch(e){ return null; } }

// الملفات: نفس الملف (اسم + حجم + تاريخ) ما ينحفظ مرتين
const seen = new Map();
export async function putMedia(file){
  const key = [file.name, file.size, file.lastModified || 0].join('|');
  if(seen.has(key)) return seen.get(key);
  const p = (async () => {
    let h = 2166136261; for(let i = 0; i < key.length; i++){ h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    const id = 'm_' + (h >>> 0).toString(36) + '_' + file.size.toString(36);
    const has = await tx('media', 'readonly', s => req(s.getKey(id))).catch(() => null);
    if(!has){ const rec = blob => ({id, key, name:file.name, type:file.type, size:file.size, blob});
      // سفاري أحياناً يرفض يحفظ الملف مثل ما هو، فنجرب نسخة ثانية منه، وآخر شي نحفظه كبيانات
      try{ await tx('media', 'readwrite', s => req(s.put(rec(file)))); }
      catch(e){ try{ await tx('media', 'readwrite', s => req(s.put(rec(new Blob([file], {type:file.type}))))); }
        catch(e2){ const buf = await file.arrayBuffer(); await tx('media', 'readwrite', s => req(s.put({...rec(null), buf}))); } } }
    return id;
  })();
  seen.set(key, p); p.catch(() => seen.delete(key));
  return p;
}
export async function getMedia(id){ const m = await tx('media', 'readonly', s => req(s.get(id))); if(!m) return null; const b = m.blob || new Blob([m.buf], {type:m.type || ''}); return b instanceof File ? b : new File([b], m.name || id, {type:m.type || b.type}); }

export async function saveProject(rec){ rec.updated = Date.now(); await tx('proj', 'readwrite', s => req(s.put(rec))); return rec; }
export async function getProject(id){ return tx('proj', 'readonly', s => req(s.get(id))); }
export async function listProjects(){ const all = await tx('proj', 'readonly', s => req(s.getAll())); return all.sort((a, b) => b.updated - a.updated); }
export async function renameProject(id, name){ const r = await getProject(id); if(!r) return; r.name = name; await tx('proj', 'readwrite', s => req(s.put(r))); }
export async function dupProject(id){ const r = await getProject(id); if(!r) return null; const n = {...structuredClone(r), id:'p_' + uid(), created:Date.now(), name:r.name + ' 2'}; await saveProject(n); return n; }
// نمسح المشروع، والملفات اللي ما يستخدمها أي مشروع ثاني
export async function delProject(id){
  await tx('proj', 'readwrite', s => req(s.delete(id)));
  const used = new Set(); (await listProjects()).forEach(p => (p.media || []).forEach(m => used.add(m)));
  const ids = await tx('media', 'readonly', s => req(s.getAllKeys()));
  await tx('media', 'readwrite', s => Promise.all(ids.filter(m => !used.has(m)).map(m => req(s.delete(m)))));
  seen.clear();
}
