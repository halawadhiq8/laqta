/* لقطة — الصفحة الرئيسية: تختار الفيديو وتفتح المحرر */
import {createEditor, ic, LIB, SFX_COUNT} from './editor.js?v=48';
{ const v = document.getElementById('ver'); if (v) v.textContent = 'v' + (new URL(import.meta.url).searchParams.get('v') || ''); }
import {LOOKS} from './looks.js';

const G = window.MontajiGFX, $ = s => document.querySelector(s);
window.__laqtaOK = true;
// زر اللغة: الإنجليزي أساسي، والعربي اختياري (ينحفظ بالجهاز وتنعاد الصفحة)
const lb = $('#lang'); lb.textContent = window.LQ_LANG === 'ar' ? 'EN' : 'عربي';
lb.onclick = () => { localStorage.setItem('lq-lang', window.LQ_LANG === 'ar' ? 'en' : 'ar'); location.reload(); };
document.querySelectorAll('[data-ic]').forEach(el => el.innerHTML = ic(el.dataset.ic));
const N = {looks:Object.keys(LOOKS).length - 1, gfx:LIB.size, tr:524, sfx:SFX_COUNT, fx:10};
document.querySelectorAll('[data-n]').forEach(el => el.textContent = N[el.dataset.n]);

const home = $('#home'), edEl = $('#ed');
const ed = createEditor(edEl, {onExit(){
  if(ed.hasWork() && !confirm(window.lqT('تطلع من المشروع؟ التعديلات ما تنحفظ.'))) return;
  ed.close(); home.hidden = false; history.replaceState(null, '', location.pathname); }});

async function go(mode, files){ home.hidden = true; const ok = await ed.open(mode, files); if(!ok){ home.hidden = false; return; } history.pushState({ed:1}, '', '#edit'); }
// المشروع ينفتح فاضي، والفيديو والصور والخلفيات تنضاف من داخله
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go('video', []));
$('#pickV').onchange = e => { const f = e.target.files; if(f && f.length) go('video', [...f]); e.target.value = ''; };
addEventListener('popstate', () => { if(!edEl.hidden){ if(ed.hasWork() && !confirm(window.lqT('تطلع من المشروع؟ التعديلات ما تنحفظ.'))){ history.pushState({ed:1}, '', '#edit'); return; } ed.close(); home.hidden = false; } });
addEventListener('beforeunload', e => { if(!edEl.hidden && ed.hasWork()){ e.preventDefault(); e.returnValue = ''; } });
if('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
// للتجربة: ?test=video يفتح مقاطع التجربة مباشرة
const tp = new URLSearchParams(location.search).get('test');
if(tp){ const names = ['test/fj.mp4', 'test/car.mp4', 'test/photo.jpg'];
  Promise.all(names.map(n => fetch(n).then(r => r.blob()).then(b => new File([b], n.split('/').pop(), {type:b.type})))).then(f => go('video', f)); }
