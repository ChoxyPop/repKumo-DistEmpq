// Versión web (navegador). La app móvil no usa este archivo: si hay shell nativo, no hace nada.
// Aquí viven las diferencias de la web: aviso de que es online, notificaciones con la pestaña abierta,
// aviso al compartir en redes y reconexión con Google Drive.
(() => {
  if (kcBridge.isEmbedded || window.Capacitor?.isNativePlatform?.()) return;
  root.classList.add('web');
  const ico = n => `<i data-lucide="${n}"></i>`;
  const main = $('main'), SKEY = 'kc_webnote';

  // --- 1) Cartel: la versión web es online ---
  if (!sessionStorage.getItem(SKEY)) {
    const d = document.createElement('div');
    d.id = 'webnote'; d.className = 'box';
    d.innerHTML = `<i data-lucide="globe" class="text-[#1cb0f6] shrink-0"></i><p class="tx"><b>Versión web</b> <span>Requiere internet. Para usarla sin conexión, descarga la app.</span></p><a class="btn blue" href="${SITE}prueba-cerrada" target="_blank" rel="noopener">Descargar app</a><button class="x" aria-label="Cerrar">${ico('x')}</button>`;
    d.querySelector('.x').onclick = () => { try { sessionStorage.setItem(SKEY, '1'); } catch {} d.remove(); };
    main.prepend(d);
  }
  // Aviso de Google Drive pausado (el token de la web dura 1 hora)
  const gw = document.createElement('div');
  gw.id = 'gwarn'; gw.className = 'box p-3 flex gap-3 items-center'; gw.hidden = true;
  gw.innerHTML = `<i data-lucide="cloud-off" class="text-[#ff9600] shrink-0"></i><p class="flex-1 text-sm">La sincronización con Google Drive está pausada.</p><button class="btn blue !py-2 !px-3 text-sm" id="greco">Reconectar</button>`;
  main.insertBefore(gw, $('header'));
  window.onGoogleExpired = () => { if (gSession()) { gw.hidden = false; icons(); } };
  window.onGoogleReady = () => { gw.hidden = true; };
  $('#greco').onclick = async () => { try { await pedirToken(true); await sincronizar(false); } catch (e) { toast('No se pudo conectar con Google (' + e.message + ')'); } };
  // Al abrir: si ya había sesión de Google, se intenta sincronizar; si el token venció se ofrece reconectar
  addEventListener('load', () => { if (gSession() && gPrefs().autoSync) setTimeout(() => tokenVigente() ? sincronizar(true) : window.onGoogleExpired(), 1200); });
  icons();

  // --- 2) Compartir en redes: solo móvil ---
  document.addEventListener('click', e => {
    if (!e.target.closest('#sh')) return;
    e.stopImmediatePropagation(); e.preventDefault();
    toast('Compartir en redes solo está disponible en la versión móvil. Aquí puedes descargar la imagen.');
  }, true);

  // --- 3) Notificaciones: solo con la pestaña abierta ---
  const supported = 'Notification' in window;
  const FKEY = 'cdp_wfired';
  const fired = () => { try { return JSON.parse(localStorage.getItem(FKEY)) || {}; } catch { return {}; } };
  function check() {
    if (!notif || !supported || Notification.permission !== 'granted') return;
    const f = fired(), now = Date.now(); let dirty = false;
    for (const c of items) {
      const m = c.mode === 'up' ? NaN : parseInt(c.notify, 10);
      if (!(m >= 0)) continue;
      const at = +occ(c).t, fire = at - m * 6e4, key = c.id + '|' + at + '|' + m;
      if (now < fire || now - fire > 10 * 6e4 || f[key]) continue;   // solo avisos de los últimos 10 minutos
      f[key] = now; dirty = true;
      const body = m === 0 ? T('¡Llegó el momento!') : T('Falta') + ' ' + T(m >= 1440 && m % 1440 === 0 ? pl(m / 1440, 'día') : m >= 60 && m % 60 === 0 ? pl(m / 60, 'hora') : pl(m, 'minuto'));
      try { new Notification(c.name, { body: c.desc ? body + ' · ' + c.desc : body, icon: '/img/logo.svg', tag: key }); } catch {}
    }
    if (dirty) { for (const k in f) if (now - f[k] > 864e5) delete f[k]; try { localStorage.setItem(FKEY, JSON.stringify(f)); } catch {} }
  }
  setInterval(check, 20000); setTimeout(check, 3000);

  // En Ajustes: el interruptor pide el permiso del navegador y se explica la limitación
  const baseSettings = settings;
  settings = function () {
    baseSettings.apply(this, arguments);
    const nt = $('#nt'); if (!nt) return;
    nt.onclick = async e => {
      const btn = e.currentTarget, on = !notif;
      if (on) {
        if (!supported) return toast('Este navegador no admite notificaciones');
        let p = Notification.permission;
        if (p === 'default') p = await Notification.requestPermission();
        if (p !== 'granted') return toast('Permiso de notificaciones denegado');
        setTimeout(check, 500);
      }
      notif = on; save('notif', notif); btn.setAttribute('aria-checked', notif);
    };
    const box = nt.closest('.box');
    if (box && !$('#wnn')) box.insertAdjacentHTML('afterend', `<p class="wnote" id="wnn">${ico('info')}<span>En la web los avisos solo suenan mientras esta pestaña esté abierta. Para avisos con la app cerrada, usa la app móvil.</span></p>`);
    icons();
  };
  $('#cfg').onclick = () => settings();   // app.js guardó la función original; se vuelve a enlazar

  // --- 5) Preguntas frecuentes propias de la web (las de app.js describen la app móvil) ---
  FAQ.length = 0;
  FAQ.push(
    ['¿Dónde se guardan mis datos?', 'En este navegador. Si borras los datos del sitio o cambias de navegador, no los verás. Para protegerlos, exporta un archivo kumocount-backup.txt o usa la copia en Google Drive.'],
    ['¿Necesito conexión a internet?', 'Sí. La versión web necesita internet para abrirse. Si quieres usar KumoCount sin conexión, descarga la app móvil.'],
    ['¿Cómo edito, elimino o cambio el orden de un evento?', 'Haz clic en cualquier evento para editarlo o eliminarlo. Para ordenarlos a tu gusto, entra a la pestaña "Mi orden", pulsa "Editar orden" y arrástralos.'],
    ['¿Cómo funcionan las notificaciones?', 'Actívalas en Ajustes, permite las notificaciones del navegador y elige cuándo avisar dentro de cada evento. En la versión web solo suenan mientras esta pestaña esté abierta. Para recibir avisos con la app cerrada, usa la app móvil.'],
    ['¿Cómo personalizo los colores, fuentes o imágenes?', 'Al crear o editar un evento, abre "Personalizar estilo". Puedes elegir el diseño (barra, líquido, burbujas, batería o reloj de arena), subir tu propia fuente (.ttf/.otf/.woff) o poner una imagen de fondo.'],
    ['¿Qué es el modo "Desde"?', 'En vez de contar cuánto falta, cuenta cuánto tiempo ha pasado desde una fecha importante (como un aniversario, un logro o un hábito).'],
    ['¿Cómo paso mis eventos a otro dispositivo?', 'Ve a Ajustes → Hacer copia de seguridad → Exportar respaldo y se descargará kumocount-backup.txt. En el otro dispositivo, elige "Importar respaldo" y selecciona ese archivo. También puedes iniciar sesión con Google y usar la copia en Drive.'],
    ['¿Puedo importar eventos de mi calendario?', 'Sí. En Ajustes → Importar desde calendario elige un archivo .ics (se exporta desde Google Calendar, Apple Calendar, Outlook, etc.) y marca los eventos que quieras traer.'],
    ['¿Cómo comparto un evento con un amigo?', 'Toca el evento y pulsa "Compartir evento": se envía un código. Tu amigo lo pega en Ajustes → Importar evento compartido y el evento aparece en su app.'],
    ['¿Cómo duplico un evento?', 'Haz clic en el evento y pulsa "Duplicar". Se crea una copia que puedes editar al instante.'],
    ['¿Puedo compartir mis eventos?', 'En la versión web puedes descargar la imagen de tu evento. Compartir directo en redes solo está disponible en la app móvil.'],
    ['¿Qué diferencias hay con la app móvil?', 'La app móvil funciona sin conexión, avisa aunque esté cerrada y permite compartir en redes. La versión web se está actualizando para traer las nuevas funciones de la app móvil.'],
    ['¿Es gratis y sin anuncios?', 'Sí, KumoCount es completamente gratis y no muestra anuncios. Si te gusta el proyecto, puedes apoyarlo desde el botón de Ko-fi en Ajustes.']
  );

  // --- 4) Teclado: Esc cierra la ventana abierta; clic fuera también ---
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) $('#back')?.click(); });
  sheet.addEventListener('click', e => { if (e.target === sheet && matchMedia('(min-width:768px)').matches) $('#back')?.click(); });
})();
