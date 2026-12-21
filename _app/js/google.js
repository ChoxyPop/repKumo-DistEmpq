// Copia de seguridad en Google Drive (basada en tu borrador). Guarda "backup.kumocount" en la carpeta oculta de la app.
const GOOGLE_CLIENT_ID = '268289932473-6kjtqo37po8r0uelit7lo6ffhf4lcdd0.apps.googleusercontent.com';
const GOOGLE_SCOPES = 'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email';
const BACKUP_FILENAME = 'backup.kumocount';
let accessToken = null, tokenExp = 0, autoTimer, cola = { autoSync:null, borrar:false };
window.syncLock = false; // evita que al descargar de Drive se vuelva a "registrar un cambio"
// Descripción completa de un error para la consola de desarrollador
const descr = e => { try { return (e && (e.name || e.constructor?.name) || 'Error') + ': ' + (e?.message || e?.error || e?.type || String(e)) + (e?.code !== undefined ? ' · code=' + e.code : '') + ' · ' + JSON.stringify(e, Object.getOwnPropertyNames(Object(e))).slice(0, 400); } catch { return String(e); } };
const gSession = () => load('gsession', null);
const gPrefs = () => load('gprefs', { autoSync:true, lastSync:null });

// save() llama a esto cada vez que cambian eventos, etiquetas o fuentes
window.markChanged = () => {
  save('meta', { updatedAt:Date.now() });
  if (gSession() && gPrefs().autoSync) { clearTimeout(autoTimer); autoTimer = setTimeout(() => sincronizar(true), 3000); }
};

// Ventana de confirmación dentro de la app (reemplaza a confirm())
function ask(msg, ok, no) {
  return new Promise(res => {
    const d = document.createElement('div');
    d.className = 'fixed inset-0 z-50 flex items-center justify-center p-5'; d.style.background = '#0007';
    d.innerHTML = `<div class="box p-5 max-w-sm pop"><p class="mb-4 whitespace-pre-line">${esc(msg)}</p><div class="grid gap-3"><button class="btn" data-r="1">${ok}</button><button class="btn ghost" data-r="">${no}</button></div></div>`;
    d.onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; d.remove(); res(!!b.dataset.r); };
    document.body.append(d);
  });
}

// --- GZIP nativo ---
async function comprimir(obj) {
  const s = new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Blob([await new Response(s).arrayBuffer()], { type:'application/gzip' });
}
async function descomprimir(buf) {
  const s = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(s).text());
}

// --- Datos de la app ---
function estadoLocal() {
  let meta = load('meta', null);
  if (!meta) { meta = { updatedAt: items.length ? Date.now() : 0 }; save('meta', meta); }
  return { app:'KumoCount', version:1, updatedAt:meta.updatedAt, items, tags, fonts };
}
function aplicarRemoto(b) {
  if (!b || b.app !== 'KumoCount' || !Array.isArray(b.items) || !b.items.every(isValid)) throw new Error('El respaldo de Drive está dañado o no es válido.');
  window.syncLock = true;
  items = b.items; save('items', items);
  tags = (b.tags || []).filter(t => typeof t === 'string'); save('tags', tags);
  for (const f of b.fonts || []) if (/^Mi fuente \d+$/.test(f.name) && /^data:[\w\/+.-]*;base64,[\w+\/=]+$/.test(f.data) && !fonts.some(x => x.name === f.name)) { fonts.push(f); useFont(f).catch(() => {}); }
  save('fonts', fonts); save('meta', { updatedAt:b.updatedAt });
  window.syncLock = false; render();
}

