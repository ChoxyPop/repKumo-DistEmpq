// Tamaño de texto: dentro de la app se mantiene entre 100 % y 130 % del tamaño normal, aunque el celular tenga el texto
// más grande o más chico. (Lo ideal es fijar WebView.settings.textZoom en el shell; esto es una red de seguridad.)
(() => {
  const root = document.documentElement;
  function medir() {
    root.style.zoom = '';
    const s = document.createElement('span');
    s.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;margin:0;padding:0;font:100px/1 Arial,sans-serif';
    s.textContent = 'Hg'; document.body.append(s);
    const k = s.getBoundingClientRect().height / 100; s.remove(); return k;
  }
  function aplicar() {
    if (!window.kcBridge || !kcBridge.isEmbedded || !document.body) return;
    const k = medir(), objetivo = Math.min(1.3, Math.max(1, k)), z = objetivo / k;
    if (Math.abs(z - 1) > .03) root.style.zoom = String(+z.toFixed(3));
    if (typeof dlog === 'function') dlog('texto', 'escala del sistema ' + k.toFixed(2) + ' → se muestra a ' + objetivo.toFixed(2) + (root.style.zoom ? ' (zoom ' + root.style.zoom + ')' : ''));
  }
  addEventListener('load', aplicar);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) aplicar(); });
})();
