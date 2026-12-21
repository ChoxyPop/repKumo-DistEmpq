// Compartir un evento como código de texto para que otra persona lo importe en su KumoCount
const KC_PREFIX = 'KC1:';
const b64u = s => { const b = new TextEncoder().encode(s); let x = ''; b.forEach(n => x += String.fromCharCode(n)); return btoa(x).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), ch => ch.charCodeAt(0)));
const FONT_OK = ['Nunito', 'Fredoka', 'Baloo 2', 'Pacifico', 'Bebas Neue', 'Space Mono'];
function eventCode(c) {
  const o = { v:1, n:c.name, d:c.date, a:!!c.allDay, r:c.repeat, e:c.every, ds:c.desc || '', m:c.mode, s:c.style, bg:c.bg, nu:c.num, tx:c.text, br:c.bar, bd:c.border !== false, ps:c.pstart, fm:c.fmt, fl:!!c.flip, hu:!!c.hideUnit, ce:c.celebrate !== false, f:FONT_OK.includes(c.font) ? c.font : 'Nunito' };
  return KC_PREFIX + b64u(JSON.stringify(o));
}
function eventFromCode(text) {
  const m = String(text).match(/KC1:([A-Za-z0-9_-]+)/); if (!m) throw new Error('No encontré un código de KumoCount en ese texto');
  let o; try { o = JSON.parse(unb64u(m[1])); } catch { throw new Error('El código está incompleto o dañado'); }
  const col = (s, d) => /^#[0-9a-f]{6}$/i.test(s) ? s : d;
  const pick = (v, list, d) => list.includes(v) ? v : d;
  const c = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: String(o.n || 'Evento').slice(0, 40), date: String(o.d || ''), allDay: !!o.a,
    repeat: pick(o.r, ['none', 'day', 'month', 'year', 'custom'], 'none'), every: Math.max(1, Math.min(3650, +o.e || 7)), desc: String(o.ds || '').slice(0, 500),
    mode: o.m === 'up' ? 'up' : 'down', style: pick(o.s, ['ring', 'liquid', 'bubbles', 'battery', 'hourglass'], 'ring'),
    bg: col(o.bg, '#ffffff'), num: col(o.nu, '#58cc02'), text: col(o.tx, '#777777'), bar: col(o.br, '#58cc02'), font: pick(o.f, FONT_OK, 'Nunito'),
    border: o.bd !== false, pstart: /^(created|d:\d{1,4})$/.test(o.ps) ? o.ps : 'created', fmt: /^[\w:.-]{1,12}$/.test(o.fm) ? o.fm : 'auto',
    flip: !!o.fl, hideUnit: !!o.hu, celebrate: o.ce !== false, tags: [], img: '', notify: 'none'
  };
  if (!/^\d{4}-\d\d-\d\d(T\d\d:\d\d)?$/.test(c.date)) throw new Error('El código no tiene una fecha válida');
  return c;
}
async function copiar(txt) {
  try { await navigator.clipboard.writeText(txt); return true; } catch {}
  const ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch {} ta.remove(); return ok;
}
async function shareEvent(c) {
  const code = eventCode(c), url = SITE + 'app/#e=' + code.slice(KC_PREFIX.length);
  const text = `${T('Te comparto mi evento de KumoCount')}: «${c.name}»\n${T('Impórtalo en la app: Ajustes → Importar evento, y pega este código')}:\n${code}\n\n${T('O ábrelo en la web')}: ${url}`;
  if (kcBridge.isEmbedded) {   // si el shell sabe compartir texto, se usa; si no, se copia al portapapeles
    try { await kcBridge.send('share_text', { title:'KumoCount', text, lang:LANG }, 4000); return; } catch (e) { dlog('compartir', 'share_text no disponible: ' + e.message); }
  } else if (navigator.share) { try { await navigator.share({ title:'KumoCount', text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  toast(await copiar(text) ? 'Código copiado: pégalo en un chat' : 'No se pudo copiar el código');
}
function importEventMenu(prefill = '') {
  open('Importar evento', `<div class="space-y-4"><p style="color:var(--mu)">Pega el código que te compartieron de un evento de KumoCount.</p>
    <textarea id="evcode" rows="4" placeholder="KC1:…" spellcheck="false" autocapitalize="off">${esc(prefill)}</textarea><div id="evprev"></div>
    <button class="btn w-full" id="evgo"><i data-lucide="inbox"></i>Revisar evento</button></div>`, settings);
  let ev = null;
  const go = () => {
    try { ev = eventFromCode($('#evcode').value); } catch (e) { return toast(e.message); }
    $('#evprev').innerHTML = `<div class="box p-4"><p class="text-[#58cc02]">${esc(ev.name)}</p><p class="text-sm" style="color:var(--mu)">${esc(new Date(ev.date.slice(0, 10) + 'T' + (ev.allDay ? '00:00' : ev.date.slice(11))).toLocaleString(LANG, ev.allDay ? { dateStyle:'long' } : { dateStyle:'long', timeStyle:'short' }))}${ev.repeat !== 'none' ? ' · ↻' : ''}</p></div>`;
    $('#evgo').innerHTML = '<i data-lucide="plus"></i>' + T('Agregar a mi lista'); icons();
    $('#evgo').onclick = () => {
      ev.pos = Math.min(0, ...items.map(x => x.pos)) - 1; ev.start = Date.now(); ev.notify = load('defnotify', 'none');
      const next = [...items, ev];
      if (save('items', next)) { items = next; filter = ''; $('#filter').classList.remove('on'); close(); render(); toast('Evento importado'); }
    };
  };
  $('#evgo').onclick = go; if (prefill) go();
}
// Enlace de la web (…/app/#e=CÓDIGO): abre directamente la importación
addEventListener('load', () => {
  const m = location.hash.match(/^#e=([A-Za-z0-9_-]+)/); if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  setTimeout(() => importEventMenu(KC_PREFIX + m[1]), 600);
});
