// Modo desarrollador: guarda un registro detallado y lo muestra en una consola flotante.
// Se activa tocando 7 veces el número de versión en Ajustes. El registro se guarda siempre (en memoria),
// así al activarlo también ves lo que pasó antes.
const kcDev = (() => {
  const MAX = 600, buf = []; let on = false, panel = null, btn = null, filt = 'all';
  try { on = JSON.parse(localStorage.getItem('cdp_dev') || 'false'); } catch {}
  const hhmmss = d => d.toTimeString().slice(0, 8) + '.' + String(d.getMilliseconds()).padStart(3, '0');
  const str = a => { if (a instanceof Error) return a.name + ': ' + a.message + (a.stack ? '\n' + a.stack.split('\n').slice(1, 4).join('\n') : ''); if (typeof a === 'string') return a; try { return JSON.stringify(a, (k, v) => /token|authorization/i.test(k) ? '[oculto]' : v); } catch { return String(a); } };
  function add(level, tag, ...args) {
    const e = { t: new Date(), level, tag, msg: args.map(str).join(' ') };
    buf.push(e); if (buf.length > MAX) buf.shift();
    if (panel && !panel.hidden) paint();
  }
  // consola, errores no atrapados, promesas rechazadas y recursos que no cargan
  for (const l of ['log', 'info', 'warn', 'error']) { const o = console[l].bind(console); console[l] = (...a) => { o(...a); add(l === 'info' ? 'log' : l, 'consola', ...a); }; }
  addEventListener('error', e => { if (e.target && e.target !== window) add('error', 'recurso', 'No cargó: ' + (e.target.src || e.target.href || e.target.tagName)); else add('error', 'js', (e.message || 'Error') + ' @ ' + String(e.filename || '').split('/').pop() + ':' + e.lineno + ':' + e.colno); }, true);
  addEventListener('unhandledrejection', e => add('error', 'promesa', e.reason || 'Promesa rechazada'));
  // peticiones de red (sin mostrar tokens ni parámetros)
  const f0 = window.fetch;
  window.fetch = async function (inp, opt) {
    const u = String(inp?.url || inp), short = u.replace(/^https?:\/\//, '').split('?')[0].slice(0, 90), t0 = performance.now();
    try { const r = await f0.apply(this, arguments); add(r.ok ? 'log' : 'warn', 'red', (opt?.method || 'GET') + ' ' + short + ' → ' + r.status + ' (' + Math.round(performance.now() - t0) + ' ms)'); return r; }
    catch (e) { add('error', 'red', (opt?.method || 'GET') + ' ' + short + ' → ' + e.message); throw e; }
  };

  function paint() {
    const list = panel.querySelector('#dclist'), rows = buf.filter(e => filt === 'all' || (filt === 'err' ? e.level !== 'log' : e.tag === filt));
    const atEnd = list.scrollTop + list.clientHeight >= list.scrollHeight - 30;
    list.innerHTML = rows.map(e => `<div class="dc-r dc-${e.level}"><span class="dc-t">${hhmmss(e.t)}</span> <b>[${esc(e.tag)}]</b> ${esc(e.msg)}</div>`).join('') || '<div class="dc-r" style="opacity:.6">Sin registros</div>';
    if (atEnd) list.scrollTop = list.scrollHeight;
  }
  function build() {
    panel = document.createElement('div'); panel.id = 'devcon'; panel.hidden = true;
    panel.innerHTML = `<div class="dc-h"><b>Consola</b><div class="dc-f">${[['all', 'Todo'], ['err', 'Errores'], ['google', 'Google'], ['red', 'Red']].map(([k, l]) => `<button data-f="${k}">${l}</button>`).join('')}</div>
      <button id="dccopy">Copiar</button><button id="dcclr">Limpiar</button><button id="dcoff">Desactivar</button><button id="dcx" aria-label="Cerrar">✕</button></div><div id="dclist"></div>`;
    document.body.append(panel);
    panel.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filt = b.dataset.f; panel.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b)); paint(); });
    panel.querySelector('[data-f=all]').classList.add('on');
    panel.querySelector('#dcx').onclick = () => panel.hidden = true;
    panel.querySelector('#dcclr').onclick = () => { buf.length = 0; paint(); };
    panel.querySelector('#dcoff').onclick = () => api.set(false);
    panel.querySelector('#dccopy').onclick = async () => {
      const txt = buf.map(e => `${hhmmss(e.t)} ${e.level.toUpperCase()} [${e.tag}] ${e.msg}`).join('\n') + `\n\n--- ${navigator.userAgent}\nKumoCount v${typeof APP_VERSION !== 'undefined' ? APP_VERSION : '?'} · embedded=${kcBridge.isEmbedded} · ${location.origin}`;
      try { await navigator.clipboard.writeText(txt); } catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch {} ta.remove(); }
      toast('Registro copiado');
    };
  }
  function show() {
    if (!btn) {
      btn = document.createElement('button'); btn.id = 'devbtn'; btn.setAttribute('aria-label', 'Consola'); btn.innerHTML = '<i data-lucide="terminal"></i>';
      btn.onclick = () => { if (!panel) build(); panel.hidden = !panel.hidden; if (!panel.hidden) paint(); };
      document.body.append(btn); try { lucide.createIcons(); } catch {}
    }
    btn.hidden = false;
  }
  const api = {
    get on() { return on; },
    set(v) { on = !!v; try { localStorage.setItem('cdp_dev', JSON.stringify(on)); } catch {} if (on) show(); else { if (btn) btn.hidden = true; if (panel) panel.hidden = true; toast('Modo desarrollador desactivado'); } },
    log: (tag, ...a) => add('log', tag, ...a), warn: (tag, ...a) => add('warn', tag, ...a), err: (tag, ...a) => add('error', tag, ...a),
    init() { if (on) show(); }
  };
  return api;
})();
const dlog = (tag, ...a) => kcDev.log(tag, ...a), derr = (tag, ...a) => kcDev.err(tag, ...a);
