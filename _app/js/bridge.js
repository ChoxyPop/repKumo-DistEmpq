// Puente con la app de Android (shell Capacitor/Ionic). La web se abre dentro de un iframe y le habla con postMessage.
// Si NO está dentro del shell, kcBridge.isEmbedded es false y todo funciona como web normal.
//   Web -> shell:   { source:'kumocount-web',    id, action, payload }
//   Shell -> web:   { source:'kumocount-native', id, ok, data, error }
(() => {
  let embedded = false;
  try { embedded = window.self !== window.top; } catch { embedded = true; }
  if (new URLSearchParams(location.search).has('embedded')) embedded = true;   // para probar: ?embedded=1
  const pending = new Map(); let seq = 0, timer;

  addEventListener('message', e => {
    const m = e.data;
    if (!m || m.source !== 'kumocount-native' || e.source !== window.parent) return;
    const p = pending.get(m.id); if (!p) return;
    pending.delete(m.id); clearTimeout(p.t);
    m.ok ? p.res(m.data || {}) : p.rej(new Error(m.error || 'Error nativo'));
  });

  // Envía una acción y espera la respuesta con el mismo id
  function send(action, payload = {}, timeout = 120000) {
    return new Promise((res, rej) => {
      if (!embedded) return rej(new Error('No hay shell nativo'));
      const id = `msg_${Date.now()}_${++seq}`;
      const t = setTimeout(() => { pending.delete(id); rej(new Error('El shell no respondió')); }, timeout);
      pending.set(id, { res, rej, t });
      window.parent.postMessage({ source:'kumocount-web', id, action, payload }, '*');
    });
  }
  const blobToBase64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(blob); });
  const norm = n => ({ '1h':'60', '1d':'1440', '7d':'10080' }[n] || n || 'none');   // aviso = 'none' o minutos antes

  window.kcBridge = {
    isEmbedded: embedded, send, blobToBase64,
    exportFile: ({ filename, mimeType, content, isBase64 }) => send('export_file', { filename, mimeType, content, isBase64 }),
    shareImage: ({ filename, base64, title, text }) => send('share_image', { filename, base64, title, text }),
    requestNotificationPermission: () => send('request_notification_permission'),
    // Manda todos los eventos y el switch de notificaciones para que el shell programe o cancele las alarmas
    syncNotifications() {
      if (!embedded) return;
      clearTimeout(timer);
      timer = setTimeout(() => send('sync_notifications', { enabled:!!notif, items:items.map(c => ({ id:c.id, name:c.name, desc:c.desc || '', date:c.date, allDay:!!c.allDay, repeat:c.repeat || 'none', every:c.every || 7, mode:c.mode || 'down', notify:norm(c.notify) })) }).catch(() => {}), 300);
    }
  };
  if (embedded || window.Capacitor?.isNativePlatform?.()) document.documentElement.classList.add('native');   // activa los estilos solo-móvil
})();