// Importar eventos desde un calendario (archivo .ics de Google Calendar, Apple Calendar, Outlook, etc.)
const unesc = v => v.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');
function icsDate(v, allDay) {
  const m = v.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/); if (!m) return null;
  if (allDay || m[4] === undefined) return `${m[1]}-${m[2]}-${m[3]}`;
  const d = m[7] ? new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5])) : new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}
function parseICS(txt) {
  const lines = txt.replace(/\r/g, '').replace(/\n[ \t]/g, '').split('\n'), out = []; let cur = null, alarm = false;
  for (const l of lines) {
    if (l === 'BEGIN:VALARM') { alarm = true; continue; }
    if (l === 'END:VALARM') { alarm = false; continue; }
    if (alarm) continue;   // los avisos del evento traen su propio DESCRIPTION («This is an event reminder»): se ignoran
    if (l === 'BEGIN:VEVENT') { cur = {}; continue; }
    if (l === 'END:VEVENT') { if (cur && cur.dt) out.push(cur); cur = null; continue; }
    if (!cur) continue;
    const i = l.indexOf(':'); if (i < 0) continue;
    const key = l.slice(0, i), val = l.slice(i + 1), name = key.split(';')[0].toUpperCase();
    if (name === 'SUMMARY') cur.name = unesc(val);
    else if (name === 'DESCRIPTION') cur.desc = unesc(val);
    else if (name === 'DTSTART') { cur.allDay = /VALUE=DATE(?!-)/i.test(key) || /^\d{8}$/.test(val); cur.dt = icsDate(val, cur.allDay); }
    else if (name === 'RRULE') cur.rr = val;
    else if (name === 'STATUS' && /CANCELLED/i.test(val)) cur.cancel = true;
  }
  return out.filter(e => e.dt && !e.cancel).map(e => {
    let repeat = 'none', every = 7;
    if (e.rr) {
      const f = (e.rr.match(/FREQ=(\w+)/) || [])[1], n = +((e.rr.match(/INTERVAL=(\d+)/) || [])[1] || 1);
      if (f === 'DAILY') { repeat = n === 1 ? 'day' : 'custom'; every = n; }
      else if (f === 'WEEKLY') { repeat = 'custom'; every = 7 * n; }
      else if (f === 'MONTHLY' && n === 1) repeat = 'month';
      else if (f === 'YEARLY' && n === 1) repeat = 'year';
    }
    return { name: (e.name || '').trim() || 'Evento', desc: e.desc || '', date: e.dt, allDay: !!e.allDay, repeat, every };
  });
}
const icsWhen = e => +new Date(e.date.slice(0, 10) + 'T' + (e.allDay ? '23:59' : e.date.slice(11)));
function icsMenu() {
  open('Importar desde calendario', `<div class="space-y-4"><p style="color:var(--mu)">Elige un archivo .ics exportado desde Google Calendar, Apple Calendar, Outlook u otro calendario. Verás los eventos y podrás marcar cuáles traer.</p>
   <label class="btn w-full"><i data-lucide="file-up"></i>Elegir archivo .ics<input id="icsfile" type="file" accept=".ics,text/calendar" class="sr-only"></label><div id="icsres"></div></div>`, settings);
  $('#icsfile').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    let list; try { list = parseICS(await file.text()); } catch { return toast('No se pudo leer ese archivo'); }
    const now = Date.now(), fut = list.filter(x => x.repeat !== 'none' || icsWhen(x) > now).sort((a, b) => icsWhen(a) - icsWhen(b)).slice(0, 200);
    const past = list.length - fut.length, res = $('#icsres');
    if (!fut.length) { res.innerHTML = `<p class="box p-4 text-center">No hay eventos futuros para importar.</p>`; return; }
    const fmt = x => new Date(x.date.slice(0, 10) + 'T' + (x.allDay ? '00:00' : x.date.slice(11))).toLocaleString(LANG, x.allDay ? { dateStyle: 'medium' } : { dateStyle: 'medium', timeStyle: 'short' });
    res.innerHTML = `<div class="flex gap-2 mb-3"><button class="btn ghost text-sm flex-1" id="icsall">Marcar todos</button><button class="btn ghost text-sm flex-1" id="icsnone">Quitar todos</button></div>
     <div class="space-y-2" id="icslist">${fut.map((x, i) => `<button class="btn ghost w-full !justify-start text-left on" data-i="${i}"><i data-lucide="calendar" class="shrink-0"></i><span class="min-w-0"><span class="block truncate">${esc(x.name)}</span><span class="block text-xs" style="opacity:.75">${esc(fmt(x))}${x.repeat !== 'none' ? ' · ↻' : ''}</span></span></button>`).join('')}</div>
     ${past ? `<p class="text-sm mt-3" style="color:var(--mu)">${past} ${past === 1 ? 'evento pasado omitido' : 'eventos pasados omitidos'}</p>` : ''}
     <button class="btn w-full mt-4" id="icsok"><i data-lucide="download"></i>Importar seleccionados</button>`;
    icons();
    const rows = () => [...res.querySelectorAll('[data-i]')];
    rows().forEach(b => b.onclick = () => b.classList.toggle('on'));
    $('#icsall').onclick = () => rows().forEach(b => b.classList.add('on'));
    $('#icsnone').onclick = () => rows().forEach(b => b.classList.remove('on'));
    $('#icsok').onclick = () => {
      const sel = rows().filter(b => b.classList.contains('on')).map(b => fut[+b.dataset.i]);
      if (!sel.length) return toast('Marca al menos un evento');
      const dark = root.dataset.app === 'dark', def = load('default', {}), dn = load('defnotify', 'none');
      let pos = Math.min(0, ...items.map(c => c.pos)) - 1;
      const made = sel.map((x, k) => ({
        id: Date.now().toString(36) + k + Math.random().toString(36).slice(2, 4), name: x.name.slice(0, 40), date: x.date, allDay: x.allDay,
        repeat: x.repeat, every: x.every, desc: x.desc.slice(0, 500), mode: 'down', tags: [], pstart: 'created', fmt: 'auto', flip: false, hideUnit: false,
        border: true, celebrate: true, notify: dn, img: '', style: 'ring', bg: dark ? '#281a47' : '#ffffff', num: '#58cc02', text: dark ? '#d8ccf5' : '#777777', bar: '#58cc02', font: 'Nunito',
        ...def, pos: pos - k, start: Date.now()
      }));
      const next = [...items, ...made];
      if (save('items', next)) { items = next; filter = ''; $('#filter').classList.remove('on'); close(); render(); toast(made.length + (made.length === 1 ? ' evento importado' : ' eventos importados')); }
    };
  };
}
