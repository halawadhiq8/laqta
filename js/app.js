/* لقطة — الصفحة الرئيسية: تختار فيديو أو صورة وتفتح المحرر */
import {createEditor, ic, LIB} from './editor.js';
import {LOOKS} from './looks.js';

const G = window.MontajiGFX, $ = s => document.querySelector(s);
document.querySelectorAll('[data-ic]').forEach(el => el.innerHTML = ic(el.dataset.ic));
const N = {looks:Object.keys(LOOKS).length - 1, gfx:LIB.size, tr:10, sfx:Object.keys(G.SFX).length - 2, fx:10};
document.querySelectorAll('[data-n]').forEach(el => el.textContent = N[el.dataset.n]);

const home = $('#home'), edEl = $('#ed');
const ed = createEditor(edEl, {onExit(){
  if(ed.hasWork() && !confirm('تطلع من المشروع؟ التعديلات ما تنحفظ.')) return;
  ed.close(); home.hidden = false; history.replaceState(null, '', location.pathname); }});

async function go(mode, files){ home.hidden = true; const ok = await ed.open(mode, files); if(!ok){ home.hidden = false; return; } history.pushState({ed:1}, '', '#edit'); }
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => $(b.dataset.go === 'photo' ? '#pickP' : '#pickV').click());
$('#pickV').onchange = e => { const f = e.target.files; if(f && f.length) go('video', [...f]); e.target.value = ''; };
$('#pickP').onchange = e => { const f = e.target.files; if(f && f.length) go('photo', [...f]); e.target.value = ''; };
addEventListener('popstate', () => { if(!edEl.hidden){ if(ed.hasWork() && !confirm('تطلع من المشروع؟ التعديلات ما تنحفظ.')){ history.pushState({ed:1}, '', '#edit'); return; } ed.close(); home.hidden = false; } });
addEventListener('beforeunload', e => { if(!edEl.hidden && ed.hasWork()){ e.preventDefault(); e.returnValue = ''; } });
if('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
// للتجربة: ?test=video يفتح مقاطع التجربة مباشرة
const tp = new URLSearchParams(location.search).get('test');
if(tp){ const names = tp === 'photo' ? ['test/photo.jpg'] : tp === 'slog' ? ['test/slog3.jpg'] : ['test/fj.mp4', 'test/car.mp4', 'test/photo.jpg'];
  Promise.all(names.map(n => fetch(n).then(r => r.blob()).then(b => new File([b], n.split('/').pop(), {type:b.type})))).then(f => go(tp === 'photo' || tp === 'slog' ? 'photo' : 'video', f)); }
