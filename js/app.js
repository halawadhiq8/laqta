/* لقطة — الصفحة الرئيسية: تختار الفيديو وتفتح المحرر */
import {createEditor, ic, LIB, SFX_COUNT} from './editor.js?v=51';
{ const v = document.getElementById('ver'); if (v) v.textContent = 'v' + (new URL(import.meta.url).searchParams.get('v') || ''); }
import {LOOKS} from './looks.js';
import * as ST from './store.js?v=51';

const G = window.MontajiGFX, $ = s => document.querySelector(s);
window.__laqtaOK = true;
// زر اللغة: الإنجليزي أساسي، والعربي اختياري (ينحفظ بالجهاز وتنعاد الصفحة)
const lb = $('#lang'); lb.textContent = window.LQ_LANG === 'ar' ? 'EN' : 'عربي';
lb.onclick = () => { localStorage.setItem('lq-lang', window.LQ_LANG === 'ar' ? 'en' : 'ar'); location.reload(); };
document.querySelectorAll('[data-ic]').forEach(el => el.innerHTML = ic(el.dataset.ic));
const N = {looks:Object.keys(LOOKS).length - 1, gfx:LIB.size, tr:524, sfx:SFX_COUNT, fx:10};
document.querySelectorAll('[data-n]').forEach(el => el.textContent = N[el.dataset.n]);

const home = $('#home'), edEl = $('#ed');
const ed = createEditor(edEl, {async onExit(){ await ed.close(); home.hidden = false; history.replaceState(null, '', location.pathname); pjCount(); }});

// ---------- المشاريع: محفوظة على الجهاز وتنفتح بكامل إعداداتها ----------
const pj = $('#pj'), FOLD = '<svg viewBox="0 0 24 24"><path d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2"></path></svg>', PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5l0 14"></path><path d="M5 12l14 0"></path></svg>', DOTS = '<svg viewBox="0 0 24 24"><path d="M12 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path><path d="M12 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path></svg>';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
const mmss = d => { d = Math.round(d || 0); return String(Math.floor(d / 60)).padStart(2, '0') + ':' + String(d % 60).padStart(2, '0'); };
function when(ms){ const d = new Date(ms), n = new Date(), L = window.LQ_LANG === 'ar' ? 'ar' : 'en-GB', hm = d.toLocaleTimeString(L, {hour:'2-digit', minute:'2-digit'});
  const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), k = (day(n) - day(d)) / 864e5;
  return k < 1 ? window.lqT('اليوم') + ' · ' + hm : k < 2 ? window.lqT('أمس') + ' · ' + hm : d.toLocaleDateString(L, {day:'numeric', month:'short'}); }
let PJ = [], pjSel = null;
async function pjCount(){ PJ = await ST.listProjects().catch(() => []); $('#openProj').classList.toggle('has', PJ.length > 0);
  const st = [...document.querySelectorAll('#pjStack i')], th = PJ.filter(p => p.th).slice(0, 3).reverse(); st.forEach((el, i) => { const p = th[i - (3 - th.length)]; el.style.backgroundImage = p ? `url(${p.th})` : ''; el.classList.toggle('on', !!p); });
  $('#pjSub').textContent = PJ.length ? PJ.length + ' ' + window.lqT('محفوظ') + ' · ' + window.lqT('آخر تعديل') + ' ' + when(PJ[0].updated).toLowerCase() : window.lqT('ابدأ أول مشروع'); return PJ; }
async function pjRender(){ await pjCount(); $('#pjCnt').textContent = PJ.length ? PJ.length + ' ' + window.lqT('محفوظ') : '';
  $('#pjGrid').innerHTML = `<button class="pj-new" data-new>${PLUS}<b>${window.lqT('مشروع جديد')}</b></button>` + PJ.map(p => `<div class="pj-row" data-id="${p.id}"><button class="pj-th" data-open="${p.id}" style="${p.th ? `background-image:url(${p.th})` : ''}"></button><button class="pj-meta" data-open="${p.id}"><b><bdi>${esc(p.name)}</bdi></b><span>${mmss(p.dur)} · ${when(p.updated)}</span></button><button class="pj-dots" data-menu="${p.id}" aria-label="menu">${DOTS}</button></div>`).join('') + (PJ.length ? '' : `<p class="pj-empty">${window.lqT('ما عندك مشاريع للحين')}</p>`); }
async function showProjects(push = true){ home.hidden = true; pj.hidden = false; scrollTo(0, 0); if(push) history.pushState({pj:1}, '', '#projects'); await pjRender(); }
function hideProjects(){ pj.hidden = true; home.hidden = false; }
async function openProject(id){ pj.hidden = true; home.hidden = true; history.pushState({ed:1}, '', '#edit'); const ok = await ed.openProject(id); if(!ok){ alert(window.lqT('ما قدرت أفتح المشروع')); ed.close(); hideProjects(); } }
$('#openProj').onclick = () => showProjects();
$('#pjBack').onclick = () => history.back();
$('#pjGrid').onclick = e => { const b = e.target.closest('button'); if(!b) return; if('new' in b.dataset){ pj.hidden = true; return go('video', []); } if(b.dataset.open) return openProject(b.dataset.open);
  if(b.dataset.menu){ pjSel = PJ.find(p => p.id === b.dataset.menu); if(!pjSel) return; $('#pjShName').textContent = pjSel.name; $('#pjSheet').hidden = false; } };
$('#pjSheet').onclick = async e => { const b = e.target.closest('[data-pa]'); if(e.target === $('#pjSheet')) return ($('#pjSheet').hidden = true); if(!b) return; const a = b.dataset.pa, p = pjSel; $('#pjSheet').hidden = true; if(!p) return;
  if(a === 'open') return openProject(p.id);
  if(a === 'ren'){ const n = prompt(window.lqT('اسم المشروع'), p.name); if(n && n.trim()){ await ST.renameProject(p.id, n.trim().slice(0, 40)); pjRender(); } }
  if(a === 'dup'){ await ST.dupProject(p.id); pjRender(); }
  if(a === 'del' && confirm(window.lqT('تحذف المشروع؟ ما تقدر ترجعه.') + '\n' + p.name)){ await ST.delProject(p.id); pjRender(); } };
pjCount();

async function go(mode, files){ home.hidden = true; const ok = await ed.open(mode, files); if(!ok){ home.hidden = false; return; } history.pushState({ed:1}, '', '#edit'); }
// المشروع ينفتح فاضي، والفيديو والصور والخلفيات تنضاف من داخله
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go('video', []));
$('#pickV').onchange = e => { const f = e.target.files; if(f && f.length) go('video', [...f]); e.target.value = ''; };
addEventListener('popstate', async () => { if(!edEl.hidden){ await ed.close(); home.hidden = false; pjCount(); if(location.hash === '#projects') showProjects(false); return; } if(!pj.hidden && location.hash !== '#projects') hideProjects(); else if(pj.hidden && location.hash === '#projects') showProjects(false); });
if(location.hash === '#projects') showProjects(false);
if('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
// للتجربة: ?test=video يفتح مقاطع التجربة مباشرة
const tp = new URLSearchParams(location.search).get('test');
if(tp){ const names = ['test/fj.mp4', 'test/car.mp4', 'test/photo.jpg'];
  Promise.all(names.map(n => fetch(n).then(r => r.blob()).then(b => new File([b], n.split('/').pop(), {type:b.type})))).then(f => go('video', f)); }