// --- API de Drive (appDataFolder) ---
const auth = () => ({ Authorization:`Bearer ${accessToken}` });
async function buscarBackup() {
  if (kcBridge.isEmbedded) { const r = await kcBridge.send('google_drive_get', { filename:BACKUP_FILENAME }); window._remote = r.backupObj; return r.exists ? { id:'native' } : null; }
  const q = encodeURIComponent(`name='${BACKUP_FILENAME}' and trashed=false`);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,name,modifiedTime,size)`, { headers:auth() });
  if (res.status === 401 && !kcBridge.isEmbedded) { accessToken = null; window.onGoogleExpired?.(); throw new Error('La sesión de Google venció. Vuelve a conectarte.'); }
  if (!res.ok) { derr('google', 'buscar backup → HTTP ' + res.status + ' ' + (await res.text()).slice(0, 200)); throw new Error('Error consultando Google Drive (' + res.status + ')'); }
  return (await res.json()).files?.[0] || null;
}
async function descargarBackup(id) {
  if (kcBridge.isEmbedded) return window._remote;
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`, { headers:auth() });
  if (!res.ok) throw new Error('No se pudo descargar el respaldo de Drive.');
  return descomprimir(await res.arrayBuffer());
}
async function subirBackup(obj, id = null) {
  if (kcBridge.isEmbedded) { await kcBridge.send('google_drive_put', { filename:BACKUP_FILENAME, backupObj:obj }); return; }
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(id ? { name:BACKUP_FILENAME } : { name:BACKUP_FILENAME, parents:['appDataFolder'] })], { type:'application/json' }));
  form.append('file', await comprimir(obj));
  const res = await fetch(`https://www.googleapis.com/upload/drive/v3/files${id ? '/' + id : ''}?uploadType=multipart`, { method:id ? 'PATCH' : 'POST', headers:auth(), body:form });
  if (!res.ok) { derr('google', 'subir backup → HTTP ' + res.status + ' ' + (await res.text()).slice(0, 200)); throw new Error('Error subiendo backup.kumocount a Drive.'); }
}
async function eliminarBackup() {
  if (kcBridge.isEmbedded) { await kcBridge.send('google_drive_delete', { filename:BACKUP_FILENAME }); return toast('Copia de Drive eliminada'); }
  if (!tokenVigente()) await pedirToken(true);
  const f = await buscarBackup();
  if (!f) return toast('No había copia en Drive para borrar');
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}`, { method:'DELETE', headers:auth() });
  if (!res.ok) throw new Error('No se pudo borrar el respaldo en Drive.');
  toast('Copia de Drive eliminada');
}

// --- Sincronización y conflictos ---
function marcarSync(t) {
  const p = gPrefs(); p.lastSync = t; save('gprefs', p);
  const el = $('#lastsync'); if (el) el.textContent = 'Última sincronización: ' + new Date(t).toLocaleString();
}
async function sincronizar(auto = false) {
  try {
    if (!kcBridge.isEmbedded && !tokenVigente()) { if (auto) return window.onGoogleExpired?.(); await pedirToken(true); }
    dlog('google', 'sincronizar(' + (auto ? 'auto' : 'manual') + ')');
    const remoto = await buscarBackup(), local = estadoLocal();
    dlog('google', 'copia en Drive: ' + (remoto ? 'existe' : 'no existe') + ' · eventos locales=' + local.items.length);
    if (!remoto) { await subirBackup(local); marcarSync(Date.now()); return auto || toast('Primera copia subida a Google Drive'); }
    const datos = await descargarBackup(remoto.id), tl = local.updatedAt || 0, tr = datos.updatedAt || 0;
    if (tl === tr) { marcarSync(Date.now()); return auto || toast('Todo está al día'); }
    if (tl > tr) { await subirBackup(local, remoto.id); marcarSync(Date.now()); return auto || toast('Cambios guardados en Google Drive'); }
    if (tl === 0) { aplicarRemoto(datos); marcarSync(Date.now()); return auto || toast('Copia descargada de Google Drive'); }
    // Conflicto: Drive tiene algo más nuevo que este dispositivo
    const usarNube = await ask(`Hay una copia más reciente en Google Drive (${new Date(tr).toLocaleString()}) que la de este dispositivo (${new Date(tl).toLocaleString()}).`, 'Usar la de Drive', 'Mantener la mía y sobrescribir Drive');
    if (usarNube) aplicarRemoto(datos); else await subirBackup(local, remoto.id);
    marcarSync(Date.now());
  } catch (e) { derr('google', 'sincronizar(' + (auto ? 'auto' : 'manual') + ') falló → ' + descr(e)); if (!auto) toast('No se pudo sincronizar: ' + e.message); }
}

// --- Sesión ---
let nativeUser = null;
// En la app de Android (Capacitor) se usa el plugin nativo, sin ventana emergente
const nativeAuth = () => window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins?.GoogleAuth : null;

// Versión web: el token dura ~1 hora. Se guarda solo en esta pestaña (sessionStorage) para sobrevivir a una recarga
function guardarToken(t, seg) {
  accessToken = t; tokenExp = Date.now() + ((+seg || 3600) - 60) * 1000;
  try { sessionStorage.setItem('kc_gtok', JSON.stringify({ t, exp:tokenExp })); } catch {}
  window.onGoogleReady?.();
  return t;
}
const tokenVigente = () => !!accessToken && (kcBridge.isEmbedded || Date.now() < tokenExp);
try { const g = JSON.parse(sessionStorage.getItem('kc_gtok') || 'null'); if (g && g.exp > Date.now()) { accessToken = g.t; tokenExp = g.exp; } } catch {}

// 1) Navegador de escritorio: ventana emergente de Google
function pedirTokenPopup(interactivo) {
  return new Promise((ok, fail) => {
    if (!window.google?.accounts?.oauth2) return fail(new Error('El SDK de Google aún no terminó de cargar.'));
    google.accounts.oauth2.initTokenClient({
      client_id:GOOGLE_CLIENT_ID, scope:GOOGLE_SCOPES,
      callback:r => r.error ? fail(new Error(r.error)) : ok(guardarToken(r.access_token, r.expires_in)),
      error_callback:e => fail(new Error(e.type || 'cancelado'))
    }).requestAccessToken({ prompt:interactivo ? 'consent' : '' });
  });
}
// 2) Celular sin popup: se abre la página de Google en la misma pestaña y vuelve con el token en la URL
// (esta dirección debe estar en "URI de redireccionamiento autorizados" de tu cliente de Google)
function loginRedirect() {
  const state = (crypto.randomUUID && crypto.randomUUID()) || String(Math.random()).slice(2);
  sessionStorage.setItem('kc_oauth_state', state);
  location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id:GOOGLE_CLIENT_ID, redirect_uri:location.origin + location.pathname, response_type:'token', scope:GOOGLE_SCOPES, state, include_granted_scopes:'true', prompt:'consent' });
  return new Promise(() => {}); // la página se va a recargar
}
function leerTokenDeLaURL() {
  const h = new URLSearchParams(location.hash.slice(1)); if (!h.get('access_token')) return;
  const ok = h.get('state') && h.get('state') === sessionStorage.getItem('kc_oauth_state');
  history.replaceState(null, '', location.pathname + location.search); // se borra el token de la barra de direcciones
  if (!ok) return toast('Respuesta de Google no válida');
  guardarToken(h.get('access_token'), h.get('expires_in')); sessionStorage.setItem('kc_oauth_pending', '1');
}
async function pedirToken(interactivo = true) {
  dlog('google', 'pedirToken interactivo=' + interactivo + ' · embedded=' + kcBridge.isEmbedded + ' · nativo=' + !!nativeAuth() + ' · SDK web=' + !!window.google?.accounts?.oauth2 + ' · origen=' + location.origin + ' · cliente=…' + GOOGLE_CLIENT_ID.slice(0, 12));
  if (kcBridge.isEmbedded) {   // dentro de la app: el shell hace el inicio de sesión
    let d;
    try { d = await kcBridge.send('google_signin', { scopes:GOOGLE_SCOPES.split(' ') }); }
    catch (e) { derr('google', 'google_signin falló → ' + descr(e)); throw e; }
    dlog('google', 'google_signin respondió. claves=' + Object.keys(d || {}).join(',') + ' · usuario=' + (d.user ? Object.keys(d.user).join(',') : 'NO') + ' · accessToken=' + (d.accessToken ? 'sí (' + String(d.accessToken).length + ' car.)' : 'NO'));
    if (!d.accessToken) { derr('google', 'El shell no devolvió accessToken (revisa el serverClientId y los permisos del plugin)'); throw new Error('El shell no devolvió el token de Google'); }
    nativeUser = { name:d.user?.name, email:d.user?.email, imageUrl:d.user?.picture };
    return accessToken = d.accessToken;
  }
  const GA = nativeAuth();
  if (GA) {   // 3) App de Android con @codetrix-studio/capacitor-google-auth
    try { await GA.initialize({ clientId:GOOGLE_CLIENT_ID, scopes:GOOGLE_SCOPES.split(' '), grantOfflineAccess:false }); } catch (e) { derr('google', 'GoogleAuth.initialize → ' + descr(e)); }
    try { nativeUser = await GA.signIn(); } catch (e) { derr('google', 'GoogleAuth.signIn → ' + descr(e)); throw e; }
    return accessToken = nativeUser.authentication.accessToken;
  }
  try { return await pedirTokenPopup(interactivo); }
  catch (e) { derr('google', 'popup de Google → ' + descr(e)); if (interactivo && /popup_failed_to_open/.test(e.message)) return loginRedirect(); throw e; }
}
async function finalizarLogin() {
  let p = nativeUser && { name:nativeUser.name, email:nativeUser.email, picture:nativeUser.imageUrl };
  if (!p) {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers:auth() });
    if (!res.ok) { derr('google', 'userinfo → HTTP ' + res.status + ' ' + (await res.text()).slice(0, 200)); throw new Error('No se pudo leer el perfil de Google.'); }
    p = await res.json();
  }
  save('gsession', { name:p.name, email:p.email, picture:p.picture });
  const pr = gPrefs(); if (typeof pr.autoSync !== 'boolean') pr.autoSync = true; save('gprefs', pr);
  googleSettings(); await sincronizar(false);
}
async function iniciarSesion() {
  try {
    if (location.protocol === 'file:' && !nativeAuth()) throw new Error('abre la app desde https o localhost');
    await pedirToken(true); await finalizarLogin();
  } catch (e) { derr('google', 'iniciarSesion falló → ' + descr(e)); toast('No se pudo iniciar sesión con Google (' + (e?.message || e?.error || e) + ')' + (kcDev.on ? ' · mira la consola' : '')); }
}
const googleEntry = () => gSession() ? googleSettings() : iniciarSesion();

// --- Pantalla "Ajustes de Google" ---
function googleSettings() {
  const s = gSession(), p = gPrefs(); cola = { autoSync:null, borrar:false };
  open('Ajustes de Google', `<div class="box p-4 flex gap-3 items-center mb-4"><img src="${esc(s.picture || '')}" alt="" referrerpolicy="no-referrer" class="w-14 h-14 rounded-full border-4 border-[#58cc02] bg-[var(--line)]"><div class="min-w-0"><p class="truncate">${esc(s.name || 'Cuenta de Google')}</p><p class="text-xs truncate" style="color:var(--mu)">${esc(s.email || '')}</p><p class="text-xs text-[#58cc02] mt-1" id="lastsync">${p.lastSync ? 'Última sincronización: ' + new Date(p.lastSync).toLocaleString() : 'Aún sin sincronizar'}</p></div></div>
  <div class="box p-4 flex items-center gap-3 mb-4"><i data-lucide="refresh-cw" class="text-[#1cb0f6]"></i><div class="flex-1"><p>Sincronización automática</p><p class="text-xs" style="color:var(--mu)">Guarda los cambios en Drive</p></div><button class="sw" role="switch" aria-label="Sincronización automática" aria-checked="${p.autoSync}" id="gauto"></button></div>
  <div class="grid grid-cols-2 gap-3 mb-4"><button class="btn blue text-sm" id="gnow"><i data-lucide="refresh-cw"></i>Sincronizar</button><button class="btn red text-sm" id="gdel"><i data-lucide="trash-2"></i>Borrar copia</button></div>
  <p id="gpend" hidden class="box p-3 text-sm mb-4 flex gap-2 items-center" style="border-color:#ff9600"><i data-lucide="triangle-alert" class="text-[#ff9600] shrink-0"></i>Tienes cambios sin guardar en los ajustes de Google.</p>
  <button class="btn w-full mb-4" id="gsave"><i data-lucide="check"></i>Guardar ajustes</button>
  <button class="btn ghost w-full" id="gout"><i data-lucide="log-out"></i>Cerrar sesión</button>`, backupMenu);
  const pend = () => $('#gpend').hidden = false;
  $('#gauto').onclick = e => { const v = e.currentTarget.getAttribute('aria-checked') !== 'true'; e.currentTarget.setAttribute('aria-checked', v); cola.autoSync = v; pend(); };
  $('#gdel').onclick = e => { cola.borrar = true; e.currentTarget.classList.add('on'); pend(); toast('Se borrará al guardar los ajustes'); };
  $('#gnow').onclick = () => sincronizar(false);
  $('#gsave').onclick = async () => {
    const pr = gPrefs();
    try {
      if (cola.autoSync !== null) { pr.autoSync = cola.autoSync; save('gprefs', pr); }
      if (cola.borrar && await ask('¿Seguro que quieres eliminar la copia de seguridad en Google Drive? Tus eventos locales no se borrarán.', 'Eliminar copia', 'Cancelar')) { await eliminarBackup(); pr.lastSync = null; save('gprefs', pr); }
      toast('Ajustes de Google guardados'); googleSettings();
    } catch (e) { toast('Error: ' + e.message); }
  };
  $('#gout').onclick = () => {
    if (accessToken && window.google?.accounts?.oauth2) google.accounts.oauth2.revoke(accessToken, () => {});
    accessToken = null; tokenExp = 0; try { sessionStorage.removeItem('kc_gtok'); } catch {} if (kcBridge.isEmbedded) kcBridge.send('google_signout').catch(() => {}); window.Capacitor?.Plugins?.GoogleAuth?.signOut?.(); localStorage.removeItem('cdp_gsession'); backupMenu(); toast('Sesión cerrada (tus eventos siguen aquí)');
  };
}
// Al volver de la página de Google (modo celular): terminar de iniciar sesión
addEventListener('load', () => {
  leerTokenDeLaURL();
  if (accessToken && sessionStorage.getItem('kc_oauth_pending')) {
    sessionStorage.removeItem('kc_oauth_pending');
    finalizarLogin().catch(e => toast('No se pudo iniciar sesión con Google (' + e.message + ')'));
  }
});
