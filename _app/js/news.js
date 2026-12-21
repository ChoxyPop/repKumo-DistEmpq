// Novedades: se lee news.json de GitHub al entrar a la app, al volver a ella y al abrir Noticias (con un mínimo de 5 min entre consultas) y se muestran los últimos 20 posts
const NEWS_URL = 'https://raw.githubusercontent.com/choxypop/kumocount/main/news.json';
const NEWS_GAP = 5 * 60e3;   // anti-spam: mínimo entre consultas a GitHub
let news = load('news', null), newsFailed = false, newsBusy = null, newsTry = +load('newsTry', 0) || 0;   // news = { at, data }
const verCmp = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };
const okUrl = u => /^https?:\/\//i.test(u || '');
const newsData = () => news && news.data;
const isWeb = () => root.classList.contains('web');
const behind = () => { const v = newsData() && newsData().version; return !!v && verCmp(v, APP_VERSION) > 0; };
const outdated = () => !isWeb() && behind();   // en la web el usuario no puede actualizar: se muestra otro aviso
const fecha = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString(LANG, { dateStyle:'medium' }); };

// Punto rojo: la primera vez, o cuando hay posts que todavía no viste
function newsDot() {
  const d = newsData(), seen = load('newsSeen', []);
  $('#newsdot').hidden = load('newsOpened', false) && !(d && (d.posts || []).some(p => !seen.includes(p.id)));
}
// Consulta news.json sin caché. Devuelve true si hay novedades (versión o posts distintos a lo guardado)
function newsFetch(force) {
  if (newsBusy) return newsBusy;
  if (!force && Date.now() - newsTry < NEWS_GAP) return Promise.resolve(false);
  newsTry = Date.now(); save('newsTry', newsTry);
  return newsBusy = (async () => {
    let changed = false;
    try {
      const r = await fetch(`${NEWS_URL}?t=${Date.now()}`, { cache:'no-store' }); if (!r.ok) throw 0;
      const t = await r.text(); let d;
      try { d = JSON.parse(t); } catch { d = JSON.parse(t.replace(/("version"\s*:\s*)([0-9][0-9.]*)/, '$1"$2"')); }   // tolera "version": 1.0.0 sin comillas
      if (!d || !Array.isArray(d.posts)) throw 0;
      changed = JSON.stringify(newsData() || null) !== JSON.stringify(d);
      news = { at:Date.now(), data:d }; save('news', news);
      newsFailed = false;
    } catch { newsFailed = !newsData(); }
    newsBusy = null; newsDot();
    if (changed && sheet.classList.contains('open') && $('#newslist')) newsRender();   // refresca la vista abierta
    return changed;
  })();
}
// Los 20 más nuevos; los fijados primero
const newsPosts = () => [...(newsData().posts || [])].filter(p => p && p.id && p.title).sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)).slice(0, 20).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

function newsOpen() { newsRender(); newsFetch(!newsData()).then(() => { if (!newsData() && sheet.classList.contains('open') && $('#newslist')) newsRender(); }); }   // si hay cambios, newsFetch ya repinta
function newsRender() {
  const d = newsData(); let html;
  if (!d) html = `<p class="text-center py-10" id="newslist" style="color:var(--mu)">${newsFailed ? 'No se pudieron cargar las novedades.' : 'Cargando…'}</p>`;
  else {
    const out = outdated();
    save('newsOpened', true); save('newsSeen', (d.posts || []).map(p => p.id)); newsDot();
    html = `<div id="newslist">${!out && isWeb() && behind() ? `<div class="box p-4 mb-4" style="border-color:#1cb0f6"><div class="flex gap-3 items-center"><i data-lucide="refresh-cw" class="text-[#1cb0f6] shrink-0"></i><div><p>Versión web en actualización</p><p class="text-sm" style="color:var(--mu)">Estamos actualizando la versión web para traer las nuevas funciones de la app móvil. Mientras tanto, si quieres, puedes descargar la versión de celular.</p></div></div><a class="btn blue w-full mt-3" href="${SITE}prueba-cerrada" target="_blank" rel="noopener"><i data-lucide="smartphone"></i>Descargar app</a></div>` : ''}${out ? `<div class="box p-4 mb-4 flex gap-3 items-center" style="border-color:#ff9600"><i data-lucide="triangle-alert" class="text-[#ff9600] shrink-0"></i><div><p>Versión desactualizada</p><p class="text-sm" style="color:var(--mu)">Tu versión (${esc(APP_VERSION)}) está desactualizada. Última: ${esc(d.version)}</p></div></div>` : ''}
    ${newsPosts().map(p => `<button class="box w-full text-left overflow-hidden mb-4 block active:scale-95 transition" data-p="${esc(p.id)}">${okUrl(p.image) ? `<img src="${esc(p.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" class="w-full aspect-[16/9] object-cover" onerror="this.remove()">` : ''}<div class="p-4"><div class="flex gap-2 flex-wrap mb-2">${chips(p, out)}</div><p class="text-lg">${esc(p.title)}</p><p class="mt-1" style="color:var(--mu)">${esc(p.summary || '')}</p><p class="text-xs mt-2" style="color:var(--mu)">${fecha(p.publishedAt)}</p></div></button>`).join('') || '<p class="text-center py-10" style="color:var(--mu)">Sin novedades por ahora.</p>'}</div>`;
  }
  open('Novedades', html);
  body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => newsPost(b.dataset.p));
}
const chips = (p, out) => (p.pinned ? '<span class="chip-n" style="background:#ce82ff;color:#fff"><i data-lucide="pin" class="w-3"></i>Fijado</span>' : '') + (p.badge ? `<span class="chip-n">${esc(p.badge)}</span>` : '') + (out && p.pinned && p.type === 'update' ? '<span class="chip-n" style="background:#ff9600;color:#fff">Tu versión está desactualizada</span>' : '');
function newsPost(id) {
  const p = newsPosts().find(x => x.id === id); if (!p) return;
  open(esc(p.title), `${okUrl(p.image) ? `<img src="${esc(p.image)}" alt="" referrerpolicy="no-referrer" class="w-full rounded-2xl mb-4" onerror="this.remove()">` : ''}<div class="flex gap-2 flex-wrap mb-3">${chips(p, outdated())}</div><p class="text-xs mb-3" style="color:var(--mu)">${fecha(p.publishedAt)}</p><div class="whitespace-pre-wrap" style="overflow-wrap:anywhere">${esc(p.body || p.summary || '')}</div>${p.cta && okUrl(p.cta.url) ? `<a class="btn w-full mt-6" href="${esc(p.cta.url)}" target="_blank" rel="noopener"><i data-lucide="external-link"></i>${esc(p.cta.label || 'Abrir')}</a>` : ''}`, newsOpen);
}
function newsInit() { newsDot(); newsFetch(false); document.addEventListener('visibilitychange', () => { if (!document.hidden) newsFetch(false); }); }   // al entrar y al volver a la app
